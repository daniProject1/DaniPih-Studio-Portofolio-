import { useEffect, useRef, useState } from 'react';
import type {
  VantaEffectInstance,
  VantaNetOptions,
} from 'vanta/dist/vanta.net.min';

interface VantaNetBackgroundProps {
  className?: string;
}

type VantaStatus = 'idle' | 'active' | 'fallback';
type VantaNetFactory = (options: VantaNetOptions) => VantaEffectInstance;

interface WindowWithVanta extends Window {
  THREE?: unknown;
  VANTA?: {
    NET?: VantaNetFactory;
  };
}

function hasWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(context);
  } catch {
    return false;
  }
}

/**
 * Interactive monochrome Vanta.js NET WebGL background restricted exclusively to the Hero section.
 * Enforces strict monochrome styling (#0B0B0B base, subtle gray/silver lines & dots),
 * StrictMode-safe lifecycle cleanup, mobile density simplification, and automatic
 * static fallback when WebGL is unavailable or prefers-reduced-motion is enabled.
 */
export function VantaNetBackground({
  className = '',
}: VantaNetBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const vantaRef = useRef<VantaEffectInstance | null>(null);
  const [status, setStatus] = useState<VantaStatus>('idle');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;

    const cleanupVanta = () => {
      if (vantaRef.current) {
        try {
          vantaRef.current.destroy();
        } catch {
          // Ignore WebGL context disposal warnings on abrupt unmount
        }
        vantaRef.current = null;
      }
    };

    const initVanta = async () => {
      if (motionQuery.matches || !hasWebGLSupport()) {
        cleanupVanta();
        if (!cancelled) setStatus('fallback');
        return;
      }

      const container = containerRef.current;
      if (!container || vantaRef.current) return;

      try {
        const threeModule = await import('three');
        const win = window as WindowWithVanta;
        win.THREE = threeModule;

        const vantaModule = await import('vanta/dist/vanta.net.min');

        if (cancelled || !containerRef.current || vantaRef.current) return;

        const NET: VantaNetFactory | undefined =
          typeof vantaModule.default === 'function'
            ? vantaModule.default
            : win.VANTA?.NET;

        if (typeof NET !== 'function') {
          setStatus('fallback');
          return;
        }

        const isMobile = window.innerWidth < 768;

        const instance = NET({
          el: containerRef.current,
          THREE: threeModule,
          mouseControls: !isMobile,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1.0,
          scaleMobile: 1.0,
          backgroundColor: 0x0b0b0b,
          color: 0xa3a3a3,
          points: isMobile ? 7 : 10,
          maxDistance: isMobile ? 19 : 22,
          spacing: isMobile ? 19 : 17,
          showDots: true,
        });

        if (cancelled) {
          instance.destroy();
          return;
        }

        vantaRef.current = instance;
        setStatus('active');
      } catch {
        cleanupVanta();
        if (!cancelled) setStatus('fallback');
      }
    };

    void initVanta();

    const handleResize = () => {
      vantaRef.current?.resize?.();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        cleanupVanta();
        setStatus('fallback');
      } else {
        void initVanta();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
      cleanupVanta();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-vanta-hero="net"
      data-vanta-status={status}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* WebGL Canvas Host */}
      <div
        ref={containerRef}
        className={`h-full w-full transition-opacity duration-500 ${
          status === 'active' ? 'opacity-70' : 'opacity-0'
        }`}
      />

      {/* Static Monochrome Fallback for Reduced Motion / No WebGL */}
      {status !== 'active' && (
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(184, 184, 184, 0.16) 1px, transparent 0)',
            backgroundSize: '36px 36px',
          }}
        />
      )}

      {/* Readability Vignette Overlay preserving crisp white headline contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 72% at 32% 45%, rgba(11, 11, 11, 0.62) 0%, rgba(11, 11, 11, 0.25) 60%, rgba(11, 11, 11, 0.8) 100%)',
        }}
      />
    </div>
  );
}
