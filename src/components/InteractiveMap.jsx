import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, AlertTriangle, Compass } from 'lucide-react';

export default function InteractiveMap({ 
  alerts, 
  vehicles, 
  onMapClick, 
  isSimulating 
}) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [mapHoverCoord, setMapHoverCoord] = useState(null);
  const markersRef = useRef({});

  // Map bounds for San Francisco
  const mapBounds = {
    minLat: 37.7500,
    maxLat: 37.8000,
    minLng: -122.4600,
    maxLng: -122.3900,
  };

  const centerLat = (mapBounds.minLat + mapBounds.maxLat) / 2;
  const centerLng = (mapBounds.minLng + mapBounds.maxLng) / 2;

  // Initialize map
  useEffect(() => {
    if (map.current) return;

    // Fix Leaflet default icon path issue
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });

    map.current = L.map(mapContainer.current).setView([centerLat, centerLng], 14);

    // CartoDB Dark Matter tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20,
      minZoom: 10,
    }).addTo(map.current);

    // Handle map click
    map.current.on('click', (e) => {
      onMapClick(e.latlng.lat, e.latlng.lng);
    });

    // Handle hover coordinates
    map.current.on('mousemove', (e) => {
      setMapHoverCoord({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    });

    map.current.on('mouseout', () => {
      setMapHoverCoord(null);
    });

    return () => {
      // Cleanup on unmount
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [onMapClick]);

  // Update vehicles on map
  useEffect(() => {
    if (!map.current) return;

    // Clear existing vehicle markers
    Object.keys(markersRef.current).forEach(key => {
      if (key.startsWith('vehicle-')) {
        map.current.removeLayer(markersRef.current[key]);
        delete markersRef.current[key];
      }
    });

    // Add vehicle markers
    vehicles.forEach(vehicle => {
      const isAlerted = vehicle.isNearAlert;
      const markerKey = `vehicle-${vehicle.id}`;

      // Custom vehicle icon
      const vehicleIcon = L.divIcon({
        html: `
          <div class="flex items-center justify-center w-6 h-6 rounded-full ${
            isAlerted 
              ? 'bg-red-500 border-2 border-red-300 animate-pulse' 
              : 'bg-green-500 border-2 border-green-300'
          } text-white text-xs font-bold shadow-lg">
            🚗
          </div>
        `,
        className: 'vehicle-marker',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([vehicle.lat, vehicle.lng], {
        icon: vehicleIcon,
        title: `${vehicle.name} (Driver: ${vehicle.driver})`,
      }).addTo(map.current);

      marker.bindPopup(`
        <div class="text-xs">
          <strong>${vehicle.name}</strong><br/>
          Driver: ${vehicle.driver}<br/>
          Speed: ${vehicle.speed} km/h<br/>
          Status: ${isAlerted ? 'ALERTED' : 'Safe'}
        </div>
      `);

      markersRef.current[markerKey] = marker;
    });
  }, [vehicles]);

  // Update accidents and safety circles on map
  useEffect(() => {
    if (!map.current) return;

    // Clear existing accident markers and circles
    Object.keys(markersRef.current).forEach(key => {
      if (key.startsWith('accident-') || key.startsWith('circle-')) {
        map.current.removeLayer(markersRef.current[key]);
        delete markersRef.current[key];
      }
    });

    // Add accident markers and safety circles
    alerts.filter(a => a.active).forEach(alert => {
      const markerKey = `accident-${alert.id}`;
      const circleKey = `circle-${alert.id}`;

      // Safety radius circle (2 km)
      const circle = L.circle([alert.lat, alert.lng], {
        radius: alert.affectedRadiusKm * 1000, // Convert km to meters
        color: '#ff3b30',
        fillColor: '#ff3b30',
        fillOpacity: 0.1,
        weight: 2,
        dashArray: '5, 5',
      }).addTo(map.current);

      markersRef.current[circleKey] = circle;

      // Accident marker icon
      const accidentIcon = L.divIcon({
        html: `
          <div class="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full text-white text-lg font-bold shadow-lg border-2 border-white animate-pulse">
            ⚠️
          </div>
        `,
        className: 'accident-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([alert.lat, alert.lng], {
        icon: accidentIcon,
        title: alert.title,
      }).addTo(map.current);

      marker.bindPopup(`
        <div class="text-xs">
          <strong class="text-red-600">${alert.title}</strong><br/>
          <span class="text-[10px]">${alert.description}</span><br/>
          <span class="font-bold text-red-600">${alert.severity}</span><br/>
          <span class="text-[9px]">Lat: ${alert.lat.toFixed(5)}, Lng: ${alert.lng.toFixed(5)}</span>
        </div>
      `);

      markersRef.current[markerKey] = marker;
    });
  }, [alerts]);

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Map Container */}
      <div 
        ref={mapContainer} 
        className="w-full flex-grow rounded-xl border border-white/5 bg-surfaceSoft/80 overflow-hidden"
        style={{ minHeight: '400px' }}
      />

      {/* Hover coordinate detail panel */}
      {mapHoverCoord && (
        <div className="absolute bottom-3 left-3 bg-surface/95 border border-white/10 rounded-lg p-2 text-[10px] font-mono text-textSecondary z-50">
          <span className="block text-white font-semibold flex items-center gap-1">
            <Compass className="h-3.5 w-3.5 text-blue-400" />
            GPS Coordinates
          </span>
          <span>Lat: {mapHoverCoord.lat.toFixed(5)}</span>
          <span className="block">Lng: {mapHoverCoord.lng.toFixed(5)}</span>
        </div>
      )}

      {/* Legend marker list */}
      <div className="absolute top-3 right-3 bg-surface/95 border border-white/10 rounded-lg p-2.5 text-[9px] font-display text-textSecondary z-40 space-y-1.5">
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-green-500 block" />
          <span>Safe Vehicle</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-red-500 block animate-pulse" />
          <span>Alerted Vehicle</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg">⚠️</span>
          <span>Accident Zone</span>
        </div>
      </div>

      {/* Info text */}
      <div className="absolute top-3 left-3 bg-surface/95 border border-white/10 rounded-lg p-2.5 text-[9px] text-textSecondary z-40 max-w-[200px]">
        <span className="text-white font-bold text-xs">💡 Tip:</span> Click anywhere on the map to simulate an accident at that location.
      </div>
    </div>
  );
}
