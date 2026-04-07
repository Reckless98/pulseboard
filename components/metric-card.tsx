import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  trend?: number;
}

export function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  trend,
}: MetricCardProps) {
  const isPositive = typeof trend === "number" ? trend >= 0 : null;

  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col justify-between gap-5 p-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-ink-soft">{label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
          </div>
          <div className="rounded-2xl bg-panel-strong p-3 text-amber-strong">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm">
          <p className="text-muted-foreground">{detail}</p>
          {typeof trend === "number" ? (
            <div
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold",
                isPositive ? "bg-mint/25 text-success" : "bg-rose/20 text-danger",
              )}
            >
              {isPositive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
              {Math.abs(trend)}
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
