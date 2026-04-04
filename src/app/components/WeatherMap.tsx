import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { RainEffect } from './RainEffect';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

interface WeatherMapProps {
  layer: string;
  center: [number, number];
  zoom: number;
  selectedLocation?: { lat: number; lng: number; name: string };
}

export function WeatherMap({ layer, center, zoom, selectedLocation }: WeatherMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const activeLayerRef = useRef<any>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const OWM_KEY = "e6a9ac520f15ef26ef5a4d86d1006ce9";

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, { 
      center, zoom, 
      zoomControl: true,
      minZoom: 3,
      maxBounds: [[-90, -180], [90, 180]],
      maxBoundsViscosity: 1.0
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      zIndex: 1, noWrap: true, attribution: '© CARTO'
    }).addTo(map);

    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    if (activeLayerRef.current) mapRef.current.removeLayer(activeLayerRef.current);

    if (layer === 'wind') {
      fetch('https://onaci.github.io/leaflet-velocity/wind-global.json')
        .then(res => res.json())
        .then(data => {
          // @ts-ignore
          activeLayerRef.current = L.velocityLayer({
            data, displayValues: false, maxVelocity: 25, velocityScale: 0.005,
            particleMultiplier: 1 / 300, lineWidth: 2,
            colorScale: ["#3b82f6", "#22c55e", "#eab308", "#f97316", "#ef4444"]
          });
          activeLayerRef.current.addTo(mapRef.current);
        });
    } else if (layer === 'satellite') {
      activeLayerRef.current = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { zIndex: 10, noWrap: true });
      activeLayerRef.current.addTo(mapRef.current);
    } else {
      let owmLayer = layer === 'temperature' ? 'temp_new' : layer === 'precipitation' ? 'precipitation_new' : layer === 'clouds' ? 'clouds_new' : 'pressure_new';
      activeLayerRef.current = L.tileLayer(`https://tile.openweathermap.org/map/${owmLayer}/{z}/{x}/{y}.png?appid=${OWM_KEY}`, { 
        opacity: 0.7, zIndex: 20, noWrap: true, className: 'smooth-weather-layer' 
      });
      activeLayerRef.current.addTo(mapRef.current);
    }
  }, [layer]);

  useEffect(() => {
    if (!mapRef.current || !selectedLocation) return;
    if (markerRef.current) mapRef.current.removeLayer(markerRef.current);

    const marker = L.marker([selectedLocation.lat, selectedLocation.lng], { icon: DefaultIcon });
    const content = document.createElement('div');
    content.innerHTML = `<div style="min-width:180px"><strong>${selectedLocation.name}</strong><br/><button id="pop-btn" style="width:100%;background:#3b82f6;color:white;margin-top:8px;padding:4px;border:none;border-radius:4px">Show Stats</button></div>`;
    
    marker.on('popupopen', () => {
      document.getElementById('pop-btn')?.addEventListener('click', () => alert('Temperature: 24°C | Wind: 12km/h'));
    });

    marker.bindPopup(content).addTo(mapRef.current);
    markerRef.current = marker;
    mapRef.current.setView([selectedLocation.lat, selectedLocation.lng], zoom);
  }, [selectedLocation, zoom]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full" />
      <RainEffect map={mapRef.current} layer={layer} />
    </div>
  );
}