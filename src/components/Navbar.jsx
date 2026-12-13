import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  ['gallery', 'Work'], ['about', 'About'], ['skills', 'Skills'],
  ['services', 'Collaboration'], ['certificates', 'Certificates'],
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menu = useRef(null);

  const navigation = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    navigation.current.querySelector('a')?.focus({ preventScroll: true });
    const dismiss = event => {
      if (!navigation.current.closest('header').contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')];
    const update = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 120).pop();
      setActive(current?.id || 'home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className="masthead" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false);
        menu.current.focus();
      }
    }} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap nav-inner">
        <a href="#home" className="wordmark" aria-label="Sushant Gautam, home" onClick={() => setOpen(false)}>
          SG<span>.</span>
        </a>
        <nav ref={navigation} aria-label="Main navigation" id="navigation" className={open ? 'nav-links expanded' : 'nav-links'}>
          {links.map(([id, label]) => (
            <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" type="button" aria-label="Toggle theme" onClick={toggleTheme}>
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight /></a>
          <button type="button" className="menu-button icon-button" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="navigation" aria-expanded={open} ref={menu} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
