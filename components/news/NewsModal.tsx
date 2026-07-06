"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { CoverImage } from "@/components/common/CoverImage";
import { formatNewsDate } from "@/lib/time";
import type { NewsItem } from "@/types";

interface NewsModalProps {
  news: NewsItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NewsModal({ news, open, onOpenChange }: NewsModalProps) {
  // Retain the last non-null news item while the sheet animates closed, so the
  // content doesn't blank out before the exit transition finishes.
  const [current, setCurrent] = useState(news);
  useEffect(() => {
    if (news) setCurrent(news);
  }, [news]);

  if (!current) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent open={open} className="pb-8">
        <div className="relative h-40 w-full">
          <CoverImage seed={current.id} showEmoji={false} className="h-full w-full" />
        </div>

        <div className="flex flex-col gap-3 px-5 pt-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline">{current.category}</Badge>
            <span className="text-xs text-muted-foreground">{formatNewsDate(current.date)}</span>
          </div>
          <SheetTitle className="leading-tight">{current.title}</SheetTitle>
          <p className="text-sm leading-relaxed text-foreground/80">{current.content}</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
