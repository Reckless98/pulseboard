"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";
import { useIsClient } from "@/hooks/use-is-client";

export function SparklineChart({
  data,
}: {
  data: { date: string; value: number }[];
}) {
  const isClient = useIsClient();

  if (!isClient) {
    return <div className="h-14 w-full rounded-full bg-background/60" />;
  }

  return (
    <div className="h-14 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Tooltip
            cursor={false}
            contentStyle={{
              borderRadius: 14,
              border: "1px solid #dbc7b2",
              background: "rgba(255, 250, 244, 0.96)",
            }}
            formatter={(value) => [String(value ?? ""), "Pulse"]}
            labelFormatter={() => ""}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#de7e35"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
