'use client';

import Image from 'next/image';
import { hero, nowItems, person } from '@/content/site';
import Reveal from '@/components/Reveal/Reveal';
import styles from './Hero.module.scss';

const Hero = () => {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <p className={styles.kicker}>{hero.kicker}</p>
          <h1 className={styles.name}>
            <span>{person.firstName}</span>
            <span>{person.lastName}</span>
          </h1>
          <p className={styles.role}>{person.role}</p>
          <p className={styles.lead}>{hero.lead}</p>

          <div className={styles.cta}>
            <a className="btn btn-primary" href={`mailto:${person.email}`}>
              Write me
            </a>
            <a className="btn btn-ghost" href={person.cvUrl} download>
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className={styles.aside}>
          <div className={styles.photoWrap}>
            <Image
              src={person.photo}
              alt={`${person.name}, ${person.role}`}
              fill
              sizes="(max-width: 900px) 92vw, 400px"
              className={styles.photo}
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              priority
            />
            <div className={styles.photoMeta}>
              <p>
                {person.locationNow}
                <br />→ {person.locationNext}, {person.moveWhen}
              </p>
            </div>
          </div>

          <ul className={styles.now}>
            {nowItems.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
