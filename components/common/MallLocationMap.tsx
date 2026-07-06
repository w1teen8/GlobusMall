"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { mall } from "@/lib/data";

const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export function MallLocationMap() {
  useEffect(() => {
    // Leaflet reads window size on mount; a resize nudge avoids grey tiles inside a sheet transition.
    const timeout = setTimeout(() => window.dispatchEvent(new Event("resize")), 260);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <MapContainer
      center={[mall.coordinates.lat, mall.coordinates.lng]}
      zoom={16}
      scrollWheelZoom={false}
      className="h-56 w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[mall.coordinates.lat, mall.coordinates.lng]} icon={markerIcon}>
        <Popup>{mall.name}</Popup>
      </Marker>
    </MapContainer>
  );
}
