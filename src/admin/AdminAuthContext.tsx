import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';
import { verifyAdminAccess } from '../lib/productService';
import type { AdminRole } from '../types/product';

interface AdminAuthContextValue {
  authReady: boolean;
  user: User | null;
  isAuthorizedAdmin: boolean;
  role: AdminRole | null;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [role, setRole] = useState<AdminRole | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthError(null);

      if (!nextUser) {
        setIsAuthorizedAdmin(false);
        setRole(null);
        setAuthReady(true);
        return;
      }

      try {
        const result = await verifyAdminAccess(nextUser);
        if (!active) return;
        setIsAuthorizedAdmin(result.authorized);
        setRole(result.role);
        if (!result.authorized) {
          setAuthError(
            'Akses ditolak: akun ini tidak terdaftar sebagai administrator terverifikasi DaniPih Studio.'
          );
        }
      } catch {
        if (!active) return;
        setIsAuthorizedAdmin(false);
        setRole(null);
        setAuthError('Gagal memverifikasi hak akses administrator.');
      } finally {
        if (active) {
          setAuthReady(true);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Jendela login ditutup sebelum autentikasi selesai.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Browser memblokir jendela login popup. Izinkan popup untuk melanjutkan.'
        );
      } else {
        setAuthError('Autentikasi Google gagal. Silakan coba lagi.');
      }
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        authReady,
        user,
        isAuthorizedAdmin,
        role,
        signingIn,
        authError,
        signInWithGoogle,
        signOutAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
