"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AccountSheet } from "@/components/layout/AccountSheet";

interface HeaderProps {
  title?: string;
  transparent?: boolean;
}

export function Header({ title, transparent = false }: HeaderProps) {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <>
      <header
        className={
          transparent
            ? "sticky top-0 z-30 flex items-center justify-between px-5 pb-3 pt-5 safe-top"
            : "sticky top-0 z-30 flex items-center justify-between border-b border-border/60 bg-background/90 px-5 py-4 backdrop-blur safe-top"
        }
      >
        {title ? (
          <h1 className="font-display text-xl font-bold text-foreground">{title}</h1>
        ) : (
          <Logo />
        )}
        <button
          type="button"
          onClick={() => setAccountOpen(true)}
          aria-label="Відкрити профіль"
          className="transition active:scale-95"
        >
          <Avatar className="h-9 w-9 border border-border/60">
            <AvatarFallback>
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </button>
      </header>
      <AccountSheet open={accountOpen} onOpenChange={setAccountOpen} />
    </>
  );
}
