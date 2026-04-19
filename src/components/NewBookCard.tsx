import styles from './NewBookCard.module.css';

export default function NewBookCard() {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>
      <div className={styles.label}>New Story</div>
      <div className={styles.sub}>Start a new book</div>
    </div>
  );
}
