import { experience } from '@/content/site';
import Reveal from '@/components/Reveal/Reveal';
import styles from './Experience.module.scss';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">01 — Experience</p>
          <h2 className="section-title">Proof from real teams and juries</h2>
          <p className="section-lead">
            Not a list of courses. An internship inside a software company, plus products that won
            against other teams at Regional App Challenge.
          </p>
        </Reveal>

        <div className={styles.list}>
          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className={styles.card}>
                <div className={styles.meta}>
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.kind}>
                    {item.kind === 'work' ? 'Internship' : 'Award'}
                  </span>
                </div>
                <div className={styles.body}>
                  <p className={styles.org}>{item.org}</p>
                  <h3>{item.title}</h3>
                  <p className={styles.context}>{item.context}</p>
                  <p className={styles.summary}>{item.summary}</p>
                  <ul>
                    {item.tags.map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
