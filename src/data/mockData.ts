import { DaySchedule, MuscleSeriesData, SportDayPlan, TfgNote, PodcastSpeaker, CatedraCard, CatedraContact } from '../types'

export const INITIAL_SCHEDULE: Record<string, DaySchedule> = {
  '2026-11-23': {
    date: '2026-11-23',
    dayName: 'Lunes',
    calendarEvents: [],
    sportTitle: 'Descanso Deportivo / Recuperación Activa',
    sportDetails: 'Cero impacto. Objetivo: 8.000 pasos y movilidad ligera.',
    sportBadge: 'Descanso',
    carbLevel: 'Amarillo (Déficit Ligero)',
    nutriStrategy: 'Plato saciante: 50% verduras, 30% proteína limpia, 20% hidratos/grasas buenas.',
    tasks: [],
    notes: ''
  },
  '2026-11-24': {
    date: '2026-11-24',
    dayName: 'Martes',
    calendarEvents: [
      'Compartido: gym A / BP (T) + Pull CORE (11:30 - 13:00)',
      'Horario Clases UPV: P Y FA · IM BIO',
      'Educación: Líderes Visita #13: Power Electronics (16:00 - 19:00)',
      'Estudio: InB Seguridad Eléctrica y Corrientes de Fuga'
    ],
    sportTitle: 'Gimnasio A (11:30) — Torso Fuerza, Tracción & Core',
    sportDetails: 'Press Banca (4x4-6 reps ~42kg) + Jalón prono/Dominadas (4x6-8) + Press Militar (3x8-10) + Remo + Pallof Press',
    sportBadge: 'Completado',
    carbLevel: 'Verde (Carga)',
    nutriStrategy: 'Día Medio-Alto en Carbohidratos: 40% patata/arroz post-entreno + 35% proteína + 25% ensalada.',
    tasks: [],
    notes: 'Sesión sólida en banca.'
  },
  '2026-11-25': {
    date: '2026-11-25',
    dayName: 'Miércoles',
    calendarEvents: [
      'Deporte: Entrenamiento de Fútbol (Noche)'
    ],
    sportTitle: 'Entrenamiento de Fútbol (Noche)',
    sportDetails: 'Día sin pesas (o si mueves gym aquí, prioriza intensidad medida) • Piernas frescas para sprints y golpeos.',
    sportBadge: 'Entreno Campo',
    carbLevel: 'Verde (Carga)',
    nutriStrategy: 'Día Alto en Carbohidratos: Comida con patatas/quinoa 3h antes + snack pre-entreno. Cena rápida post-fútbol (tostadas hummus + caballa).',
    tasks: [],
    notes: ''
  },
  '2026-11-26': {
    date: '2026-11-26',
    dayName: 'Jueves',
    calendarEvents: [
      'Educación: Cátedra Líderes Visita #14: Miarco (16:00 - 19:00)'
    ],
    sportTitle: 'Gimnasio — Pierna Potencia & Prevención LCA',
    sportDetails: 'Trap Bar/Sentadilla (3x4-5 RIR 2) + Pliometría + Nordic Hamstrings + Copenhague aductores.',
    sportBadge: 'Gimnasio',
    carbLevel: 'Amarillo (Déficit Ligero)',
    nutriStrategy: 'Tupper equilibrado en la UPV (verduras + proteína + patata/quinoa). 2.5L de agua.',
    tasks: [],
    notes: ''
  }
}

export const INITIAL_WEEKLY_SPORT: SportDayPlan[] = [
  { day: 'Lunes', activities: ['Descanso'], note: 'Recuperación de partido y movilidad suave.' },
  { day: 'Martes', activities: ['Gimnasio'], note: 'Tren superior: Banca + Pull + Core.' },
  { day: 'Miércoles', activities: ['Fútbol (Entrenamiento)'], note: 'Entreno nocturno de equipo.' },
  { day: 'Jueves', activities: ['Gimnasio'], note: 'Pierna potencia + prevención LCA/isquios.' },
  { day: 'Viernes', activities: ['Gimnasio'], note: 'Fullbody / Torso. Importante press inclinado.' },
  { day: 'Sábado', activities: ['Salir a correr'], note: 'Carrera continua suave o intervalos ligeros.' },
  { day: 'Domingo', activities: ['Partido'], note: 'Competición de liga. Hidratación y carga de hidratos.' }
]

