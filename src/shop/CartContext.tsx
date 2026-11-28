import { useEffect, useState, type ReactNode } from 'react';
import { addItem, itemKey, sanitizeCart, setQuantity, type CartItem } from './cartLogic';
import { CartContext, type CartContextValue } from './cartContextValue';

const STORAGE_KEY = 'advolatum-cart-v2';

function readCart(): CartItem[] {
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    return sanitizeCart(JSON.parse(current ?? localStorage.getItem('basket') ?? '[]'));
  } catch { return []; }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(readCart);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }, [items]);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setItems(readCart());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const value: CartContextValue = {
    items,
    add: (item) => setItems((current) => addItem(current, item)),
    changeQuantity: (key, quantity) => setItems((current) => setQuantity(current, key, quantity)),
    remove: (key) => setItems((current) => current.filter((item) => itemKey(item) !== key)),
    clear: () => setItems([]),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
