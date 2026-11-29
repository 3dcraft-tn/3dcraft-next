export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  desc?: string;
  image?: string;
  badge?: string;
  stock?: number;
  inStock?: boolean;
  featured?: boolean;
  created?: string;
}

export interface Order {
  id: string;
  date: string;
  clientName?: string;
  customerName?: string;
  clientPhone?: string;
  customerPhone?: string;
  clientAddress?: string;
  customerAddress?: string;
  clientCity?: string;
  productId?: string;
  productName: string;
  productPrice?: number;
  productCategory?: string;
  qty?: number;
  quantity?: number;
  total?: number;
  totalPrice?: string | number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | string;
  notes?: string;
  customerNotes?: string;
  type?: 'online' | 'manual' | 'whatsapp';
}

export interface Partner {
  id: string;
  name: string;
  category?: string;
  logo: string;
  url?: string;
  active?: boolean;
}

export interface CategoryInfo {
  id: string;
  name: string;
  icon: string;
  desc: string;
}

export const CATEGORIES: Record<string, CategoryInfo> = {
  'home-decor': { id: 'home-decor', name: 'Décoration Maison', icon: '🏠', desc: 'Vases géométriques, lampes et serre-livres' },
  'gaming': { id: 'gaming', name: 'Gaming Setup', icon: '🎮', desc: 'Supports de manettes, casques et passe-câbles' },
  'anime': { id: 'anime', name: 'Anime & Figurines', icon: '⚔️', desc: 'Statues de personnages et objets de collection' },
  'toys': { id: 'toys', name: 'Jouets & Gadgets', icon: '🧸', desc: 'Créations articulées, flexi-rex et puzzles' },
  'accessories': { id: 'accessories', name: 'Accessoires', icon: '🎧', desc: 'Supports smartphones, range-câbles et boîtiers' },
  'tools': { id: 'tools', name: 'Outils & Atelier', icon: '🔧', desc: "Rangements d'embouts, gabarits et organiseurs" },
  'gifts': { id: 'gifts', name: 'Idées Cadeaux', icon: '🎁', desc: 'Lithophanies photo, boîtes secrètes personnalisées' },
  'keychains': { id: 'keychains', name: 'Porte-clés Custom', icon: '🔑', desc: 'Prénoms bicolores, logos de voiture et plaques' },
};
