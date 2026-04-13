
import React from 'react';
import { api } from '../apiService';

interface BookingSuccessProps {
  bookingId: string;
  onNavigate: (view: string) => void;
}

const BookingSuccess: React.FC<BookingSuccessProps> = ({ bookingId, onNavigate }) => {
  const booking = api.getBookingById(bookingId);
  const listing = booking ? api.getListingById(booking.listingId) : null;

  if (!booking || !listing) return <div className="p-10 text-center font-bold text-gray-500">Something went wrong.</div>;

  const whatsappLink = `https://wa.me/919876543210?text=Hi, I have booked parking at ${listing.address}. Booking ID: ${bookingId}`;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 font-['Inter'] text-center">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-green-50 relative overflow-hidden">
        {/* Top Celebration Strip */}
        <div className="absolute top-0 left-0 w-full h-3 bg-green-500"></div>
        
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <span className="text-4xl">✅</span>
        </div>

        <h1 className="text-4xl font-black text-gray-900 mb-4">Booking Confirmed!</h1>
        <p className="text-gray-500 text-lg mb-10">Your parking spot is reserved. We've sent the details to your email and phone.</p>

        <div className="bg-gray-50 rounded-3xl p-8 space-y-4 text-left mb-10">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Booking ID</span>
            <span className="font-black text-[#1E3A8A]">#SLP-{booking.id.slice(-6).toUpperCase()}</span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Location</span>
            <span className="font-bold text-gray-900 text-right max-w-[200px]">{listing.address}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Date & Time</span>
            <span className="font-bold text-gray-900">{booking.date} | {booking.startTime} - {booking.endTime}</span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10 text-left">
          <h4 className="font-black text-gray-900 mb-6 uppercase tracking-tight">Landowner Contact</h4>
          <div className="flex items-center gap-5 bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <div className="w-16 h-16 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white font-black text-xl">RK</div>
            <div className="flex-grow">
              <div className="font-black text-[#1E3A8A] text-lg">Rajesh Kumar</div>
              <div className="text-blue-600 font-bold">+91 9876543210</div>
            </div>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noreferrer"
              className="bg-green-500 text-white px-5 py-3 rounded-2xl font-black text-xs hover:bg-green-600 transition-colors shadow-lg shadow-green-900/10"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-12">
          <button 
            onClick={() => onNavigate('my-bookings')}
            className="w-full py-5 border-2 border-gray-100 text-gray-500 rounded-2xl font-black text-sm hover:bg-gray-50 transition-colors"
          >
            My Bookings
          </button>
          <button 
            onClick={() => onNavigate('home')}
            className="w-full py-5 bg-[#1E3A8A] text-white rounded-2xl font-black text-sm hover:bg-[#152a61] transition-all shadow-xl shadow-blue-900/20"
          >
            Back Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
