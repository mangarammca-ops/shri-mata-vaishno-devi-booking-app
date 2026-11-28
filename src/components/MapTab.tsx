import React, { useState } from 'react';
import { MapPin, Compass, Mountain, Footprints, Bus, Phone, ShieldCheck, ChevronRight } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { MAP_WAYPOINTS } from '../data/mockData';
import { MapWaypoint } from '../types';

interface MapTabProps {
  lang: Language;
}

export const MapTab: React.FC<MapTabProps> = ({ lang }) => {
  const [selectedWaypoint, setSelectedWaypoint] = useState<MapWaypoint>(MAP_WAYPOINTS[0]);
  const t = translations[lang];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-500/30">
        <h1 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-amber-300 mb-2">
          {lang === 'hi' ? 'श्री माता वैष्णो देवी यात्रा मार्ग एवं मानचित्र' : 'Pilgrimage Route & Waypoints Guide'}
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 max-w-3xl">
          {lang === 'hi'
            ? 'कटरा आधार शिविर से पवित्र भवन (12 किमी) तक की पूरी यात्रा के प्रमुख पड़ाव, ऊंचाई और उपलब्ध सुविधाओं की जानकारी।'
            : 'Explore the 12 km sacred trek from Katra Base Camp to Holy Bhawan, including elevation profiles, rest stops, and Shrine Board facilities.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Interactive Map & Waypoints List */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Visual Route Timeline */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200">
            <h3 className="font-['Cinzel'] font-bold text-lg text-stone-900 mb-6 flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-600" />
              <span>{lang === 'hi' ? 'यात्रा मार्ग के पड़ाव (12 KM Trek)' : 'Trek Progression (Katra to Bhawan)'}</span>
            </h3>

            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-amber-500/40">
              {MAP_WAYPOINTS.map((wp, idx) => (
                <div 
                  key={wp.id}
                  onClick={() => setSelectedWaypoint(wp)}
                  className={`relative cursor-pointer group p-4 rounded-2xl border transition-all ${
                    selectedWaypoint.id === wp.id 
                      ? 'bg-amber-50/80 border-amber-500 shadow-md scale-[1.02]' 
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div className={`absolute -left-[31px] sm:-left-[39px] top-6 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center font-bold text-[10px] ${
                    selectedWaypoint.id === wp.id ? 'bg-amber-600 text-white' : 'bg-stone-800 text-amber-300'
                  }`}>
                    {idx + 1}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] bg-amber-600/20 text-amber-800 font-bold px-2.5 py-0.5 rounded-full">
                        {wp.distanceFromStart} | Elevation: {wp.elevation}
                      </span>
                      <h4 className="font-['Cinzel'] font-bold text-stone-900 text-base mt-1">
                        {lang === 'hi' ? wp.hindiName : wp.name}
                      </h4>
                    </div>
                    <span className="text-xs font-semibold text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>View Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-2">
                    {wp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Selected Waypoint Details Card */}
        <div className="space-y-6">
          <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-500/30 sticky top-24 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div>
                <span className="text-[10px] bg-amber-600/20 text-amber-300 px-2.5 py-1 rounded-full font-semibold">
                  {selectedWaypoint.distanceFromStart} Trek Milestone
                </span>
                <h3 className="font-['Cinzel'] font-bold text-xl text-amber-200 mt-2">
                  {lang === 'hi' ? selectedWaypoint.hindiName : selectedWaypoint.name}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-600/30 text-amber-400 flex items-center justify-center border border-amber-500/30">
                <Mountain className="w-6 h-6" />
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              {selectedWaypoint.description}
            </p>

            <div className="space-y-3">
              <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider font-['Cinzel'] block">
                {lang === 'hi' ? 'उपलब्ध सुविधाएं' : 'Available Facilities'}
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedWaypoint.facilities.map((fac, idx) => (
                  <span key={idx} className="text-xs bg-stone-800 text-amber-200 px-3 py-1.5 rounded-xl border border-stone-700 font-medium">
                    {fac}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Elevation:</span>
                <span className="font-bold text-white">{selectedWaypoint.elevation}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Route Type:</span>
                <span className="font-bold text-amber-300 capitalize">{selectedWaypoint.type}</span>
              </div>
            </div>

            <div className="bg-amber-950/40 p-4 rounded-2xl border border-amber-500/30 text-xs text-amber-200 space-y-1">
              <p className="font-semibold">Pilgrim Travel Options:</p>
              <p className="text-[11px] text-stone-300">Walking, Pony (Pithoo), Palki (Palanquin), Battery Car (Adhkawari to Bhawan), and Helicopter (Katra to Sanji Ji).</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
