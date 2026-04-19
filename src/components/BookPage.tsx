import styles from './BookPage.module.css';

const bookData = {
  title: 'The Midnight Garden',
  chapters: ['Chapter 1', 'Chapter 2'],
  activeChapter: 0,
  chapterLabel: 'Chapter 01:',
  chapterTitle: 'The Language of Flowers',
};

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <a href="/" className={styles.backBtn} aria-label="Back to stories">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </a>
        <div>
          <h1 className={styles.storyTitle}>Story Title</h1>
          <span className={styles.chapterCount}>{bookData.chapters.length} Chapters</span>
        </div>
      </div>
      <div className={styles.headerRight}>
        <button className={styles.addChapterBtn}>Add New Chapter</button>
        <button className={styles.menuBtn} aria-label="Menu">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function ChapterNav() {
  return (
    <nav className={styles.chapterNav}>
      {bookData.chapters.map((ch, i) => (
        <div
          key={ch}
          className={`${styles.chapterItem} ${i === bookData.activeChapter ? styles.chapterActive : ''}`}
        >
          <span>{ch}</span>
        </div>
      ))}
    </nav>
  );
}

function WritingTools() {
  return (
    <div className={styles.tools}>
      <button className={styles.toolBtn} aria-label="Navigate">
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M5 12h14" />
          <path d="M12 5l7 7-7 7" />
        </svg>
      </button>
      <button className={styles.toolBtn} aria-label="Text formatting">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7V4h16v3" />
          <path d="M9 20h6" />
          <path d="M12 4v16" />
        </svg>
      </button>
      <button className={`${styles.toolBtn} ${styles.toolActive}`} aria-label="Edit">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      </button>
    </div>
  );
}

export default function BookPage() {
  return (
    <div className={styles.layout}>
      <Header />

      <div className={styles.bookArea}>
        <ChapterNav />

        <div className={styles.spread}>
          {/* Left page */}
          <div className={styles.page}>
            <div className={styles.pageContent}>
              <div className={styles.chapterLabel}>{bookData.chapterLabel}</div>
              <h2 className={styles.chapterHeading}>{bookData.chapterTitle}</h2>

              <p className={styles.bodyText}>
                The garden revealed its secrets slowly, one petal at a time. Elara had spent three weeks cataloguing the flowers that bloomed only between midnight and dawn, and she was beginning to understand that each one carried a message — not in the way humans wrote letters, but in the way the earth remembered things.
              </p>
              <p className={styles.bodyText}>
                The moonflowers opened first, their white trumpets turning toward whatever faint light the sky offered. They spoke of beginnings, of thresholds crossed. She had learned this from the Gardener's journal, a leather-bound book she'd found wedged between the roots of the oldest oak, its pages soft as cloth and covered in a handwriting that shifted between languages she recognized and ones she didn't.
              </p>
              <p className={styles.bodyText}>
                "Every garden is a conversation," the journal read. "The flowers speak, the soil listens, and the gardener is merely the translator — if she is humble enough to admit she doesn't yet know the language."
              </p>
              <p className={styles.bodyText}>
                Elara knelt beside a cluster of night-blooming jasmine and pressed her fingertips to the earth. It was warm, warmer than it should have been in late October, and she felt a faint pulse beneath the surface, as if the garden itself had a heartbeat.
              </p>
            </div>
            <div className={styles.pageNumber}>1</div>
          </div>

          {/* Right page */}
          <div className={styles.page}>
            <div className={styles.pageHeader}>{bookData.title}</div>
            <div className={styles.pageContent}>
              <p className={styles.bodyText}>
                She had tried to explain this to Marcus, but he'd looked at her the way people look at someone who has been alone too long — with a mixture of pity and unease. "It's just a garden, Elara," he'd said, setting his coffee down with the careful precision of someone who measures everything. "A very old, very overgrown garden. There's nothing mystical about compost."
              </p>
              <p className={styles.bodyText}>
                But Marcus hadn't seen the foxgloves rearrange themselves overnight. He hadn't watched the ivy write words on the garden wall — words that faded by morning but lingered in her memory like the taste of something sweet and unnameable. He hadn't felt the way the air changed when she stepped through the iron gate, how it became thicker, richer, as if the garden existed in a different atmosphere altogether.
              </p>
              <p className={styles.bodyText}>
                Tonight, something new had appeared: a single black dahlia, growing in the exact center of the garden where nothing had grown before. Its petals were so dark they seemed to absorb the moonlight, creating a small pocket of shadow in the silver-lit clearing.
              </p>
              <p className={styles.bodyText}>
                Elara opened the journal to a blank page and began to write. The pen moved almost on its own, as though the garden were dictating and she were merely the instrument.
              </p>

              <div className={styles.divider} />

              <p className={styles.bodyText}>
                The dahlia had no entry in the Gardener's journal. Elara searched twice, turning each fragile page with
              </p>
            </div>
            <div className={styles.pageNumber}>2</div>
          </div>
        </div>

        <WritingTools />
      </div>
    </div>
  );
}
