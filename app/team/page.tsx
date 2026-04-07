import { TeamView } from "@/components/views/team-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Team",
  description:
    "Browse the demo team directory with mood indicators, pulse sparklines, and individual pulse history.",
  path: "/team",
});

export default function TeamPage() {
  return <TeamView />;
}
