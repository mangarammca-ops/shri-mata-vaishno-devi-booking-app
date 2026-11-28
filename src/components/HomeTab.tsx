import React, { useState } from 'react';
import { 
  Search, 
  Calendar, 
  Users, 
  Building2, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  Star, 
  ChevronRight, 
  Bed, 
  HeartHandshake,
  Compass,
  CheckCircle2
} from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { Accommodation, AccommodationCategory } from '../types';

interface HomeTabProps {
  lang: Language;
  accommodations: Accommodation[];
  onSelectAccommodation: (acc: Accommodation) => void;
  onNavigate: (tab: string) => void;
  onSearchSubmit: (category: string, checkIn: string, checkOut: string, guests: number) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  lang,
  accommodations,
  onSelectAccommodation,
  onNavigate,
  onSearchSubmit
}) => {
  const [checkIn, setCheckIn] = useState('2026-06-10');
  const [checkOut, setCheckOut] = useState('2026-06-12');
  const [guests, setGuests] = useState(2);
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const t = translations[lang];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(selectedCat, checkIn, checkOut, guests);
    onNavigate('rooms');
  };

  const featuredAccommodations = accommodations.slice(0, 4);

  return (
    <div className="space-y-12 pb-16">
      
      {/* Hero Banner Section */}
      <section className="relative rounded-3xl overflow-hidden shadow-2xl bg-stone-900 border border-amber-600/30 mx-4 sm:mx-6 lg:mx-8 mt-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1605648916361-9bc12ad6a563?auto=format&fit=crop&q=80&w=1600" 
            alt="Mata Vaishno Devi Bhawan" 
            className="w-full h-full object-cover opacity-35 scale-105 transform hover:scale-100 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/70 to-transparent"></div>
        </div>

        <div className="relative z-10 px-6 sm:px-12 py-16 sm:py-24 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-amber-600/30 border border-amber-500/50 px-3.5 py-1.5 rounded-full text-amber-300 text-xs font-semibold mb-6 shadow-md backdrop-blur-md">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>{lang === 'hi' ? 'श्री माता वैष्णो देवी श्राइन बोर्ड' : 'Shri Mata Vaishno Devi Shrine Board'}</span>
          </div>
          
          <h1 className="font-['Cinzel'] text-3xl sm:text-5xl lg:text-6xl font-bold text-amber-200 tracking-tight leading-tight mb-4 drop-shadow-lg">
            {t.tagline}
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mb-10 leading-relaxed font-medium">
            {t.subTagline}
          </p>

          {/* Quick Search Widget */}
          <form onSubmit={handleSearch} className="bg-stone-900/90 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-amber-500/40 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                {t.checkIn}
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-amber-400" />
                <input 
                  type="date" 
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                {t.checkOut}
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-amber-400" />
                <input 
                  type="date" 
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                {t.guests}
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-2.5 w-4 h-4 text-amber-400" />
                <select 
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                >
                  <option value={1}>1 Pilgrim</option>
                  <option value={2}>2 Pilgrims</option>
                  <option value={3}>3 Pilgrims</option>
                  <option value={4}>4 Family Members</option>
                  <option value={6}>6+ Group Pilgrims</option>
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-amber-600 via-orange-600 to-rose-700 hover:from-amber-500 hover:to-rose-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-xs tracking-wide transition-all border border-amber-300/40"
              >
                <Search className="w-4 h-4" />
                <span>{t.searchRooms}</span>
              </button>
            </div>

          </form>
        </div>
      </section>

      {/* Accommodation Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-['Cinzel'] text-2xl font-bold text-stone-900">
              {t.categories}
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              {lang === 'hi' ? 'अपनी आवश्यकतानुसार कमरा, डॉरमेट्री या बेड चुनें' : 'Choose from private rooms, AC/non-AC dormitories, or single beds'}
            </p>
          </div>
          <button 
            onClick={() => onNavigate('rooms')}
            className="text-amber-700 hover:text-amber-800 text-xs font-bold flex items-center gap-1 group"
          >
            <span>{lang === 'hi' ? 'सभी देखें' : 'View All'}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Card 1: Private Rooms */}
          <div 
            onClick={() => { setSelectedCat('private_room'); onSearchSubmit('private_room', checkIn, checkOut, guests); onNavigate('rooms'); }}
            className="group cursor-pointer bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-stone-200 transition-all hover:border-amber-500/60 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900 mb-2">
              {lang === 'hi' ? 'निजी कमरे (Private Rooms)' : 'Private Rooms'}
            </h3>
            <p className="text-xs text-stone-600 mb-4 leading-relaxed">
              {lang === 'hi' ? 'सिंगल, डबल, फैमिली और डीलक्स एसी सुइट्स उपलब्ध।' : 'Single, Double, Family Rooms & Deluxe AC Suites with attached bath.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 group-hover:gap-2 transition-all">
              {lang === 'hi' ? 'कमरे खोजें' : 'Browse Rooms'} <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 2: Dormitories */}
          <div 
            onClick={() => { setSelectedCat('dormitory'); onSearchSubmit('dormitory', checkIn, checkOut, guests); onNavigate('rooms'); }}
            className="group cursor-pointer bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-stone-200 transition-all hover:border-amber-500/60 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all"></div>
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900 mb-2">
              {lang === 'hi' ? 'डॉरमेट्री (Dormitories)' : 'Dormitories'}
            </h3>
            <p className="text-xs text-stone-600 mb-4 leading-relaxed">
              {lang === 'hi' ? 'एसी, नॉन-एसी, पुरुष और महिला विशेष डॉरमेट्री हॉल।' : 'AC & Non-AC spacious halls, separate male and female dormitories.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 group-hover:gap-2 transition-all">
              {lang === 'hi' ? 'डॉरमेट्री देखें' : 'Browse Dorms'} <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 3: Dorm Beds */}
          <div 
            onClick={() => { setSelectedCat('dorm_bed'); onSearchSubmit('dorm_bed', checkIn, checkOut, guests); onNavigate('rooms'); }}
            className="group cursor-pointer bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-stone-200 transition-all hover:border-amber-500/60 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all"></div>
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Bed className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900 mb-2">
              {lang === 'hi' ? 'डॉरमेट्री बेड (Dorm Beds)' : 'Dormitory Beds'}
            </h3>
            <p className="text-xs text-stone-600 mb-4 leading-relaxed">
              {lang === 'hi' ? 'किफायती एकल या बहु-बेड बुकिंग लॉकर सुविधा के साथ।' : 'Affordable single or group bed reservations with secure lockers.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 group-hover:gap-2 transition-all">
              {lang === 'hi' ? 'बेड बुक करें' : 'Browse Beds'} <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>
      </section>

      {/* Popular Accommodations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-['Cinzel'] text-2xl font-bold text-stone-900">
              {t.popularStays}
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              {lang === 'hi' ? 'तीर्थयात्रियों द्वारा सबसे अधिक पसंद किए जाने वाले निवास स्थान' : 'Top rated Yatri Niwas and Bhawan accommodations'}
            </p>
          </div>
          <button 
            onClick={() => onNavigate('rooms')}
            className="text-amber-700 hover:text-amber-800 text-xs font-bold flex items-center gap-1 group"
          >
            <span>{lang === 'hi' ? 'सभी देखें' : 'View All Rooms'}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredAccommodations.map((acc) => (
            <div 
              key={acc.id}
              onClick={() => onSelectAccommodation(acc)}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-stone-200 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={acc.imageUrl} 
                  alt={acc.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/40">
                  {acc.buildingName}
                </div>
                <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{acc.rating}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-stone-500 mb-1">
                    <MapPin className="w-3 h-3 text-amber-600" />
                    <span className="truncate">{acc.location}</span>
                  </div>
                  <h3 className="font-['Cinzel'] font-bold text-stone-900 text-base mb-2 group-hover:text-amber-700 transition-colors line-clamp-1">
                    {acc.name}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2 mb-4">
                    {acc.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stone-500">{t.perNight}</span>
                    <div className="font-bold text-stone-900 text-base">₹{acc.pricePerNight}</div>
                  </div>
                  <button className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition-colors">
                    {t.bookNow}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pilgrimage Guidelines Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-amber-500/30 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Shrine Board Important Guidelines</span>
            </div>
            <h2 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-amber-200">
              {lang === 'hi' ? 'पवित्र यात्रा के लिए महत्वपूर्ण निर्देश' : 'Essential Pilgrim Information for Yatra'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {lang === 'hi'
                ? 'सभी श्रद्धालुओं से अनुरोध है कि यात्रा शुरू करने से पहले कटरा रेलवे स्टेशन या बस स्टैंड पर आरएफआईडी यात्रा कार्ड अवश्य प्राप्त करें। वैध मूल सरकारी फोटो आईडी साथ रखना अनिवार्य है।'
                : 'All pilgrims are requested to collect their RFID Yatra Card at Katra Railway Station or Yatra Registration Counter before starting the trek. Carrying an original Government Photo ID is mandatory.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700 text-amber-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> RFID Card Mandatory
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700 text-amber-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Free Cloakrooms
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700 text-amber-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Free Bhojanalaya
              </span>
            </div>
          </div>

          <div className="bg-stone-900/90 p-6 rounded-2xl border border-amber-500/30 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-600/30 text-amber-400 flex items-center justify-center mx-auto">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-base text-amber-200">
              {lang === 'hi' ? 'यात्रा मार्ग गाइड' : 'Interactive Map Guide'}
            </h3>
            <p className="text-xs text-stone-400">
              {lang === 'hi' ? 'कटरा से भवन तक की पूरी दूरी और पड़ाव देखें।' : 'Explore Katra to Bhawan distance, elevation, and waypoints.'}
            </p>
            <button 
              onClick={() => onNavigate('map')}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded-xl text-xs transition-colors shadow-md"
            >
              {lang === 'hi' ? 'मानचित्र खोलें' : 'View Pilgrimage Map'}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
