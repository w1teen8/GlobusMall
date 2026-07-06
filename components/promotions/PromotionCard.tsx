"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/common/CoverImage";
import { formatEndDate } from "@/lib/time";
import type { Promotion } from "@/types";

interface PromotionCardProps {
  promotion: Promotion;
  onOpen: () => void;
}

export function PromotionCard({ promotion, onOpen }: PromotionCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      className="overflow-hidden rounded-xl border border-border/60 bg-card shadow-card"
    >
      <div className="relative h-36 w-full">
        <CoverImage seed={promotion.id} emoji="🏷️" className="h-full w-full" />
        <Badge variant="accent" className="absolute left-3 top-3 text-sm">
          {promotion.discount}
        </Badge>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <h3 className="font-display text-base font-semibold leading-tight text-foreground">
          {promotion.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{promotion.description}</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">До {formatEndDate(promotion.endDate)}</span>
          <Button size="sm" variant="outline" onClick={onOpen}>
            Детальніше
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
