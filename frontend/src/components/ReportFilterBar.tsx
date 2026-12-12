import type { AcademicPeriod, ReportStatus } from '../types/academic'

export type StatusFilterValue = 'todos' | ReportStatus

interface ReportFilterBarProps {
  period: AcademicPeriod
  status: StatusFilterValue
  search: string
  searchPlaceholder: string
  onPeriodChange: (period: AcademicPeriod) => void
  onStatusChange: (status: StatusFilterValue) => void
  onSearchChange: (search: string) => void
}

export function ReportFilterBar({
  period,
  status,
  search,
  searchPlaceholder,
  onPeriodChange,
  onStatusChange,
  onSearchChange,
}: ReportFilterBarProps) {
  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md flex flex-col md:flex-row md:items-center gap-gutter-md">
      <div className="flex flex-wrap items-center gap-gutter-md flex-1">
        <div className="flex items-center gap-gutter-sm">
          <label
            htmlFor="filter-period"
            className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap"
          >
            Periodo Académico:
          </label>
          <select
            id="filter-period"
            value={period}
            onChange={(e) => onPeriodChange(e.target.value as AcademicPeriod)}
            className="rounded border border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface py-1.5 pl-gutter-sm pr-8 focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            <option value="2026-II">2026-II</option>
            <option value="2026-I">2026-I</option>
          </select>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <label
            htmlFor="filter-status"
            className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap"
          >
            Estado:
          </label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => onStatusChange(e.target.value as StatusFilterValue)}
            className="rounded border border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface py-1.5 pl-gutter-sm pr-8 focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            <option value="todos">Todos</option>
            <option value="Aprobado">Aprobado</option>
            <option value="En Revisión">En revisión</option>
          </select>
        </div>
      </div>

      <div className="relative w-full md:w-72">
        <span
          className="material-symbols-outlined text-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          id="filter-search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label="Buscar en tabla de reportes"
          className="w-full pl-9 pr-3 py-1.5 rounded border border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        />
      </div>
    </div>
  )
}
