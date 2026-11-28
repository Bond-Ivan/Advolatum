import { getProduct, type ColorName } from './products';

export type CartItem = {
  productId: number;
  size: string;
  color: ColorName;
  quantity: number;
};

export const DELIVERY_PRICE = 500;
export const MAX_QUANTITY = 99;
export const itemKey = (item: Pick<CartItem, 'productId' | 'size' | 'color'>) =>
  `${item.productId}:${item.size}:${item.color}`;

export function sanitizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const result = new Map<string, CartItem>();
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;
    const id = Number(item.productId ?? item.id);
    const product = getProduct(id);
    if (!product) continue;
    const size = typeof item.size === 'string' && product.sizes.includes(item.size)
      ? item.size : product.sizes.includes('M') ? 'M' : product.sizes[0];
    const color = typeof item.color === 'string' && product.colors.includes(item.color as ColorName)
      ? item.color as ColorName : product.colors[0];
    const count = Number(item.quantity ?? item.count);
    if (!Number.isInteger(count) || count < 1) continue;
    const key = itemKey({ productId: id, size, color });
    const previous = result.get(key);
    result.set(key, { productId: id, size, color, quantity: Math.min(MAX_QUANTITY, (previous?.quantity ?? 0) + count) });
  }
  return [...result.values()];
}

export function addItem(cart: CartItem[], item: Omit<CartItem, 'quantity'>): CartItem[] {
  const key = itemKey(item);
  const existing = cart.find((entry) => itemKey(entry) === key);
  if (existing) return cart.map((entry) => itemKey(entry) === key
    ? { ...entry, quantity: Math.min(MAX_QUANTITY, entry.quantity + 1) } : entry);
  return [...cart, { ...item, quantity: 1 }];
}

export function setQuantity(cart: CartItem[], key: string, quantity: number): CartItem[] {
  if (!Number.isInteger(quantity)) return cart;
  if (quantity <= 0) return cart.filter((item) => itemKey(item) !== key);
  return cart.map((item) => itemKey(item) === key
    ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) } : item);
}

export function cartTotals(cart: CartItem[]) {
  const subtotal = cart.reduce((sum, item) => sum + (getProduct(item.productId)?.price ?? 0) * item.quantity, 0);
  return { subtotal, delivery: cart.length ? DELIVERY_PRICE : 0, total: subtotal + (cart.length ? DELIVERY_PRICE : 0), count: cart.reduce((sum, item) => sum + item.quantity, 0) };
}
