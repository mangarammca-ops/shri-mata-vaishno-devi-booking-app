import React, { useState } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  CheckCircle2, 
  Wifi, 
  Lock, 
  Flame, 
  Bath, 
  Zap, 
  Droplet, 
  Clock, 
  Users, 
  ShieldCheck, 
  Building2,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { Accommodation } from '../types';

interface RoomDetailModalProps {
  lang: Language;
  accommodation: Accommodation;
  onClose: () => void;
  onStartBooking: (acc: Accommodation) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  lang,
  accommodation,
  onClose,
  onStartBooking
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const t = translations[lang];

  const images = [accommodation.imageUrl, ...accommodation.gallery];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-stone-900 border border-amber-500/30 text-stone-100 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-stone-900/80 hover:bg-stone-800 text-stone-200 p-2 rounded-full border border-stone-700 shadow-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Photo Gallery Header */}
        <div className="relative h-72 sm:h-96 overflow-hidden bg-stone-950">
          <img 
            src={images[currentImageIndex]} 
            alt={accommodation.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <span className="bg-amber-600/90 text-amber-50 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {accommodation.buildingName}
              </span>
              <h2 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-amber-200 mt-2">
                {accommodation.name}
              </h2>
            </div>
            <div className="bg-stone-900/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-amber-500/40 text-amber-300 font-bold text-xs">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{accommodation.rating} ({accommodation.reviewsCount} reviews)</span>
            </div>
          </div>

          {/* Thumbnail Gallery Switcher */}
          <div className="absolute top-4 left-4 flex gap-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  currentImageIndex === idx ? 'border-amber-400 scale-105 shadow-lg' : 'border-stone-700 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left 2 Cols: Description & Facilities */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-amber-400 mb-2 font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>{accommodation.location}</span>
                </div>
                <p className="text-stone-300 text-sm leading-relaxed">
                  {accommodation.description}
                </p>
              </div>

              {/* Timings & Capacity info */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-stone-800/60 p-4 rounded-2xl border border-stone-800">
                <div>
                  <span className="text-[11px] text-stone-400 block mb-1">Check-in / Out</span>
                  <div className="font-bold text-xs text-amber-200 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{accommodation.checkInTime} - {accommodation.checkOutTime}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-stone-400 block mb-1">Max Guests</span>
                  <div className="font-bold text-xs text-amber-200 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>Up to {accommodation.maxGuests} Guests</span>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-stone-400 block mb-1">Availability</span>
                  <div className="font-bold text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{accommodation.availableCount} units left</span>
                  </div>
                </div>
              </div>

              {/* Amenities Grid */}
              <div>
                <h3 className="font-['Cinzel'] font-bold text-base text-amber-300 mb-3">
                  {lang === 'hi' ? 'सुविधाएं (Amenities)' : 'Room Amenities & Facilities'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs ${accommodation.amenities.wifi ? 'bg-stone-800/80 border-amber-500/30 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500 line-through'}`}>
                    <Wifi className="w-4 h-4 text-amber-400" />
                    <span>Free Wi-Fi</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs ${accommodation.amenities.locker ? 'bg-stone-800/80 border-amber-500/30 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500 line-through'}`}>
                    <Lock className="w-4 h-4 text-amber-400" />
                    <span>Secure Locker</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs ${accommodation.amenities.hotWater ? 'bg-stone-800/80 border-amber-500/30 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500 line-through'}`}>
                    <Flame className="w-4 h-4 text-amber-400" />
                    <span>24/7 Hot Water</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs ${accommodation.amenities.attachedBathroom ? 'bg-stone-800/80 border-amber-500/30 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500 line-through'}`}>
                    <Bath className="w-4 h-4 text-amber-400" />
                    <span>Attached Bath</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs ${accommodation.amenities.chargingPoint ? 'bg-stone-800/80 border-amber-500/30 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500 line-through'}`}>
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Charging Ports</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs ${accommodation.amenities.drinkingWater ? 'bg-stone-800/80 border-amber-500/30 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500 line-through'}`}>
                    <Droplet className="w-4 h-4 text-amber-400" />
                    <span>RO Water</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Price & Booking CTA Card */}
            <div className="bg-stone-950 p-6 rounded-2xl border border-amber-500/40 flex flex-col justify-between space-y-6 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-400">{t.perNight}</span>
                  <span className="text-xs bg-amber-600/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/30 font-semibold">
                    {accommodation.ac ? 'AC Room' : 'Non-AC'}
                  </span>
                </div>
                
                <div className="flex items-baseline gap-2">
                  <span className="font-['Cinzel'] text-3xl font-bold text-amber-300">₹{accommodation.pricePerNight}</span>
                  <span className="text-xs text-stone-400">+ Taxes & Fees</span>
                </div>

                <div className="border-t border-stone-800 pt-4 space-y-2 text-xs text-stone-300">
                  <div className="flex justify-between">
                    <span>Base Fare:</span>
                    <span className="font-semibold text-white">₹{accommodation.pricePerNight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pilgrim Welfare Fund:</span>
                    <span className="font-semibold text-emerald-400">Included (₹0)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (12%):</span>
                    <span className="font-semibold text-white">₹{Math.round(accommodation.pricePerNight * 0.12)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => onStartBooking(accommodation)}
                  className="w-full bg-gradient-to-r from-amber-600 via-orange-600 to-rose-700 hover:from-amber-500 hover:to-rose-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm tracking-wide transition-all border border-amber-300/40"
                >
                  <span>{t.bookNow}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center text-stone-400">
                  {lang === 'hi' ? 'बुकिंग के बाद तुरंत कन्फर्मेशन रसीद मिलेगी।' : 'Instant booking confirmation receipt with QR code.'}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
