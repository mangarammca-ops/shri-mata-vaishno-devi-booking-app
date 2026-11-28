import React, { useState } from 'react';
import { HelpCircle, Phone, Mail, MapPin, ChevronDown, ChevronUp, ShieldCheck, FileText } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { FAQ_ITEMS } from '../data/mockData';

interface SupportTabProps {
  lang: Language;
}

export const SupportTab: React.FC<SupportTabProps> = ({ lang }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const t = translations[lang];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-500/30">
        <h1 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-amber-300 mb-2">
          {lang === 'hi' ? 'सहायता एवं अक्सर पूछे जाने वाले प्रश्न' : 'Customer Support & FAQs'}
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 max-w-2xl">
          {lang === 'hi'
            ? 'श्री माता वैष्णो देवी श्राइन बोर्ड आवास बुकिंग से संबंधित आपके सभी प्रश्नों के उत्तर यहाँ प्राप्त करें।'
            : 'Find answers regarding stay bookings, RFID Yatra cards, check-in rules, and cancellation policies.'}
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-3 text-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Phone className="w-6 h-6" />
          </div>
          <h3 className="font-['Cinzel'] font-bold text-stone-900 text-base">24/7 Helpline</h3>
          <p className="text-xs text-stone-600">Shrine Board Control Room</p>
          <div className="font-bold text-amber-700 text-sm">01991-232348</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-3 text-center">
          <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <h3 className="font-['Cinzel'] font-bold text-stone-900 text-base">Email Support</h3>
          <p className="text-xs text-stone-600">Official Assistance</p>
          <div className="font-bold text-orange-700 text-sm">support@maavaishnodevi.org</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200 space-y-3 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="font-['Cinzel'] font-bold text-stone-900 text-base">Main Office</h3>
          <p className="text-xs text-stone-600">Katra, J&K - 182301</p>
          <div className="font-bold text-rose-700 text-sm">Central Office, Katra</div>
        </div>
      </div>

      {/* FAQs Accordion */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200 space-y-6">
        <h3 className="font-['Cinzel'] font-bold text-xl text-stone-900 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-600" />
          <span>{lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}</span>
        </h3>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq, idx) => (
            <div 
              key={idx}
              className="border border-stone-200 rounded-2xl overflow-hidden transition-all bg-stone-50/50"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between font-semibold text-stone-900 text-sm hover:bg-stone-100/60 transition-colors"
              >
                <span>{faq.question}</span>
                {openFaqIndex === idx ? <ChevronUp className="w-4 h-4 text-amber-600" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
              </button>

              {openFaqIndex === idx && (
                <div className="px-5 pb-5 text-xs text-stone-600 leading-relaxed border-t border-stone-200 pt-3 bg-white">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Terms & Cancellation Policy Box */}
      <div className="bg-stone-900 text-stone-300 rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-500/30 space-y-4">
        <h3 className="font-['Cinzel'] font-bold text-lg text-amber-300 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" />
          <span>{lang === 'hi' ? 'नियम और रद्दीकरण नीति' : 'Terms, Cancellation & Refund Policy'}</span>
        </h3>
        <p className="text-xs leading-relaxed">
          Cancellations requested 48 hours prior to the scheduled check-in time are eligible for a 90% refund of the room tariff. Cancellations made within 48 hours are non-refundable as per Shrine Board policy. Original Government ID proof is mandatory during check-in at Niharika, Trikuta, or Bhawan accommodations.
        </p>
      </div>

    </div>
  );
};
