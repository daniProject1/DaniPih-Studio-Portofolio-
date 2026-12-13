import type { AnalyticsEvent, AnalyticsRangePreset } from '../types/product';

export interface DailyAnalyticsPoint {
  dateKey: string;
  label: string;
  pageViews: number;
  sessions: number;
  productViews: number;
}

export interface AnalyticsSummary {
  totalSessions: number;
  totalPageViews: number;
  totalProductViews: number;
  previousSessions: number | null;
  previousPageViews: number | null;
  sessionsDeltaPct: number | null;
  pageViewsDeltaPct: number | null;
  dailySeries: DailyAnalyticsPoint[];
  productViewCounts: Record<string, number>;
  rangeStartKey: string;
  rangeEndKey: string;
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function addDays(date: Date, delta: number): Date {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + delta);
  return copy;
}

function formatShortLabel(dateKey: string): string {
  const date = parseDateKey(dateKey);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
  }).format(date);
}

export function resolveDateRangeKeys(
  preset: AnalyticsRangePreset,
  now: Date = new Date(),
  customStart?: string,
  customEnd?: string
): { startKey: string; endKey: string; dayCount: number } {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (preset === 'custom' && customStart && customEnd && customStart <= customEnd) {
    const startDate = parseDateKey(customStart);
    const endDate = parseDateKey(customEnd);
    const diffDays = Math.max(
      1,
      Math.min(
        180,
        Math.round((endDate.getTime() - startDate.getTime()) / 86_400_000) + 1
      )
    );
    return {
      startKey: formatDateKey(startDate),
      endKey: formatDateKey(addDays(startDate, diffDays - 1)),
      dayCount: diffDays,
    };
  }

  const days = preset === '7d' ? 7 : preset === '90d' ? 90 : 30;
  const startDate = addDays(today, -(days - 1));
  return {
    startKey: formatDateKey(startDate),
    endKey: formatDateKey(today),
    dayCount: days,
  };
}

function computeDeltaPct(current: number, previous: number): number | null {
  if (previous <= 0) return null;
  return Math.round(((current - previous) / previous) * 100);
}

/**
 * Pure aggregation engine turning real Firestore analyticsEvents into
 * daily time-series, period comparisons, and per-product view totals.
 * Never fabricates data when events are empty.
 */
export function aggregateAnalyticsEvents(
  events: AnalyticsEvent[],
  preset: AnalyticsRangePreset,
  options?: {
    now?: Date;
    customStart?: string;
    customEnd?: string;
  }
): AnalyticsSummary {
  const { startKey, endKey, dayCount } = resolveDateRangeKeys(
    preset,
    options?.now,
    options?.customStart,
    options?.customEnd
  );

  const startDate = parseDateKey(startKey);
  const prevEndDate = addDays(startDate, -1);
  const prevStartDate = addDays(prevEndDate, -(dayCount - 1));
  const prevStartKey = formatDateKey(prevStartDate);
  const prevEndKey = formatDateKey(prevEndDate);

  const buckets = new Map<
    string,
    { pageViews: number; productViews: number; sessions: Set<string> }
  >();

  for (let i = 0; i < dayCount; i += 1) {
    const key = formatDateKey(addDays(startDate, i));
    buckets.set(key, { pageViews: 0, productViews: 0, sessions: new Set() });
  }

  const currentSessions = new Set<string>();
  const previousSessions = new Set<string>();
  let totalPageViews = 0;
  let totalProductViews = 0;
  let prevPageViews = 0;
  const productViewCounts: Record<string, number> = {};

  for (const event of events) {
    if (event.dateKey >= startKey && event.dateKey <= endKey) {
      const bucket = buckets.get(event.dateKey);
      if (event.sessionHash) {
        currentSessions.add(event.sessionHash);
        bucket?.sessions.add(event.sessionHash);
      }
      if (event.type === 'page_view') {
        totalPageViews += 1;
        if (bucket) bucket.pageViews += 1;
      } else if (event.type === 'product_view') {
        totalProductViews += 1;
        if (bucket) bucket.productViews += 1;
        if (event.productId) {
          productViewCounts[event.productId] =
            (productViewCounts[event.productId] ?? 0) + 1;
        }
      }
    } else if (event.dateKey >= prevStartKey && event.dateKey <= prevEndKey) {
      if (event.sessionHash) {
        previousSessions.add(event.sessionHash);
      }
      if (event.type === 'page_view') {
        prevPageViews += 1;
      }
    }
  }

  const dailySeries: DailyAnalyticsPoint[] = Array.from(buckets.entries()).map(
    ([dateKey, bucket]) => ({
      dateKey,
      label: formatShortLabel(dateKey),
      pageViews: bucket.pageViews,
      sessions: bucket.sessions.size,
      productViews: bucket.productViews,
    })
  );

  const prevSessionsCount = previousSessions.size;
  const hasPreviousData = prevPageViews > 0 || prevSessionsCount > 0;

  return {
    totalSessions: currentSessions.size,
    totalPageViews,
    totalProductViews,
    previousSessions: hasPreviousData ? prevSessionsCount : null,
    previousPageViews: hasPreviousData ? prevPageViews : null,
    sessionsDeltaPct: computeDeltaPct(currentSessions.size, prevSessionsCount),
    pageViewsDeltaPct: computeDeltaPct(totalPageViews, prevPageViews),
    dailySeries,
    productViewCounts,
    rangeStartKey: startKey,
    rangeEndKey: endKey,
  };
}
