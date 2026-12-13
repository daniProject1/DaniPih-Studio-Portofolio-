import { BRAND_INFO } from '../data/siteContent';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  forceDark?: boolean;
}

/**
 * Renders the official DaniPih Studio logo assets without altering proportions
 * or recreating the symbol:
 * - Dark Mode: 07-versi-gelap (screen-blended matte compensation)
 * - Light Mode: 00-logo-utama (multiply-blended on light canvas)
 */
export function BrandLogo({
  size = 'md',
  className = '',
  forceDark = false,
}: BrandLogoProps) {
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
        className={`danipih-logo-dark-blend pointer-events-none absolute left-1/2 top-1/2 w-[174%] max-w-none -translate-x-1/2 -translate-y-1/2 h-auto ${
          forceDark ? 'block' : 'hidden dark:block'
        }`}
      />
      {!forceDark && (
        <img
          src={BRAND_INFO.logos.lightPrimary}
          alt="DaniPih Studio"
          width={1400}
          height={560}
          decoding="async"
          className="danipih-logo-light-blend pointer-events-none block dark:hidden absolute left-1/2 top-1/2 w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 h-auto"
        />
      )}
    </span>
  );
}
