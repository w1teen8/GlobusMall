"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { useToast } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  storeId: string;
  storeName: string;
  size?: "sm" | "lg";
  className?: string;
}

export function FavoriteButton({ storeId, storeName, size = "sm", className }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(storeId));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const { toast } = useToast();

  function handleClick(e: React.MouseEvent) {
    e.stopPropagation();
    const willBeFavorite = !isFavorite;
    toggleFavorite(storeId);
    toast({
      title: willBeFavorite ? "Додано в обране" : "Видалено з обраного",
      description: storeName,
      variant: willBeFavorite ? "success" : "default",
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isFavorite ? "Видалити з обраного" : "Додати в обране"}
      aria-pressed={isFavorite}
      className={cn(
        "flex items-center justify-center rounded-full transition active:scale-90",
        size === "sm" ? "h-9 w-9 bg-muted" : "h-12 w-12 bg-muted",
        className
      )}
    >
      <motion.div initial={false} animate={{ scale: isFavorite ? [1, 1.3, 1] : 1 }} transition={{ duration: 0.3 }}>
        <Heart
          className={cn(size === "sm" ? "h-4 w-4" : "h-5 w-5", isFavorite ? "fill-destructive text-destructive" : "text-muted-foreground")}
        />
      </motion.div>
    </button>
  );
}
