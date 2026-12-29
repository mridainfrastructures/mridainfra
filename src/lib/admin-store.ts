import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { createHash, randomBytes } from "node:crypto";
import {
  createAdminTable,
  hashPassword,
  matchesPassword,
} from "./admin-password";
import { cookies } from "next/headers";
import {
  BALCONY_SPACE,
  PORTFOLIO_SPACES,
  PROJECT_ANALYTICS_BY_YEAR,
} from "@/data/architecturalData";
import { showcase } from "@/data/showcase";

import { usesMongoDB, admins, sites, rateLimit, stats } from "./mongo";
let connection: DatabaseSync | undefined;
export function db() {
  if (usesMongoDB()) throw Error("Local storage is disabled");
  if (connection) return connection;
  const dir = process.env.MRIDA_DATA_DIR || path.join(process.cwd(), ".mrida");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const sql = new DatabaseSync(path.join(dir, "site.db"));
  sql.exec(`
 PRAGMA busy_timeout=5000;
 PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS content(id INTEGER PRIMARY KEY, body TEXT);
 CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY, bytes BLOB);
 CREATE TABLE IF NOT EXISTS inquiries(id INTEGER PRIMARY KEY, created TEXT, name TEXT, phone TEXT, email TEXT, location TEXT, projectType TEXT, message TEXT, status TEXT DEFAULT 'New');
 CREATE TABLE IF NOT EXISTS visits(day TEXT, page TEXT, visitor TEXT, views INTEGER DEFAULT 1, PRIMARY KEY(day,page,visitor));
 CREATE TABLE IF NOT EXISTS limits(bucket TEXT PRIMARY KEY, hits INTEGER, expires INTEGER);
 `);
  createAdminTable(sql);
  connection = sql;
  return sql;
}
const defaults = {
  gallery: showcase,
  portfolio: PORTFOLIO_SPACES,
  chart: PROJECT_ANALYTICS_BY_YEAR,
  revision: 0,
};
export type CustomerReview = {
  videoUrl: string;
  // A still selected at the start of the customer's first spoken line.
  posterUrl: string;
  posterPosition?: string;
  name?: string;
  duration?: string;
};
export type Content = typeof defaults & { customerReviews?: CustomerReview[] };
export async function content(): Promise<Content> {
  let site: Content;
  if (usesMongoDB()) {
    try {
      site =
        (await (await sites()).findOne<Content>(
          { _id: "site" },
          { projection: { _id: 0 } },
        )) ?? structuredClone(defaults);
    } catch {
      site = readLocalFallbackContent();
    }
  } else {
    site = localContent();
  }
  // Append to older portfolios without changing existing photo group indices.
  if (!site.portfolio.some((space) => space.name === BALCONY_SPACE.name)) {
    site.portfolio.push(structuredClone(BALCONY_SPACE));
  }
  // Drop retired "in-process" chart slice if already persisted in older DB snapshots.
  for (const snapshot of site.chart) {
    const filtered = snapshot.slices.filter((slice) => slice.id !== "in-process");
    if (filtered.length !== snapshot.slices.length) {
      snapshot.slices = filtered;
      snapshot.totalProjects = filtered.reduce(
        (sum, slice) => sum + (slice.count ?? 0),
        0,
      );
      snapshot.ongoingProjects =
        filtered.find((slice) => slice.id === "ongoing")?.count ?? 0;
    }
  }
  return site;
}
function readLocalFallbackContent(): Content {
  const hosted =
    process.env.NETLIFY === "true" || !!process.env.AWS_LAMBDA_FUNCTION_NAME;
  if (hosted) return structuredClone(defaults);
  try {
    const dir = process.env.MRIDA_DATA_DIR || path.join(process.cwd(), ".mrida");
    const sql = new DatabaseSync(path.join(dir, "site.db"));
    try {
      const row = sql.prepare("SELECT body FROM content WHERE id=1").get();
      return row ? JSON.parse(String(row.body)) : structuredClone(defaults);
    } finally {
      sql.close();
    }
  } catch {
    return structuredClone(defaults);
  }
}
function localContent(): Content {
  const row = db().prepare("SELECT body FROM content WHERE id=1").get();
  return row ? JSON.parse(String(row.body)) : structuredClone(defaults);
}
export function today(offset = 0) {
  return new Date(Date.now() + 19800000 - offset * 86400000)
    .toISOString()
    .slice(0, 10);
}
export function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
export async function limited(bucket: string, max: number) {
  if (usesMongoDB()) return rateLimit(bucket, max);
  const now = Date.now();
  db().prepare("DELETE FROM limits WHERE expires<=?").run(now);
  const result = db()
    .prepare(
      "INSERT INTO limits VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits",
    )
    .get(bucket, now + 600000);
  return Number(result?.hits) > max;
}
const cookie = "mrida_session";
export async function authenticated() {
  const token = (await cookies()).get(cookie)?.value;
  if (usesMongoDB())
    return (
      !!token &&
      !!(await (
        await admins()
      ).findOne(
        {
          _id: "admin",
          sessions: {
            $elemMatch: { id: digest(token), expires: { $gt: Date.now() } },
          },
        },
        { projection: { _id: 1 } },
      ))
    );
  return !!(
    token &&
    db()
      .prepare("SELECT 1 FROM sessions WHERE id=? AND expires>?")
      .get(digest(token), Date.now())
  );
}
export async function logout() {
  if (usesMongoDB())
    await (
      await admins()
    ).updateOne(
      { _id: "admin" },
      {
        $pull: { sessions: { id: digest((await cookies()).get(cookie)?.value || "") } },
      },
    );
  else
    db()
      .prepare("DELETE FROM sessions WHERE id=?")
      .run(digest((await cookies()).get(cookie)?.value || ""));
  (await cookies()).delete(cookie);
}
async function account() {
  if (usesMongoDB())
    return (await admins()).findOne(
      { _id: "admin" },
      { projection: { email: 1, password_hash: 1 } },
    );
  return db()
    .prepare("SELECT email,password_hash FROM administrator WHERE id=1")
    .get() as { email: string; password_hash: string } | undefined;
}

