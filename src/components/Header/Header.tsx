import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import logo from '../../assets/logo.svg';
import Socials from '../Socials/Socials';
import MenuNavigation from './MenuNavigation/MenuNavigation';
import Menugender from './MenuGender/MenuGender';

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return <header className={styles.header}>
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <Link to="/" aria-label="Advolatum — главная" onClick={() => setOpen(false)}><img src={logo} alt="Advolatum" width={124} height={30} className={styles.image} /></Link>
        <div className={styles.desktopNav}><MenuNavigation /></div>
        <div className={styles.desktopSocials}><Socials /></div>
        <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setOpen((value) => !value)}>{open ? '✕' : '☰'}</button>
      </div>
      <div className={styles.lowerRow}>
        <div className={styles.gender}><Menugender /></div>
        <div className={styles.tabletSocials}><Socials /></div>
      </div>
      <div id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ''}`} aria-hidden={!open}>
        <MenuNavigation onNavigate={() => setOpen(false)} />
        <Link to="/catalog" onClick={() => setOpen(false)}>Каталог</Link>
        <div className={styles.mobileSocials}><Socials /></div>
      </div>
    </div>
  </header>;
}
