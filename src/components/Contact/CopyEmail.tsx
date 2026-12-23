'use client';

import { useEffect, useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';
import { person } from '@/content/site';
import styles from './Contact.module.scss';

export default function CopyEmail() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 2400);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setMessage('Copied');
    } catch {
      setMessage('Select the address to copy it');
    }
  }

  return (
    <div className={styles.copy}>
      <button
        type="button"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={copy}
      >
        {message === 'Copied' ? <LuCheck /> : <LuCopy />}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
