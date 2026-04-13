
import React, { useState, useEffect } from 'react';
import { api } from '../apiService';
import { LandListing, ListingStatus } from '../types';

interface DriverMapViewProps {
  onNavigate: (view: string, id?: string) => void;
}

const DriverMapView: React.FC<DriverMapViewProps> = ({ onNavigate }) => {
  const [listings, setListings] = useState<LandListing[]>([]);
  const [selectedListing, setSelectedListing] = useState<LandListing | null>(null);
  const [searchCity, setSearchCity] = useState('');

  useEffect(() => {
    const all = api.getListings().filter(l => l.status === ListingStatus.APPROVED);
    setListings(all);
  }, []);

  const handleListingClick = (listing: LandListing) => {
    setSelectedListing(listing);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden relative">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-96 border-r border-gray-200 bg-white z-20 shadow-lg">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <input 
              type="text"
              placeholder="Search by city (e.g. Gurgaon)"
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          <h3 className="font-bold text-gray-700 uppercase text-xs tracking-wider">Nearby Parking</h3>
          {listings.filter(l => !searchCity || l.city.toLowerCase().includes(searchCity.toLowerCase())).map(listing => (
            <div 
              key={listing.id}
              onClick={() => handleListingClick(listing)}
              className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedListing?.id === listing.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'}`}
            >
              <div className="flex gap-3">
                <img src={listing.photos[0]} alt="parking" className="w-20 h-20 rounded-lg object-cover bg-gray-200" />
                <div className="flex-grow">
                  <div className="font-bold text-gray-900 truncate">{listing.address}</div>
                  <div className="text-sm text-gray-500">{listing.city}</div>
                  <div className="flex justify-between items-end mt-2">
                    <div className="text-blue-700 font-bold text-lg">₹{listing.hourlyRate}<span className="text-xs text-gray-400 font-normal">/hr</span></div>
                    <div className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded font-bold uppercase">{listing.surfaceType}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {listings.length === 0 && <p className="text-gray-500 text-center py-10">No approved parking spots found.</p>}
        </div>
      </aside>

      {/* Map Content - Mocked with CSS/HTML for this simulation */}
      <main className="flex-grow relative bg-gray-100 overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-50 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Google_Maps_grid.png')] bg-repeat"></div>
        
        {/* Simulated Pins */}
        {listings.map(listing => (
          <div 
            key={listing.id}
            onClick={() => handleListingClick(listing)}
            className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:scale-110 transition-transform z-10"
            style={{ 
              top: `${Math.random() * 60 + 20}%`, 
              left: `${Math.random() * 60 + 20}%` 
            }}
          >
            <div className={`w-10 h-10 rounded-full border-4 border-white shadow-xl flex items-center justify-center ${selectedListing?.id === listing.id ? 'bg-blue-600' : 'bg-green-500'}`}>
              <span className="text-white text-xs font-bold">₹{listing.hourlyRate}</span>
            </div>
            <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white mx-auto -mt-1"></div>
          </div>
        ))}

        {/* Selected Listing Overlay (Mobile/Overlay) */}
        {selectedListing && (
          <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100 z-30 animate-in slide-in-from-bottom duration-300">
            <button 
              onClick={() => setSelectedListing(null)}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200"
            >
              ✕
            </button>
            <img src={selectedListing.photos[0]} alt="parking" className="w-full h-40 rounded-xl object-cover mb-4" />
            <h3 className="text-xl font-bold text-gray-900">{selectedListing.address}</h3>
            <p className="text-gray-500 mb-4">{selectedListing.city}, {selectedListing.state}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-2 rounded-lg">
                <div className="text-xs text-gray-400 uppercase">Capacity</div>
                <div className="font-bold text-gray-700">{selectedListing.capacity} Vehicles</div>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg">
                <div className="text-xs text-gray-400 uppercase">Surface</div>
                <div className="font-bold text-gray-700 capitalize">{selectedListing.surfaceType}</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-blue-900">₹{selectedListing.hourlyRate}<span className="text-sm font-normal text-gray-400">/hr</span></div>
                <div className="flex items-center text-yellow-500 text-sm">
                  <span>★ {selectedListing.avgRating || 'New'}</span>
                </div>
              </div>
              <button 
                onClick={() => onNavigate('booking', selectedListing.id)}
                className="bg-blue-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 shadow-lg shadow-blue-900/20"
              >
                Book Spot
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DriverMapView;
