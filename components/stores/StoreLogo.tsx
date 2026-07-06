import { getInitials, cn } from "@/lib/utils";
import type { Store } from "@/types";

interface StoreLogoProps {
  store: Pick<Store, "name" | "color">;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "h-10 w-10 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
};

export function StoreLogo({ store, size = "md", className }: StoreLogoProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white",
        SIZES[size],
        className
      )}
      style={{ backgroundColor: store.color }}
    >
      {getInitials(store.name)}
    </div>
  );
}
