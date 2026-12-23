import { LuBraces, LuBox, LuBlocks, LuLanguages } from 'react-icons/lu';
import { skillGroups, spokenLanguages } from '@/content/site';
import styles from './Stack.module.scss';

const icons = [LuBraces, LuBlocks, LuBox];

const Stack = () => (
  <section id="stack" className="section">
    <div className="container">
      <h2 className="section-title">Tech stack</h2>
      {skillGroups.map((group, index) => {
        const Icon = icons[index];
        return (
          <div className={styles.row} key={group.title}>
            <h3>
              <Icon aria-hidden="true" />
              {group.title}
            </h3>
            <ul className={styles.skills}>
              {group.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        );
      })}
      <div className={styles.row}>
        <h3>
          <LuLanguages aria-hidden="true" />
          Spoken languages
        </h3>
        <ul className={styles.languages}>
          {spokenLanguages.map(language => (
            <li key={language.name}>
              {language.name} <span>{language.level}</span>
              <small>{language.note}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Stack;
