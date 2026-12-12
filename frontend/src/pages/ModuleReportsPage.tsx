import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '../components/AppLayout'
import {
  ReportFilterBar,
  type StatusFilterValue,
} from '../components/ReportFilterBar'
import { ReportsTable } from '../components/ReportsTable'
import { ALL_REPORTS, MODULE_CONFIGS } from '../data/mockData'
import type { AcademicPeriod, ModuleId } from '../types/academic'

interface ModuleReportsPageProps {
  moduleId: ModuleId
}

export function ModuleReportsPage({ moduleId }: ModuleReportsPageProps) {
  const config = MODULE_CONFIGS[moduleId]
  const [period, setPeriod] = useState<AcademicPeriod>('2026-II')
  const [status, setStatus] = useState<StatusFilterValue>('todos')
  const [search, setSearch] = useState('')

  useEffect(() => {
    document.title = config.pageTitle
  }, [config.pageTitle])

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase()
    return ALL_REPORTS.filter((report) => {
      if (report.moduleId !== moduleId) return false
      if (report.period !== period) return false
      if (status !== 'todos' && report.status !== status) return false
      if (!query) return true
      return (
        report.code.toLowerCase().includes(query) ||
        report.title.toLowerCase().includes(query)
      )
    })
  }, [moduleId, period, status, search])

  const handleResetFilters = () => {
    setPeriod('2026-II')
    setStatus('todos')
    setSearch('')
  }

  return (
    <AppLayout breadcrumbs={config.breadcrumbs}>
      {({ openPreview }) => (
        <>
          <section className="flex flex-col gap-gutter-md">
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                {config.heading}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {config.description}
              </p>
            </div>

            <ReportFilterBar
              period={period}
              status={status}
              search={search}
              searchPlaceholder={config.searchPlaceholder}
              onPeriodChange={setPeriod}
              onStatusChange={setStatus}
              onSearchChange={setSearch}
            />
          </section>

          <section aria-label={config.tableAriaLabel}>
            <ReportsTable
              reports={filteredReports}
              variant="module"
              nameColumnHeader={config.nameColumnHeader}
              onOpenPreview={(report) => openPreview(report)}
              onResetFilters={handleResetFilters}
            />
          </section>
        </>
      )}
    </AppLayout>
  )
}
