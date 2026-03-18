import React, { useState } from 'react';
import { MapPin, Search, Navigation, Phone, Clock } from 'lucide-react';

const mockStores = [
  { id: 1, name: 'Downtown Supermarket', address: '123 Main St, City Center', distance: '0.8 miles', open: true },
  { id: 2, name: 'Corner Convenience', address: '456 Oak Ave, Westside', distance: '1.2 miles', open: true },
  { id: 3, name: 'Mega Mart', address: '789 Pine Blvd, North Mall', distance: '3.5 miles', open: false },
  { id: 4, name: 'Gas & Go Station', address: '101 Highway Route', distance: '5.0 miles', open: true },
];

export default function StoreLocator() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearched(true);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-white pt-24 pb-20 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter uppercase">Find a Coke</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Locate the nearest store, vending machine, or restaurant serving ice-cold Coca-Cola.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
          {/* Sidebar / Search */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-200 dark:border-white/10 flex flex-col overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/50">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Enter zip code or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-800 border border-gray-300 dark:border-white/20 rounded-xl pl-12 pr-4 py-4 text-zinc-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all shadow-sm"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-600 dark:text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                  title="Use my location"
                >
                  <Navigation size={20} />
                </button>
              </form>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {!searched ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
                  <MapPin size={48} className="mb-4 opacity-50" />
                  <p>Enter your location to find nearby stores carrying Coca-Cola products.</p>
                </div>
              ) : (
                mockStores.map(store => (
                  <div key={store.id} className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 p-5 rounded-2xl hover:border-red-500/50 transition-colors cursor-pointer group shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">{store.name}</h3>
                      <span className="text-sm text-gray-600 dark:text-gray-400 bg-gray-200 dark:bg-white/5 px-2 py-1 rounded-md">{store.distance}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex items-center gap-2">
                      <MapPin size={14} /> {store.address}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className={`flex items-center gap-1 ${store.open ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                        <Clock size={14} /> {store.open ? 'Open Now' : 'Closed'}
                      </span>
                      <button className="text-zinc-900 dark:text-white hover:text-red-600 dark:hover:text-red-500 flex items-center gap-1 transition-colors">
                        <Phone size={14} /> Call
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-2 bg-gray-200 dark:bg-zinc-800 rounded-3xl border border-gray-200 dark:border-white/10 overflow-hidden relative shadow-2xl">
            {/* Placeholder for actual map integration (e.g., Google Maps) */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-30 dark:opacity-40 grayscale"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-100 via-transparent to-transparent dark:from-zinc-950"></div>
            
            {searched && (
              <>
                {/* Mock Map Pins */}
                <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2 text-red-600 animate-bounce">
                  <MapPin size={40} fill="currentColor" />
                </div>
                <div className="absolute top-1/2 left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-red-600">
                  <MapPin size={32} fill="currentColor" className="opacity-70" />
                </div>
                <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-red-600">
                  <MapPin size={32} fill="currentColor" className="opacity-70" />
                </div>
              </>
            )}

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {!searched && (
                <div className="bg-white/90 dark:bg-black/80 backdrop-blur-md px-8 py-4 rounded-full border border-gray-200 dark:border-white/20 text-center pointer-events-auto shadow-lg">
                  <p className="font-medium text-zinc-900 dark:text-white">Interactive Map View</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Search to see locations</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
