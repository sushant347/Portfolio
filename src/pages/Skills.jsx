import React, { useState } from 'react';
import { FaPython, FaReact, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiDjango, SiFastapi, SiPostgresql, SiScikitlearn, SiMysql } from 'react-icons/si';
import { TextSearch } from 'lucide-react';
import Typewriter from '../components/Typewriter';

const skills = [
  [FaPython, 'Python', 'I use Python for file conversion in LipiAI and text processing in CineMatch.'],
  [FaJs, 'JavaScript', 'I wrote spreadsheet controls, keyboard navigation, and local draft recovery for LipiAI.'],
  [FaReact, 'React', 'I built the Campus Service Hub editor and its preview for each campus role.'],
  [SiDjango, 'Django', 'I use Django REST Framework for document uploads, exports, and recommendation APIs.'],
  [SiFastapi, 'FastAPI', 'Campus Service Hub uses FastAPI to check roles and keep draft changes separate from published settings.'],
  [SiPostgresql, 'PostgreSQL', 'ElectroNest uses relational tables to connect customers, inventory, and orders.'],
  [SiMysql, 'MySQL', 'Campus Service Hub uses MySQL with SQLAlchemy models and Alembic migrations.'],
  [SiScikitlearn, 'scikit-learn', 'CineMatch uses TF-IDF features to compare movie descriptions.'],
  [TextSearch, 'NLP', 'CineScope labels sentiment in film reviews. LipiAI converts Romanized Nepali to Devanagari.'],
  [FaGitAlt, 'Git', 'I use Git to review changes and track fixes across the frontend and backend of my projects.'],
];

export default function Skills() {
  const [selected, setSelected] = useState(0);
  const [, name, example] = skills[selected];
  const navigate = event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = [...event.currentTarget.children];
    const current = keys.indexOf(event.target);
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: keys.length - 1 };
    const target = keys[next[event.key]];
    if (!target) return;
    event.preventDefault();
    target.focus();
    setSelected(next[event.key]);
  };

  return (
    <section className="section skills" id="skills">
      <div className="wrap split">
        <div>
          <h2>Skills<span>.</span></h2>
          <p className="key-hint">Press a key to see where I’ve used it.</p>
          <div className="skill-example" aria-live="polite">
            <h3><Typewriter key={name} text={name} /></h3>
            <p>{example}</p>
          </div>
        </div>
        <div className="keyboard" onKeyDown={navigate} role="group" aria-label="Select a skill to see where I use it">
          {skills.map(([Icon, label], index) => (
            <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <Icon aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
