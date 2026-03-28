"use client";

import { motion } from "framer-motion";
import { Activity, Truck } from "lucide-react";
import type { FleetTruck } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type FleetOverviewProps = {
  trucks: FleetTruck[];
};

function statusLabel(s: FleetTruck["status"]) {
  if (s === "en_route") return "En route";
  if (s === "idle") return "Idle";
  return "Delayed";
}

function healthLabel(h: FleetTruck["routeHealth"]) {
  if (h === "good") return "Healthy";
  if (h === "watch") return "Watch";
  return "Critical";
}

export function FleetOverview({ trucks }: FleetOverviewProps) {
  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Fleet overview</h3>
          <p className="text-xs text-zinc-500">Status · route health · freshness</p>
        </div>
        <button
          type="button"
          onClick={() => toast.message("Fleet sync", { description: "Pulled latest telematics (mock)." })}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-zinc-200 hover:bg-white/10"
        >
          <Activity className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/5">
        <div className="grid grid-cols-12 gap-2 border-b border-white/5 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          <div className="col-span-4">Truck</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3">Route</div>
          <div className="col-span-3 text-right">Fresh</div>
        </div>
        <div className="divide-y divide-white/5">
          {trucks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                toast.message(t.name, {
                  description: `Status: ${statusLabel(t.status)} · ${healthLabel(t.routeHealth)} · ${t.freshness}% freshness`,
                })
              }
              className="grid w-full grid-cols-12 items-center gap-2 px-3 py-3 text-left text-sm transition hover:bg-white/[0.03]"
            >
              <div className="col-span-4 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Truck className="h-4 w-4 text-emerald-300/90" />
                </span>
                <span className="font-medium text-zinc-100">{t.name}</span>
              </div>
              <div className="col-span-2">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                    t.status === "en_route" && "bg-emerald-500/15 text-emerald-200",
                    t.status === "idle" && "bg-zinc-500/15 text-zinc-200",
                    t.status === "delayed" && "bg-orange-500/15 text-orange-200"
                  )}
                >
                  {statusLabel(t.status)}
                </span>
              </div>
              <div className="col-span-3">
                <span
                  className={cn(
                    "text-xs font-medium",
                    t.routeHealth === "good" && "text-emerald-300",
                    t.routeHealth === "watch" && "text-orange-300",
                    t.routeHealth === "critical" && "text-red-400"
                  )}
                >
                  {healthLabel(t.routeHealth)}
                </span>
              </div>
              <div className="col-span-3 text-right tabular-nums text-zinc-200">{t.freshness}%</div>
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
