'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* BRAND LOGO */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 transition-transform group-hover:scale-105">
              <Image 
                src="/assets/icon.png" 
                alt="3D Craft Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                3D <span className="text-emerald-600">CRAFT</span>
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Atelier 3D Tunisie
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors">
              Accueil
            </Link>
            <Link href="/#categories" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors">
              Catégories
            </Link>
            <Link href="/#products" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors">
              Catalogue
            </Link>
            <Link href="/#services" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors">
              Services
            </Link>
            <Link href="/#partners" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors">
              Partenaires
            </Link>
            <Link href="/#contact" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors">
              Contact
            </Link>
          </div>

          {/* RIGHT ACTION BUTTONS */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20souhaite%20commander%20une%20pièce%20sur%20mesure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-sm rounded-xl border border-emerald-200 transition-all shadow-sm"
            >
              <span>💬</span> WhatsApp Direct
            </a>
            <Link 
              href="/admin" 
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white hover:bg-slate-800 font-bold text-sm rounded-xl transition-all shadow-sm"
            >
              <span>🔐</span> Admin
            </Link>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="md:hidden flex items-center gap-2">
            <Link 
              href="/admin" 
              className="p-2 text-slate-700 hover:text-emerald-600 text-lg"
              title="Accès Admin"
            >
              🔐
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link 
            href="/" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
          >
            Accueil
          </Link>
          <Link 
            href="/#categories" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
          >
            Catégories
          </Link>
          <Link 
            href="/#products" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
          >
            Catalogue
          </Link>
          <Link 
            href="/#services" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
          >
            Services
          </Link>
          <Link 
            href="/#partners" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
          >
            Partenaires
          </Link>
          <Link 
            href="/#contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
          >
            Contact
          </Link>
          <div className="pt-2 flex flex-col gap-2">
            <a 
              href="https://wa.me/21646595833?text=Bonjour%203D%20Craft"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 bg-emerald-600 text-white font-bold rounded-xl shadow-md shadow-emerald-500/20"
            >
              💬 WhatsApp (+216 46 595 833)
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
