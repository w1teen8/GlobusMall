"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { HeroSlider } from "@/components/home/HeroSlider";
import { InfoCardsRow } from "@/components/home/InfoCardsRow";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FloorsSection } from "@/components/home/FloorsSection";
import { PromotionModal } from "@/components/promotions/PromotionModal";
import { promotions } from "@/lib/data";
import { isPromotionExpired } from "@/lib/time";
import type { Promotion } from "@/types";

export default function HomePage() {
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);
  const activePromotions = promotions.filter((p) => !isPromotionExpired(p.endDate)).slice(0, 8);

  return (
    <div className="flex flex-col gap-6 pb-4">
      <Header />

      <HeroSlider promotions={activePromotions} onSelect={setSelectedPromotion} />

      <InfoCardsRow />

      <section className="flex flex-col gap-3">
        <h2 className="px-5 font-display text-lg font-bold text-foreground">Категорії</h2>
        <CategoryGrid />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="px-5 font-display text-lg font-bold text-foreground">Поверхи</h2>
        <FloorsSection />
      </section>

      <PromotionModal
        promotion={selectedPromotion}
        open={Boolean(selectedPromotion)}
        onOpenChange={(open) => !open && setSelectedPromotion(null)}
      />
    </div>
  );
}
