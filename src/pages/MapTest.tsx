import React from 'react';
import Map from '../components/ui/Map';

const MapTest: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Map Test</h1>
      <div style={{ height: '400px', border: '1px solid #ccc' }}>
        <Map 
          center={[51.505, -0.09]} 
          zoom={13}
          markers={[]}
          height="100%"
        />
      </div>
    </div>
  );
};

export default MapTest;