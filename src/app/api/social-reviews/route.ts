import { NextResponse } from "next/server";
import { getSocialAndReviewsData } from "@/lib/socialReviews";

export const revalidate = 1800;

export async function GET() {
  const data = await getSocialAndReviewsData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
