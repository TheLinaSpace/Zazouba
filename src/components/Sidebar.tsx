import styles from './Sidebar.module.css';

interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { label: 'Home', icon: 'home', active: true },
  { label: 'Writing Desk', icon: 'writingDesk' },
];

function NavIcon({ name }: { name: string }) {
  if (name === 'home') {
    return (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </svg>
    );
  }
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <a
            key={item.label}
            className={`${styles.navItem} ${item.active ? styles.active : ''}`}
            href="#"
          >
            <NavIcon name={item.icon} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
