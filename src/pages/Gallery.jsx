import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import FeaturedProject from '../components/FeaturedProject';
import urbanwaveImg from '../components/images/Urbanwave.png';
import electronestImg from '../components/images/Electronest.png';
import spaceInvaderImg from '../components/images/space-gameplay.png';
import snakeGameImg from '../components/images/snake game.png';
import cinescopeImg from '../components/images/cinescope.png';
import cinematchImg from '../components/images/Cinematch.png';
import nepaliNewsImg from '../components/images/Nepali News.png';
import kharchiImg from '../components/images/Kharchi.png';
import cybercrimeImg from '../components/images/Cybercrime.png';
import lipiAiImg from '../components/images/Nepali translator.png';
import campusCmsImg from '../components/images/CMS.png';

/* ─── Project Data ─── */
export const featuredProjects = [
  {
    tech: ['React', 'Django REST', 'Electron', 'Python'],
    github: 'https://github.com/sushant347/nepali-transliteration-excel-tool',
    image: lipiAiImg,
    imageAlt: 'LipiAI spreadsheet editor showing Nepali text in cells',
    caseStudy: {
      name: 'LipiAI',
      status: 'Independent project · Windows',
      summary:
        'I built a Nepali writing workspace where people type in Roman letters, choose a Devanagari spelling, and export their work to Word or Excel.',
      evidence: 'https://github.com/sushant347/nepali-transliteration-excel-tool#readme',
      evidenceLabel: 'Verification and file-format limits',
      sections: [
        [
          'What I built',
          'I built the React document and spreadsheet editors, the Django import and export APIs, and the Windows startup flow. The editor keeps track of the active cell while the writer reviews spellings.',
        ],
        [
          'Why the writer chooses',
          'The same Roman letters can represent different Nepali words. I kept phonetic suggestions separate from English dictionary lookup and let the writer pick a result. That adds a step, but avoids silently changing the meaning of a name or sentence.',
        ],
        [
          'How I checked it',
          'The project records 24 passing API tests and 35 frontend tests. A Windows smoke test checked that the backend started, the editor opened, and a second launch closed cleanly.',
        ],
        [
          'What still needs work',
          'Excel import reads the first worksheet. Word import preserves only some formatting. I still need native speakers to review suggestions on a wider sample of Nepali writing.',
        ],
      ],
    },
  },
  {
    tech: ['React', 'FastAPI', 'SQLAlchemy', 'MySQL'],
    github: 'https://github.com/sushant347/Crimson-College-CMS',
    frontend: 'https://github.com/sushant347/Crimson-College-CMS/tree/main/frontend',
    image: campusCmsImg,
    imageAlt: 'Campus Service Hub admin dashboard showing complaint trends and campus activity',
    caseStudy: {
      name: 'Campus Service Hub',
      status: 'Solo project · full-stack demo',
      summary:
        'I built the Crimson College management system demo from the database to the dashboard. Students, faculty, and administrators use one portal for attendance, complaints, notices, and events.',
      evidence: 'https://github.com/sushant347/Crimson-College-CMS/blob/main/docs/CMS-REVIEW.md',
      evidenceLabel: 'Engineering review and test notes',
      sections: [
        [
          'What I built independently',
          'I designed the MySQL data model, built the FastAPI endpoints, and developed the React interface. For example, a student can submit a complaint, staff can update its status, and administrators can review trends. The API checks roles and record ownership on each request.',
        ],
        [
          'From draft to release',
          'An administrator edits a draft and previews it as a student or staff member. The preview uses the same server-side role filter as the published menu. Publishing activates the changes together.',
        ],
        [
          'Why I kept release history',
          'Restoring an old menu creates a new release. That uses more storage, but keeps the intervening changes available for comparison and recovery.',
        ],
        [
          'Testing conflicting edits',
          'If another administrator publishes first, the API returns a version conflict. A frontend test checks that the editor keeps unsaved changes. Backend tests cover draft visibility, publishing, and database upgrades. The demo uses seeded data. Campus adoption still needs evaluation.',
        ],
      ],
    },
  },
  {
    tech: ['React', 'Django REST', 'PaddleOCR', 'Python'],
    github: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System',
    image: cybercrimeImg,
    imageAlt: 'CIIS investigation workspace with evidence records and case actions',
    caseStudy: {
      name: 'CIIS',
      status: 'Investigation support · prototype',
      summary:
        'I built a prototype that turns scattered chats and receipts into a timeline. Reviewers can open the original record behind each entry. Scores cannot establish guilt.',
      evidence: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System#readme',
      evidenceLabel: 'Pipeline architecture and test notes',
      sections: [
        [
          'What I built',
          'I connected text extraction, relationship analysis, and timeline generation. A reviewer can follow an event back to the screenshot, chat export, or receipt it came from.',
        ],
        [
          'How review priorities work',
          'Rules flag signals such as repeated identifiers. Each priority includes a reason and a source reference. A shared phone number or an OCR error can create a misleading link, so the reviewer needs to check the original record.',
        ],
        [
          'How I tested the pipeline',
          'Tests cover extraction, correlation, timeline reports, and API responses. Routine automated checks use controlled OCR outputs for repeatability. PaddleOCR integration is tested separately. Performance in real investigations remains unverified.',
        ],
        [
          'Where human review matters',
          'Partial runs show warnings. A reviewer must corroborate uncertain links with independent evidence and record unresolved gaps. Scores cannot establish identity, guilt, or grounds for enforcement.',
        ],
      ],
    },
  },
];

