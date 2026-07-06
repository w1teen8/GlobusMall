export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface StorePosition {
  x: number;
  y: number;
}

export interface Store {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  floor: number;
  room: string;
  hours: {
    open: string;
    close: string;
  };
  color: string;
  image: string;
  position: StorePosition;
}

export interface Promotion {
  id: string;
  title: string;
  discount: string;
  description: string;
  fullDescription: string;
  image: string;
  startDate: string;
  endDate: string;
  storeIds: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
  content: string;
}

export interface Floor {
  id: number;
  name: string;
  description: string;
  waypoints: StorePosition[];
}

export interface ParkingLevel {
  id: string;
  name: string;
  label: string;
  total: number;
  free: number;
  evChargers: number;
  evFree: number;
}

export interface SavedParkingSpot {
  levelId: string;
  levelName: string;
  section: string;
  spotNumber: string;
  savedAt: string;
}

export interface MallInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  wifiSsid: string;
  wifiPassword: string;
  hours: {
    open: string;
    close: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  social: {
    instagram: string;
    telegram: string;
  };
}
