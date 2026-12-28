import "server-only";
import { z } from "zod";
import snapshot from "@/data/instagram.json";
import type { InstagramFeedResult, InstagramPostItem } from "./socialReviews";

const mediaType = z.enum(["IMAGE","VIDEO","CAROUSEL_ALBUM"]);
const saved: InstagramFeedResult = {
  ...snapshot,
  status: "saved",
  posts: snapshot.posts.map(post => ({
    ...post,
    mediaType: mediaType.parse(post.mediaType),
  })),
};

const item = z.object({
  id: z.string().min(1),
  username: z.literal("mrida_infra"),
  media_type: mediaType,
  media_product_type: z.string().optional(),
  permalink: z.string().regex(/^https:\/\/(www\.)?instagram\.com\/(?:mrida_infra\/)?(?:reel|p|tv)\//),
  caption: z.string().nullish(),
  media_url: z.string().optional(),
  thumbnail_url: z.string().optional(),
  timestamp: z.string(),
  like_count: z.number().optional(),
  comments_count: z.number().optional(),
});

function postFromMedia(raw: unknown): InstagramPostItem | null {
  const parsed = item.safeParse(raw);
  if (!parsed.success) return null;
  const m = parsed.data;
  const date = new Date(m.timestamp);
  const imageUrl = m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url;
  if (!imageUrl?.startsWith("https://") || !Number.isFinite(date.getTime())) return null;
  const caption = m.caption || "";
  return {
    id: m.id,
    mediaType: m.media_type,
    mediaProductType: m.media_product_type,
    imageUrl,
    permalink: m.permalink,
    caption,
    cleanCaption: caption.replace(/#[\w\u0080-\uFFFF]+/g, "").replace(/\s+/g, " ").trim() ||
      "Featured design & build showcase by @mrida_infra.",
    date: date.toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata",
    }),
    likeCount: m.like_count ?? null,
    commentsCount: m.comments_count ?? null,
  };
}

export async function fetchLiveInstagramFeed(): Promise<InstagramFeedResult> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) return saved;
  try {
    const url = new URL("https://graph.instagram.com/me/media");
    url.searchParams.set("fields", [
      "id", "username", "media_type", "media_product_type", "media_url",
      "thumbnail_url", "permalink", "caption", "timestamp", "like_count", "comments_count",
    ].join(","));
    url.searchParams.set("limit", "12");
    const response = await fetch(url, {
      headers: { Authorization: "Bearer " + token },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (!response.ok) return saved;
    // Only return public post fields. Meta paging links may include credentials.
    const { data } = z.object({ data: z.array(z.unknown()) }).parse(await response.json());
    const posts = data.map(postFromMedia).filter((p): p is InstagramPostItem => !!p).slice(0, 8);
    if (!posts.length) return saved;
    return { ...saved, status: "live", posts, fetchedAt: new Date().toISOString() };
  } catch {
    return saved;
  }
}
