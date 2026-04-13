
import React, { useState, useMemo } from 'react';
import { api } from '../apiService';
import { BookingStatus, PaymentStatus } from '../types';

interface MyBookingsProps {
  onNavigate: (view: string, param?: string) => void;
}

const MyBookings: React.FC<MyBookingsProps> = ({ onNavigate }) => {
  const user = api.getCurrentUser();
  const bookings = api.getUserBookings(user?.id || '');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      if (activeTab === 'upcoming') return b.bookingStatus === BookingStatus.UPCOMING || b.bookingStatus === BookingStatus.ACTIVE;
      if (activeTab === 'past') return b.bookingStatus === BookingStatus.COMPLETED;
      if (activeTab === 'cancelled') return b.bookingStatus === BookingStatus.CANCELLED;
      return true;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [bookings, activeTab]);

  const handleCancel = (id: string) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      api.updateBookingStatus(id, BookingStatus.CANCELLED);
      alert("Booking cancelled. Your refund will be processed in 3-5 business days.");
      window.location.reload(); // Simple refresh for this mock
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 font-['Inter']">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-black text-gray-900 mb-2">My Bookings</h2>
          <p className="text-gray-500">Manage your parking reservations and history</p>
        </div>
        <button 
          onClick={() => onNavigate('map')}
          className="bg-[#1E3A8A] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#152a61] transition-all"
        >
          Book New Spot
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 mb-8 overflow-x-auto whitespace-nowrap">
        {['upcoming', 'past', 'cancelled'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-8 py-4 font-black text-xs uppercase tracking-widest transition-all border-b-4 ${activeTab === tab ? 'border-[#1E3A8A] text-[#1E3A8A]' : 'border-transparent text-gray-400'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBookings.map(b => {
          const listing = api.getListingById(b.listingId);
          return (
            <div key={b.id} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  b.bookingStatus === BookingStatus.UPCOMING ? 'bg-blue-50 text-blue-600' :
                  b.bookingStatus === BookingStatus.CANCELLED ? 'bg-red-50 text-red-600' :
                  'bg-green-50 text-green-600'
                }`}>
                  {b.bookingStatus}
                </span>
                <span className="text-[10px] font-bold text-gray-400">#BK-{b.id.slice(-6).toUpperCase()}</span>
              </div>

              <div className="flex gap-4 mb-6">
                <img src={listing?.photos[0]} alt="spot" className="w-24 h-24 rounded-2xl object-cover" />
                <div className="flex-grow">
                  <h3 className="font-black text-gray-900 leading-tight mb-1">{listing?.address}</h3>
                  <p className="text-sm text-gray-500 mb-3">{listing?.city}</p>
                  <div className="flex items-center gap-2 text-[#1E3A8A] font-black text-xs">
                    <span>📅 {b.date}</span>
                    <span className="opacity-20">|</span>
                    <span>🕒 {b.startTime} - {b.endTime}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Paid Amount</div>
                  <div className="font-black text-gray-900 text-xl">₹{b.totalAmount}</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onNavigate('listing-detail', b.listingId)}
                    className="px-5 py-2.5 rounded-xl border border-gray-100 text-xs font-bold hover:bg-gray-50 transition-colors"
                  >
                    View Spot
                  </button>
                  {activeTab === 'upcoming' && (
                    <button 
                      onClick={() => handleCancel(b.id)}
                      className="px-5 py-2.5 rounded-xl bg-red-50 text-red-600 text-xs font-bold hover:bg-red-100 transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredBookings.length === 0 && (
        <div className="text-center py-32 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
          <div className="text-5xl mb-4 grayscale">🅿️</div>
          <h3 className="text-xl font-black text-gray-900 mb-2">No {activeTab} bookings found</h3>
          <p className="text-gray-400 font-medium">Your parking journey starts with a simple search.</p>
          <button 
            onClick={() => onNavigate('map')}
            className="mt-8 px-8 py-4 bg-[#1E3A8A] text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-900/20"
          >
            Find Parking Spot
          </button>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
