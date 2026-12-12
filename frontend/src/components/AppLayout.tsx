import { Fragment, useMemo, useState, type ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  ALL_REPORTS,
  CURRENT_USER,
  INITIAL_NOTIFICATIONS,
  PROFESSOR_NAV_ITEMS,
} from '../data/mockData'
import type { AppNotification, ReportRecord, UserRole } from '../types/academic'
import { ReportPreviewModal } from './ReportPreviewModal'

interface AppLayoutProps {
  breadcrumbs: string[]
  role?: UserRole
  children: (controls: { openPreview: (report: ReportRecord) => void }) => ReactNode
}

export function AppLayout({
  breadcrumbs,
  role = 'profesor',
  children,
}: AppLayoutProps) {
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [globalQuery, setGlobalQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [notifications, setNotifications] =
    useState<AppNotification[]>(INITIAL_NOTIFICATIONS)
  const [previewReport, setPreviewReport] = useState<ReportRecord | null>(null)

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications],
  )

  const navItems = useMemo(() => {
    if (role === 'estudiante') {
      return [
        { label: 'Panel Estudiante', to: '/estudiante/panel', icon: 'dashboard' },
      ]
    }
    return PROFESSOR_NAV_ITEMS
  }, [role])

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase()
    if (!q) return { modules: [], reports: [] }

    const modules = PROFESSOR_NAV_ITEMS.filter((item) =>
      item.label.toLowerCase().includes(q),
    ).slice(0, 3)

    const reports = ALL_REPORTS.filter(
      (report) =>
        report.code.toLowerCase().includes(q) ||
        report.title.toLowerCase().includes(q) ||
        report.moduleLabel.toLowerCase().includes(q),
    ).slice(0, 5)

    return { modules, reports }
  }, [globalQuery])

  const hasSearchMatches =
    searchResults.modules.length > 0 || searchResults.reports.length > 0

  const handleRoleChange = (nextRole: UserRole) => {
    setMobileMenuOpen(false)
    if (nextRole === 'estudiante') {
      navigate('/estudiante/panel')
    } else {
      navigate('/profesor/panel')
    }
  }

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
  }

  const renderSidebarContent = () => (
    <>
      <div className="h-16 px-gutter-lg flex items-center gap-gutter-sm bg-light-primary text-light-on-primary border-b border-light-primary">
        <div className="w-9 h-9 rounded bg-light-surface-container-lowest p-0.5 flex items-center justify-center shrink-0">
          <img
            src="/escudo-unesum.png"
            alt="Escudo UNESUM"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-title-md text-light-on-primary leading-tight">
            SGA Docente
          </span>
          <span className="font-label text-label-sm text-light-primary-container">
            UNESUM · Gestión
          </span>
        </div>
      </div>

      <div className="p-gutter-md border-b border-light-outline-variant">
        <div className="flex items-center justify-between gap-gutter-xs mb-gutter-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            Rol Activo
          </span>
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-light-primary"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm">
              {role === 'profesor' ? 'Profesor' : 'Estudiante'}
            </span>
          </span>
        </div>
        <label htmlFor="role-selector" className="sr-only">
          Selector de rol
        </label>
        <select
          id="role-selector"
          value={role}
          onChange={(e) => handleRoleChange(e.target.value as UserRole)}
          className="w-full rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md py-gutter-sm px-gutter-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        >
          <option value="profesor">Perfil: Profesor</option>
          <option value="estudiante">Perfil: Estudiante</option>
        </select>
      </div>

      <nav aria-label="Menú principal" className="flex-1 p-gutter-md flex flex-col gap-gutter-xs">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-gutter-sm px-gutter-sm py-gutter-sm rounded transition-colors duration-state-change ${
                isActive
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
              }`
            }
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {item.icon}
            </span>
            <span className="font-label text-label-lg">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-gutter-md border-t border-light-outline-variant">
        <div className="rounded bg-light-surface-container-low p-gutter-sm flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Periodo Activo
          </span>
          <span className="font-mono text-mono-md text-light-primary tabular-nums">
            {CURRENT_USER.activePeriod}
          </span>
        </div>
      </div>
    </>
  )

  return (
    <div className="min-h-screen flex bg-light-surface">
      {/* Sidebar fijo en escritorio */}
      <aside
        id="app-sidebar"
        className="no-print hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant"
      >
        {renderSidebarContent()}
      </aside>

      {/* Drawer lateral móvil */}
      {mobileMenuOpen && (
        <div
          className="no-print fixed inset-0 z-40 flex lg:hidden bg-light-inverse-surface/40"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false)
          }}
        >
          <aside className="w-[260px] max-w-[85vw] min-h-screen flex flex-col bg-light-surface-container-lowest border-r border-light-outline-variant shadow-xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Contenedor derecho */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="no-print h-16 bg-light-primary text-light-on-primary border-b border-light-primary px-gutter-lg flex items-center justify-between gap-gutter-md sticky top-0 z-20">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Abrir menú lateral"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>

            <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-gutter-xs min-w-0">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1
                return (
                  <Fragment key={`${crumb}-${index}`}>
                    {index > 0 && (
                      <span
                        className="material-symbols-outlined text-[16px] text-light-primary-container"
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    )}
                    <span
                      className={
                        isLast
                          ? 'font-label text-label-lg text-light-on-primary'
                          : 'font-body text-body-sm text-light-primary-container'
                      }
                    >
                      {crumb}
                    </span>
                  </Fragment>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-gutter-md">
            {/* Buscador global rápido */}
            <div className="hidden md:flex items-center relative w-72">
              <span
                className="material-symbols-outlined text-[18px] text-light-outline absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Buscar reportes, actas o módulos..."
                aria-label="Buscador global rápido"
                className="w-full pl-9 pr-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />

              {globalQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-lg overflow-hidden z-30">
                  {!hasSearchMatches ? (
                    <div className="p-gutter-md font-body text-body-sm text-light-on-surface-variant">
                      Sin resultados para &ldquo;{globalQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="max-h-80 overflow-y-auto divide-y divide-light-outline-variant">
                      {searchResults.modules.map((mod) => (
                        <button
                          key={mod.to}
                          type="button"
                          onClick={() => {
                            setGlobalQuery('')
                            navigate(mod.to)
                          }}
                          className="w-full px-gutter-md py-gutter-sm text-left flex items-center gap-gutter-sm hover:bg-light-surface-container-low"
                        >
                          <span
                            className="material-symbols-outlined text-[18px] text-light-primary"
                            aria-hidden="true"
                          >
                            {mod.icon}
                          </span>
                          <div className="min-w-0">
                            <p className="font-label text-label-md text-light-on-surface truncate">
                              Módulo: {mod.label}
                            </p>
                          </div>
                        </button>
                      ))}
                      {searchResults.reports.map((report) => (
                        <button
                          key={report.code}
                          type="button"
                          onClick={() => {
                            setGlobalQuery('')
                            setPreviewReport(report)
                          }}
                          className="w-full px-gutter-md py-gutter-sm text-left flex flex-col gap-0.5 hover:bg-light-surface-container-low"
                        >
                          <div className="flex items-center justify-between gap-gutter-sm">
                            <span className="font-mono text-mono-md text-light-primary">
                              {report.code}
                            </span>
                            <span className="font-label text-label-sm text-light-on-surface-variant">
                              {report.moduleLabel}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface truncate">
                            {report.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notificaciones */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notificaciones"
                onClick={() => {
                  setNotificationsOpen((prev) => !prev)
                  setProfileMenuOpen(false)
                }}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container hover:opacity-90"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  notifications
                </span>
                {unreadCount > 0 && (
                  <span
                    className="w-2 h-2 rounded-full bg-light-primary absolute top-1.5 right-1.5"
                    aria-hidden="true"
                  />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-gutter-sm w-80 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-lg z-30 overflow-hidden">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
                    <span className="font-label text-label-md text-light-on-surface">
                      Notificaciones ({unreadCount})
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="font-label text-label-sm text-light-primary hover:underline"
                      >
                        Marcar leídas
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-light-outline-variant max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <button
                        key={notif.id}
                        type="button"
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((item) =>
                              item.id === notif.id ? { ...item, read: true } : item,
                            ),
                          )
                          setNotificationsOpen(false)
                          if (notif.reportCode) {
                            const found = ALL_REPORTS.find(
                              (r) => r.code === notif.reportCode,
                            )
                            if (found) setPreviewReport(found)
                          }
                        }}
                        className={`w-full text-left p-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change ${
                          notif.read ? 'opacity-80' : 'bg-light-primary-container/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-md text-light-on-surface">
                            {notif.title}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                            {notif.time}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                          {notif.detail}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Perfil del docente */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((prev) => !prev)
                  setNotificationsOpen(false)
                }}
                className="flex items-center gap-gutter-sm pl-gutter-sm border-l border-light-primary-container/30 text-left hover:opacity-95"
              >
                <div className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                  <span className="font-label text-label-md">{CURRENT_USER.initials}</span>
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="font-label text-label-md text-light-on-primary leading-tight">
                    {CURRENT_USER.name}
                  </span>
                  <span className="font-label text-label-sm text-light-primary-container">
                    {CURRENT_USER.faculty}
                  </span>
                </div>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-gutter-sm w-56 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-lg z-30 overflow-hidden">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-low">
                    <p className="font-label text-label-md text-light-on-surface">
                      {CURRENT_USER.name}
                    </p>
                    <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                      {CURRENT_USER.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false)
                      navigate('/login')
                    }}
                    className="w-full px-gutter-md py-gutter-sm text-left flex items-center gap-gutter-sm font-label text-label-md text-light-error hover:bg-light-error-container/40 transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      logout
                    </span>
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="no-print flex-1 p-gutter-lg max-w-[1280px] w-full mx-auto flex flex-col gap-gutter-lg">
          {children({ openPreview: (report) => setPreviewReport(report) })}
        </main>
      </div>

      <ReportPreviewModal
        report={previewReport}
        onClose={() => setPreviewReport(null)}
      />
    </div>
  )
}
