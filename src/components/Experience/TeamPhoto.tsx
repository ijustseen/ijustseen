'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { LuExpand, LuX } from 'react-icons/lu';
import type { ExperienceItem } from '@/content/site';
import styles from './Experience.module.scss';

export default function TeamPhoto({ photo }: { photo: NonNullable<ExperienceItem['photo']> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a
        className={styles.photo}
        href={photo.src}
        aria-haspopup="dialog"
        aria-label="View volunteer team photo"
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.current?.showModal)
            return;
          event.preventDefault();
          dialog.current.showModal();
        }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={2738}
          height={1825}
          sizes="(max-width: 760px) 88vw, (max-width: 1280px) 42vw, 530px"
        />
        <span>
          <LuExpand aria-hidden="true" />
        </span>
      </a>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label="Volunteer team photo"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}>
          <LuX />
        </button>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={2738}
          height={1825}
          sizes="(min-aspect-ratio: 3/2) 125vh, 100vw"
        />
        <p>Photo by {photo.credit}</p>
      </dialog>
    </>
  );
}
