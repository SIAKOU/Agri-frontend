import React, { useState } from 'react';
import Map from '../components/ui/Map';

const SimpleGeolocation: React.FC = () => {
  const [mapCenter] = useState<[number, number]>([51.505, -0.09]);
  const [zoom] = useState<number>(13);
  const [markers, setMarkers] = useState<Array<{ position: [number, number]; title?: string }>>([]);

  const handleMapClick = (latlng: { lat: number; lng: number }) => {
    const newMarker = {
      position: [latlng.lat, latlng.lng] as [number, number],
      title: `Marker at ${latlng.lat.toFixed(4)}, ${latlng.lng.toFixed(4)}`
    };
    setMarkers([...markers, newMarker]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Simple Geolocation Test</h1>
      <div style={{ height: '500px' }}>
        <Map 
          center={mapCenter} 
          zoom={zoom}
          markers={markers}
          onMapClick={handleMapClick}
          height="100%"
        />
      </div>
      <div className="mt-4">
        <p>Click on the map to add markers.</p>
        <button 
          onClick={() => setMarkers([])}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition mt-2"
        >
          Clear Markers
        </button>
      </div>
    </div>
  );
};

export default SimpleGeolocation;