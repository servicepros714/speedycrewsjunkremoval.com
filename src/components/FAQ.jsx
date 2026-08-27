import { useState } from 'react';
import business from '../data/business.js';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className={`section-anchor ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <span className="eyebrow">FAQ</span>
          <h2 className={styles.title}>Common questions</h2>
        </div>

        <div className={styles.list}>
          {business.faq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className={styles.item}>
                <button
                  className={styles.question}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>+</span>
                </button>
                {isOpen && <p className={styles.answer}>{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
