import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/layout/BottomNav";
import { PageTransition } from "@/components/layout/PageTransition";
import { Toaster } from "@/components/common/Toaster";
import { mall } from "@/lib/data";

const display = Plus_Jakarta_Sans({
  subsets: ["latin", "cyrillic-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: `${mall.name} — ${mall.tagline}`,
  description: `Офіційний мобільний застосунок торгового центру ${mall.name}: навігація по поверхах, акції, новини та паркінг.`,
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#14163a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="app-shell">
          <main className="pb-28">
            <PageTransition>{children}</PageTransition>
          </main>
          <BottomNav />
          <Toaster />
        </div>
      </body>
    </html>
  );
}
