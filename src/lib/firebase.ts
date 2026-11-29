import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc, 
  getDocs, 
  onSnapshot,
  query,
  orderBy
} from 'firebase/firestore';
import type { Product, Order, Partner } from './types';
import initialProducts from '@/data/products.json';
import initialPartners from '@/data/partners.json';
import initialOrders from '@/data/orders.json';

const firebaseConfig = {
  apiKey: "AIzaSyBu2Mfv7nKNVyjI9ltopJnDzEDOHC7nX_0",
  authDomain: "dcraft-9aa3d.firebaseapp.com",
  projectId: "dcraft-9aa3d",
  storageBucket: "dcraft-9aa3d.firebasestorage.app",
  messagingSenderId: "347480331200",
  appId: "1:347480331200:web:20787545322ddc8a72ae25",
  measurementId: "G-JHMD784EEF"
};

// Initialize Firebase safely for SSR
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = typeof window !== 'undefined' ? getFirestore(app) : null;

// ================= PRODUCTS =================
export function subscribeProducts(callback: (products: Product[]) => void) {
  if (!db) {
    callback(initialProducts as Product[]);
    return () => {};
  }
  const q = collection(db, 'products');
  return onSnapshot(q, (snapshot) => {
    if (!snapshot.empty) {
      const items: Product[] = [];
      snapshot.forEach(docSnap => {
        items.push({ id: docSnap.id, ...docSnap.data() } as Product);
      });
      callback(items);
    } else {
      callback(initialProducts as Product[]);
    }
  }, (err) => {
    console.warn('Firestore products listener error, using local fallback:', err);
    callback(initialProducts as Product[]);
  });
}

export async function saveProduct(product: Product) {
  if (!db) return;
  const docRef = doc(db, 'products', product.id);
  await setDoc(docRef, { ...product }, { merge: true });
}

export async function deleteProduct(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, 'products', id));
}

// ================= ORDERS =================
export function subscribeOrders(callback: (orders: Order[]) => void) {
  if (!db) {
    callback((initialOrders as unknown) as Order[]);
    return () => {};
  }
  const q = query(collection(db, 'orders'), orderBy('date', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const items: Order[] = [];
    snapshot.forEach(docSnap => {
      items.push({ id: docSnap.id, ...docSnap.data() } as Order);
    });
    callback(items);
  }, () => {
    // Fallback if orderBy index is missing
    const simpleQ = collection(db, 'orders');
    return onSnapshot(simpleQ, (snap) => {
      const items: Order[] = [];
      snap.forEach(docSnap => {
        items.push({ id: docSnap.id, ...docSnap.data() } as Order);
      });
      items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      callback(items);
    });
  });
}

export async function saveOrder(order: Order) {
  if (!db) return;
  const docRef = doc(db, 'orders', order.id);
  await setDoc(docRef, { ...order }, { merge: true });
}

export async function updateOrderStatus(id: string, status: Order['status']) {
  if (!db) return;
  const docRef = doc(db, 'orders', id);
  await updateDoc(docRef, { status });
}

export async function deleteOrder(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, 'orders', id));
}

// ================= PARTNERS =================
export function subscribePartners(callback: (partners: Partner[]) => void) {
  if (!db) {
    callback(initialPartners as Partner[]);
    return () => {};
  }
  const q = collection(db, 'partners');
  return onSnapshot(q, (snapshot) => {
    if (!snapshot.empty) {
      const items: Partner[] = [];
      snapshot.forEach(docSnap => {
        items.push({ id: docSnap.id, ...docSnap.data() } as Partner);
      });
      callback(items);
    } else {
      callback(initialPartners as Partner[]);
    }
  }, (err) => {
    console.warn('Firestore partners listener error, using local fallback:', err);
    callback(initialPartners as Partner[]);
  });
}

export async function savePartner(partner: Partner) {
  if (!db) return;
  const docRef = doc(db, 'partners', partner.id);
  await setDoc(docRef, { ...partner }, { merge: true });
}

export async function deletePartner(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, 'partners', id));
}
