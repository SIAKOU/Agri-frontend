import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
  center?: [number, number];
  zoom?: number;
  markers?: Array<{ position: [number, number]; title?: string }>;
  onMapClick?: (latlng: { lat: number; lng: number }) => void;
  height?: string;
}

const Map: React.FC<MapProps> = ({
  center = [51.505, -0.09],
  zoom = 13,
  markers = [],
  onMapClick,
  height = '400px'
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      try {
        // Create map instance
        mapInstance.current = L.map(mapRef.current).setView(center, zoom);

        // Add tile layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19
        }).addTo(mapInstance.current);

        // Add click handler if provided
        if (onMapClick) {
          mapInstance.current.on('click', (e: any) => {
            onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
          });
        }

        console.log('Map initialized successfully');
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    }

    // Cleanup function
    return () => {
      if (mapInstance.current) {
        try {
          mapInstance.current.remove();
        } catch (error) {
          console.error('Error removing map:', error);
        }
        mapInstance.current = null;
      }
    };
  }, []);

  // Update markers when they change
  useEffect(() => {
    if (mapInstance.current) {
      try {
        // Clear existing markers
        mapInstance.current.eachLayer((layer: any) => {
          if (layer instanceof L.Marker) {
            mapInstance.current!.removeLayer(layer);
          }
        });

        // Add new markers
        markers.forEach(marker => {
          const leafletMarker = L.marker(marker.position).addTo(mapInstance.current!);
          if (marker.title) {
            leafletMarker.bindPopup(marker.title);
          }
        });
      } catch (error) {
        console.error('Error updating markers:', error);
      }
    }
  }, [markers]);

  useEffect(() => {
    if (mapInstance.current) {
      try {
        mapInstance.current.setView(center, zoom);
      } catch (error) {
        console.error('Error updating map view:', error);
      }
    }
  }, [center, zoom]);

  return <div ref={mapRef} style={{ height, width: '100%' }} className="rounded-lg shadow-md" />;
};

export default Map;