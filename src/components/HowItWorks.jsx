import { Link } from 'react-router-dom';
import styles from './HowItWorks.module.css';

const steps = [
  {
    num: '01',
    title: 'Request Your Quote',
    copy: 'Tell us what needs to go — takes under two minutes, no account needed.',
  },
  {
    num: '02',
    title: 'Get Dispatched',
    copy: "We confirm a firm price and put a crew on your route, usually within 24 hours.",
  },
  {
    num: '03',
    title: 'We Load & Haul',
    copy: 'Crew arrives, clears the space, and sweeps up — you point, we handle the rest.',
  },
  {
    num: '04',
    title: 'Job Closed Out',
    copy: 'Items sorted for donation or recycling where possible. Space is yours again.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={`section-anchor ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">The Process</span>
          <h2 className={styles.title}>How the dispatch works</h2>
        </div>

        <div className={styles.grid}>
          {steps.map((step, i) => (
            <div className={styles.stub} key={step.num}>
              <div className={styles.stubTop}>
                <span className={styles.stubNum}>{step.num}</span>
                {i < steps.length - 1 && <span className={styles.stubLine} />}
              </div>
              <h3 className={styles.stubTitle}>{step.title}</h3>
              <p className={styles.stubCopy}>{step.copy}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link to="/get-estimate" className={styles.cta}>Start Your Estimate</Link>
        </div>
      </div>
    </section>
  );
}
