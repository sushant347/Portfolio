import React from 'react';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/latin-500.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { ProjectStory } from './components/FeaturedProject';
import Gallery, { featuredProjects } from './pages/Gallery';
import About from './pages/About';
import Services from './pages/Services';
import Skills from './pages/Skills';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import './App.css';

export default function App({ initialPath = '/' }) {
  const pathname = typeof window === 'undefined' ? initialPath : window.location.pathname;
  const query = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
  const pathParts = pathname.split('/').filter(Boolean);
  const projectSlug = pathParts[0] === 'projects' ? pathParts[1] : query.get('project');
  const project = featuredProjects.find(
    (p) => p.caseStudy.name.toLowerCase().replaceAll(' ', '-') === projectSlug,
  );
  const archive = pathParts[0] === 'archive' ? pathParts[1] : query.get('archive');
  if (project || archive)
    return (
      <ThemeProvider>
        <main className="wrap story-page">
          <a className="text-link" href="/#gallery">
            ← Back to portfolio
          </a>
          {project ? (
            <ProjectStory project={project} />
          ) : archive === 'certificates' ? (
            <Certificates all />
          ) : (
            <Gallery archive />
          )}
        </main>
      </ThemeProvider>
    );
  return (
    <ThemeProvider>
      <a className="skip-link" href="#gallery">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Home />
        <Gallery />
        <About />
        <Skills />
        <Services />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
