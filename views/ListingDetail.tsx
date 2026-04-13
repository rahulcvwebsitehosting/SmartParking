
import React, { useState, useMemo } from 'react';
import { api } from '../apiService';
import { PLATFORM_FEE_PERCENTAGE } from '../constants';
import { BookingStatus, PaymentStatus } from '../types';

interface ListingDetailProps {
  listingId: string;
  onNavigate: (view: string, param?: string) => void;
}

const ListingDetail: React.FC<ListingDetailProps> = ({ listingId, onNavigate }) => {
  const listing = api.getListingById(listingId);
  const user = api.getCurrentUser();

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('11:00');

  if (!listing) return <div className="p-10 text-center text-gray-500 font-bold">Listing not found</div>;

  const generateTimeSlots = () => {
    const slots = [];
    for (let h = 8; h <= 22; h++) {
      const hh = h < 10 ? `0${h}` : `${h}`;
      slots.push(`${hh}:00`);
      slots.push(`${hh}:30`);
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const duration = useMemo(() => {
    const start = parseFloat(startTime.replace(':', '.'));
    const end = parseFloat(endTime.replace(':', '.'));
    const dur = end - start;
    return dur > 0 ? dur : 0;
  }, [startTime, endTime]);

  const subtotal = duration * listing.hourlyRate;
  const platformFee = Math.round(subtotal * PLATFORM_FEE_PERCENTAGE);
  const total = subtotal + platformFee;

  const handleBooking = () => {
    if (duration <= 0) return;
    const booking = api.createBooking({
      listingId: listing.id,
      driverId: user?.id || 'guest',
      date,
      startTime,
      endTime,
      durationHours: duration,
      hourlyRate: listing.hourlyRate,
      totalAmount: total,
      platformCommission: platformFee,
      landownerPayout: subtotal,
      paymentStatus: PaymentStatus.PENDING,
      bookingStatus: BookingStatus.UPCOMING
    });
    onNavigate('payment', booking.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-['Inter']">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Column (60%) */}
        <div className="lg:w-[60%] space-y-8">
          {/* Photo Gallery Mock */}
          <div className="grid grid-cols-4 gap-4 h-[400px]">
            <div className="col-span-3 row-span-2 overflow-hidden rounded-3xl">
              <img src={listing.photos[0]} alt="main" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img src="https://picsum.photos/seed/p2/400/300" alt="p2" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img src="https://picsum.photos/seed/p3/400/300" alt="p3" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-black text-gray-900">{listing.address}</h1>
            <p className="text-lg text-gray-500 font-medium">{listing.city}, {listing.state} • Verified Private Plot</p>
            
            <div className="flex flex-wrap gap-3 py-4">
              <span className="bg-blue-50 text-[#1E3A8A] px-4 py-2 rounded-xl font-bold text-sm">★ {listing.avgRating || 4.5} (Verified)</span>
              <span className="bg-green-50 text-green-700 px-4 py-2 rounded-xl font-bold text-sm capitalize">{listing.surfaceType} Surface</span>
              <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-xl font-bold text-sm">{listing.capacity} Slots</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-gray-100">
            <div>
              <div className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">Landowner</div>
              <div className="text-gray-500 font-bold italic">Available after booking</div>
            </div>
            <div>
              <div className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">Timing</div>
              <div className="font-bold text-gray-800">8 AM - 10 PM</div>
            </div>
            <div>
              <div className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">Rate</div>
              <div className="font-black text-2xl text-[#1E3A8A]">₹{listing.hourlyRate}<span className="text-xs font-normal">/hr</span></div>
            </div>
            <div>
              <div className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">Surface</div>
              <div className="font-bold text-gray-800 capitalize">{listing.surfaceType}</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Key Features</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span> 24/7 CCTV Surveillance
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span> Security Guard On-site
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span> Well-lit at night
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span> Gate Restricted Entry
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (40%) - Booking Form */}
        <div className="lg:w-[40%]">
          <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-8 sticky top-24">
            <h3 className="text-2xl font-black text-gray-900 mb-6">Book This Spot</h3>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Select Date</label>
                <input 
                  type="date" 
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-14 px-4 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-2 focus:ring-[#1E3A8A] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Start Time</label>
                  <select 
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full h-14 px-4 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-2 focus:ring-[#1E3A8A] outline-none"
                  >
                    {timeSlots.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">End Time</label>
                  <select 
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full h-14 px-4 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-2 focus:ring-[#1E3A8A] outline-none"
                  >
                    {timeSlots.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-gray-500">
                <span>Duration</span>
                <span className="font-bold text-gray-900">{duration.toFixed(1)} hrs</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Rate per hour</span>
                <span className="font-bold text-gray-900">₹{listing.hourlyRate}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Platform Fee (15%)</span>
                <span className="font-bold text-gray-900">₹{platformFee}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <span className="font-black text-gray-900 text-lg uppercase tracking-tight">Total</span>
                <span className="text-3xl font-black text-[#1E3A8A]">₹{total}</span>
              </div>
            </div>

            <button 
              onClick={handleBooking}
              disabled={duration <= 0}
              className={`w-full h-16 mt-10 rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98] ${duration > 0 ? 'bg-[#1E3A8A] text-white hover:bg-[#152a61]' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
            >
              {duration > 0 ? 'Proceed to Payment' : 'Invalid Selection'}
            </button>
            <p className="text-center text-[10px] text-gray-400 font-bold uppercase mt-6 tracking-widest">Free Cancellation within 1 hour of booking</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
