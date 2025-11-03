import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in Leaflet with Webpack
const iconRetinaUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png";
const iconUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png";
const shadowUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface Location {
  lat: number;
  lng: number;
  name?: string;
}

interface InteractiveMapProps {
  location: Location;
  onLocationChange: (lat: number, lng: number) => void;
  className?: string;
}

export const InteractiveMap = ({ 
  location, 
  onLocationChange, 
  className = "" 
}: InteractiveMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize the map
    const map = L.map(mapRef.current, {
      center: [location.lat, location.lng],
      zoom: 13,
      zoomControl: true,
      attributionControl: true,
    });

    // Add tile layer (OpenStreetMap)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Create custom solar panel marker
    const solarIcon = L.divIcon({
      className: 'solar-marker',
      html: `
        <div style="
          background: linear-gradient(135deg, hsl(48, 100%, 65%), hsl(48, 95%, 75%));
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="4" stroke="hsl(225, 17%, 16%)" stroke-width="2"/>
            <path d="m12 2 0 4" stroke="hsl(225, 17%, 16%)" stroke-width="2"/>
            <path d="m12 18 0 4" stroke="hsl(225, 17%, 16%)" stroke-width="2"/>
            <path d="m22 12-4 0" stroke="hsl(225, 17%, 16%)" stroke-width="2"/>
            <path d="m6 12-4 0" stroke="hsl(225, 17%, 16%)" stroke-width="2"/>
          </svg>
        </div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    // Add marker
    const marker = L.marker([location.lat, location.lng], {
      icon: solarIcon,
      draggable: true,
    }).addTo(map);

    // Marker drag event
    marker.on('dragend', (e) => {
      const newPos = e.target.getLatLng();
      onLocationChange(newPos.lat, newPos.lng);
      
      // Add gentle bounce animation
      const markerElement = e.target.getElement();
      if (markerElement) {
        markerElement.style.animation = 'none';
        setTimeout(() => {
          markerElement.style.animation = 'gentle-bounce 0.6s ease-out';
        }, 10);
      }
    });

    // Map click event to move marker
    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      marker.setLatLng([lat, lng]);
      onLocationChange(lat, lng);
      
      // Add gentle bounce animation
      const markerElement = marker.getElement();
      if (markerElement) {
        markerElement.style.animation = 'none';
        setTimeout(() => {
          markerElement.style.animation = 'gentle-bounce 0.6s ease-out';
        }, 10);
      }
    });

    mapInstanceRef.current = map;
    markerRef.current = marker;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  // Update marker position when location prop changes
  useEffect(() => {
    if (markerRef.current && mapInstanceRef.current) {
      const newLatLng = L.latLng(location.lat, location.lng);
      markerRef.current.setLatLng(newLatLng);
      mapInstanceRef.current.setView(newLatLng, mapInstanceRef.current.getZoom());
    }
  }, [location.lat, location.lng]);

  return (
    <div className={`map-container ${className}`}>
      <div 
        ref={mapRef} 
        className="w-full h-full relative"
        style={{ minHeight: '300px' }}
      />
      
      {/* Map overlay with instructions */}
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-soft z-[1000] max-w-xs">
        <p className="text-xs text-charcoal font-medium">
          📍 Drag the marker or click to set your panel location
        </p>
      </div>
      
      {/* Location info overlay */}
      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-soft z-[1000]">
        <div className="text-xs text-charcoal space-y-1">
          <div className="font-medium">
            {location.name || "Selected Location"}
          </div>
          <div className="text-charcoal/70">
            {location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°
          </div>
        </div>
      </div>
    </div>
  );
};