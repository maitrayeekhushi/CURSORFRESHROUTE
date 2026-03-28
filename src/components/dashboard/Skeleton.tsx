"use client";

import { cn } from "@/lib/utils";

export function MapSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gradient-to-br from-zinc-900 via-zinc-950 to-black",
        className
      )}
    >
      <div className="flex h-full w-full flex-col justify-between p-6">
        <div className="h-4 w-1/3 rounded-full bg-white/5" />
        <div className="mx-auto h-48 w-48 rounded-full border border-white/5 bg-white/[0.03]" />
        <div className="space-y-2">
          <div className="h-3 w-full rounded-full bg-white/5" />
          <div className="h-3 w-2/3 rounded-full bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export function PanelSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-10 animate-pulse rounded-xl bg-white/5" />
      ))}
    </div>
  );
}
