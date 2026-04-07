import { ReportsView } from "@/components/views/reports-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Reports",
  description:
    "Open weekly and monthly pulse reports with key metrics, trend arrows, blocker themes, and exportable summaries.",
  path: "/reports",
});

export default function ReportsPage() {
  return <ReportsView />;
}
