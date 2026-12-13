import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { contactEmailLink } from '../contactDetails';

const stories = {
  LipiAI: [
    'Write in Nepali without switching between a spreadsheet and a typing tool.',
    'The suggestions belong to the active cell. The writer chooses which spelling goes into the workbook.',
  ],
  'Campus Service Hub': [
    'See exactly what students will see before a menu change goes live.',
    'The administrator dashboard brings complaint counts and campus activity into one view.',
  ],
  CIIS: [
    'Trace a timeline entry back to the receipt or chat it came from.',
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
  const [headline, caption] = stories[c.name];
  const [question, offer] = {
    LipiAI: [
      'Does your team copy the same text between tools?',
      'Send me an example of the file you start with and the format you need. I can build an editor that keeps language suggestions, review, and export in one place.',
    ],
    'Campus Service Hub': [
      'Do small updates keep landing in your developer queue?',
      'Tell me who needs to edit, approve, and publish changes. I can build a dashboard with role-based previews, version history, and a way to undo mistakes.',
    ],
    CIIS: [
      'Does your team check extracted data by hand?',
      'I can build a review screen that pairs extracted fields with their source documents and flags uncertain matches. Tell me which fields your team spends the most time checking.',
    ],
  }[c.name];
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
      <h2>{headline}</h2>
      <p>{c.summary}</p>
      <p className="eyebrow">{project.tech.join(' · ')}</p>
      <div className="inline-links">
        <a href="#demo">See the interface ↓</a>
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
      <aside className="project-enquiry">
        <h2>{question}</h2>
        <p>{offer}</p>
        <a
          className="button primary"
          href={contactEmailLink + '?subject=' + encodeURIComponent('Project enquiry inspired by ' + c.name)}
        >
          Discuss my project <ArrowRight />
        </a>
      </aside>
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
