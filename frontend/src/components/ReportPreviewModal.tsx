import { useEffect } from 'react'
import { CURRENT_USER } from '../data/mockData'
import type { ReportRecord } from '../types/academic'
import { StatusBadge } from './StatusBadge'

interface ReportPreviewModalProps {
  report: ReportRecord | null
  onClose: () => void
}

export function ReportPreviewModal({ report, onClose }: ReportPreviewModalProps) {
  useEffect(() => {
    if (!report) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [report, onClose])

  if (!report) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-inverse-surface/40 backdrop-blur-[1px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        <header className="no-print flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface">
          <div>
            <h2 id="modal-title" className="font-headline text-title-lg text-light-on-surface">
              Vista Previa del Documento Oficial
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Formato institucional validado para impresión o descarga PDF
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg bg-light-surface-container-low overflow-y-auto flex-1">
          <div
            id="printable-report-sheet"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <img
                  src="/escudo-unesum.png"
                  alt="Escudo UNESUM"
                  className="w-11 h-11 object-contain shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-light-primary">
                    Universidad Estatal del Sur de Manabí
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {report.faculty ?? CURRENT_USER.faculty} · SGA Docente
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-primary px-gutter-sm py-0.5 rounded bg-light-primary-container">
                  {report.code}
                </span>
                <StatusBadge status={report.status} />
              </div>
            </div>

            <div>
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                {report.moduleLabel}
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface mt-gutter-xs">
                {report.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm rounded bg-light-surface-container-low p-gutter-md border border-light-outline-variant">
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Docente Responsable
                </span>
                <span className="font-body text-body-sm text-light-on-surface font-medium">
                  {report.responsible ?? CURRENT_USER.name}
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Periodo Académico
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {report.period}
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Fecha de Generación
                </span>
                <span className="font-body text-body-sm text-light-on-surface tabular-nums">
                  {report.date}
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Unidad Académica
                </span>
                <span className="font-body text-body-sm text-light-on-surface">
                  {report.faculty ?? CURRENT_USER.faculty}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Resumen del Documento
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                {report.summary}
              </p>
            </div>

            <div className="pt-gutter-md mt-gutter-sm border-t border-light-outline-variant grid grid-cols-2 gap-gutter-lg">
              <div className="pt-gutter-md border-t border-light-outline/50 text-center">
                <p className="font-label text-label-sm text-light-on-surface">
                  {report.responsible ?? CURRENT_USER.name}
                </p>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  Docente Titular
                </p>
              </div>
              <div className="pt-gutter-md border-t border-light-outline/50 text-center">
                <p className="font-label text-label-sm text-light-on-surface">
                  Dirección Académica UNESUM
                </p>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  Validación Institucional
                </p>
              </div>
            </div>
          </div>
        </div>

        <footer className="no-print flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-light-outline-variant bg-light-surface">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              print
            </span>
            <span>Imprimir / Descargar PDF</span>
          </button>
        </footer>
      </div>
    </div>
  )
}
