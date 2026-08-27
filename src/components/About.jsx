import business from '../data/business.js';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">About Speedy Crews</span>
        <h2 className={styles.title}>{business.about.heading}</h2>
        <p className={styles.copy}>{business.about.copy}</p>
      </div>
    </section>
  );
}
