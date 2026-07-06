"use client";

import { AnimatePresence } from "framer-motion";
import { StoreCard } from "@/components/stores/StoreCard";
import { EmptyState } from "@/components/common/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import type { Store } from "@/types";

interface StoreListProps {
  stores: Store[];
  highlightedStoreId: string | null;
  onSelect: (store: Store) => void;
  loading?: boolean;
}

export function StoreList({ stores, highlightedStoreId, onSelect, loading }: StoreListProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-2.5 px-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[76px] w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (stores.length === 0) {
    return <EmptyState title="Магазини не знайдено" description="Змініть фільтри або пошуковий запит" />;
  }

  return (
    <div className="flex flex-col gap-2.5 px-5">
      <AnimatePresence initial={false}>
        {stores.map((store) => (
          <StoreCard
            key={store.id}
            store={store}
            active={store.id === highlightedStoreId}
            onClick={() => onSelect(store)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
