import React from 'react';
import { AppWindow, Database, BrainCircuit } from 'lucide-react';

const services = [
  [
    BrainCircuit,
    'AI and machine learning',
    'I prepare data, compare models, and build features for text analysis, search, and personalized recommendations.',
  ],
  [
    AppWindow,
    'Web applications',
    'I build React dashboards and portals where people can manage records, review requests, and track progress.',
  ],
  [
    Database,
    'APIs and automation',
    'I connect Python APIs to SQL databases and automate repetitive tasks such as file imports, validation, and reporting.',
  ],
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <h2>
          Services<span>.</span>
        </h2>
        <div className="service-list">
          {services.map(([Icon, title, description]) => (
            <article key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
