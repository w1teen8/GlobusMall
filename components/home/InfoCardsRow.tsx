"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Clock, MapPin, Phone, SquareParking, Wifi, Copy } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/useToast";
import { useIsOpenNow } from "@/hooks/useIsOpenNow";
import { mall } from "@/lib/data";

const MallLocationMap = dynamic(
  () => import("@/components/common/MallLocationMap").then((m) => m.MallLocationMap),
  { ssr: false, loading: () => <div className="skeleton h-56 w-full rounded-lg" /> }
);

type SheetKind = "address" | "wifi" | null;

export function InfoCardsRow() {
  const [sheet, setSheet] = useState<SheetKind>(null);
  const router = useRouter();
  const { success } = useToast();
  const openNow = useIsOpenNow(mall.hours.open, mall.hours.close);

  const items = [
    {
      icon: Clock,
      label: "Час роботи",
      value: openNow ? "Відкрито" : "Закрито",
      onClick: () =>
        success(openNow ? "Ми відкриті" : "Ми закриті", `Щодня ${mall.hours.open}–${mall.hours.close}`),
    },
    { icon: MapPin, label: "Адреса", value: "Як пройти", onClick: () => setSheet("address") },
    { icon: Phone, label: "Контакти", value: "Зателефонувати", onClick: () => (window.location.href = `tel:${mall.phone}`) },
    { icon: SquareParking, label: "Паркінг", value: "Вільно", onClick: () => router.push("/parking") },
    { icon: Wifi, label: "Wi-Fi", value: "Безкоштовно", onClick: () => setSheet("wifi") },
  ];

  function copyWifi() {
    navigator.clipboard?.writeText(mall.wifiPassword).catch(() => {});
    success("Пароль скопійовано", mall.wifiPassword);
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 px-5">
        {items.map((item) => (
          <button
            key={item.label}
            onClick={item.onClick}
            className="flex w-full flex-col items-start gap-2 rounded-xl border border-border/60 bg-card p-3 text-left shadow-card transition active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent">
              <item.icon className="h-4 w-4" />
            </span>
            <span className="text-xs text-muted-foreground">{item.label}</span>
            <span className="text-xs font-semibold text-foreground">{item.value}</span>
          </button>
        ))}
      </div>

      <Sheet open={sheet === "address"} onOpenChange={(o) => !o && setSheet(null)}>
        <SheetContent open={sheet === "address"} className="pb-8">
          <SheetHeader>
            <SheetTitle>Як нас знайти</SheetTitle>
          </SheetHeader>
          <div className="px-5">
            <MallLocationMap />
            <p className="mt-3 text-sm text-foreground/80">{mall.address}</p>
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={sheet === "wifi"} onOpenChange={(o) => !o && setSheet(null)}>
        <SheetContent open={sheet === "wifi"} className="pb-8">
          <SheetHeader>
            <SheetTitle>Безкоштовний Wi-Fi</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-3 px-5">
            <div className="flex items-center justify-between rounded-xl bg-muted p-4">
              <div>
                <p className="text-xs text-muted-foreground">Мережа</p>
                <p className="font-semibold text-foreground">{mall.wifiSsid}</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-muted p-4">
              <div>
                <p className="text-xs text-muted-foreground">Пароль</p>
                <p className="font-semibold text-foreground">{mall.wifiPassword}</p>
              </div>
              <Button size="icon" variant="outline" onClick={copyWifi} aria-label="Скопіювати пароль">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
