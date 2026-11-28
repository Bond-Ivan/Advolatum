import { NavLink } from 'react-router-dom';
import { useCart } from '../../../shop/useCart';
import { cartTotals } from '../../../shop/cartLogic';
import styles from './MenuNavigation.module.css';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/collection', label: 'Коллекции' },
  { to: '/aboutUs', label: 'О нас' },
  { to: '/contacts', label: 'Контакты' },
  { to: '/basket', label: 'Корзина' },
];

export default function MenuNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const { items } = useCart();
  const count = cartTotals(items).count;
  return <nav className={styles.navigation} aria-label="Главное меню"><ul className={styles.list}>{links.map(({ to, label }) =>
    <li key={to} className={styles.item}><NavLink to={to} end={to === '/'} onClick={onNavigate} className={styles.link}>{label}</NavLink>{to === '/basket' && count > 0 && <span className={styles.count}>{count}</span>}</li>
  )}</ul></nav>;
}
