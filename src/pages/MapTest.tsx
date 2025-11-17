import React from 'react';
import Map from '../components/ui/Map';

const MapTest: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Map Test Page</h1>
      <div className="h-96">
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