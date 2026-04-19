import BookCard from './BookCard';
import NewBookCard from './NewBookCard';
import type { Book } from './BookCard';
import styles from './BooksGrid.module.css';

const books: Book[] = [
  {
    title: 'The Midnight Garden',
    genre: 'Fantasy / Mystery',
    subtitle: 'A Novel',
    coverClass: 'cover1',
    badge: 'writing',
    progress: 50,
    progressLabel: 'Chapter 12 of 24',
    words: '42,380 words',
    lastEdited: '2h ago',
  },
  {
    title: 'Echoes of the Forgotten',
    genre: 'Historical Fiction',
    subtitle: 'A Novel',
    coverClass: 'cover2',
    badge: 'review',
    progress: 100,
    progressLabel: 'Chapter 18 of 18',
    words: '78,200 words',
    lastEdited: '3 days ago',
  },
  {
    title: 'Letters to the Sun',
    genre: 'Poetry Collection',
    subtitle: 'Poetry',
    coverClass: 'cover3',
    badge: 'writing',
    progress: 64,
    progressLabel: '32 of 50 poems',
    words: '8,640 words',
    lastEdited: '1 week ago',
  },
  {
    title: 'Signal & Noise',
    genre: 'Sci-Fi / Thriller',
    subtitle: 'A Thriller',
    coverClass: 'cover4',
    badge: 'draft',
    progress: 15,
    progressLabel: 'Chapter 3 of 20',
    words: '11,520 words',
    lastEdited: '2 weeks ago',
  },
  {
    title: 'The Last Cartographer',
    genre: 'Adventure / Literary',
    subtitle: 'A Novel',
    coverClass: 'cover5',
    badge: 'draft',
    progress: 6,
    progressLabel: 'Chapter 1 of 16',
    words: '3,100 words',
    lastEdited: '1 month ago',
  },
  {
    title: 'Small Town, Big Secrets',
    genre: 'Mystery / Drama',
    subtitle: 'A Mystery',
    coverClass: 'cover6',
    badge: 'writing',
    progress: 57,
    progressLabel: 'Chapter 8 of 14',
    words: '34,750 words',
    lastEdited: '5 days ago',
  },
];

export default function BooksGrid() {
  return (
    <main className={styles.content}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>My Stories</h1>
          <p className={styles.subtitle}>{books.length} books in your library</p>
        </div>
        <div className={styles.viewToggle}>
          <button className={`${styles.viewBtn} ${styles.active}`} aria-label="Grid view">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </button>
          <button className={styles.viewBtn} aria-label="List view">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {books.map((book) => (
          <BookCard key={book.title} book={book} />
        ))}
        <NewBookCard />
      </div>
    </main>
  );
}
