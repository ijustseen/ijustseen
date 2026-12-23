import Image from 'next/image';
import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa6';
import { LuArrowDown, LuDownload, LuMapPin } from 'react-icons/lu';
import { availability, hero, location, person } from '@/content/site';
import styles from './Hero.module.scss';

const Hero = () => {
  return (
    <section id="top">
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.meta}>
            <span className={styles.available}>{availability.status}</span>
            <span>
              <LuMapPin aria-hidden="true" />
              {location}
            </span>
          </div>
          <h1 className={styles.name}>
            {person.firstName} <span>{person.lastName}</span>
          </h1>
          <p className={styles.role}>{person.role}</p>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <a className="btn btn-primary" href="#work">
              View projects <LuArrowDown aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={person.cvUrl} download>
              Download CV <LuDownload aria-hidden="true" />
            </a>
            <div className={styles.socials}>
              <a
                href={person.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={person.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={person.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
              >
                <FaTelegram />
              </a>
            </div>
          </div>
        </div>
        <div className={styles.portrait}>
          <Image
            src={person.photo}
            alt={person.name}
            fill
            preload
            sizes="(max-width: 440px) 64vw, (max-width: 800px) 282px, (max-width: 1240px) 35vw, 432px"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
