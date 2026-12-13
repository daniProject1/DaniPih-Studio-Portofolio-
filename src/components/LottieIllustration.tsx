import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  DotLottieReact,
  setWasmUrl,
  type DotLottie,
} from '@lottiefiles/dotlottie-react';
import { LOTTIE_ASSETS, type LottieAssetId } from '../data/lottieAssets';

let wasmConfigured = false;
function ensureLocalDotLottieWasm() {
  if (wasmConfigured || typeof window === 'undefined') return;
  wasmConfigured = true;
  try {
    setWasmUrl('/assets/wasm/dotlottie-player.wasm');
  } catch {
    // Allow DotLottie fallback if custom WASM registration is unavailable
  }
}

interface LottieIllustrationProps {
  assetId: LottieAssetId;
  className?: string;
  canvasClassName?: string;
  playOnHover?: boolean;
  fallback?: ReactNode;
}

/**
 * Reusable lazy-loaded monochrome LottieFiles player (@lottiefiles/dotlottie-react).
 * - Uses locally hosted WASM & monochrome Lottie JSON assets (zero color accents, zero external CDN breakage).
 * - Defers mounting until near viewport via IntersectionObserver and pauses when scrolled out of view.
 * - Honors prefers-reduced-motion: reduce and provides seamless error/loading static fallback with zero CLS.
 */
export function LottieIllustration({
  assetId,
  className = '',
  canvasClassName = 'h-full w-full',
  playOnHover = false,
  fallback,
}: LottieIllustrationProps) {
  const asset = LOTTIE_ASSETS[assetId];
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [dotLottie, setDotLottie] = useState<DotLottie | null>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    ensureLocalDotLottieWasm();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEnteredViewport(true);
      setIsInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInViewport(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
        }
      },
      {
        rootMargin: '180px 0px',
        threshold: 0.05,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!dotLottie) return;

    const handleLoad = () => {
      setIsLoaded(true);
      setHasError(false);
    };
    const handleLoadError = () => {
      setHasError(true);
    };

    dotLottie.addEventListener('load', handleLoad);
    dotLottie.addEventListener('loadError', handleLoadError);

    return () => {
      dotLottie.removeEventListener('load', handleLoad);
      dotLottie.removeEventListener('loadError', handleLoadError);
    };
  }, [dotLottie]);

  useEffect(() => {
    if (!dotLottie || prefersReducedMotion || playOnHover) return;
    try {
      if (isInViewport) {
        dotLottie.play();
      } else {
        dotLottie.pause();
      }
    } catch {
      // Ignore playback state transitions before load completes
    }
  }, [dotLottie, isInViewport, prefersReducedMotion, playOnHover]);

  const handleMouseEnter = useCallback(() => {
    if (!dotLottie || prefersReducedMotion) return;
    try {
      if (playOnHover) {
        dotLottie.play();
      } else {
        dotLottie.setSpeed(Math.min(1.2, asset.speed + 0.25));
      }
    } catch {
      // Ignore pre-load hover
    }
  }, [dotLottie, prefersReducedMotion, playOnHover, asset.speed]);

  const handleMouseLeave = useCallback(() => {
    if (!dotLottie || prefersReducedMotion) return;
    try {
      if (playOnHover) {
        dotLottie.pause();
      } else {
        dotLottie.setSpeed(asset.speed);
      }
    } catch {
      // Ignore pre-load hover leave
    }
  }, [dotLottie, prefersReducedMotion, playOnHover, asset.speed]);

  const shouldRenderPlayer =
    !prefersReducedMotion && !hasError && hasEnteredViewport;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-lottie-id={asset.id}
      data-lottie-status={
        prefersReducedMotion
          ? 'reduced-motion'
          : hasError
            ? 'fallback'
            : isLoaded
              ? 'loaded'
              : hasEnteredViewport
                ? 'loading'
                : 'deferred'
      }
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Static Monochrome Fallback visible before load, on reduced motion, or on error */}
      {fallback && (!shouldRenderPlayer || !isLoaded) && (
        <div className="absolute inset-0 flex items-center justify-center">
          {fallback}
        </div>
      )}

      {shouldRenderPlayer && (
        <DotLottieReact
          src={asset.src}
          loop={asset.loop}
          autoplay={playOnHover ? false : asset.autoplay}
          speed={asset.speed}
          dotLottieRefCallback={setDotLottie}
          renderConfig={{ autoResize: true, devicePixelRatio: 2 }}
          className={`${canvasClassName} transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
