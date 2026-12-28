import { usesMongoDB, sites, messages } from "@/lib/mongo";
import {
  uploadPhoto,
  discardPhoto,
  stagePart,
  consumePart,
} from "@/lib/cloud-photos";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { z } from "zod";
import {
  authenticated,
  changePassword,
  changeEmail,
  login,
  logout,
  db,
  saveLocal,
  content,
  limited,
} from "@/lib/admin-store";
import { guard, error, ok } from "@/lib/site-request";

const index = z.coerce.number().int().min(0);
const credentials = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(256),
});
const loginEmail = z.string().trim().max(254).email().toLowerCase();
const emailChange = z.object({
  current: z.string().min(1).max(256),
  email: loginEmail,
  confirm: loginEmail,
});
const passwordChange = z.object({
  current: z.string().min(1).max(256),
  next: z.string().min(12).max(256),
  confirm: z.string().max(256),
});
const status = z.object({
  id: index,
  status: z.enum(["New", "Contacted", "Closed"]),
});
const chart = z.object({
  counts: z.array(z.number().int().min(0).max(1000000)),
});
const photo = z.object({
  group: index,
  index: index.or(z.literal("new")),
  alt: z.string().trim().min(1).max(240),
  caption: z.string().trim().max(120),
  action: z.enum(["save", "remove"]),
});

