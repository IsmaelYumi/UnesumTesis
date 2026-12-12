import type { ReportRecord } from '../types/academic'
import { StatusBadge } from './StatusBadge'

interface ReportsTableProps {
  reports: ReportRecord[]
  variant: 'dashboard' | 'module'
  nameColumnHeader?: string
  onOpenPreview: (report: ReportRecord, autoPrint?: boolean) => void
  onResetFilters?: () => void
}

export function ReportsTable({
  reports,
  variant,
  nameColumnHeader = 'Nombre del Informe / Actividad',
  onOpenPreview,
  onResetFilters,
}: ReportsTableProps) {
  const isDashboard = variant === 'dashboard'

  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
              <th scope="col" className="px-gutter-md py-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {isDashboard ? 'Código' : 'Código de Reporte'}
                </span>
              </th>
              <th scope="col" className="px-gutter-md py-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {nameColumnHeader}
                </span>
              </th>
              <th scope="col" className="px-gutter-md py-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {isDashboard ? 'Fecha' : 'Fecha de Generación'}
                </span>
              </th>
              <th scope="col" className="px-gutter-md py-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Estado
                </span>
              </th>
              <th scope="col" className="px-gutter-md py-gutter-sm text-right">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {isDashboard ? 'Acción Rápida' : 'Acciones'}
                </span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-light-outline-variant">
            {reports.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-gutter-lg py-gutter-xl text-center">
                  <div className="flex flex-col items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[32px] text-light-outline"
                      aria-hidden="true"
                    >
                      description
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      No se encontraron documentos para los criterios seleccionados.
                    </p>
                    {onResetFilters && (
                      <button
                        type="button"
                        onClick={onResetFilters}
                        className="mt-gutter-xs inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change"
                      >
                        Limpiar filtros
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              reports.map((report) => (
                <tr
                  key={report.code}
                  className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <td className="px-gutter-md py-gutter-md whitespace-nowrap">
                    <span className="font-mono text-mono-md text-light-primary">
                      {report.code}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <span className="font-body text-body-md text-light-on-surface">
                      {report.title}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-md whitespace-nowrap">
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {report.date}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-md whitespace-nowrap">
                    <StatusBadge status={report.status} />
                  </td>
                  <td className="px-gutter-md py-gutter-md whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onOpenPreview(report, false)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-95 transition-opacity duration-state-change"
                      >
                        <span
                          className="material-symbols-outlined text-[16px]"
                          aria-hidden="true"
                        >
                          print
                        </span>
                        <span className="font-label text-label-md">Imprimir Reporte</span>
                      </button>
                      {!isDashboard && (
                        <button
                          type="button"
                          onClick={() => onOpenPreview(report, false)}
                          className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
                        >
                          <span
                            className="material-symbols-outlined text-[16px]"
                            aria-hidden="true"
                          >
                            visibility
                          </span>
                          <span className="font-label text-label-md">Vista Previa</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
