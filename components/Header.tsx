
import React, { useState, useRef, useEffect } from 'react';
import { User, UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  user: User | null;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onNavigate }) => {
  const { logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    onNavigate('home');
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-[100] bg-white border-b border-gray-100 shadow-sm font-['Inter'] h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="bg-[#1E3A8A] p-2 rounded-lg transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-lg">SLP</span>
            </div>
            <span className="ml-3 text-lg font-bold text-[#1E3A8A] hidden sm:block">Smart Land Parking</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-[#1E3A8A] font-semibold text-sm transition-colors">Home</button>
            <a href="#how-it-works" className="text-gray-600 hover:text-[#1E3A8A] font-semibold text-sm transition-colors">How It Works</a>
            <button className="text-gray-600 hover:text-[#1E3A8A] font-semibold text-sm transition-colors cursor-not-allowed opacity-50">Pricing</button>
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="relative" ref={menuRef}>
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#1E3A8A] font-bold text-sm">
                    {user.fullName.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 hidden sm:block">{user.fullName.split(' ')[0]}</span>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in zoom-in duration-200">
                    <div className="px-4 py-2 border-b border-gray-50 mb-1">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Signed in as</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                    </div>
                    {user.role === UserRole.DRIVER && (
                      <>
                        <button onClick={() => { onNavigate('map'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Find Parking</button>
                        <button onClick={() => { onNavigate('my-bookings'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors font-semibold">My Bookings</button>
                      </>
                    )}
                    {user.role === UserRole.LANDOWNER && (
                      <button onClick={() => { onNavigate('landowner-dash'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Dashboard</button>
                    )}
                    {user.role === UserRole.ADMIN && (
                      <button onClick={() => { onNavigate('admin-dash'); setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Admin Portal</button>
                    )}
                    <button onClick={() => { setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Profile</button>
                    <div className="border-t border-gray-50 mt-1">
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 font-bold hover:bg-red-50 transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button onClick={() => onNavigate('login')} className="text-[#1E3A8A] font-bold text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition-all">Login</button>
                <button 
                  onClick={() => onNavigate('register')}
                  className="bg-[#1E3A8A] text-white px-5 py-2.5 rounded-xl hover:bg-[#152a61] text-sm font-bold transition-all shadow-lg shadow-blue-900/10 active:scale-95"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
