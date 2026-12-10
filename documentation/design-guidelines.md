# DaniPih Studio — Design Guidelines

**Visual Direction:** Dark Premium · Modern Corporate  
**Tagline:** Human-led. AI-powered. Built for the future.

## 1. Color Palette

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Primary Background | `--color-canvas` | `#0B0B0B` | Main page canvas, header, footer, alternating sections |
| Secondary Background | `--color-surface` | `#151515` | Alternating section bands, cards, modal panels |
| Elevated Surface | `--color-elevated` | `#222222` | Interactive hover surfaces, subtle secondary containers |
| Primary Text | `--color-ink` | `#FFFFFF` | Headings, primary CTAs, active navigation states |
| Secondary Text | `--color-ink-secondary` | `#B8B8B8` | Body copy, descriptions, secondary links |
| Muted / Subtle Text | `--color-ink-muted` / `--color-ink-subtle` | `#777777` / `#949494` | Hairline captions, stage counters, quiet metadata |
| Structural Border | `--color-hairline` | `#292929` | 1px hairline section dividers and card boundaries |

## 2. Typography

- **Headings (`h1`–`h4`)**: `Space Grotesk` (SemiBold 600 / Bold 700), tight display tracking (`-0.025em` to `-0.03em`), `text-wrap: balance`.
- **Body Prose**: `Inter` (Regular 400), base `15px–16px`, `1.5–1.7` line-height.
- **UI Labels & Controls**: `Inter` (Medium 500), single-line controls (`whitespace-nowrap`), tabular numerals (`tabular-nums`) for stage numbers, indexes, and category counts.

## 3. Official Logo Integration

- **Header, Mobile Navigation, Footer & Dark Brand Plates**: `/assets/aistudio/07-versi-gelap_3b5f9811.png` framed strictly at native aspect ratio via `BrandLogo` with screen-blend matte compensation so original geometry is preserved without distortion.
- **Favicon & App Icon Specimen**: `/assets/aistudio/01-ikon-app_9dbc48f5.png`.
- **Completed Brand Identity Showcase**: `/assets/aistudio/05-emblem_9ca78ec1.png` displayed on a subtle `#EDEDED` plate with `mix-blend-multiply` to preserve original contrast without inner border artifacts.
- Never distort proportions, recreate the symbol, or substitute unofficial marks.

## 4. Layout & Component Architecture

- **Maximum Content Width**: `1200px` centered (`max-w-[1200px]`), generous horizontal padding (`20px` mobile, `32px` tablet/desktop).
- **Responsive Breakpoints**:
  - Mobile: `320px–767px` (hamburger drawer, single-column stacking, minimum `44px` tap targets).
  - Tablet: `768px–1023px` (2-column grids where appropriate, drawer navigation).
  - Desktop: `1024px+` (3-zone sticky top bar, asymmetric 2+3 services grid, 2-column portfolio grid, sticky 7-stage process inspector).
- **Metadata Discipline**: Classifications and dates use clean unboxed inline typography (`Completed Project · Website · 2026`) rather than pill badges.
- **Motion & Accessibility**: Compositor-only `opacity` and `transform` reveals honoring `prefers-reduced-motion`, visible keyboard focus rings (`:focus-visible`), semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, and ARIA dialog modals supporting Escape dismissal.
