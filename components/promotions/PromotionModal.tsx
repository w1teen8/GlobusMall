"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Route, CalendarClock, Store as StoreIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CoverImage } from "@/components/common/CoverImage";
import { StoreLogo } from "@/components/stores/StoreLogo";
import { useNavigationStore } from "@/store/useNavigationStore";
import { getStoresByIds } from "@/lib/data";
import { formatEndDate, daysUntil } from "@/lib/time";
import type { Promotion } from "@/types";

interface PromotionModalProps {
  promotion: Promotion | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PromotionModal({ promotion, open, onOpenChange }: PromotionModalProps) {
  const router = useRouter();
  const setPendingRoute = useNavigationStore((s) => s.setPendingRoute);

  // Retain the last non-null promotion while the sheet animates closed, so the
  // content doesn't blank out before the exit transition finishes.
  const [current, setCurrent] = useState(promotion);
  useEffect(() => {
    if (promotion) setCurrent(promotion);
  }, [promotion]);

  if (!current) return null;
  const stores = getStoresByIds(current.storeIds);
  const days = daysUntil(current.endDate);
  const storeLabel = stores.length === 1 ? stores[0]!.name : stores.length > 1 ? `${stores.length} магазини` : null;

  function goToStore(storeId: string) {
    setPendingRoute({ type: "store", storeId });
    onOpenChange(false);
    router.push("/navigation");
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent open={open} className="pb-8">
        <div className="relative h-40 w-full">
          <CoverImage seed={current.id} showEmoji={false} className="h-full w-full" />
        </div>

        <div className="flex flex-col gap-4 px-5 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              {current.discount} · Залишилось {days} дн.
            </Badge>
            {storeLabel && (
              <Badge variant="outline">
                <StoreIcon className="h-3 w-3" />
                {storeLabel}
              </Badge>
            )}
          </div>

          <div>
            <SheetTitle>{current.title}</SheetTitle>
          </div>

          <p className="text-sm leading-relaxed text-foreground/80">{current.fullDescription}</p>

          <div className="flex items-center gap-1.5 rounded-full bg-muted px-3.5 py-2 text-xs text-muted-foreground w-fit">
            <CalendarClock className="h-3.5 w-3.5" />
            Діє з {formatEndDate(current.startDate)} до {formatEndDate(current.endDate)}
          </div>

          {stores.length > 1 && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-foreground">Магазини-учасники</p>
              <div className="flex flex-col gap-2">
                {stores.map((store) => (
                  <button
                    key={store.id}
                    onClick={() => goToStore(store.id)}
                    className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-2.5 text-left transition active:scale-[0.98]"
                  >
                    <StoreLogo store={store} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{store.name}</p>
                      <p className="text-xs text-muted-foreground">{store.floor} пов. · прим. {store.room}</p>
                    </div>
                    <Route className="h-4 w-4 shrink-0 text-accent" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <Button
            variant="accent"
            size="lg"
            className="w-full"
            onClick={() => stores[0] && goToStore(stores[0].id)}
            disabled={stores.length === 0}
          >
            <Route className="h-4 w-4" />
            Побудувати маршрут
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
