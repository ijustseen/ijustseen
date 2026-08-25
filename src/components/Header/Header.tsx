'use client';

import { useState } from 'react';
import { availability, nav, person } from '@/content/site';
import styles from './Header.module.scss';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand}>
          <span>AE</span>
          <strong>{person.name}</strong>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          {nav.map(item => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <span className="chip chip-live">{availability.status}</span>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(value => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className={styles.mobileNav} aria-label="Mobile">
          {nav.map(item => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href={`mailto:${person.email}`} onClick={() => setOpen(false)}>
            {person.email}
          </a>
        </nav>
      ) : null}
    </header>
  );
};

export default Header;
