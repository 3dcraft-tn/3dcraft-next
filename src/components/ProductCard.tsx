'use client';

import React from 'react';
import type { Product } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';

interface ProductCardProps {
  product: Product;
  onOpenOrder: (product: Product) => void;
}

export default function ProductCard({ product, onOpenOrder }: ProductCardProps) {
  const cat = CATEGORIES[product.category];
  const catName = cat ? cat.name : product.category;
  const catIcon = cat ? cat.icon : '📦';

  return (
    <div 
      onClick={() => onOpenOrder(product)}
      className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-emerald-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      {/* Product Image Box */}
      <div className="relative aspect-square w-full bg-slate-50 flex items-center justify-center overflow-hidden border-b border-slate-100">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
            {catIcon}
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-black uppercase tracking-wider rounded-lg shadow-md shadow-emerald-600/30">
              {product.badge}
            </span>
          )}
        </div>

        {/* Hover Hint */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="px-4 py-2 bg-white/95 text-slate-900 text-xs font-bold rounded-xl shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
            👁️ Détails & Commande
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-black tracking-wider text-emerald-600 uppercase">
            {catName}
          </span>
          <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors mt-1 line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
            {product.desc || 'Conçu et imprimé avec soin dans notre atelier avec des matériaux haute résistance.'}
          </p>
        </div>

        {/* Foot: Price & Resilient Box Order Button */}
        <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-slate-100">
          <div className="flex items-baseline gap-1 shrink-0">
            <span className="text-xl font-black text-emerald-600 tracking-tight">
              {Number(product.price || 0).toFixed(2)}
            </span>
            <span className="text-xs font-bold text-slate-400">TND</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenOrder(product);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs sm:text-sm font-extrabold rounded-xl transition-all shadow-md shadow-emerald-600/20 shrink-0 min-w-max cursor-pointer"
          >
            <span>🛒</span> Commander
          </button>
        </div>
      </div>

    </div>
  );
}
