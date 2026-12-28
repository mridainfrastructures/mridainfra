import { SiteContent } from "@/components/SiteContent";
import { content, type Content } from "@/lib/admin-store";
import Navbar from "@/components/Navbar";
import ScrollytellingStage from "@/components/ScrollytellingStage";
import ArchitecturalSections from "@/components/ArchitecturalSections";
import { getSocialAndReviewsData } from "@/lib/socialReviews";
import {
  BALCONY_SPACE,
  PORTFOLIO_SPACES,
  PROJECT_ANALYTICS_BY_YEAR,
} from "@/data/architecturalData";
import { showcase } from "@/data/showcase";

export const dynamic = "force-dynamic";

async function getSafeSiteContent(): Promise<Content> {
  try {
    return await content();
  } catch {
    return {
      gallery: showcase,
      portfolio: [...PORTFOLIO_SPACES, BALCONY_SPACE],
      chart: PROJECT_ANALYTICS_BY_YEAR,
      revision: 0,
    };
  }
}

export default async function HomePage() {
  const [socialData, siteContent] = await Promise.all([
    getSocialAndReviewsData(),
    getSafeSiteContent(),
  ]);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <Navbar />
      <ScrollytellingStage />
      <SiteContent value={siteContent}>
        <ArchitecturalSections socialData={socialData} />
      </SiteContent>
    </main>
  );
}
