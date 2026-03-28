"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  aiInsightFor,
  alertsMock,
  baseMetricsClean,
  baseMetricsShort,
  buildHeatmapPoints,
  buildRoutes,
  buildTrendSeries,
  defaultDest,
  defaultOrigin,
  fleetMock,
  metricsForMode,
  routesCollection,
  type LngLat,
} from "@/data/mockData";
import { AiInsights } from "./AiInsights";
import { AlertsPanel } from "./AlertsPanel";
import { AqiTrendChart } from "./AqiTrendChart";
import { FleetOverview } from "./FleetOverview";
import { FreshnessMeter } from "./FreshnessMeter";
import { LocationPanel } from "./LocationPanel";
import { MapHero } from "./MapHero";
import { Navbar } from "./Navbar";
import { OptimizeToggle, type OptimizeMode } from "./OptimizeToggle";
import { RouteComparison } from "./RouteComparison";
import { PanelSkeleton, MapSkeleton } from "./Skeleton";
import { Sidebar, type NavKey } from "./Sidebar";

function corridorScale(origin: LngLat, dest: LngLat) {
  const d = Math.hypot(dest[0] - origin[0], dest[1] - origin[1]);
  return Math.max(0.82, Math.min(1.28, 0.88 + d * 95));
}

export function DashboardShell() {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";
  const [mobileMenu, setMobileMenu] = useState(false);
  const [nav, setNav] = useState<NavKey>("dashboard");
  const [ready, setReady] = useState(false);
  const [optimizeMode, setOptimizeMode] = useState<OptimizeMode>("freshness");
  const [origin, setOrigin] = useState<LngLat>(defaultOrigin);
  const [dest, setDest] = useState<LngLat>(defaultDest);
  const [truckIdx, setTruckIdx] = useState(0);
  const [freshness, setFreshness] = useState(94);
  const [trend, setTrend] = useState(() => buildTrendSeries());

  const { clean, geo } = useMemo(() => {
    const r = buildRoutes(origin, dest);
    return { clean: r.clean, geo: routesCollection(r.shortest, r.clean) };
  }, [origin, dest]);

  const heatmap = useMemo(() => buildHeatmapPoints(origin, dest), [origin, dest]);

  const metricsPair = useMemo(() => {
    const s = corridorScale(origin, dest);
    const shortAdj = {
      ...baseMetricsShort,
      distanceKm: baseMetricsShort.distanceKm * s,
      timeMin: Math.round(baseMetricsShort.timeMin * s),
    };
    const cleanAdj = {
      ...baseMetricsClean,
      distanceKm: baseMetricsClean.distanceKm * s,
      timeMin: Math.round(baseMetricsClean.timeMin * s),
      costSavingsInr: Math.round(baseMetricsClean.costSavingsInr * s),
    };
    return metricsForMode(optimizeMode, shortAdj, cleanAdj);
  }, [origin, dest, optimizeMode]);

  const insight = useMemo(
    () => aiInsightFor(optimizeMode, metricsPair.clean.freshnessPct),
    [optimizeMode, metricsPair.clean.freshnessPct]
  );

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 1100);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (clean.length < 2) return;
    const id = window.setInterval(() => setTruckIdx((i) => (i + 1) % clean.length), 460);
    return () => window.clearInterval(id);
  }, [clean]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFreshness((f) => Math.max(44, Math.min(99, f + (Math.random() - 0.51) * 1.1)));
      setTrend(buildTrendSeries());
    }, 2400);
    return () => window.clearInterval(id);
  }, [origin, dest, optimizeMode]);

  useEffect(() => {
    const id = window.setInterval(() => {
      toast.message("Realtime telemetry", {
        description: "Cold-chain + AQI fused stream (mock) · jitter ±0.4°C",
      });
    }, 26000);
    return () => window.clearInterval(id);
  }, []);

  const freshnessWarned = useRef(false);
  useEffect(() => {
    if (freshness < 70 && !freshnessWarned.current) {
      freshnessWarned.current = true;
      toast.warning("Freshness dropping faster than expected", {
        description: "Consider switching optimize mode to Freshness.",
        id: "fresh-drop",
      });
    }
    if (freshness >= 78) freshnessWarned.current = false;
  }, [freshness]);

  const truckPosition = clean[truckIdx] ?? clean[0];

  const scrollTo = (key: NavKey) => {
    const map: Record<NavKey, string> = {
      dashboard: "section-dashboard",
      routes: "section-routes",
      analytics: "section-analytics",
      settings: "section-settings",
    };
    document.getElementById(map[key])?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNav = (key: NavKey) => {
    setNav(key);
    scrollTo(key);
  };

  const onApplyCoords = (o: LngLat, d: LngLat) => {
    setOrigin(o);
    setDest(d);
    setTruckIdx(0);
  };

  return (
    <div className="min-h-full">
      <Navbar onMenu={() => setMobileMenu(true)} systemOk />

      <div className="flex min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)]">
        <Sidebar
          active={nav}
          onSelect={handleNav}
          mobileOpen={mobileMenu}
          onCloseMobile={() => setMobileMenu(false)}
        />

        <main className="relative flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8">
            {!ready ? (
              <div className="space-y-6">
                <MapSkeleton className="h-[min(52vh,560px)] min-h-[300px] rounded-3xl" />
                <PanelSkeleton rows={6} />
              </div>
            ) : (
              <>
                <div id="section-dashboard" className="scroll-mt-24 space-y-6">
                  <OptimizeToggle
                    mode={optimizeMode}
                    onChange={(m) => {
                      setOptimizeMode(m);
                      toast.success("Optimizer objective updated", {
                        description:
                          m === "freshness"
                            ? "Biasing toward clean-air corridors & freshness preservation."
                            : "Biasing toward shortest distance & time.",
                      });
                    }}
                  />

                  <MapHero
                    token={token}
                    heatmap={heatmap}
                    routes={geo}
                    truckPosition={truckPosition}
                    origin={origin}
                    dest={dest}
                  />
                </div>

                <div id="section-routes" className="scroll-mt-24 space-y-6">
                  <RouteComparison shortest={metricsPair.shortest} clean={metricsPair.clean} />
                  <div className="grid gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">
                      <AlertsPanel alerts={alertsMock} />
                    </div>
                    <div className="space-y-6">
                      <FreshnessMeter value={freshness} />
                    </div>
                  </div>
                </div>

                <div id="section-analytics" className="scroll-mt-24 space-y-6">
                  <div className="grid gap-6 lg:grid-cols-2">
                    <AqiTrendChart data={trend} />
                    <FleetOverview trucks={fleetMock} />
                  </div>
                  <AiInsights insight={insight} />
                </div>

                <div id="section-settings" className="scroll-mt-24 space-y-6 pb-16">
                  <LocationPanel
                    key={`${origin[0]}|${origin[1]}|${dest[0]}|${dest[1]}`}
                    origin={origin}
                    dest={dest}
                    onApply={onApplyCoords}
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
