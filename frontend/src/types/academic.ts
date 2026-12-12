export type UserRole = 'profesor' | 'estudiante'

export type ReportStatus = 'Aprobado' | 'En Revisión'

export type AcademicPeriod = '2026-II' | '2026-I'

export type ModuleId =
  | 'docencia'
  | 'investigacion'
  | 'vinculacion'
  | 'tutorias'
  | 'gestion-academica'

export interface ReportRecord {
  code: string
  title: string
  date: string
  status: ReportStatus
  period: AcademicPeriod
  moduleId: ModuleId
  moduleLabel: string
  summary: string
  responsible?: string
  faculty?: string
}

export interface KpiMetric {
  id: string
  label: string
  value: string
  subtitle: string
  icon: string
  tone: 'success' | 'neutral'
}

export interface NavItem {
  label: string
  to: string
  icon: string
}

export interface ModuleConfig {
  id: ModuleId
  pageTitle: string
  breadcrumbs: string[]
  heading: string
  description: string
  searchPlaceholder: string
  tableAriaLabel: string
  nameColumnHeader: string
}

export interface AppNotification {
  id: string
  title: string
  detail: string
  time: string
  read: boolean
  reportCode?: string
}
