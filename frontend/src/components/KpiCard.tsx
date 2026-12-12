import type { KpiMetric } from '../types/academic'

interface KpiCardProps {
  metric: KpiMetric
}

export function KpiCard({ metric }: KpiCardProps) {
  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-light-on-surface-variant">
          {metric.label}
        </span>
        <div className="w-9 h-9 rounded bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {metric.icon}
          </span>
        </div>
      </div>
      <div>
        <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
          {metric.value}
        </p>
        <p
          className={`font-body text-body-sm mt-gutter-xs ${
            metric.tone === 'success' ? 'text-success' : 'text-light-on-surface-variant'
          }`}
        >
          {metric.subtitle}
        </p>
      </div>
    </div>
  )
}
