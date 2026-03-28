"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, Leaf, Ruler } from "lucide-react";
import { cn } from "@/lib/utils";

export type OptimizeMode = "distance" | "freshness";

type OptimizeToggleProps = {
  mode: OptimizeMode;
  onChange: (m: OptimizeMode) => void;
};

export function OptimizeToggle({ mode, onChange }: OptimizeToggleProps) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-zinc-950/40 p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
        <ArrowLeftRight className="h-4 w-4 text-zinc-400" />
        Optimize for
      </div>
      <div className="flex rounded-2xl border border-white/10 bg-black/30 p-1">
        <button
          type="button"
          onClick={() => onChange("distance")}
          className={cn(
            "relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition",
            mode === "distance" ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
          )}
        >
          {mode === "distance" && (
            <motion.span
              layoutId="opt-pill"
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400/90 to-red-500/90 shadow-[0_0_24px_rgba(251,113,133,0.35)]"
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            <Ruler className="h-4 w-4" />
            Distance
          </span>
        </button>
        <button
          type="button"
          onClick={() => onChange("freshness")}
          className={cn(
            "relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition",
            mode === "freshness" ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
          )}
        >
          {mode === "freshness" && (
            <motion.span
              layoutId="opt-pill"
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400/90 to-teal-500/90 shadow-[0_0_24px_rgba(52,211,153,0.35)]"
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            <Leaf className="h-4 w-4" />
            Freshness
          </span>
        </button>
      </div>
    </div>
  );
}
