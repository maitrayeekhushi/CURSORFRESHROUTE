"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Map, {
  Layer,
  Marker,
  NavigationControl,
  Source,
  type MapRef,
} from "react-map-gl/mapbox";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Truck } from "lucide-react";
import type { HeatmapFeatureCollection, LngLat, RoutesFeatureCollection } from "@/data/mockData";

type MapHeroMapProps = {
  token: string;
  heatmap: HeatmapFeatureCollection;
  routes: RoutesFeatureCollection;
  truckPosition: LngLat;
  origin: LngLat;
  dest: LngLat;
};

export function MapHeroMap({
  token,
  heatmap,
  routes,
  truckPosition,
  origin,
  dest,
}: MapHeroMapProps) {
  const mapRef = useRef<MapRef>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const fit = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const bounds = new mapboxgl.LngLatBounds();
    bounds.extend(origin);
    bounds.extend(dest);
    bounds.extend(truckPosition);
    map.fitBounds(bounds, { padding: 100, maxZoom: 14, duration: 900 });
  }, [origin, dest, truckPosition]);

  useEffect(() => {
    if (!mapLoaded) return;
    fit();
  }, [mapLoaded, fit]);

  const routeLines = useMemo(() => {
    const shortest = routes.features.find((f) => f.properties.kind === "shortest");
    const clean = routes.features.find((f) => f.properties.kind === "clean");
    return { shortest, clean };
  }, [routes]);

  return (
    <Map
      ref={mapRef}
      mapboxAccessToken={token}
      mapStyle="mapbox://styles/mapbox/dark-v11"
      initialViewState={{
        longitude: (origin[0] + dest[0]) / 2,
        latitude: (origin[1] + dest[1]) / 2,
        zoom: 11.5,
      }}
      style={{ width: "100%", height: "100%" }}
      attributionControl={false}
      onLoad={() => {
        setMapLoaded(true);
      }}
    >
      <NavigationControl position="top-right" />

      <Source id="heatmap-src" type="geojson" data={heatmap}>
        <Layer
          id="aqi-heat"
          type="heatmap"
          paint={{
            "heatmap-weight": ["get", "intensity"],
            "heatmap-intensity": 1.1,
            "heatmap-radius": 38,
            "heatmap-color": [
              "interpolate",
              ["linear"],
              ["heatmap-density"],
              0,
              "rgba(0,255,140,0)",
              0.35,
              "rgba(0,255,160,0.35)",
              0.65,
              "rgba(255,140,0,0.55)",
              1,
              "rgba(255,60,60,0.75)",
            ],
            "heatmap-opacity": 0.85,
          }}
        />
      </Source>

      {routeLines.shortest && (
        <Source id="route-short" type="geojson" data={routeLines.shortest}>
          <Layer
            id="line-short"
            type="line"
            paint={{
              "line-color": "#ff4d4d",
              "line-width": 4,
              "line-opacity": 0.95,
              "line-dasharray": [2, 2],
            }}
          />
        </Source>
      )}

      {routeLines.clean && (
        <Source id="route-clean" type="geojson" data={routeLines.clean}>
          <Layer
            id="line-clean"
            type="line"
            paint={{
              "line-color": "#22f59b",
              "line-width": 5,
              "line-opacity": 0.95,
            }}
          />
        </Source>
      )}

      <Marker longitude={origin[0]} latitude={origin[1]} anchor="bottom">
        <div className="flex h-3 w-3 rounded-full border-2 border-emerald-400/80 bg-emerald-500 shadow-[0_0_20px_rgba(52,211,153,0.9)]" />
      </Marker>
      <Marker longitude={dest[0]} latitude={dest[1]} anchor="bottom">
        <div className="flex h-3 w-3 rounded-full border-2 border-orange-400/80 bg-orange-500 shadow-[0_0_20px_rgba(251,146,60,0.9)]" />
      </Marker>

      <Marker longitude={truckPosition[0]} latitude={truckPosition[1]} anchor="center">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/40 bg-zinc-950/80 shadow-[0_0_30px_rgba(34,245,155,0.45)] backdrop-blur-md">
          <Truck className="h-5 w-5 text-emerald-300" aria-hidden />
        </div>
      </Marker>
    </Map>
  );
}
