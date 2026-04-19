import styles from './TopBar.module.css';

export default function TopBar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.search}>
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input type="text" placeholder="Title, author, host, or topic" />
      </div>

      <div className={styles.right}>
        <div className={styles.profile}>
          <div className={styles.avatar}>LC</div>
          <div className={styles.info}>
            <strong>Lina Charara</strong>
          </div>
        </div>
      </div>
    </header>
  );
}
