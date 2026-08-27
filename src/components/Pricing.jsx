import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './Pricing.module.css';

export default function Pricing() {
  return (
    <section id="pricing" className={`section-anchor ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <span className="eyebrow" style={{ color: 'var(--dispatch-amber)' }}>Pricing</span>
          <h2 className={styles.title}>Straight pricing, no games</h2>
          <p className={styles.sub}>
            You'll know the number before we start — and it won't change once the truck pulls up.
          </p>
        </div>

        <ul className={styles.checklist}>
          {business.pricingChecklist.map((item) => (
            <li key={item} className={styles.item}>
              <svg className={styles.check} viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="10" fill="#FFB020" />
                <path d="M5.5 10.2L8.3 13L14.5 6.8" stroke="#081527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link to="/get-estimate" className={styles.cta}>Get My Free Quote</Link>
      </div>
    </section>
  );
}
