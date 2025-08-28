"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "../../lib/leaflet"; // ensures default icon is set

export default function TrackingPage() {
  const position: [number, number] = [-1.2921, 36.8219]; // Nairobi

  return (
    <div className="h-[600px] w-full">
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>Nairobi — Active Shipment Location</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
