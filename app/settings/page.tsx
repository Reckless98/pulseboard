import { SettingsView } from "@/components/views/settings-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Settings",
  description:
    "Configure check-in timing, anonymity defaults, and notification preferences for the PulseBoard demo team.",
  path: "/settings",
});

export default function SettingsPage() {
  return <SettingsView />;
}
