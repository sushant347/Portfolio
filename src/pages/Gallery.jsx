import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Carousel from '../components/Carousel';
import FeaturedProject from '../components/FeaturedProject';
import urbanwaveImg from '../components/images/Urbanwave.png';
import electronestImg from '../components/images/Electronest.png';
import spaceInvaderImg from '../components/images/space Invader.png';
import snakeGameImg from '../components/images/snake game.png';
import cinescopeImg from '../components/images/cinescope.png';
import cinematchImg from '../components/images/Cinematch.png';
import nepaliNewsImg from '../components/images/Nepali News.png';
import kharchiImg from '../components/images/Kharchi.png';
import cybercrimeImg from '../components/images/Cybercrime.png';
import lipiAiImg from '../components/images/Nepali translator.png';
import campusCmsImg from '../components/images/CMS.png';

/* ─── Project Data ─── */
const featuredProjects = [
  {
    tech: ['React', 'Django REST', 'Electron', 'Python'],
    github: 'https://github.com/sushant347/nepali-transliteration-excel-tool',
    image: lipiAiImg,
    imageAlt: 'LipiAI spreadsheet editor showing Nepali text in cells',
    caseStudy: {
      name: 'LipiAI',
      status: 'Independent project · Windows',
      summary: 'LipiAI converts Romanized Nepali to Devanagari. Writers can review alternative spellings and export Word or Excel files.',
      evidence: 'https://github.com/sushant347/nepali-transliteration-excel-tool#readme',
      evidenceLabel: 'Verification and file-format limits',
      sections: [
        ['My contribution', 'I built the document and spreadsheet editors in React, wrote the Django file APIs with python-docx and openpyxl, and set up the Windows build with Electron.'],
        ['Engineering decision', 'I separated sound-based transliteration from English dictionary lookup. A local lexicon offers alternative spellings and keeps processing on the device.'],
        ['Testing and limits', 'API and editor tests cover known inputs and file operations. A packaged Windows smoke test checked startup. I still need to benchmark suggestions on a broader Nepali text sample and have speakers review the dictionary. Excel import reads the first worksheet, and Word import supports a subset of formatting.'],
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
      status: 'Team project · local demo',
      summary: 'Campus administrators can edit menus, preview what each student or staff member will see, and restore a previous version.',
      evidence: 'https://github.com/sushant347/Crimson-College-CMS/blob/main/docs/CMS-REVIEW.md',
      evidenceLabel: 'Engineering review and test notes',
      sections: [
        ['My contribution', 'I built the branding and navigation editor and the release comparison screen. I also made each analytics panel load independently so one failed request leaves the other panels available.'],
        ['Engineering decision', 'Administrators preview menus through the same server-side role filter used by the live site. New releases store a versioned snapshot, so restoring a menu preserves its release history.'],
        ['Testing and limits', 'Backend tests cover draft visibility, publishing, and upgrades. A frontend test covers keeping local edits after a version conflict. The demo uses seeded records. Campus adoption has yet to be evaluated.'],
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
      summary: 'Organizes chats and receipts into a timeline for human review. Scores cannot establish identity or guilt.',
      note: 'For human review only. Scores cannot establish identity, guilt, or grounds for enforcement.',
      evidence: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System#readme',
      evidenceLabel: 'Pipeline architecture and test notes',
      sections: [
        ['My contribution', 'I built the evidence-processing pipeline that links OCR and entity extraction to case timelines, relationship analysis, and report generation.'],
        ['How prioritization works', 'Explicit rules turn observed signals into review priorities. Each score retains a written reason and a source reference. The scores indicate which records to review first. They do not estimate the probability of wrongdoing.'],
        ['Testing and uncertainty', 'There is no documented field validation. Tests cover extraction, correlation, reports, and the API. Routine CI uses controlled OCR outputs, with PaddleOCR integration checked separately. Partial runs show warnings, and inferred or unresolved links need review. OCR errors and coincidental matches can cause false positives.'],
        ['Required human review', 'Reviewers should check the original records, corroborate any links with independent evidence, and record what remains uncertain before acting on a finding. Keep scores and generated summaries out of decisions about identity, guilt, or enforcement.'],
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
    live: 'https://electro-nest.vercel.app',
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
    description:
      'Summarizes Nepali news articles and tracks recurring topics and sentiment across sources.',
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
    live: 'https://sushant347.github.io/Html-CSS-First-Project/index.html',
    image: urbanwaveImg,
  },
  {
    title: 'Space Invader Game',
    category: 'Game Development',
    tab: 'Games',
    description:
      'A Python arcade game with keyboard controls, waves of enemies, and live scoring.',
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

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('All');
  const filtered = otherProjects.filter(project => activeTab === 'All' || project.tab === activeTab);

  return (
    <section id="gallery" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="work-title">Selected work<span>.</span></h2>
          <a className="text-link" href="https://github.com/sushant347?tab=repositories">All repositories <ArrowUpRight /></a>
        </div>
        <div className="featured-grid">
          {featuredProjects.map(project => <FeaturedProject key={project.caseStudy.name} project={project} />)}
        </div>

        <div className="archive-heading">
          <h3>Other projects</h3>
          <div className="filters" role="group" aria-label="Filter other projects">
            {['All', 'AI & ML', 'Web Apps', 'Games'].map(tab => (
              <button key={tab} type="button" aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <Carousel label="Other projects" key={activeTab}>
          {filtered.map(project => (
            <article key={project.title} className="project-row">
              <img src={project.image} alt={project.title + ' interface'} loading="lazy" decoding="async" />
              <div>
                <p className="eyebrow">{project.category}</p>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <p className="stack">{project.tech.join(' · ')}</p>
                <div className="inline-links">
                  <a href={project.github}>GitHub <ArrowUpRight /></a>
                  {project.live && <a href={project.live}>Live demo <ArrowUpRight /></a>}
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
