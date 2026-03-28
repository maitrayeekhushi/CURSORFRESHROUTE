"use client";

import { motion } from "framer-motion";
import { IndianRupee, Leaf, Route, Sparkles, Timer, Wind } from "lucide-react";
import type { RouteMetrics } from "@/data/mockData";
import { cn } from "@/lib/utils";

type RouteComparisonProps = {
  shortest: RouteMetrics;
  clean: RouteMetrics;
};

function Metric({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Route;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3">
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-white/5",
          accent
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">{label}</div>
        <div className="mt-0.5 text-sm font-semibold text-zinc-100">{value}</div>
      </div>
    </div>
  );
}

export function RouteComparison({ shortest, clean }: RouteComparisonProps) {
  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Route comparison</h3>
          <p className="text-xs text-zinc-500">Shortest vs optimized clean corridor</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
          <Sparkles className="h-3.5 w-3.5" />
          Recommended
        </span>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.06] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-widest text-red-300/90">Shortest</div>
            <Route className="h-4 w-4 text-red-300/80" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Metric
              icon={Route}
              label="Distance"
              value={`${shortest.distanceKm.toFixed(1)} km`}
              accent="border-red-500/25 text-red-200"
            />
            <Metric
              icon={Timer}
              label="Time"
              value={`${shortest.timeMin} min`}
              accent="border-red-500/25 text-red-200"
            />
            <Metric
              icon={Wind}
              label="AQI exposure"
              value={`${Math.round(shortest.aqiExposure)}`}
              accent="border-red-500/25 text-red-200"
            />
            <Metric
              icon={Leaf}
              label="Freshness"
              value={`${Math.round(shortest.freshnessPct)}%`}
              accent="border-red-500/25 text-red-200"
            />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-3 py-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <IndianRupee className="h-3.5 w-3.5 text-zinc-500" />
              Cost savings
            </span>
            <span className="font-semibold text-zinc-200">₹{shortest.costSavingsInr.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.08] p-4 shadow-[0_0_40px_rgba(52,211,153,0.12)]">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-200/90">
              Optimized clean
            </div>
            <Sparkles className="h-4 w-4 text-emerald-200/90" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Metric
              icon={Route}
              label="Distance"
              value={`${clean.distanceKm.toFixed(1)} km`}
              accent="border-emerald-500/25 text-emerald-200"
            />
            <Metric
              icon={Timer}
              label="Time"
              value={`${clean.timeMin} min`}
              accent="border-emerald-500/25 text-emerald-200"
            />
            <Metric
              icon={Wind}
              label="AQI exposure"
              value={`${Math.round(clean.aqiExposure)}`}
              accent="border-emerald-500/25 text-emerald-200"
            />
            <Metric
              icon={Leaf}
              label="Freshness"
              value={`${Math.round(clean.freshnessPct)}%`}
              accent="border-emerald-500/25 text-emerald-200"
            />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-black/20 px-3 py-2 text-xs text-emerald-100/90">
            <span className="inline-flex items-center gap-1.5">
              <IndianRupee className="h-3.5 w-3.5 text-emerald-300/80" />
              Cost savings
            </span>
            <span className="font-semibold text-emerald-100">₹{clean.costSavingsInr.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
