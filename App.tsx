import React, { useState } from 'react';
import SilkRoadMap from './components/SilkRoadMap';
import InfoPanel from './components/InfoPanel';
import { LocationNode } from './types';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<LocationNode | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handleLocationSelect = (location: LocationNode) => {
    setSelectedLocation(location);
    setSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    setSelectedLocation(null);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden text-stone-900">
      {/* Header */}
      <header className="h-16 bg-[#2c3e50] text-[#ecf0f1] flex items-center justify-between px-6 shadow-md z-20 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🐫</span>
          <div>
            <h1 className="text-xl font-bold tracking-wide">丝绸之路探索</h1>
            <p className="text-xs text-stone-400 hidden sm:block">探索从中国到罗马的古代贸易路线</p>
          </div>
        </div>
        <button 
          className="md:hidden p-2 hover:bg-stone-700 rounded"
          onClick={() => setSidebarOpen(!isSidebarOpen)}
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Map Area */}
        <main className="flex-1 relative h-full bg-[#e6dcc3]">
          <SilkRoadMap 
            onLocationSelect={handleLocationSelect} 
            selectedLocationId={selectedLocation?.id || null}
          />
        </main>

        {/* Sidebar Panel (Desktop: Static Right, Mobile: Overlay) */}
        <aside 
          className={`
            fixed inset-y-0 right-0 z-30 w-full sm:w-96 bg-stone-50 shadow-2xl transform transition-transform duration-300 ease-in-out
            md:relative md:transform-none md:shadow-none md:w-[400px] border-l border-stone-300
            ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
          `}
        >
          <InfoPanel location={selectedLocation} onClose={handleCloseSidebar} />
        </aside>

        {/* Overlay for mobile when sidebar is open */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-20 md:hidden"
            onClick={handleCloseSidebar}
          />
        )}
      </div>
    </div>
  );
};

export default App;