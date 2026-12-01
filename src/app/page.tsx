'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PartnersMarquee from '@/components/PartnersMarquee';
import CategoriesGrid from '@/components/CategoriesGrid';
import ServicesSection from '@/components/ServicesSection';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import Footer from '@/components/Footer';
import FloatingSocialButtons, { INSTAGRAM_URL, WHATSAPP_URL, InstagramIcon, WhatsAppIcon } from '@/components/FloatingSocialButtons';

import type { Product, Partner } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import { subscribeProducts, subscribePartners } from '@/lib/firebase';
import initialProducts from '@/data/products.json';
import initialPartners from '@/data/partners.json';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(initialProducts as Product[]);
  const [partners, setPartners] = useState<Partner[]>(initialPartners as Partner[]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  // Subscribe to real-time Cloud Firestore updates
  useEffect(() => {
    const unsubProducts = subscribeProducts((prods) => {
      if (prods && prods.length > 0) {
        setProducts(prods);
      }
    });

    const unsubPartners = subscribePartners((parts) => {
      if (parts && parts.length > 0) {
        setPartners(parts);
      }
    });

    return () => {
      unsubProducts();
      unsubPartners();
    };
  }, []);

  // Filter products by category and search
  const filteredProducts = products.filter(p => {
    const matchCat = selectedCategory ? p.category === selectedCategory : true;
    const matchSearch = searchQuery 
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (p.desc && p.desc.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Navbar />

      {/* 1. HERO */}
      <Hero productsCount={products.length} />

      {/* 2. PARTNERS MARQUEE (TOP POSITION) */}
      <PartnersMarquee partners={partners} />

      {/* 3. CATEGORIES GRID */}
      <CategoriesGrid 
        products={products}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 4. PRODUCTS CATALOGUE SECTION */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-widest bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
                Nos Réalisations
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
                📦 Catalogue <span className="text-emerald-600">Boutique</span>
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                {selectedCategory 
                  ? `Affichage des articles pour "${CATEGORIES[selectedCategory]?.name || selectedCategory}"` 
                  : 'Découvrez nos créations prêtes à imprimer ou personnalisables'}
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                placeholder="Rechercher un modèle, pièce..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all shadow-sm"
              />
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm">🔍</span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((p) => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onOpenOrder={(product) => setModalProduct(product)} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-6 bg-white rounded-3xl border border-dashed border-slate-300 max-w-2xl mx-auto">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                Aucun article trouvé dans cette sélection
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
                Vous avez un projet ou une idée précise ? Notre équipe peut concevoir et imprimer n'importe quel objet sur mesure !
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Voir tout le catalogue
                </button>
                <a
                  href="https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20cherche%20une%20pièce%20sur%20mesure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-emerald-600/25 cursor-pointer"
                >
                  💬 Demander une impression sur mesure
                </a>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <ServicesSection />

      {/* 6. CONTACT & DEVIS RAPIDE SECTION */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 via-white to-slate-50 border-b border-slate-200" id="contact">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-widest bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
            Contact Direct Atelier
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            Un Projet ou <span className="text-emerald-600">Une Idée Spéciale</span> ?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Partagez vos fichiers STL/OBJ, croquis ou idées directement avec notre atelier sur WhatsApp ou Instagram et obtenez un devis rapide.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Bonjour 3D Craft, j'ai une idée de création 3D !")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#25d366] hover:bg-[#1ebe5d] text-white font-extrabold text-sm sm:text-base rounded-xl shadow-lg shadow-[#25d366]/25 hover:-translate-y-0.5 transition-all"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Discuter sur WhatsApp</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background:
                  'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-white font-extrabold text-sm sm:text-base rounded-xl shadow-lg shadow-pink-500/25 hover:-translate-y-0.5 transition-all"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>Suivre @3dcraft_services</span>
            </a>

            <a
              href="tel:+21646595833"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-extrabold text-sm sm:text-base rounded-xl border border-slate-300 shadow-sm hover:-translate-y-0.5 transition-all"
            >
              <span>📞</span>
              <span>+216 46 595 833</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <Footer />

      {/* 8. FLOATING SOCIAL BUTTONS (INSTAGRAM & WHATSAPP) */}
      <FloatingSocialButtons />

      {/* 9. ORDER MODAL */}
      <ProductModal 
        product={modalProduct} 
        onClose={() => setModalProduct(null)} 
      />
    </div>
  );
}
