import React, { useState } from 'react';
import { 
  Building2, 
  Calendar, 
  MapPin, 
  ShieldAlert, 
  HelpCircle, 
  User, 
  Bell, 
  Menu, 
  X, 
  Languages, 
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { UserProfile, NotificationItem } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile;
  onOpenProfile: () => void;
  notifications: NotificationItem[];
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  activeTab,
  setActiveTab,
  user,
  onOpenProfile,
  notifications
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const t = translations[lang];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-50 bg-stone-900 text-amber-50 shadow-xl border-b border-amber-600/30">
      {/* Top emergency / helpline ticker */}
      <div className="bg-gradient-to-r from-amber-700 via-rose-900 to-amber-800 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-3 overflow-hidden text-amber-100">
        <span className="flex items-center gap-1.5 bg-amber-950/60 px-2 py-0.5 rounded-full text-amber-300 font-semibold">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Jai Mata Di
        </span>
        <span className="truncate">{t.helpLine}</span>
        <span className="hidden md:inline text-amber-200">| {t.rfidMandatory}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 via-orange-600 to-rose-800 flex items-center justify-center shadow-lg border-2 border-amber-300/40 group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6 text-amber-100" />
            </div>
            <div>
              <h1 className="font-['Cinzel'] font-bold text-lg sm:text-xl tracking-wide text-amber-300 group-hover:text-amber-200 transition-colors">
                {lang === 'hi' ? 'माता वैष्णो देवी' : 'Mata Vaishno Devi'}
              </h1>
              <p className="text-xs text-amber-400/80 font-medium">
                {lang === 'hi' ? 'आधिकारिक निवास बुकिंग पोर्टल' : 'Official Stay Booking Portal'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'home' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-300 hover:text-amber-200 hover:bg-stone-800'
              }`}
            >
              {lang === 'hi' ? 'होम' : 'Home'}
            </button>
            <button
              onClick={() => setActiveTab('rooms')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'rooms' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-300 hover:text-amber-200 hover:bg-stone-800'
              }`}
            >
              {lang === 'hi' ? 'कमरे और डॉरमेट्री' : 'Accommodations'}
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'bookings' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-300 hover:text-amber-200 hover:bg-stone-800'
              }`}
            >
              {t.myBookings}
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'map' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-300 hover:text-amber-200 hover:bg-stone-800'
              }`}
            >
              {t.mapGuide}
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'admin' ? 'bg-rose-900/40 text-rose-300 border border-rose-500/40' : 'text-stone-300 hover:text-rose-200 hover:bg-stone-800'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-rose-400" />
              {t.adminPanel}
            </button>
            <button
              onClick={() => setActiveTab('support')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'support' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-300 hover:text-amber-200 hover:bg-stone-800'
              }`}
            >
              {lang === 'hi' ? 'सहायता' : 'Support'}
            </button>
          </nav>

          {/* Right Action Icons (Language, Notifications, Profile) */}
          <div className="flex items-center gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-amber-200 px-3 py-1.5 rounded-lg border border-amber-500/30 text-xs font-semibold transition-colors"
              title="Switch Language / भाषा बदलें"
            >
              <Languages className="w-4 h-4 text-amber-400" />
              <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-200 border border-amber-500/30 relative transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white rounded-full text-xs font-bold flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-stone-900 border border-amber-500/30 rounded-xl shadow-2xl p-4 z-50 text-stone-100">
                  <div className="flex items-center justify-between pb-3 border-b border-stone-800 mb-3">
                    <h3 className="font-semibold text-sm text-amber-300">Notifications</h3>
                    <span className="text-xs text-stone-400">{notifications.length} total</span>
                  </div>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-stone-400 text-center py-4">No notifications yet.</p>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="p-2.5 rounded-lg bg-stone-800/80 border border-stone-700/50 text-xs">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-semibold text-amber-200">{n.title}</span>
                            <span className="text-[10px] text-stone-400">{n.time}</span>
                          </div>
                          <p className="text-stone-300">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile / Login Button */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white px-3.5 py-2 rounded-lg text-xs font-bold shadow-md transition-all border border-amber-300/40"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">
                {user.isLoggedIn ? user.fullName.split(' ')[0] : t.loginRegister}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-stone-800 text-amber-200 hover:bg-stone-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-900 border-t border-stone-800 px-4 pt-3 pb-5 space-y-2">
          <button
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'home' ? 'bg-amber-600/30 text-amber-300' : 'text-stone-300'}`}
          >
            {lang === 'hi' ? 'होम' : 'Home'}
          </button>
          <button
            onClick={() => { setActiveTab('rooms'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'rooms' ? 'bg-amber-600/30 text-amber-300' : 'text-stone-300'}`}
          >
            {lang === 'hi' ? 'कमरे और डॉरमेट्री' : 'Accommodations'}
          </button>
          <button
            onClick={() => { setActiveTab('bookings'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'bookings' ? 'bg-amber-600/30 text-amber-300' : 'text-stone-300'}`}
          >
            {t.myBookings}
          </button>
          <button
            onClick={() => { setActiveTab('map'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'map' ? 'bg-amber-600/30 text-amber-300' : 'text-stone-300'}`}
          >
            {t.mapGuide}
          </button>
          <button
            onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'admin' ? 'bg-rose-900/40 text-rose-300' : 'text-stone-300'}`}
          >
            {t.adminPanel}
          </button>
          <button
            onClick={() => { setActiveTab('support'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'support' ? 'bg-amber-600/30 text-amber-300' : 'text-stone-300'}`}
          >
            {t.supportFaq}
          </button>
        </div>
      )}
    </header>
  );
};
