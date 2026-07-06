"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, List, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { RouteBar } from "@/components/navigation/RouteBar";
import { FilterBar } from "@/components/navigation/FilterBar";
import { FloorPlan } from "@/components/navigation/FloorPlan";
import { ParkingRoutePlan } from "@/components/navigation/ParkingRoutePlan";
import { StoreList } from "@/components/navigation/StoreList";
import { StorePickerSheet } from "@/components/navigation/StorePickerSheet";
import { StoreDetailSheet } from "@/components/stores/StoreDetailSheet";
import { useNavigationStore } from "@/store/useNavigationStore";
import { stores, getStoreById, getStoresByFloor } from "@/lib/data";
import { isOpenNow } from "@/lib/time";
import type { Store, StorePosition } from "@/types";

const ENTRANCE: StorePosition = { x: 50, y: 92 };

interface ParkingTarget {
  levelName: string;
  section: string;
  spotNumber: string;
}

export function NavigationScreen() {
  const searchParams = useSearchParams();

  const [floor, setFloor] = useState(() => Number(searchParams.get("floor")) || 1);
  const [category, setCategory] = useState<string | null>(searchParams.get("category"));
  const [search, setSearch] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  const [fromStoreId, setFromStoreId] = useState<string | null>(null);
  const [toStoreId, setToStoreId] = useState<string | null>(null);
  const [highlightedStoreId, setHighlightedStoreId] = useState<string | null>(null);
  const [detailStore, setDetailStore] = useState<Store | null>(null);
  const [picker, setPicker] = useState<"from" | "to" | null>(null);
  const [parkingTarget, setParkingTarget] = useState<ParkingTarget | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const [originFloor, setOriginFloor] = useState<number | null>(null);

  const pendingRoute = useNavigationStore((s) => s.pendingRoute);
  const consumePendingRoute = useNavigationStore((s) => s.consumePendingRoute);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!pendingRoute) return;
    const route = consumePendingRoute();
    if (!route) return;
    if (route.type === "store") {
      const store = getStoreById(route.storeId);
      if (store) {
        setParkingTarget(null);
        setOriginFloor(store.floor !== floor ? floor : null);
        setToStoreId(store.id);
        setFloor(store.floor);
        setHighlightedStoreId(store.id);
      }
    } else if (route.type === "parking") {
      setParkingTarget({ levelName: route.levelName, section: route.section, spotNumber: route.spotNumber });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingRoute]);

  const toStore = toStoreId ? getStoreById(toStoreId) ?? null : null;
  const fromStore = fromStoreId ? getStoreById(fromStoreId) ?? null : null;

  const fromPosition = fromStore && fromStore.floor === floor ? fromStore.position : ENTRANCE;
  const toPosition = toStore && toStore.floor === floor ? toStore.position : null;
  const originFloorForNotice = fromStore ? fromStore.floor : originFloor;
  const crossFloorNotice =
    toStore && originFloorForNotice !== null && originFloorForNotice !== toStore.floor
      ? `«${toStore.name}» на ${toStore.floor} поверсі. ${
          originFloorForNotice < toStore.floor ? "Підніміться" : "Спустіться"
        } з ${originFloorForNotice} на ${toStore.floor} поверх`
      : null;

  let visibleStores: Store[];
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    visibleStores = stores.filter((s) => s.name.toLowerCase().includes(q));
  } else {
    visibleStores = getStoresByFloor(floor);
  }
  if (category) visibleStores = visibleStores.filter((s) => s.categoryId === category);
  if (openOnly) visibleStores = visibleStores.filter((s) => isOpenNow(s.hours.open, s.hours.close));

  const showList = listOpen || search.trim().length > 0;

  function selectDestination(store: Store) {
    setParkingTarget(null);
    setOriginFloor(store.floor !== floor ? floor : null);
    setToStoreId(store.id);
    setFloor(store.floor);
    setHighlightedStoreId(store.id);
    setDetailStore(store);
  }

  function resetRoute() {
    setFromStoreId(null);
    setToStoreId(null);
    setHighlightedStoreId(null);
    setOriginFloor(null);
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      <Header title="Навігація" />

      {parkingTarget ? (
        <div className="flex flex-col gap-3">
          <ParkingRoutePlan
            levelName={parkingTarget.levelName}
            section={parkingTarget.section}
            spotNumber={parkingTarget.spotNumber}
          />
          <div className="px-5">
            <Button variant="outline" className="w-full" onClick={() => setParkingTarget(null)}>
              До навігації по магазинах
            </Button>
          </div>
        </div>
      ) : (
        <>
          <RouteBar
            fromLabel={fromStore ? fromStore.name : "Вхід до ТЦ"}
            toLabel={toStore ? toStore.name : "Оберіть магазин"}
            onPickFrom={() => setPicker("from")}
            onPickTo={() => setPicker("to")}
            onReset={fromStore || toStore ? resetRoute : undefined}
          />

          {crossFloorNotice && (
            <div className="mx-5 flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2.5 text-xs font-medium text-primary-foreground">
              <ArrowUpDown className="h-4 w-4 shrink-0 text-accent" />
              {crossFloorNotice}
            </div>
          )}

          <FloorPlan
            stores={getStoresByFloor(floor)}
            fromPosition={fromPosition}
            toPosition={toPosition}
            highlightedStoreId={highlightedStoreId}
            onSelectStore={selectDestination}
          />

          <FilterBar
            search={search}
            onSearchChange={setSearch}
            floor={floor}
            onFloorChange={setFloor}
            category={category}
            onCategoryChange={setCategory}
            openOnly={openOnly}
            onOpenOnlyChange={setOpenOnly}
          />

          <div className="px-5">
            <button
              type="button"
              onClick={() => setListOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-border/60 bg-card px-4 py-3 text-left shadow-card transition active:scale-[0.98]"
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <List className="h-4 w-4 text-accent" />
                Список магазинів ({visibleStores.length})
              </span>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground transition-transform ${showList ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {showList && (
            <StoreList
              stores={visibleStores}
              highlightedStoreId={highlightedStoreId}
              onSelect={selectDestination}
              loading={loading}
            />
          )}
        </>
      )}

      <StorePickerSheet
        title={picker === "from" ? "Звідки ви йдете?" : "Куди хочете потрапити?"}
        open={picker !== null}
        onOpenChange={(open) => !open && setPicker(null)}
        onSelect={(store) => {
          if (picker === "from") setFromStoreId(store.id);
          else {
            setOriginFloor(store.floor !== floor ? floor : null);
            setToStoreId(store.id);
            setFloor(store.floor);
          }
          setPicker(null);
        }}
        extraOption={
          picker === "from" ? { label: "Вхід до ТЦ", onSelect: () => { setFromStoreId(null); setPicker(null); } } : undefined
        }
      />

      <StoreDetailSheet store={detailStore} open={Boolean(detailStore)} onOpenChange={(o) => !o && setDetailStore(null)} />
    </div>
  );
}
