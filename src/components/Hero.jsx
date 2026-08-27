import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.speedLines} aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Santa Ana &amp; Nearby Areas &middot; Dispatch Line Open</span>
          <h1 className={styles.headline}>
            Junk gone.
            <br />
            <span className={styles.accent}>Fast.</span>
          </h1>
          <p className={styles.sub}>
            Speedy Crews shows up quick, quotes you a firm price on the spot, and clears the
            space before you've finished your coffee. No waiting rooms, no surprise fees.
          </p>

          <div className={styles.actions}>
            <Link to="/get-estimate" className={styles.primaryCta}>
              Get Your Free Estimate
            </Link>
            <a href={business.phoneHref} className={styles.secondaryCta}>
              Call {business.phone}
            </a>
          </div>

          <div className={styles.chips}>
            {business.trustBar.map((item) => (
              <span key={item} className={styles.chip}>{item}</span>
            ))}
          </div>
        </div>

        <div className={styles.ticketWrap}>
          <div className={styles.ticket}>
            <div className={styles.ticketTop}>
              <span className={styles.ticketLabel}>Work Order</span>
              <span className={styles.ticketNum}>#SC-0714</span>
            </div>
            <div className={styles.ticketRow}>
              <span className={styles.ticketKey}>Status</span>
              <span className={styles.ticketStatus}>
                <i className={styles.pulse} />
                Crew En Route
              </span>
            </div>
            <div className={styles.ticketRow}>
              <span className={styles.ticketKey}>Service</span>
              <span className={styles.ticketVal}>Full Cleanout</span>
            </div>
            <div className={styles.ticketRow}>
              <span className={styles.ticketKey}>ETA</span>
              <span className={styles.ticketVal}>Today, under 24 hrs</span>
            </div>
            <div className={styles.ticketRow}>
              <span className={styles.ticketKey}>Quote</span>
              <span className={styles.ticketVal}>Locked in, upfront</span>
            </div>
            <div className={styles.ticketDivider}>
              <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
            </div>
            <p className={styles.ticketFoot}>Free, no-obligation estimate — every job.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
