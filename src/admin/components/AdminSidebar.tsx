import {
  Archive,
  BarChart3,
  CheckCircle2,
  FileEdit,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldCheck,
  UserCircle2,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../components/BrandLogo';

export type AdminSectionId =
  | 'overview'
  | 'products'
  | 'products-published'
  | 'products-draft'
  | 'products-archived'
  | 'categories'
  | 'analytics'
  | 'media'
  | 'profile'
  | 'settings'
  | 'security';

interface AdminSidebarProps {
  activeSection: AdminSectionId;
  compact: boolean;
  mobileOpen: boolean;
  counts: {
    all: number;
    published: number;
    draft: number;
    archived: number;
    categories: number;
    media: number;
  };
  onSelectSection: (section: AdminSectionId) => void;
  onToggleCompact: () => void;
  onCloseMobile: () => void;
  onLogout: () => void;
  onBackToSite: () => void;
}

interface NavGroup {
  label: string;
  items: Array<{
    id: AdminSectionId;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }>;
}

export function AdminSidebar({
  activeSection,
  compact,
  mobileOpen,
  counts,
  onSelectSection,
  onToggleCompact,
  onCloseMobile,
  onLogout,
  onBackToSite,
}: AdminSidebarProps) {
  const groups: NavGroup[] = [
    {
      label: 'Utama',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'products', label: 'Produk', icon: Package, badge: counts.all },
        {
          id: 'categories',
          label: 'Kategori',
          icon: FolderKanban,
          badge: counts.categories,
        },
        { id: 'analytics', label: 'Analitik', icon: BarChart3 },
      ],
    },
    {
      label: 'Manajemen Konten',
      items: [
        {
          id: 'media',
          label: 'Media Library',
          icon: ImageIcon,
          badge: counts.media,
        },
        {
          id: 'products-published',
          label: 'Terpublikasi',
          icon: CheckCircle2,
          badge: counts.published,
        },
        {
          id: 'products-draft',
          label: 'Draft Privat',
          icon: FileEdit,
          badge: counts.draft,
        },
        {
          id: 'products-archived',
          label: 'Diarsipkan',
          icon: Archive,
          badge: counts.archived,
        },
      ],
    },
    {
      label: 'Sistem',
      items: [
        { id: 'profile', label: 'Profil Admin', icon: UserCircle2 },
        { id: 'settings', label: 'Pengaturan', icon: Settings },
        { id: 'security', label: 'Keamanan & Audit', icon: ShieldCheck },
      ],
    },
  ];

  const renderSidebarContent = (isMobileDrawer: boolean) => {
    const isCollapsed = !isMobileDrawer && compact;
    return (
      <div className="flex h-full flex-col bg-surface text-ink">
        {/* Identitas Perusahaan DaniPih Studio */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-hairline px-4 ${
            isCollapsed ? 'justify-center' : 'justify-between gap-2'
          }`}
        >
          <button
            type="button"
            onClick={onBackToSite}
            title="Kembali ke situs publik DaniPih Studio"
            className="flex min-w-0 items-center gap-2.5 text-left transition-opacity hover:opacity-85"
          >
            {isCollapsed ? (
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-canvas font-display text-sm font-bold text-ink">
                DP
              </span>
            ) : (
              <div className="min-w-0">
                <BrandLogo size="sm" />
                <p className="mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
                  Admin Dashboard
                </p>
              </div>
            )}
          </button>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup menu admin"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-canvas text-ink-secondary hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={onToggleCompact}
                aria-label="Perkecil sidebar"
                title="Mode ringkas"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-canvas text-ink-subtle transition-colors hover:border-hairline-strong hover:text-ink"
              >
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              </button>
            )
          )}
        </div>

        {/* Tombol buka sidebar saat mode ringkas */}
        {isCollapsed && (
          <div className="flex justify-center border-b border-hairline py-2">
            <button
              type="button"
              onClick={onToggleCompact}
              aria-label="Perluas sidebar"
              title="Perluas sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-canvas text-ink-subtle hover:border-hairline-strong hover:text-ink"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Daftar Grup Navigasi */}
        <nav
          aria-label="Navigasi Admin Panel"
          className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
        >
          {groups.map((group) => (
            <div key={group.label}>
              {!isCollapsed && (
                <p className="mb-2 px-2.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-ink-subtle">
                  {group.label}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        title={isCollapsed ? item.label : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          onSelectSection(item.id);
                          if (isMobileDrawer) onCloseMobile();
                        }}
                        className={`group flex w-full items-center rounded-md text-xs font-medium transition-colors duration-150 ${
                          isCollapsed
                            ? 'justify-center px-2 py-2.5'
                            : 'justify-between gap-2.5 px-2.5 py-2'
                        } ${
                          isActive
                            ? 'bg-accent-solid text-accent-contrast'
                            : 'text-ink-secondary hover:bg-elevated hover:text-ink'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive
                                ? 'text-accent-contrast'
                                : 'text-ink-subtle group-hover:text-ink'
                            }`}
                            aria-hidden="true"
                          />
                          {!isCollapsed && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </span>
                        {!isCollapsed && typeof item.badge === 'number' && (
                          <span
                            className={`shrink-0 font-mono text-[11px] tabular-nums ${
                              isActive
                                ? 'text-accent-contrast/80'
                                : 'text-ink-subtle'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Logout di bagian bawah sidebar */}
        <div className="shrink-0 border-t border-hairline p-3">
          <button
            type="button"
            onClick={onLogout}
            title={isCollapsed ? 'Keluar' : undefined}
            className={`flex w-full items-center rounded-md border border-hairline bg-canvas text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink ${
              isCollapsed
                ? 'justify-center px-2 py-2.5'
                : 'gap-2.5 px-3 py-2'
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCollapsed && <span>Keluar Sesi</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-hairline transition-[width] duration-200 lg:block ${
          compact ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">
          {renderSidebarContent(false)}
        </div>
      </aside>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-xs lg:hidden"
          role="presentation"
          onClick={onCloseMobile}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi Admin"
            onClick={(e) => e.stopPropagation()}
            className="h-full w-72 max-w-[85vw] border-r border-hairline shadow-xl"
          >
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
