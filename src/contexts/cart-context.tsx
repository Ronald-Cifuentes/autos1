'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Vehicle } from '@/types/database';

const CART_STORAGE_KEY = 'autopremium_cart';

interface CartItem {
  vehicle: Vehicle;
  addedAt: string;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (vehicle: Vehicle) => void;
  removeItem: (vehicleId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function vehicleToStorage(v: Vehicle) {
  return { vehicle: v, addedAt: new Date().toISOString() };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        setItems(Array.isArray(parsed) ? parsed : []);
      }
    } catch {
      setItems([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((vehicle: Vehicle) => {
    setItems((prev) => {
      if (prev.some((i) => i.vehicle.id === vehicle.id)) return prev;
      return [...prev, vehicleToStorage(vehicle)];
    });
  }, []);

  const removeItem = useCallback((vehicleId: string) => {
    setItems((prev) => prev.filter((i) => i.vehicle.id !== vehicleId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.length;
  const totalAmount = items.reduce((sum, i) => sum + i.vehicle.price, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, totalItems, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
