import React from 'react';
import { CheckCircle2, Download, Printer, Home, Calendar, Building2, User, X } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { Booking } from '../types';

interface BookingSuccessModalProps {
  lang: Language;
  booking: Booking;
  onClose: () => void;
  onViewMyBookings: () => void;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  lang,
  booking,
  onClose,
  onViewMyBookings
}) => {
  const t = translations[lang];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-stone-900 border border-emerald-500/40 text-stone-100 rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 space-y-6">
        
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 shadow-lg animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="text-center space-y-2">
          <span className="bg-emerald-600/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
            Booking Confirmed Successfully
          </span>
          <h2 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-amber-200">
            {lang === 'hi' ? 'जय माता दी - बुकिंग सफल!' : 'Jai Mata Di - Booking Confirmed!'}
          </h2>
          <p className="text-xs text-stone-400">
            Your stay reservation at Shri Mata Vaishno Devi Shrine Board facility is confirmed.
          </p>
        </div>

        {/* Booking Receipt Card */}
        <div className="bg-stone-950 p-6 rounded-2xl border border-stone-800 space-y-4 shadow-inner">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <div>
              <span className="text-[10px] text-stone-400 block">Booking Reference ID</span>
              <span className="font-mono font-bold text-amber-300 text-base">{booking.bookingRef}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-400 block">Status</span>
              <span className="font-bold text-emerald-400 text-xs bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                {booking.bookingStatus}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-400">Accommodation:</span>
              <span className="font-bold text-white text-right">{booking.accommodationName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Building Complex:</span>
              <span className="font-bold text-amber-200">{booking.buildingName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Check-in / Out:</span>
              <span className="font-semibold text-stone-200">{booking.checkInDate} to {booking.checkOutDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Pilgrims Count:</span>
              <span className="font-semibold text-stone-200">{booking.guestsCount} Devotee(s)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Total Paid ({booking.paymentMethod}):</span>
              <span className="font-bold text-amber-300">₹{booking.totalAmount}</span>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-3">
            <span className="text-[11px] font-semibold text-amber-300 block mb-1">Devotees List:</span>
            <div className="space-y-1">
              {booking.devotees.map((d, i) => (
                <div key={i} className="text-[11px] text-stone-300 flex justify-between">
                  <span>{i + 1}. {d.fullName} ({d.gender}, {d.age}y)</span>
                  <span className="text-stone-400">{d.idType}: {d.idNumber}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-200 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-stone-700"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>Print Receipt</span>
          </button>
          <button
            onClick={onViewMyBookings}
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
          >
            <Building2 className="w-4 h-4" />
            <span>View My Bookings</span>
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-200 p-2"
        >
          <X className="w-5 h-5" />
        </button>

      </div>
    </div>
  );
};
