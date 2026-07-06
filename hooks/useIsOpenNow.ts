import { useEffect, useState } from "react";
import { isOpenNow } from "@/lib/time";

export function useIsOpenNow(open: string, close: string): boolean {
  const [openNow, setOpenNow] = useState(() => isOpenNow(open, close));

  useEffect(() => {
    const interval = setInterval(() => setOpenNow(isOpenNow(open, close)), 60_000);
    return () => clearInterval(interval);
  }, [open, close]);

  return openNow;
}
