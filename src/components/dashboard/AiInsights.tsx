"use client";

import { motion } from "framer-motion";
import { Brain, CheckCircle2, Navigation2, ShieldAlert } from "lucide-react";
import type { AiInsight } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type AiInsightsProps = {
  insight: AiInsight;
};

export function AiInsights({ insight }: AiInsightsProps) {
  const risk =
    insight.spoilageRisk === "high"
      ? { label: "High spoilage risk", cls: "border-red-500/25 bg-red-500/10 text-red-200" }
      : insight.spoilageRisk === "medium"
        ? { label: "Medium spoilage risk", cls: "border-orange-500/25 bg-orange-500/10 text-orange-200" }
        : { label: "Low spoilage risk", cls: "border-emerald-500/25 bg-emerald-500/10 text-emerald-200" };

  const action =
    insight.action === "reroute"
      ? { label: "Suggested action: Reroute", Icon: Navigation2 }
      : { label: "Suggested action: Continue", Icon: CheckCircle2 };

  const ActIcon = action.Icon;

  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-500/25 bg-violet-500/10">
            <Brain className="h-5 w-5 text-violet-200" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">AI insights</h3>
            <p className="text-xs text-zinc-500">Predictions from mock optimization graph</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toast.message("Model", { description: "Explainability: gradient boosted + AQI kernel (dummy)." })}
          className="text-[11px] font-semibold text-violet-300/90 hover:text-violet-200"
        >
          Why?
        </button>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <button
          type="button"
          onClick={() => toast.warning(risk.label, { description: insight.summary })}
          className={cn("rounded-2xl border p-4 text-left transition hover:bg-white/[0.03]", risk.cls)}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest opacity-80">
            <ShieldAlert className="h-4 w-4" />
            Spoilage
          </div>
          <div className="mt-2 text-sm font-semibold">{risk.label}</div>
        </button>

        <button
          type="button"
          onClick={() => toast.success(action.label, { description: insight.summary })}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:bg-white/[0.05]"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
            <ActIcon className="h-4 w-4 text-emerald-300" />
            Policy
          </div>
          <div className="mt-2 text-sm font-semibold text-zinc-100">{action.label}</div>
        </button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-zinc-400">{insight.summary}</p>
    </motion.section>
  );
}
