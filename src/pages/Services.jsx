import React from 'react';
import { AppWindow, Database, TextSearch } from 'lucide-react';

const services = [
  [AppWindow, 'Web applications', 'React interfaces for tasks like managing orders, editing documents, and reviewing campus submissions.'],
  [Database, 'APIs and databases', 'Django and FastAPI endpoints with role checks, relational data models, and tests for competing updates.'],
  [TextSearch, 'Language and data tools', 'Nepali transliteration, text search, and movie recommendations that show how a result was selected.'],
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <h2>Services<span>.</span></h2>
        <div className="service-list">
          {services.map(([Icon, label, description]) => (
            <article key={label}>
              <Icon aria-hidden="true" />
              <h3>{label}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
