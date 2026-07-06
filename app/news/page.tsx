"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsModal } from "@/components/news/NewsModal";
import { SearchBar } from "@/components/common/SearchBar";
import { EmptyState } from "@/components/common/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import { news } from "@/lib/data";
import type { NewsItem } from "@/types";

export default function NewsPage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<NewsItem | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timeout);
  }, []);

  const sorted = useMemo(
    () => [...news].sort((a, b) => (a.date < b.date ? 1 : -1)),
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (n) => n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q)
    );
  }, [sorted, search]);

  return (
    <div className="flex flex-col gap-4 pb-4">
      <Header title="Новини" />

      <div className="px-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Пошук по новинах" />
      </div>

      <div className="flex flex-col gap-3 px-5">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-xl" />)
        ) : filtered.length === 0 ? (
          <EmptyState title="Новини не знайдено" description="Спробуйте змінити запит" />
        ) : (
          filtered.map((item) => <NewsCard key={item.id} news={item} onOpen={() => setSelected(item)} />)
        )}
      </div>

      <NewsModal news={selected} open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)} />
    </div>
  );
}
