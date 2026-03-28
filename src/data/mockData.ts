export type LngLat = [number, number];

export type RouteMetrics = {
  distanceKm: number;
  timeMin: number;
  aqiExposure: number;
  freshnessPct: number;
  costSavingsInr: number;
};

export type FleetTruck = {
  id: string;
  name: string;
  status: "en_route" | "idle" | "delayed";
  routeHealth: "good" | "watch" | "critical";
  freshness: number;
};

export type AlertItem = {
  id: string;
  title: string;
  detail: string;
  severity: "info" | "warning" | "critical";
};

export type TrendPoint = {
  t: string;
  aqi: number;
  freshness: number;
};

export type AiInsight = {
  spoilageRisk: "low" | "medium" | "high";
  action: "continue" | "reroute";
  summary: string;
};

/** Build two demo routes between origin and destination (lng, lat). */
export function buildRoutes(origin: LngLat, dest: LngLat) {
  const mid: LngLat = [(origin[0] + dest[0]) / 2, (origin[1] + dest[1]) / 2];
  const dx = dest[0] - origin[0];
  const dy = dest[1] - origin[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bend = Math.min(0.04, len * 0.15);

  const shortest: LngLat[] = [
    origin,
    [(origin[0] + mid[0]) / 2 + nx * bend * 0.2, (origin[1] + mid[1]) / 2 + ny * bend * 0.2],
    mid,
    [(mid[0] + dest[0]) / 2 - nx * bend * 0.15, (mid[1] + dest[1]) / 2 - ny * bend * 0.15],
    dest,
  ];

  const clean: LngLat[] = [
    origin,
    [mid[0] + nx * bend * 1.4, mid[1] + ny * bend * 1.4],
    [(mid[0] + dest[0]) / 2 + nx * bend * 0.9, (mid[1] + dest[1]) / 2 + ny * bend * 0.9],
    dest,
  ];

  return { shortest, clean };
}

/** Scatter heatmap points in bbox with intensity 0–1 (mapped to green/orange/red). */
export type HeatmapFeatureCollection = {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    properties: { intensity: number };
    geometry: { type: "Point"; coordinates: [number, number] };
  }>;
};

export function buildHeatmapPoints(
  origin: LngLat,
  dest: LngLat,
  count = 120
): HeatmapFeatureCollection {
  const minLng = Math.min(origin[0], dest[0]) - 0.02;
  const maxLng = Math.max(origin[0], dest[0]) + 0.02;
  const minLat = Math.min(origin[1], dest[1]) - 0.02;
  const maxLat = Math.max(origin[1], dest[1]) + 0.02;
  const features: HeatmapFeatureCollection["features"] = [];

  const seed = (origin[0] + origin[1]) * 1000;
  const rnd = (i: number) => {
    const x = Math.sin(seed + i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < count; i++) {
    const lng = minLng + rnd(i) * (maxLng - minLng);
    const lat = minLat + rnd(i + 17) * (maxLat - minLat);
    const distToMid = Math.hypot(lng - (origin[0] + dest[0]) / 2, lat - (origin[1] + dest[1]) / 2);
    const intensity = Math.min(1, 0.25 + rnd(i + 3) * 0.75 + distToMid * 8);
    features.push({
      type: "Feature",
      properties: { intensity },
      geometry: { type: "Point", coordinates: [lng, lat] },
    });
  }

  return { type: "FeatureCollection", features };
}

export type RoutesFeatureCollection = {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    id?: string;
    properties: Record<string, string | number | boolean>;
    geometry: { type: "LineString"; coordinates: LngLat[] };
  }>;
};

export function routesCollection(
  shortest: LngLat[],
  clean: LngLat[]
): RoutesFeatureCollection {
  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "shortest",
        properties: { kind: "shortest" },
        geometry: { type: "LineString", coordinates: shortest },
      },
      {
        type: "Feature",
        id: "clean",
        properties: { kind: "clean" },
        geometry: { type: "LineString", coordinates: clean },
      },
    ],
  };
}

export function metricsForMode(
  mode: "distance" | "freshness",
  baseShort: RouteMetrics,
  baseClean: RouteMetrics
): { shortest: RouteMetrics; clean: RouteMetrics } {
  if (mode === "distance") {
    return {
      shortest: { ...baseShort },
      clean: {
        ...baseClean,
        distanceKm: baseClean.distanceKm * 1.08,
        timeMin: baseClean.timeMin * 1.05,
        costSavingsInr: Math.round(baseClean.costSavingsInr * 0.85),
      },
    };
  }
  return {
    shortest: {
      ...baseShort,
      aqiExposure: baseShort.aqiExposure * 1.12,
      freshnessPct: baseShort.freshnessPct * 0.97,
    },
    clean: { ...baseClean },
  };
}

export const defaultOrigin: LngLat = [72.8777, 19.076];
export const defaultDest: LngLat = [72.935, 19.045];

export const baseMetricsShort: RouteMetrics = {
  distanceKm: 12.4,
  timeMin: 38,
  aqiExposure: 68,
  freshnessPct: 82,
  costSavingsInr: 0,
};

export const baseMetricsClean: RouteMetrics = {
  distanceKm: 14.1,
  timeMin: 42,
  aqiExposure: 41,
  freshnessPct: 94,
  costSavingsInr: 1280,
};

export const fleetMock: FleetTruck[] = [
  { id: "t1", name: "MH-12 FR 2044", status: "en_route", routeHealth: "good", freshness: 91 },
  { id: "t2", name: "MH-01 CX 8821", status: "idle", routeHealth: "watch", freshness: 76 },
  { id: "t3", name: "MH-14 ZQ 1102", status: "delayed", routeHealth: "critical", freshness: 58 },
];

export const alertsMock: AlertItem[] = [
  {
    id: "a1",
    title: "High pollution ahead",
    detail: "AQI spike near BKC — rerouting suggested for freshness preservation.",
    severity: "warning",
  },
  {
    id: "a2",
    title: "Freshness dropping faster",
    detail: "Cold-chain variance +2°C vs plan — ETA buffer shrinking.",
    severity: "critical",
  },
];

export function buildTrendSeries(): TrendPoint[] {
  return Array.from({ length: 12 }, (_, i) => ({
    t: `${8 + i}:00`,
    aqi: 35 + Math.sin(i / 2) * 22 + i * 1.5,
    freshness: 98 - i * 2.1 - Math.sin(i) * 1.2,
  }));
}

export function aiInsightFor(mode: "distance" | "freshness", freshness: number): AiInsight {
  if (mode === "freshness" || freshness < 72) {
    return {
      spoilageRisk: freshness < 65 ? "high" : "medium",
      action: "reroute",
      summary:
        "Pollution corridor ahead will accelerate spoilage. Clean route reduces AQI exposure with acceptable time cost.",
    };
  }
  return {
    spoilageRisk: "low",
    action: "continue",
    summary: "Cold chain stable. Shortest path remains viable; monitor AQI if wind shifts.",
  };
}
