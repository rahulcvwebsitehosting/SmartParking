
import React, { useState } from 'react';
import { api } from '../apiService';
import { LandListing, BookingStatus, PaymentStatus, Booking } from '../types';
import { PLATFORM_FEE_PERCENTAGE } from '../constants';

interface BookingViewProps {
  listingId: string;
  onNavigate: (view: string, id?: string) => void;
}

const BookingView: React.FC<BookingViewProps> = ({ listingId, onNavigate }) => {
  const listing = api.getListings().find(l => l.id === listingId);
  const user = api.getCurrentUser();
  const [date, setDate] = useState('2024-05-25');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('14:00');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  if (!listing || !user) return <div className="p-10 text-center">Loading...</div>;

  const startH = parseInt(startTime.split(':')[0]);
  const endH = parseInt(endTime.split(':')[0]);
  const duration = Math.max(1, endH - startH);
  const parkingFee = duration * listing.hourlyRate;
  const platformFee = Math.round(parkingFee * PLATFORM_FEE_PERCENTAGE);
  const totalAmount = parkingFee + platformFee;

  const handleProceedToPayment = () => {
    setStep('payment');
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const booking = api.createBooking({
        listingId: listing.id,
        driverId: user.id,
        date,
        startTime,
        endTime,
        durationHours: duration,
        hourlyRate: listing.hourlyRate,
        totalAmount,
        platformCommission: platformFee,
        landownerPayout: parkingFee,
        paymentStatus: PaymentStatus.PAID,
        bookingStatus: BookingStatus.UPCOMING
      });
      setConfirmedBooking(booking);
      setIsProcessing(false);
      setStep('success');
    }, 2000);
  };

  if (step === 'success' && confirmedBooking) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center border border-green-50 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 mb-8">Your parking spot is reserved for {date}.</p>
          
          <div className="bg-gray-50 p-6 rounded-2xl text-left space-y-3 mb-8">
            <div className="flex justify-between">
              <span className="text-gray-400">Booking ID</span>
              <span className="font-bold">#BK-{(confirmedBooking.id).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Spot</span>
              <span className="font-bold text-right">{listing.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Time</span>
              <span className="font-bold">{startTime} - {endTime} ({duration} hrs)</span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 text-left mb-8">
            <h4 className="font-bold text-gray-900 mb-4">Landowner Contact</h4>
            <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold">RK</div>
              <div>
                <div className="font-bold text-blue-900">Rajesh Kumar</div>
                <div className="text-blue-700 text-sm font-medium">+91-9876543210</div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => onNavigate('home')}
              className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-colors"
            >
              Back Home
            </button>
            <button 
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-600/20 transition-all flex items-center justify-center gap-2"
            >
              <span>💬 WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
        {step === 'payment' ? 'Secure Checkout' : 'Book Your Spot'}
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Listing Details or Payment Method */}
        <div className="flex-grow space-y-6">
          {step === 'details' ? (
            <>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <img src={listing.photos[0]} alt="parking" className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{listing.address}</h3>
                  <p className="text-gray-500 mb-6">{listing.city}, {listing.state}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Rate</div>
                      <div className="text-xl font-bold text-blue-900">₹{listing.hourlyRate}/hr</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Capacity</div>
                      <div className="text-xl font-bold text-gray-800">{listing.capacity} Spaces</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Surface</div>
                      <div className="text-xl font-bold text-gray-800 capitalize">{listing.surfaceType}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-900 text-white p-6 rounded-2xl">
                <h4 className="font-bold text-lg mb-2">Why book this spot?</h4>
                <ul className="space-y-2 text-blue-100">
                  <li>• Safe, gated private property</li>
                  <li>• 24/7 CCTV surveillance reported</li>
                  <li>• Instant digital confirmation</li>
                  <li>• Easy UPI payments</li>
                </ul>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-bold mb-6">Select Payment Method</h3>
              <div className="space-y-4">
                <label className="flex items-center p-4 border-2 border-blue-600 bg-blue-50 rounded-xl cursor-pointer">
                  <input type="radio" name="pay" defaultChecked className="w-5 h-5 text-blue-900" />
                  <div className="ml-4 flex-grow">
                    <div className="font-bold text-blue-900">UPI</div>
                    <div className="text-xs text-blue-700">Google Pay, PhonePe, Paytm</div>
                  </div>
                  <span className="text-2xl">📱</span>
                </label>
                <label className="flex items-center p-4 border-2 border-gray-100 rounded-xl cursor-not-allowed opacity-50">
                  <input type="radio" name="pay" disabled className="w-5 h-5" />
                  <div className="ml-4 flex-grow">
                    <div className="font-bold text-gray-400">Debit / Credit Card</div>
                    <div className="text-xs text-gray-400">Visa, Mastercard, RuPay</div>
                  </div>
                  <span className="text-2xl">💳</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="w-full lg:w-96">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-24">
            {step === 'details' ? (
              <>
                <h3 className="text-xl font-bold mb-6">Select Schedule</h3>
                <div className="space-y-4 mb-8">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Select Date</label>
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Start Time</label>
                      <select 
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="08:00">08:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">End Time</label>
                      <select 
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="18:00">06:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <h3 className="text-xl font-bold mb-6">Payment Summary</h3>
            )}

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Parking ({duration} hrs)</span>
                <span>₹{parkingFee}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Platform Fee (15%)</span>
                <span>₹{platformFee}</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total Amount</span>
                <span className="text-2xl font-black text-blue-900">₹{totalAmount}</span>
              </div>
            </div>

            {step === 'details' ? (
              <button 
                onClick={handleProceedToPayment}
                className="w-full bg-blue-900 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20"
              >
                Proceed to Payment
              </button>
            ) : (
              <button 
                onClick={handleSimulatePayment}
                disabled={isProcessing}
                className={`w-full bg-green-600 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 ${isProcessing ? 'opacity-70' : 'hover:bg-green-700'}`}
              >
                {isProcessing ? '🔄 Processing...' : `🔒 Pay ₹${totalAmount} Securely`}
              </button>
            )}

            {step === 'payment' && (
              <button 
                onClick={() => setStep('details')}
                className="w-full mt-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
              >
                ← Back to Details
              </button>
            )}
            
            <p className="text-center text-[10px] text-gray-400 mt-6 uppercase tracking-widest font-bold">
              Powered by Razorpay Secure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingView;
