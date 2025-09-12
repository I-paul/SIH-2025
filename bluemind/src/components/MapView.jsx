// Map View Component for displaying species locations with react-leaflet
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon paths for bundlers like Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Auto-fit bounds to markers
const FitBounds = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (!points || points.length === 0) return;
    const bounds = L.latLngBounds(points.map(([lat, lng]) => [lat, lng]));
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [points, map]);
  return null;
};

const MapView = ({ species, isOpen, onClose }) => {
  const [mapStyle, setMapStyle] = useState("satellite");
  const mapRef = useRef(null);

  if (!isOpen || !species) return null;

  // Mock map data - replace with real distribution points when available
  const mapRegions = [
      { name: "Pacific Coast", coordinates: [34.0522, -118.2437], density: 85 },
      { name: "Atlantic Waters", coordinates: [40.7128, -74.006], density: 62 },
      { name: "Gulf Region", coordinates: [29.7604, -95.3698], density: 45 },
    ];
  const coords = mapRegions.map(r => r.coordinates);

  const handleZoomIn = () => {
    if (mapRef.current) mapRef.current.zoomIn();
  };
  const handleZoomOut = () => {
    if (mapRef.current) mapRef.current.zoomOut();
  };

  // Tile layers
  const tileUrl = mapStyle === "satellite"
    ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    : mapStyle === "terrain"
      ? "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  const attribution = mapStyle === "satellite"
    ? "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community"
    : mapStyle === "terrain"
      ? "Map data: © OpenStreetMap contributors, SRTM | Map style: © OpenTopoMap (CC-BY-SA)"
      : "© OpenStreetMap contributors";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">{species.commonName} Distribution</h3>
            <p className="text-blue-100 italic">{species.scientificName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Map Container */}
        <div className="p-6 space-y-4">
          {/* Map Controls */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <button
                onClick={() => setMapStyle("satellite")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  mapStyle === "satellite" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Satellite
              </button>
              <button
                onClick={() => setMapStyle("terrain")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  mapStyle === "terrain" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Terrain
              </button>
            </div>
            <div className="flex space-x-2">
              <button onClick={handleZoomIn} className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={handleZoomOut} className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors">
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Leaflet Map */}
          <div className="relative rounded-xl overflow-hidden">
            <MapContainer
              center={[20, 0]}
              zoom={3}
              style={{ height: "24rem", width: "100%" }}
              whenCreated={(map) => { mapRef.current = map; }}
            >
              <TileLayer url={tileUrl} attribution={attribution} />
              <FitBounds points={coords} />

              {mapRegions.map((region) => (
                <Marker key={region.name} position={region.coordinates}>
                  <Popup>
                    <div className="space-y-1">
                      <div className="font-semibold">{region.name}</div>
                      <div>Density: {region.density}%</div>
                      <div>Species: {species.commonName}</div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 space-y-2 shadow">
              <h4 className="text-sm font-semibold text-gray-800">Population Density</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>High (&gt;70%)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Medium (50-70%)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Low (&lt;50%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Species Info Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Habitat Information</h4>
              <p className="text-gray-600 text-sm">{species.habitat}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Distribution Stats</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Total Regions:</span>
                  <span className="font-medium">{mapRegions.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg. Density:</span>
                  <span className="font-medium">{species.abundance}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MapView;