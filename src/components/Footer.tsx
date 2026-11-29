'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* COL 1: Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image 
                  src="/assets/icon.png" 
                  alt="3D Craft" 
                  fill 
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                3D <span className="text-emerald-500">CRAFT</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mb-6">
              Votre atelier tunisien de référence en impression 3D FDM & résine, modélisation CAD 
              et prototypage rapide. Fabrication soignée et livraison express sur toute la Tunisie.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://wa.me/21646595833" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white flex items-center justify-center transition-all"
                title="WhatsApp"
              >
                💬
              </a>
              <a 
                href="https://instagram.com/3dcraft.tn" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-pink-600/20 hover:bg-pink-600 text-pink-400 hover:text-white flex items-center justify-center transition-all"
                title="Instagram"
              >
                📸
              </a>
            </div>
          </div>

          {/* COL 2: Catégories */}
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">
              Catégories
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#categories" className="hover:text-emerald-400 transition-colors">Décoration Maison</a></li>
              <li><a href="#categories" className="hover:text-emerald-400 transition-colors">Gaming Setup</a></li>
              <li><a href="#categories" className="hover:text-emerald-400 transition-colors">Anime & Figurines</a></li>
              <li><a href="#categories" className="hover:text-emerald-400 transition-colors">Jouets & Gadgets</a></li>
              <li><a href="#categories" className="hover:text-emerald-400 transition-colors">Accessoires & Outils</a></li>
            </ul>
          </div>

          {/* COL 3: Services */}
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">
              Services 3D
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Impression FDM & Résine</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Modélisation CAD</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Prototypage Express</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Scan 3D & Rétro-conception</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Petites Séries & Goodies</a></li>
            </ul>
          </div>

          {/* COL 4: Contact & Atelier */}
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">
              Contact & Atelier
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span>📍</span> Tunis, Tunisie
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span> +216 46 595 833
              </li>
              <li className="flex items-center gap-2">
                <span>⚡</span> Lun - Sam : 09h00 - 19h00
              </li>
              <li className="pt-2">
                <Link 
                  href="/admin" 
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-400 transition-colors"
                >
                  <span>🔐</span> Accès Espace Administrateur
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© 2026 3D Craft Tunisie. Tous droits réservés.</p>
          <p className="flex items-center gap-2">
            <span>Propulsé par Next.js & Firebase Cloud Firestore</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
