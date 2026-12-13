import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const stories = {
  LipiAI: [
    'One Roman spelling can stand for more than one Nepali word.',
    'The suggestions belong to the active cell. The writer chooses which spelling goes into the workbook.',
  ],
  'Campus Service Hub': [
    'A menu change for students can accidentally hide a link that staff still need.',
    'The administrator dashboard brings complaint counts and campus activity into one view.',
  ],
  CIIS: [
    'When evidence is scattered across files, it is hard to check where a timeline entry came from.',
    'Each row represents a case. Open the case before reviewing its evidence and processing status.',
  ],
};

function WritingSample() {
  const words = { din: ['दिन', 'दीन'], phul: ['फूल', 'फुल'], namaste: ['नमस्ते'] };
  const [word, setWord] = useState('din');
  const [chosen, setChosen] = useState('');
  const options = Object.hasOwn(words, word.trim().toLowerCase()) ? words[word.trim().toLowerCase()] : [];
  return (
    <div className="sample">
      <label>
        Try a Romanized word
        <input
          value={word}
          onChange={(e) => {
            setWord(e.target.value);
            setChosen('');
          }}
        />
      </label>
      <p>This sample includes din, phul, and namaste. Choose the spelling you mean.</p>
      {options.map((w) => (
        <button className="button" lang="ne" key={w} onClick={() => setChosen(w)}>
          {w}
        </button>
      ))}
      <output aria-live="polite">
        {chosen || (!options.length && 'Try one of the three sample words.')}
      </output>
    </div>
  );
}
export function ProjectStory({ project }) {
  const { caseStudy: c } = project;
  const [problem, caption] = stories[c.name];
  React.useEffect(() => {
    document.title = c.name + ' | Sushant Gautam';
  }, [c.name]);
  const [zoom, setZoom] = useState(false);
  const detail = {
    LipiAI: [
      '42% 40%',
      'The suggestion menu sits beside the selected spreadsheet cell. A choice applies to that cell.',
    ],
    'Campus Service Hub': [
      '32% 58%',
      'The complaint chart summarizes recent activity. Administrators can spot a change before opening individual submissions.',
    ],
    CIIS: [
      '76% 54%',
      'The status column shows processing progress. Reviewers still need to inspect the underlying records.',
    ],
  }[c.name];
  return (
    <article>
      <p className="eyebrow">{c.status}</p>
      <h1>{c.name}</h1>
      <h2>{problem}</h2>
      <p>{c.summary}</p>
      <p className="eyebrow">{project.tech.join(' · ')}</p>
      <div className="inline-links">
        <a href="#demo">View walkthrough ↓</a>
        <a href={project.github}>Source ↗</a>
        {project.frontend && <a href={project.frontend}>Frontend ↗</a>}
      </div>
      <figure id="demo">
        <button
          className={'shot' + (zoom ? ' zoom' : '')}
          aria-label="Magnify interface screenshot"
          aria-pressed={zoom}
          onClick={() => setZoom(!zoom)}
        >
          <img src={project.image} alt={project.imageAlt} style={{ transformOrigin: detail[0] }} />
        </button>
        <figcaption aria-live="polite">{zoom ? detail[1] : caption}</figcaption>
        <button className="text-link" onClick={() => setZoom(!zoom)}>
          {zoom ? 'Show full interface' : 'Inspect highlighted detail'} →
        </button>
      </figure>
      {c.name === 'LipiAI' && <WritingSample />}
      {c.sections.map(([label, body]) => (
        <section key={label}>
          <h3>{label}</h3>
          <p>{body}</p>
        </section>
      ))}
      <a className="text-link" href={c.evidence}>
        {c.evidenceLabel} ↗
      </a>
    </article>
  );
}

export default function FeaturedProject({ project }) {
  const { caseStudy: c } = project;
  const url = '/?project=' + c.name.toLowerCase().replaceAll(' ', '-');
  return (
    <article className="featured">
      <a href={url} className="feature-screen">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </a>
      <div className="feature-body">
        <p className="eyebrow">{c.status}</p>
        <h3>{c.name}</h3>
        <p>{c.summary}</p>
        <p className="stack">{project.tech.join(' · ')}</p>
        <a className="case-button" href={url}>
          Read case study <ArrowRight />
        </a>
      </div>
    </article>
  );
}
