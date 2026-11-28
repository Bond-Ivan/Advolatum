import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../shop/useCart';
import { cartTotals, itemKey, MAX_QUANTITY } from '../../../shop/cartLogic';
import { formatPrice, getProduct } from '../../../shop/products';
import { emptyOrderFields, submitOrder, validateOrder, type OrderErrors, type OrderFields } from '../../../shop/order';
import styles from './Basket.module.css';

const DRAFT_KEY = 'advolatum-order-draft';
function readDraft(): OrderFields {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return emptyOrderFields;
    const value = saved as Record<string, unknown>;
    return {
      ...emptyOrderFields,
      ...Object.fromEntries(Object.keys(emptyOrderFields).filter((key) => typeof value[key] === 'string' && key !== 'payment').map((key) => [key, value[key]])),
      payment: value.payment === 'online-request' ? 'online-request' : 'on-delivery',
      consent: false,
    };
  } catch { return emptyOrderFields; }
}

const fields: { key: keyof OrderFields; label: string; autocomplete?: string; type?: string; required?: boolean }[] = [
  { key: 'surname', label: 'Фамилия', autocomplete: 'family-name', required: true },
  { key: 'name', label: 'Имя', autocomplete: 'given-name', required: true },
  { key: 'patronymic', label: 'Отчество (если есть)', autocomplete: 'additional-name' },
  { key: 'email', label: 'Email для связи', autocomplete: 'email', type: 'email', required: true },
  { key: 'phone', label: 'Контактный телефон', autocomplete: 'tel', type: 'tel', required: true },
  { key: 'city', label: 'Город', autocomplete: 'address-level2', required: true },
  { key: 'street', label: 'Улица', autocomplete: 'address-line1', required: true },
  { key: 'house', label: 'Дом', required: true },
  { key: 'apartment', label: 'Квартира / офис' },
];

export default function Basket() {
  const cart = useCart();
  const totals = cartTotals(cart.items);
  const [form, setForm] = useState<OrderFields>(readDraft);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const sending = useRef(false);
  const reference = useRef(crypto.randomUUID().slice(0, 8).toUpperCase());

  useEffect(() => { if (status !== 'success') sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form)); }, [form, status]);
  function update<K extends keyof OrderFields>(key: K, value: OrderFields[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (status === 'error') setStatus('idle');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || status === 'success') return;
    const nextErrors = validateOrder(form, cart.items);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFeedback('Проверьте выделенные поля и корзину.');
      setStatus('error');
      return;
    }
    sending.current = true;
    setStatus('sending');
    setFeedback('Отправляем заказ…');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      await submitOrder(reference.current, form, cart.items, controller.signal);
      setConfirmation(reference.current);
      setFeedback(`Заявка № ${reference.current} отправлена. Мы свяжемся с вами для подтверждения наличия, цвета и оплаты.`);
      setStatus('success');
      sessionStorage.removeItem(DRAFT_KEY);
      cart.clear();
    } catch (error) {
      setStatus('error');
      setFeedback(error instanceof Error && error.name !== 'AbortError' ? error.message : 'Не удалось получить ответ сервиса. Проверьте соединение и попробуйте ещё раз. Корзина сохранена.');
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  return <main className={styles.basket}>
    <div className={styles.container}>
      <h1 className={styles.heading}>Корзина</h1>
      {confirmation ? <div className={styles.confirmation} role="status"><h2>Заказ отправлен</h2><p>{feedback}</p><Link to="/catalog">Вернуться в каталог</Link></div> : <div className={`${styles.wrapper} ${!cart.items.length ? styles.emptyState : ''}`}>
        <section className={styles.cartSection} aria-label="Товары в корзине">
          {cart.items.length ? <ul className={styles.list}>{cart.items.map((item) => {
            const product = getProduct(item.productId);
            if (!product) return null;
            const key = itemKey(item);
            return <li key={key} className={styles.item}>
              <Link to={`/product/${product.id}`}><img src={product.image} alt={product.title} className={styles.itemImage} /></Link>
              <div className={styles.itemInfo}>
                <h2><Link to={`/product/${product.id}`}>{product.title}</Link></h2>
                <p>Размер: {item.size} · Цвет: {item.color}</p>
                <div className={styles.itemActions}>
                  <button type="button" aria-label={`Уменьшить количество: ${product.title}`} disabled={status === 'sending'} onClick={() => cart.changeQuantity(key, item.quantity - 1)}>−</button>
                  <span aria-label={`Количество: ${item.quantity}`}>{item.quantity}</span>
                  <button type="button" aria-label={`Увеличить количество: ${product.title}`} disabled={status === 'sending' || item.quantity >= MAX_QUANTITY} onClick={() => cart.changeQuantity(key, item.quantity + 1)}>+</button>
                  <button type="button" className={styles.remove} disabled={status === 'sending'} onClick={() => cart.remove(key)}>Удалить</button>
                </div>
                <p>{formatPrice(product.price * item.quantity)}</p>
              </div>
            </li>;
          })}</ul> : <div className={styles.empty}><p>Корзина пуста.</p><Link to="/catalog">Перейти в каталог</Link></div>}
          {cart.items.length > 0 && <div className={styles.totals}>
            <p>Товары: {formatPrice(totals.subtotal)}</p>
            <p>Доставка: {formatPrice(totals.delivery)}</p>
            <strong>Итого: {formatPrice(totals.total)}</strong>
          </div>}
        </section>
        {cart.items.length > 0 && <section className={styles.checkout} aria-label="Оформление заказа">
          <h2>Оформление заказа</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>{fields.map(({ key, label, type, autocomplete, required }) => <label key={key} className={styles.field}>
              <span>{label}{required && ' *'}</span>
              <input name={key} type={type ?? 'text'} autoComplete={autocomplete} value={String(form[key])} onChange={(event) => update(key, event.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} disabled={status === 'sending'} />
              {errors[key] && <small id={`${key}-error`} className={styles.error}>{errors[key]}</small>}
            </label>)}</div>
            <fieldset className={styles.payment}>
              <legend>Способ оплаты</legend>
              <label><input type="radio" name="payment" value="on-delivery" checked={form.payment === 'on-delivery'} onChange={() => update('payment', 'on-delivery')} disabled={status === 'sending'} /> При получении</label>
              <label><input type="radio" name="payment" value="online-request" checked={form.payment === 'online-request'} onChange={() => update('payment', 'online-request')} disabled={status === 'sending'} /> Онлайн после согласования</label>
              <p>На сайте оплата не списывается. Вы выбираете предпочтительный способ для заявки.</p>
            </fieldset>
            {errors.payment && <small className={styles.error}>{errors.payment}</small>}
            <label className={styles.consent}><input type="checkbox" checked={form.consent} onChange={(event) => update('consent', event.target.checked)} disabled={status === 'sending'} /> Согласен на обработку данных заказа. <Link to="/documentation" target="_blank">Подробнее</Link></label>
            {errors.consent && <small className={styles.error}>{errors.consent}</small>}
            {errors.cart && <small className={styles.error}>{errors.cart}</small>}
            {feedback && <p role={status === 'error' ? 'alert' : 'status'} className={status === 'error' ? styles.error : styles.feedback}>{feedback}</p>}
            <button type="submit" className={styles.submit} disabled={!cart.items.length || status === 'sending'}>{status === 'sending' ? 'Отправляем…' : 'Отправить заказ'}</button>
          </form>
        </section>}
      </div>}
    </div>
  </main>;
}
