import type {
  AcademicPeriod,
  AppNotification,
  KpiMetric,
  ModuleConfig,
  ModuleId,
  NavItem,
  ReportRecord,
} from '../types/academic'

export const CURRENT_USER = {
  initials: 'CM',
  name: 'Dr. Carlos Mendoza',
  faculty: 'Facultad de Ingeniería',
  email: 'carlos.mendoza@unesum.edu.ec',
  activePeriod: '2026-II' as AcademicPeriod,
}

export const PROFESSOR_NAV_ITEMS: NavItem[] = [
  { label: 'Panel General', to: '/profesor/panel', icon: 'dashboard' },
  { label: 'Docencia', to: '/profesor/docencia', icon: 'menu_book' },
  { label: 'Investigación', to: '/profesor/investigacion', icon: 'science' },
  {
    label: 'Vinculación con la Sociedad',
    to: '/profesor/vinculacion',
    icon: 'groups',
  },
  { label: 'Tutorías', to: '/profesor/tutorias', icon: 'supervisor_account' },
  {
    label: 'Gestión Académica',
    to: '/profesor/gestion-academica',
    icon: 'account_balance',
  },
]

export const PROFESSOR_KPIS: KpiMetric[] = [
  {
    id: 'horas-docencia',
    label: 'Horas de Docencia',
    value: '120 / 160h',
    subtitle: '75% completado · Periodo 2026-II',
    icon: 'schedule',
    tone: 'success',
  },
  {
    id: 'proyectos-investigacion',
    label: 'Proyectos de Investigación',
    value: '3 activos',
    subtitle: '1 informe en revisión',
    icon: 'science',
    tone: 'neutral',
  },
  {
    id: 'tutorias-realizadas',
    label: 'Tutorías Realizadas',
    value: '28',
    subtitle: 'Registro consolidado al día',
    icon: 'supervisor_account',
    tone: 'success',
  },
  {
    id: 'proyectos-vinculacion',
    label: 'Proyectos de Vinculación',
    value: '2',
    subtitle: 'En ejecución comunitaria',
    icon: 'groups',
    tone: 'neutral',
  },
]

