"use client";

import { useRouter } from "next/navigation";
import { CircleParking, BatteryCharging } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ParkingLevelCard } from "@/components/parking/ParkingLevelCard";
import { SavedSpotCard } from "@/components/parking/SavedSpotCard";
import { useParkingStore } from "@/store/useParkingStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useToast } from "@/hooks/useToast";
import { parkingLevels } from "@/lib/data";
import type { ParkingLevel } from "@/types";

const SECTIONS = ["A", "B", "C", "D"];

export default function ParkingPage() {
  const savedSpot = useParkingStore((s) => s.savedSpot);
  const saveSpot = useParkingStore((s) => s.saveSpot);
  const clearSpot = useParkingStore((s) => s.clearSpot);
  const setPendingRoute = useNavigationStore((s) => s.setPendingRoute);
  const router = useRouter();
  const { success } = useToast();

  const totalFree = parkingLevels.reduce((sum, l) => sum + l.free, 0);
  const totalSpaces = parkingLevels.reduce((sum, l) => sum + l.total, 0);
  const evFree = parkingLevels.reduce((sum, l) => sum + l.evFree, 0);
  const evTotal = parkingLevels.reduce((sum, l) => sum + l.evChargers, 0);

  function handleRememberSpot(level: ParkingLevel) {
    const section = SECTIONS[Math.floor(Math.random() * SECTIONS.length)]!;
    const spotNumber = `${section}-${Math.floor(Math.random() * 40) + 1}`;
    saveSpot({ levelId: level.id, levelName: level.name, section, spotNumber });
    success("Місце збережено", `${level.name} · Сектор ${section} · Місце ${spotNumber}`);
  }

  function handleFindCar() {
    if (!savedSpot) return;
    setPendingRoute({
      type: "parking",
      levelId: savedSpot.levelId,
      levelName: savedSpot.levelName,
      section: savedSpot.section,
      spotNumber: savedSpot.spotNumber,
    });
    router.push("/navigation");
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      <Header title="Паркінг" />

      {savedSpot && (
        <SavedSpotCard spot={savedSpot} onFindCar={handleFindCar} onForget={clearSpot} />
      )}

      <div className="mx-5 flex items-center gap-4 rounded-xl border border-border/60 bg-card p-4 shadow-card">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/15 text-secondary">
          <CircleParking className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <p className="font-display text-2xl font-bold text-foreground">
            {totalFree} <span className="text-sm font-normal text-muted-foreground">з {totalSpaces} вільно</span>
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <BatteryCharging className="h-3.5 w-3.5 text-accent" />
            EV-зарядки: {evFree}/{evTotal} вільно
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-5">
        {parkingLevels.map((level) => (
          <ParkingLevelCard key={level.id} level={level} onRememberSpot={handleRememberSpot} />
        ))}
      </div>
    </div>
  );
}
