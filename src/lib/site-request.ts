import { digest, limited } from "./admin-store";
export const error = (error: string, status = 400) =>
  Response.json({ error }, { status });
export const ok = () => Response.json({ ok: true });
export async function guard(req: Request, max: number, size = 32768) {
  const origin = req.headers.get("origin");
  if (
    !origin ||
    !/^https?:\/\//.test(origin) ||
    new URL(origin).host !== req.headers.get("host")
  )
    return error("Invalid origin", 403);
  const length = Number(req.headers.get("content-length"));
  if (!length || length > size)
    return error("Request too large or empty.", 413);
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "local";
  if (await limited(digest(req.url.split("?")[0] + ip), max))
    return error("Too many requests. Please try again in ten minutes.", 429);
}
