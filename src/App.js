import React from 'react';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/latin-500.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Services from './pages/Services';
import Skills from './pages/Skills';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import './App.css';

export default function App() {
  return (
    <ThemeProvider>
      <a className="skip-link" href="#gallery">Skip to projects</a>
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
