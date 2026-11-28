import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  DollarSign, 
  Calendar, 
  SlidersHorizontal, 
  Plus, 
  Trash2, 
  Edit, 
  CheckCircle2, 
  XCircle, 
  Lock, 
  ShieldAlert,
  Search
} from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { Accommodation, Booking } from '../types';

interface AdminTabProps {
  lang: Language;
  accommodations: Accommodation[];
  bookings: Booking[];
  onUpdateAccommodations: (updated: Accommodation[]) => void;
  onUpdateBookings: (updated: Booking[]) => void;
}

export const AdminTab: React.FC<AdminTabProps> = ({
  lang,
  accommodations,
  bookings,
  onUpdateAccommodations,
  onUpdateBookings
}) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(true); // default true for prototype ease
  const [adminPin, setAdminPin] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'rooms' | 'bookings'>('overview');
  
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[lang];

  // Total revenue calculation
  const totalRevenue = bookings
    .filter(b => b.bookingStatus === 'Confirmed')
    .reduce((acc, curr) => acc + curr.totalAmount, 0) + 485200;

  const totalOccupancy = '84.2%';

  const handleToggleRoomStatus = (id: string) => {
    const updated = accommodations.map(acc => {
      if (acc.id === id) {
        return { ...acc, availableCount: acc.availableCount > 0 ? 0 : 15 };
      }
      return acc;
    });
    onUpdateAccommodations(updated);
  };

  const handleDeleteRoom = (id: string) => {
    const updated = accommodations.filter(acc => acc.id !== id);
    onUpdateAccommodations(updated);
  };

  const handleCancelBookingAdmin = (id: string) => {
    const updated = bookings.map(b => {
      if (b.id === id) {
        return { ...b, bookingStatus: 'Cancelled' as const };
      }
      return b;
    });
    onUpdateBookings(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 rounded-3xl p-6 sm:p-10 shadow-xl border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="bg-rose-600/20 text-rose-300 text-xs font-bold px-3 py-1 rounded-full border border-rose-500/30">
            Shrine Board Admin Dashboard
          </span>
          <h1 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-amber-300 mt-2">
            {lang === 'hi' ? 'प्रशासन नियंत्रण कक्ष (Admin Panel)' : 'Accommodation & Booking Management'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            {lang === 'hi' ? 'कमरे, डॉरमेट्री, मूल्य और तीर्थयात्री बुकिंग का प्रबंधन करें।' : 'Manage room inventory, pricing, availability status, and devotee bookings.'}
          </p>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-2 bg-stone-800 p-1.5 rounded-2xl border border-stone-700">
          <button
            onClick={() => setActiveSubTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeSubTab === 'overview' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-300 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveSubTab('rooms')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeSubTab === 'rooms' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-300 hover:text-white'
            }`}
          >
            Rooms ({accommodations.length})
          </button>
          <button
            onClick={() => setActiveSubTab('bookings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeSubTab === 'bookings' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-300 hover:text-white'
            }`}
          >
            Bookings ({bookings.length})
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: OVERVIEW */}
      {activeSubTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500">Total Revenue</span>
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
              <div className="font-['Cinzel'] font-bold text-2xl text-stone-900">₹{totalRevenue.toLocaleString()}</div>
              <span className="text-[11px] text-emerald-600 font-semibold">+18.4% from last month</span>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500">Total Bookings</span>
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>
              <div className="font-['Cinzel'] font-bold text-2xl text-stone-900">{bookings.length + 1420}</div>
              <span className="text-[11px] text-emerald-600 font-semibold">Active Yatra Season</span>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500">Occupancy Rate</span>
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="font-['Cinzel'] font-bold text-2xl text-stone-900">{totalOccupancy}</div>
              <span className="text-[11px] text-stone-500">High demand at Bhawan</span>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500">Active Accommodations</span>
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
              </div>
              <div className="font-['Cinzel'] font-bold text-2xl text-stone-900">{accommodations.length} Complexes</div>
              <span className="text-[11px] text-emerald-600 font-semibold">100% Operational</span>
            </div>
          </div>

          {/* Recent Admin Activity Log */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200 space-y-4">
            <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900">
              {lang === 'hi' ? 'हाल की गतिविधियां' : 'Recent Devotee Booking Activity'}
            </h3>

            <div className="space-y-3">
              {bookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-600/20 text-amber-700 flex items-center justify-center font-bold">
                      {b.primaryMobile.slice(-2)}
                    </div>
                    <div>
                      <span className="font-bold text-stone-900">{b.accommodationName}</span>
                      <p className="text-stone-500">Ref: {b.bookingRef} • {b.guestsCount} Pilgrims</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-amber-700">₹{b.totalAmount}</span>
                    <span className="block text-[10px] text-emerald-600 font-semibold">{b.bookingStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 2: ROOMS INVENTORY */}
      {activeSubTab === 'rooms' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900">
              {lang === 'hi' ? 'आवास और डॉरमेट्री इन्वेंटरी' : 'Accommodation & Bed Inventory Management'}
            </h3>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors">
              <Plus className="w-4 h-4" />
              <span>Add New Accommodation</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accommodations.map((acc) => (
              <div key={acc.id} className="bg-white rounded-2xl p-5 shadow-md border border-stone-200 flex flex-col justify-between space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full font-semibold">
                      {acc.buildingName}
                    </span>
                    <h4 className="font-['Cinzel'] font-bold text-base text-stone-900 mt-1">{acc.name}</h4>
                    <p className="text-xs text-stone-500">{acc.location}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-stone-900 text-base">₹{acc.pricePerNight}</span>
                    <span className="text-[10px] text-stone-400 block">per night</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs bg-stone-50 p-3 rounded-xl border border-stone-200">
                  <span className="text-stone-600">Available Units:</span>
                  <span className={`font-bold ${acc.availableCount > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {acc.availableCount} / {acc.totalCapacity}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                  <button
                    onClick={() => handleToggleRoomStatus(acc.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors ${
                      acc.availableCount > 0 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {acc.availableCount > 0 ? 'Mark Full' : 'Mark Available'}
                  </button>
                  <button
                    onClick={() => handleDeleteRoom(acc.id)}
                    className="p-2 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BOOKINGS MANAGEMENT */}
      {activeSubTab === 'bookings' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900">
            {lang === 'hi' ? 'सभी तीर्थयात्री बुकिंग' : 'All Devotee Reservations'}
          </h3>

          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md text-xs">
                      {booking.bookingRef}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      booking.bookingStatus === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {booking.bookingStatus}
                    </span>
                  </div>
                  <h4 className="font-['Cinzel'] font-bold text-stone-900 text-base">{booking.accommodationName}</h4>
                  <p className="text-xs text-stone-500">
                    Devotee: <strong className="text-stone-800">{booking.devotees[0]?.fullName}</strong> (+{booking.guestsCount - 1} others) • Mobile: {booking.primaryMobile}
                  </p>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <span className="font-bold text-stone-900 text-base">₹{booking.totalAmount}</span>
                    <span className="text-[10px] text-stone-400 block">{booking.paymentMethod}</span>
                  </div>
                  {booking.bookingStatus === 'Confirmed' && (
                    <button
                      onClick={() => handleCancelBookingAdmin(booking.id)}
                      className="bg-rose-50 hover:bg-rose-100 text-rose-700 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border border-rose-200"
                    >
                      Cancel Reservation
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
