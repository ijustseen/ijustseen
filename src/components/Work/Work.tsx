import Image from 'next/image';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import { alsoBuilt, projects } from '@/content/site';
import Reveal from '@/components/Reveal/Reveal';
import styles from './Work.module.scss';

const featured = projects.filter(project => project.featured);
const more = projects.filter(project => !project.featured);

interface ProjectLinksProps {
  liveUrl?: string;
  githubUrl?: string;
  title: string;
}

const ProjectLinks = ({ liveUrl, githubUrl, title }: ProjectLinksProps) => {
  if (!liveUrl && !githubUrl) {
    return null;
  }

  return (
    <div className={styles.links}>
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} live site`}
        >
          Live
          <FaArrowUpRightFromSquare />
        </a>
      ) : null}
      {githubUrl ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} on GitHub`}
        >
          GitHub
          <FaGithub />
        </a>
      ) : null}
    </div>
  );
};

const Work = () => {
  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">02 — Selected work</p>
          <h2 className="section-title">Products that left the building</h2>
          <p className="section-lead">
            I automate problems I actually have — a housing search in Linz, flashcards for English —
            and ship products that won Regional App Challenge.
          </p>
        </Reveal>

        <div className={styles.featured}>
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article className={styles.case}>
                <div className={styles.copy}>
                  <div className={styles.top}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p className={styles.outcome}>{project.outcome}</p>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul>
                    {project.stack.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ProjectLinks
                    title={project.title}
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                  />
                </div>

                <div
                  className={`${styles.visual} ${
                    project.image
                      ? project.image.orientation === 'portrait'
                        ? styles.visualPortrait
                        : styles.visualLandscape
                      : styles.visualFallback
                  }`}
                >
                  {project.image ? (
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 900px) 90vw, 420px"
                      className={styles.shot}
                    />
                  ) : (
                    <div className={styles.fallback}>
                      <p>AI course builder</p>
                      <strong>From raw notes to a structured course.</strong>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className={styles.more}>
            <h3>Also shipped</h3>
            <div className={styles.moreGrid}>
              {more.map(project => (
                <article key={project.id} className={styles.moreCard}>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <ProjectLinks
                    title={project.title}
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                  />
                </article>
              ))}
              {alsoBuilt.map(item => (
                <article key={item.name} className={styles.moreCard}>
                  <h4>{item.name}</h4>
                  <p>{item.blurb}</p>
                  <ProjectLinks
                    title={item.name}
                    liveUrl={'liveUrl' in item ? item.liveUrl : undefined}
                    githubUrl={item.githubUrl}
                  />
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Work;
