import Image from 'next/image';
import { education } from '@/content/site';
import Reveal from '@/components/Reveal/Reveal';
import styles from './Education.module.scss';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">04 — Education</p>
          <h2 className="section-title">From IT gymnasium to JKU Linz</h2>
          <p className="section-lead">
            School is done. Next chapter is a bachelor in Artificial Intelligence in Austria —
            alongside work, not instead of it.
          </p>
        </Reveal>

        <div className={styles.list}>
          {education.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className={styles.cardReveal}>
              <article
                className={`${styles.card} ${item.media?.kind === 'photo' ? styles.photoCard : ''}`}
              >
                {item.media?.kind === 'photo' ? (
                  <>
                    <Image
                      src={item.media.src}
                      alt={item.media.alt}
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                      className={styles.bgPhoto}
                    />
                    <div className={styles.photoShade} />
                  </>
                ) : null}

                {item.media?.kind === 'logo' ? (
                  <div className={styles.logoWrap}>
                    <Image
                      src={item.media.src}
                      alt={item.media.alt}
                      width={512}
                      height={245}
                      className={styles.logo}
                      unoptimized
                    />
                  </div>
                ) : null}

                <div className={styles.body}>
                  <div
                    className={`${styles.status} ${item.status === 'Incoming' ? styles.incoming : ''}`}
                  >
                    {item.status}
                  </div>
                  <p className={styles.period}>{item.period}</p>
                  <h3>{item.school}</h3>
                  <p className={styles.program}>{item.program}</p>
                  <p className={styles.detail}>{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
