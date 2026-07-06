"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Compass, Percent, Newspaper, SquareParking } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "Головна", icon: Home },
  { href: "/navigation", label: "Навігація", icon: Compass },
  { href: "/promotions", label: "Акції", icon: Percent },
  { href: "/news", label: "Новини", icon: Newspaper },
  { href: "/parking", label: "Паркінг", icon: SquareParking },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-app safe-bottom">
      <div className="mx-3 mb-3 flex items-center justify-between rounded-xl border border-border/60 bg-card/95 px-1.5 py-1.5 shadow-soft backdrop-blur">
        {TABS.map((tab) => {
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="relative flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-[11px] font-medium"
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-x-1.5 inset-y-0.5 rounded-lg bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon
                className={cn(
                  "relative z-10 h-5 w-5 transition-colors",
                  active ? "text-primary-foreground" : "text-muted-foreground"
                )}
              />
              <span className={cn("relative z-10 transition-colors", active ? "text-primary-foreground" : "text-muted-foreground")}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
