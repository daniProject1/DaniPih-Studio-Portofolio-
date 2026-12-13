import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreError';
import { formatDateKey } from '../utils/analyticsAggregator';
import type { AnalyticsEvent, AnalyticsEventType } from '../types/product';

const SESSION_KEY = 'danipih-session-hash';
const TRACKED_PREFIX = 'danipih-tracked:';

function getOrCreateSessionHash(): string {
  if (typeof window === 'undefined') return '0000000000000000';
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing && /^[a-f0-9]{16,32}$/.test(existing)) {
      return existing;
    }
    const bytes = new Uint8Array(12);
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    const hex = Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    window.sessionStorage.setItem(SESSION_KEY, hex);
    return hex;
  } catch {
    return '0123456789abcdef';
  }
}

function generateEventId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

/**
 * Records a privacy-safe public page view once per browser session per path.
 * Never stores IP, email, or personal identifiers; fails silently if offline.
 */
export async function recordPublicPageView(path = '/'): Promise<void> {
  if (typeof window === 'undefined') return;
  const normalizedPath = path.slice(0, 120) || '/';
  const sessionKey = `${TRACKED_PREFIX}pv:${normalizedPath}`;
  try {
    if (window.sessionStorage.getItem(sessionKey)) return;
    window.sessionStorage.setItem(sessionKey, '1');
  } catch {
    // ignore storage restrictions
  }

  const eventId = generateEventId('pv');
  try {
    await setDoc(doc(db, 'analyticsEvents', eventId), {
      type: 'page_view' as AnalyticsEventType,
      dateKey: formatDateKey(new Date()),
      path: normalizedPath,
      productId: '',
      productName: '',
      sessionHash: getOrCreateSessionHash(),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-critical telemetry; never interrupt public visitor UX
  }
}

/**
 * Records a privacy-safe product detail view once per browser session per product.
 */
export async function recordProductDetailView(product: {
  id: string;
  slug: string;
  name: string;
}): Promise<void> {
  if (typeof window === 'undefined' || !product.id) return;
  const sessionKey = `${TRACKED_PREFIX}prod:${product.id}`;
  try {
    if (window.sessionStorage.getItem(sessionKey)) return;
    window.sessionStorage.setItem(sessionKey, '1');
  } catch {
    // ignore storage restrictions
  }

  const eventId = generateEventId('prodv');
  try {
    await setDoc(doc(db, 'analyticsEvents', eventId), {
      type: 'product_view' as AnalyticsEventType,
      dateKey: formatDateKey(new Date()),
      path: `/products/${product.slug}`.slice(0, 120),
      productId: product.id.slice(0, 128),
      productName: product.name.slice(0, 100),
      sessionHash: getOrCreateSessionHash(),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-critical telemetry
  }
}

/**
 * Admin-only read of recent visitor & product view events (protected by firestore.rules).
 */
export async function fetchAnalyticsEventsAdmin(): Promise<AnalyticsEvent[]> {
  const path = 'analyticsEvents';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(500)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      return {
        id: docSnap.id,
        type: (data.type as AnalyticsEventType) ?? 'page_view',
        dateKey: String(data.dateKey ?? ''),
        path: String(data.path ?? '/'),
        productId: String(data.productId ?? ''),
        productName: String(data.productName ?? ''),
        sessionHash: String(data.sessionHash ?? ''),
        createdAt:
          data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
