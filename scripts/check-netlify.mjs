import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Run before Next compiles so incomplete deployments fail with actionable errors.
if (!process.env.NETLIFY && existsSync(".env.local")) process.loadEnvFile(".env.local");
const required = [
  "MONGODB_URI", "MONGODB_DB", "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET",
];
const missing = required.filter(name => !process.env[name]?.trim());
if (missing.length) throw Error("Missing settings: " + missing.join(", "));
if (process.env.MRIDA_STORAGE !== "mongodb") throw Error("Netlify requires MRIDA_STORAGE=mongodb.");
if (Number(process.versions.node.split(".")[0]) < 24) throw Error("Use Node 24 for this build.");

const assets = new Set();
for (const file of readdirSync("src", { recursive: true })) {
  if (!/\.(tsx?|css)$/.test(file)) continue;
  const source = readFileSync(join("src", file), "utf8");
  for (const [url] of source.matchAll(/\/[\w/-]+\.(?:webp|mp4|jpg|png|svg)\b/g)) assets.add(url);
}
const feed = JSON.parse(readFileSync("src/data/instagram.json", "utf8"));
assets.add(feed.avatarUrl);
for (const post of feed.posts) assets.add(post.imageUrl);
for (let frame = 1; frame <= 300; frame++) {
  assets.add("/media/sequence/ezgif-frame-" + String(frame).padStart(3, "0") + ".webp");
}
const absent = [...assets].filter(url => !existsSync(join("public", url)));
if (absent.length) throw Error("Missing media: " + absent.slice(0, 8).join(", "));
console.log("Netlify build settings present. Checked " + assets.size + " local asset paths.");
