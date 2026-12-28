import App1, { Login } from "@/components/ui/app-1";
import { authenticated, dashboard } from "@/lib/admin-store";

export const dynamic = "force-dynamic";
export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ changed?: string }>;
}) {
  return (await authenticated()) ? (
    <App1 data={await dashboard()} />
  ) : (
    <Login changed={(await searchParams).changed} />
  );
}
