import { cartTotals, type CartItem } from './cartLogic';
import { getProduct } from './products';

export type OrderFields = {
  surname: string;
  name: string;
  patronymic: string;
  email: string;
  phone: string;
  city: string;
  street: string;
  house: string;
  apartment: string;
  payment: 'on-delivery' | 'online-request';
  consent: boolean;
};

export const emptyOrderFields: OrderFields = {
  surname: '', name: '', patronymic: '', email: '', phone: '', city: '', street: '', house: '', apartment: '', payment: 'on-delivery', consent: false,
};

export type OrderErrors = Partial<Record<keyof OrderFields | 'cart', string>>;

export function validateOrder(fields: OrderFields, items: CartItem[]): OrderErrors {
  const errors: OrderErrors = {};
  if (!items.length) errors.cart = 'Добавьте товар в корзину.';
  for (const key of ['surname', 'name', 'city', 'street', 'house'] as const) {
    if (!fields[key].trim()) errors[key] = 'Заполните поле.';
  }
  const limits = { surname: 80, name: 80, patronymic: 80, email: 254, phone: 30, city: 120, street: 160, house: 30, apartment: 40 } as const;
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (fields[key].trim().length > limits[key]) errors[key] = `Не более ${limits[key]} символов.`;
    if (/[<>]/.test(fields[key]) || [...fields[key]].some((character) => character.charCodeAt(0) < 32)) errors[key] = 'Уберите недопустимые символы.';
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Укажите корректный email.';
  const digits = fields.phone.replace(/\D/g, '');
  if (!errors.phone && (digits.length < 10 || digits.length > 15)) errors.phone = 'Укажите номер телефона с кодом страны.';
  if (fields.payment !== 'on-delivery' && fields.payment !== 'online-request') errors.payment = 'Выберите способ оплаты.';
  if (!fields.consent) errors.consent = 'Нужно согласие на обработку данных заказа.';
  return errors;
}

export function orderMessage(reference: string, fields: OrderFields, items: CartItem[]) {
  const totals = cartTotals(items);
  const lines = items.map((item) => {
    const product = getProduct(item.productId);
    return `${product?.title ?? `Товар #${item.productId}`} (#${item.productId}), размер: ${item.size}, цвет: ${item.color}, ${item.quantity} шт. × ${product?.price ?? 0} ₽ = ${(product?.price ?? 0) * item.quantity} ₽`;
  });
  return [
    `Заявка Advolatum № ${reference}`,
    `Покупатель: ${fields.surname.trim()} ${fields.name.trim()} ${fields.patronymic.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Телефон: ${fields.phone.trim()}`,
    `Адрес: ${fields.city.trim()}, ${fields.street.trim()}, дом ${fields.house.trim()}, квартира/офис ${fields.apartment.trim() || '—'}`,
    `Способ оплаты: ${fields.payment === 'on-delivery' ? 'При получении' : 'Онлайн, после согласования'}`,
    'Товары:', ...lines,
    `Товары: ${totals.subtotal} ₽`, `Доставка: ${totals.delivery} ₽`, `Итого: ${totals.total} ₽`,
  ].join('\n');
}

export async function submitOrder(reference: string, fields: OrderFields, items: CartItem[], signal?: AbortSignal) {
  const response = await fetch('https://formspree.io/f/mjywdkqe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `Новый заказ Advolatum № ${reference}`,
      _replyto: fields.email.trim(),
      email: fields.email.trim(),
      name: `${fields.name.trim()} ${fields.surname.trim()}`,
      source: 'Advolatum',
      order_reference: reference,
      message: orderMessage(reference, fields, items),
    }),
    signal,
  });
  if (!response.ok) throw new Error(response.status === 429 ? 'Сервис перегружен. Попробуйте позже.' : `Ошибка отправки (${response.status}). Попробуйте ещё раз.`);
  const data: unknown = await response.json().catch(() => null);
  if (data && typeof data === 'object' && 'ok' in data && data.ok === false) throw new Error('Сервис не принял заказ. Попробуйте ещё раз.');
}
