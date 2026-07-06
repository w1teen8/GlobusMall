"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchBar } from "@/components/common/SearchBar";
import { cn } from "@/lib/utils";
import { categories, floors } from "@/lib/data";

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  floor: number;
  onFloorChange: (floor: number) => void;
  category: string | null;
  onCategoryChange: (category: string | null) => void;
  openOnly: boolean;
  onOpenOnlyChange: (value: boolean) => void;
  disabled?: boolean;
}

export function FilterBar({
  search,
  onSearchChange,
  floor,
  onFloorChange,
  category,
  onCategoryChange,
  openOnly,
  onOpenOnlyChange,
  disabled,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 px-5">
      <SearchBar value={search} onChange={onSearchChange} placeholder="Магазини, кафе, бренди..." />

      <Tabs value={String(floor)} onValueChange={(v) => onFloorChange(Number(v))}>
        <TabsList className="w-full">
          {floors.map((f) => (
            <TabsTrigger key={f.id} value={String(f.id)} disabled={disabled} className="flex-1">
              {f.id} пов.
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => onCategoryChange(null)}
          className={cn(
            "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition",
            category === null ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          )}
        >
          Усі категорії
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => onCategoryChange(category === c.id ? null : c.id)}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition",
              category === c.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}
          >
            {c.emoji} {c.name}
          </button>
        ))}
        <button
          onClick={() => onOpenOnlyChange(!openOnly)}
          className={cn(
            "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition",
            openOnly ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
          )}
        >
          Зараз відкрито
        </button>
      </div>
    </div>
  );
}
