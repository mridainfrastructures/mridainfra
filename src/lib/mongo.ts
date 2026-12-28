import "server-only";
import { MongoClient, type Db } from "mongodb";
import type { Inquiry, Content } from "./admin-store";

export function usesMongoDB() {
  const hosted =
    process.env.NETLIFY === "true" || !!process.env.AWS_LAMBDA_FUNCTION_NAME;
  const mode = process.env.MRIDA_STORAGE || (hosted ? "mongodb" : "sqlite");
  if (mode === "mongodb") return true;
  if (mode !== "sqlite" || hosted)
    throw Error("Select MRIDA_STORAGE=mongodb for hosted deployments.");
  return false;
}

let pending: Promise<Db> | undefined;
let unreachableUntil = 0;

async function connect() {
  const uri = process.env.MONGODB_URI,
    name = process.env.MONGODB_DB;
  if (!uri || !name) throw Error("Missing MongoDB settings");
  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 2000,
  });
  try {
    const db = (await client.connect()).db(name);
    await Promise.all(
      ["limits", "parts", "visits"].map((c) =>
        db.collection(c).createIndex({ expires: 1 }, { expireAfterSeconds: 0 }),
      ),
    );
    unreachableUntil = 0;
    return db;
  } catch (e) {
    await client.close();
    unreachableUntil = Date.now() + 60_000;
    throw e;
  }
}
export function mongo() {
  if (Date.now() < unreachableUntil) {
    return Promise.reject(
      new Error("MongoDB temporarily unreachable (cooldown active)"),
    );
  }
  return (pending ??= connect().catch((e) => {
    pending = undefined;
    throw e;
  }));
}

type Admin = {
  _id: string;
  email: string;
  password_hash: string;
  sessions: { id: string; expires: number }[];
};
export async function admins() {
  return (await mongo()).collection<Admin>("administrator");
}
export async function sites() {
  return (await mongo()).collection<Content & { _id: string }>("content");
}
export async function messages() {
  return (await mongo()).collection<Inquiry & { _id: number }>("inquiries");
}

export async function rateLimit(bucket: string, max: number) {
  const now = new Date();
  const expired = {
    $or: [
      { $eq: [{ $type: "$expires" }, "missing"] },
      { $lte: ["$expires", now] },
    ],
  };
  const row = await (
    await mongo()
  )
    .collection<{ _id: string; hits: number; expires: Date }>("limits")
    .findOneAndUpdate(
      { _id: bucket },
      [
        {
          $set: {
            hits: { $cond: [expired, 1, { $add: ["$hits", 1] }] },
            expires: { $cond: [expired, new Date(+now + 600000), "$expires"] },
          },
        },
      ],
      { upsert: true, returnDocument: "after" },
    );
  return !row || row.hits > max;
}
export async function addInquiry(fields: Omit<Inquiry, "id" | "status">) {
  const counter = await (
    await mongo()
  )
    .collection<{ _id: string; n: number }>("counters")
    .findOneAndUpdate(
      { _id: "inquiries" },
      { $inc: { n: 1 } },
      { upsert: true, returnDocument: "after" },
    );
  if (!counter) throw Error("Failed to allocate inquiry ID");
  await (
    await messages()
  ).insertOne({ ...fields, _id: counter.n, id: counter.n, status: "New" });
}

export async function recordVisit(day: string, page: string, visitor: string) {
  const expires = new Date(Date.parse(day + "T00:00:00+05:30") + 30 * 86400000);
  await (
    await mongo()
  )
    .collection<{
      _id: string;
      day: string;
      page: string;
      visitor: string;
      views: number;
      expires: Date;
    }>("visits")
    .updateOne(
      { _id: [day, page, visitor].join(":") },
      { $inc: { views: 1 }, $setOnInsert: { day, page, visitor, expires } },
      { upsert: true },
    );
}
export async function stats(since: string) {
  const visits = (await mongo()).collection("visits");
  const match = { $match: { day: { $gte: since } } };
  const [rows, daily, total, inquiries] = await Promise.all([
    visits
      .aggregate<{ day: string; page: string; views: number }>([
        match,
        {
          $group: {
            _id: { day: "$day", page: "$page" },
            views: { $sum: "$views" },
          },
        },
        { $project: { _id: 0, day: "$_id.day", page: "$_id.page", views: 1 } },
        { $sort: { day: 1, page: 1 } },
      ])
      .toArray(),
    visits
      .aggregate<{ day: string; visitors: number; views: number }>([
        match,
        {
          $group: {
            _id: { day: "$day", visitor: "$visitor" },
            views: { $sum: "$views" },
          },
        },
        {
          $group: {
            _id: "$_id.day",
            visitors: { $sum: 1 },
            views: { $sum: "$views" },
          },
        },
        { $project: { _id: 0, day: "$_id", visitors: 1, views: 1 } },
      ])
      .toArray(),
    visits
      .aggregate([match, { $group: { _id: "$visitor" } }, { $count: "n" }])
      .toArray(),
    (await messages())
      .find<Inquiry>({}, { projection: { _id: 0 } })
      .sort({ id: -1 })
      .toArray(),
  ]);
  return { rows, daily, visitors: Number(total[0]?.n || 0), inquiries };
}
