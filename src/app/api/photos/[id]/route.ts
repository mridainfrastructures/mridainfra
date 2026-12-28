import {usesMongoDB} from "@/lib/mongo";
import { db } from "@/lib/admin-store";
export const dynamic = "force-dynamic";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if(usesMongoDB())return new Response(null,{status:404});
  const row = db()
    .prepare("SELECT bytes FROM photos WHERE id=?")
    .get((await params).id);
  if (!row) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(row.bytes as Uint8Array), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public,max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
