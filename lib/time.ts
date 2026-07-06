import { format, isBefore, parseISO } from "date-fns";
import { uk } from "date-fns/locale";

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h! * 60 + m!;
}

export function isOpenNow(open: string, close: string, now: Date = new Date()): boolean {
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= toMinutes(open) && current <= toMinutes(close);
}

export function formatNewsDate(iso: string): string {
  return format(parseISO(iso), "d MMMM yyyy", { locale: uk });
}

export function formatEndDate(iso: string): string {
  return format(parseISO(iso), "d MMMM", { locale: uk });
}

export function isPromotionExpired(endDate: string, now: Date = new Date()): boolean {
  return isBefore(parseISO(endDate), now);
}

export function daysUntil(iso: string, now: Date = new Date()): number {
  const end = parseISO(iso);
  const diff = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}
