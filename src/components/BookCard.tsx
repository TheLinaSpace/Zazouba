import styles from './BookCard.module.css';

export interface Book {
  title: string;
  genre: string;
  subtitle: string;
  coverClass: string;
  badge: 'writing' | 'review' | 'draft';
  progress: number;
  progressLabel: string;
  words: string;
  lastEdited: string;
}

const badgeLabels: Record<string, string> = {
  writing: 'Writing',
  review: 'In Review',
  draft: 'Draft',
};

export default function BookCard({ book }: { book: Book }) {
  return (
    <a href="/book" className={styles.card}>
      <div className={styles.cover}>
        <div className={`${styles.art} ${styles[book.coverClass]}`}>
          <div>
            <h3>{book.title}</h3>
            <div className={styles.coverSub}>{book.subtitle}</div>
          </div>
        </div>
        <span className={`${styles.badge} ${styles[`badge_${book.badge}`]}`}>
          {badgeLabels[book.badge]}
        </span>
      </div>

      <div className={styles.info}>
        <div className={styles.title}>{book.title}</div>
        <div className={styles.genre}>{book.genre}</div>

        <div className={styles.progressRow}>
          <span>{book.progressLabel}</span>
          <span>{book.progress}%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${book.progress}%` }} />
        </div>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            </svg>
            {book.words}
          </span>
          <span className={styles.metaItem}>
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {book.lastEdited}
          </span>
        </div>
      </div>
    </a>
  );
}