export const MUSCLE_GLOBAL_DATA: MuscleSeriesData = {
  espalda: 1347,
  hombro: 1007,
  pecho: 666,
  biceps: 504,
  cuadriceps: 452,
  gluteo: 149,
  triceps: 220,
  femoral: 29,
  core: 95,
  otros: 428
}

export const MUSCLE_MONTHLY_DATA: MuscleSeriesData = {
  espalda: 88,
  hombro: 91,
  pecho: 44,
  biceps: 55,
  cuadriceps: 40,
  gluteo: 13,
  triceps: 31,
  femoral: 4,
  core: 7,
  otros: 27
}

export const MUSCLE_WEEKLY_DATA: MuscleSeriesData = {
  espalda: 12,
  hombro: 14,
  pecho: 8,
  biceps: 6,
  cuadriceps: 8,
  gluteo: 6,
  triceps: 4,
  femoral: 4,
  core: 6,
  otros: 4
}

export const INITIAL_TFG_NOTES: TfgNote[] = [
  {
    id: 'tfg-1',
    title: 'Consorcio Espurna (Gandía) — Actores y Visita de Campo',
    date: '25 Nov 2026',
    summary: '5 actores clave: Espurna (140 usuarios), UPV ROGLE, HumanTech, AIJU y Factor.',
    content: 'Fundación Espurna (Charo y Cristina, >140 usuarios en lavadero, taller de cerámica, cocina/restaurante y limpieza).\n\nConsorcio:\n• UPV DOE/ROGLE: Cristóbal Miralles y Julio García-Sabater.\n• HumanTech UPV: Claudia Goyes Yépez (experta en tecnologías sensoriales, proyecto INCLUIA) y Elena.\n• AIJU: Rocío (Psicóloga) y Noemí (Pedagoga especialista en discapacidad).\n• Factor: Alfonso (ingeniería industrial y procesos).',
    tags: ['Consorcio', 'Espurna', 'Gandía']
  },
  {
    id: 'tfg-2',
    title: 'Propuesta Ganadora TFG: Caso 1 (AR) + Métrica Caso 4',
    date: '25 Nov 2026',
    summary: 'Sistema de Realidad Aumentada para guiado paso a paso en fabricación artesanal + métricas cognitivas.',
    content: 'Los 4 Casos de Uso evaluados:\n1. Industria/Cerámica (AR): Proyección paso a paso sin tapar visión -> MÁXIMA viabilidad GIB.\n2. Hostelería/Restaurante (VR): Simulación para superar miedo escénico.\n3. Limpieza (Tablet): Checklist interactivo para formador.\n4. Emociones y Frustración: Sensores/IA para detectar sobrecarga cognitiva.\n\nTítulo preliminar: "Diseño y evaluación ergonómico-cognitiva de un sistema de Realidad Aumentada para el guiado paso a paso de trabajadores con discapacidad intelectual en tareas de fabricación artesanal (Fundación Espurna)".\nValidación ante ETSII (Javier Saiz): Ingeniería de Rehabilitación + ISO 9999 + NASA-TLX.',
    tags: ['Propuesta GIB', 'AR/VR', 'Métricas']
  },
  {
    id: 'tfg-3',
    title: 'Hoja de Ruta Pre-Florencia (Ene–Feb 2027)',
    date: '20 Nov 2026',
    summary: 'Mancharse las manos en Gandía antes de ir de Erasmus a UniFI en marzo.',
    content: 'Diciembre-Febrero: trabajo presencial intensivo en Gandía y UPV para tomar requerimientos, medir tiempos de tarea / errores en taller y cerrar prototipo.\nMarzo-Junio (Florencia): Desarrollo software y redacción de memoria a distancia con seguimiento telemático.',
    tags: ['Calendario', 'Florencia']
  }
]

