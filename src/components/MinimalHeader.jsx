import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './MinimalHeader.module.css';

export default function MinimalHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          <img src={business.logo} alt={business.name} className={styles.logo} />
        </Link>
        <a href={business.phoneHref} className={styles.phone}>
          {business.phone}
        </a>
      </div>
    </header>
  );
}
