import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { floors, getStoresByFloor } from "@/lib/data";

export function FloorsSection() {
  return (
    <div className="flex flex-col gap-2.5 px-5">
      {floors.map((floor) => (
        <Link
          key={floor.id}
          href={`/navigation?floor=${floor.id}`}
          className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-4 shadow-card transition active:scale-[0.98]"
        >
          <div>
            <p className="font-display text-sm font-semibold text-foreground">{floor.name}</p>
            <p className="text-xs text-muted-foreground">{floor.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{getStoresByFloor(floor.id).length} магазинів</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </Link>
      ))}
    </div>
  );
}