export const ALL_REPORTS: ReportRecord[] = [
  // Docencia (referenciados en Panel General)
  {
    code: 'REP-DOC-001',
    title: 'Informe de Cumplimiento de Sílabo - Programación Web',
    date: '10 Dic 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'docencia',
    moduleLabel: 'Docencia',
    summary:
      'Consolidado de unidades temáticas desarrolladas, prácticas de laboratorio y evaluación formativa correspondiente a la asignatura Programación Web en la Carrera de Tecnologías de la Información.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-DOC-002',
    title: 'Acta de Calificaciones Primer Parcial - Redes I',
    date: '04 Dic 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'docencia',
    moduleLabel: 'Docencia',
    summary:
      'Registro oficial de calificaciones del primer parcial, asistencia estudiantil y actas validadas por coordinación de carrera para la asignatura Redes I.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  // Investigación
  {
    code: 'REP-INV-014',
    title: 'Avance de Proyecto: IA aplicada a Telecomunicaciones',
    date: '28 Nov 2026',
    status: 'En Revisión',
    period: '2026-II',
    moduleId: 'investigacion',
    moduleLabel: 'Investigación',
    summary:
      'Informe de avance técnico trimestral sobre modelos predictivos para optimización de enlaces inalámbricos en zonas rurales de Manabí.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-INV-011',
    title: 'Artículo Indexado Scopus: Redes IoT en Agricultura Manabita',
    date: '19 Nov 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'investigacion',
    moduleLabel: 'Investigación',
    summary:
      'Certificación de publicación científica indexada en base Scopus con afiliación institucional UNESUM sobre monitoreo agrícola mediante sensores IoT.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-INV-009',
    title: 'Informe Técnico de Semillero de Investigación TI',
    date: '06 Nov 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'investigacion',
    moduleLabel: 'Investigación',
    summary:
      'Memoria de actividades, plan de mentoría científica y entregables preliminares desarrollados por estudiantes integrantes del semillero TI.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-INV-004',
    title: 'Cronograma y Presupuesto Proyecto FCI-2026',
    date: '18 Oct 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'investigacion',
    moduleLabel: 'Investigación',
    summary:
      'Planificación financiera, hitos metodológicos y asignación de recursos del proyecto de Fondo Competitivo de Investigación FCI-2026.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  // Vinculación con la Sociedad
  {
    code: 'REP-VIN-008',
    title: 'Memoria de Capacitación Comunitaria Tecnológica',
    date: '15 Nov 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'vinculacion',
    moduleLabel: 'Vinculación con la Sociedad',
    summary:
      'Evidencia documentada de talleres de competencias digitales impartidos a organizaciones comunitarias del cantón Jipijapa.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-VIN-006',
    title: 'Convenio GAD Jipijapa: Alfabetización Digital Rural',
    date: '03 Nov 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'vinculacion',
    moduleLabel: 'Vinculación con la Sociedad',
    summary:
      'Acta de seguimiento al convenio interinstitucional con el GAD Municipal de Jipijapa para jornadas de alfabetización tecnológica rural.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-VIN-003',
    title: 'Informe Consolidado de Horas Comunitarias Estudiantiles',
    date: '22 Oct 2026',
    status: 'En Revisión',
    period: '2026-II',
    moduleId: 'vinculacion',
    moduleLabel: 'Vinculación con la Sociedad',
    summary:
      'Resumen de horas ejecutadas y validadas por los equipos estudiantiles participantes en los proyectos de vinculación del periodo 2026-II.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  // Tutorías
  {
    code: 'REP-TUT-022',
    title: 'Registro Consolidado de Tutorías Grupales (28 sesiones)',
    date: '02 Nov 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'tutorias',
    moduleLabel: 'Tutorías',
    summary:
      'Consolidado de 28 sesiones de acompañamiento académico grupal ejecutadas durante el periodo 2026-II con respaldo de firmas de asistencia.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-TUT-021',
    title: 'Acta de Seguimiento de Tesis - Mateo Cevallos',
    date: '08 Dic 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'tutorias',
    moduleLabel: 'Tutorías',
    summary:
      'Revisión metodológica, avance de capítulo experimental y observaciones aprobadas para el trabajo de titulación del estudiante Mateo Cevallos.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-TUT-018',
    title: 'Plan de Refuerzo Académico Primer Parcial - Redes I',
    date: '01 Dic 2026',
    status: 'En Revisión',
    period: '2026-II',
    moduleId: 'tutorias',
    moduleLabel: 'Tutorías',
    summary:
      'Programación de sesiones de nivelación académica dirigidas a estudiantes con riesgo de reprobación en el primer parcial de Redes I.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  // Gestión Académica
  {
    code: 'REP-GES-015',
    title: 'Distributivo de Carga Horaria Docente 2026-II',
    date: '05 Dic 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'gestion-academica',
    moduleLabel: 'Gestión Académica',
    summary:
      'Distribución oficial de horas de docencia, investigación, vinculación y gestión administrativa asignadas para el periodo académico 2026-II.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-GES-012',
    title: 'Acta de Comisión Académica - Carrera TI',
    date: '21 Nov 2026',
    status: 'Aprobado',
    period: '2026-II',
    moduleId: 'gestion-academica',
    moduleLabel: 'Gestión Académica',
    summary:
      'Resoluciones ordinarias de la Comisión Académica de la Carrera de Tecnologías de la Información sobre homologaciones y sílabos.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
  {
    code: 'REP-GES-009',
    title: 'Informe de Autoevaluación de Asignaturas',
    date: '12 Nov 2026',
    status: 'En Revisión',
    period: '2026-II',
    moduleId: 'gestion-academica',
    moduleLabel: 'Gestión Académica',
    summary:
      'Evaluación interna de resultados de aprendizaje, pertinencia bibliográfica e indicadores de rendimiento estudiantil del semestre.',
    responsible: 'Dr. Carlos Mendoza',
    faculty: 'Facultad de Ingeniería',
  },
]

export const RECENT_DASHBOARD_CODES = [
  'REP-DOC-001',
  'REP-DOC-002',
  'REP-VIN-008',
]

export const MODULE_CONFIGS: Record<ModuleId, ModuleConfig> = {
  docencia: {
    id: 'docencia',
    pageTitle: 'Módulo Docencia — SGA Docente',
    breadcrumbs: ['Inicio', 'Docencia', 'Reportes'],
    heading: 'Docencia y Seguimiento Curricular',
    description:
      'Control de sílabos, actas de calificaciones parciales e informes de cumplimiento académico del periodo 2026-II.',
    searchPlaceholder: 'Buscar sílabo o acta...',
    tableAriaLabel: 'Listado de documentos de docencia',
    nameColumnHeader: 'Nombre del Informe / Asignatura',
  },
  investigacion: {
    id: 'investigacion',
    pageTitle: 'Módulo Investigación — SGA Docente',
    breadcrumbs: ['Inicio', 'Investigación', 'Proyectos y Reportes'],
    heading: 'Investigación y Producción Científica',
    description:
      'Seguimiento de proyectos FCI activos, publicaciones indexadas e informes de avance técnico del periodo.',
    searchPlaceholder: 'Buscar código o proyecto...',
    tableAriaLabel: 'Listado de proyectos e informes de investigación',
    nameColumnHeader: 'Nombre del Informe / Proyecto',
  },
  vinculacion: {
    id: 'vinculacion',
    pageTitle: 'Módulo Vinculación con la Sociedad — SGA Docente',
    breadcrumbs: ['Inicio', 'Vinculación con la Sociedad', 'Reportes'],
    heading: 'Vinculación con la Sociedad',
    description:
      'Gestión de proyectos comunitarios, convenios interinstitucionales y memorias de capacitación tecnológica en Manabí.',
    searchPlaceholder: 'Buscar memoria o convenio...',
    tableAriaLabel: 'Listado de proyectos de vinculación con la sociedad',
    nameColumnHeader: 'Nombre del Informe / Proyecto',
  },
  tutorias: {
    id: 'tutorias',
    pageTitle: 'Módulo Tutorías — SGA Docente',
    breadcrumbs: ['Inicio', 'Tutorías', 'Registro Docente'],
    heading: 'Tutorías Académicas y de Titulación',
    description:
      'Control de tutorías grupales, seguimiento de tesis y actas de asistencia estudiantil del periodo 2026-II.',
    searchPlaceholder: 'Buscar estudiante o registro...',
    tableAriaLabel: 'Listado de registros de tutorías',
    nameColumnHeader: 'Nombre del Informe / Sesión',
  },
  'gestion-academica': {
    id: 'gestion-academica',
    pageTitle: 'Módulo Gestión Académica — SGA Docente',
    breadcrumbs: ['Inicio', 'Gestión Académica', 'Reportes'],
    heading: 'Gestión Académica y Administrativa',
    description:
      'Distributivos de carga horaria, actas de comisiones académicas e informes de autoevaluación institucional.',
    searchPlaceholder: 'Buscar acta o distributivo...',
    tableAriaLabel: 'Listado de documentos de gestión académica',
    nameColumnHeader: 'Nombre del Informe / Documento',
  },
}

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Informe aprobado: REP-DOC-001',
    detail:
      'El Informe de Cumplimiento de Sílabo - Programación Web fue validado y está listo para impresión.',
    time: 'Hace 2 h',
    read: false,
    reportCode: 'REP-DOC-001',
  },
  {
    id: 'notif-2',
    title: 'Observación pendiente en Investigación',
    detail:
      'El documento REP-INV-014 (IA aplicada a Telecomunicaciones) permanece en estado En Revisión.',
    time: 'Ayer',
    read: false,
    reportCode: 'REP-INV-014',
  },
  {
    id: 'notif-3',
    title: 'Distributivo oficial publicado',
    detail:
      'Se encuentra disponible el Distributivo de Carga Horaria Docente 2026-II (REP-GES-015).',
    time: '05 Dic 2026',
    read: true,
    reportCode: 'REP-GES-015',
  },
]
