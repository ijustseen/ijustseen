import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa6';
import { LuArrowUpRight, LuDownload } from 'react-icons/lu';
import { availability, contacts, person } from '@/content/site';
import CopyEmail from './CopyEmail';
import styles from './Contact.module.scss';

const icons = { github: FaGithub, linkedin: FaLinkedin, telegram: FaTelegram };

const Contact = () => (
  <section id="contact" className={`section ${styles.contact}`}>
    <div className={`container ${styles.grid}`}>
      <div>
        <h2 className="section-title">Get in touch</h2>
        <p className={styles.note}>{availability.note}</p>
        <div className={styles.email}>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <CopyEmail />
        </div>
        <a className="btn btn-ghost" href={person.cvUrl} download>
          Download CV <LuDownload aria-hidden="true" />
        </a>
      </div>
      <ul className={styles.links}>
        {contacts.map(contact => {
          const Icon = icons[contact.id];
          return (
            <li key={contact.id}>
              <a href={contact.href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                {contact.label}
                <span>{contact.value}</span>
                <LuArrowUpRight aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Contact;
