import business from '../data/business.js';
import styles from './Reviews.module.css';

function Stars({ count }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={styles.star} aria-hidden="true">
          <path
            d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.4 6-5.5-3.2-5.5 3.2 1.4-6-4.6-4.1 6.1-.6z"
            fill={i < count ? '#FFB020' : '#DEDACE'}
          />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className={`section-anchor ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Customer Log</span>
          <h2 className={styles.title}>What the neighborhood says</h2>
        </div>

        <div className={styles.grid}>
          {business.reviews.map((review) => (
            <div key={review.name} className={styles.card}>
              <Stars count={review.rating} />
              <p className={styles.quote}>&ldquo;{review.quote}&rdquo;</p>
              <p className={styles.name}>{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
