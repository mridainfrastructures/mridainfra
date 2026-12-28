import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { mongo } from "./mongo";
import { randomUUID } from "node:crypto";

function config() {
  const {
    CLOUDINARY_CLOUD_NAME: cloud_name,
    CLOUDINARY_API_KEY: api_key,
    CLOUDINARY_API_SECRET: api_secret,
  } = process.env;
  if (!cloud_name || !api_key || !api_secret)
    throw Error("Missing Cloudinary settings");
  return { cloud_name, api_key, api_secret, secure: true };
}
export async function uploadPhoto(id: string, bytes: Buffer) {
  const options = config();
  return new Promise<string>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        ...options,
        public_id: "mrida/" + id,
        overwrite: false,
        resource_type: "image",
      },
      (err, result) => {
        if (err || !result?.secure_url)
          return reject(new Error("Photo upload failed"));
        resolve(result.secure_url);
      },
    );
    stream.on("error", reject);
    stream.end(bytes);
  });
}
export async function discardPhoto(src: string) {
  if (!process.env.CLOUDINARY_CLOUD_NAME) return;
  const prefix =
    "https://res.cloudinary.com/" +
    process.env.CLOUDINARY_CLOUD_NAME +
    "/image/upload/";
  if (!src.startsWith(prefix)) return;
  const match = /^v[0-9]+\/(mrida\/[a-f0-9-]{36})\.webp$/.exec(
    src.slice(prefix.length),
  );
  if (!match) return;
  try {
    await cloudinary.uploader.destroy(match[1], {
      ...config(),
      invalidate: true,
    });
  } catch {
    console.warn("Cloudinary cleanup pending", match[1]);
  }
}

// Keep each multipart request below the function gateway's binary payload limit.
async function parts() {
  return (await mongo()).collection<{
    _id: string;
    bytes: Buffer;
    expires: Date;
  }>("parts");
}
export async function stagePart(file: Blob) {
  const id = randomUUID();
  await (
    await parts()
  ).insertOne({
    _id: id,
    bytes: Buffer.from(await file.arrayBuffer()),
    expires: new Date(Date.now() + 600000),
  });
  return id;
}
export async function consumePart(id: string) {
  const row = await (
    await parts()
  ).findOneAndDelete(
    { _id: id, expires: { $gt: new Date() } },
    { promoteBuffers: true },
  );
  return row?.bytes;
}
