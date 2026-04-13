import React, { useState, useEffect, useMemo } from 'react';
import GoogleMapReact from 'google-map-react';
import { MOCK_LISTINGS, ParkingListing } from '../data/mockListings';
import { getDistance } from '../utils/geoUtils';

const GOOGLE_MAPS_API_KEY = "YOUR_API_KEY_HERE";

interface MapPageProps {
  onNavigate: (view: string, id?: string) => void;
  initialCity?: string;
}

// Fixed: Added key property to the type definition to resolve the error in GoogleMapReact child mapping.
const Marker = ({ listing, isSelected, onClick, available }: { 
  listing: ParkingListing, 
  isSelected: boolean, 
  onClick: () => void, 
  available: boolean,
  lat: number,
  lng: number,
  key?: any
}) => (
  <div 
    onClick={onClick}
    className={`absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-all duration-300 z-10 ${isSelected ? 'scale-125 z-50' : 'hover:scale-110'}`}
  >
    <div className={`relative group`}>
      <div className={`w-10 h-12 flex flex-col items-center justify-center`}>
        <div className={`w-10 h-10 rounded-full border-2 border-white shadow-xl flex items-center justify-center ${available ? 'bg-green-500' : 'bg-gray-400'}`}>
           <span className="text-[10px] text-white font-bold">₹{listing.hourlyRate}</span>
        </div>
        <div className={`w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] ${available ? 'border-t-green-500' : 'border-t-gray-400'} -mt-0.5`}></div>
      </div>
      {!isSelected && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
          {listing.address}
        </div>
      )}
    </div>
  </div>
);

