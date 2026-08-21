import { person } from '@/content/site';
import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <div className={styles.links}>
          <a href={person.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={person.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={person.telegramUrl} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href={person.twitterUrl} target="_blank" rel="noopener noreferrer">
            X
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
