import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styles from './Catalog.module.css';
import ProductCard from '../../ProductCard/ProductCard';
import Contacts from '../../Contacts/Contacts';
import CardTypeEnum from '../../../shared/enums/cataogCardsEnum';
import { colors, products, type ColorName } from '../../../shop/products';

const categories: { label: string; value: CardTypeEnum }[] = [
  { label: 'Плащи', value: CardTypeEnum.CLOACK },
  { label: 'Футболки', value: CardTypeEnum.TSHIRT },
  { label: 'Кофты', value: CardTypeEnum.CARDIGAN },
  { label: 'Комбинезоны', value: CardTypeEnum.OVERALL },
  { label: 'Кепки и панамы', value: CardTypeEnum.HEADDRESS },
  { label: 'Сумки', value: CardTypeEnum.BAG },
];

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [shown, setShown] = useState(8);
  const category = categories.find(({ value }) => value === params.get('category'))?.value;
  const color = colors.find(({ name }) => name === params.get('color'))?.name;
  const filtered = products.filter((product) => (!category || product.category === category) && (!color || product.colors.includes(color)));
  const setFilter = (key: 'category' | 'color', value?: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
    setShown(8);
  };

  return <main>
    <section>
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <aside className={styles.filters} aria-label="Фильтры каталога">
            <h1 className={styles.filterTitle}>Каталог</h1>
            <button type="button" className={styles.filterButton} aria-pressed={!category} onClick={() => setFilter('category')}>Все</button>
            {categories.map(({ label, value }) => <button key={value} type="button" className={styles.filterButton} aria-pressed={category === value} onClick={() => setFilter('category', value)}>{label}</button>)}
            <div className={styles.colors} aria-label="Цвет">
              <button type="button" aria-label="Все цвета" aria-pressed={!color} title="Все цвета" className={styles.colorButton} onClick={() => setFilter('color')}>×</button>
              {colors.map(({ name, value }) => <button key={name} type="button" aria-label={name} aria-pressed={color === name} title={name} className={styles.colorButton} onClick={() => setFilter('color', name as ColorName)}><span style={{ background: value }} /></button>)}
            </div>
          </aside>
          <div className={styles.results}>
            <p className={styles.count}>Товаров: {filtered.length}</p>
            {filtered.length ? <ul className={styles.grid}>{filtered.slice(0, shown).map((product) => <ProductCard key={product.id} product={product} type="catalogCard" />)}</ul> : <p className={styles.empty}>Товаров с такими параметрами нет.</p>}
            {shown < filtered.length && <button type="button" className={styles.more} onClick={() => setShown((current) => current + 8)}>Смотреть больше</button>}
          </div>
        </div>
      </div>
    </section>
    <Contacts />
  </main>;
}
