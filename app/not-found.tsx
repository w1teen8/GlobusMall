import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5">
      <EmptyState icon={Compass} title="Сторінку не знайдено" description="Схоже, ви звернули не туди" />
      <Button asChild variant="primary">
        <Link href="/">На головну</Link>
      </Button>
    </div>
  );
}
