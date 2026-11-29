'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import type { Product, Order, Partner } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import {
  subscribeProducts,
  saveProduct,
  deleteProduct,
  subscribeOrders,
  saveOrder,
  updateOrderStatus,
  deleteOrder,
  subscribePartners,
  savePartner,
  deletePartner
} from '@/lib/firebase';
import initialProducts from '@/data/products.json';
import initialOrders from '@/data/orders.json';
import initialPartners from '@/data/partners.json';

const ADMIN_PASSWORDS = ['admin3dcraft2026', 'admin', '3dcraft', '3dcraft2026', '1234'];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passInput, setPassInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'partners'>('products');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Data states
  const [products, setProducts] = useState<Product[]>(initialProducts as Product[]);
  const [orders, setOrders] = useState<Order[]>((initialOrders as unknown) as Order[]);
  const [partners, setPartners] = useState<Partner[]>(initialPartners as Partner[]);

  // Product Form states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pCat, setPCat] = useState('home-decor');
  const [pPrice, setPPrice] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pImage, setPImage] = useState('');
  const [pBadge, setPBadge] = useState('');

  // Partner Form states
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [partName, setPartName] = useState('');
  const [partCat, setPartCat] = useState('');
  const [partLogo, setPartLogo] = useState('');
  const [partUrl, setPartUrl] = useState('');
  const [showPartnerForm, setShowPartnerForm] = useState(false);

  // Manual Order Form states
  const [showManualOrderModal, setShowManualOrderModal] = useState(false);
  const [mProdId, setMProdId] = useState('');
  const [mClientName, setMClientName] = useState('');
  const [mClientPhone, setMClientPhone] = useState('');
  const [mClientCity, setMClientCity] = useState('');
  const [mQty, setMQty] = useState(1);
  const [mNotes, setMNotes] = useState('');

  // Orders Filters
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'processing' | 'completed' | 'cancelled'>('all');
  const [orderSearch, setOrderSearch] = useState('');

  // Check sessionStorage on load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const auth = sessionStorage.getItem('3dcraft_admin_auth');
      if (auth === '1') {
        setIsAuthenticated(true);
      }
    }
  }, []);

  // Listen to Firestore
  useEffect(() => {
    if (!isAuthenticated) return;

    const unsubP = subscribeProducts((data) => {
      if (data && data.length > 0) setProducts(data);
    });
    const unsubO = subscribeOrders((data) => {
      if (data && data.length > 0) setOrders(data);
    });
    const unsubPart = subscribePartners((data) => {
      if (data && data.length > 0) setPartners(data);
    });

    return () => {
      unsubP();
      unsubO();
      unsubPart();
    };
  }, [isAuthenticated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const pass = passInput.trim();
    if (!pass) return;

    if (ADMIN_PASSWORDS.includes(pass.toLowerCase()) || pass === 'admin3dcraft2026') {
      sessionStorage.setItem('3dcraft_admin_auth', '1');
      setIsAuthenticated(true);
      setLoginErr('');
      showToast('Bienvenue dans votre atelier Admin ! 🎉');
    } else {
      setLoginErr('❌ Mot de passe incorrect. Veuillez réessayer.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('3dcraft_admin_auth');
    setIsAuthenticated(false);
  };

  // ================= PRODUCTS CRUD =================
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingProductId || 'p_' + Date.now().toString(36);
    const newProd: Product = {
      id,
      name: pName.trim(),
      category: pCat,
      price: parseFloat(pPrice) || 0,
      desc: pDesc.trim(),
      image: pImage.trim(),
      badge: pBadge.trim(),
      inStock: true
    };

    try {
      await saveProduct(newProd);
      showToast(editingProductId ? 'Produit mis à jour ! ✏️' : 'Produit ajouté avec succès ! ✨');
      handleResetProductForm();
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de l\'enregistrement');
    }
  };

  const handleEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setPName(prod.name);
    setPCat(prod.category);
    setPPrice(prod.price.toString());
    setPDesc(prod.desc || '');
    setPImage(prod.image || '');
    setPBadge(prod.badge || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${name}" ?`)) {
      try {
        await deleteProduct(id);
        showToast('Produit supprimé ! 🗑️');
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleResetProductForm = () => {
    setEditingProductId(null);
    setPName('');
    setPCat('home-decor');
    setPPrice('');
    setPDesc('');
    setPImage('');
    setPBadge('');
  };

  // ================= PARTNERS CRUD =================
  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingPartnerId || 'part_' + Date.now().toString(36);
    const newPart: Partner = {
      id,
      name: partName.trim(),
      category: partCat.trim(),
      logo: partLogo.trim() || 'assets/partners/bambulab.svg',
      url: partUrl.trim(),
      active: true
    };

    try {
      await savePartner(newPart);
      showToast(editingPartnerId ? 'Partenaire mis à jour ! 🤝' : 'Nouveau partenaire ajouté ! 🎉');
      handleResetPartnerForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditPartner = (p: Partner) => {
    setEditingPartnerId(p.id);
    setPartName(p.name);
    setPartCat(p.category || '');
    setPartLogo(p.logo);
    setPartUrl(p.url || '');
    setShowPartnerForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeletePartner = async (id: string, name: string) => {
    if (confirm(`Supprimer le partenaire "${name}" ?`)) {
      try {
        await deletePartner(id);
        showToast('Partenaire supprimé ! 🗑️');
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleResetPartnerForm = () => {
    setEditingPartnerId(null);
    setPartName('');
    setPartCat('');
    setPartLogo('');
    setPartUrl('');
    setShowPartnerForm(false);
  };

  // ================= MANUAL ORDER =================
  const handleSaveManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const prod = products.find(p => p.id === mProdId);
    if (!prod || !mClientName || !mClientPhone) return;

    const newOrder: Order = {
      id: 'cmd_' + Date.now().toString(36),
      date: new Date().toISOString(),
      clientName: mClientName.trim(),
      clientPhone: mClientPhone.trim(),
      clientCity: mClientCity.trim() || 'Tunisie',
      productId: prod.id,
      productName: prod.name,
      productPrice: prod.price,
      qty: mQty,
      total: prod.price * mQty,
      status: 'pending',
      notes: mNotes.trim(),
      type: 'manual'
    };

    try {
      await saveOrder(newOrder);
      showToast('Commande manuelle ajoutée ! 🛍️');
      setShowManualOrderModal(false);
      setMProdId('');
      setMClientName('');
      setMClientPhone('');
      setMClientCity('');
      setMQty(1);
      setMNotes('');
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered orders
  const filteredOrders = orders.filter(o => {
    const name = o.clientName || o.customerName || '';
    const phone = o.clientPhone || o.customerPhone || '';
    const matchStatus = orderFilter === 'all' ? true : o.status === orderFilter;
    const matchSearch = orderSearch 
      ? name.toLowerCase().includes(orderSearch.toLowerCase()) ||
        phone.includes(orderSearch) ||
        o.productName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.id.toLowerCase().includes(orderSearch.toLowerCase())
      : true;
    return matchStatus && matchSearch;
  });

  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;

  // ================= LOGIN SCREEN =================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 relative">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-slate-200">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 border border-emerald-100 shadow-sm">
              🔐
            </div>
            <h1 className="text-2xl font-black text-slate-900">Accès Administrateur</h1>
            <p className="text-xs text-slate-500 mt-1">Espace sécurisé réservé au propriétaire de l'atelier</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                Email Administrateur <span className="text-slate-400 font-normal">(Optionnel)</span>
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="azizallani28@gmail.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                Mot de passe *
              </label>
              <input
                type="password"
                required
                autoFocus
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm outline-none transition-all font-mono"
              />
            </div>

            {loginErr && (
              <p className="text-xs font-bold text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                {loginErr}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/30 cursor-pointer"
            >
              🔓 Ouvrir l'Atelier
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link href="/" className="text-xs font-bold text-slate-500 hover:text-emerald-600 transition-colors">
              ← Retour à la boutique
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ================= ADMIN DASHBOARD =================
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 bg-slate-900 text-white text-sm font-extrabold rounded-2xl shadow-2xl animate-fade-in border border-slate-700 flex items-center gap-2">
          <span>🔔</span> {toastMessage}
        </div>
      )}

      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9">
                <Image src="/assets/icon.png" alt="3D Craft Logo" fill className="object-contain" />
              </div>
              <div>
                <span className="text-lg font-black text-slate-900">
                  3D <span className="text-emerald-600">CRAFT</span>
                </span>
                <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-black uppercase rounded-md">
                  Panel Admin
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link 
                href="/" 
                target="_blank" 
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
              >
                🏪 Voir la Boutique
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                🚪 Déconnexion
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        
        {/* TABS SELECTOR */}
        <div className="flex flex-wrap gap-2.5 mb-8 border-b border-slate-200 pb-4">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'products'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>📦</span> Gestion Produits ({products.length})
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>🛍️</span> Commandes Clients ({orders.length})
            {pendingOrdersCount > 0 && (
              <span className="px-2 py-0.5 text-xs bg-amber-400 text-slate-900 rounded-full font-black">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('partners')}
            className={`px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'partners'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>🤝</span> Partenaires & Marques ({partners.length})
          </button>
        </div>

        {/* ================= TAB 1: PRODUCTS ================= */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            
            {/* Add / Edit Form Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center justify-between">
                <span>{editingProductId ? '✏️ Modifier le Produit' : '➕ Ajouter un Nouveau Produit'}</span>
                {editingProductId && (
                  <button
                    onClick={handleResetProductForm}
                    className="text-xs text-slate-500 hover:text-slate-800 font-bold"
                  >
                    Annuler la modification
                  </button>
                )}
              </h2>

              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Nom du Produit *</label>
                    <input
                      type="text"
                      required
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      placeholder="ex: Vase Géométrique Art déco"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Catégorie *</label>
                    <select
                      value={pCat}
                      onChange={(e) => setPCat(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none bg-white"
                    >
                      {Object.values(CATEGORIES).map(c => (
                        <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Prix (TND) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={pPrice}
                      onChange={(e) => setPPrice(e.target.value)}
                      placeholder="ex: 45.00"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Image (URL ou chemin)</label>
                    <input
                      type="text"
                      value={pImage}
                      onChange={(e) => setPImage(e.target.value)}
                      placeholder="ex: https://... ou assets/products/vase.jpg"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Badge (Optionnel)</label>
                    <input
                      type="text"
                      value={pBadge}
                      onChange={(e) => setPBadge(e.target.value)}
                      placeholder="ex: Top Vente, Nouveau, Promo"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    placeholder="Description du produit, matériaux, dimensions..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/25 cursor-pointer"
                  >
                    {editingProductId ? 'Mettre à jour le Produit' : '➕ Enregistrer le Produit'}
                  </button>
                  {editingProductId && (
                    <button
                      type="button"
                      onClick={handleResetProductForm}
                      className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm rounded-xl transition-colors cursor-pointer"
                    >
                      Annuler
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Products Table Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm overflow-hidden">
              <h2 className="text-xl font-black text-slate-900 mb-6">
                📋 Liste des Produits Actifs ({products.length})
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-black uppercase text-slate-400">
                      <th className="py-3 px-4">Image</th>
                      <th className="py-3 px-4">Nom</th>
                      <th className="py-3 px-4">Catégorie</th>
                      <th className="py-3 px-4">Prix</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4">
                          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                            {p.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            ) : (
                              <span>{CATEGORIES[p.category]?.icon || '📦'}</span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                        <td className="py-3 px-4 text-slate-600">
                          {CATEGORIES[p.category]?.name || p.category}
                        </td>
                        <td className="py-3 px-4 font-black text-emerald-600">
                          {Number(p.price || 0).toFixed(2)} TND
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleEditProduct(p)}
                              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: ORDERS ================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            
            {/* Orders Header Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200">
              <div className="flex flex-wrap gap-2">
                {(['all', 'pending', 'processing', 'completed', 'cancelled'] as const).map(st => (
                  <button
                    key={st}
                    onClick={() => setOrderFilter(st)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold capitalize transition-all cursor-pointer ${
                      orderFilter === st
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st === 'all' ? 'Toutes' : st}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Rechercher client, tél..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-xl text-xs focus:border-emerald-500 outline-none w-full sm:w-60"
                />
                <button
                  onClick={() => setShowManualOrderModal(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shrink-0 cursor-pointer shadow-sm"
                >
                  ➕ Commande Manuelle
                </button>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-black uppercase text-slate-400">
                      <th className="py-3 px-4">Date / Réf</th>
                      <th className="py-3 px-4">Client</th>
                      <th className="py-3 px-4">Article</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Statut</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map(o => (
                        <tr key={o.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <span className="font-mono text-xs text-slate-400 block">{o.id}</span>
                            <span className="text-xs text-slate-600 font-semibold">
                              {new Date(o.date).toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-bold text-slate-900 block">{o.clientName || o.customerName || 'Client'}</span>
                            <a 
                              href={`tel:${o.clientPhone || o.customerPhone || ''}`} 
                              className="text-xs text-emerald-600 hover:underline"
                            >
                              📞 {o.clientPhone || o.customerPhone || '—'}
                            </a>
                            {(o.clientCity || o.customerAddress) && (
                              <span className="text-xs text-slate-400 block">{o.clientCity || o.customerAddress}</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-bold text-slate-800 block">{o.productName}</span>
                            <span className="text-xs text-slate-500">Qté: {o.qty || o.quantity || 1}</span>
                            {(o.notes || o.customerNotes) && (
                              <span className="text-xs text-amber-600 block italic max-w-xs truncate">
                                Note: {o.notes || o.customerNotes}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-black text-slate-900">
                            {Number(o.total || o.totalPrice || 0).toFixed(2)} TND
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={o.status}
                              onChange={async (e) => {
                                await updateOrderStatus(o.id, e.target.value as Order['status']);
                                showToast('Statut mis à jour !');
                              }}
                              className={`px-2.5 py-1 text-xs font-bold rounded-lg border outline-none cursor-pointer ${
                                o.status === 'pending'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : o.status === 'processing'
                                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                                  : o.status === 'completed'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-red-50 text-red-700 border-red-200'
                              }`}
                            >
                              <option value="pending">⏳ En attente</option>
                              <option value="processing">⚙️ En fabrication</option>
                              <option value="completed">✅ Livrée</option>
                              <option value="cancelled">✕ Annulée</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end gap-2">
                              <a
                                href={`https://wa.me/216${(o.clientPhone || o.customerPhone || '').replace(/\D/g, '')}?text=${encodeURIComponent(
                                  `Bonjour ${o.clientName || o.customerName || ''}, concernant votre commande 3D Craft pour "${o.productName}" :`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg transition-colors"
                                title="Contacter sur WhatsApp"
                              >
                                💬
                              </a>
                              <button
                                onClick={async () => {
                                  if (confirm(`Supprimer la commande ${o.id} ?`)) {
                                    await deleteOrder(o.id);
                                    showToast('Commande supprimée');
                                  }
                                }}
                                className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                                title="Supprimer"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center py-10 text-slate-400">
                          Aucune commande ne correspond aux critères
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 3: PARTNERS & MARQUES ================= */}
        {activeTab === 'partners' && (
          <div className="space-y-8">
            
            {/* Top Bar with Add Partner Button */}
            <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200">
              <div>
                <h2 className="text-xl font-black text-slate-900">🤝 Partenaires & Marques ({partners.length})</h2>
                <p className="text-xs text-slate-500 mt-0.5">Ces logos défilent en haut de la page d'accueil</p>
              </div>
              <button
                onClick={() => {
                  setShowPartnerForm(!showPartnerForm);
                  if (!showPartnerForm) handleResetPartnerForm();
                }}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/20 cursor-pointer"
              >
                {showPartnerForm ? '✕ Fermer le formulaire' : '➕ Ajouter un Partenaire'}
              </button>
            </div>

            {/* Add / Edit Partner Form */}
            {showPartnerForm && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm animate-fade-in">
                <h3 className="text-lg font-black text-slate-900 mb-6">
                  {editingPartnerId ? '✏️ Modifier le Partenaire' : '➕ Nouveau Partenaire'}
                </h3>

                <form onSubmit={handleSavePartner} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Nom du Partenaire / Marque *</label>
                      <input
                        type="text"
                        required
                        value={partName}
                        onChange={(e) => setPartName(e.target.value)}
                        placeholder="ex: Bambu Lab, PolyMaker, etc."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Catégorie ou Rôle</label>
                      <input
                        type="text"
                        value={partCat}
                        onChange={(e) => setPartCat(e.target.value)}
                        placeholder="ex: Imprimantes 3D, Filaments, Logiciel CAO"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Logo (Chemin ou URL)</label>
                      <input
                        type="text"
                        value={partLogo}
                        onChange={(e) => setPartLogo(e.target.value)}
                        placeholder="ex: assets/partners/bambulab.svg ou https://..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Lien Web (Optionnel)</label>
                      <input
                        type="url"
                        value={partUrl}
                        onChange={(e) => setPartUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  {partLogo && (
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-4">
                      <span className="text-xs font-bold text-slate-500">Aperçu du logo :</span>
                      <div className="w-20 h-10 bg-white rounded-lg border border-slate-200 p-2 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={(partLogo.startsWith('http://') || partLogo.startsWith('https://')) ? partLogo : (partLogo.startsWith('/') ? partLogo : `/${partLogo}`)} 
                          alt="Preview" 
                          className="max-h-full max-w-full object-contain"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = '/assets/icon.png';
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md cursor-pointer"
                    >
                      {editingPartnerId ? 'Mettre à jour' : '➕ Enregistrer le Partenaire'}
                    </button>
                    <button
                      type="button"
                      onClick={handleResetPartnerForm}
                      className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm rounded-xl transition-colors cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Partners Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-black uppercase text-slate-400">
                      <th className="py-3 px-4">Logo</th>
                      <th className="py-3 px-4">Nom</th>
                      <th className="py-3 px-4">Rôle / Catégorie</th>
                      <th className="py-3 px-4">Site Web</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {partners.map(p => {
                      const isExternal = p.logo.startsWith('http://') || p.logo.startsWith('https://');
                      const logoSrc = isExternal ? p.logo : (p.logo.startsWith('/') ? p.logo : `/${p.logo}`);
                      return (
                        <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="w-20 h-10 bg-slate-50 border border-slate-200 rounded-lg p-1.5 flex items-center justify-center">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img 
                                src={logoSrc} 
                                alt={p.name} 
                                className="max-h-full max-w-full object-contain"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src = '/assets/icon.png';
                                }}
                              />
                            </div>
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                          <td className="py-3 px-4 text-slate-500 text-xs">{p.category || '—'}</td>
                          <td className="py-3 px-4">
                            {p.url ? (
                              <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-600 hover:underline">
                                🔗 Visiter
                              </a>
                            ) : (
                              <span className="text-xs text-slate-300">—</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => handleEditPartner(p)}
                                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => handleDeletePartner(p.id, p.name)}
                                className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* MANUAL ORDER MODAL */}
      {showManualOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-slate-900">➕ Ajouter une Commande Manuelle</h3>
              <button
                onClick={() => setShowManualOrderModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveManualOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Sélectionner le Produit *</label>
                <select
                  required
                  value={mProdId}
                  onChange={(e) => setMProdId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none bg-white"
                >
                  <option value="">-- Choisir un produit du catalogue --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.price} TND)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Nom du Client *</label>
                  <input
                    type="text"
                    required
                    value={mClientName}
                    onChange={(e) => setMClientName(e.target.value)}
                    placeholder="Ahmed Ben Ali"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Numéro Téléphone *</label>
                  <input
                    type="tel"
                    required
                    value={mClientPhone}
                    onChange={(e) => setMClientPhone(e.target.value)}
                    placeholder="20 123 456"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Ville</label>
                  <input
                    type="text"
                    value={mClientCity}
                    onChange={(e) => setMClientCity(e.target.value)}
                    placeholder="Tunis, Sousse..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Quantité</label>
                  <input
                    type="number"
                    min="1"
                    value={mQty}
                    onChange={(e) => setMQty(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Notes / Demande particulière</label>
                <textarea
                  rows={2}
                  value={mNotes}
                  onChange={(e) => setMNotes(e.target.value)}
                  placeholder="Couleur, personnalisation..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowManualOrderModal(false)}
                  className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Enregistrer la Commande
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
