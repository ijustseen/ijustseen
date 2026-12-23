import { LuArrowUp } from 'react-icons/lu';
import { person } from '@/content/site';
import styles from './Footer.module.scss';

const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <p>
        © {new Date().getFullYear()} {person.name}
      </p>
      <a href={person.twitterUrl} target="_blank" rel="noopener noreferrer">
        @{person.twitter} on X
      </a>
      <a href="#top" className={styles.up}>
        Back to top <LuArrowUp aria-hidden="true" />
      </a>
    </div>
  </footer>
);

export default Footer;
