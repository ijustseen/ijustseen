import Image from 'next/image';
import { FaGithub } from 'react-icons/fa6';
import { LuArrowUpRight, LuChevronDown, LuGraduationCap, LuSparkles } from 'react-icons/lu';
import { alsoBuilt, projects, type Project } from '@/content/site';
import styles from './Work.module.scss';

const featured = projects.filter(project => project.featured);
const more = [
  ...projects.filter(project => !project.featured),
  ...alsoBuilt.map(({ name, blurb, ...links }) => ({ title: name, description: blurb, ...links })),
];

function ProjectLinks({
  title,
  liveUrl,
  liveLabel = 'Live site',
  githubUrl,
}: Pick<Project, 'title' | 'liveUrl' | 'liveLabel' | 'githubUrl'>) {
  return (
    <div className={styles.links}>
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} · ${liveLabel}`}
        >
          {liveLabel} <LuArrowUpRight aria-hidden="true" />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} on GitHub`}
        >
          GitHub <FaGithub aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function Preview({ project }: { project: Project }) {
  return (
    <a
      className={styles.preview}
      data-project={project.id}
      href={project.liveUrl || project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}${project.liveUrl ? '' : ' on GitHub'}`}
    >
      {project.image ? (
        <div className={styles[project.image.orientation]}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={
              project.image.orientation === 'portrait' ? '240px' : '(max-width: 800px) 85vw, 500px'
            }
          />
        </div>
      ) : (
        <div className={styles.deck} aria-hidden="true">
          <LuGraduationCap strokeWidth={1.4} />
          <LuSparkles />
        </div>
      )}
    </a>
  );
}

const Work = () => (
  <section id="work" className="section">
    <div className="container">
      <h2 className="section-title">Selected projects</h2>
      <div className={styles.featured}>
        {featured.map(project => (
          <article key={project.id} id={project.id} className={styles.project}>
            {project.downloads ? (
              <p className={styles.downloads}>
                <strong>{project.downloads}</strong> downloads
              </p>
            ) : (
              <Preview project={project} />
            )}
            <div className={styles.copy}>
              <h3>{project.title}</h3>
              <p className={styles.outcome}>{project.outcome}</p>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.tags}>
                {project.stack.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ProjectLinks {...project} />
            </div>
          </article>
        ))}
      </div>
      <details className={styles.more}>
        <summary>
          More projects ({more.length}) <LuChevronDown aria-hidden="true" />
        </summary>
        {more.map(project => (
          <article key={project.title}>
            <h3>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            <ProjectLinks {...project} />
          </article>
        ))}
      </details>
    </div>
  </section>
);

export default Work;