export async function changePassword(current: string, next: string) {
  const admin = await account();
  if (!admin || !(await matchesPassword(current, admin.password_hash)))
    return false;
  const hash = await hashPassword(next);
  if (!(await authenticated())) return false;
  if (usesMongoDB()) return updateAccount(admin, { password_hash: hash });
  // The trigger revokes every session in the same transaction.
  const result = db()
    .prepare(
      "UPDATE administrator SET password_hash=? WHERE id=1 AND password_hash=?",
    )
    .run(hash, admin.password_hash);
  if (!result.changes) return false;
  (await cookies()).delete(cookie);
  return true;
}

export async function changeEmail(current: string, email: string) {
  const admin = await account();
  if (
    !admin ||
    !(await matchesPassword(current, admin.password_hash)) ||
    !(await authenticated())
  )
    return false;
  if (usesMongoDB())
    return email !== admin.email && updateAccount(admin, { email });
  const result = db()
    .prepare(
      "UPDATE administrator SET email=? WHERE id=1 AND email=? AND password_hash=? AND email<>?",
    )
    .run(email, admin.email, admin.password_hash, email);
  if (!result.changes) return false;
  (await cookies()).delete(cookie);
  return true;
}

async function updateAccount(
  admin: { email: string; password_hash: string },
  changes: { email: string } | { password_hash: string },
) {
  const result = await (
    await admins()
  ).updateOne(
    {
      _id: "admin",
      email: admin.email,
      password_hash: admin.password_hash,
      sessions: {
        $elemMatch: {
          id: digest((await cookies()).get(cookie)?.value || ""),
          expires: { $gt: Date.now() },
        },
      },
    },
    { $set: { ...changes, sessions: [] } },
  );
  if (!result.modifiedCount) return false;
  (await cookies()).delete(cookie);
  return true;
}
export async function login(email: string, password: string) {
  const admin = await account();
  if (
    !admin ||
    email.toLowerCase() !== admin.email ||
    !(await matchesPassword(password, admin.password_hash))
  )
    return false;
  const token = randomBytes(32).toString("hex");
  if (usesMongoDB()) {
    const now = Date.now();
    const result = await (
      await admins()
    ).updateOne(
      { _id: "admin", email: admin.email, password_hash: admin.password_hash },
      [
        {
          $set: {
            sessions: {
              $concatArrays: [
                {
                  $filter: {
                    input: { $ifNull: ["$sessions", []] },
                    as: "s",
                    cond: { $gt: ["$$s.expires", now] },
                  },
                },
                [{ id: digest(token), expires: now + 28800000 }],
              ],
            },
          },
        },
      ],
    );
    if (!result.modifiedCount) return false;
  } else {
    db().prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
    // Reject a login if either credential changed during verification.
    const result = db()
      .prepare(
        "INSERT INTO sessions SELECT ?,? FROM administrator WHERE id=1 AND password_hash=? AND email=?",
      )
      .run(
        digest(token),
        Date.now() + 28800000,
        admin.password_hash,
        admin.email,
      );
    if (!result.changes) return false;
  }
  (await cookies()).set(cookie, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 28800,
    path: "/",
  });
  return true;
}
export type Inquiry = {
  id: number;
  created: string;
  name: string;
  phone: string;
  location: string;
  email: string;
  projectType: string;
  message: string;
  status: string;
};
function localStats() {
  const rows = db()
    .prepare(
      "SELECT day,page,SUM(views) views FROM visits WHERE day>=? GROUP BY day,page",
    )
    .all(today(29)) as { day: string; page: string; views: number }[];
  const daily = db()
    .prepare(
      "SELECT day,COUNT(DISTINCT visitor) visitors,SUM(views) views FROM visits WHERE day>=? GROUP BY day",
    )
    .all(today(29));
  const visitors = Number(
    db()
      .prepare("SELECT COUNT(DISTINCT visitor) n FROM visits WHERE day>=?")
      .get(today(29))?.n,
  );
  const inquiries = db()
    .prepare("SELECT * FROM inquiries ORDER BY id DESC")
    .all() as Inquiry[];
  return { rows, daily, visitors, inquiries };
}
export async function dashboard() {
  const { rows, daily, visitors, inquiries } = usesMongoDB()
    ? await stats(today(29))
    : localStats();
  const days = Array.from({ length: 30 }, (_, i) => {
    const day = today(29 - i);
    const record = daily.find((r) => r.day === day);
    return {
      day,
      visitors: Number(record?.visitors || 0),
      views: Number(record?.views || 0),
    };
  });
  return {
    loginEmail: (await account())?.email,
    days,
    rows: rows.map((row) => ({ ...row })),
    visitors,
    inquiries: inquiries.map((row) => ({ ...row })),
    site: await content(),
  };
}
export type Dashboard = Awaited<ReturnType<typeof dashboard>>;

export function saveLocal(
  site: Content,
  id: string,
  bytes?: Buffer,
  oldSrc?: string,
) {
  const sql = db();
  sql.exec("BEGIN IMMEDIATE");
  try {
    if (localContent().revision !== site.revision) {
      sql.exec("ROLLBACK");
      return false;
    }
    site.revision++;
    if (bytes) sql.prepare("INSERT INTO photos VALUES (?,?)").run(id, bytes);
    sql
      .prepare("INSERT OR REPLACE INTO content VALUES (1,?)")
      .run(JSON.stringify(site));
    if (oldSrc?.startsWith("/api/photos/"))
      sql
        .prepare("DELETE FROM photos WHERE id=?")
        .run(oldSrc.split("/").pop()!);
    sql.exec("COMMIT");
  } catch (e) {
    sql.exec("ROLLBACK");
    throw e;
  }
  return true;
}
