import { skillGroups, spokenLanguages } from '@/content/site';
import Reveal from '@/components/Reveal/Reveal';
import styles from './Stack.module.scss';

const Stack = () => {
  return (
    <section id="stack" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">03 — Stack</p>
          <h2 className="section-title">What I actually use</h2>
          <p className="section-lead">
            Languages and tools from shipped work, not a wishlist. C# from Levi9, mobile from
            hackathon products. Next.js and Supabase come from my own learning across a lot of
            shipped projects — not from one small app.
          </p>
        </Reveal>

        <div className={styles.groups}>
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05}>
              <article className={styles.group}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className={styles.languages}>
            <h3>Spoken languages</h3>
            <ul>
              {spokenLanguages.map(language => (
                <li key={language.name}>
                  <div className={styles.langTop}>
                    <strong>{language.name}</strong>
                    <span className={styles.langLevel}>{language.level}</span>
                  </div>
                  <em>{language.note}</em>
                  <span className={styles.meter} aria-label={`${language.score} of 5`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span
                        key={`${language.name}-${index}`}
                        className={index < language.score ? styles.meterOn : styles.meterOff}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Stack;
