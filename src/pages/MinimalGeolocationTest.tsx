import React from 'react';

const MinimalGeolocationTest: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 dark:from-neutral-900 dark:via-blue-900/10 dark:to-emerald-900/10">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Minimal Geolocation Test</h1>
            <a 
              href="/demo" 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Back to Demo Showcase
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800 p-6">
          <h1 className="text-3xl font-bold mb-6">Minimal Geolocation Test</h1>
          
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Test Content</h2>
            <p className="mb-4">
              This is a minimal test page to verify that the geolocation route is working.
            </p>
            <p>
              If you can see this content, then the route is working correctly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MinimalGeolocationTest;