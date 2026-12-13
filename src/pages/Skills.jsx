import React, { useEffect, useState } from 'react';
import { FaPython, FaReact, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiDjango, SiFastapi, SiPostgresql, SiScikitlearn, SiMysql, SiElectron } from 'react-icons/si';
import { TextSearch, ScanText, BookOpen } from 'lucide-react';

const skills = [
  [
    FaPython,
    'Python',
    'I use Python to extract text from documents and build timelines in CIIS.',
    '/projects/ciis/',
    '#419cff',
  ],
  [
    SiScikitlearn,
    'scikit-learn',
    'In CineMatch, I use TF-IDF to compare movie descriptions and suggest similar films.',
    'https://github.com/sushant347/CineMatch',
    '#ff933a',
  ],
  [
    TextSearch,
    'NLP',
    'In CineScope, I analyze movie reviews to identify sentiment about individual aspects of a film.',
    'https://github.com/sushant347/CineScope-Intelligence',
    '#bf79ff',
  ],
  [
    SiFastapi,
    'FastAPI',
    'I use FastAPI to check campus roles and keep drafts separate from published settings.',
    '/projects/campus-service-hub/',
    '#15d5b2',
  ],
  [
    SiDjango,
    'Django',
    'I built Django REST endpoints to import and export Word and Excel files in LipiAI.',
    '/projects/lipiai/',
    '#55ce69',
  ],
  [
    FaReact,
    'React',
    'I built the Campus Service Hub editor and its preview for each campus role.',
    '/projects/campus-service-hub/',
    '#37daff',
  ],
  [
    FaJs,
    'JavaScript',
    'I wrote spreadsheet controls, keyboard navigation, and local draft recovery for LipiAI.',
    '/projects/lipiai/',
    '#ffcc26',
  ],
  [
    SiPostgresql,
    'PostgreSQL',
    'ElectroNest uses relational tables to connect customers, inventory, and orders.',
    'https://github.com/sushant347/ElectroNest',
    '#8289ff',
  ],
  [
    SiMysql,
    'MySQL',
    'Campus Service Hub uses MySQL with SQLAlchemy models and Alembic migrations.',
    '/projects/campus-service-hub/',
    '#fa78b2',
  ],
  [
    FaGitAlt,
    'Git',
    'I use Git to track changes across the React editor and Python API in Campus Service Hub.',
    'https://github.com/sushant347/Crimson-College-CMS/commits/main/',
    '#ff614a',
  ],
  [
    SiElectron,
    'Electron',
    'LipiAI uses Electron to launch its React editor and Django service on Windows.',
    '/projects/lipiai/',
    '#79e5e5',
  ],
  [
    ScanText,
    'PaddleOCR',
    'CIIS uses PaddleOCR to extract text from screenshots for human review.',
    '/projects/ciis/',
    '#ffa678',
  ],
  [
    BookOpen,
    'RAG / LangChain',
    'I studied retrieval-augmented generation and LangChain in the IBM AI Agents course.',
    '/certificates/fundamentals-ai-agents-rag-langchain-ibm-coursera.pdf',
    '#b7dc74',
  ],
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
  const [, name, example, evidence] = skills[selected];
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
            <a className="text-link" href={evidence}>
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
          {skills.map(([Icon, label, , , glow], index) => (
            <button
              key={label}
              style={{ '--glow': glow }}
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