export const INITIAL_SPEAKERS: PodcastSpeaker[] = [
  {
    id: 'spk-1',
    name: 'Gabriela Vives',
    role: 'Nueva Tutora de LideraT',
    company: 'Dpto. Organización de Empresas (DOE) UPV',
    bio: 'Docente e investigadora de la UPV, nueva tutora y guía estratégica del grupo LideraT para el curso 2026/2027.',
    suggestedQuestions: [
      '¿Qué competencias no técnicas o de liderazgo consideras más desatendidas en los planes de estudio tradicionales de ingeniería?',
      '¿Cómo visualizas la evolución del modelo LideraT en la conexión entre la UPV y los ecosistemas directivos empresariales?',
      '¿Cuál es el mejor consejo para un estudiante que quiere compaginar excelencia académica con impacto de liderazgo real?'
    ],
    customQuestions: [
      '¿Cuáles van a ser los focos principales de LideraT este curso con la nueva dirección?'
    ]
  }
]

export const INITIAL_CATEDRA_CARDS: CatedraCard[] = [
  {
    id: 'cat-1',
    sessionNumber: 1,
    title: 'Orígenes de Anitín',
    speaker: 'Agustín Blay (CEO de Anitin)',
    speakerBio: 'CEO y patrono de la Cátedra. Cercano, directo y con humor, habló de sus comienzos y decisiones difíciles.',
    company: 'Anitin (Carlet, Valencia)',
    companyInfo: 'Panificadora especializada en pan seco/tostado y rosquilletas. Interproveedora de Mercadona con plantas en Carlet y Jerez (~104 M€ en 2024, +13%).',
    date: '06 Oct 2026',
    type: 'visita',
    completed: true,
    phrase: '«Actitud mental buena siempre. Confía en tu proceso.»',
    keyTakeaways: '• La actitud es una decisión diaria: ante fallos, pregúntate qué depende de ti y no dejes que el miedo te paralice.\n• Confía en tu proceso: los resultados llegan con retraso respecto al esfuerzo. Mide tu semana por lo que hiciste, no solo por lo conseguido.\n• H2O: Humildad para aprender de cualquiera, Hambre para querer más y Osadía para atreverse.\n• Cinco pilares en orden estricto: Cliente → Trabajador → Proveedor → Sociedad → Capital (el dinero es consecuencia de alinear los 4 anteriores).',
    notes: ''
  },
  {
    id: 'cat-2',
    sessionNumber: 2,
    title: 'Aspectos fiscales para emprendedores',
    speaker: 'María Olleros (Socia Fiscal) & Ricardo Pla (Socio Mercantil)',
    speakerBio: 'María Olleros (Advisory Council Andersen Global, ex-Garrigues) y Ricardo Pla (especializado en societario, M&A y startups).',
    company: 'Andersen (Valencia)',
    companyInfo: 'Firma internacional de servicios legales y fiscales que asesora a empresas familiares, startups y fondos de venture capital.',
    date: '15 Oct 2026',
    type: 'visita',
    completed: true,
    phrase: '«Antes de la primera factura: estructura, socios y fiscalidad. Lo que no se ordena al principio cuesta mucho más arreglarlo después.»',
    keyTakeaways: '• Persona física (IRPF) respondes con tu patrimonio presente y futuro. SL limita responsabilidad y tributa por Sociedades (Ley de Startups rebaja tipo).\n• SA (60.000€ mín, cotizable) vs SL (desde 1€, personalista, SLU si socio único).\n• El pacto de socios va primero: casi todos los conflictos en startups con amigos ocurren por no haber pacto previo alineado con estatutos.\n• Piensa en el exit desde el día 1: stock options para retener talento, ratchet, exit tax y deducciones del 50% en nueva creación. Ayudas: IVACE y CDTI.',
    notes: ''
  },
  {
    id: 'cat-3',
    sessionNumber: 3,
    title: 'Inteligencia artificial y ciberseguridad',
    speaker: 'Miguel A. Juan (Socio-director y cofundador)',
    speakerBio: 'Cofundador de S2 Grupo junto a José Miguel Rosell (ingeniero industrial UPV) y miembro del Board of Directors de ECSO.',
    company: 'S2 Grupo (Valencia)',
    companyInfo: 'Empresa valenciana de ciberseguridad y ciberinteligencia (1999, capital 100% español) con presencia en España, Irlanda, Bélgica, Italia y Chile.',
    date: '20 Oct 2026',
    type: 'visita',
    completed: true,
    phrase: '«No pretendo que os convirtáis en especialistas en ciberseguridad, pero si queréis ser líderes os interesa entender los riesgos de la IA.»',
    keyTakeaways: '• La ciberseguridad es un tema de dirección, no solo técnico: anticiparse antes de reaccionar ("¿qué pasa si se cae o roban los datos?").\n• La IA es tan disruptiva como la máquina de vapor o internet, pero multiplica la superficie de ataque.\n• Nuevos riesgos: sesgos ocultos en entrenamiento o extracción de datos confidenciales (comprobar siempre a dónde van los datos antes de meterlos en herramientas IA).\n• La responsabilidad ética y legal (Reglamento Europeo de IA) recae sobre quien implanta la IA.',
    notes: ''
  },
  {
    id: 'cat-4',
    sessionNumber: 4,
    title: 'Digitalización & Crecimiento Tecnológico (2 Ponentes)',
    speaker: 'Ponente 1: Paco Segura (Presidente y CEO)',
    speakerBio: 'Francisco Segura (Valencia, 1967): preside Grupo Segura y el clúster AVIA. Optimista realista y aventurero.',
    speaker2: 'Ponente 2: Paco Gavilán & Joaquín (Nunsys Group)',
    speaker2Bio: 'Francisco Gavilán (Fundador y presidente de Nunsys, >30 empresas compradas como Sothis e Inycom, 305M€) y Joaquín (Directivo de I+D).',
    speaker2Notes: '',
    company: 'Grupo Segura & Nunsys Group (Clase UPV ADE)',
    companyInfo: 'Grupo Segura (automoción, estampación y soldadura, compra de Kohl Automotive en Alemania) y Nunsys Group (tecnológica integral en Paterna).',
    date: '22 Oct 2026',
    type: 'clase_upv',
    completed: true,
    phrase: '«Integridad, para que te vuelvan a abrir las puertas.» / «¿Cómo explicar lo que haces? Tiene que ser fácil.»',
    keyTakeaways: '• [Paco Segura]: Crecer a base de pequeñas decisiones; 5 claves (formación constante, saber qué mejorar, aceptar responsabilidad, salir del confort, apostar antes de tener certeza). Si eres el más listo de la sala, estás en la sala equivocada. Calidad del dato antes de automatizar.\n• [Paco Gavilán / Nunsys]: Tu diferenciación se queda en casa (no externalices tu core). Pocas líneas rojas, pero innegociables (nada ilegal, no avalar con patrimonio personal). Las personas van antes que el dinero: el cuello de botella para crecer es integrar equipos. Explica tu pitch en una sola frase.',
    notes: ''
  },
  {
    id: 'cat-5',
    sessionNumber: 5,
    title: 'Empresa y Espíritu Emprendedor (2 Ponentes)',
    speaker: 'Ponente 1: Ignacio Gil Pechuán (Catedrático UPV)',
    speakerBio: 'Catedrático de Organización de Empresas UPV, Doctor en Informática y ADE. Dirige el Área de Empleo y Cátedras de Empresa.',
    speaker2: 'Ponente 2: Nacho Bertolín (Consejero Delegado Grupo Bertolín)',
    speaker2Bio: '2ª generación de constructora familiar (Paterna, >50 años en obra civil y edificación). Autor de los "100 tips para tu desarrollo personal".',
    speaker2Notes: '',
    company: 'Emprendimiento 4.0 & Grupo Bertolín (Clase UPV)',
    companyInfo: 'Sesión aplazada por lluvias al 27 de octubre. Doble sesión: marco académico de emprendimiento + caso real de relevo generacional.',
    date: '27 Oct 2026',
    type: 'clase_upv',
    completed: true,
    phrase: '«Si siempre haces lo mismo, conseguirás lo mismo.» / «Ante las malas situaciones, no escurras el bulto.»',
    keyTakeaways: '• [Ignacio Gil Pechuán]: Analítico vs Intuitivo; nichos: salud y estética, pecados capitales y tercera edad. Tu propuesta debe entenderse en 10 segundos. Fayol (planificar, organizar, dirigir, controlar) y Aristóteles (el líder virtuoso sabe, hace y se compromete). Confianza = habilidad + benevolencia + integridad.\n• [Nacho Bertolín]: El relevo generacional es crítico; profesionalizar exige requisitos de entrada para la familia (C1 idioma, MBA top 10, 3 años fuera, cumplir la palabra). Cubrir puestos clave antes de que falten. Dar la cara en primera persona. Tips: alaba en público y critica en privado; un buen proveedor vale tanto como un buen cliente; si dudas, hazlo.',
    notes: ''
  },
  {
    id: 'cat-6',
    sessionNumber: 6,
    title: 'Innovar para alimentar un mundo mejor',
    speaker: 'Rafael Juan (CEO de Vicky Foods)',
    speakerBio: 'Químico por la UV, CEO desde 2007 tras el relevo de su madre Victoria Fernández. Preside Fedacova y da clases en UPV y UV.',
    company: 'Vicky Foods (Villalonga, Valencia)',
    companyInfo: 'Grupo alimentario (Dulcesol, Hermanos Juan, Be Plus, Panrico). 761 M€ en 2025, 4.200 empleados y presencia en >50 países.',
    date: '29 Oct 2026',
    type: 'visita',
    completed: true,
    phrase: '«Innovar en todas las áreas, no solo en el producto: procesos, distribución, equipo y gobierno.»',
    keyTakeaways: '• Innovación en 5 frentes: Productos, equipo, procesos eficientes, distribución propia/preventa y organización (consejo de administración + consejo de familia).\n• Internacionalizar con convicción (Argelia 2008 tras plan estratégico) para reducir dependencia del mercado español.\n• Profesionalizar sin perder la raíz familiar; apostar por tecnologías emergentes (IA, IoT, blockchain).',
    notes: ''
  },
  {
    id: 'cat-7',
    sessionNumber: 7,
    title: 'Visita a Sede Central (Panorámica)',
    speaker: 'Sin ponente concreto (No asistí)',
    speakerBio: 'Ficha panorámica de la compañía fundada por las familias Soriano y Colonques en 1973.',
    company: 'Porcelanosa Grupo (Vila-real)',
    companyInfo: '>863 M€ facturación en 2025, EBITDA >100 M€, 70% ventas fuera de España, red propia de >1.200 tiendas y división Offsite.',
    date: '03 Nov 2026',
    type: 'visita',
    completed: true,
    phrase: '«Una empresa familiar de Vila-real convertida en marca global: fabrica, diseña y vende en sus propias tiendas.»',
    keyTakeaways: '• Integración vertical total: controlar el canal da margen y marca, aunque exige mucho capital (102 M€ reinvertidos en 2025).\n• Marca premium construida desde un polígono mediante inversión constante en diseño.',
    notes: 'No asistí a esta visita.'
  },
  {
    id: 'cat-8',
    sessionNumber: 8,
    title: 'Comunicación y Oratoria (4 horas)',
    speaker: 'Carles Herrero (Experto en comunicación y oratoria)',
    speakerBio: 'Licenciado en Periodismo y coach certificado. Imparte "Comunicación para el Éxito" y módulos en másteres (UJI). Sesión práctica haciendo hablar a los alumnos.',
    company: 'Espai NATURA (3G UPV) — Ponente Único',
    companyInfo: 'Sesión formativa intensiva de 4 horas enfocada en estructurar mensajes y conectar con el público.',
    date: '05 Nov 2026',
    type: 'clase_upv',
    completed: true,
    phrase: '«¿Qué haces cada día para regar tu olivo?»',
    keyTakeaways: '• La metáfora del olivo: un hombre descuidaba su propio olivo por cuidar otro de frutos de oro. Tu olivo eres tú (tu voz, tu energía, tu gente): no descuides lo que te sostiene por lo que brilla fuera.\n• Elige primero cómo convencer: Logos (razón: gancho, tesis, 3 argumentos, CTA, postre) | Ethos (credibilidad: gancho temporal, storytelling, aprendizaje, visualización, postre) | Pathos (emoción: gancho emocional, historia, giro clave, deseo compartido, postre).\n• Regla de oro: cierra siempre con un "postre" memorable.',
    notes: ''
  },
  {
    id: 'cat-9',
    sessionNumber: 9,
    title: 'SPB: ¿cómo empezó todo?',
    speaker: 'Gracia Burdeos (CEO de SPB)',
    speakerBio: 'Entró en 2003 en el laboratorio formulando productos y pasó por marketing, compras y calidad. Directora general desde 2019.',
    company: 'SPB Global Corporation (Cheste, Valencia)',
    companyInfo: 'Químico fundado por Miguel Burdeos (1979). Fabrica Bosque Verde y Deliplus para Mercadona (>100 productos, 34 países, 700 empleados, plantas en Valencia, Sevilla y Alemania).',
    date: '10 Nov 2026',
    type: 'visita',
    completed: true,
    phrase: '«El líder no es experto en nada: es un director de orquesta. Que haya buena sintonía depende de él.»',
    keyTakeaways: '• Ganarse la confianza desde abajo: empezó en el laboratorio demostrando área por área que podía asumir responsabilidad.\n• Delegar es soltar lo que has construido, no perder el control (comparación con un hijo que toma sus decisiones).\n• Legado de su padre (fallecido en la DANA 2024): humildad, trabajo, no derrumbarse por la plantilla y su lema: "Si te lo crees, lo puedes crear".',
    notes: ''
  },
  {
    id: 'cat-10',
    sessionNumber: 10,
    title: 'Finanzas Corporativas y Startups (2 Ponentes)',
    speaker: 'Ponente 1: Ismael Moya (Catedrático UPV · FADE)',
    speakerBio: 'Catedrático FADE, exdecano y codirector del Executive MBA UPV. Investiga emprendimiento y finanzas.',
    speaker2: 'Ponente 2: Cándido Zorio & Ángel Buigues (Banco Sabadell / BStartup)',
    speaker2Bio: 'Cándido Zorio (Banco Sabadell, colaborador habitual) y Ángel Buigues (equipo BStartup, >100 inversiones directas).',
    speaker2Notes: '',
    company: 'Facultad ADE UPV & Banco Sabadell',
    companyInfo: 'Bloque académico de inversión/financiación + visión práctica desde dentro de la unidad de startups de un gran banco.',
    date: '12 Nov 2026',
    type: 'clase_upv',
    completed: true,
    phrase: '«Primera regla: TIR > TAE, o no inviertas.» / «El banco como socio, no como cajero.»',
    keyTakeaways: '• [Ismael Moya]: Inversión (TIR) debe superar coste de financiación (TAE). Capital (riesgo del socio) vs Deuda (intereses, vigilar apalancamiento). Quiebra (pasivo > activo) vs Falta de liquidez (pasivo corriente > activo corriente; vigila la caja). Financiación por etapa: Semilla (3F, business angels) → Arranque (crowdfunding, VC ~17%) → Grande (bolsa 7-8%).\n• [Banco Sabadell BStartup]: Invierte 100k-150k€ en equity (participación = inversión / post-money). Verticales BStartup Health y Green. Al banco se llega con plan, cifras y equipo, no solo con una idea.',
    notes: ''
  },
  {
    id: 'cat-11',
    sessionNumber: 11,
    title: 'Visita a Grupotec (Edificio Ikon)',
    speaker: 'Olallo Villoldo (Presidente y CEO)',
    speakerBio: 'Lideró la transformación de ingeniería local (1997) a grupo internacional de energías renovables. Su rol principal es abrir nuevos negocios.',
    company: 'Grupotec (Valencia)',
    companyInfo: 'Gran EPC de fotovoltaica y almacenamiento en 17 países (~306 M€ facturación 2025). Divisiones de agua, bioenergía, autoconsumo e inmobiliaria.',
    date: '17 Nov 2026',
    type: 'visita',
    completed: true,
    phrase: '«La ingeniería no va de integrales dobles: va de personas.»',
    keyTakeaways: '• Círculo virtuoso: Ingresos → Cliente → Trabajador → Ingresos. Se contrata la forma de ser por encima del currículum (cuentan con psicóloga en RRHH).\n• Empieza por los proyectos pequeños que nadie quiere: ahí se aprende y se abren puertas (ej. Marruecos 2003).\n• Repartir la tarta: dar participación a los trabajadores genera compromiso.\n• Evita la parálisis por análisis: osadía con los pies en la tierra, distingue moda de tendencia e impulsa el intraemprendimiento.',
    notes: ''
  },
  {
    id: 'cat-12',
    sessionNumber: 12,
    title: 'Recursos Humanos & Autoconocimiento (2 Ponentes)',
    speaker: 'Ponente 1: Gabriela Ribes (Catedrática UPV)',
    speakerBio: 'Directora del Dpto. de Organización de Empresas UPV y codirectora del Executive MBA UPV.',
    speaker2: 'Ponente 2: Sonsoles Frontera (Mentora de talento)',
    speaker2Bio: 'Especialista en desarrollo directivo, inteligencia emocional y liderazgo.',
    speaker2Notes: '',
    company: 'Facultad ADE UPV',
    companyInfo: 'Sesión formativa sobre gestión estratégica de personas, el CEO del siglo XXI y marca personal.',
    date: '19 Nov 2026',
    type: 'clase_upv',
    completed: true,
    phrase: '«Cuanta más IA, más inteligencia emocional.»',
    keyTakeaways: '• [Gabriela Ribes]: RRHH son todas las personas. Ciclo completo: Planificar → Reclutar → Desarrollar → Evaluar → Retribuir. El CEO del siglo XXI trata lo blando como si fuera duro, hace solo lo que únicamente él puede hacer y delega el resto.\n• [Sonsoles Frontera]: "El talento da fruto y florece". Rasgos clave: gestión del estrés, cercanía, curiosidad y escucha. Ejercicio práctico: pregunta a 3 personas que te quieren qué emoción les despertaste, 3 cualidades tuyas y 1 acción de mejora.',
    notes: ''
  },
  {
    id: 'cat-13',
    sessionNumber: 13,
    title: 'Visita Industrial: Power Electronics',
    speaker: 'Pendiente de completar ponente',
    speakerBio: 'Multinacional líder mundial en inversores solares y cargadores de vehículo eléctrico.',
    company: 'Power Electronics (Valencia)',
    companyInfo: 'Visita realizada ayer martes 24 de noviembre. Añade tus impresiones y aprendizajes dentro de esta ficha.',
    date: '24 Nov 2026',
    type: 'visita',
    completed: true,
    phrase: '«Añade aquí la frase o aprendizaje más potente de la visita de ayer.»',
    keyTakeaways: 'Visita completada ayer. Pulsa "Editar Apuntes" para volcar tus notas de la planta, la cultura y lo que te llamó la atención.',
    notes: ''
  },
  {
    id: 'cat-14',
    sessionNumber: 14,
    title: 'Visita Industrial: Miarco',
    speaker: 'Próxima visita (Jueves 16:00h)',
    speakerBio: 'Especialistas en soluciones adhesivas y cintas industriales.',
    company: 'Miarco (Paterna, Valencia)',
    companyInfo: 'Visita programada para mañana jueves 26 de noviembre a las 16:00h.',
    date: '26 Nov 2026',
    type: 'visita',
    completed: false,
    phrase: '',
    keyTakeaways: 'Pendiente de realizar mañana. Usa esta ficha para dictar tus notas durante o después de la visita.',
    notes: ''
  },
  {
    id: 'cat-15',
    sessionNumber: 15,
    title: 'Visita: Grupo Valier / Bollo Natural Fruit',
    speaker: 'Última visita del curso',
    speakerBio: 'Líder europeo en producción y comercialización de cítricos y fruta fresca.',
    company: 'Grupo Valier / Bollo',
    companyInfo: 'Visita programada para el martes 1 de diciembre.',
    date: '01 Dic 2026',
    type: 'visita',
    completed: false,
    phrase: '',
    keyTakeaways: 'Última visita de campo de la 18ª edición.',
    notes: ''
  },
  {
    id: 'cat-16',
    sessionNumber: 16,
    title: 'Acto Solemne de Clausura',
    speaker: 'Clausura 18ª Edición Cátedra Líderes',
    speakerBio: 'Entrega de diplomas y conferencia magistral de cierre.',
    company: 'UPV',
    companyInfo: 'Cierre oficial del programa el jueves 3 de diciembre.',
    date: '03 Dic 2026',
    type: 'clase_upv',
    completed: false,
    phrase: '',
    keyTakeaways: 'Acto final de graduación del curso.',
    notes: ''
  }
]

