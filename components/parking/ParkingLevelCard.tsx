"use client";

import { BatteryCharging } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ParkingLevel } from "@/types";

interface ParkingLevelCardProps {
  level: ParkingLevel;
  onRememberSpot: (level: ParkingLevel) => void;
}

export function ParkingLevelCard({ level, onRememberSpot }: ParkingLevelCardProps) {
  const occupancy = Math.round(((level.total - level.free) / level.total) * 100);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/60 bg-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-base font-bold text-foreground">{level.name}</p>
          <p className="text-xs text-muted-foreground">{level.label}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-lg font-bold text-secondary">{level.free}</p>
          <p className="text-[11px] text-muted-foreground">вільно з {level.total}</p>
        </div>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-secondary transition-all"
          style={{ width: `${100 - occupancy}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <BatteryCharging className="h-4 w-4 text-accent" />
          EV-зарядки: {level.evFree}/{level.evChargers}
        </div>
        <Button size="sm" variant="accent" onClick={() => onRememberSpot(level)}>
          Я тут
        </Button>
      </div>
    </div>
  );
}
