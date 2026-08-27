import business from '../data/business.js';
import styles from './TrustBar.module.css';

export default function TrustBar() {
  return (
    <div className={styles.bar}>
      <div className={`container ${styles.row}`}>
        {business.trustBar.map((item) => (
          <div key={item} className={styles.item}>
            <span className={styles.dot} />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
