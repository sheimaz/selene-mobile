import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { demoWishlist } from '@/data/demo';
import type { Product, WishlistEntry } from '@/domain/types';

const STORAGE_KEY = 'selene.wishlist.v1';

type WishlistContextValue = {
  entries: WishlistEntry[];
  isSaved: (productId: string) => boolean;
  toggle: (product: Product) => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<WishlistEntry[]>(demoWishlist);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setEntries(parsed as WishlistEntry[]);
      })
      .catch(() => {});
  }, []);

  const toggle = useCallback((product: Product) => {
    setEntries((current) => {
      const next = current.some((e) => e.productId === product.id)
        ? current.filter((e) => e.productId !== product.id)
        : [...current, { productId: product.id, addedAt: new Date().toISOString(), priceAtSave: product.price }];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<WishlistContextValue>(
    () => ({ entries, isSaved: (id) => entries.some((e) => e.productId === id), toggle }),
    [entries, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
