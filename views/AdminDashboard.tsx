
import React, { useState, useEffect } from 'react';
import { api } from '../apiService';
import { LandListing, ListingStatus } from '../types';

const AdminDashboard: React.FC = () => {
  const [pendingListings, setPendingListings] = useState<LandListing[]>([]);

  useEffect(() => {
    const all = api.getListings();
    setPendingListings(all.filter(l => l.status === ListingStatus.PENDING));
  }, []);

  const handleAction = (id: string, status: ListingStatus) => {
    api.updateListingStatus(id, status);
    setPendingListings(prev => prev.filter(l => l.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-900">Admin Panel</h2>
        <p className="text-gray-500">Review and verify new land listing requests</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-blue-900 p-6 rounded-2xl text-white">
          <div className="text-xs font-bold uppercase opacity-60 mb-1">Total Listings</div>
          <div className="text-3xl font-black">{api.getListings().length}</div>
        </div>
        <div className="bg-orange-500 p-6 rounded-2xl text-white">
          <div className="text-xs font-bold uppercase opacity-60 mb-1">Pending</div>
          <div className="text-3xl font-black">{pendingListings.length}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-gray-400 mb-1">Total Bookings</div>
          <div className="text-3xl font-black text-gray-800">{api.getBookings().length}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-xs font-bold uppercase text-gray-400 mb-1">Users</div>
          <div className="text-3xl font-black text-gray-800">{api.getUsers().length}</div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-6">Pending Verifications ({pendingListings.length})</h3>
      
      <div className="space-y-4">
        {pendingListings.map(l => (
          <div key={l.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
            <img src={l.photos[0]} alt="spot" className="w-full md:w-48 h-32 rounded-xl object-cover" />
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-gray-900">{l.address}</h4>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">#{l.id}</span>
              </div>
              <p className="text-gray-500 text-sm mb-4">{l.city}, {l.state} • ₹{l.hourlyRate}/hr • {l.capacity} Slots</p>
              
              <div className="flex gap-3">
                <button className="text-blue-600 text-xs font-bold hover:underline">View Ownership Doc</button>
                <button className="text-blue-600 text-xs font-bold hover:underline">View All Photos</button>
              </div>
            </div>
            <div className="flex flex-row md:flex-col gap-2 justify-center">
              <button 
                onClick={() => handleAction(l.id, ListingStatus.APPROVED)}
                className="flex-grow md:flex-none px-6 py-2 bg-green-600 text-white rounded-lg font-bold text-sm hover:bg-green-700 transition-colors"
              >
                Approve
              </button>
              <button 
                onClick={() => handleAction(l.id, ListingStatus.REJECTED)}
                className="flex-grow md:flex-none px-6 py-2 bg-red-50 text-red-600 rounded-lg font-bold text-sm hover:bg-red-100 transition-colors"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
        {pendingListings.length === 0 && (
          <div className="bg-gray-50 p-12 text-center rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-bold">No pending approvals at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