export async function POST(req: Request) {
  const upload = req.headers
    .get("content-type")
    ?.startsWith("multipart/form-data");
  const blocked = await guard(req, 180, upload ? 9 * 1024 * 1024 : 16384);
  if (blocked) return blocked;
  const body = upload ? null : await req.json().catch(() => null);
  if (body?.action === "login") {
    if (await limited("admin-login", 10))
      return error("Try again in ten minutes.", 429);
    const input = credentials.safeParse(body);
    if (!input.success || !(await login(input.data.email, input.data.password)))
      return error("Incorrect email or password.", 401);
    return ok();
  }
  if (!(await authenticated()))
    return error("Session expired. Sign in again.", 401);
  if (body?.action === "changeEmail") {
    const input = emailChange.safeParse(body);
    if (!input.success)
      return error("Enter your password and a valid email address.");
    const { current, email, confirm } = input.data;
    if (email !== confirm) return error("The email addresses do not match.");
    if (await limited("email-change", 6))
      return error("Try again in ten minutes.", 429);
    if (!(await changeEmail(current, email)))
      return error(
        "Check your password and choose a different email address.",
        403,
      );
    return ok();
  }
  if (body?.action === "changePassword") {
    const input = passwordChange.safeParse(body);
    if (!input.success)
      return error(
        "Enter your current password and a new password of 12 to 256 characters.",
      );
    const { current, next, confirm } = input.data;
    if (next !== confirm) return error("The new passwords do not match.");
    if (next === current || !next.trim())
      return error("Choose a different, nonblank password.");
    if (await limited("password-change", 6))
      return error("Try again in ten minutes.", 429);
    if (!(await changePassword(current, next)))
      return error("Check your current password and try again.", 403);
    return ok();
  }
  if (body?.action === "logout") {
    await logout();
    return ok();
  }
  if (body?.action === "status") {
    const input = status.safeParse(body);
    if (!input.success) return error("Invalid inquiry");
    if (usesMongoDB())
      await (
        await messages()
      ).updateOne(
        { _id: input.data.id },
        { $set: { status: input.data.status } },
      );
    else
      db()
        .prepare("UPDATE inquiries SET status=? WHERE id=?")
        .run(input.data.status, input.data.id);
    return ok();
  }
  const form = upload ? await req.formData() : null;
  if (form?.get("action") === "stage" && usesMongoDB()) {
    const part = form.get("file");
    if (!(part instanceof Blob) || part.size !== 4 * 1024 * 1024)
      return error("Invalid image part.");
    return Response.json({ part: await stagePart(part) });
  }
  const site = await content();
  let uploaded: string | undefined;
  if (Number(form?.get("revision") ?? body?.revision) !== site.revision)
    return error("Content changed. Reload before editing.", 409);
  let bytes: Buffer | undefined;
  let oldSrc: string | undefined;
  const id = randomUUID();
  if (form) {
    const result = photo.safeParse(Object.fromEntries(form));
    if (!result.success) return error("Check the description and caption.");
    const { group, index: i, alt, caption, action } = result.data;
    const list = group === 0 ? site.gallery : site.portfolio[group - 1]?.images;
    if (!list || (i !== "new" && !list[i])) return error("Unknown photo.");
    const original = i === "new" ? undefined : list[i];
    oldSrc = original?.src;
    if (action === "remove") {
      if (i === "new" || list.length < 2)
        return error("Keep at least one photo.");
      list.splice(i, 1);
    } else {
      const file = form.get("file");
      if (file instanceof Blob && file.size) {
        if (file.size > 8 * 1024 * 1024)
          return error("Choose an image up to 8 MB.");
        try {
          let data: Buffer = Buffer.from(await file.arrayBuffer());
          const part = form.get("part");
          if (part) {
            if (
              !usesMongoDB() ||
              typeof part !== "string" ||
              data.length > 4 * 1024 * 1024
            )
              return error("Invalid image part.");
            const first = await consumePart(part);
            if (!first) return error("Upload expired. Please retry.");
            data = Buffer.concat([first, data]);
          }
          const image = sharp(data, {
            limitInputPixels: 40000000,
          });
          const { format } = await image.metadata();
          if (!["jpeg", "png", "webp"].includes(format))
            return error("Use JPG, PNG or WebP.");
          bytes = await image
            .rotate()
            .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
            .webp({ quality: 88 })
            .toBuffer();
        } catch {
          return error(
            "Cannot read image. Use a JPG, PNG or WebP under 40 megapixels.",
          );
        }
      }
      if (bytes && usesMongoDB()) {
        try {
          uploaded = await uploadPhoto(id, bytes);
        } catch {
          return error("Photo upload failed. Please retry.", 502);
        }
      }
      const src = uploaded ?? (bytes ? "/api/photos/" + id : oldSrc);
      if (!src) return error("Choose an image.");
      const updated = { src, alt, caption: caption || alt };
      list[i === "new" ? list.length : i] = updated;
      if (!bytes) oldSrc = undefined;
    }
  } else if (body?.action === "chart") {
    const input = chart.safeParse(body);
    const snapshot = site.chart[0];
    if (!input.success || input.data.counts.length !== snapshot.slices.length)
      return error("Invalid project counts.");
    snapshot.slices.forEach((s, i) => (s.count = input.data.counts[i]));
    snapshot.totalProjects = input.data.counts.reduce((a, b) => a + b, 0);
    snapshot.ongoingProjects =
      snapshot.slices.find((s) => s.id === "ongoing")?.count ?? 0;
  } else return error("Unknown action");
  if (usesMongoDB()) {
    const collection = await sites();
    // Only one writer may publish a given revision, including the initial one.
    let saved = false;
    try {
      const result = await collection.replaceOne(
        { _id: "site", revision: site.revision },
        { ...site, revision: site.revision + 1 },
        { upsert: site.revision === 0 },
      );
      saved = !!(result.matchedCount || result.upsertedCount);
    } catch (e) {
      // A competing first publish already inserted the singleton.
      if (!(e instanceof Error && "code" in e && e.code === 11000)) throw e;
    }
    if (!saved) {
      if (uploaded) await discardPhoto(uploaded);
      return error("Reload before editing.", 409);
    }
    if (oldSrc?.startsWith("https://res.cloudinary.com/"))
      await discardPhoto(oldSrc);
  } else if (!saveLocal(site, id, bytes, oldSrc))
    return error("Reload before editing.", 409);
  revalidatePath("/");
  revalidatePath("/portfolio");
  return ok();
}
