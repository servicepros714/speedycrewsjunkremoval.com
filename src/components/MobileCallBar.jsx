import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './MobileCallBar.module.css';

export default function MobileCallBar() {
  return (
    <div className={styles.bar}>
      <a href={business.phoneHref} className={styles.call}>
        Call {business.phone}
      </a>
      <Link to="/get-estimate" className={styles.estimate}>
        Free Estimate
      </Link>
    </div>
  );
}
