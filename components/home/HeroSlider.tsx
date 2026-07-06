"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { CoverImage } from "@/components/common/CoverImage";
import type { Promotion } from "@/types";

interface HeroSliderProps {
  promotions: Promotion[];
  onSelect: (promotion: Promotion) => void;
}

const AUTOPLAY_MS = 4500;

export function HeroSlider({ promotions, onSelect }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function goTo(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex((next + promotions.length) % promotions.length);
  }

  useEffect(() => {
    if (promotions.length <= 1) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % promotions.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [promotions.length]);

  if (promotions.length === 0) return null;
  const current = promotions[index]!;

  return (
    <div className="relative mx-5 h-52 overflow-hidden rounded-xl shadow-soft">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.button
          key={current.id}
          type="button"
          custom={direction}
          initial={{ x: direction > 0 ? "100%" : "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction > 0 ? "-100%" : "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 32 }}
          onClick={() => onSelect(current)}
          className="absolute inset-0 h-full w-full text-left"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) goTo(index + 1);
            else if (info.offset.x > 60) goTo(index - 1);
          }}
        >
          <CoverImage seed={current.id} emoji="🏷️" className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5">
            <Badge variant="accent" className="w-fit text-sm">
              {current.discount}
            </Badge>
            <h3 className="font-display text-lg font-bold leading-tight text-primary-foreground">
              {current.title}
            </h3>
            <p className="line-clamp-1 text-sm text-primary-foreground/75">{current.description}</p>
          </div>
        </motion.button>
      </AnimatePresence>

      <div className="absolute right-4 top-4 z-10 flex gap-1.5">
        {promotions.slice(0, 6).map((p, i) => (
          <button
            key={p.id}
            aria-label={`Слайд ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-5 bg-accent" : "w-1.5 bg-primary-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
