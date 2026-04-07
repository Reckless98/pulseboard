"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useIsClient } from "@/hooks/use-is-client";

export function MoodDistributionChart({
  data,
}: {
  data: { mood: string; emoji: string; value: number; fill: string }[];
}) {
  const isClient = useIsClient();

  if (!isClient) {
    return <div className="h-72 w-full rounded-[1.5rem] bg-background/60" />;
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="mood"
            innerRadius={58}
            outerRadius={92}
            paddingAngle={4}
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell key={entry.mood} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 18,
              border: "1px solid #dbc7b2",
              background: "rgba(255, 250, 244, 0.96)",
            }}
            formatter={(value, name) => [String(value ?? ""), String(name ?? "")]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
