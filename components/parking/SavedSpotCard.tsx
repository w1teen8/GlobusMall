"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import { uk } from "date-fns/locale";
import { Car, MapPinned, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SavedParkingSpot } from "@/types";

interface SavedSpotCardProps {
  spot: SavedParkingSpot;
  onFindCar: () => void;
  onForget: () => void;
}

export function SavedSpotCard({ spot, onFindCar, onForget }: SavedSpotCardProps) {
  const [, forceTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => forceTick((t) => t + 1), 30_000);
    return () => clearInterval(interval);
  }, []);

  const elapsed = formatDistanceToNowStrict(new Date(spot.savedAt), { locale: uk });

  return (
    <div className="mx-5 flex flex-col gap-4 rounded-xl bg-primary p-5 text-primary-foreground shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-accent">
          <MapPinned className="h-4 w-4" />
          Ваше місце збережено
        </div>
        <button onClick={onForget} aria-label="Забути місце" className="text-primary-foreground/60 transition active:scale-90">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="font-display text-3xl font-bold">{spot.spotNumber}</p>
          <p className="text-sm text-primary-foreground/70">
            {spot.levelName} · Сектор {spot.section}
          </p>
        </div>
        <p className="text-xs text-primary-foreground/60">На парковці {elapsed}</p>
      </div>

      <Button variant="accent" size="lg" className="w-full" onClick={onFindCar}>
        <Car className="h-4 w-4" />
        Знайти автомобіль
      </Button>
    </div>
  );
}
