"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MapPinned, Route } from "lucide-react";
import type { HeatmapFeatureCollection, LngLat, RoutesFeatureCollection } from "@/data/mockData";
import { MapPlaceholder } from "./MapPlaceholder";
import { MapSkeleton } from "./Skeleton";

const MapHeroMap = dynamic(
  () => import("./MapHeroMap").then((m) => m.MapHeroMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full min-h-[320px]" /> }
);

type MapHeroProps = {
  token: string;
  heatmap: HeatmapFeatureCollection;
  routes: RoutesFeatureCollection;
  truckPosition: LngLat;
  origin: LngLat;
  dest: LngLat;
};

export function MapHero(props: MapHeroProps) {
  const hasToken = Boolean(props.token?.length);

  return (
    <motion.section
      layout
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(34,245,155,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_100%,rgba(255,120,60,0.1),transparent_50%)]" />

      <div className="relative flex flex-col gap-3 border-b border-white/5 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/90">
            <MapPinned className="h-4 w-4" />
            Live route canvas
          </div>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-50 md:text-xl">
            Fresh-Route Engine · AQI-aware logistics
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-emerald-200/90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            Clean route (solid)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-red-200/90">
            <Route className="h-3.5 w-3.5" />
            Shortest (dashed)
          </span>
        </div>
      </div>

      <div className="relative h-[min(52vh,560px)] w-full min-h-[300px]">
        {hasToken ? (
          <MapHeroMap {...props} />
        ) : (
          <MapPlaceholder />
        )}
      </div>
    </motion.section>
  );
}
