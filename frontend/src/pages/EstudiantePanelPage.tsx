import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../components/AppLayout'
import { CURRENT_USER } from '../data/mockData'

export function EstudiantePanelPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Panel Estudiante — SGA Docente'
  }, [])

  return (
    <AppLayout breadcrumbs={['Inicio', 'Panel Estudiante']} role="estudiante">
      {() => (
        <section className="flex flex-col gap-gutter-lg">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Panel del Estudiante
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Vista de perfil estudiantil para el periodo {CURRENT_USER.activePeriod}.
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <div className="w-12 h-12 rounded bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  school
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Módulos de Estudiante en preparación
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                  Actualmente están habilitadas todas las vistas del rol Profesor. Cuando envíes las pantallas del rol Estudiante se conectarán directamente en este espacio.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/profesor/panel')}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                switch_account
              </span>
              <span>Volver a Perfil: Profesor</span>
            </button>
          </div>
        </section>
      )}
    </AppLayout>
  )
}
