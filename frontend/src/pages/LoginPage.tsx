import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CURRENT_USER } from '../data/mockData'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState(CURRENT_USER.email)
  const [password, setPassword] = useState('••••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [forgotNotice, setForgotNotice] = useState(false)

  useEffect(() => {
    document.title = 'Iniciar Sesión — SGA Docente'
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate('/profesor/panel')
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      {/* Barra superior institucional verde */}
      <header className="h-14 bg-light-primary text-light-on-primary px-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-8 h-8 rounded bg-light-surface-container-lowest p-0.5 flex items-center justify-center shrink-0">
            <img
              src="/escudo-unesum.png"
              alt="Escudo UNESUM"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-headline text-title-md text-light-on-primary">
            Universidad Estatal del Sur de Manabí
          </span>
        </div>
        <span className="font-mono text-mono-md text-light-primary-container tabular-nums">
          Periodo {CURRENT_USER.activePeriod}
        </span>
      </header>

      {/* Contenedor central de autenticación */}
      <main className="flex-1 flex items-center justify-center p-gutter-lg">
        <div className="w-full max-w-md flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col items-center text-center gap-gutter-sm">
              <div className="w-16 h-16 rounded-md bg-light-surface p-gutter-xs border border-light-outline-variant flex items-center justify-center">
                <img
                  src="/escudo-unesum.png"
                  alt="Escudo UNESUM"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  SGA Docente
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
                  Ingresa con tus credenciales institucionales para acceder al panel académico.
                </p>
              </div>
            </div>

            {forgotNotice && (
              <div
                role="status"
                className="rounded border border-light-outline-variant bg-light-primary-container text-light-on-primary-container p-gutter-sm flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                  info
                </span>
                <p className="font-body text-body-sm">
                  Para restablecer tu clave institucional comunícate con la Dirección de TIC UNESUM o utiliza el acceso con Cuenta Institucional.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="login-email"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Correo institucional
                </label>
                <div className="relative">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@unesum.edu.ec"
                    className="w-full pl-9 pr-3 py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <label
                    htmlFor="login-password"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Contraseña
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotNotice((prev) => !prev)}
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
                <div className="relative">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-outline hover:text-light-on-surface"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  login
                </span>
                <span>Iniciar Sesión</span>
              </button>
            </form>

            <div className="relative flex items-center justify-center">
              <span className="border-t border-light-outline-variant w-full" aria-hidden="true" />
              <span className="px-gutter-sm bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                o continúa con
              </span>
              <span className="border-t border-light-outline-variant w-full" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={() => navigate('/profesor/panel')}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-primary"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span>Cuenta Institucional UNESUM</span>
            </button>
          </div>

          <p className="text-center font-body text-body-sm text-light-on-surface-variant">
            {CURRENT_USER.faculty} · Sistema de Gestión Académica Docente
          </p>
        </div>
      </main>
    </div>
  )
}
