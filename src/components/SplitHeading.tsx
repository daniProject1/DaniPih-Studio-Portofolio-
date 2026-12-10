import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  text: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Animates headline text word-by-word using GSAP + ScrollTrigger.
 * Exposes the full unbroken heading string via aria-label for screen readers
 * and honors prefers-reduced-motion automatically.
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

    if (prefersReducedMotion) {
      gsap.set(wordNodes, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          wordNodes,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            delay,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          wordNodes,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.68,
            delay,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, headingRef);

    return () => ctx.revert();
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
