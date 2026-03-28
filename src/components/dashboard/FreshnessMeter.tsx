"use client";

import { motion } from "framer-motion";
import { ThermometerSun } from "lucide-react";
import { cn } from "@/lib/utils";

type FreshnessMeterProps = {
  value: number;
};

function band(pct: number): { label: string; color: string; ring: string } {
  if (pct >= 75) return { label: "Safe", color: "text-emerald-300", ring: "stroke-emerald-400" };
  if (pct >= 50) return { label: "Warning", color: "text-orange-300", ring: "stroke-orange-400" };
  return { label: "Critical", color: "text-red-400", ring: "stroke-red-500" };
}

export function FreshnessMeter({ value }: FreshnessMeterProps) {
  const pct = Math.max(0, Math.min(100, value));
  const b = band(pct);
  const circumference = 2 * Math.PI * 44;
  const dash = (pct / 100) * circumference;

  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Freshness meter</h3>
          <p className="text-xs text-zinc-500">Remaining shelf-life (simulated)</p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold",
            pct >= 75 && "border-emerald-500/25 bg-emerald-500/10 text-emerald-200",
            pct >= 50 && pct < 75 && "border-orange-500/25 bg-orange-500/10 text-orange-200",
            pct < 50 && "border-red-500/25 bg-red-500/10 text-red-200"
          )}
        >
          <ThermometerSun className="h-3.5 w-3.5" />
          {b.label}
        </span>
      </div>

      <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between">
        <div className="relative h-36 w-36">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" className="stroke-white/10" strokeWidth="10" fill="none" />
            <motion.circle
              cx="50"
              cy="50"
              r="44"
              className={cn(b.ring)}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDasharray: `0 ${circumference}` }}
              animate={{ strokeDasharray: `${dash} ${circumference - dash}` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ strokeDashoffset: 0 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className={cn("text-3xl font-semibold tabular-nums", b.color)}>{Math.round(pct)}%</div>
            <div className="text-[11px] text-zinc-500">shelf-life</div>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-2 text-xs text-zinc-400">
          <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">
            <span>Humidity stability</span>
            <span className="font-medium text-zinc-200">Stable</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">
            <span>Cold-chain delta</span>
            <span className="font-medium text-zinc-200">+0.6°C</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">
            <span>ETA confidence</span>
            <span className="font-medium text-emerald-200/90">High</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
