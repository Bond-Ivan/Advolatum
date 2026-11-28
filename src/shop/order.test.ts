import { afterEach, describe, expect, it, vi } from 'vitest';
import { emptyOrderFields, orderMessage, submitOrder, validateOrder, type OrderFields } from './order';

const valid: OrderFields = {
  ...emptyOrderFields,
  surname: 'Тестов', name: 'Иван', email: 'qa@example.invalid', phone: '+79990000000',
  city: 'Москва', street: 'Тестовая', house: '1', consent: true,
};
const items = [{ productId: 3, size: 'L', color: 'Белый' as const, quantity: 2 }];

describe('checkout', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('rejects empty cart and invalid contact fields', () => {
    const errors = validateOrder(emptyOrderFields, []);
    expect(errors.cart).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.consent).toBeTruthy();
    expect(validateOrder(valid, items)).toEqual({});
  });

  it('checks optional fields and input limits', () => {
    const errors = validateOrder({ ...valid, surname: 'А'.repeat(81), patronymic: '<script>', house: '1\n2', payment: 'unknown' as OrderFields['payment'] }, items);
    expect(errors.surname).toContain('80');
    expect(errors.patronymic).toContain('недопустимые');
    expect(errors.house).toContain('недопустимые');
    expect(errors.payment).toBeTruthy();
  });

  it('includes selected variant, quantities and total in message', () => {
    const message = orderMessage('TEST-1', valid, items);
    expect(message).toContain('размер: L, цвет: Белый, 2 шт.');
    expect(message).toContain('Итого: 10860 ₽');
  });

  it('reports a failed Formspree response instead of success', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(submitOrder('TEST-1', valid, items)).rejects.toThrow('Ошибка отправки (503)');
  });

  it('accepts only a successful service response', async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    vi.stubGlobal('fetch', fetch);
    await expect(submitOrder('TEST-1', valid, items)).resolves.toBeUndefined();
    expect(JSON.parse(fetch.mock.calls[0][1].body).message).toContain('Итого: 10860 ₽');
  });
});
