import business from '../data/business.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className={`section-anchor ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">What We Haul</span>
          <h2 className={styles.title}>Services on the route</h2>
        </div>

        <div className={styles.grid}>
          {business.services.map((service, i) => (
            <div key={service.title} className={styles.card}>
              <span className={styles.tag}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardCopy}>{service.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
