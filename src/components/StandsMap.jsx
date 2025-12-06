"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

export default function StandsMap({ zones = [] }) {
    // Fusionner tous les stands dans un seul tableau
  const allStands = zones.flatMap((z) =>
    z.stands.map((s) => ({
      id: s.id,
      city: z.city,
      position: [s.lat, s.lon],
      is_active: s.is_active === true || s.is_active === "true"
    }))
  );

  // Création des icônes
 
  const iconActif = new L.DivIcon({
    className: "custom-marker",
    html: `<div style="
      width: 16px; 
      height: 16px; 
      background-color: #EAB308; 
      border-radius: 50%; 
      border: 3px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  const iconInactif = new L.DivIcon({
    className: "custom-marker",
    html: `<div style="
      width: 16px; 
      height: 16px; 
      background-color: #000000; 
      border-radius: 50%; 
      border: 3px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });


  return (
    <div className="md:col-span-2 border border-[#E5E7EB] rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
      {/* 🔸 En-tête */}
      <div className="p-4 flex justify-between items-center">
        <h3 className="text-sm font-semibold text-gray-800">
          Répartition globale des stands
        </h3>

       {/* Légende */}
        <div className="flex gap-3 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span>Stands actifs</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-black"></span>
            <span>Zones de croissance</span>
          </div>
        </div>
      </div>

      {/* 🗺️ Carte */}
      <div className="relative h-64 w-full overflow-hidden rounded-lg p-4">
       <MapContainer
          center={[9.3, 2.3]}
          zoom={6.5}
          scrollWheelZoom={false}
          style={{ 
            height: "100%", 
            width: "100%",
            borderRadius: "0.75rem"
          }}
        >
           <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {allStands.map((stand) => (
            <Marker
              key={stand.id}
              position={stand.position}
              icon={stand.is_active ? iconActif : iconInactif}
            >
              <Popup>
                <p className="font-semibold text-sm">{stand.city}</p>
                <p className="text-xs text-gray-600">
                  {stand.is_active ? "✅ Actif" : "⛔ Inactif"}
                </p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
         {/* 📊 Carte d'information overlay - Position en bas à gauche */}
       <div className="absolute bottom-8 left-8 bg-white rounded-lg shadow-lg p-2 z-[1000]">
          <p className="text-xs text-gray-600">Nombre total de stands</p>
          <p className="text-2xl font-bold text-[#059669]">{allStands.length}</p>
        </div>
      </div>
    </div>
  );
}
