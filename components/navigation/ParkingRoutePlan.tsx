"use client";

import { motion } from "framer-motion";
import { Car, DoorOpen } from "lucide-react";
import { buildRoutePoints, pointsToSvgPath, estimateWalkMinutes } from "@/lib/pathfinding";
import type { StorePosition } from "@/types";

interface ParkingRoutePlanProps {
  levelName: string;
  section: string;
  spotNumber: string;
}

const COLS = 6;
const ROWS = 5;

function hashToIndex(value: string, max: number): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  return hash % max;
}

export function ParkingRoutePlan({ levelName, section, spotNumber }: ParkingRoutePlanProps) {
  const spotIndex = hashToIndex(`${section}${spotNumber}`, COLS * ROWS);
  const col = spotIndex % COLS;
  const row = Math.floor(spotIndex / COLS);

  const spotPosition: StorePosition = {
    x: 10 + col * ((100 - 20) / (COLS - 1)),
    y: 14 + row * ((80 - 14) / (ROWS - 1)),
  };
  const entrance: StorePosition = { x: 50, y: 94 };
  const routePoints = buildRoutePoints(entrance, spotPosition);
  const walkMinutes = estimateWalkMinutes(routePoints);

  return (
    <div className="relative mx-5 overflow-hidden rounded-xl border border-border/60 bg-card shadow-card">
      <div className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
        {levelName} · Сектор {section}
      </div>
      <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground shadow-glow">
        ≈ {walkMinutes} хв пішки
      </div>

      <svg viewBox="0 0 100 100" className="h-80 w-full">
        <rect x="1" y="1" width="98" height="98" rx="4" fill="hsl(var(--muted))" />

        {Array.from({ length: ROWS }).map((_, r) =>
          Array.from({ length: COLS }).map((_, c) => {
            const x = 10 + c * ((100 - 20) / (COLS - 1));
            const y = 14 + r * ((80 - 14) / (ROWS - 1));
            const isTarget = c === col && r === row;
            return (
              <rect
                key={`${r}-${c}`}
                x={x - 5.5}
                y={y - 4}
                width="11"
                height="8"
                rx="1.4"
                fill={isTarget ? "hsl(var(--accent))" : "hsl(var(--card))"}
                stroke="hsl(var(--border))"
                strokeWidth="0.5"
              />
            );
          })
        )}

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

        <circle cx={entrance.x} cy={entrance.y} r="2.6" fill="white" stroke="hsl(var(--secondary))" strokeWidth="1.4" />
        <text x={spotPosition.x} y={spotPosition.y + 1.2} textAnchor="middle" fontSize="3.6" fontWeight="700" fill="hsl(var(--accent-foreground))">
          {spotNumber}
        </text>
      </svg>

      <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">
        <DoorOpen className="h-3 w-3" /> Ліфт / вхід
      </div>
      <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">
        <Car className="h-3 w-3" /> Місце {spotNumber}
      </div>
    </div>
  );
}
