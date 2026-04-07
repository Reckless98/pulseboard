import { CheckInView } from "@/components/views/check-in-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Daily Check-In",
  description:
    "Capture energy, mood, blockers, wins, and anonymous feedback in a quick team check-in flow.",
  path: "/check-in",
});

export default function CheckInPage() {
  return <CheckInView />;
}
