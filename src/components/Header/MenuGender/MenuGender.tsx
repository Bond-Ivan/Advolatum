import { Link } from 'react-router-dom';
import styles from './MenuGender.module.css';

export default function MenuGender() {
  return <nav aria-label="Категории покупателей"><ul className={styles.list}>
    <li><Link to="/catalog" className={styles.link}>Девушкам</Link></li>
    <li><Link to="/catalog" className={styles.link}>Мужчинам</Link></li>
    <li><Link to="/catalog" className={styles.link}>Унисекс</Link></li>
  </ul></nav>;
}
