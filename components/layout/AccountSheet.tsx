"use client";

import { useRouter } from "next/navigation";
import { Heart, MapPin, Phone, Wifi, Clock, Car } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { StoreLogo } from "@/components/stores/StoreLogo";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { useParkingStore } from "@/store/useParkingStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { getStoresByIds, mall } from "@/lib/data";
import { useToast } from "@/hooks/useToast";

interface AccountSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AccountSheet({ open, onOpenChange }: AccountSheetProps) {
  const favoriteIds = useFavoritesStore((s) => s.favoriteIds);
  const favoriteStores = getStoresByIds(favoriteIds);
  const savedSpot = useParkingStore((s) => s.savedSpot);
  const setPendingRoute = useNavigationStore((s) => s.setPendingRoute);
  const router = useRouter();
  const { success } = useToast();

  function findCar() {
    if (!savedSpot) return;
    setPendingRoute({
      type: "parking",
      levelId: savedSpot.levelId,
      levelName: savedSpot.levelName,
      section: savedSpot.section,
      spotNumber: savedSpot.spotNumber,
    });
    onOpenChange(false);
    router.push("/navigation");
    success("Будуємо маршрут до авто");
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent open={open} className="pb-8">
        <SheetHeader>
          <SheetTitle>Профіль</SheetTitle>
          <p className="text-sm text-muted-foreground">Гість GlobusMall</p>
        </SheetHeader>

        <div className="flex flex-col gap-5 px-5">
          <section className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Heart className="h-4 w-4 text-accent" />
              Обране ({favoriteStores.length})
            </div>
            {favoriteStores.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Додавайте магазини в обране, щоб швидко знаходити їх знову.
              </p>
            ) : (
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {favoriteStores.map((store) => (
                  <div
                    key={store.id}
                    className="flex w-20 shrink-0 flex-col items-center gap-1.5 text-center"
                  >
                    <StoreLogo store={store} size="lg" className="border border-border/60" />
                    <span className="line-clamp-2 text-[11px] leading-tight text-muted-foreground">
                      {store.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <Separator />

          <section className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Car className="h-4 w-4 text-accent" />
              Мій паркінг
            </div>
            {savedSpot ? (
              <div className="flex items-center justify-between rounded-xl bg-muted p-3">
                <div className="text-sm">
                  <p className="font-semibold text-foreground">
                    {savedSpot.levelName} · Сектор {savedSpot.section} · Місце {savedSpot.spotNumber}
                  </p>
                  <p className="text-xs text-muted-foreground">Збережено</p>
                </div>
                <Button size="sm" variant="accent" onClick={findCar}>
                  Знайти
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Ви ще не зберегли місце на паркінгу.</p>
            )}
          </section>

          <Separator />

          <section className="flex flex-col gap-3 text-sm text-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" />
              {mall.hours.open}–{mall.hours.close} щодня
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" />
              {mall.address}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent" />
              {mall.phone}
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-accent" />
              {mall.wifiSsid} · {mall.wifiPassword}
            </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}
