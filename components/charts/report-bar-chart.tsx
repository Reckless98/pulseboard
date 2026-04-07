"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useIsClient } from "@/hooks/use-is-client";
import type { DailyPulsePoint } from "@/lib/types";

export function ReportBarChart({ data }: { data: DailyPulsePoint[] }) {
  const isClient = useIsClient();

  if (!isClient) {
    return <div className="h-72 w-full rounded-[1.5rem] bg-background/60" />;
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: -16, right: 10, top: 12, bottom: 0 }}>
          <CartesianGrid stroke="#dbc7b2" strokeDasharray="4 6" vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#674f3c", fontSize: 12 }}
            minTickGap={18}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#674f3c", fontSize: 12 }}
            width={36}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 18,
              border: "1px solid #dbc7b2",
              background: "rgba(255, 250, 244, 0.96)",
            }}
          />
          <Bar dataKey="pulse" fill="#f4a65a" radius={[12, 12, 0, 0]} />
          <Bar dataKey="completionRate" fill="#97c9b4" radius={[12, 12, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
