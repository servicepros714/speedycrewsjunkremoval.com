import business from '../data/business.js';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Why Speedy Crews</span>
          <h2 className={styles.title}>Built to move quicker than the rest</h2>
        </div>

        <div className={styles.grid}>
          {business.whyChooseUs.map((item) => (
            <div key={item.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardCopy}>{item.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
