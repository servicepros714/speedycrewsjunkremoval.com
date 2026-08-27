import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './FinalCTA.module.css';

export default function FinalCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.speedLines} aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title}>Ready when you are. We'll be faster.</h2>
        <p className={styles.sub}>Free estimates, upfront pricing, and crews ready to roll in {business.serviceArea}.</p>
        <div className={styles.actions}>
          <Link to="/get-estimate" className={styles.primary}>Get Your Free Estimate</Link>
          <a href={business.phoneHref} className={styles.secondary}>Call {business.phone}</a>
        </div>
      </div>
    </section>
  );
}
