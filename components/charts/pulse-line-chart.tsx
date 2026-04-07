"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useIsClient } from "@/hooks/use-is-client";
import type { DailyPulsePoint } from "@/lib/types";

export function PulseLineChart({ data }: { data: DailyPulsePoint[] }) {
  const isClient = useIsClient();

  if (!isClient) {
    return <div className="h-72 w-full rounded-[1.5rem] bg-background/60" />;
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -16, right: 10, top: 12, bottom: 0 }}>
          <defs>
            <linearGradient id="pulseFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f4a65a" stopOpacity={0.36} />
              <stop offset="95%" stopColor="#f4a65a" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#dbc7b2" strokeDasharray="4 6" vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#674f3c", fontSize: 12 }}
            minTickGap={18}
          />
          <YAxis
            yAxisId="pulse"
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#674f3c", fontSize: 12 }}
            width={36}
          />
          <YAxis yAxisId="energy" hide domain={[1, 5]} orientation="right" />
          <Tooltip
            cursor={{ stroke: "#de7e35", strokeDasharray: "4 6" }}
            contentStyle={{
              borderRadius: 18,
              border: "1px solid #dbc7b2",
              background: "rgba(255, 250, 244, 0.96)",
              boxShadow: "0 18px 40px -28px rgba(84, 49, 23, 0.42)",
            }}
            formatter={(value, name) => {
              if (name === "pulse") return [String(value ?? ""), "Pulse"];
              if (name === "energy") return [`${value ?? ""}/5`, "Energy"];
              return [String(value ?? ""), String(name ?? "")];
            }}
          />
          <Area
            yAxisId="pulse"
            type="monotone"
            dataKey="pulse"
            stroke="#de7e35"
            fill="url(#pulseFill)"
            strokeWidth={3}
          />
          <Line
            yAxisId="energy"
            type="monotone"
            dataKey="energy"
            stroke="#97c9b4"
            strokeWidth={2}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
