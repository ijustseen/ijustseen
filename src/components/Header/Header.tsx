'use client';

import { useEffect, useRef, useState } from 'react';
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';
import Monogram from '@/components/Monogram';
import { nav, person } from '@/content/site';
import styles from './Header.module.scss';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = nav.map(({ href }) => document.querySelector(href));
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = (header.current?.offsetHeight ?? 0) + 64;
      const index = sections.findLastIndex(el => el && el.getBoundingClientRect().top <= threshold);
      setActive(bottom ? '#contact' : nav[Math.max(index, 0)].href);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header className={styles.header} ref={header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand} onClick={() => setOpen(false)}>
          <Monogram width={40} />
          {person.github}
        </a>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(value => !value)}
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
        <nav id="navigation" className={styles.nav} data-open={open} aria-label="Primary">
          {nav.map(item => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className={`btn btn-ghost ${styles.contact}`}
          onClick={() => setOpen(false)}
        >
          Get in touch <LuArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
};

export default Header;
