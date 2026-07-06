"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { useToastStore } from "@/store/useToastStore";
import { cn } from "@/lib/utils";

const ICONS = {
  default: Info,
  success: CheckCircle2,
  destructive: XCircle,
};

function ToastCard({ id, title, description, variant = "default" }: {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "destructive";
}) {
  const dismiss = useToastStore((s) => s.dismiss);
  const Icon = ICONS[variant];

  useEffect(() => {
    const timeout = setTimeout(() => dismiss(id), 3200);
    return () => clearTimeout(timeout);
  }, [id, dismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.95 }}
      transition={{ type: "spring", damping: 28, stiffness: 340 }}
      className="pointer-events-auto flex w-full items-start gap-3 rounded-xl border border-border/60 bg-card p-4 shadow-soft"
      onClick={() => dismiss(id)}
    >
      <Icon
        className={cn(
          "mt-0.5 h-5 w-5 shrink-0",
          variant === "success" && "text-secondary",
          variant === "destructive" && "text-destructive",
          variant === "default" && "text-accent"
        )}
      />
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
    </motion.div>
  );
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] mx-auto flex w-full max-w-app flex-col gap-2 p-3 safe-top">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <ToastCard key={t.id} {...t} />
        ))}
      </AnimatePresence>
    </div>
  );
}
