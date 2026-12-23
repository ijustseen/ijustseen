import TeamPhoto from './TeamPhoto';
import { LuArrowDownRight, LuBriefcaseBusiness, LuTrophy } from 'react-icons/lu';
import { experience, type ExperienceItem, projects } from '@/content/site';
import styles from './Experience.module.scss';

function ExperienceIcon({ kind }: Pick<ExperienceItem, 'kind'>) {
  if (kind === 'Award') return <LuTrophy />;
  if (kind === 'Internship') return <LuBriefcaseBusiness />;
  return (
    <svg viewBox="0 0 52 32" width="38" fill="none" strokeWidth="9" strokeLinecap="round">
      <path d="M19 6 5 16" stroke="#ed5145" />
      <path d="M5 16 19 26" stroke="#4285f4" />
      <path d="M33 26 47 16" stroke="#fbbc04" />
      <path d="M47 16 33 6" stroke="#34a853" />
    </svg>
  );
}

const Experience = () => (
  <section id="experience" className="section">
    <div className="container">
      <h2 className="section-title">Experience</h2>
      <div className={styles.grid}>
        {experience.map(item => {
          const project = projects.find(project => project.id === item.projectId);
          return (
            <article
              className={styles.card}
              data-featured={!!item.photo}
              key={item.id}
              id={item.id}
            >
              <div className={styles.copy}>
                <div className={styles.top}>
                  <div className={styles.icon} data-kind={item.kind} aria-hidden="true">
                    <ExperienceIcon kind={item.kind} />
                  </div>
                  <div>
                    <h3>{item.org}</h3>
                    <p>{item.title}</p>
                  </div>
                  <span className={styles.kind}>{item.kind}</span>
                </div>
                <p className={styles.summary}>{item.summary}</p>
                {item.date && (
                  <time dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: item.date.length === 10 ? 'numeric' : undefined,
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                )}
                {project && (
                  <a className={styles.link} href={`#${project.id}`}>
                    View {project.title} <LuArrowDownRight aria-hidden="true" />
                  </a>
                )}
              </div>
              {item.photo && <TeamPhoto photo={item.photo} />}
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Experience;
