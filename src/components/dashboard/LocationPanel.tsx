"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Crosshair, MapPin, Navigation } from "lucide-react";
import type { LngLat } from "@/data/mockData";
import { toast } from "sonner";

type LocationPanelProps = {
  origin: LngLat;
  dest: LngLat;
  onApply: (o: LngLat, d: LngLat) => void;
};

function fmt(n: number) {
  return Number.isFinite(n) ? String(n) : "";
}

export function LocationPanel({ origin, dest, onApply }: LocationPanelProps) {
  const [olng, setOlng] = useState(fmt(origin[0]));
  const [olat, setOlat] = useState(fmt(origin[1]));
  const [dlng, setDlng] = useState(fmt(dest[0]));
  const [dlat, setDlat] = useState(fmt(dest[1]));
  const [locLoading, setLocLoading] = useState(false);

  const apply = () => {
    const o0 = parseFloat(olng);
    const o1 = parseFloat(olat);
    const d0 = parseFloat(dlng);
    const d1 = parseFloat(dlat);
    const bad =
      !Number.isFinite(o0) ||
      !Number.isFinite(o1) ||
      !Number.isFinite(d0) ||
      !Number.isFinite(d1) ||
      Math.abs(o1) > 90 ||
      Math.abs(d1) > 90 ||
      Math.abs(o0) > 180 ||
      Math.abs(d0) > 180;
    if (bad) {
      toast.error("Invalid coordinates", {
        description: "Use decimal degrees: lng ∈ [-180,180], lat ∈ [-90,90].",
      });
      return;
    }
    onApply([o0, o1], [d0, d1]);
    toast.success("Route anchors updated", {
      description: "Map bounds + mock metrics recalculated for the new corridor.",
    });
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported", { description: "Try manual coordinates." });
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lng = pos.coords.longitude;
        const lat = pos.coords.latitude;
        setOlng(fmt(lng));
        setOlat(fmt(lat));
        setLocLoading(false);
        const nd0 = parseFloat(dlng);
        const nd1 = parseFloat(dlat);
        onApply([lng, lat], [Number.isFinite(nd0) ? nd0 : dest[0], Number.isFinite(nd1) ? nd1 : dest[1]]);
        toast.success("Location acquired", { description: "Origin set to your position." });
      },
      (err) => {
        setLocLoading(false);
        toast.error("Location error", { description: err.message || "Permission denied" });
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  return (
    <motion.section
      className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 backdrop-blur-xl"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Location & corridor</h3>
          <p className="text-xs text-zinc-500">Type manually or use device location for origin</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={useMyLocation}
            disabled={locLoading}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/15 disabled:opacity-60"
          >
            <Crosshair className={`h-4 w-4 ${locLoading ? "animate-spin" : ""}`} />
            {locLoading ? "Locating…" : "Use my location"}
          </button>
          <button
            type="button"
            onClick={apply}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-100 transition hover:bg-white/10"
          >
            <Navigation className="h-4 w-4" />
            Apply coordinates
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
            <MapPin className="h-3.5 w-3.5 text-emerald-300" />
            Origin
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] text-zinc-500">
              Longitude
              <input
                value={olng}
                onChange={(e) => setOlng(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-500/40"
                inputMode="decimal"
                placeholder="72.8777"
              />
            </label>
            <label className="text-[11px] text-zinc-500">
              Latitude
              <input
                value={olat}
                onChange={(e) => setOlat(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-500/40"
                inputMode="decimal"
                placeholder="19.0760"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
            <MapPin className="h-3.5 w-3.5 text-orange-300" />
            Destination
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] text-zinc-500">
              Longitude
              <input
                value={dlng}
                onChange={(e) => setDlng(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-orange-500/40"
                inputMode="decimal"
                placeholder="72.9350"
              />
            </label>
            <label className="text-[11px] text-zinc-500">
              Latitude
              <input
                value={dlat}
                onChange={(e) => setDlat(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-orange-500/40"
                inputMode="decimal"
                placeholder="19.0450"
              />
            </label>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
