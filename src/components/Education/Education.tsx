import Image from 'next/image';
import { education } from '@/content/site';
import styles from './Education.module.scss';

const Education = () => (
  <section id="education" className="section">
    <div className="container">
      <h2 className="section-title">Education</h2>
      <div className={styles.list}>
        {education.map(item => (
          <article key={item.id} className={styles.card}>
            <figure className={styles.visual}>
              <Image
                src={item.media.src}
                alt={item.media.alt}
                fill
                sizes="(max-width: 800px) 90vw, 580px"
                style={{ objectFit: 'cover', objectPosition: item.media.position }}
              />
              {item.media.credit && (
                <figcaption className={styles.credit}>
                  <a href={item.media.credit.source} target="_blank" rel="noopener noreferrer">
                    © {item.media.credit.photographer}
                  </a>
                  <span aria-hidden="true"> · </span>
                  <a href={item.media.credit.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {item.media.credit.license}
                  </a>
                </figcaption>
              )}
            </figure>
            <div className={styles.body}>
              <p className={styles.period}>
                {item.period} · {item.location}
              </p>
              <h3>{item.school}</h3>
              <p className={styles.program}>{item.program}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
