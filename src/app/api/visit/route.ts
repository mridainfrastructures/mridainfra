import { usesMongoDB, recordVisit } from "@/lib/mongo";
import { z } from "zod";
import { db, today, digest } from "@/lib/admin-store";
import { guard, error, ok } from "@/lib/site-request";
const schema = z.object({
  visitor: z.string().uuid(),
  page: z.enum([
    "/",
    "/about",
    "/contact",
    "/portfolio",
    "/services",
    "/how-it-works",
    "/turnkey",
    "/why-mrida",
    "/cookie-policy",
    "/privacy-policy",
    "/terms-of-service",
  ]),
});
export async function POST(req: Request) {
  try {
    const blocked = await guard(req, 600, 512);
    if (blocked) return blocked;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return error("Invalid visit");
    if (usesMongoDB()) {
      await recordVisit(today(), parsed.data.page, digest(parsed.data.visitor));
      return ok();
    }
    db().prepare("DELETE FROM visits WHERE day<?").run(today(29));
    db()
      .prepare(
        "INSERT INTO visits(day,page,visitor) VALUES (?,?,?) ON CONFLICT(day,page,visitor) DO UPDATE SET views=views+1",
      )
      .run(today(), parsed.data.page, digest(parsed.data.visitor));
    return ok();
  } catch {
    return ok();
  }
}
