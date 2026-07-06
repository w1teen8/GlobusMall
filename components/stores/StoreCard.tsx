"use client";

import { motion } from "framer-motion";
import { StoreLogo } from "@/components/stores/StoreLogo";
import { FavoriteButton } from "@/components/stores/FavoriteButton";
import { Badge } from "@/components/ui/badge";
import { useIsOpenNow } from "@/hooks/useIsOpenNow";
import { getCategoryById } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Store } from "@/types";

interface StoreCardProps {
  store: Store;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}

export function StoreCard({ store, onClick, active, className }: StoreCardProps) {
  const category = getCategoryById(store.categoryId);
  const openNow = useIsOpenNow(store.hours.open, store.hours.close);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition active:scale-[0.98]",
        active ? "border-accent bg-accent/10 shadow-glow" : "border-border/60 bg-card shadow-card",
        className
      )}
    >
      <StoreLogo store={store} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm font-semibold text-foreground">{store.name}</p>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>{category?.emoji}</span>
          <span className="truncate">{category?.name}</span>
          <span>·</span>
          <span>{store.floor} пов., {store.room}</span>
        </div>
        <div className="mt-1.5">
          <Badge variant={openNow ? "secondary" : "muted"} className="text-[10px]">
            {openNow ? "Відкрито" : "Закрито"} · до {store.hours.close}
          </Badge>
        </div>
      </div>
      <FavoriteButton storeId={store.id} storeName={store.name} />
    </motion.button>
  );
}
