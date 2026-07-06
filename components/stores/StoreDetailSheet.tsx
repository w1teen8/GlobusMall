"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, MapPin, Route } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CoverImage } from "@/components/common/CoverImage";
import { StoreLogo } from "@/components/stores/StoreLogo";
import { FavoriteButton } from "@/components/stores/FavoriteButton";
import { useIsOpenNow } from "@/hooks/useIsOpenNow";
import { useNavigationStore } from "@/store/useNavigationStore";
import { getCategoryById } from "@/lib/data";
import type { Store } from "@/types";

interface StoreDetailSheetProps {
  store: Store | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StoreDetailSheet({ store, open, onOpenChange }: StoreDetailSheetProps) {
  const router = useRouter();
  const setPendingRoute = useNavigationStore((s) => s.setPendingRoute);

  // Retain the last non-null store while the sheet animates closed, so the
  // content doesn't blank out before the exit transition finishes.
  const [current, setCurrent] = useState(store);
  useEffect(() => {
    if (store) setCurrent(store);
  }, [store]);

  const openNow = useIsOpenNow(current?.hours.open ?? "00:00", current?.hours.close ?? "00:00");

  if (!current) return null;
  const category = getCategoryById(current.categoryId);

  function handleRoute() {
    if (!current) return;
    setPendingRoute({ type: "store", storeId: current.id });
    onOpenChange(false);
    router.push("/navigation");
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent open={open} className="pb-8">
        <div className="relative h-44 w-full">
          <CoverImage seed={current.id} emoji={category?.emoji} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="flex flex-col gap-4 px-5 pt-2">
          <div className="flex items-start gap-3">
            <StoreLogo store={current} size="lg" className="-mt-10 border-4 border-background" />
            <div className="min-w-0 flex-1 pt-1">
              <SheetTitle>{current.name}</SheetTitle>
              <p className="text-sm text-muted-foreground">
                {category?.emoji} {category?.name}
              </p>
            </div>
            <FavoriteButton storeId={current.id} storeName={current.name} size="lg" />
          </div>

          <p className="text-sm leading-relaxed text-foreground/80">{current.description}</p>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={openNow ? "secondary" : "muted"}>
              <Clock className="h-3 w-3" />
              {openNow ? "Відкрито зараз" : "Закрито"} · {current.hours.open}–{current.hours.close}
            </Badge>
            <Badge variant="outline">
              <MapPin className="h-3 w-3" />
              {current.floor} поверх · прим. {current.room}
            </Badge>
          </div>

          <Button variant="accent" size="lg" className="w-full" onClick={handleRoute}>
            <Route className="h-4 w-4" />
            Побудувати маршрут
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
