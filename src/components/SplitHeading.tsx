import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  text: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Animates headline text word-by-word using GSAP triggered by a live IntersectionObserver.
 * Unlike cached pixel-offset ScrollTriggers, IntersectionObserver always reflects real viewport
 * entry even when async content (such as Firestore products or accordions) changes page height above it.
 */
export function SplitHeading({
  as = 'h2',
  id,
  text,
  className = '',
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const wordNodes = el.querySelectorAll<HTMLElement>('.gsap-split-word');
    if (wordNodes.length === 0) return;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      gsap.set(wordNodes, { yPercent: 0, opacity: 1, clearProps: 'transform' });
      return;
    }

    let hasRevealed = false;
    let observer: IntersectionObserver | null = null;
    let tween: gsap.core.Tween | null = null;

    const revealWords = (instant = false) => {
      if (hasRevealed) return;
      hasRevealed = true;
      observer?.disconnect();

      if (instant) {
        gsap.set(wordNodes, { yPercent: 0, opacity: 1, clearProps: 'transform' });
        return;
      }

      tween = gsap.fromTo(
        wordNodes,
        { yPercent: 42, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.32,
          delay,
          stagger: 0.022,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    };

    if (immediate) {
      revealWords(false);
      return () => {
        tween?.kill();
      };
    }

    // If heading is already inside, near, or above the viewport on mount, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 160) {
      revealWords(rect.bottom < 0);
      return () => {
        tween?.kill();
      };
    }

    gsap.set(wordNodes, { yPercent: 42, opacity: 0 });

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 160) {
          revealWords(false);
        }
      },
      {
        rootMargin: '160px 0px 160px 0px',
        threshold: 0,
      }
    );

    observer.observe(el);

    return () => {
      observer?.disconnect();
      tween?.kill();
      gsap.set(wordNodes, { yPercent: 0, opacity: 1, clearProps: 'transform' });
    };
  }, [text, immediate, delay]);

  const Tag = as;

  return (
    <Tag
      ref={headingRef}
      id={id}
      aria-label={text}
      className={className}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        >
          <span className="gsap-split-word inline-block will-change-transform">
            {word}
          </span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
