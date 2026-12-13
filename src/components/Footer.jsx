import React from 'react';
import { ArrowUp, Github, Instagram, Mail } from 'lucide-react';
import { contactEmailLink } from '../contactDetails';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Sushant Gautam</span>
        <div className="inline-links">
          <a href="https://github.com/sushant347" aria-label="GitHub"><Github /></a>
          <a href="https://www.instagram.com/sushantgautam258/" aria-label="Instagram"><Instagram /></a>
          <a href={contactEmailLink} aria-label="Email"><Mail /></a>
        </div>
        <a href="#home">Back to top <ArrowUp /></a>
      </div>
    </footer>
  );
}
