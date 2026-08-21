import { availability, contacts, person } from '@/content/site';
import Reveal from '@/components/Reveal/Reveal';
import styles from './Contact.module.scss';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">05 — Contact</p>
          <h2 className="section-title">If you have a seat, I can start building.</h2>
          <p className="section-lead">{availability.note}</p>
        </Reveal>

        <Reveal>
          <div className={styles.banner}>
            <div>
              <p>
                {availability.lookingFor.join(' · ')}
                <br />
                {person.locationNow} → {person.locationNext}
              </p>
            </div>
            <div className={styles.actions}>
              <a className="btn btn-primary" href={`mailto:${person.email}`}>
                {person.email}
              </a>
              <a className="btn btn-ghost" href={person.cvUrl} download>
                Download CV
              </a>
            </div>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {contacts.map((contact, index) => (
            <Reveal key={contact.id} delay={index * 0.04}>
              <a
                href={contact.href}
                className={styles.card}
                target={contact.id === 'email' || contact.id === 'phone' ? undefined : '_blank'}
                rel={
                  contact.id === 'email' || contact.id === 'phone'
                    ? undefined
                    : 'noopener noreferrer'
                }
              >
                <span>{contact.label}</span>
                <strong>{contact.value}</strong>
                <em>{contact.note}</em>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
