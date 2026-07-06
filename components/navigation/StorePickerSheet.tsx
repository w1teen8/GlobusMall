"use client";

import { useMemo, useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SearchBar } from "@/components/common/SearchBar";
import { EmptyState } from "@/components/common/EmptyState";
import { StoreLogo } from "@/components/stores/StoreLogo";
import { stores } from "@/lib/data";
import type { Store } from "@/types";

interface StorePickerSheetProps {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (store: Store) => void;
  extraOption?: { label: string; onSelect: () => void };
}

export function StorePickerSheet({ title, open, onOpenChange, onSelect, extraOption }: StorePickerSheetProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter((s) => s.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent open={open} className="pb-8">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-3 px-5">
          <SearchBar value={query} onChange={setQuery} placeholder="Назва магазину" />

          {extraOption && !query && (
            <button
              onClick={extraOption.onSelect}
              className="flex items-center gap-3 rounded-xl border border-dashed border-accent/60 bg-accent/10 p-3 text-left"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                📍
              </span>
              <span className="text-sm font-semibold text-foreground">{extraOption.label}</span>
            </button>
          )}

          <div className="flex max-h-[52vh] flex-col gap-2 overflow-y-auto no-scrollbar">
            {results.length === 0 ? (
              <EmptyState title="Нічого не знайдено" description="Спробуйте змінити запит" />
            ) : (
              results.map((store) => (
                <button
                  key={store.id}
                  onClick={() => onSelect(store)}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-2.5 text-left transition active:scale-[0.98]"
                >
                  <StoreLogo store={store} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{store.name}</p>
                    <p className="text-xs text-muted-foreground">{store.floor} пов. · прим. {store.room}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
