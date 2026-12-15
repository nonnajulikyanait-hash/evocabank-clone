import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// Ուղղում ենք Leaflet-ի լռելյայն մարկերի իկոնայի ուղիները bundler-ների (Vite/Webpack) համար
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function LiveLocationMap({ location, userName }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const accuracyCircleRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const initialLat = location?.lat ?? 40.1792;
    const initialLng = location?.lng ?? 44.4991;

    const map = L.map(mapContainerRef.current).setView([initialLat, initialLng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker([initialLat, initialLng])
      .addTo(map)
      .bindPopup(userName || 'User');

    const circle = L.circle([initialLat, initialLng], {
      radius: location?.accuracy || 20,
    }).addTo(map);

    mapInstanceRef.current = map;
    markerRef.current = marker;
    accuracyCircleRef.current = circle;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
      accuracyCircleRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (
      !location ||
      typeof location.lat !== 'number' ||
      typeof location.lng !== 'number' ||
      !mapInstanceRef.current ||
      !markerRef.current
    ) {
      return;
    }

    const latLng = [location.lat, location.lng];
    markerRef.current.setLatLng(latLng).bindPopup(userName || 'User');

    if (accuracyCircleRef.current) {
      accuracyCircleRef.current.setLatLng(latLng);
      accuracyCircleRef.current.setRadius(location.accuracy || 20);
    }

    mapInstanceRef.current.panTo(latLng, { animate: true });
  }, [location, userName]);

  if (!location || typeof location.lat !== 'number' || typeof location.lng !== 'number') {
    return (
      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
        Ogtater@ der chi miacrel live location-@.
      </div>
    );
  }

  const updatedTime = location.updatedAt?.toDate
    ? location.updatedAt.toDate().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : '';

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden space-y-1.5">
      <div
        ref={mapContainerRef}
        className="w-full h-44 z-0"
      />
      <div className="px-2.5 pb-2 flex items-center justify-between text-[10px] text-gray-600">
        <span>
          📍 {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
        </span>
        {updatedTime && <span>🕒 {updatedTime}</span>}
      </div>
    </div>
  );
}