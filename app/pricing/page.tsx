import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Compare the free, startup, and enterprise PulseBoard plans for growing remote and hybrid teams.",
  path: "/pricing",
});

const plans = [
  {
    name: "Free",
    price: "$0",
    note: "For small teams testing the ritual",
    features: [
      "Up to 10 teammates",
      "Daily check-ins and mood tracker",
      "Manager dashboard",
      "7-day report summary",
    ],
  },
  {
    name: "Startup",
    price: "$39",
    note: "For teams that need recurring reporting",
    features: [
      "Up to 50 teammates",
      "Anonymous mode controls",
      "Weekly and monthly reports",
      "Slack and email reminder settings",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "For multi-team people-ops workflows",
    features: [
      "Unlimited teammates",
      "Org-level reporting views",
      "Manager group comparisons",
      "Support and rollout planning",
    ],
  },
];

export default function PricingPage() {
  return (
    <PageShell
      eyebrow="Pricing"
      title="Simple plans for teams that want the signal, not the ceremony."
      description="PulseBoard is positioned like a practical people-ops tool: easy to trial, light to roll out, and clear about what teams get at each stage."
    >
      <section className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.highlight ? "surface-strong" : undefined}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{plan.name}</CardTitle>
                {plan.highlight ? <Badge variant="accent">Best starting point</Badge> : null}
              </div>
              <CardDescription>{plan.note}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <p className="text-4xl font-semibold tracking-tight">{plan.price}</p>
                <p className="mt-1 text-sm text-muted-foreground">per workspace / month</p>
              </div>
              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="mt-0.5 rounded-full bg-mint/25 p-1 text-success">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="w-full" variant={plan.highlight ? "default" : "secondary"}>
                <Link href="/check-in">
                  {plan.highlight ? "Try the startup flow" : "Explore the product"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="surface-strong">
          <CardHeader>
            <CardTitle>What pricing needs to signal here</CardTitle>
            <CardDescription>
              This portfolio version keeps the story grounded in team size, reporting depth, and rollout needs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>
              The free tier is generous enough to trial with one squad. Startup is the plan a team lead can justify quickly. Enterprise is there for people-ops teams that need broader rollout support.
            </p>
            <p>
              The point is to make the product feel believable in the HR-tech category without leaning on bloated pricing theatrics.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Typical buyer questions</CardTitle>
            <CardDescription>What a team lead or people-ops partner usually asks before they roll it out.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              "Can we keep blocker feedback anonymous by default?",
              "How fast can managers read the dashboard every morning?",
              "Will this work for hybrid teams across multiple time zones?",
              "Can I export a weekly summary without extra cleanup?",
            ].map((item) => (
              <div key={item} className="rounded-[1.4rem] border border-border bg-background/70 p-4 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 text-amber-strong" />
                  <span>{item}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