const otherProjects = [
  {
    title: 'CineMatch',
    category: 'Movie recommendations',
    tab: 'AI & ML',
    description:
      'Ranks movies using collaborative filtering, TF-IDF text similarity, and a popularity baseline. The React interface shows why each recommendation appears.',
    tech: ['React', 'Django', 'PostgreSQL', 'NLP', 'ALS'],
    github: 'https://github.com/sushant347/CineMatch',
    image: cinematchImg,
  },
  {
    title: 'ElectroNest',
    category: 'Full Stack Web App',
    tab: 'Web Apps',
    description:
      'Full-stack electronics store with product search, cart management, and checkout. Demand forecasts support inventory planning.',
    tech: ['React', 'Django', 'Tailwind CSS', 'PostgreSQL', 'ML Forecasting'],
    github: 'https://github.com/sushant347/ElectroNest',
    live: 'https://electro-nest.vercel.app/',
    image: electronestImg,
  },
  {
    title: 'CineScope Intelligence',
    category: 'Sentiment analysis',
    tab: 'AI & ML',
    description:
      'Labels sentiment in movie reviews and shows which aspects of a review the analysis refers to.',
    tech: ['React', 'Django', 'PostgreSQL', 'BERT NLP', 'Logistic Regression', 'SVM', 'VADER'],
    github: 'https://github.com/sushant347/CineScope-Intelligence',
    image: cinescopeImg,
  },
  {
    title: 'Nepali News Summarizer',
    category: 'News analysis',
    tab: 'AI & ML',
    description: 'Summarizes Nepali news articles and tracks recurring topics and sentiment across sources.',
    tech: ['React', 'Django REST', 'PostgreSQL', 'NLP', 'Sentiment Analysis'],
    github: 'https://github.com/sushant347/Nepali-News-Summarizer',
    image: nepaliNewsImg,
  },
  {
    title: 'Kharchi',
    category: 'Expense tracking',
    tab: 'AI & ML',
    description:
      'Groups expenses by transaction description and estimates future spending from past transactions.',
    tech: ['React', 'Django', 'Scikit-learn', 'NLP', 'PostgreSQL'],
    github: 'https://github.com/sushant347/Smart-Expense-Analyzer-with-ML-NLP-Django-React-',
    image: kharchiImg,
  },
  {
    title: 'UrbanWave',
    category: 'Frontend Web Project',
    tab: 'Web Apps',
    description:
      'A storefront built with plain JavaScript. Shoppers can browse products, update their cart, and try a simulated checkout.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/sushant347/Html-CSS-First-Project',
    live: 'https://sushant347.github.io/UrbanWave-shopping/',
    image: urbanwaveImg,
  },
  {
    title: 'Space Invader Game',
    category: 'Game Development',
    tab: 'Games',
    description: 'A Python arcade game with keyboard controls, waves of enemies, and live scoring.',
    tech: ['Python', 'Pygame'],
    github: 'https://github.com/sushant347/Space-Invadar-Game',
    image: spaceInvaderImg,
  },
  {
    title: 'Snake Game',
    category: 'Game Development',
    tab: 'Games',
    description:
      'A Pygame version of Snake that speeds up as you play and saves the high score between sessions.',
    tech: ['Python', 'Pygame'],
    github: 'https://github.com/sushant347/Snake-Game',
    image: snakeGameImg,
  },
];

export default function Gallery({ archive = false }) {
  const [activeTab, setActiveTab] = useState('All');
  const filtered = otherProjects.filter((project) => activeTab === 'All' || project.tab === activeTab);

  return (
    <section id="gallery" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        {!archive && (
          <>
            <div className="section-heading">
              <h2 id="work-title">
                Selected work<span>.</span>
              </h2>
              <a className="text-link" href="https://github.com/sushant347?tab=repositories">
                All repositories <ArrowUpRight />
              </a>
            </div>
            <div className="featured-grid">
              {featuredProjects.map((project) => (
                <FeaturedProject key={project.caseStudy.name} project={project} />
              ))}
            </div>

            <a className="text-link archive-link" href="/archive/projects/">
              Browse the project archive →
            </a>
          </>
        )}
        {archive && (
          <>
            <div className="archive-heading">
              <h1 id="work-title">Project archive</h1>
              <div className="filters" role="group" aria-label="Filter other projects">
                {['All', 'AI & ML', 'Web Apps', 'Games'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <p role="status">{filtered.length} projects</p>
            <div className="featured-grid archive-grid">
              {filtered.map((project) => (
                <article key={project.title} className="featured">
                  <a className="feature-screen" href={project.live || project.github}>
                    <img
                      src={project.image}
                      alt={project.title + ' interface'}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <div className="feature-body">
                    <p className="eyebrow">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <p className="stack">{project.tech.join(' · ')}</p>
                    <div className="inline-links">
                      <a href={project.github}>
                        GitHub <ArrowUpRight />
                      </a>
                      {project.live && (
                        <a href={project.live}>
                          Live demo <ArrowUpRight />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
