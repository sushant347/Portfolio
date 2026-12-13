import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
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
    tech: ['React', 'Django REST', 'Electron', 'python-docx', 'openpyxl'],
    github: 'https://github.com/sushant347/nepali-transliteration-excel-tool',
    image: lipiAiImg,
    imageAlt: 'LipiAI spreadsheet editor showing Nepali text in cells',
    caseStudy: {
      name: 'LipiAI',
      status: 'Independent project · Windows desktop build',
      summary: 'Type Nepali in Roman script, pick a Devanagari suggestion, and keep editing in Word and Excel workflows.',
      evidence: 'https://github.com/sushant347/nepali-transliteration-excel-tool#readme',
      evidenceLabel: 'Verification and file-format limits',
      sections: [
        ['My contribution', 'I built the React document and spreadsheet editors, Django file APIs, and Electron startup flow for the local desktop application.'],
        ['Engineering decision', 'I separated sound-based transliteration from English dictionary lookup. A local lexicon offers alternative spellings and keeps processing on the device.'],
        ['Testing and limits', 'API and editor tests cover known inputs and file operations. A packaged Windows smoke test checked startup. A broader Nepali text benchmark and fluent-speaker review are still open. Excel import reads the first worksheet, and Word import supports a subset of formatting.'],
      ],
    },
  },
  {
    tech: ['React', 'Bootstrap', 'Chart.js', 'FastAPI', 'SQLAlchemy', 'MySQL'],
    github: 'https://github.com/sushant347/Crimson-College-CMS',
    frontend: 'https://github.com/sushant347/Crimson-College-CMS/tree/main/frontend',
    image: campusCmsImg,
    imageAlt: 'Campus Service Hub admin dashboard showing complaint trends and campus activity',
    caseStudy: {
      name: 'Campus Service Hub',
      status: 'College team project · local demo',
      summary: 'A role-based campus portal with a draft, preview, publish, and restore workflow for administrators.',
      evidence: 'https://github.com/sushant347/Crimson-College-CMS/blob/main/docs/CMS-REVIEW.md',
      evidenceLabel: 'Engineering review and test notes',
      sections: [
        ['My contribution', 'I worked on the admin editor for campus branding and navigation, the release comparison screen, and independent loading for analytics panels.'],
        ['Engineering decision', 'Administrators preview menus through the same server-side role filter used by the live site. New releases store a versioned snapshot, so restoring a menu preserves its release history.'],
        ['Testing and limits', 'Backend tests cover draft visibility, publishing, and upgrades. A frontend test covers keeping local edits after a version conflict. The demo uses seeded records, and the repository documents technical verification without a campus adoption study.'],
      ],
    },
  },
  {
    tech: ['React', 'Django REST', 'PaddleOCR', 'Python', 'Graph Correlation'],
    github: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System',
    image: cybercrimeImg,
    imageAlt: 'CIIS investigation workspace with evidence records and case actions',
    caseStudy: {
      name: 'CIIS',
      status: 'Forensics project · local setup',
      summary: 'Turns screenshots, chat exports, and receipts into a report whose findings can be checked against the evidence.',
      evidence: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System#readme',
      evidenceLabel: 'Pipeline architecture and test notes',
      sections: [
        ['My contribution', 'I built the evidence-processing pipeline that links OCR and entity extraction to case timelines, relationship analysis, and report generation.'],
        ['Engineering decision', 'Scoring rules are deterministic, and findings retain a written justification and a link to the evidence. The optional retrieval assistant checks its citations against stored case sources before returning an answer.'],
        ['Testing and limits', 'Automated checks cover extraction, correlation, reports, and the API. Routine CI uses OCR test doubles for repeatability, with the PaddleOCR integration checked separately. These tests establish software behavior, and accuracy on real cases still needs separate evaluation.'],
      ],
    },
  },
];

