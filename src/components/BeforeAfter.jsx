import business from '../data/business.js';
import styles from './BeforeAfter.module.css';

export default function BeforeAfter() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Proof On The Route</span>
          <h2 className={styles.title}>Before &amp; after</h2>
        </div>

        <div className={styles.row}>
          {business.beforeAfter.map((pair) => (
            <div key={pair.label} className={styles.pair}>
              <div className={styles.imgs}>
                <div className={styles.imgBox}>
                  <span className={styles.imgTag}>Before</span>
                  <img src={pair.before} alt={`${pair.label} before`} loading="lazy" />
                </div>
                <div className={styles.imgBox}>
                  <span className={`${styles.imgTag} ${styles.after}`}>After</span>
                  <img src={pair.after} alt={`${pair.label} after`} loading="lazy" />
                </div>
              </div>
              <p className={styles.label}>{pair.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
