"use client";

import { motion } from "framer-motion";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TrendPoint } from "@/data/mockData";

type AqiTrendChartProps = {
  data: TrendPoint[];
};

export function AqiTrendChart({ data }: AqiTrendChartProps) {
  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">AQI trend · freshness overlay</h3>
          <p className="text-xs text-zinc-500">Simulated series along route time</p>
        </div>
      </div>

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="t" stroke="#71717a" tick={{ fill: "#a1a1aa", fontSize: 11 }} />
            <YAxis
              yAxisId="aqi"
              stroke="#fb923c"
              tick={{ fill: "#fdba74", fontSize: 11 }}
              domain={[0, "auto"]}
            />
            <YAxis
              yAxisId="fr"
              orientation="right"
              stroke="#34d399"
              tick={{ fill: "#6ee7b7", fontSize: 11 }}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(9,9,11,0.92)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                color: "#e4e4e7",
              }}
              labelStyle={{ color: "#a1a1aa" }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line
              yAxisId="aqi"
              type="monotone"
              dataKey="aqi"
              name="AQI"
              stroke="#fb923c"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              yAxisId="fr"
              type="monotone"
              dataKey="freshness"
              name="Freshness %"
              stroke="#22f59b"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  );
}
