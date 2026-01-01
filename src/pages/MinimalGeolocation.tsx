import React, { useState } from 'react';
import Map from '../components/ui/Map';

const MinimalGeolocation: React.FC = () => {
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
    <div style={{ padding: '20px' }}>
      <h1>Minimal Geolocation Test</h1>
      <div style={{ height: '500px', border: '1px solid #ccc' }}>
        <Map 
          center={mapCenter} 
          zoom={zoom}
          markers={markers}
          onMapClick={handleMapClick}
          height="100%"
        />
      </div>
      <div style={{ marginTop: '10px' }}>
        <button 
          onClick={() => setMarkers([])}
          style={{ padding: '10px 20px', backgroundColor: '#ff0000', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Clear Markers
        </button>
      </div>
    </div>
  );
};

export default MinimalGeolocation;