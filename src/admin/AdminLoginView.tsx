import { ArrowLeft, Lock, LogOut, Moon, ShieldAlert, Sun } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAdminAuth } from './AdminAuthContext';
import type { ThemeMode } from '../hooks/useTheme';

interface AdminLoginViewProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigatePublic: () => void;
}

export function AdminLoginView({
  theme,
  onToggleTheme,
  onNavigatePublic,
}: AdminLoginViewProps) {
  const {
    authReady,
    user,
    isAuthorizedAdmin,
    signingIn,
    authError,
    signInWithGoogle,
    signOutAdmin,
  } = useAdminAuth();

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-150">
      {/* Top Bar Minimal */}
      <header className="border-b border-hairline bg-canvas">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={onNavigatePublic}
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Situs Publik</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Login Card */}
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div
          data-testid="admin-login-gate"
          className="w-full max-w-md rounded-lg border border-hairline bg-surface p-7 sm:p-9"
        >
          <div className="flex flex-col items-start gap-4 border-b border-hairline pb-6">
            <BrandLogo size="md" />
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-ink-subtle">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Panel Admin Privat</span>
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                Masuk Administrator
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                Halaman ini khusus untuk pengelola katalog produk DaniPih
                Studio. Pendaftaran akun publik dinonaktifkan.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {!authReady ? (
              <div className="rounded-md border border-hairline bg-canvas px-4 py-3 text-xs text-ink-secondary">
                Memeriksa sesi autentikasi...
              </div>
            ) : user && !isAuthorizedAdmin ? (
              <div className="space-y-4">
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-md border border-red-500/40 bg-canvas p-4 text-xs text-red-600 dark:text-red-300"
                >
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Akses Ditolak</p>
                    <p className="mt-1 leading-relaxed">
                      {authError ??
                        'Akun yang sedang masuk tidak memiliki izin administrator.'}
                    </p>
                    {user.email && (
                      <p className="mt-2 font-mono text-[11px] text-ink-subtle">
                        Akun aktif: {user.email}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void signOutAdmin()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-elevated"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Keluar &amp; Ganti Akun</span>
                </button>
              </div>
            ) : (
              <>
                {authError && (
                  <div
                    role="alert"
                    className="rounded-md border border-red-500/40 bg-canvas px-4 py-3 text-xs text-red-600 dark:text-red-300"
                  >
                    {authError}
                  </div>
                )}

                <button
                  type="button"
                  disabled={signingIn}
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-accent-solid px-5 py-3 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {signingIn
                      ? 'Membuka Autentikasi Google...'
                      : 'Masuk dengan Akun Google Admin'}
                  </span>
                </button>
              </>
            )}

            <p className="border-t border-hairline pt-4 text-[11px] leading-relaxed text-ink-subtle">
              Seluruh operasi baca-tulis katalog, unggah media, dan log audit
              diverifikasi di sisi aturan keamanan Firestore berdasarkan peran
              admin terverifikasi.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
