import React from 'react';
import Map from '../components/ui/Map';

const Geolocation: React.FC = () => {
  const mapCenter: [number, number] = [48.8566, 2.3522]; // Paris coordinates
  const zoom: number = 13;
  const markers = [
    { position: [48.8566, 2.3522] as [number, number], title: "Paris, France" }
  ];

  const handleMapClick = (latlng: { lat: number; lng: number }) => {
    console.log('Map clicked at:', latlng);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 dark:from-neutral-900 dark:via-blue-900/10 dark:to-emerald-900/10">
      {/* Header consistent with demo showcase */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Démo de Géolocalisation</h1>
            <a 
              href="/demo" 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Retour à la démo
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800 p-6">
          <h1 className="text-3xl font-bold mb-6">Démo de Géolocalisation</h1>
          
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Carte interactive</h2>
            <p className="mb-4">
              Cette page démontre l'intégration avec OpenStreetMap en utilisant Leaflet.js.
            </p>
          </div>

          <div className="mb-6">
            <Map 
              center={mapCenter} 
              zoom={zoom}
              markers={markers}
              onMapClick={handleMapClick}
              height="500px"
              ariaLabel="Interactive map of Paris, France"
            />
          </div>

          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-3">À propos de cette implémentation</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Technologies utilisées :</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>OpenStreetMap - Données géographiques gratuites et ouvertes</li>
                <li>Leaflet.js - Bibliothèque JavaScript open-source pour des cartes interactives</li>
                <li>React-Leaflet - Composants React pour les cartes Leaflet</li>
              </ul>
              
              <div className="mt-4 p-3 bg-blue-100 rounded-lg">
                <h4 className="font-medium text-blue-800">Mode Démo</h4>
                <p className="text-blue-700 text-sm">
                  Cette page fonctionne en mode démo avec des données simulées.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Geolocation;