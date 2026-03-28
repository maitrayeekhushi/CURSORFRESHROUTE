"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Truck } from "lucide-react";

export function MapPlaceholder() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_#0d1f17_0%,_#050608_55%,_#020203_100%)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(34,245,155,0.06)_0%,transparent_40%,rgba(255,120,60,0.05)_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px]" />

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 240" preserveAspectRatio="none">
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22f59b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22f59b" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff4d4d" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ff4d4d" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 40 180 Q 120 40 200 100 T 360 60"
          fill="none"
          stroke="url(#g2)"
          strokeWidth="3"
          strokeDasharray="8 10"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <motion.path
          d="M 40 180 Q 200 200 360 60"
          fill="none"
          stroke="url(#g1)"
          strokeWidth="4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.15, ease: "easeInOut" }}
        />
      </svg>

      <motion.div
        className="absolute left-[18%] top-[58%] flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/35 bg-zinc-950/75 shadow-[0_0_28px_rgba(34,245,155,0.4)] backdrop-blur-md"
        animate={{ x: [0, 120, 220, 300], y: [0, -40, -90, -120] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      >
        <Truck className="h-5 w-5 text-emerald-300" />
      </motion.div>

      <div className="relative z-10 mx-6 max-w-md rounded-2xl border border-white/10 bg-zinc-950/70 p-6 text-center shadow-[0_0_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10">
          <Navigation className="h-6 w-6 text-amber-300" />
        </div>
        <p className="text-sm font-medium text-zinc-100">Mapbox token required</p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
          Create a free token at mapbox.com, then add{" "}
          <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-emerald-300/90">
            NEXT_PUBLIC_MAPBOX_TOKEN
          </code>{" "}
          to <code className="font-mono text-[11px] text-zinc-500">.env.local</code>. The placeholder
          animation keeps the hero alive while you configure it.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-zinc-500">
          <MapPin className="h-3.5 w-3.5" />
          Live AQI heatmap + dual routes load after token is set.
        </div>
      </div>
    </div>
  );
}
