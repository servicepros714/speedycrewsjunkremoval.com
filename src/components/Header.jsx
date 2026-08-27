import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="/" className={styles.brand}>
          <img src={business.logo} alt={business.name} className={styles.logo} />
        </a>

        <nav className={styles.nav}>
          {business.nav.map((item) => (
            <a key={item.label} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={business.phoneHref} className={styles.phone}>
            {business.phone}
          </a>
          <Link to="/get-estimate" className={styles.cta}>
            Get Free Estimate
          </Link>
        </div>

        <button
          className={styles.burger}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {business.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={styles.mobileNavLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href={business.phoneHref} className={styles.mobilePhone}>
            Call {business.phone}
          </a>
          <Link to="/get-estimate" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
            Get Free Estimate
          </Link>
        </div>
      )}
    </header>
  );
}
