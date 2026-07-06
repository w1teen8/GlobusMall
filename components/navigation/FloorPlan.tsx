"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, DoorOpen, Plus, Minus } from "lucide-react";
import { buildRoutePoints, pointsToSvgPath, estimateWalkMinutes } from "@/lib/pathfinding";
import type { Store, StorePosition } from "@/types";

interface FloorPlanProps {
  stores: Store[];
  fromPosition: StorePosition | null;
  toPosition: StorePosition | null;
  highlightedStoreId: string | null;
  onSelectStore: (store: Store) => void;
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 2;
const ZOOM_STEP = 0.25;

export function FloorPlan({
  stores,
  fromPosition,
  toPosition,
  highlightedStoreId,
  onSelectStore,
}: FloorPlanProps) {
  const [zoom, setZoom] = useState(1);
  const routePoints = fromPosition && toPosition ? buildRoutePoints(fromPosition, toPosition) : null;
  const walkMinutes = routePoints ? estimateWalkMinutes(routePoints) : null;
  const routeStart = routePoints?.[0];
  const routeEnd = routePoints?.[routePoints.length - 1];

  return (
    <div className="relative mx-5 overflow-hidden rounded-xl border border-border/60 bg-card shadow-card">
      <div className="h-80 w-full overflow-hidden">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full transition-transform duration-200 ease-out"
          style={{ transform: `scale(${zoom})` }}
        >
          <rect x="1" y="1" width="98" height="98" rx="4" fill="hsl(var(--muted))" />

          {/* road-style corridors */}
          <path
            d="M 50 8 L 50 94"
            fill="none"
            stroke="hsl(38 30% 88%)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M 20 68 L 80 68"
            fill="none"
            stroke="hsl(38 30% 88%)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M 50 8 L 50 94"
            fill="none"
            stroke="hsl(0 0% 100%)"
            strokeWidth="0.8"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M 20 68 L 80 68"
            fill="none"
            stroke="hsl(0 0% 100%)"
            strokeWidth="0.8"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
            opacity="0.8"
          />

          <g>
            <circle cx="50" cy="92" r="2.6" fill="hsl(var(--secondary))" stroke="white" strokeWidth="1" />
            <title>Вхід до ТЦ</title>
          </g>
          <g>
            <circle cx="50" cy="10" r="2.2" fill="hsl(var(--primary))" stroke="white" strokeWidth="1" />
            <title>Ескалатор</title>
          </g>

          {routePoints && (
            <>
              <motion.path
                d={pointsToSvgPath(routePoints)}
                fill="none"
                stroke="hsl(var(--secondary))"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
              {routeStart && (
                <circle cx={routeStart.x} cy={routeStart.y} r="2.4" fill="white" stroke="hsl(var(--secondary))" strokeWidth="1.4" />
              )}
              {routeEnd && (
                <circle cx={routeEnd.x} cy={routeEnd.y} r="2.8" fill="hsl(var(--secondary))" stroke="white" strokeWidth="1" />
              )}
            </>
          )}

          {stores.map((store) => {
            const active = store.id === highlightedStoreId;
            return (
              <g
                key={store.id}
                onClick={() => onSelectStore(store)}
                className="cursor-pointer"
                role="button"
                aria-label={store.name}
              >
                <circle
                  cx={store.position.x}
                  cy={store.position.y}
                  r={active ? 3.4 : 2.2}
                  fill={store.color}
                  stroke={active ? "hsl(var(--accent))" : "hsl(var(--card))"}
                  strokeWidth={active ? 1.2 : 0.6}
                />
                {active && (
                  <circle
                    cx={store.position.x}
                    cy={store.position.y}
                    r="5.5"
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="0.6"
                    className="animate-pulse-dot"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="absolute left-2 top-2 z-10 flex flex-col overflow-hidden rounded-lg border border-border/60 bg-background/95 shadow-card">
        <button
          type="button"
          aria-label="Наблизити"
          onClick={() => setZoom((z) => Math.min(ZOOM_MAX, +(z + ZOOM_STEP).toFixed(2)))}
          disabled={zoom >= ZOOM_MAX}
          className="flex h-7 w-7 items-center justify-center text-foreground transition active:bg-muted disabled:opacity-30"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <div className="h-px w-full bg-border" />
        <button
          type="button"
          aria-label="Віддалити"
          onClick={() => setZoom((z) => Math.max(ZOOM_MIN, +(z - ZOOM_STEP).toFixed(2)))}
          disabled={zoom <= ZOOM_MIN}
          className="flex h-7 w-7 items-center justify-center text-foreground transition active:bg-muted disabled:opacity-30"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">
        <DoorOpen className="h-3 w-3" /> Вхід
      </div>

      {walkMinutes && (
        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground shadow-glow">
          <MapPin className="h-3 w-3" /> ≈ {walkMinutes} хв пішки
        </div>
      )}
    </div>
  );
}
