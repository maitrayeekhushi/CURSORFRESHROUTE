"use client";

import { Activity, Bell, Menu, Settings, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type NavbarProps = {
  onMenu: () => void;
  systemOk: boolean;
};

export function Navbar({ onMenu, systemOk }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-white/5 bg-zinc-950/80 px-4 backdrop-blur-xl md:h-16 md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onMenu()}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:bg-white/10 md:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/30 to-orange-500/25 shadow-[0_0_24px_rgba(52,211,153,0.35)]">
            <ShieldCheck className="h-5 w-5 text-emerald-200" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-zinc-50">Fresh-Route Engine</div>
            <div className="text-[11px] text-zinc-500">Logistics · AQI · Freshness</div>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          onClick={() => toast.message("System heartbeat", { description: "Telemetry sync · 1.2s interval" })}
          className={cn(
            "hidden items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium transition sm:inline-flex",
            systemOk
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15"
              : "border-amber-500/30 bg-amber-500/10 text-amber-200"
          )}
        >
          <Activity className="h-3.5 w-3.5" />
          Live
        </button>
        <button
          type="button"
          onClick={() =>
            toast.success("Notifications", {
              description: "No new fleet alerts. Cold chain within tolerance.",
            })
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:bg-white/10"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() =>
            toast.info("Settings", { description: "Open the sidebar → Settings to configure preferences." })
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:bg-white/10"
          aria-label="Settings"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
