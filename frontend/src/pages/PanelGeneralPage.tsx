import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AppLayout } from '../components/AppLayout'
import { KpiCard } from '../components/KpiCard'
import { ReportsTable } from '../components/ReportsTable'
import {
  ALL_REPORTS,
  CURRENT_USER,
  PROFESSOR_KPIS,
  RECENT_DASHBOARD_CODES,
} from '../data/mockData'

export function PanelGeneralPage() {
  useEffect(() => {
    document.title = 'Panel General — SGA Docente'
  }, [])

  const recentReports = useMemo(
    () =>
      RECENT_DASHBOARD_CODES.map((code) =>
        ALL_REPORTS.find((report) => report.code === code),
      ).filter((report): report is NonNullable<typeof report> => Boolean(report)),
    [],
  )

  return (
    <AppLayout breadcrumbs={['Inicio', 'Panel General']}>
      {({ openPreview }) => (
        <>
          {/* Encabezado de bienvenida */}
          <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Panel General Docente
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Resumen consolidado de actividades académicas y reportes del periodo{' '}
                {CURRENT_USER.activePeriod}.
              </p>
            </div>
            <Link
              to="/profesor/docencia"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                folder_open
              </span>
              <span>Ir al Módulo Docencia</span>
            </Link>
          </section>

          {/* Tarjetas KPI */}
          <section aria-label="Indicadores de desempeño docente">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
              {PROFESSOR_KPIS.map((metric) => (
                <KpiCard key={metric.id} metric={metric} />
              ))}
            </div>
          </section>

          {/* Tabla de reportes recientes */}
          <section aria-label="Reportes recientes listos para descarga" className="flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Reportes Recientes Listos para Descarga
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Emisión inmediata de actas e informes institucionales validados.
                </p>
              </div>
              <Link
                to="/profesor/docencia"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline self-start sm:self-auto"
              >
                <span>Ver todos los reportes</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <ReportsTable
              reports={recentReports}
              variant="dashboard"
              nameColumnHeader="Nombre del Informe / Actividad"
              onOpenPreview={(report) => openPreview(report)}
            />
          </section>
        </>
      )}
    </AppLayout>
  )
}
