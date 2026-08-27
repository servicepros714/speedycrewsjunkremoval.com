import business from '../data/business.js';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">Get In Touch</span>
        <h1 className={styles.title}>Contact {business.shortName}</h1>
        <p className={styles.copy}>
          Call the dispatch line directly, or head to our estimate form for a free, no-obligation quote.
        </p>
        <div className={styles.details}>
          <a href={business.phoneHref} className={styles.phone}>{business.phone}</a>
          <p>{business.address}</p>
          <p>{business.hours}</p>
        </div>
      </div>
    </main>
  );
}
