import React from 'react';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';

export default function FeaturedProject({ project }) {
  const { caseStudy } = project;

  return (
    <article className="self-start overflow-hidden rounded-2xl border bg-[var(--card-bg)] border-[var(--border-color)]">
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        className="aspect-video w-full object-cover object-top border-b border-[var(--border-color)]"
      />
      <div className="p-5 sm:p-6">
        <p className="text-xs font-semibold text-[var(--text-secondary)]">{caseStudy.status}</p>
        <h3 className="mt-2 text-xl font-bold text-[var(--text-primary)]">{caseStudy.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{caseStudy.summary}</p>
        {caseStudy.note && (
          <p className="mt-3 border-l-2 border-[var(--border-color)] pl-3 text-sm leading-relaxed text-[var(--text-primary)]">
            {caseStudy.note}
          </p>
        )}
        <p className="mt-4 text-xs font-medium leading-relaxed text-[var(--text-secondary)]">
          {project.tech.join(' · ')}
        </p>

        <details className="group mt-5 border-y border-[var(--border-color)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-color)] [&::-webkit-details-marker]:hidden">
            Read {caseStudy.name} case study
            <ChevronDown size={16} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <dl className="space-y-4 pb-4 pt-1 text-sm leading-relaxed">
            {caseStudy.sections.map(([label, description]) => (
              <div key={label}>
                <dt className="font-semibold text-[var(--text-primary)]">{label}</dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{description}</dd>
              </div>
            ))}
          </dl>
          <a href={caseStudy.evidence} className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4">
            {caseStudy.evidenceLabel} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </details>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
          <a href={project.github} className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:underline">
            <Github size={16} aria-hidden="true" /> GitHub
          </a>
          {project.frontend && (
            <a href={project.frontend} className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:underline">
              Frontend source <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
