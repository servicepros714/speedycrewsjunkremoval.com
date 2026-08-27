import { Link } from 'react-router-dom';
import business from '../data/business.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <img src={business.logo} alt={business.name} className={styles.logo} />
          <p className={styles.tagline}>Fast, upfront junk removal for {business.serviceArea}.</p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Contact</h4>
          <a href={business.phoneHref} className={styles.link}>{business.phone}</a>
          <p className={styles.text}>{business.address}</p>
          <p className={styles.text}>{business.hours}</p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Menu</h4>
          {business.nav.map((item) => (
            <a key={item.label} href={item.href} className={styles.link}>{item.label}</a>
          ))}
          <Link to="/get-estimate" className={styles.link}>Get Free Estimate</Link>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Service Area</h4>
          <p className={styles.text}>{business.serviceArea}</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
