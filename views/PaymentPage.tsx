
import React, { useState } from 'react';
import { api } from '../apiService';
import { PaymentStatus } from '../types';

interface PaymentPageProps {
  bookingId: string;
  onNavigate: (view: string, param?: string) => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ bookingId, onNavigate }) => {
  const booking = api.getBookingById(bookingId);
  const listing = booking ? api.getListingById(booking.listingId) : null;
  const [method, setMethod] = useState<'upi' | 'card' | 'net'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!booking || !listing) return <div className="p-10 text-center font-bold text-gray-500">Booking session expired.</div>;

  const handlePay = () => {
    setIsProcessing(true);
    // Simulate payment API delay
    setTimeout(() => {
      // Update booking status in storage
      const bookings = api.getBookings();
      const idx = bookings.findIndex(b => b.id === bookingId);
      if (idx !== -1) {
        bookings[idx].paymentStatus = PaymentStatus.PAID;
        localStorage.setItem('slp_bookings', JSON.stringify(bookings));
      }
      setIsProcessing(false);
      onNavigate('booking-success', bookingId);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-['Inter']">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-gray-900 mb-2">Secure Checkout</h2>
        <p className="text-gray-500">Confirm your booking and pay securely</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Payment Summary */}
        <div className="md:w-1/2 order-2 md:order-1">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xl font-black text-gray-900">Booking Summary</h3>
            <div className="flex gap-4 pb-6 border-b border-gray-50">
              <img src={listing.photos[0]} alt="spot" className="w-20 h-20 rounded-xl object-cover" />
              <div>
                <div className="font-bold text-gray-900 truncate max-w-[200px]">{listing.address}</div>
                <div className="text-xs text-gray-500">{listing.city}</div>
                <div className="text-xs font-bold text-[#1E3A8A] mt-2">Date: {booking.date}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Duration</span>
                <span className="font-bold text-gray-800">{booking.durationHours} hrs</span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Parking Fee</span>
                <span className="font-bold text-gray-800">₹{booking.landownerPayout}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Platform Fee</span>
                <span className="font-bold text-gray-800">₹{booking.platformCommission}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <span className="font-black text-gray-900">Total Payable</span>
                <span className="text-2xl font-black text-[#1E3A8A]">₹{booking.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Options */}
        <div className="md:w-1/2 order-1 md:order-2">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl space-y-6">
            <h3 className="text-xl font-black text-gray-900">Select Payment Method</h3>
            
            <div className="space-y-3">
              <button 
                onClick={() => setMethod('upi')}
                className={`w-full p-5 rounded-2xl flex items-center gap-4 border-2 transition-all ${method === 'upi' ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-100'}`}
              >
                <span className="text-2xl">⚡</span>
                <div className="text-left">
                  <div className="font-bold text-gray-900">UPI (Recommended)</div>
                  <div className="text-xs text-gray-500">GPay, PhonePe, Paytm</div>
                </div>
                {method === 'upi' && <span className="ml-auto text-blue-600">✓</span>}
              </button>

              <button 
                onClick={() => setMethod('card')}
                className={`w-full p-5 rounded-2xl flex items-center gap-4 border-2 transition-all ${method === 'card' ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-100'}`}
              >
                <span className="text-2xl">💳</span>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Credit / Debit Card</div>
                  <div className="text-xs text-gray-500">Visa, Mastercard, RuPay</div>
                </div>
                {method === 'card' && <span className="ml-auto text-blue-600">✓</span>}
              </button>

              <button 
                onClick={() => setMethod('net')}
                className={`w-full p-5 rounded-2xl flex items-center gap-4 border-2 transition-all ${method === 'net' ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-100'}`}
              >
                <span className="text-2xl">🏦</span>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Net Banking</div>
                  <div className="text-xs text-gray-500">All major Indian banks</div>
                </div>
                {method === 'net' && <span className="ml-auto text-blue-600">✓</span>}
              </button>
            </div>

            <button 
              onClick={handlePay}
              disabled={isProcessing}
              className={`w-full h-16 rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98] mt-8 bg-[#1E3A8A] text-white flex items-center justify-center gap-3 ${isProcessing ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#152a61]'}`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : `Securely Pay ₹${booking.totalAmount}`}
            </button>
            
            <div className="flex items-center justify-center gap-2 opacity-30 mt-4 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Razorpay_logo.svg/1200px-Razorpay_logo.svg.png" className="h-4" alt="Razorpay" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
