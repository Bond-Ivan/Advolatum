import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { colors, formatPrice, getProduct, type ColorName } from '../../../shop/products';
import { useCart } from '../../../shop/useCart';
import styles from './ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams();
  const product = getProduct(Number(id));
  const [size, setSize] = useState('');
  const [color, setColor] = useState<ColorName>('Чёрный');
  const [added, setAdded] = useState(false);
  const cart = useCart();

  if (!product) return <main className={styles.page}><h1>Товар не найден</h1><Link to="/catalog">Вернуться в каталог</Link></main>;
  const selectSize = (value: string) => { setSize(value); setAdded(false); };
  const selectColor = (value: ColorName) => { setColor(value); setAdded(false); };

  return <main className={styles.page}>
    <div className={styles.container}>
      <Link to="/catalog" className={styles.back}>← Каталог</Link>
      <div className={styles.layout}>
        <img className={styles.image} src={product.image} alt={product.title} />
        <div className={styles.details}>
          <p className={styles.kicker}>Коллекция «Соцветие» · {product.category}</p>
          <h1>{product.title}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <p className={styles.description}>{product.description}</p>
          <fieldset className={styles.fieldset}>
            <legend>Размер</legend>
            <div className={styles.options}>{product.sizes.map((option) => <button key={option} type="button" className={`${styles.option} ${size === option ? styles.active : ''}`} aria-pressed={size === option} onClick={() => selectSize(option)}>{option}</button>)}</div>
          </fieldset>
          <fieldset className={styles.fieldset}>
            <legend>Цвет</legend>
            <div className={styles.options}>{colors.filter((option) => product.colors.includes(option.name)).map((option) => <button key={option.name} type="button" className={`${styles.colorOption} ${color === option.name ? styles.active : ''}`} aria-label={option.name} aria-pressed={color === option.name} title={option.name} onClick={() => selectColor(option.name)}><span style={{ background: option.value }} /></button>)}</div>
            <p className={styles.selection}>Выбран: {color}</p>
          </fieldset>
          <button className={styles.addButton} type="button" onClick={() => {
            if (!size) return;
            cart.add({ productId: product.id, size, color });
            setAdded(true);
          }}>Добавить в корзину</button>
          {!size && <p className={styles.hint}>Выберите размер перед добавлением.</p>}
          {added && <p className={styles.success} role="status">Товар добавлен. <Link to="/basket">Перейти в корзину</Link></p>}
          <p className={styles.note}>Доставка: 500 ₽. Итоговую стоимость заказа вы увидите в корзине. Оплата обсуждается после подтверждения заявки.</p>
        </div>
      </div>
    </div>
  </main>;
}
