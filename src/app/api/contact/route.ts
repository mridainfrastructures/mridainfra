import { usesMongoDB, addInquiry } from "@/lib/mongo";
import { z } from "zod";
import { db } from "@/lib/admin-store";
import { guard, error, ok } from "@/lib/site-request";

const field = z.string().trim().max(180);
const schema = z.object({
  name: field.min(1),
  phone: z
    .string()
    .trim()
    .max(32)
    .regex(/^[+0-9(). -]+$/)
    .refine((s) => s.replace(/\D/g, "").length >= 7),
  email: field.email().or(z.literal("")),
  projectType: field.min(1),
  location: field,
  message: z.string().trim().max(4000),
});
export async function POST(req: Request) {
  const blocked = await guard(req, 15);
  if (blocked) return blocked;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success)
    return error(
      "Check your name, phone number and email. Messages can be up to 4,000 characters.",
    );
  const { name, phone, email, projectType, location, message } = parsed.data;
  if (usesMongoDB())
    await addInquiry({ ...parsed.data, created: new Date().toISOString() });
  else
    db()
      .prepare(
        "INSERT INTO inquiries(created,name,phone,email,projectType,location,message) VALUES (?,?,?,?,?,?,?)",
      )
      .run(
        new Date().toISOString(),
        name,
        phone,
        email,
        projectType,
        location,
        message,
      );
  return ok();
}
