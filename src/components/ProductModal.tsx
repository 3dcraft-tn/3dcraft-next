'use client';

import React, { useState } from 'react';
import type { Product, Order } from '@/lib/types';
import { saveOrder } from '@/lib/firebase';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [qty, setQty] = useState(1);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCity, setClientCity] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!product) return null;

  const total = (Number(product.price || 0) * qty).toFixed(2);

  const handleSubmitOnline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    setIsSubmitting(true);
    try {
      const orderId = 'cmd_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
      const newOrder: Order = {
        id: orderId,
        date: new Date().toISOString(),
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        clientCity: clientCity.trim() || 'Tunisie',
        productId: product.id,
        productName: product.name,
        productPrice: product.price,
        qty: qty,
        total: Number(total),
        status: 'pending',
        notes: notes.trim(),
        type: 'online'
      };

      await saveOrder(newOrder);
      setIsSuccess(true);
    } catch (err) {
      console.error('Erreur enregistrement commande:', err);
      alert('Une erreur est survenue lors de l\'enregistrement. Vous pouvez finaliser via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppOrder = () => {
    const msg = `👋 Bonjour 3D Craft !
Je souhaite commander :
• Article : ${product.name}
• Quantité : ${qty}
• Total estimé : ${total} TND
${clientName ? `• Nom : ${clientName}` : ''}
${clientPhone ? `• Tél : ${clientPhone}` : ''}
${clientCity ? `• Ville : ${clientCity}` : ''}
${notes ? `• Personnalisation / Note : ${notes}` : ''}

Merci de me confirmer la disponibilité et la livraison !`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/21646595833?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold transition-colors cursor-pointer"
        >
          ✕
        </button>

        {isSuccess ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              ✓
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">
              Commande Enregistrée ! 🎉
            </h3>
            <p className="text-sm text-slate-600 mb-6 max-w-sm mx-auto">
              Merci <span className="font-bold text-slate-800">{clientName}</span>, votre commande pour{' '}
              <span className="font-bold text-emerald-600">{product.name}</span> a bien été transmise à l'atelier. Nous vous contacterons au {clientPhone}.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md transition-all cursor-pointer"
              >
                💬 Confirmer aussi sur WhatsApp
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header & Product Summary */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center gap-4">
              <div className="w-20 h-20 bg-white rounded-2xl border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
                {product.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl">📦</span>
                )}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  {product.category}
                </span>
                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {product.name}
                </h3>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-black text-emerald-600">
                    {Number(product.price || 0).toFixed(2)}
                  </span>
                  <span className="text-xs font-bold text-slate-400">TND / unité</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitOnline} className="p-6 space-y-4">
              
              {/* Quantity selector */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-sm font-extrabold text-slate-700">Quantité désirée</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-black text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-base font-black text-slate-900 w-6 text-center">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-black text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Votre Nom & Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="ex: Ahmed Ben Ali"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Numéro de Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="ex: 20 123 456"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm outline-none transition-all"
                  />
                </div>
              </div>

              {/* City */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  Ville / Gouvernorat
                </label>
                <input
                  type="text"
                  value={clientCity}
                  onChange={(e) => setClientCity(e.target.value)}
                  placeholder="ex: Tunis, Sousse, Sfax, Nabeul..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm outline-none transition-all"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  Personnalisation & Détails (Optionnel)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Couleur souhaitée (Noir, Blanc, Vert...), prénom à inscrire..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm outline-none transition-all"
                />
              </div>

              {/* Total Row */}
              <div className="flex items-center justify-between p-3.5 bg-emerald-50/80 rounded-xl border border-emerald-200">
                <span className="text-sm font-extrabold text-emerald-950">Total de votre commande</span>
                <span className="text-xl font-black text-emerald-700">{total} TND</span>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? '⏳ Enregistrement...' : '📦 Valider la Commande'}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  💬 Commander sur WhatsApp
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
