import React, { useEffect, useState } from 'react';
import { FaPython, FaReact, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiDjango, SiFastapi, SiPostgresql, SiScikitlearn, SiMysql } from 'react-icons/si';
import { TextSearch } from 'lucide-react';

const skills = [
  [FaPython, 'Python', 'I use Python for file conversion in LipiAI and text processing in CineMatch.'],
  [
    FaJs,
    'JavaScript',
    'I wrote spreadsheet controls, keyboard navigation, and local draft recovery for LipiAI.',
  ],
  [FaReact, 'React', 'I built the Campus Service Hub editor and its preview for each campus role.'],
  [SiDjango, 'Django', 'I use Django REST Framework for document uploads, exports, and recommendation APIs.'],
  [
    SiFastapi,
    'FastAPI',
    'Campus Service Hub uses FastAPI to check roles and keep draft changes separate from published settings.',
  ],
  [
    SiPostgresql,
    'PostgreSQL',
    'ElectroNest uses relational tables to connect customers, inventory, and orders.',
  ],
  [SiMysql, 'MySQL', 'Campus Service Hub uses MySQL with SQLAlchemy models and Alembic migrations.'],
  [SiScikitlearn, 'scikit-learn', 'CineMatch uses TF-IDF features to compare movie descriptions.'],
  [
    TextSearch,
    'NLP',
    'CineScope labels sentiment in film reviews. LipiAI converts Romanized Nepali to Devanagari.',
  ],
  [
    FaGitAlt,
    'Git',
    'I use Git to track changes across the React editor and Python API in Campus Service Hub.',
  ],
];

const evidence = [
  'lipiai',
  'lipiai',
  'campus-service-hub',
  'lipiai',
  'campus-service-hub',
  'https://github.com/sushant347/ElectroNest',
  'campus-service-hub',
  'https://github.com/sushant347/CineMatch',
  'lipiai',
  'https://github.com/sushant347/Crimson-College-CMS/commits/main/',
];
function TypedExample({ text }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const finish = () => {
      window.clearInterval(timer);
      setLength(text.length);
    };
    if (motion.matches) {
      finish();
      return undefined;
    }
    let index = 0;
    timer = window.setInterval(() => {
      index += 1;
      if (index >= text.length) finish();
      else setLength(index);
    }, 14);
    motion.addEventListener('change', finish);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener('change', finish);
    };
  }, [text]);

  return (
    <span className="example-lines">
      <span className="sr-only">{text}</span>
      {skills.map(([, label, description]) => (
        <span key={label} aria-hidden="true" className="measure">
          {description}
        </span>
      ))}
      <span aria-hidden="true">
        {text.slice(0, length)}
        {length < text.length && <span className="caret" />}
      </span>
    </span>
  );
}

export default function Skills() {
  const [selected, setSelected] = useState(0);
  const [, name, example] = skills[selected];
  const navigate = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = [...event.currentTarget.children];
    const current = keys.indexOf(event.target);
    const columns = getComputedStyle(event.currentTarget).gridTemplateColumns.split(' ').length;
    const next = {
      ArrowUp: current - columns,
      ArrowDown: current + columns,
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: keys.length - 1,
    };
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
          <h2>
            Skills<span>.</span>
          </h2>
          <p className="key-hint">Select a skill to see how I use it.</p>
          <div className="skill-example" aria-live="polite">
            <h3>{name}</h3>
            <p>
              <TypedExample key={name} text={example} />
            </p>
            <a
              className="text-link"
              href={
                evidence[selected].startsWith('https')
                  ? evidence[selected]
                  : '/?project=' + evidence[selected]
              }
            >
              Explore the work ↗
            </a>
          </div>
        </div>
        <div
          className="keyboard"
          onKeyDown={navigate}
          role="group"
          aria-label="Select a skill to see where I use it"
        >
          {skills.map(([Icon, label], index) => (
            <button
              key={label}
              type="button"
              aria-pressed={selected === index}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setSelected(index);
              }}
              onFocus={() => setSelected(index)}
              onClick={() => setSelected(index)}
            >
              <span className="keycap">
                <Icon aria-hidden="true" />
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
