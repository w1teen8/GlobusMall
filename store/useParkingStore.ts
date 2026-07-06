import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SavedParkingSpot } from "@/types";

interface ParkingState {
  savedSpot: SavedParkingSpot | null;
  saveSpot: (spot: Omit<SavedParkingSpot, "savedAt">) => void;
  clearSpot: () => void;
}

export const useParkingStore = create<ParkingState>()(
  persist(
    (set) => ({
      savedSpot: null,
      saveSpot: (spot) =>
        set({ savedSpot: { ...spot, savedAt: new Date().toISOString() } }),
      clearSpot: () => set({ savedSpot: null }),
    }),
    {
      name: "globusmall-parking",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
