import React, { useState } from 'react';
import { Building2, Calendar, Download, Printer, XCircle, CheckCircle2, Clock, MapPin, User, ChevronRight } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { Booking } from '../types';

interface MyBookingsTabProps {
  lang: Language;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onExploreRooms: () => void;
}

export const MyBookingsTab: React.FC<MyBookingsTabProps> = ({
  lang,
  bookings,
  onCancelBooking,
  onExploreRooms
}) => {
  const [filter, setFilter] = useState<'all' | 'Confirmed' | 'Cancelled'>('all');
  const t = translations[lang];

  const filteredBookings = bookings.filter(b => {
    if (filter === 'all') return true;
    return b.bookingStatus === filter;
  });

  const handlePrint = (booking: Booking) => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-amber-300 mb-2">
            {t.myBookings}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300">
            {lang === 'hi'
              ? 'अपनी सभी आगामी और पूर्ण हुई निवास बुकिंग देखें, रसीद डाउनलोड करें।'
              : 'Manage your active Yatri Niwas reservations, download confirmation receipts, or cancel bookings.'}
          </p>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 bg-stone-800 p-1.5 rounded-2xl border border-stone-700">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              filter === 'all' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-300 hover:text-white'
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            onClick={() => setFilter('Confirmed')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              filter === 'Confirmed' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-300 hover:text-white'
            }`}
          >
            Confirmed
          </button>
          <button
            onClick={() => setFilter('Cancelled')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              filter === 'Cancelled' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-300 hover:text-white'
            }`}
          >
            Cancelled
          </button>
        </div>
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm space-y-4">
          <Building2 className="w-12 h-12 text-stone-300 mx-auto" />
          <h3 className="font-['Cinzel'] font-bold text-lg text-stone-800">
            {lang === 'hi' ? 'कोई बुकिंग नहीं मिली' : 'No bookings found'}
          </h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            {lang === 'hi' ? 'आपने अभी तक कोई कमरा या डॉरमेट्री बुक नहीं किया है।' : 'You have not made any stay reservations yet. Browse accommodations and book your stay.'}
          </p>
          <button
            onClick={onExploreRooms}
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md transition-colors inline-flex items-center gap-1.5"
          >
            <span>{lang === 'hi' ? 'कमरे खोजें' : 'Browse Rooms & Beds'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBookings.map((booking) => (
            <div 
              key={booking.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 hover:shadow-xl transition-shadow"
            >
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full text-xs border border-amber-200">
                    {booking.bookingRef}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    booking.bookingStatus === 'Confirmed' 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}>
                    {booking.bookingStatus}
                  </span>
                  <span className="text-xs text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
                    Booked on {booking.createdAt}
                  </span>
                </div>

                <div>
                  <h3 className="font-['Cinzel'] font-bold text-stone-900 text-lg sm:text-xl">
                    {booking.accommodationName}
                  </h3>
                  <p className="text-xs text-amber-800 font-semibold mt-0.5">{booking.buildingName}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-xs text-stone-600">
                  <div>
                    <span className="text-stone-400 block">Check-in</span>
                    <span className="font-bold text-stone-800">{booking.checkInDate}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Check-out</span>
                    <span className="font-bold text-stone-800">{booking.checkOutDate}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Pilgrims</span>
                    <span className="font-bold text-stone-800">{booking.guestsCount} Devotees</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Total Amount</span>
                    <span className="font-bold text-amber-700 text-sm">₹{booking.totalAmount}</span>
                  </div>
                </div>

                {/* Devotees list summary */}
                <div className="pt-2 text-[11px] text-stone-500 flex flex-wrap gap-2">
                  <span className="font-semibold text-stone-700">Devotees:</span>
                  {booking.devotees.map((d, i) => (
                    <span key={i} className="bg-stone-100 px-2.5 py-0.5 rounded-md">
                      {d.fullName} ({d.gender}, {d.age}y)
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-row lg:flex-col gap-2.5 w-full lg:w-48 justify-end">
                <button
                  onClick={() => handlePrint(booking)}
                  className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-700" />
                  <span>Print Receipt</span>
                </button>
                {booking.bookingStatus === 'Confirmed' && (
                  <button
                    onClick={() => onCancelBooking(booking.id)}
                    className="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-700 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-rose-200"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Cancel Booking</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
