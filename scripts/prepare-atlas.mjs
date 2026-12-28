import { DatabaseSync } from "node:sqlite";
import { existsSync } from "node:fs";
import path from "node:path";
import { MongoClient } from "mongodb";
import { v2 as cloudinary } from "cloudinary";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const env = process.env;
const mode = process.argv[2] ?? "--dry-run";
if (!["--dry-run", "--check", "--import"].includes(mode))
  throw Error("Choose --dry-run, --check or --import.");

function snapshot() {
  const file = path.join(env.MRIDA_DATA_DIR || ".mrida", "site.db");
  const sql = new DatabaseSync(file, { readOnly: true });
  try {
    sql.exec("BEGIN");
    if (sql.prepare("PRAGMA integrity_check").get().integrity_check !== "ok")
      throw Error("SQLite integrity check failed.");
    const admin = sql.prepare("SELECT email,password_hash FROM administrator WHERE id=1").get();
    if (!admin?.password_hash?.startsWith("scrypt-v1:")) throw Error("Check local administrator.");
    const body = sql.prepare("SELECT body FROM content WHERE id=1").get()?.body;
    if (sql.prepare("SELECT 1 FROM photos LIMIT 1").get() || body?.includes("/api/photos/"))
      throw Error("Local uploads detected. Transfer and verify those images before importing.");
    const inquiries = sql.prepare("SELECT * FROM inquiries ORDER BY id").all();
    const visits = sql.prepare("SELECT * FROM visits").all();
    return {
      administrator: [{ ...admin, _id: "admin", sessions: [] }],
      content: body ? [{ ...JSON.parse(body), _id: "site" }] : [],
      inquiries: inquiries.map(row => ({ ...row, _id: row.id })),
      counters: [{ _id: "inquiries", n: inquiries.at(-1)?.id ?? 0 }],
      visits: visits.map(row => ({
        ...row,
        _id: [row.day, row.page, row.visitor].join(":"),
        expires: new Date(Date.parse(row.day + "T00:00:00+05:30") + 30 * 86400000),
      })),
    };
  } finally {
    sql.close();
  }
}

async function run() {
  const data = snapshot();
  const counts = Object.entries(data).map(([key, rows]) => [key, rows.length]);
  console.log("Local snapshot", Object.fromEntries(counts));
  if (mode === "--dry-run") return;
  if (!env.MONGODB_URI || !env.MONGODB_DB || !env.CLOUDINARY_CLOUD_NAME ||
      !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET)
    throw Error("Missing connection settings in .env.local.");
  const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  try {
    const db = client.db(env.MONGODB_DB);
    await db.command({ ping: 1 });
    const result = await cloudinary.api.ping({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
    });
    if (result.status !== "ok") throw Error("Cloudinary check failed.");
    console.log("MongoDB and Cloudinary responded.");
    if (mode === "--check") return;
    if (env.MRIDA_STORAGE === "mongodb") throw Error("Switch off MongoDB writes before importing.");
    if ((await db.listCollections({}, { nameOnly: true }).toArray()).length)
      throw Error("Target database must be empty.");
    await client.withSession(session => session.withTransaction(async () => {
      for (const [name, count] of counts) {
        if (!count) continue;
        const collection = db.collection(name);
        await collection.insertMany(data[name], { session });
        if (await collection.countDocuments({}, { session }) !== count)
          throw Error("Row count mismatch.");
      }
    }, { writeConcern: { w: "majority" } }));
    console.log("Import committed. Local SQLite is still active.");
  } finally {
    await client.close();
  }
}

run().catch(err => {
  const safe = ["Missing connection", "Target database", "Switch off", "Local uploads", "Check local", "SQLite integrity"];
  console.error(safe.some(s => err.message?.startsWith(s)) ? err.message : "Check failed. Verify settings and database access before retrying.");
  process.exitCode = 1;
});
