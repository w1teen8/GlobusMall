import storesJson from "@/data/stores.json";
import promotionsJson from "@/data/promotions.json";
import newsJson from "@/data/news.json";
import floorsJson from "@/data/floors.json";
import parkingJson from "@/data/parking.json";
import categoriesJson from "@/data/categories.json";
import mallJson from "@/data/mall.json";
import type {
  Store,
  Promotion,
  NewsItem,
  Floor,
  ParkingLevel,
  Category,
  MallInfo,
} from "@/types";

export const stores: Store[] = storesJson;
export const promotions: Promotion[] = promotionsJson;
export const news: NewsItem[] = newsJson;
export const floors: Floor[] = floorsJson;
export const parkingLevels: ParkingLevel[] = parkingJson;
export const categories: Category[] = categoriesJson;
export const mall: MallInfo = mallJson;

export function getStoreById(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}

export function getStoresByFloor(floor: number): Store[] {
  return stores.filter((s) => s.floor === floor);
}

export function getStoresByIds(ids: string[]): Store[] {
  return ids.map(getStoreById).filter((s): s is Store => Boolean(s));
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getFloorById(id: number): Floor | undefined {
  return floors.find((f) => f.id === id);
}

export function getPromotionById(id: string): Promotion | undefined {
  return promotions.find((p) => p.id === id);
}

export function getNewsById(id: string): NewsItem | undefined {
  return news.find((n) => n.id === id);
}
