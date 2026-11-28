import { createContext } from 'react';
import type { CartItem } from './cartLogic';

export type CartContextValue = {
  items: CartItem[];
  add: (item: Omit<CartItem, 'quantity'>) => void;
  changeQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);
