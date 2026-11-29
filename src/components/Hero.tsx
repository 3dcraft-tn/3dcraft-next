'use client';

import React from 'react';
import Image from 'next/image';

interface HeroProps {
  productsCount: number;
}

export default function Hero({ productsCount }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-slate-100/60 pt-12 pb-20 border-b border-slate-200">
      
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-600/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-bold mb-6 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse-dot" />
              <span>Atelier de Fabrication & Conception 3D en Tunisie</span>
            </div>

            {/* Main title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] mb-6">
              Donnez vie à vos <br className="hidden sm:inline" />
              projets en <span className="text-emerald-600">Impression 3D</span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
              De l'idée initiale à la pièce finale : modélisation CAD, prototypage ultra-rapide 
              et objets personnalisés livrés partout en Tunisie sous 24h à 48h.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#products"
                className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/25 hover:-translate-y-0.5"
              >
                📦 Découvrir le Catalogue
              </a>
              <a 
                href="https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20voudrais%20un%20devis%20pour%20un%20projet%203D"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-extrabold text-base rounded-xl border border-slate-300 transition-all duration-200 shadow-sm hover:border-slate-400"
              >
                💬 Demander un Devis
              </a>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-slate-200/80 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-600">
                  {productsCount || 4}+
                </div>
                <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  Produits
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">8</div>
                <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  Catégories
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-600">100%</div>
                <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  Sur Mesure
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT VISUAL */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-72 sm:w-88 md:w-96 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-emerald-200/40 rounded-3xl blur-2xl transform rotate-6" />
              <div className="relative w-full h-full p-4 flex items-center justify-center animate-float">
                <Image 
                  src="/assets/icon.png" 
                  alt="3D Craft Tunisie"
                  width={340}
                  height={340}
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
