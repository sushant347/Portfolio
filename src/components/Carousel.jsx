import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Carousel({ label, children }) {
  const rail = useRef(null);
  const [position, setPosition] = useState({ index: 0, last: 0 });

  useEffect(() => {
    const viewport = rail.current;
    const measure = () => {
      const [first, second] = viewport.children;
      if (!second) return;
      const step = second.offsetLeft - first.offsetLeft;
      if (!step) return;
      const last = Math.round((viewport.scrollWidth - viewport.clientWidth) / step);
      const index = Math.min(last, Math.max(0, Math.round(viewport.scrollLeft / step)));
      setPosition(old => old.index === index && old.last === last ? old : { index, last });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    viewport.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      viewport.removeEventListener('scroll', measure);
    };
  }, [children.length]);

  const move = index => {
    const viewport = rail.current;
    const target = viewport.children[Math.max(0, Math.min(index, position.last))];
    viewport.scrollTo({ left: target.offsetLeft, behavior: 'auto' });
  };
  const onKeyDown = event => {
    if (event.target !== event.currentTarget) return;
    const keys = { ArrowLeft: position.index - 1, ArrowRight: position.index + 1, Home: 0, End: position.last };
    if (keys[event.key] !== undefined) {
      event.preventDefault();
      move(keys[event.key]);
    }
  };
  return (
    <div className="carousel">
      <div ref={rail} className="rail" role="region" aria-label={label} tabIndex={0} onKeyDown={onKeyDown}>
        {children}
      </div>
      {position.last > 0 && (
        <div className="rail-nav">
          <button type="button" className="icon-button" disabled={position.index === 0} onClick={() => move(position.index - 1)} aria-label={'Previous ' + label}><ArrowLeft /></button>
          <div className="rail-dots">
            {children.slice(0, position.last + 1).map((item, index) => (
              <button type="button" key={item.key} aria-current={index === position.index ? 'true' : undefined}
                aria-label={label + ', position ' + (index + 1)} onClick={() => move(index)} />
            ))}
          </div>
          <button type="button" className="icon-button" disabled={position.index === position.last} onClick={() => move(position.index + 1)} aria-label={'Next ' + label}><ArrowRight /></button>
        </div>
      )}
    </div>
  );
}
