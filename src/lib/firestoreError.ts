import { auth } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function extractFriendlyFirestoreMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'Terjadi kesalahan saat memproses permintaan database.';
  }
  const raw = error.message;
  if (raw.includes('permission-denied') || raw.includes('Missing or insufficient permissions')) {
    return 'Akses ditolak oleh aturan keamanan database. Pastikan Anda masuk menggunakan akun Admin yang terverifikasi.';
  }
  if (raw.includes('Quota exceeded')) {
    return 'Kuota harian database tercapai. Silakan coba kembali setelah kuota diperbarui.';
  }
  if (raw.includes('offline') || raw.includes('network')) {
    return 'Koneksi ke server database terputus. Periksa jaringan internet Anda.';
  }
  return raw.startsWith('{')
    ? 'Operasi database gagal diproses. Periksa kelengkapan data dan izin akun Anda.'
    : raw;
}
