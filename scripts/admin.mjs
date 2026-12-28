import { randomBytes } from "node:crypto";
import { mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { createAdminTable, hashPassword } from "../src/lib/admin-password.ts";

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]+$/.test(email)) {
  throw Error("Run node scripts/admin.mjs your@email.com");
}
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
if (process.env.MRIDA_STORAGE === "mongodb") {
  const { MONGODB_URI, MONGODB_DB } = process.env;
  if (!MONGODB_URI || !MONGODB_DB || process.argv[3] !== "--mongodb") {
    throw Error(
      "MongoDB mode requires MONGODB_URI, MONGODB_DB and explicit --mongodb.",
    );
  }
  const { MongoClient } = await import("mongodb");
  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 6000,
  });
  try {
    const password = randomBytes(21).toString("base64url");
    await client
      .db(MONGODB_DB)
      .collection("administrator")
      .updateOne(
        { _id: "admin" },
        {
          $set: {
            email,
            password_hash: await hashPassword(password),
            sessions: [],
          },
        },
        { upsert: true },
      );
    console.log(password);
  } finally {
    await client.close();
  }
} else {
  if (
    process.argv[3] ||
    (process.env.MRIDA_STORAGE && process.env.MRIDA_STORAGE !== "sqlite")
  )
    throw Error("Check storage mode before changing the administrator.");
  const dir = process.env.MRIDA_DATA_DIR || path.join(process.cwd(), ".mrida");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const sql = new DatabaseSync(path.join(dir, "site.db"));
  const password = randomBytes(21).toString("base64url");
  try {
    sql.exec("PRAGMA busy_timeout=5000");
    createAdminTable(sql);
    sql
      .prepare(
        `INSERT INTO administrator VALUES (1,?,?)
    ON CONFLICT(id) DO UPDATE SET email=excluded.email,password_hash=excluded.password_hash`,
      )
      .run(email, await hashPassword(password));
    console.log(password);
  } finally {
    sql.close();
  }
}
