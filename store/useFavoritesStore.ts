import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface FavoritesState {
  favoriteIds: string[];
  isFavorite: (storeId: string) => boolean;
  toggleFavorite: (storeId: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      isFavorite: (storeId) => get().favoriteIds.includes(storeId),
      toggleFavorite: (storeId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(storeId)
            ? state.favoriteIds.filter((id) => id !== storeId)
            : [...state.favoriteIds, storeId],
        })),
    }),
    {
      name: "globusmall-favorites",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
