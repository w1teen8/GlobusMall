"use client";

import { ArrowRight, MapPin, X } from "lucide-react";

interface RouteBarProps {
  fromLabel: string;
  toLabel: string;
  onPickFrom: () => void;
  onPickTo: () => void;
  onReset?: () => void;
}

export function RouteBar({ fromLabel, toLabel, onPickFrom, onPickTo, onReset }: RouteBarProps) {
  return (
    <div className="mx-5 flex items-center gap-2 rounded-xl border border-border/60 bg-card p-2 shadow-card">
      <button
        onClick={onPickFrom}
        className="flex min-w-0 flex-1 flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left transition active:bg-muted"
      >
        <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Звідки</span>
        <span className="truncate text-sm font-semibold text-foreground">{fromLabel}</span>
      </button>
      <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
      <button
        onClick={onPickTo}
        className="flex min-w-0 flex-1 flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left transition active:bg-muted"
      >
        <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Куди</span>
        <span className="flex items-center gap-1 truncate text-sm font-semibold text-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
          {toLabel}
        </span>
      </button>
      {onReset && (
        <button
          onClick={onReset}
          aria-label="Скинути маршрут"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition active:scale-90"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
