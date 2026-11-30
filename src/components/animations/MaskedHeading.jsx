import { useEffect, useRef, useState } from 'react';

function tokenizeWords(text) {
  if (!text) return [];
  return String(text).trim().split(/\s+/).filter(Boolean);
}

/**
 * Word-by-word masked reveal heading.
 * Preserves a single clean screen-reader label (`aria-label`), natural word wrapping
 * across lines on mobile, and clipped per-word upward slide with a short stagger.
 */
export default function MaskedHeading({
  as: Tag = 'h2',
  id,
  title = '',
  highlight = '',
  highlightClass = 'grad-serif',
  className = '',
  immediate = false
}) {
  const headingRef = useRef(null);
  const [inView, setInView] = useState(immediate);

  const titleWords = tokenizeWords(title);
  const highlightWords = tokenizeWords(highlight);
  const accessibleText = [title, highlight].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();

  useEffect(() => {
    if (immediate || inView) {
      setInView(true);
      return;
    }

    const el = headingRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    // Mid-page refresh safeguard: reveal immediately if already in or above viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setInView(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate, inView, accessibleText]);

  let wordIdx = 0;

  return (
    <Tag
      id={id}
      ref={headingRef}
      aria-label={accessibleText}
      className={`rb-masked-heading ${inView ? 'is-in' : ''} ${className}`}
    >
      <span className="sr-only">{accessibleText}</span>
      <span aria-hidden="true">
        {titleWords.map((word, i) => {
          const currentIdx = wordIdx++;
          return (
            <span key={`t-${i}-${word}`}>
              <span className="rb-word-mask">
                <span className="rb-word-inner" style={{ '--wi': currentIdx }}>
                  {word}
                </span>
              </span>
              {(i < titleWords.length - 1 || highlightWords.length > 0) && ' '}
            </span>
          );
        })}

        {highlightWords.length > 0 && (
          <span className="inline">
            {highlightWords.map((word, i) => {
              const currentIdx = wordIdx++;
              return (
                <span key={`h-${i}-${word}`}>
                  <span className="rb-word-mask">
                    <span
                      className={`rb-word-inner ${highlightClass}`}
                      style={{ '--wi': currentIdx }}
                    >
                      {word}
                    </span>
                  </span>
                  {i < highlightWords.length - 1 && ' '}
                </span>
              );
            })}
          </span>
        )}
      </span>
    </Tag>
  );
}
