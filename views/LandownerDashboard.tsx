
import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../apiService';
import { LandListing, User, ListingStatus, Booking, BookingStatus } from '../types';

interface LandownerDashboardProps {
  onNavigate: (view: string, id?: string) => void;
}

const LandownerDashboard: React.FC<LandownerDashboardProps> = ({ onNavigate }) => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'listings' | 'earnings' | 'bookings' | 'settings'>('listings');
  const [timeFilter, setTimeFilter] = useState<'month' | 'last_month' | 'all'>('all');

  const listings = useMemo(() => user ? api.getLandownerListings(user.id) : [], [user]);
  const landownerBookings = useMemo(() => user ? api.getLandownerBookings(user.id) : [], [user]);

  useEffect(() => {
    setUser(api.getCurrentUser());
  }, []);

  const totalEarnings = useMemo(() => {
    return landownerBookings.reduce((sum, b) => sum + b.landownerPayout, 0);
  }, [landownerBookings]);

  const totalPlatformFees = useMemo(() => {
    return landownerBookings.reduce((sum, b) => sum + b.platformCommission, 0);
  }, [landownerBookings]);

  const handleDeleteListing = (id: string) => {
    if (window.confirm("Are you sure you want to delete this listing? This action cannot be undone.")) {
      api.deleteListing(id);
      window.location.reload();
    }
  };

  const renderListings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map(l => (
          <div key={l.id} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="relative h-48">
              <img src={l.photos[0]} alt="spot" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${
                l.status === ListingStatus.APPROVED ? 'bg-green-500 text-white' : 
                l.status === ListingStatus.PENDING ? 'bg-orange-400 text-white' : 
                'bg-red-500 text-white'
              }`}>
                {l.status}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-black text-gray-900 text-xl truncate mb-1">{l.address}</h3>
              <p className="text-gray-400 font-medium text-sm mb-4">{l.city}, {l.state}</p>
              
              <div className="flex justify-between items-center py-4 border-t border-gray-50 mb-4">
                <div className="text-blue-900 font-black text-lg">₹{l.hourlyRate}<span className="text-xs font-normal">/hr</span></div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{l.capacity} slots • {l.surfaceType}</div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-3 bg-gray-50 text-gray-700 rounded-xl font-bold text-xs hover:bg-gray-100 transition-colors">Edit</button>
                <button 
                  onClick={() => handleDeleteListing(l.id)}
                  className="px-4 py-3 bg-red-50 text-red-500 rounded-xl font-bold text-xs hover:bg-red-100 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {listings.length === 0 && (
          <div className="col-span-full py-32 text-center bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-200">
            <div className="text-5xl mb-4 grayscale">🏗️</div>
            <h3 className="text-xl font-black text-gray-900 mb-2">No listings yet</h3>
            <p className="text-gray-400 font-medium">Start earning by listing your unused space today!</p>
            <button 
              onClick={() => onNavigate('add-listing')}
              className="mt-8 px-8 py-4 bg-[#1E3A8A] text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-900/20"
            >
              Add First Listing
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex gap-4 p-1 bg-gray-100 rounded-2xl w-fit">
        {['month', 'last_month', 'all'].map(t => (
          <button
            key={t}
            onClick={() => setTimeFilter(t as any)}
            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${timeFilter === t ? 'bg-white text-[#1E3A8A] shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
          >
            {t.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-blue-50 text-8xl font-black opacity-10 group-hover:scale-110 transition-transform">₹</div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Your Earnings</div>
          <div className="text-5xl font-black text-[#1E3A8A]">₹{totalEarnings.toLocaleString()}</div>
          <div className="mt-4 text-[10px] font-bold text-green-500 uppercase tracking-widest flex items-center gap-1">
            <span className="text-lg">↗</span> 12% vs last period
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total Bookings</div>
          <div className="text-5xl font-black text-gray-900">{landownerBookings.length}</div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Platform Fee Paid</div>
          <div className="text-5xl font-black text-gray-300">₹{totalPlatformFees.toLocaleString()}</div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center">
          <h3 className="font-black text-xl text-gray-900">Recent Transactions</h3>
          <button className="text-xs font-bold text-[#1E3A8A] uppercase tracking-widest hover:underline">Download Statement</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-black tracking-[0.2em]">
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Booking ID</th>
                <th className="px-8 py-4">Amount</th>
                <th className="px-8 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {landownerBookings.map(b => (
                <tr key={b.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-5 text-sm font-medium text-gray-600">{b.date}</td>
                  <td className="px-8 py-5 font-black text-gray-900">#BK-{b.id.slice(-6).toUpperCase()}</td>
                  <td className="px-8 py-5">
                    <div className="font-black text-[#1E3A8A]">₹{b.landownerPayout}</div>
                    <div className="text-[10px] text-gray-400 font-bold">Ref: PAY{Date.now().toString().slice(-4)}</div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${b.paymentStatus === 'paid' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                      {b.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
              {landownerBookings.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center text-gray-400 font-bold">No transactions recorded.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
      {landownerBookings.map(b => {
        const listing = listings.find(l => l.id === b.listingId);
        return (
          <div key={b.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex justify-between items-start mb-6">
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                b.bookingStatus === BookingStatus.UPCOMING ? 'bg-blue-50 text-blue-600' :
                b.bookingStatus === BookingStatus.COMPLETED ? 'bg-green-50 text-green-600' :
                'bg-red-50 text-red-600'
              }`}>
                {b.bookingStatus}
              </span>
              <span className="text-[10px] font-bold text-gray-400">#BK-{b.id.slice(-6).toUpperCase()}</span>
            </div>
            
            <div className="flex gap-4 mb-6">
              <img src={listing?.photos[0]} alt="spot" className="w-20 h-20 rounded-2xl object-cover" />
              <div>
                <h4 className="font-black text-gray-900 leading-tight mb-1">{listing?.address}</h4>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Driver: {b.driverId.slice(-4)}</p>
                <div className="mt-3 flex gap-4 text-[#1E3A8A] font-black text-[10px]">
                  <span>📅 {b.date}</span>
                  <span>🕒 {b.startTime} - {b.endTime}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-50">
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Your Payout</div>
                <div className="font-black text-gray-900 text-xl">₹{b.landownerPayout}</div>
              </div>
              <div className="flex gap-2">
                <button className="px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#152a61] transition-all">Contact Driver</button>
              </div>
            </div>
          </div>
        );
      })}
      {landownerBookings.length === 0 && (
        <div className="col-span-full py-32 text-center bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <p className="text-gray-400 font-bold">No incoming bookings yet.</p>
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-2xl bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm animate-in fade-in duration-500">
      <h3 className="text-2xl font-black text-gray-900 mb-8">Landowner Profile</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Display Name</label>
          <input type="text" className="w-full h-14 px-5 bg-gray-50 border border-gray-100 rounded-2xl font-bold" defaultValue={user?.fullName} />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Payout Bank Account</label>
          <div className="flex gap-4">
            <input type="text" className="flex-grow h-14 px-5 bg-gray-50 border border-gray-100 rounded-2xl font-bold" placeholder="IFSC Code" />
            <input type="text" className="flex-grow h-14 px-5 bg-gray-50 border border-gray-100 rounded-2xl font-bold" placeholder="Account Number" />
          </div>
        </div>
        <div className="pt-6 border-t border-gray-100">
          <button className="px-10 py-4 bg-[#1E3A8A] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#152a61] shadow-xl shadow-blue-900/20">Save Profile</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-['Inter']">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black text-gray-900 mb-3 tracking-tighter">Landowner Console</h1>
          <p className="text-lg text-gray-500 font-medium">Manage your private parking network and monitor earnings.</p>
        </div>
        <button 
          onClick={() => onNavigate('add-listing')}
          className="bg-[#1E3A8A] text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-[#152a61] transition-all flex items-center gap-2 shadow-2xl shadow-blue-900/20 active:scale-95"
        >
          <span className="text-2xl">+</span> Add New Listing
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-100 mb-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {[
          { id: 'listings', label: '📋 My Listings' },
          { id: 'earnings', label: '📊 Earnings' },
          { id: 'bookings', label: '📅 Bookings' },
          { id: 'settings', label: '⚙️ Settings' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-8 py-5 font-black text-xs uppercase tracking-[0.15em] transition-all border-b-4 ${activeTab === tab.id ? 'border-[#1E3A8A] text-[#1E3A8A]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <main>
        {activeTab === 'listings' && renderListings()}
        {activeTab === 'earnings' && renderEarnings()}
        {activeTab === 'bookings' && renderBookings()}
        {activeTab === 'settings' && renderSettings()}
      </main>
    </div>
  );
};

export default LandownerDashboard;
