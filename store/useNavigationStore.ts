import { create } from "zustand";

export type PendingRoute =
  | { type: "store"; storeId: string }
  | { type: "parking"; levelId: string; levelName: string; section: string; spotNumber: string };

interface NavigationState {
  pendingRoute: PendingRoute | null;
  setPendingRoute: (route: PendingRoute) => void;
  consumePendingRoute: () => PendingRoute | null;
}

export const useNavigationStore = create<NavigationState>()((set, get) => ({
  pendingRoute: null,
  setPendingRoute: (route) => set({ pendingRoute: route }),
  consumePendingRoute: () => {
    const route = get().pendingRoute;
    set({ pendingRoute: null });
    return route;
  },
}));
