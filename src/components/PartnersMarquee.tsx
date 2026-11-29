'use client';

import React from 'react';
import type { Partner } from '@/lib/types';

interface PartnersMarqueeProps {
  partners: Partner[];
}

export default function PartnersMarquee({ partners }: PartnersMarqueeProps) {
  const activePartners = partners.filter(p => p.active !== false);
  const displayList = activePartners.length > 0 ? activePartners : [
    { id: 'bambu', name: 'Bambu Lab', category: 'Imprimantes 3D', logo: 'assets/partners/bambulab.svg' },
    { id: 'solidworks', name: 'SolidWorks', category: 'Conception CAO', logo: 'assets/partners/solidworks.svg' },
    { id: 'blender', name: 'Blender 3D', category: 'Scan & Modélisation', logo: 'assets/partners/blender.svg' },
    { id: 'esun', name: 'eSUN Filament', category: 'Matériaux PLA / PETG', logo: 'assets/partners/esun.svg' },
    { id: 'anycubic', name: 'Anycubic', category: 'Impression Résine', logo: 'assets/partners/anycubic.svg' },
    { id: 'elegoo', name: 'Elegoo', category: 'Imprimantes 3D', logo: 'assets/partners/elegoo.svg' },
  ];

  // Duplicate for seamless infinite loop
  const marqueeItems = [...displayList, ...displayList];

  return (
    <section className="py-8 bg-white border-b border-slate-200 overflow-hidden" id="partners">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Nos <span className="text-emerald-600">Partenaires & Marques</span> de Confiance
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
          Technologies de pointe, matériaux certifiés et logiciels de CAO professionnels
        </p>
      </div>

      <div className="w-full overflow-hidden marquee-mask relative py-2">
        <div className="animate-marquee flex gap-6 items-center">
          {marqueeItems.map((p, idx) => {
            const isExternal = p.logo.startsWith('http://') || p.logo.startsWith('https://');
            const logoSrc = isExternal ? p.logo : p.logo.startsWith('/') ? p.logo : `/${p.logo}`;
            return (
              <div 
                key={`${p.id}-${idx}`}
                className="flex items-center gap-3.5 px-6 py-3 bg-slate-50/80 hover:bg-slate-100/90 border border-slate-200/80 rounded-2xl shrink-0 transition-all duration-200 shadow-sm"
              >
                <div className="w-14 h-8 flex items-center justify-center shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={logoSrc} 
                    alt={p.name} 
                    className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition-all"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/assets/icon.png';
                    }}
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-extrabold text-slate-800 leading-snug whitespace-nowrap">
                    {p.name}
                  </span>
                  {p.category && (
                    <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap">
                      {p.category}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
