import { LandingView } from "@/components/views/landing-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Overview",
  description:
    "PulseBoard is a warm, production-style portfolio app for daily team check-ins, blocker visibility, and people-ops reporting.",
  path: "/",
});

export default function HomePage() {
  return <LandingView />;
}
