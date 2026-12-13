import React, { useRef } from 'react';
import { ArrowUpRight, ArrowRight, X } from 'lucide-react';

function ProjectLinks({ project }) {
  return (
    <div className="inline-links">
      <a href={project.github}>GitHub <ArrowUpRight /></a>
      {project.frontend && <a href={project.frontend}>Frontend source <ArrowUpRight /></a>}
    </div>
  );
}

export default function FeaturedProject({ project }) {
  const { caseStudy } = project;
  const dialog = useRef(null);
  const headingId = 'case-' + caseStudy.name.replaceAll(' ', '-');
  return (
    <article className="featured">
      <div className="feature-screen">
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
      </div>
      <div className="feature-body">
        <p className="eyebrow">{caseStudy.status}</p>
        <h3>{caseStudy.name}</h3>
        <p>{caseStudy.summary}</p>
        <p className="stack">{project.tech.join(' · ')}</p>
        <button type="button" className="case-button" aria-haspopup="dialog"
          aria-label={'Read ' + caseStudy.name + ' case study'} onClick={() => {
            dialog.current.showModal();
            dialog.current.scrollTop = 0;
          }}>
          Read case study <ArrowRight />
        </button>
      </div>
      <dialog ref={dialog} aria-labelledby={headingId} onClick={event => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div className="case-content">
          <div className="case-header">
            <h3 id={headingId}>{caseStudy.name}</h3>
            <button className="icon-button" aria-label="Close case study" type="button" onClick={() => dialog.current.close()}><X /></button>
          </div>
          <p className="eyebrow">{caseStudy.status}</p>
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
          <p>{caseStudy.summary}</p>
          {caseStudy.note && <p className="limit">{caseStudy.note}</p>}
          {caseStudy.sections.map(([label, text]) => (
            <div key={label}><h4>{label}</h4><p>{text}</p></div>
          ))}
          <a className="evidence" href={caseStudy.evidence}>{caseStudy.evidenceLabel} <ArrowUpRight /></a>
          <ProjectLinks project={project} />
        </div>
      </dialog>
    </article>
  );
}
