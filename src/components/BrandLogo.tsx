import { BRAND_INFO } from '../data/siteContent';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the official dark-surface DaniPih Studio logo asset (07-versi-gelap)
 * without altering proportions or recreating the symbol. Tight framing removes
 * excess outer matte padding from the 1056x660 source canvas while preserving
 * exact 1:1 original geometry and blending cleanly on dark surfaces.
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const dimensions =
    size === 'sm'
      ? 'h-8 w-[96px]'
      : size === 'lg'
        ? 'h-12 w-[144px]'
        : 'h-9 w-[108px]';

  return (
    <span
      className={`relative inline-block overflow-hidden align-middle shrink-0 select-none ${dimensions} ${className}`}
    >
      <img
        src={BRAND_INFO.logos.darkPrimary}
        alt="DaniPih Studio"
        width={1056}
        height={660}
        decoding="async"
        className="danipih-logo-dark-blend pointer-events-none absolute left-1/2 top-1/2 w-[174%] max-w-none -translate-x-1/2 -translate-y-1/2 h-auto"
      />
    </span>
  );
}
