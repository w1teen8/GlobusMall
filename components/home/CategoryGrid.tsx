import Link from "next/link";
import { categories } from "@/lib/data";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-4 gap-3 px-5">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/navigation?category=${category.id}`}
          className="flex flex-col items-center gap-2 rounded-xl border border-border/60 bg-card py-3 text-center shadow-card transition active:scale-95"
        >
          <span className="text-2xl">{category.emoji}</span>
          <span className="text-[11px] font-medium leading-tight text-foreground">{category.name}</span>
        </Link>
      ))}
    </div>
  );
}
