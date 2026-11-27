export interface DailyTask {
  id: string
  title: string
  category: 'universidad' | 'deporte' | 'tfg' | 'liderat' | 'personal'
  completed: boolean
  priority: 'high' | 'medium' | 'low'
  time?: string
  notionPageId?: string
  date?: string
}

export interface DaySchedule {
  date: string // YYYY-MM-DD
  dayName: string
  calendarEvents: string[]
  sportTitle: string
  sportDetails: string
  sportBadge: string
  carbLevel: 'Verde (Carga)' | 'Amarillo (Déficit Ligero)' | 'Neutro'
  nutriStrategy: string
  tasks: DailyTask[]
  notes: string
}

export interface MuscleSeriesData {
  espalda: number
  hombro: number
  pecho: number
  biceps: number
  triceps: number
  cuadriceps: number
  gluteo: number
  femoral: number
  core: number
  otros: number
}

export interface SportDayPlan {
  day: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo'
  activities: string[]
  note: string
}

export interface TfgNote {
  id: string
  title: string
  date: string
  summary: string
  content: string
  tags: string[]
}

export interface PodcastSpeaker {
  id: string
  name: string
  role: string
  company: string
  bio: string
  suggestedQuestions: string[]
  customQuestions: string[]
}

export interface CatedraCard {
  id: string
  sessionNumber: number
  title: string
  speaker: string
  speakerBio: string
  speaker2?: string
  speaker2Bio?: string
  speaker2Notes?: string
  company: string
  companyInfo?: string
  date: string
  type: 'visita' | 'clase_upv'
  completed: boolean
  phrase?: string
  keyTakeaways: string
  notes: string
}

export interface CatedraContact {
  id: string
  person: string
  company: string
  role: string
  phone: string
  email: string
  linkedin: string
  notes: string
}
