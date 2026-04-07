import { DashboardView } from "@/components/views/dashboard-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Dashboard",
  description:
    "Review team pulse trends, mood distribution, blocker patterns, and a live people-ops dashboard.",
  path: "/dashboard",
});

export default function DashboardPage() {
  return <DashboardView />;
}
