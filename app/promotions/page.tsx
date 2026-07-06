"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { PromotionCard } from "@/components/promotions/PromotionCard";
import { PromotionModal } from "@/components/promotions/PromotionModal";
import { EmptyState } from "@/components/common/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import { promotions } from "@/lib/data";
import { isPromotionExpired } from "@/lib/time";
import type { Promotion } from "@/types";

export default function PromotionsPage() {
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Promotion | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timeout);
  }, []);

  const active = promotions.filter((p) => !isPromotionExpired(p.endDate));

  return (
    <div className="flex flex-col gap-4 pb-4">
      <Header title="Акції" />

      <div className="flex flex-col gap-3 px-5">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-xl" />)
        ) : active.length === 0 ? (
          <EmptyState title="Зараз немає активних акцій" description="Завітайте пізніше — ми часто оновлюємо пропозиції" />
        ) : (
          active.map((promotion) => (
            <PromotionCard key={promotion.id} promotion={promotion} onOpen={() => setSelected(promotion)} />
          ))
        )}
      </div>

      <PromotionModal promotion={selected} open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)} />
    </div>
  );
}
