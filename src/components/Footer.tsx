import React from 'react';
import { Building2, Phone, Mail, MapPin, Heart, ShieldCheck, ExternalLink } from 'lucide-react';
import { Language } from '../utils/translations';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-amber-600/30 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Col 1: Brand & Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-['Cinzel'] font-bold text-amber-300 text-lg">
                {lang === 'hi' ? 'वैष्णो देवी निवास' : 'Vaishno Devi Stays'}
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {lang === 'hi'
                ? 'श्री माता वैष्णो देवी श्राइन बोर्ड, कटरा, जम्मू और कश्मीर के तहत पवित्र तीर्थयात्रा आवास बुकिंग का आधिकारिक डिजिटल पोर्टल।'
                : 'Official pilgrim accommodation booking portal for Shri Mata Vaishno Devi Shrine, Katra, Jammu & Kashmir.'}
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === 'hi' ? 'सत्यापित एवं सुरक्षित भुगतान' : 'Secure & Verified Booking'}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-amber-300 text-sm uppercase tracking-wider font-['Cinzel']">
              {lang === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="hover:text-amber-300 transition-colors cursor-pointer">
                {lang === 'hi' ? 'कमरे और डॉरमेट्री' : 'Rooms & Dormitories'}
              </li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">
                {lang === 'hi' ? 'आरएफआईडी यात्रा कार्ड' : 'RFID Yatra Card Info'}
              </li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">
                {lang === 'hi' ? 'हेलीकॉप्टर सेवा' : 'Helicopter Service'}
              </li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">
                {lang === 'hi' ? 'निःशुल्क भोजनशाला' : 'Free Bhojanalaya (Prashad)'}
              </li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">
                {lang === 'hi' ? 'रद्दीकरण नीति' : 'Cancellation & Refund Policy'}
              </li>
            </ul>
          </div>

          {/* Col 3: Helpline & Contact */}
          <div className="space-y-3">
            <h4 className="font-semibold text-amber-300 text-sm uppercase tracking-wider font-['Cinzel']">
              {lang === 'hi' ? 'हेल्पलाइन एवं संपर्क' : 'Helpline & Support'}
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Control Room: 01991-232348</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Toll Free: 1800-180-7212</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>support@maavaishnodevi.org</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Katra, Reasi, Jammu & Kashmir - 182301</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Spiritual Quote */}
          <div className="space-y-3 bg-stone-900/60 p-4 rounded-xl border border-amber-500/20">
            <h4 className="font-semibold text-amber-300 text-sm font-['Cinzel']">
              {lang === 'hi' ? 'जय माता दी' : 'Divine Blessings'}
            </h4>
            <p className="text-xs text-stone-300 italic leading-relaxed">
              {lang === 'hi'
                ? '"जो भी सच्चे मन से माता के दरबार में आता है, माता उसकी हर मनोकामना पूरी करती हैं।"'
                : '"Whosoever comes to the holy shrine with a pure heart receives the boundless grace and blessings of Mata Vaishno Devi."'}
            </p>
          </div>

        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500">
          <p>© 2026 Shri Mata Vaishno Devi Shrine Board Prototype. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-3 sm:mt-0">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Pilgrims worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
