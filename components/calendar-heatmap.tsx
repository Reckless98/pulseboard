import { format, parseISO } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { DailyPulsePoint } from "@/lib/types";
import { cn } from "@/lib/utils";

function getHeatColor(score: number) {
  if (score >= 4.4) return "bg-amber text-stone-900";
  if (score >= 3.7) return "bg-mint text-stone-900";
  if (score >= 3) return "bg-lilac text-stone-900";
  if (score >= 2.2) return "bg-[#dfb279] text-stone-900";
  return "bg-rose text-stone-900";
}

export function CalendarHeatmap({ data }: { data: DailyPulsePoint[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>30-day sentiment heatmap</CardTitle>
        <CardDescription>Each day blends mood score and completion rate into a quick scan.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-5 gap-3 sm:grid-cols-6 lg:grid-cols-10">
          {data.map((point) => (
            <div
              key={point.date}
              className={cn(
                "rounded-[1.25rem] border border-white/50 p-3 shadow-[var(--shadow-card)]",
                getHeatColor(point.moodScore),
              )}
              title={`${point.label}: pulse ${point.pulse}, completion ${point.completionRate}%`}
            >
              <div className="text-xs font-semibold opacity-75">{format(parseISO(point.date), "EEE")}</div>
              <div className="mt-2 text-xl font-semibold">{format(parseISO(point.date), "d")}</div>
              <div className="mt-3 text-xs font-medium opacity-80">{point.completionRate}% check-ins</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
