import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { EstudiantePanelPage } from './pages/EstudiantePanelPage'
import { LoginPage } from './pages/LoginPage'
import { ModuleReportsPage } from './pages/ModuleReportsPage'
import { PanelGeneralPage } from './pages/PanelGeneralPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profesor/panel" element={<PanelGeneralPage />} />
        <Route
          path="/profesor/docencia"
          element={<ModuleReportsPage key="docencia" moduleId="docencia" />}
        />
        <Route
          path="/profesor/investigacion"
          element={<ModuleReportsPage key="investigacion" moduleId="investigacion" />}
        />
        <Route
          path="/profesor/vinculacion"
          element={<ModuleReportsPage key="vinculacion" moduleId="vinculacion" />}
        />
        <Route
          path="/profesor/tutorias"
          element={<ModuleReportsPage key="tutorias" moduleId="tutorias" />}
        />
        <Route
          path="/profesor/gestion-academica"
          element={
            <ModuleReportsPage key="gestion-academica" moduleId="gestion-academica" />
          }
        />
        <Route path="/estudiante/panel" element={<EstudiantePanelPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
