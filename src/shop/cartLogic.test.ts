import { describe, expect, it } from 'vitest';
import { addItem, cartTotals, itemKey, sanitizeCart, setQuantity } from './cartLogic';

describe('cart logic', () => {
  const blackM = { productId: 3, size: 'M', color: 'Чёрный' as const };
  const whiteM = { productId: 3, size: 'M', color: 'Белый' as const };

  it('keeps variants separate and caps quantity', () => {
    const cart = addItem(addItem([], blackM), whiteM);
    expect(cart).toHaveLength(2);
    expect(addItem(cart, blackM)[0].quantity).toBe(2);
    expect(setQuantity(cart, itemKey(blackM), 150)[0].quantity).toBe(99);
  });

  it('calculates product, delivery and total prices after edits', () => {
    const cart = setQuantity(addItem([], blackM), itemKey(blackM), 2);
    expect(cartTotals(cart)).toEqual({ subtotal: 10360, delivery: 500, total: 10860, count: 2 });
    expect(cartTotals(setQuantity(cart, itemKey(blackM), 0))).toEqual({ subtotal: 0, delivery: 0, total: 0, count: 0 });
  });

  it('recovers valid legacy items and ignores corrupted storage data', () => {
    expect(sanitizeCart(null)).toEqual([]);
    expect(sanitizeCart([{ id: 3, count: 2, price: '1' }, { id: 999, count: 1 }, { id: 2, count: -1 }])).toEqual([
      { ...blackM, quantity: 2 },
    ]);
  });
});
