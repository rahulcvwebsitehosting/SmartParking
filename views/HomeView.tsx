
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface HomeViewProps {
  onNavigate: (view: string, param?: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const { currentUser, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleListYourLand = () => {
    if (!isAuthenticated) {
      onNavigate('register');
    } else if (currentUser?.role === UserRole.LANDOWNER) {
      onNavigate('add-listing');
    } else {
      onNavigate('landowner-dash');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('map', searchQuery.trim());
    } else {
      onNavigate('map');
    }
  };

  return (
    <div className="flex flex-col font-['Inter']">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path 
              d="M0 100 C 20 0 50 0 100 100 Z" 
              fill="white" 
              className="animate-pulse"
            />
          </svg>
        </div>
        
        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-20">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight animate-in fade-in slide-in-from-top-4 duration-700">
            Find Parking or <br className="hidden md:block" /> List Your Land
          </h1>
          <p className="text-lg md:text-xl text-blue-50 mb-10 max-w-2xl mx-auto leading-relaxed opacity-90 animate-in fade-in slide-in-from-top-6 duration-1000">
            Turn unused private land into passive income. Book affordable, safe parking instantly across major Indian cities.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <button 
              onClick={() => onNavigate('map')}
              className="w-full sm:w-auto px-10 py-4 bg-white text-[#1E3A8A] rounded-xl font-bold text-lg shadow-2xl hover:bg-blue-50 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              🚗 Find Parking Nearby
            </button>
            <button 
              onClick={handleListYourLand}
              className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              🏞️ List Your Land
            </button>
          </div>

          {/* Search Bar */}
          <form 
            onSubmit={handleSearch}
            className="max-w-xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex items-center animate-in fade-in slide-in-from-bottom-8 duration-1000"
          >
            <div className="flex-grow flex items-center px-4">
              <span className="text-gray-400 mr-2 text-xl">📍</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter city or area (e.g. Gurgaon, Bangalore)"
                className="w-full py-3 text-gray-700 focus:outline-none font-medium placeholder:text-gray-400"
              />
            </div>
            <button 
              type="submit"
              className="bg-[#1E3A8A] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#152a61] transition-all shadow-lg active:scale-95"
            >
              Search
            </button>
          </form>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C0,0,31.39,4.47,44.78,7.34c31,6.6,63.24,10.68,95.2,12.7,33.56,2.12,67.31,1.5,100.81-.46,31.35-1.84,62.3-5.26,92.7-10.51" fill="#FFFFFF"></path>
          </svg>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">How It Works</h2>
            <div className="h-1.5 w-24 bg-[#1E3A8A] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-blue-50 rounded-[2.5rem] flex items-center justify-center mb-8 transition-transform group-hover:-translate-y-2 group-hover:bg-blue-100 duration-300">
                <span className="text-5xl">🔍</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Find Parking</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                Search nearby parking spots on the map with real-time availability and verified photos.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-blue-50 rounded-[2.5rem] flex items-center justify-center mb-8 transition-transform group-hover:-translate-y-2 group-hover:bg-blue-100 duration-300">
                <span className="text-5xl">💳</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Book & Pay</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                Pay securely online for hourly parking using UPI, Cards, or Netbanking instantly.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-blue-50 rounded-[2.5rem] flex items-center justify-center mb-8 transition-transform group-hover:-translate-y-2 group-hover:bg-blue-100 duration-300">
                <span className="text-5xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Park Safe</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                Show booking confirmation to the landowner and park hassle-free in a safe, private space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#F9FAFB] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-2">
              <div className="text-5xl font-black text-[#1E3A8A]">2,456</div>
              <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Parking Spots Listed</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-black text-[#1E3A8A]">₹45,600</div>
              <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Earned by Landowners</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-black text-[#1E3A8A]">890</div>
              <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Active Users</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E3A8A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center mb-6">
                <div className="bg-white p-1.5 rounded-lg">
                  <span className="text-[#1E3A8A] font-bold text-lg">SLP</span>
                </div>
                <span className="ml-3 text-lg font-black tracking-tight">Smart Land Parking</span>
              </div>
              <p className="text-blue-100 text-sm leading-relaxed">
                India's first community-driven private parking marketplace. Making cities breathable, one plot at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Explore</h4>
              <ul className="space-y-4 text-blue-100 text-sm">
                <li><button onClick={() => onNavigate('map')} className="hover:text-white transition-colors">Find Parking</button></li>
                <li><button onClick={handleListYourLand} className="hover:text-white transition-colors">List Your Land</button></li>
                <li><button className="hover:text-white transition-colors cursor-not-allowed opacity-50">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-4 text-blue-100 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Support</h4>
              <ul className="space-y-4 text-blue-100 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-200 text-xs font-medium uppercase tracking-widest">
            <p>© 2026 Smart Land Parking. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeView;
