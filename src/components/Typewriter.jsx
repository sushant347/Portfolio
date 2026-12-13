import React, { useEffect, useState } from 'react';

export default function Typewriter({ text }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const start = () => {
      window.clearTimeout(timer);
      if (motion.matches) {
        setCount(text.length);
        return;
      }
      let index = 0;
      const type = () => {
        index += 1;
        setCount(index);
        if (index < text.length) {
          timer = window.setTimeout(type, text[index - 1] === ' ' ? 105 : 44 + (index % 4) * 11);
        }
      };
      type();
    };
    start();
    motion.addEventListener?.('change', start);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener?.('change', start);
    };
  }, [text]);

  // Keep complete words in the layout so the line breaks stay fixed as letters appear.
  let offset = 0;
  return (
    <span className="typewriter">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, index) => {
          const visible = count - offset;
          offset += word.length + 1;
          const end = Math.max(0, visible);
          return (
            <React.Fragment key={index}>
              {index > 0 && ' '}
              <span className="typed-word">
                {word.slice(0, end)}
                {visible >= 0 && visible <= word.length && <span className="caret" />}
                <span className="untyped">{word.slice(end)}</span>
              </span>
            </React.Fragment>
          );
        })}
      </span>
    </span>
  );
}