const MapPage: React.FC<MapPageProps> = ({ onNavigate, initialCity }) => {
  const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [center, setCenter] = useState({ lat: 28.6139, lng: 77.2090 }); 
  const [zoom, setZoom] = useState(12);
  const [selectedListing, setSelectedListing] = useState<ParkingListing | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [filterCity, setFilterCity] = useState(initialCity || 'All Cities');
  const [priceRange, setPriceRange] = useState(100);
  const [distanceFilter, setDistanceFilter] = useState(10);
  const [vehicleTypes, setVehicleTypes] = useState<string[]>(['car', 'bike', 'truck']);
  const [surfaceTypes, setSurfaceTypes] = useState<string[]>(['paved', 'unpaved', 'gravel']);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = { lat: position.coords.latitude, lng: position.coords.longitude };
          setUserLocation(loc);
          if (!initialCity) setCenter(loc);
        },
        (error) => console.log("Geolocation error:", error)
      );
    }
  }, [initialCity]);

  useEffect(() => {
    if (initialCity && initialCity !== 'All Cities') {
      const cityData = ({
        'Gurgaon': { lat: 28.4595, lng: 77.0266 },
        'Bangalore': { lat: 12.9716, lng: 77.5946 },
        'Mumbai': { lat: 19.0760, lng: 72.8777 }
      } as Record<string, { lat: number, lng: number }>)[initialCity];
      
      if (cityData) {
        setCenter(cityData);
        setZoom(12);
        setFilterCity(initialCity);
      }
    }
  }, [initialCity]);

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.map(listing => {
      const distance = userLocation ? getDistance(userLocation.lat, userLocation.lng, listing.latitude, listing.longitude) : 0;
      return { ...listing, distance };
    }).filter(l => {
      const cityMatch = filterCity === 'All Cities' || l.city === filterCity;
      const priceMatch = l.hourlyRate <= priceRange;
      const distMatch = !userLocation || l.distance! <= distanceFilter;
      const vTypeMatch = l.vehicleTypes.some(t => vehicleTypes.includes(t));
      const surfaceMatch = surfaceTypes.includes(l.surfaceType);
      return cityMatch && priceMatch && distMatch && vTypeMatch && surfaceMatch;
    }).sort((a, b) => (a.distance || 0) - (b.distance || 0));
  }, [filterCity, priceRange, distanceFilter, vehicleTypes, surfaceTypes, userLocation]);

  const toggleVehicleType = (type: string) => {
    setVehicleTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const toggleSurfaceType = (type: string) => {
    setSurfaceTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const handleCardClick = (listing: ParkingListing) => {
    setSelectedListing(listing);
    setCenter({ lat: listing.latitude, lng: listing.longitude });
    setZoom(15);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden font-['Inter'] relative bg-gray-100">
      
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#1E3A8A] text-white px-6 py-3 rounded-full shadow-2xl font-bold flex items-center gap-2"
      >
        <span>{isSidebarOpen ? 'View Map' : 'Show Filters & List'}</span>
      </button>

      <aside 
        className={`fixed inset-0 md:relative md:inset-auto z-50 w-full md:w-[400px] bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ${isSidebarOpen ? 'translate-y-0' : 'translate-y-full md:translate-y-0'}`}
      >
        <div className="md:hidden p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="font-bold text-lg">Filters & Results</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 text-2xl">✕</button>
        </div>

        <div className="p-6 border-b border-gray-100 space-y-6 overflow-y-auto max-h-[40%] custom-scrollbar">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">City</label>
            <select 
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#1E3A8A] outline-none font-semibold text-gray-700"
            >
              <option>All Cities</option>
              <option>Gurgaon</option>
              <option>Bangalore</option>
              <option>Mumbai</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Price Range</label>
              <input 
                type="range" min="10" max="100" value={priceRange} 
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-[#1E3A8A]"
              />
              <div className="text-xs font-bold text-[#1E3A8A] mt-1">Up to ₹{priceRange}/hr</div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Distance</label>
              <input 
                type="range" min="1" max="20" value={distanceFilter} 
                onChange={(e) => setDistanceFilter(parseInt(e.target.value))}
                className="w-full accent-[#1E3A8A]"
              />
              <div className="text-xs font-bold text-[#1E3A8A] mt-1">Within {distanceFilter} km</div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Vehicle Type</label>
            <div className="flex gap-2">
              {['car', 'bike', 'truck'].map(type => (
                <button 
                  key={type}
                  onClick={() => toggleVehicleType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border-2 transition-all ${vehicleTypes.includes(type) ? 'bg-blue-50 border-[#1E3A8A] text-[#1E3A8A]' : 'border-gray-100 text-gray-400'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Surface Type</label>
            <div className="flex gap-2">
              {['paved', 'unpaved', 'gravel'].map(type => (
                <button 
                  key={type}
                  onClick={() => toggleSurfaceType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border-2 transition-all ${surfaceTypes.includes(type) ? 'bg-blue-50 border-[#1E3A8A] text-[#1E3A8A]' : 'border-gray-100 text-gray-400'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gray-50/30">
          <div className="flex justify-between items-center px-2">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">{filteredListings.length} results found</h3>
          </div>
          
          {filteredListings.map(listing => (
            <div 
              key={listing.id}
              onClick={() => handleCardClick(listing)}
              className={`group bg-white p-3 rounded-2xl border-2 transition-all cursor-pointer ${selectedListing?.id === listing.id ? 'border-[#1E3A8A] shadow-lg' : 'border-transparent hover:border-blue-100 shadow-sm'}`}
            >
              <div className="flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <img src={listing.photos[0]} alt="parking" className="w-full h-full rounded-xl object-cover" />
                  <div className="absolute top-1 left-1 bg-white/90 px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-600 flex items-center gap-0.5">
                    ★ {listing.rating}
                  </div>
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="font-bold text-gray-900 truncate text-sm">{listing.address}</h4>
                  <p className="text-xs text-gray-500 mb-2">{listing.city} • {listing.distance}km away</p>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[#1E3A8A] font-black text-lg leading-none">₹{listing.hourlyRate}<span className="text-[10px] text-gray-400 font-normal">/hr</span></div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase mt-1">{listing.surfaceType}</div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onNavigate('listing-detail', listing.id); }}
                      className="bg-[#1E3A8A] text-white text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredListings.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <span className="text-4xl block mb-2">😕</span>
              <p className="font-bold">No parking spots found matching your filters.</p>
            </div>
          )}
        </div>
      </aside>

      <main className="flex-grow relative h-full">
        <GoogleMapReact
          bootstrapURLKeys={{ key: GOOGLE_MAPS_API_KEY }}
          center={center}
          zoom={zoom}
          options={{
            disableDefaultUI: true,
            styles: [
              { "featureType": "poi", "elementType": "labels", "stylers": [{ "visibility": "off" }] }
            ]
          }}
          onChildClick={(key) => {
            const list = MOCK_LISTINGS.find(l => l.id === key);
            if (list) setSelectedListing(list);
          }}
        >
          {filteredListings.map(listing => (
            <Marker
              key={listing.id}
              lat={listing.latitude}
              lng={listing.longitude}
              listing={listing}
              isSelected={selectedListing?.id === listing.id}
              available={listing.available}
              onClick={() => setSelectedListing(listing)}
            />
          ))}
        </GoogleMapReact>

        {selectedListing && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-80 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100 z-[70] animate-in fade-in slide-in-from-top-4 duration-300">
            <button 
              onClick={() => setSelectedListing(null)}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
            >✕</button>
            <img src={selectedListing.photos[0]} alt="spot" className="w-full h-32 rounded-xl object-cover mb-3" />
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-gray-900 leading-tight pr-6">{selectedListing.address}</h3>
              <div className="bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-0.5">
                ★ {selectedListing.rating}
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-3">{selectedListing.city} • {selectedListing.distance} km away</p>
            
            <div className="grid grid-cols-2 gap-3 mb-4 text-center">
              <div className="bg-gray-50 p-2 rounded-lg">
                <div className="text-[10px] text-gray-400 uppercase font-bold">Capacity</div>
                <div className="text-xs font-bold text-gray-700">{selectedListing.vehicleCapacity} Slots</div>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg">
                <div className="text-[10px] text-gray-400 uppercase font-bold">Surface</div>
                <div className="text-xs font-bold text-gray-700 capitalize">{selectedListing.surfaceType}</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-[#1E3A8A]">₹{selectedListing.hourlyRate}<span className="text-xs font-normal text-gray-400">/hr</span></div>
              </div>
              <button 
                onClick={() => onNavigate('listing-detail', selectedListing.id)}
                className="bg-[#1E3A8A] text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 shadow-lg shadow-blue-900/20 active:scale-95 transition-all text-sm"
              >
                View Spot
              </button>
            </div>
          </div>
        )}

        {userLocation && (
          <div 
            style={{ position: 'absolute', transform: 'translate(-50%, -50%)', zIndex: 100 }}
            className="w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-lg ring-4 ring-blue-600/20 animate-pulse"
          ></div>
        )}
      </main>
    </div>
  );
};

export default MapPage;