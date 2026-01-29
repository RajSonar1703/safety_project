import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView() {
  return (
    <div className="bg-white p-4 rounded-xl shadow col-span-2">
      <h3 className="font-semibold mb-2">State Map</h3>

      <MapContainer
        center={[25.6, 85.1]}
        zoom={7}
        className="h-80 rounded-lg"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      </MapContainer>
    </div>
  );
}