const otherProjects = [
  {
    title: 'CineMatch : Movie Recommendation System',
    category: 'AI / Recommendation System',
    tab: 'AI & ML',
    description:
      'Full-stack movie recommendation platform using collaborative filtering, TF-IDF content matching, and popularity-based ranking with explainable results.',
    tech: ['React', 'Django', 'PostgreSQL', 'NLP', 'ALS'],
    github: 'https://github.com/sushant347/CineMatch',
    image: cinematchImg,
  },
  {
    title: 'ElectroNest — Electronics E-Commerce',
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
    title: 'CineScope Intelligence : AI / NLP Web App',
    category: 'AI / NLP Web App',
    tab: 'AI & ML',
    description:
      'CineScope Intelligence analyzes movie reviews and returns sentiment insights with confidence scores, explainability output, and aspect-level analysis.',
    tech: ['React', 'Django', 'PostgreSQL', 'BERT NLP', 'Logistic Regression', 'SVM', 'VADER'],
    github: 'https://github.com/sushant347/CineScope-Intelligence',
    image: cinescopeImg,
  },
  {
    title: 'Nepali News Summarizer : AI News Aggregation Platform',
    category: 'AI / NLP Dashboard',
    tab: 'AI & ML',
    description:
      'AI-powered Nepali news dashboard that aggregates sources, generates concise Nepali summaries, analyzes sentiment, tracks trends, and serves results via API.',
    tech: ['React', 'Django REST', 'PostgreSQL', 'NLP', 'Sentiment Analysis'],
    github: 'https://github.com/sushant347/Nepali-News-Summarizer',
    image: nepaliNewsImg,
  },
  {
    title: 'Kharchi : AI / FinTech Web App',
    category: 'AI / FinTech Web App',
    tab: 'AI & ML',
    description:
      'AI-powered personal finance application that classifies expenses using NLP, forecasts spending trends, and provides practical savings insights.',
    tech: ['React', 'Django', 'Scikit-learn', 'NLP', 'PostgreSQL'],
    github: 'https://github.com/sushant347/Smart-Expense-Analyzer-with-ML-NLP-Django-React-',
    image: kharchiImg,
  },
  {
    title: 'UrbanWave E-commerce : Frontend Web Project',
    category: 'Frontend Web Project',
    tab: 'Web Apps',
    description:
      'E-commerce frontend with product listing, shopping cart flow, and checkout simulation built using vanilla web technologies.',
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
      'Arcade-style space shooter rebuilt with Python and Pygame, featuring wave progression, live score tracking, and fluid movement controls.',
    tech: ['Python', 'Pygame'],
    github: 'https://github.com/sushant347/Space-Invadar-Game',
    image: spaceInvaderImg,
  },
  {
    title: 'Snake Game',
    category: 'Game Development',
    tab: 'Games',
    description:
      'Classic Snake game with responsive keyboard controls, collision logic, progressive difficulty, and persistent high-score tracking.',
    tech: ['Python', 'Pygame'],
    github: 'https://github.com/sushant347/Snake-Game',
    image: snakeGameImg,
  },
];

const getProjectStep = (viewport) => {
  const [firstCard, secondCard] = viewport.children;
  if (!secondCard) return viewport.clientWidth;
  return secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left;
};

