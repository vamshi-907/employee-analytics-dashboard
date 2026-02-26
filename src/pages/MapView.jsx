import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { motion } from "framer-motion";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function MapView() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state || [];

  const cityCoordinates = {
    Edinburgh: [55.9533, -3.1883],
    Tokyo: [35.6762, 139.6503],
    "San Francisco": [37.7749, -122.4194],
    London: [51.5072, -0.1276],
    "New York": [40.7128, -74.006],
    Singapore: [1.3521, 103.8198],
    Sydney: [-33.8688, 151.2093],
  };

  return (
    <div className="min-h-screen p-10 text-white">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl border border-white/20"
      >
        <div className="flex justify-between mb-6">
          <h2 className="text-3xl font-bold">
            Global Employee Map
          </h2>

          <button
            onClick={() => navigate("/list")}
            className="px-5 py-2 bg-indigo-600 rounded-lg"
          >
            Back
          </button>
        </div>

        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{ height: "500px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          {data.map((emp, i) => {
            const coords = cityCoordinates[emp[2]];
            if (!coords) return null;

            return (
              <Marker key={i} position={coords}>
                <Popup>
                  <strong>{emp[0]}</strong>
                  <br />
                  {emp[1]}
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

      </motion.div>

    </div>
  );
}

export default MapView;