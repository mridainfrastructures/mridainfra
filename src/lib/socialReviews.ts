import { fetchLiveInstagramFeed } from "./instagram";

export interface InstagramPostItem {
  id: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  mediaProductType?: string;
  imageUrl: string;
  permalink: string;
  caption: string;
  cleanCaption: string;
  date: string;
  likeCount: number | null;
  commentsCount: number | null;
}

export interface InstagramFeedResult {
  status: "live" | "saved";
  username: string;
  displayName: string;
  avatarUrl: string;
  profileUrl: string;
  posts: InstagramPostItem[];
  fetchedAt: string;
}

export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  authorProfileUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
}

export interface GoogleBusinessResult {
  status: "live" | "unconfigured" | "error";
  businessName: string;
  rating: number | null;
  userRatingCount: number | null;
  mapsUrl: string;
  reviews: GoogleReviewItem[];
  message?: string;
  fetchedAt: string;
}

export interface SocialAndReviewsPayload {
  instagram: InstagramFeedResult;
  google: GoogleBusinessResult;
}

const MRIDA_MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=Mrida+Infra+VL+Puram+Rehmath+Nagar+Colony+Rajamahendravaram";

type PlacesApiReview = {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
};

type PlacesApiResponse = {
  id?: string;
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesApiReview[];
};

export async function fetchLiveGoogleBusinessReviews(): Promise<GoogleBusinessResult> {
  const fetchedAt = new Date().toISOString();
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey) {
    return {
      status: "unconfigured",
      businessName: "Mrida Infra",
      rating: null,
      userRatingCount: null,
      mapsUrl: MRIDA_MAPS_SEARCH_URL,
      reviews: [],
      message:
        "Add GOOGLE_PLACES_API_KEY (and optional GOOGLE_PLACE_ID) in .env.local to stream live Google Business ratings and verified client reviews.",
      fetchedAt,
    };
  }

  try {
    let placeData: PlacesApiResponse | null = null;

    if (placeId) {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
        {
          headers: {
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask":
              "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
          },
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(8000),
        }
      );
      if (!res.ok) {
        return {
          status: "error",
          businessName: "Mrida Infra",
          rating: null,
          userRatingCount: null,
          mapsUrl: MRIDA_MAPS_SEARCH_URL,
          reviews: [],
          message: `Google Places API responded with status ${res.status}.`,
          fetchedAt,
        };
      }
      placeData = (await res.json()) as PlacesApiResponse;
    } else {
      const res = await fetch(
        "https://places.googleapis.com/v1/places:searchText",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask":
              "places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.reviews",
          },
          body: JSON.stringify({
            textQuery:
              "Mrida Infra, VL Puram, Rehmath Nagar Colony, Rajamahendravaram",
            languageCode: "en",
          }),
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(8000),
        }
      );
      if (!res.ok) {
        return {
          status: "error",
          businessName: "Mrida Infra",
          rating: null,
          userRatingCount: null,
          mapsUrl: MRIDA_MAPS_SEARCH_URL,
          reviews: [],
          message: `Google Places Search responded with status ${res.status}.`,
          fetchedAt,
        };
      }
      const searchJson = (await res.json()) as { places?: PlacesApiResponse[] };
      placeData = searchJson.places?.[0] ?? null;
    }

    if (!placeData) {
      return {
        status: "error",
        businessName: "Mrida Infra",
        rating: null,
        userRatingCount: null,
        mapsUrl: MRIDA_MAPS_SEARCH_URL,
        reviews: [],
        message: "No matching Google Business listing returned.",
        fetchedAt,
      };
    }

    const reviews: GoogleReviewItem[] = (placeData.reviews || [])
      .map((rev, idx) => ({
        id: rev.name || `google-review-${idx}`,
        authorName: rev.authorAttribution?.displayName || "Google Reviewer",
        authorPhotoUrl: rev.authorAttribution?.photoUri,
        authorProfileUrl: rev.authorAttribution?.uri,
        rating: typeof rev.rating === "number" ? rev.rating : 5,
        relativeTimeDescription: rev.relativePublishTimeDescription || "",
        text: rev.text?.text || rev.originalText?.text || "",
      }))
      .filter((rev) => rev.text.trim().length > 0);

    return {
      status: "live",
      businessName: placeData.displayName?.text || "Mrida Infra",
      rating: typeof placeData.rating === "number" ? placeData.rating : null,
      userRatingCount:
        typeof placeData.userRatingCount === "number"
          ? placeData.userRatingCount
          : null,
      mapsUrl: placeData.googleMapsUri || MRIDA_MAPS_SEARCH_URL,
      reviews,
      fetchedAt,
    };
  } catch {
    return {
      status: "error",
      businessName: "Mrida Infra",
      rating: null,
      userRatingCount: null,
      mapsUrl: MRIDA_MAPS_SEARCH_URL,
      reviews: [],
      message: "Unable to reach Google Places API right now.",
      fetchedAt,
    };
  }
}

export async function getSocialAndReviewsData(): Promise<SocialAndReviewsPayload> {
  const [instagram, google] = await Promise.all([
    fetchLiveInstagramFeed(),
    fetchLiveGoogleBusinessReviews(),
  ]);
  return { instagram, google };
}
