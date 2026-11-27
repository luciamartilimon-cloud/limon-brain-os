import { useState, useEffect } from 'react'
import { DaySchedule, TfgNote, PodcastSpeaker, CatedraCard, CatedraContact, SportDayPlan, DailyTask } from '../types'
import {
  INITIAL_SCHEDULE,
  INITIAL_WEEKLY_SPORT,
  INITIAL_TFG_NOTES,
  INITIAL_SPEAKERS,
  INITIAL_CATEDRA_CARDS,
  INITIAL_CATEDRA_CONTACTS
} from '../data/mockData'

const SCHEDULE_KEY = 'limon_os_schedule_v4'
const SPORT_KEY = 'limon_os_weekly_sport_v4'
const TFG_KEY = 'limon_os_tfg_v4'
const SPEAKERS_KEY = 'limon_os_speakers_v4'
const CATEDRA_KEY = 'limon_os_catedra_v4'
const CONTACTS_KEY = 'limon_os_contacts_v4'
const NOTION_TOKEN_KEY = 'limon_os_notion_token_v4'
const HEVY_FASTLOG_KEY = 'limon_os_hevy_fastlogs_v4'

export function useAppStore() {
  const todayStr = '2026-11-27'
  const [selectedDate, setSelectedDate] = useState<string>(todayStr)
  const [activeTab, setActiveTab] = useState<string>('daily-brief')
  const [liveSyncStatus, setLiveSyncStatus] = useState<string>('Local')

  // Schedule
  const [schedule, setSchedule] = useState<Record<string, DaySchedule>>(() => {
    try {
      const s = localStorage.getItem(SCHEDULE_KEY)
      return s ? JSON.parse(s) : INITIAL_SCHEDULE
    } catch {
      return INITIAL_SCHEDULE
    }
  })

  // Weekly Sport plan
  const [weeklySport, setWeeklySport] = useState<SportDayPlan[]>(() => {
    try {
      const s = localStorage.getItem(SPORT_KEY)
      return s ? JSON.parse(s) : INITIAL_WEEKLY_SPORT
    } catch {
      return INITIAL_WEEKLY_SPORT
    }
  })

  // TFG Notes
  const [tfgNotes, setTfgNotes] = useState<TfgNote[]>(() => {
    try {
      const s = localStorage.getItem(TFG_KEY)
      return s ? JSON.parse(s) : INITIAL_TFG_NOTES
    } catch {
      return INITIAL_TFG_NOTES
    }
  })

  // Podcast Speakers
  const [speakers, setSpeakers] = useState<PodcastSpeaker[]>(() => {
    try {
      const s = localStorage.getItem(SPEAKERS_KEY)
      return s ? JSON.parse(s) : INITIAL_SPEAKERS
    } catch {
      return INITIAL_SPEAKERS
    }
  })

  // Cátedra Cards
  const [catedraCards, setCatedraCards] = useState<CatedraCard[]>(() => {
    try {
      const s = localStorage.getItem(CATEDRA_KEY)
      return s ? JSON.parse(s) : INITIAL_CATEDRA_CARDS
    } catch {
      return INITIAL_CATEDRA_CARDS
    }
  })

  // Cátedra Contacts
  const [contacts, setContacts] = useState<CatedraContact[]>(() => {
    try {
      const s = localStorage.getItem(CONTACTS_KEY)
      return s ? JSON.parse(s) : INITIAL_CATEDRA_CONTACTS
    } catch {
      return INITIAL_CATEDRA_CONTACTS
    }
  })

  // Hevy Fast Logs
  const [hevyLogs, setHevyLogs] = useState<string[]>(() => {
    try {
      const s = localStorage.getItem(HEVY_FASTLOG_KEY)
      return s ? JSON.parse(s) : [
        'Viernes 27 Nov: Gimnasio B Pierna Potencia & Prevención LCA/Isquios.',
        'Trap Bar Deadlift (3x4 reps explosivas) + Box jumps pliométricos.'
      ]
    } catch {
      return []
    }
  })

  // Notion Token
  const [notionToken, setNotionToken] = useState<string>(() => {
    return localStorage.getItem(NOTION_TOKEN_KEY) || 'NOTION_TOKEN_PLACEHOLDER'
  })

  // Sincronizar en vivo con live_daily_brief.json generado por Cerebro
  useEffect(() => {
    const fetchLiveDailyBrief = async () => {
      try {
        const res = await fetch('/live_daily_brief.json?t=' + Date.now())
        if (res.ok) {
          const liveData = await res.json()
          setLiveSyncStatus('Sync ☀️')
          
          setSchedule(prev => {
            const dateKey = liveData.date || todayStr
            const existing = prev[dateKey] || {}
            
            const parsedTasks: DailyTask[] = (liveData.tasks || []).map((t: string, idx: number) => ({
              id: `live-task-${idx}`,
              title: t,
              category: t.toLowerCase().includes('práctica') || t.toLowerCase().includes('metrología') ? 'universidad' :
                        t.toLowerCase().includes('erasmus') ? 'personal' : 'tfg',
              completed: false,
              priority: 'high',
              time: '09:00'
            }))

            const updatedDay: DaySchedule = {
              date: dateKey,
              dayName: 'Viernes',
              calendarEvents: ['Horario Clases: S.INFO'],
              sportTitle: 'GIMNASIO B — Pierna Potencia & Prevención LCA/Isquios',
              sportDetails: 'Trap bar + Saltos pliométricos + Nórdicos excéntricos + Plancha Copenhague (Aductores)',
              sportBadge: '11:30h Gym',
              carbLevel: 'Neutro',
              nutriStrategy: 'Día Controlado / Isocalórico',
              tasks: existing.tasks && existing.tasks.length > 0 ? existing.tasks : parsedTasks,
              notes: existing.notes || 'Clase S.INFO + Llevar cuadernillo impreso PYF.'
            }

            return {
              ...prev,
              [dateKey]: updatedDay
            }
          })
        }
      } catch (err) {
        console.log('No live daily brief json found, using local storage state')
      }
    }

    fetchLiveDailyBrief()
  }, [])

  // Guardar en LocalStorage
  useEffect(() => {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule))
  }, [schedule])

  useEffect(() => {
    localStorage.setItem(SPORT_KEY, JSON.stringify(weeklySport))
  }, [weeklySport])

  useEffect(() => {
    localStorage.setItem(TFG_KEY, JSON.stringify(tfgNotes))
  }, [tfgNotes])

  useEffect(() => {
    localStorage.setItem(SPEAKERS_KEY, JSON.stringify(speakers))
  }, [speakers])

  useEffect(() => {
    localStorage.setItem(CATEDRA_KEY, JSON.stringify(catedraCards))
  }, [catedraCards])

  useEffect(() => {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts))
  }, [contacts])

  useEffect(() => {
    localStorage.setItem(HEVY_FASTLOG_KEY, JSON.stringify(hevyLogs))
  }, [hevyLogs])

  useEffect(() => {
    localStorage.setItem(NOTION_TOKEN_KEY, notionToken)
  }, [notionToken])

  // Modificadores de estado
  const toggleTask = (date: string, taskId: string) => {
    setSchedule(prev => {
      const day = prev[date]
      if (!day) return prev
      const updatedTasks = day.tasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
      return { ...prev, [date]: { ...day, tasks: updatedTasks } }
    })
  }

  const addTask = (date: string, task: Omit<DailyTask, 'id'>) => {
    setSchedule(prev => {
      const day = prev[date] || {
        date,
        dayName: 'Día',
        calendarEvents: [],
        sportTitle: 'Por planificar',
        sportDetails: '',
        sportBadge: 'Libre',
        carbLevel: 'Neutro',
        nutriStrategy: '',
        tasks: [],
        notes: ''
      }
      const newTask: DailyTask = { ...task, id: 'task-' + Date.now() }
      return { ...prev, [date]: { ...day, tasks: [newTask, ...day.tasks] } }
    })
  }

  const updateDayNotes = (date: string, notes: string) => {
    setSchedule(prev => {
      const day = prev[date]
      if (!day) return prev
      return { ...prev, [date]: { ...day, notes } }
    })
  }

  const onUpdateSportDay = (day: SportDayPlan['day'], updated: Partial<SportDayPlan>) => {
    setWeeklySport(prev => prev.map(p => (p.day === day ? { ...p, ...updated } : p)))
  }

  const onMoveSportActivity = (fromDay: SportDayPlan['day'], toDay: SportDayPlan['day'], activity: string) => {
    setWeeklySport(prev => prev.map(p => {
      if (p.day === fromDay) {
        return { ...p, activities: p.activities.filter(a => a !== activity) }
      }
      if (p.day === toDay) {
        return { ...p, activities: [...p.activities, activity] }
      }
      return p
    }))
  }

  const addHevyLog = (log: string) => {
    setHevyLogs(prev => [log, ...prev])
  }

  const updateTfgNote = (id: string, updated: Partial<TfgNote>) => {
    setTfgNotes(prev => prev.map(n => (n.id === id ? { ...n, ...updated } : n)))
  }

  const addTfgNote = (note: Omit<TfgNote, 'id' | 'date'>) => {
    const newNote: TfgNote = {
      ...note,
      id: 'tfg-' + Date.now(),
      date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
    }
    setTfgNotes(prev => [newNote, ...prev])
  }

  const deleteTfgNote = (id: string) => {
    setTfgNotes(prev => prev.filter(n => n.id !== id))
  }

  const updateCatedraCard = (id: string, updated: Partial<CatedraCard>) => {
    setCatedraCards(prev => prev.map(c => (c.id === id ? { ...c, ...updated } : c)))
  }

  const addCatedraCard = (card: Omit<CatedraCard, 'id' | 'sessionNumber'>) => {
    const newCard: CatedraCard = {
      ...card,
      id: 'cat-' + Date.now(),
      sessionNumber: catedraCards.length + 1
    }
    setCatedraCards(prev => [newCard, ...prev])
  }

  const addContact = (contact: Omit<CatedraContact, 'id'>) => {
    const newC: CatedraContact = { ...contact, id: 'cont-' + Date.now() }
    setContacts(prev => [newC, ...prev])
  }

  const updateContact = (id: string, updated: Partial<CatedraContact>) => {
    setContacts(prev => prev.map(c => (c.id === id ? { ...c, ...updated } : c)))
  }

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id))
  }

  const addSpeaker = (speaker: Omit<PodcastSpeaker, 'id'>) => {
    const newSpeaker: PodcastSpeaker = {
      ...speaker,
      id: 'spk-' + Date.now()
    }
    setSpeakers(prev => [newSpeaker, ...prev])
  }

  const updateSpeakerQuestions = (id: string, customQuestions: string[]) => {
    setSpeakers(prev => prev.map(s => (s.id === id ? { ...s, customQuestions } : s)))
  }

  return {
    selectedDate,
    setSelectedDate,
    activeTab,
    setActiveTab,
    schedule,
    toggleTask,
    addTask,
    updateDayNotes,
    weeklySport,
    onUpdateSportDay,
    onMoveSportActivity,
    hevyLogs,
    addHevyLog,
    tfgNotes,
    updateTfgNote,
    addTfgNote,
    deleteTfgNote,
    speakers,
    addSpeaker,
    updateSpeakerQuestions,
    catedraCards,
    updateCatedraCard,
    addCatedraCard,
    contacts,
    addContact,
    updateContact,
    deleteContact,
    notionToken,
    setNotionToken,
    liveSyncStatus
  }
}
