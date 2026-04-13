// import React from 'react';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';

// // Fix for Leaflet default icon paths in React/Vite
// import icon from 'leaflet/dist/images/marker-icon.png';
// import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// let DefaultIcon = L.icon({
//     iconUrl: icon,
//     shadowUrl: iconShadow,
//     iconSize: [25, 41],
//     iconAnchor: [12, 41]
// });
// L.Marker.prototype.options.icon = DefaultIcon;

// const ParkingMap = ({ lat, lon, locationName }) => {
//   // Center coordinates fallback to Delhi if lat/lon are missing
//   const center = [lat || 28.6139, lon || 77.2090];

//   return (
//     <div className="relative w-full h-[450px] rounded-[2.5rem] overflow-hidden border-4 border-surface shadow-2xl z-10">
//       <MapContainer 
//         center={center} 
//         zoom={15} 
//         style={{ height: "100%", width: "100%" }}
//         className="leaflet-dark-mode" // Custom class for styling
//       >
//         <TileLayer
//           attribution='&copy; OpenStreetMap'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />
        
//         <Marker position={center}>
//           <Popup>
//             <div className="font-sans p-1">
//               <p className="font-black text-xs uppercase">Current Location</p>
//               <p className="text-[10px] text-gray-500">{locationName}</p>
//             </div>
//           </Popup>
//         </Marker>
//       </MapContainer>

//       {/* Senior Tip: CSS filter to create a custom Dark/Neon Map style */}
//       <style jsx global>{`
//         .leaflet-dark-mode .leaflet-tile {
//           filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
//         }
//         .leaflet-container {
//           background: #000 !important;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ParkingMap;