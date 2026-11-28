import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';
import type { Product } from '../../shop/products';
import { formatPrice } from '../../shop/products';

function ProductCard({ product, type }: { product: Product; type?: 'catalogCard' | 'actualCard' }) {
  const detailUrl = `/product/${product.id}`;
  return <li className={type === 'catalogCard' ? styles.catalogItem : styles.actualItem}>
    <article className={styles.innerCard}>
      <Link to={detailUrl} aria-label={`Подробнее: ${product.title}`}><img src={product.image} alt={product.title} className={styles.image} loading="lazy" /></Link>
      <h3 className={type === 'catalogCard' ? styles.catalogTitle : styles.actualTitle}><Link to={detailUrl}>{product.title}</Link></h3>
      <div className={styles.box}>
        <span className={type === 'catalogCard' ? styles.catalogPrice : styles.actualPrice}>{formatPrice(product.price)}</span>
        <Link className={type === 'catalogCard' ? styles.catalogButton : styles.actualButton} to={detailUrl}>Подробнее</Link>
      </div>
    </article>
  </li>;
}

export default ProductCard;
