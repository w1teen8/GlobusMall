import type { StorePosition } from "@/types";

const SPINE_X = 50;

/**
 * MVP indoor routing: no real graph search — every route is a simple
 * polyline that goes from the origin to the central corridor spine
 * (x=50), travels along the spine, then breaks off to the destination.
 * This mirrors how the floor plan corridor is drawn and keeps the
 * "route" readable as a single SVG line, per the product spec.
 */
export function buildRoutePoints(from: StorePosition, to: StorePosition): StorePosition[] {
  const points: StorePosition[] = [from];

  if (from.x !== SPINE_X) {
    points.push({ x: SPINE_X, y: from.y });
  }
  if (from.y !== to.y) {
    points.push({ x: SPINE_X, y: to.y });
  }
  if (to.x !== SPINE_X) {
    points.push(to);
  } else if (points[points.length - 1]?.x !== to.x || points[points.length - 1]?.y !== to.y) {
    points.push(to);
  }

  return points;
}

export function pointsToSvgPath(points: StorePosition[]): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

export function estimateWalkMinutes(points: StorePosition[]): number {
  let distance = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!;
    const b = points[i]!;
    distance += Math.hypot(b.x - a.x, b.y - a.y);
  }
  // Floor plan is a 0-100 abstract grid ~ 60m per side; brisk walking pace.
  const meters = distance * 0.6;
  const minutes = meters / 70;
  return Math.max(1, Math.round(minutes));
}
