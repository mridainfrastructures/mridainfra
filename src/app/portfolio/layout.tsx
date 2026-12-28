import { SiteContent } from "@/components/SiteContent";
import { content } from "@/lib/admin-store";

export const revalidate = 1800;

export default async function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteContent value={await content()}>{children}</SiteContent>;
}
