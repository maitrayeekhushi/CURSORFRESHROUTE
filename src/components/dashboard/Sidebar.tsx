"use client";

import {
  BarChart3,
  Gauge,
  LayoutDashboard,
  Map as MapIcon,
  Route,
  Settings,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export type NavKey = "dashboard" | "routes" | "analytics" | "settings";

const items: { key: NavKey; label: string; icon: typeof LayoutDashboard; hint: string }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, hint: "Operations overview" },
  { key: "routes", label: "Routes", icon: MapIcon, hint: "Route library & history" },
  { key: "analytics", label: "Analytics", icon: BarChart3, hint: "AQI & freshness trends" },
  { key: "settings", label: "Settings", icon: Settings, hint: "API keys & preferences" },
];

type SidebarProps = {
  active: NavKey;
  onSelect: (n: NavKey) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

export function Sidebar({ active, onSelect, mobileOpen, onCloseMobile }: SidebarProps) {
  const handle = (key: NavKey) => {
    onSelect(key);
    const meta = items.find((i) => i.key === key);
    toast.message(meta?.label ?? "Navigate", { description: meta?.hint });
    onCloseMobile();
  };

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 p-3">
      <div className="mb-2 flex items-center justify-between px-2 md:hidden">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">Menu</span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      {items.map((it) => {
        const Icon = it.icon;
        const isActive = active === it.key;
        return (
          <button
            key={it.key}
            type="button"
            onClick={() => handle(it.key)}
            className={cn(
              "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition",
              isActive
                ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.12)]"
                : "border border-transparent text-zinc-400 hover:border-white/10 hover:bg-white/5 hover:text-zinc-100"
            )}
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition",
                isActive && "border-emerald-500/30 bg-emerald-500/15 text-emerald-200"
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="flex flex-col">
              <span className="font-medium">{it.label}</span>
              <span className="text-[11px] text-zinc-500 group-hover:text-zinc-400">{it.hint}</span>
            </span>
          </button>
        );
      })}
      <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-3">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          <Route className="h-3.5 w-3.5" />
          Quick tip
        </div>
        <p className="mt-2 text-xs leading-relaxed text-zinc-500">
          Toggle <span className="text-emerald-400/90">Freshness</span> to bias the solver toward clean-air
          corridors.
        </p>
      </div>
    </nav>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-zinc-950/50 md:flex md:flex-col">
        <div className="flex h-16 items-center border-b border-white/5 px-5">
          <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
          <span className="ml-2 text-xs font-medium text-zinc-400">Control</span>
        </div>
        {nav}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              aria-label="Close overlay"
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute left-0 top-0 flex h-full w-[min(88vw,320px)] flex-col border-r border-white/10 bg-zinc-950 shadow-2xl"
            >
              <div className="flex h-14 items-center border-b border-white/5 px-4">
                <Gauge className="mr-2 h-5 w-5 text-emerald-400" />
                <span className="text-sm font-semibold text-zinc-100">Navigation</span>
              </div>
              {nav}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
