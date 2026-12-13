import assert from 'node:assert/strict';
import test from 'node:test';
import { aggregateAnalyticsEvents, formatDateKey } from './analyticsAggregator';
import type { AnalyticsEvent } from '../types/product';

test('aggregateAnalyticsEvents returns zeroed structure with null deltas when no events exist', () => {
  const result = aggregateAnalyticsEvents([], '7d', {
    now: new Date(2026, 11, 12),
  });
  assert.equal(result.totalSessions, 0);
  assert.equal(result.totalPageViews, 0);
  assert.equal(result.totalProductViews, 0);
  assert.equal(result.sessionsDeltaPct, null);
  assert.equal(result.pageViewsDeltaPct, null);
  assert.equal(result.dailySeries.length, 7);
});

test('aggregateAnalyticsEvents computes real sessions, page views, product views, and period deltas', () => {
  const now = new Date(2026, 11, 12);
  const events: AnalyticsEvent[] = [
    // Current 7d window (2026-12-06 .. 2026-12-12)
    {
      id: 'ev1',
      type: 'page_view',
      dateKey: '2026-12-12',
      path: '/',
      productId: '',
      productName: '',
      sessionHash: 'aaaaaaaaaaaaaaaa',
    },
    {
      id: 'ev2',
      type: 'product_view',
      dateKey: '2026-12-12',
      path: '/products/kit',
      productId: 'prod-1',
      productName: 'Kit 1',
      sessionHash: 'aaaaaaaaaaaaaaaa',
    },
    {
      id: 'ev3',
      type: 'page_view',
      dateKey: '2026-12-11',
      path: '/',
      productId: '',
      productName: '',
      sessionHash: 'bbbbbbbbbbbbbbbb',
    },
    // Previous 7d window (2026-11-29 .. 2026-12-05)
    {
      id: 'ev4',
      type: 'page_view',
      dateKey: '2026-12-02',
      path: '/',
      productId: '',
      productName: '',
      sessionHash: 'cccccccccccccccc',
    },
  ];

  const result = aggregateAnalyticsEvents(events, '7d', { now });
  assert.equal(result.totalSessions, 2);
  assert.equal(result.totalPageViews, 2);
  assert.equal(result.totalProductViews, 1);
  assert.equal(result.productViewCounts['prod-1'], 1);
  assert.equal(result.previousPageViews, 1);
  assert.equal(result.pageViewsDeltaPct, 100);
  assert.equal(result.sessionsDeltaPct, 100);
  assert.equal(formatDateKey(now), '2026-12-12');
});
