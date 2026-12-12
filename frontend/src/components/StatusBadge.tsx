import type { ReportStatus } from '../types/academic'

interface StatusBadgeProps {
  status: ReportStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const isApproved = status === 'Aprobado'

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full ${
        isApproved
          ? 'bg-success-container text-on-success-container'
          : 'bg-warning-container text-on-warning-container'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isApproved ? 'bg-success' : 'bg-warning'}`}
        aria-hidden="true"
      />
      <span className="font-label text-label-sm">{status}</span>
    </span>
  )
}
