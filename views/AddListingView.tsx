
import React, { useState } from 'react';
import { api } from '../apiService';
import { UserRole, ListingStatus } from '../types';

interface AddListingViewProps {
  onNavigate: (view: string) => void;
}

const AddListingView: React.FC<AddListingViewProps> = ({ onNavigate }) => {
  const user = api.getCurrentUser();
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    city: 'Gurgaon',
    state: 'Haryana',
    pincode: '',
    areaSqft: 2000,
    capacity: 5,
    surfaceType: 'paved' as any,
    hourlyRate: 20,
    availableFrom: '08:00',
    availableTo: '20:00',
    availableDays: ['mon', 'tue', 'wed', 'thu', 'fri'],
    features: [] as string[],
    photos: [] as string[],
  });

  if (!user || user.role !== UserRole.LANDOWNER) {
    return <div className="p-10 text-center text-red-500 font-bold font-['Inter']">Unauthorized Access</div>;
  }

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const toggleFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature) ? prev.features.filter(f => f !== feature) : [...prev.features, feature]
    }));
  };

  const handleMockPhotoUpload = () => {
    // Simulating photo addition
    const mockPhotos = [
      'https://picsum.photos/seed/park1/800/600',
      'https://picsum.photos/seed/park2/800/600',
      'https://picsum.photos/seed/park3/800/600'
    ];
    setFormData(prev => ({ ...prev, photos: [...prev.photos, ...mockPhotos].slice(0, 5) }));
  };

  const removePhoto = (idx: number) => {
    setFormData(prev => ({ ...prev, photos: prev.photos.filter((_, i) => i !== idx) }));
  };

  const handleSubmit = () => {
    if (formData.photos.length < 3) {
      alert("Please upload at least 3 photos.");
      return;
    }
    api.createListing({
      ...formData,
      landownerId: user.id,
      lat: 28.4595, // Default mock lat
      lng: 77.0266, // Default mock lng
      status: ListingStatus.PENDING,
      avgRating: 0,
      totalBookings: 0,
      isActive: true,
      ownershipProofUrl: '#',
    });
    setShowSuccess(true);
  };

  const progress = (step / 4) * 100;

  if (showSuccess) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 font-['Inter']">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 text-center border border-green-50 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Listing Submitted!</h2>
          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            Your parking spot is now under review. Our team will verify the details and notify you within 24-48 hours.
          </p>
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => onNavigate('landowner-dash')}
              className="w-full py-5 bg-[#1E3A8A] text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-900/20 active:scale-95 transition-all"
            >
              View My Listings
            </button>
            <button 
              onClick={() => { setStep(1); setShowSuccess(false); setFormData({...formData, address: '', photos: []}); }}
              className="w-full py-5 border-2 border-gray-100 text-gray-500 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gray-50 transition-all"
            >
              Add Another Spot
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-4 font-['Inter']">
      <div className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Add Parking Spot</h1>
            <p className="text-gray-500 font-medium">Step {step} of 4: {
              step === 1 ? 'Location Details' : 
              step === 2 ? 'Land Properties' : 
              step === 3 ? 'Pricing & Timing' : 
              'Photos & Verification'
            }</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-black text-[#1E3A8A] uppercase tracking-widest">{Math.round(progress)}% Complete</span>
          </div>
        </div>
        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] h-full transition-all duration-700 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-50 p-10 md:p-14 relative overflow-hidden">
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Where is your property?</h3>
              <p className="text-gray-400 font-medium">Provide exact location details for drivers to find you easily.</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Street Address</label>
                <textarea 
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-50 transition-all font-bold text-gray-700 h-32 resize-none"
                  placeholder="e.g. Plot No 14, Opposite Market Gate, DLF Phase 3"
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">City</label>
                  <select 
                    className="w-full h-14 px-6 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none"
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                  >
                    <option>Gurgaon</option>
                    <option>Bangalore</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Pune</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Pincode</label>
                  <input 
                    type="text" 
                    className="w-full h-14 px-6 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none"
                    placeholder="122001"
                    value={formData.pincode}
                    onChange={e => setFormData({...formData, pincode: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* Mock Map Placeholder */}
            <div className="h-64 bg-blue-50 rounded-[2rem] border-2 border-dashed border-blue-200 flex flex-col items-center justify-center text-blue-300 relative overflow-hidden group">
               <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Google_Maps_grid.png')] grayscale"></div>
               <span className="text-4xl mb-2 z-10">📍</span>
               <p className="font-black text-xs uppercase tracking-widest z-10">Mock Map: Drag to pin location</p>
               <div className="mt-4 px-4 py-2 bg-white rounded-lg shadow-sm text-[10px] font-bold text-blue-600 z-10">Lat: 28.4595, Lng: 77.0266</div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Land Details</h3>
              <p className="text-gray-400 font-medium">Define the capacity and quality of your parking space.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Total Area (Sq Ft)</label>
                <input 
                  type="number" 
                  className="w-full h-14 px-6 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none"
                  value={formData.areaSqft}
                  onChange={e => setFormData({...formData, areaSqft: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Max Vehicle Capacity</label>
                <input 
                  type="number" 
                  className="w-full h-14 px-6 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none"
                  value={formData.capacity}
                  onChange={e => setFormData({...formData, capacity: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Surface Type</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['paved', 'unpaved', 'gravel', 'mud'].map(type => (
                  <button
                    key={type}
                    onClick={() => setFormData({...formData, surfaceType: type as any})}
                    className={`py-4 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${formData.surfaceType === type ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-xl shadow-blue-900/20' : 'border-gray-50 bg-gray-50 text-gray-400'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Additional Features</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'cctv', label: '🎥 CCTV Surveillance' },
                  { id: 'security', label: '💂 Security Guard' },
                  { id: 'covered', label: '☂️ Covered Parking' },
                  { id: 'ev', label: '🔌 EV Charging' }
                ].map(feature => (
                  <button
                    key={feature.id}
                    onClick={() => toggleFeature(feature.id)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all font-bold text-sm ${formData.features.includes(feature.id) ? 'border-blue-600 bg-blue-50 text-[#1E3A8A]' : 'border-gray-50 text-gray-400'}`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${formData.features.includes(feature.id) ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-200'}`}>
                      {formData.features.includes(feature.id) && <span className="text-[10px]">✓</span>}
                    </div>
                    {feature.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Pricing & Availability</h3>
              <p className="text-gray-400 font-medium">Set your rates and operation hours.</p>
            </div>

            <div className="bg-blue-50 p-8 rounded-[2rem] border border-blue-100">
              <label className="block text-xs font-bold text-[#1E3A8A] uppercase tracking-widest mb-3">Hourly Rate (₹)</label>
              <div className="flex items-center gap-4">
                 <div className="text-5xl font-black text-[#1E3A8A]">₹</div>
                 <input 
                  type="number" 
                  className="flex-grow bg-transparent border-none outline-none text-5xl font-black text-[#1E3A8A] placeholder:text-blue-200"
                  value={formData.hourlyRate}
                  onChange={e => setFormData({...formData, hourlyRate: parseInt(e.target.value)})}
                  min="10"
                  max="500"
                />
              </div>
              <div className="mt-4 flex gap-2">
                <span className="bg-white/50 px-3 py-1 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest">Min ₹10</span>
                <span className="bg-white/50 px-3 py-1 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest">Suggested ₹25</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Available Days</label>
              <div className="flex flex-wrap gap-3">
                {['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(day => (
                  <button
                    key={day}
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        availableDays: prev.availableDays.includes(day) ? prev.availableDays.filter(d => d !== day) : [...prev.availableDays, day]
                      }));
                    }}
                    className={`w-12 h-12 rounded-2xl font-black text-[10px] uppercase transition-all ${formData.availableDays.includes(day) ? 'bg-[#1E3A8A] text-white shadow-lg' : 'bg-gray-50 text-gray-300 hover:text-gray-500'}`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Operating Hours (From)</label>
                <input 
                  type="time" 
                  className="w-full h-14 px-6 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none"
                  value={formData.availableFrom}
                  onChange={e => setFormData({...formData, availableFrom: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Operating Hours (To)</label>
                <input 
                  type="time" 
                  className="w-full h-14 px-6 bg-gray-50 border border-gray-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none"
                  value={formData.availableTo}
                  onChange={e => setFormData({...formData, availableTo: e.target.value})}
                />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Photos & Documents</h3>
              <p className="text-gray-400 font-medium">Verify your ownership and showcase the spot.</p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Property Photos (Min 3)</label>
                <span className="text-xs font-black text-[#1E3A8A]">{formData.photos.length} / 5</span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {formData.photos.map((url, idx) => (
                  <div key={idx} className="relative aspect-square group rounded-2xl overflow-hidden shadow-lg">
                    <img src={url} alt={`park-${idx}`} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <button 
                      onClick={() => removePhoto(idx)}
                      className="absolute top-2 right-2 bg-black/60 text-white w-6 h-6 rounded-full text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >✕</button>
                  </div>
                ))}
                {formData.photos.length < 5 && (
                  <button 
                    onClick={handleMockPhotoUpload}
                    className="aspect-square bg-gray-50 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-300 hover:text-gray-500 hover:border-blue-200 transition-all"
                  >
                    <span className="text-2xl">+</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Add Photo</span>
                  </button>
                )}
              </div>
            </div>

            <div className="p-10 bg-orange-50/50 rounded-[2.5rem] border-2 border-dashed border-orange-100 text-center">
              <div className="text-4xl mb-4">📄</div>
              <h4 className="font-black text-orange-800 text-lg mb-2">Upload Ownership Proof</h4>
              <p className="text-orange-600/60 text-xs font-medium max-w-sm mx-auto mb-6">
                Upload a PDF copy of property tax receipt, registry or utility bill (Electricity/Water) to verify ownership.
              </p>
              <button className="px-8 py-3 bg-orange-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-orange-900/10 hover:bg-orange-700 transition-all">Select PDF File</button>
            </div>

            <div className="flex items-start gap-3 bg-gray-50 p-6 rounded-2xl border border-gray-100">
               <span className="text-xl">⚠️</span>
               <p className="text-[10px] text-gray-500 font-bold uppercase leading-loose tracking-widest">
                 Important: All listings undergo rigorous manual verification. Fraudulent submissions will lead to permanent account ban and legal action.
               </p>
            </div>
          </div>
        )}

        <div className="mt-16 pt-10 border-t border-gray-100 flex justify-between gap-6">
          <button 
            onClick={step === 1 ? () => onNavigate('landowner-dash') : handleBack}
            className="flex-1 py-5 bg-gray-100 text-gray-700 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          {step < 4 ? (
            <button 
              onClick={handleNext}
              className="flex-1 py-5 bg-[#1E3A8A] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#152a61] transition-all shadow-xl shadow-blue-900/20 active:scale-95"
            >
              Next Step
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              className="flex-1 py-5 bg-green-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-700 transition-all shadow-xl shadow-green-900/20 active:scale-95"
            >
              Submit Listing
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddListingView;
