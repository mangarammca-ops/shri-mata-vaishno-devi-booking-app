import React, { useState, useMemo } from 'react';
import { Search, Filter, Star, MapPin, Building2, Users, Bed, Check, ChevronRight } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { Accommodation, AccommodationCategory } from '../types';

interface RoomsTabProps {
  lang: Language;
  accommodations: Accommodation[];
  onSelectAccommodation: (acc: Accommodation) => void;
  initialCategory?: string;
}

export const RoomsTab: React.FC<RoomsTabProps> = ({
  lang,
  accommodations,
  onSelectAccommodation,
  initialCategory = 'all'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [acOnly, setAcOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'rating'>('default');

  const t = translations[lang];

  const filteredAccommodations = useMemo(() => {
    let result = [...accommodations];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(acc => acc.category === selectedCategory);
    }

    // AC filter
    if (acOnly) {
      result = result.filter(acc => acc.ac);
    }

    // Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        acc =>
          acc.name.toLowerCase().includes(q) ||
          acc.buildingName.toLowerCase().includes(q) ||
          acc.location.toLowerCase().includes(q) ||
          acc.roomType.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [accommodations, selectedCategory, acOnly, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header & Search Bar */}
      <div className="bg-stone-900 text-amber-50 rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-amber-300 mb-2">
            {lang === 'hi' ? 'निवास और डॉरमेट्री खोजें' : 'Accommodations & Dormitories'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300">
            {lang === 'hi'
              ? 'कटरा और पवित्र भवन परिसर में कमरे, डॉरमेट्री और बेड ऑनलाइन आरक्षित करें।'
              : 'Book comfortable rooms, dormitories, and beds across Katra and Bhawan complex.'}
          </p>
        </div>

        <div className="w-full md:w-auto relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
          <input 
            type="text" 
            placeholder={lang === 'hi' ? 'भवन, कमरे या स्थान खोजें...' : 'Search Niharika, Trikuta, Katra, AC rooms...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 placeholder-stone-400 focus:outline-none focus:border-amber-500 shadow-inner"
          />
        </div>
      </div>

      {/* Filter Tabs & Controls */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {t.all}
          </button>
          <button
            onClick={() => setSelectedCategory('private_room')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'private_room'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {t.privateRooms}
          </button>
          <button
            onClick={() => setSelectedCategory('dormitory')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'dormitory'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {t.dormitories}
          </button>
          <button
            onClick={() => setSelectedCategory('dorm_bed')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'dorm_bed'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {t.dormBeds}
          </button>
        </div>

        {/* AC Filter & Sorting */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
          <label className="flex items-center gap-2 cursor-pointer bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700">
            <input 
              type="checkbox" 
              checked={acOnly}
              onChange={(e) => setAcOnly(e.target.checked)}
              className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4"
            />
            <span>AC Only</span>
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 focus:outline-none focus:border-amber-500"
          >
            <option value="default">Sort by: Recommended</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

      </div>

      {/* Accommodations Grid */}
      {filteredAccommodations.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm space-y-3">
          <Building2 className="w-12 h-12 text-stone-300 mx-auto" />
          <h3 className="font-['Cinzel'] font-bold text-lg text-stone-800">No accommodations found</h3>
          <p className="text-xs text-stone-500">Try adjusting your search filters or category selection.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); setAcOnly(false); }}
            className="mt-2 bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAccommodations.map((acc) => (
            <div
              key={acc.id}
              onClick={() => onSelectAccommodation(acc)}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-stone-200 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img 
                    src={acc.imageUrl} 
                    alt={acc.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/40">
                    {acc.buildingName}
                  </div>
                  <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{acc.rating}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {acc.availableCount > 10 ? 'Available' : `Only ${acc.availableCount} left`}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-1 text-[11px] text-stone-500">
                    <MapPin className="w-3 h-3 text-amber-600" />
                    <span className="truncate">{acc.location}</span>
                  </div>

                  <h3 className="font-['Cinzel'] font-bold text-stone-900 text-base group-hover:text-amber-700 transition-colors">
                    {acc.name}
                  </h3>

                  <p className="text-xs text-stone-600 line-clamp-2">
                    {acc.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {acc.facilities.slice(0, 3).map((fac, idx) => (
                      <span key={idx} className="text-[10px] bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md font-medium border border-amber-200/60">
                        {fac}
                      </span>
                    ))}
                    {acc.facilities.length > 3 && (
                      <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md font-medium">
                        +{acc.facilities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-stone-100 mt-4">
                <div>
                  <span className="text-xs text-stone-500">{t.perNight}</span>
                  <div className="font-bold text-stone-900 text-lg">₹{acc.pricePerNight}</div>
                </div>
                <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-colors flex items-center gap-1">
                  <span>{t.bookNow}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
