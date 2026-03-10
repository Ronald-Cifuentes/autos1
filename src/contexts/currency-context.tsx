'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CURRENCIES, formatPrice as formatPriceUtil, getDefaultCurrency, type Currency } from '@/lib/currency';

const STORAGE_KEY = 'autopremium_currency';

function getStoredCurrency(): Currency | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && CURRENCIES.includes(stored as Currency)) return stored as Currency;
  } catch {
    // ignore
  }
  return null;
}

function setStoredCurrency(currency: Currency) {
  try {
    localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // ignore
  }
}

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (price: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => getStoredCurrency() ?? getDefaultCurrency());

  useEffect(() => {
    const stored = getStoredCurrency();
    if (stored) setCurrencyState(stored);
    else setCurrencyState(getDefaultCurrency());
  }, []);

  const setCurrency = useCallback((newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    setStoredCurrency(newCurrency);
  }, []);

  const formatPrice = useCallback(
    (price: number) => formatPriceUtil(price, currency),
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
