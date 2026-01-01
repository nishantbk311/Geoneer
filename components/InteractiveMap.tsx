
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Custom Marker Icon representing the Geoneer Logo Pin
const customIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div style="filter: drop-shadow(0 0 10px rgba(0, 179, 0, 0.5));">
          <svg viewBox="0 0 100 100" style="width: 32px; height: 32px;">
            <path d="M50 0C27.5 0 9.4 18.1 9.4 40.6C9.4 56.2 50 100 50 100S90.6 56.2 90.6 40.6C90.6 18.1 72.5 0 50 0Z" fill="#00B300" />
            <circle cx="50" cy="40.5" r="16" fill="white" />
          </svg>
         </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

const OFFICE_LOCATION: [number, number] = [28.048036437427186, 82.48631394798569];

interface InteractiveMapProps {
  theme: 'dark' | 'light';
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ theme }) => {
  const tileUrl = theme === 'dark' 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  return (
    <div className="relative w-full h-[500px] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl">
      <MapContainer 
        center={OFFICE_LOCATION} 
        zoom={16} 
        scrollWheelZoom={false}
        className="w-full h-full"
        style={{ background: theme === 'dark' ? '#0a0a0a' : '#f8fafc' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={tileUrl}
        />
        
        <Marker position={OFFICE_LOCATION} icon={customIcon}>
          <Popup>
            <div className="p-1 text-center min-w-[150px]">
              <div className="text-base text-slate-800 dark:text-white">
                <b className="text-[#00B300]">Hello!</b><br />
                Our Office is located here.
              </div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
