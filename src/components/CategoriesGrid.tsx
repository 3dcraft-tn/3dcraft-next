'use client';

import React from 'react';
import { CATEGORIES } from '@/lib/types';
import type { Product } from '@/lib/types';

interface CategoriesGridProps {
  products: Product[];
  selectedCategory: string | null;
  onSelectCategory: (catId: string | null) => void;
}

export default function CategoriesGrid({ products, selectedCategory, onSelectCategory }: CategoriesGridProps) {
  const getCount = (catId: string) => {
    return products.filter(p => p.category === catId).length;
  };

  return (
    <section className="py-16 bg-slate-50/60 border-b border-slate-200" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-widest bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
            Navigation Thématique
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            🏷️ Nos <span className="text-emerald-600">Catégories</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Explorez notre catalogue par univers ou choisissez une catégorie pour filtrer
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {Object.values(CATEGORIES).map(cat => {
            const count = getCount(cat.id);
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(isSelected ? null : cat.id);
                  const el = document.getElementById('products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`flex items-start gap-4 p-5 rounded-2xl border text-left transition-all duration-200 group cursor-pointer ${
                  isSelected 
                    ? 'bg-emerald-50/90 border-emerald-500 shadow-md ring-2 ring-emerald-500/20' 
                    : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                <div className="text-3xl p-3 bg-slate-100 rounded-xl group-hover:scale-110 transition-transform shrink-0">
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-extrabold text-slate-900 truncate group-hover:text-emerald-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-snug">
                    {cat.desc}
                  </p>
                  <span className={`inline-block mt-3 px-2.5 py-0.5 text-[11px] font-bold rounded-md ${
                    isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {count} {count <= 1 ? 'article' : 'articles'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Reset filter indicator if selected */}
        {selectedCategory && (
          <div className="mt-8 text-center">
            <button
              onClick={() => onSelectCategory(null)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              <span>✕</span> Réinitialiser le filtre (Voir tous les produits)
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
