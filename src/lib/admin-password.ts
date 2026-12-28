import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";

export function createAdminTable(sql: DatabaseSync) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, expires INTEGER);
    CREATE TABLE IF NOT EXISTS administrator(
      id INTEGER PRIMARY KEY CHECK(id=1),
      email TEXT NOT NULL,
      password_hash TEXT NOT NULL
    );
    CREATE TRIGGER IF NOT EXISTS revoke_admin_sessions
    AFTER UPDATE OF password_hash ON administrator
    BEGIN DELETE FROM sessions; END;
    CREATE TRIGGER IF NOT EXISTS revoke_admin_email_sessions
    AFTER UPDATE OF email ON administrator
    BEGIN DELETE FROM sessions; END;
  `);
}

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(
      password,
      salt,
      64,
      { N: 131072, r: 8, p: 1, maxmem: 256 << 20 },
      (err, key) => (err ? reject(err) : resolve(key)),
    ),
  );
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return "scrypt-v1:" + salt + ":" + key.toString("hex");
}

export async function matchesPassword(password: string, stored: string) {
  const [version, salt, hash] = stored.split(":");
  if (version !== "scrypt-v1" || !salt || !hash || hash.length !== 128)
    return false;
  return timingSafeEqual(
    await derive(password, salt),
    Buffer.from(hash, "hex"),
  );
}
