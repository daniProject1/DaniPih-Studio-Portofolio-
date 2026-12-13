import { useMemo, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import type { AnalyticsRangePreset } from '../../types/product';
import type { AnalyticsSummary } from '../../utils/analyticsAggregator';

interface VisitorAnalyticsChartProps {
  summary: AnalyticsSummary;
  rangePreset: AnalyticsRangePreset;
  customStart: string;
  customEnd: string;
  onRangeChange: (preset: AnalyticsRangePreset) => void;
  onCustomDatesChange: (start: string, end: string) => void;
  compact?: boolean;
}

type ChartMetric = 'pageViews' | 'sessions' | 'productViews';

const METRIC_LABELS: Record<ChartMetric, string> = {
  pageViews: 'Page Views',
  sessions: 'Sesi Pengunjung',
  productViews: 'Kunjungan Produk',
};

export function VisitorAnalyticsChart({
  summary,
  rangePreset,
  customStart,
  customEnd,
  onRangeChange,
  onCustomDatesChange,
  compact = false,
}: VisitorAnalyticsChartProps) {
  const [metric, setMetric] = useState<ChartMetric>('pageViews');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = summary.dailySeries;
  const hasAnyTraffic =
    summary.totalPageViews > 0 ||
    summary.totalSessions > 0 ||
    summary.totalProductViews > 0;

  const { maxValue, points, areaPath, linePath } = useMemo(() => {
    const width = 760;
    const height = compact ? 200 : 240;
    const padX = 24;
    const padTop = 18;
    const padBottom = 28;
    const plotW = width - padX * 2;
    const plotH = height - padTop - padBottom;

    const values = series.map((d) => d[metric]);
    const maxVal = Math.max(4, ...values);

    const pts = series.map((d, idx) => {
      const ratioX = series.length > 1 ? idx / (series.length - 1) : 0.5;
      const x = padX + ratioX * plotW;
      const y = padTop + plotH - (d[metric] / maxVal) * plotH;
      return { x, y, item: d };
    });

    const line = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const baselineY = padTop + plotH;
    const area =
      pts.length > 0
        ? `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${baselineY} L ${pts[0].x.toFixed(1)} ${baselineY} Z`
        : '';

    return {
      maxValue: maxVal,
      points: pts,
      areaPath: area,
      linePath: line,
    };
  }, [series, metric, compact]);

  const activePoint =
    hoveredIdx !== null && points[hoveredIdx]
      ? points[hoveredIdx]
      : points[points.length - 1] ?? null;

  const chartHeight = compact ? 200 : 240;

  return (
    <div className="rounded-lg border border-hairline bg-surface p-5 sm:p-6">
      {/* Header + Filter Rentang Waktu */}
      <div className="flex flex-col gap-4 border-b border-hairline pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
            Visitor Analytics · Data Real-Time Firestore
          </p>
          <h3 className="mt-1 text-base font-semibold tracking-tight text-ink sm:text-lg">
            Tren Kunjungan Website &amp; Produk
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: '7d', label: '7 Hari' },
              { id: '30d', label: '30 Hari' },
              { id: '90d', label: '90 Hari' },
              { id: 'custom', label: 'Kustom' },
            ] as const
          ).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onRangeChange(preset.id)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                rangePreset === preset.id
                  ? 'border-ink bg-accent-solid text-accent-contrast'
                  : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Custom Date Range jika dipilih */}
      {rangePreset === 'custom' && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-md border border-hairline bg-canvas p-3 text-xs">
          <label className="flex items-center gap-2 text-ink-secondary">
            <span>Mulai</span>
            <input
              type="date"
              value={customStart}
              max={customEnd}
              onChange={(e) => onCustomDatesChange(e.target.value, customEnd)}
              className="rounded border border-hairline bg-surface px-2 py-1 text-xs text-ink"
            />
          </label>
          <label className="flex items-center gap-2 text-ink-secondary">
            <span>Sampai</span>
            <input
              type="date"
              value={customEnd}
              min={customStart}
              onChange={(e) => onCustomDatesChange(customStart, e.target.value)}
              className="rounded border border-hairline bg-surface px-2 py-1 text-xs text-ink"
            />
          </label>
        </div>
      )}

      {/* Switcher Metrik + Ringkasan Periode */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['pageViews', 'sessions', 'productViews'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMetric(key)}
              className={`rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                metric === key
                  ? 'border-hairline-strong bg-elevated text-ink'
                  : 'border-transparent text-ink-subtle hover:text-ink'
              }`}
            >
              {METRIC_LABELS[key]}
            </button>
          ))}
        </div>

        <p className="font-mono text-[11px] text-ink-subtle tabular-nums">
          Periode: {summary.rangeStartKey} s/d {summary.rangeEndKey}
        </p>
      </div>

      {/* Area Grafik Monokrom */}
      {!hasAnyTraffic ? (
        <div className="mt-5 flex flex-col items-center justify-center rounded-md border border-dashed border-hairline bg-canvas px-6 py-12 text-center">
          <BarChart3 className="h-6 w-6 text-ink-subtle" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-ink">
            Data kunjungan belum tersedia pada rentang ini
          </p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-ink-secondary">
            Statistik pengunjung dan detail produk direkam otomatis tanpa data
            pribadi saat situs publik dibuka. Grafik akan terisi secara nyata
            segera setelah kunjungan masuk.
          </p>
        </div>
      ) : (
        <div className="mt-5">
          {/* Tooltip Bar Interaktif */}
          {activePoint && (
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline bg-canvas px-3.5 py-2 text-xs">
              <span className="font-medium text-ink">
                {activePoint.item.label} ({activePoint.item.dateKey})
              </span>
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tabular-nums">
                <span className="text-ink">
                  Page Views: <strong>{activePoint.item.pageViews}</strong>
                </span>
                <span className="text-ink-secondary">
                  Sesi: <strong>{activePoint.item.sessions}</strong>
                </span>
                <span className="text-ink-secondary">
                  Produk: <strong>{activePoint.item.productViews}</strong>
                </span>
              </div>
            </div>
          )}

          <div className="relative w-full overflow-hidden rounded-md border border-hairline bg-canvas p-2">
            <svg
              viewBox={`0 0 760 ${chartHeight}`}
              className="h-auto w-full text-ink"
              role="img"
              aria-label={`Grafik ${METRIC_LABELS[metric]} dari ${summary.rangeStartKey} hingga ${summary.rangeEndKey}`}
            >
              {/* Grid horizontal halus */}
              {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                const y = 18 + (chartHeight - 46) * (1 - step);
                const val = Math.round(maxValue * step);
                return (
                  <g key={step}>
                    <line
                      x1="24"
                      x2="736"
                      y1={y}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.1"
                      strokeDasharray={step === 0 ? undefined : '3 4'}
                    />
                    <text
                      x="20"
                      y={y + 3}
                      textAnchor="end"
                      fill="currentColor"
                      fillOpacity="0.45"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Area fill monokrom */}
              {areaPath && (
                <path
                  d={areaPath}
                  fill="currentColor"
                  fillOpacity="0.08"
                />
              )}

              {/* Garis tren utama */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}

              {/* Titik data + hitbox interaktif */}
              {points.map((pt, idx) => {
                const isSelected =
                  hoveredIdx === idx ||
                  (hoveredIdx === null && idx === points.length - 1);
                const showTick =
                  series.length <= 10 ||
                  idx === 0 ||
                  idx === series.length - 1 ||
                  idx % Math.ceil(series.length / 6) === 0;
                return (
                  <g key={pt.item.dateKey}>
                    <rect
                      x={pt.x - Math.max(8, 350 / Math.max(1, series.length))}
                      y={12}
                      width={Math.max(16, 700 / Math.max(1, series.length))}
                      height={chartHeight - 24}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                    />
                    {isSelected && (
                      <line
                        x1={pt.x}
                        x2={pt.x}
                        y1={18}
                        y2={chartHeight - 28}
                        stroke="currentColor"
                        strokeOpacity="0.25"
                        strokeDasharray="2 3"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 4.5 : series.length <= 31 ? 2.5 : 0}
                      fill="currentColor"
                    />
                    {showTick && (
                      <text
                        x={pt.x}
                        y={chartHeight - 8}
                        textAnchor="middle"
                        fill="currentColor"
                        fillOpacity="0.55"
                        fontSize="9.5"
                      >
                        {pt.item.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-2.5 text-[11px] text-ink-subtle">
            Catatan metodologi: &ldquo;Sesi Pengunjung&rdquo; dihitung dari sesi
            browser anonim per periode (bukan pelacakan IP/identitas pribadi).
          </p>
        </div>
      )}
    </div>
  );
}
