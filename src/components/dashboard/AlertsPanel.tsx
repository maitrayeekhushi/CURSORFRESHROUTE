"use client";

import { motion } from "framer-motion";
import { AlertTriangle, BellRing, Info } from "lucide-react";
import type { AlertItem } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type AlertsPanelProps = {
  alerts: AlertItem[];
};

function iconFor(severity: AlertItem["severity"]) {
  if (severity === "critical") return AlertTriangle;
  if (severity === "warning") return BellRing;
  return Info;
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Smart alerts</h3>
          <p className="text-xs text-zinc-500">Toasts + actionable cards</p>
        </div>
        <button
          type="button"
          onClick={() =>
            toast.message("Alert stream", {
              description: "Subscribed to reroute + freshness signals (simulated).",
            })
          }
          className="text-[11px] font-semibold text-emerald-300/90 hover:text-emerald-200"
        >
          Ping channel
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {alerts.map((a) => {
          const Icon = iconFor(a.severity);
          return (
            <button
              key={a.id}
              type="button"
              onClick={() =>
                toast[a.severity === "critical" ? "error" : a.severity === "warning" ? "warning" : "info"](
                  a.title,
                  { description: a.detail }
                )
              }
              className={cn(
                "w-full rounded-2xl border p-4 text-left transition hover:bg-white/[0.03]",
                a.severity === "critical" && "border-red-500/25 bg-red-500/[0.06]",
                a.severity === "warning" && "border-orange-500/25 bg-orange-500/[0.06]",
                a.severity === "info" && "border-sky-500/25 bg-sky-500/[0.05]"
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-black/20",
                    a.severity === "critical" && "border-red-500/30 text-red-200",
                    a.severity === "warning" && "border-orange-500/30 text-orange-200",
                    a.severity === "info" && "border-sky-500/30 text-sky-200"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-100">{a.title}</div>
                  <div className="mt-1 text-xs leading-relaxed text-zinc-400">{a.detail}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </motion.section>
  );
}
