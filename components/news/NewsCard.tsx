"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/common/CoverImage";
import { formatNewsDate } from "@/lib/time";
import type { NewsItem } from "@/types";

interface NewsCardProps {
  news: NewsItem;
  onOpen: () => void;
}

export function NewsCard({ news, onOpen }: NewsCardProps) {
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
        <CoverImage seed={news.id} emoji="📰" className="h-full w-full" />
        <Badge variant="outline" className="absolute left-3 top-3 bg-background/90 text-[11px]">
          {news.category}
        </Badge>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <span className="text-xs text-muted-foreground">{formatNewsDate(news.date)}</span>
        <h3 className="font-display text-base font-semibold leading-tight text-foreground">{news.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{news.excerpt}</p>
        <Button size="sm" variant="outline" className="mt-1 w-fit" onClick={onOpen}>
          Читати повністю
        </Button>
      </div>
    </motion.div>
  );
}