/* ─── Gallery Component ─── */
const Gallery = () => {
  const tabs = ['All', 'AI & ML', 'Web Apps', 'Games'];
  const [activeTab, setActiveTab] = useState('All');
  const [position, setPosition] = useState({ index: 0, last: 0 });
  const projectViewportRef = useRef(null);

  const filteredProjects = useMemo(
    () => otherProjects.filter((project) => activeTab === 'All' || project.tab === activeTab),
    [activeTab]
  );

  const updatePosition = (viewport) => {
    const step = getProjectStep(viewport);
    if (!step) return;
    const index = Math.max(0, Math.round(viewport.scrollLeft / step));
    const last = Math.round((viewport.scrollWidth - viewport.clientWidth) / step);
    setPosition((current) => current.index === index && current.last === last ? current : { index, last });
  };

  useEffect(() => {
    const viewport = projectViewportRef.current;
    updatePosition(viewport);
    const resizeObserver = new ResizeObserver(() => updatePosition(viewport));
    resizeObserver.observe(viewport);
    return () => resizeObserver.disconnect();
  }, [activeTab]);

  const scrollToProject = (index) => {
    const viewport = projectViewportRef.current;
    const nextIndex = Math.max(0, Math.min(index, position.last));
    viewport.scrollTo({
      left: nextIndex * getProjectStep(viewport),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  const handleProjectKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    const destinations = { ArrowLeft: position.index - 1, ArrowRight: position.index + 1, Home: 0, End: position.last };
    const nextIndex = destinations[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    scrollToProject(nextIndex);
  };

  return (
    <section
      id="gallery"
      className="relative min-h-screen py-20 sm:py-24 px-4 sm:px-6 overflow-hidden section-shell"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <header className="text-center mb-16 md:mb-20" data-aos="fade-down">
          <h2 className="text-4xl md:text-6xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Featured{' '}
            <span style={{ color: 'var(--accent-color)' }}>
              Work
            </span>
          </h2>
          <p
            className="max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Three case studies on building language tools, campus software, and reports that readers can verify against their sources.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => <FeaturedProject key={project.caseStudy.name} project={project} />)}
        </div>

        <section className="mt-20" aria-labelledby="other-projects-heading">
          <header className="mb-10 text-center">
            <h2 id="other-projects-heading" className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">Other projects</h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab ? 'text-white' : ''
                  }`}
                  style={{
                    background:
                      activeTab === tab ? 'var(--accent-color)' : 'var(--bg-tertiary)',
                    color: activeTab === tab ? '#ffffff' : 'var(--text-secondary)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </header>

          <div className="relative w-full max-w-6xl mx-auto">
            <div
              key={activeTab}
              ref={projectViewportRef}
              className="project-carousel-viewport"
              role="region"
              aria-label="Other projects gallery"
              tabIndex={0}
              onKeyDown={handleProjectKeyDown}
              onScroll={(event) => updatePosition(event.currentTarget)}
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.title}
                  className="project-carousel-card group relative rounded-2xl border flex flex-col overflow-hidden"
                  style={{
                    background: 'var(--card-bg)',
                    borderColor: 'var(--border-color)',
                    boxShadow: '0 12px 40px -16px var(--shadow-color)',
                  }}
                >
                  <div className="absolute top-0 left-0 w-full h-[3px] z-10" style={{ background: 'var(--accent-color)' }} />

                  {/* Banner */}
                  <div className="relative overflow-hidden h-44 sm:h-48 shrink-0">
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      decoding="async"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Bottom fade */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                    {/* Category badge */}
                    <span
                      className="absolute top-3 left-3 z-10 text-[11px] px-3 py-1 rounded-full font-semibold tracking-wide uppercase backdrop-blur-sm"
                      style={{
                        background: 'var(--card-bg)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="text-lg sm:text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--text-secondary)' }}>
                      {project.description}
                    </p>

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((item) => (
                        <span
                          key={`${project.title}-${item}`}
                          className="text-xs font-medium px-3 py-1 rounded-full"
                          style={{
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                      {(project.frontend || project.live) && (
                        <a
                          href={project.frontend || project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative z-10 flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:brightness-110"
                          style={{ background: 'var(--accent-color)' }}
                        >
                          <ExternalLink size={15} /> {project.frontend ? 'Frontend source' : 'Live Demo'}
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`relative z-10 inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03] ${
                          project.frontend || project.live ? 'flex-1' : 'w-full'
                        }`}
                        style={{
                          background: 'var(--bg-tertiary)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        <Github size={15} /> GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {position.last > 0 && (
              <>
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => scrollToProject(position.index - 1)}
                  disabled={position.index === 0}
                  className="certificate-carousel-control certificate-carousel-control-left"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => scrollToProject(position.index + 1)}
                  disabled={position.index >= position.last}
                  className="certificate-carousel-control certificate-carousel-control-right"
                >
                  <ChevronRight size={20} />
                </button>

                <div className="project-carousel-dots" role="group" aria-label="Choose project">
                  {filteredProjects.slice(0, position.last + 1).map((project, index) => (
                    <button
                      key={project.title}
                      type="button"
                      aria-label={`Scroll to ${project.title}`}
                      aria-current={position.index === index ? 'true' : undefined}
                      onClick={() => scrollToProject(index)}
                      className={`certificate-carousel-dot ${position.index === index ? 'is-active' : ''}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

      </div>
    </section>
  );
};

export default Gallery;
