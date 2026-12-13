import type { ServiceDiagramType } from '../data/services';
import { SERVICE_DIAGRAM_TO_LOTTIE_ID } from '../data/lottieAssets';
import { LottieIllustration } from './LottieIllustration';

interface ServiceDiagramProps {
  type: ServiceDiagramType;
}

function StaticServiceSchematic({ type }: ServiceDiagramProps) {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      {type === 'web-architecture' && (
        <svg viewBox="0 0 320 100" className="h-full w-full max-w-[300px]" fill="none">
          <rect x="12" y="10" width="296" height="80" rx="4" stroke="var(--border-hairline)" strokeWidth="1.25" />
          <line x1="12" y1="26" x2="308" y2="26" stroke="var(--border-hairline)" strokeWidth="1" />
          <rect x="24" y="16" width="28" height="4" rx="1" fill="var(--text-subtle)" />
          <rect x="236" y="16" width="16" height="4" rx="1" fill="var(--border-strong)" />
          <rect x="258" y="16" width="16" height="4" rx="1" fill="var(--border-strong)" />
          <rect x="280" y="16" width="18" height="4" rx="1" fill="var(--text-primary)" />
          <rect x="24" y="38" width="120" height="8" rx="1" fill="var(--text-primary)" fillOpacity="0.9" />
          <rect x="24" y="52" width="96" height="4" rx="1" fill="var(--text-subtle)" />
          <rect x="24" y="61" width="76" height="4" rx="1" fill="var(--border-strong)" />
          <rect x="24" y="72" width="44" height="10" rx="2" fill="var(--text-primary)" />
          <rect x="166" y="36" width="130" height="46" rx="2" stroke="var(--border-strong)" strokeWidth="1" fill="var(--bg-surface)" />
          <line x1="166" y1="82" x2="296" y2="36" stroke="var(--border-hairline)" strokeWidth="1" />
          <rect x="190" y="48" width="82" height="22" stroke="var(--text-subtle)" strokeWidth="1" />
        </svg>
      )}

      {type === 'uiux-grid' && (
        <svg viewBox="0 0 320 100" className="h-full w-full max-w-[300px]" fill="none">
          {[20, 68, 116, 164, 212, 260].map((x) => (
            <rect
              key={x}
              x={x}
              y="10"
              width="36"
              height="80"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
          ))}
          <rect x="20" y="22" width="132" height="24" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="164" y="22" width="132" height="56" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeOpacity="0.45" strokeWidth="1" />
          <rect x="20" y="54" width="60" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="92" y="54" width="60" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <line x1="180" y1="40" x2="262" y2="40" stroke="var(--text-primary)" strokeWidth="1.5" />
          <line x1="180" y1="52" x2="244" y2="52" stroke="var(--text-subtle)" strokeWidth="1.25" />
          <line x1="180" y1="62" x2="226" y2="62" stroke="var(--border-strong)" strokeWidth="1.25" />
        </svg>
      )}

      {type === 'brand-geometry' && (
        <svg viewBox="0 0 240 100" className="h-full w-full max-w-[230px]" fill="none">
          <line x1="20" y1="50" x2="220" y2="50" stroke="var(--border-hairline)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="120" y1="8" x2="120" y2="92" stroke="var(--border-hairline)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="120" cy="50" r="36" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="84" y="14" width="72" height="72" stroke="var(--border-hairline)" strokeWidth="1" />
          <path d="M98 38L116 70L142 28" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="square" />
          <line x1="124" y1="70" x2="148" y2="30" stroke="var(--text-subtle)" strokeWidth="1.25" />
          <circle cx="98" cy="38" r="2.5" fill="var(--text-primary)" />
          <circle cx="142" cy="28" r="2.5" fill="var(--text-primary)" />
        </svg>
      )}

      {type === 'ai-pipeline' && (
        <svg viewBox="0 0 240 100" className="h-full w-full max-w-[230px]" fill="none">
          <rect x="14" y="34" width="46" height="32" rx="2" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="97" y="26" width="46" height="48" rx="2" fill="var(--bg-elevated)" stroke="var(--text-primary)" strokeOpacity="0.6" strokeWidth="1.25" />
          <rect x="180" y="34" width="46" height="32" rx="2" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <line x1="60" y1="50" x2="97" y2="50" stroke="var(--text-subtle)" strokeWidth="1.25" />
          <line x1="143" y1="50" x2="180" y2="50" stroke="var(--text-primary)" strokeWidth="1.25" />
          <rect x="24" y="46" width="26" height="3" fill="var(--text-subtle)" />
          <rect x="24" y="53" width="18" height="3" fill="var(--border-strong)" />
          <rect x="107" y="40" width="26" height="3" fill="var(--text-primary)" />
          <rect x="107" y="48" width="20" height="3" fill="var(--text-secondary)" />
          <rect x="107" y="56" width="26" height="3" fill="var(--text-subtle)" />
          <rect x="190" y="48" width="26" height="4" fill="var(--text-primary)" />
        </svg>
      )}

      {type === 'digital-product' && (
        <svg viewBox="0 0 240 100" className="h-full w-full max-w-[230px]" fill="none">
          <rect x="30" y="14" width="106" height="72" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="104" y="26" width="106" height="60" rx="3" fill="var(--bg-canvas)" stroke="var(--text-primary)" strokeOpacity="0.55" strokeWidth="1.25" />
          <rect x="42" y="26" width="48" height="5" fill="var(--text-subtle)" />
          <rect x="42" y="37" width="34" height="3" fill="var(--border-strong)" />
          <rect x="118" y="40" width="54" height="5" fill="var(--text-primary)" />
          <rect x="118" y="51" width="78" height="3" fill="var(--text-subtle)" />
          <rect x="118" y="60" width="60" height="3" fill="var(--border-strong)" />
          <rect x="118" y="70" width="32" height="7" rx="1" fill="var(--text-primary)" />
        </svg>
      )}
    </div>
  );
}

/**
 * Monochrome animated Lottie illustration for each of the 5 DaniPih Studio core services,
 * backed by a crisp architectural SVG fallback for instant first-paint, reduced motion, or error safety.
 */
export function ServiceDiagram({ type }: ServiceDiagramProps) {
  const lottieAssetId = SERVICE_DIAGRAM_TO_LOTTIE_ID[type];

  return (
    <div
      className="relative h-32 w-full overflow-hidden rounded-lg border border-hairline bg-canvas"
      aria-hidden="true"
    >
      <LottieIllustration
        assetId={lottieAssetId}
        className="h-full w-full p-2"
        canvasClassName="h-full w-full max-w-[300px]"
        fallback={<StaticServiceSchematic type={type} />}
      />
    </div>
  );
}