export const TEN_PRINCIPLES = [
  { num: 1, title: 'Las personas primero', desc: 'La forma de ser pesa más que los conocimientos; integrar equipos es el verdadero límite del crecimiento.' },
  { num: 2, title: 'Decidir sin certeza', desc: 'Evitar la parálisis por análisis: apostar con opciones imperfectas y aprender haciendo.' },
  { num: 3, title: 'La integridad abre (y vuelve a abrir) puertas', desc: 'La palabra dada y pocas líneas rojas valen más que cualquier contrato.' },
  { num: 4, title: 'La empresa familiar, profesionalizada', desc: 'Separar familia y gestión con reglas claras y méritos previos.' },
  { num: 5, title: 'El líder orquesta, no lo sabe todo', desc: 'Rodearse de especialistas mejores que tú y delegar al 80%.' },
  { num: 6, title: 'Crecer fuera y por adquisiciones', desc: 'Pensar en internacional y diversificación para no depender de un solo mercado.' },
  { num: 7, title: 'El ecosistema como ventaja', desc: 'Cuidar a proveedores tanto como a clientes.' },
  { num: 8, title: 'Innovar en todo, no solo en producto', desc: 'Procesos, distribución, calidad del dato y gobierno corporativo.' },
  { num: 9, title: 'Estructura y dinero desde el día 1', desc: 'Pacto de socios antes que escritura, TIR > TAE y vigilar la caja.' },
  { num: 10, title: 'La actitud la pones tú', desc: 'H2O (humildad, hambre, osadía) y regar tu propio olivo cada mes.' }
]

export const INITIAL_CATEDRA_CONTACTS: CatedraContact[] = [
  { id: 'cnt-1', person: 'Rodrigo Rosell', company: 'Cátedra Líderes UPV', role: 'Coordinador / Director', phone: '', email: '', linkedin: '', notes: 'Autor del dossier de síntesis' },
  { id: 'cnt-2', person: 'Agustín Blay', company: 'Anitin', role: 'CEO', phone: '', email: '', linkedin: '', notes: 'Contacto cercano para TFG / visitas' },
  { id: 'cnt-3', person: 'Olallo Villoldo', company: 'Grupotec', role: 'Presidente y CEO', phone: '', email: '', linkedin: '', notes: 'Visita 17 Nov' },
  { id: 'cnt-4', person: 'Gracia Burdeos', company: 'SPB Global', role: 'CEO', phone: '', email: '', linkedin: '', notes: 'Visita 10 Nov' },
  { id: 'cnt-5', person: 'Carles Herrero', company: 'Comunicación para el Éxito', role: 'Coach Oratoria', phone: '', email: '', linkedin: '', notes: 'Clase 5 Nov (4h)' }
]
