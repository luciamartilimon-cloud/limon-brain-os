import React, { useState } from 'react'
import { DaySchedule, DailyTask } from '../../types'
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, Flame, BookOpen, Clock, Plus, Send, Sparkles, RefreshCw } from 'lucide-react'
import confetti from 'canvas-confetti'

interface Props {
  selectedDate: string
  onSelectDate: (date: string) => void
  schedule: Record<string, DaySchedule>
  onToggleTask: (date: string, taskId: string) => void
  onAddTask: (date: string, task: Omit<DailyTask, 'id'>) => void
  onUpdateNotes: (date: string, notes: string) => void
  liveSyncStatus: string
}

export const DailyBriefModule: React.FC<Props> = ({
  selectedDate,
  onSelectDate,
  schedule,
  onToggleTask,
  onAddTask,
  onUpdateNotes,
  liveSyncStatus
}) => {
  const [newTitle, setNewTitle] = useState('')
  const [newCategory, setNewCategory] = useState<DailyTask['category']>('universidad')
  const [showAddForm, setShowAddForm] = useState(false)
  const [savedNotesToast, setSavedNotesToast] = useState(false)

  // Real today is 2026-11-27 (Viernes)
  const isYesterday = selectedDate === '2026-11-26'
  const isToday = selectedDate === '2026-11-27'
  const isTomorrow = selectedDate === '2026-11-28'

  const current = schedule[selectedDate] || {
    date: selectedDate,
    dayName: isToday ? 'Viernes' : isYesterday ? 'Jueves' : 'Sábado',
    sportTitle: isToday ? 'GIMNASIO B — Pierna Potencia & Prevención LCA/Isquios' :
                isYesterday ? 'Gimnasio B (11:30) & Cátedra Miarco' : 'Gimnasio C — Fullbody Reactivo & Core',
    sportDetails: isToday ? 'Trap bar + Saltos pliométricos + Nórdicos excéntricos + Plancha Copenhague (Aductores)' :
                  isYesterday ? 'Visita industrial a Miarco completada con éxito' : 'Sesión de fuerza global y transferencia deportiva',
    sportBadge: isToday ? '11:30h Gym' : isYesterday ? 'Completado' : 'Mañana 11:00h',
    carbLevel: 'Neutro',
    examName: 'Imágenes (18 Dic) - 21d | Instrumentación (22 Dic) - 25d',
    examDaysLeft: 21,
    tasks: isToday ? [
      { id: 'lt-1', title: 'Enviar pr siti wessal', category: 'personal', completed: false, priority: 'high', time: '10:00' },
      { id: 'lt-2', title: 'PYF_Práctica Metrología (Fabricación): Llevar cuadernillo impreso', category: 'universidad', completed: false, priority: 'high', time: '12:00' },
      { id: 'lt-3', title: 'Erasmus Florencia: Gestionar sustitución / alquiler habitación Valencia', category: 'personal', completed: false, priority: 'high', time: '17:00' }
    ] : [],
    notes: ''
  }

  const [localNotes, setLocalNotes] = useState(current.notes || '')

  const handleTaskClick = (id: string, completed: boolean) => {
    onToggleTask(selectedDate, id)
    if (!completed) {
      confetti({
        particleCount: 22,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#FAFF00', '#10B981']
      })
    }
  }

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    onAddTask(selectedDate, {
      title: newTitle.trim(),
      category: newCategory,
      priority: 'high',
      completed: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })
    setNewTitle('')
    setShowAddForm(false)
  }

  const handleSaveNotes = () => {
    onUpdateNotes(selectedDate, localNotes)
    setSavedNotesToast(true)
    setTimeout(() => setSavedNotesToast(false), 2000)
  }

  return (
    <div className="space-y-3.5">
      {/* Selector de Fecha de 3 Vistas con Fecha Real (27 Nov HOY) */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-2.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-1 bg-[#0A0F1D] p-1 rounded-xl border border-[#182238]">
          <button
            onClick={() => {
              onSelectDate('2026-11-26')
              setLocalNotes(schedule['2026-11-26']?.notes || '')
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-typewriter transition-all flex items-center gap-1 ${
              isYesterday
                ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ChevronLeft size={13} />
            Ayer (Jue)
          </button>
          <button
            onClick={() => {
              onSelectDate('2026-11-27')
              setLocalNotes(schedule['2026-11-27']?.notes || '')
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-typewriter transition-all ${
              isToday
                ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            HOY (Vie)
          </button>
          <button
            onClick={() => {
              onSelectDate('2026-11-28')
              setLocalNotes(schedule['2026-11-28']?.notes || '')
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-typewriter transition-all flex items-center gap-1 ${
              isTomorrow
                ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Mañana (Sáb)
            <ChevronRight size={13} />
          </button>
        </div>

        <div className="text-right pr-1 flex items-center gap-2">
          <div className="text-right">
            <span className="text-[10px] font-mono-typewriter text-emerald-400 uppercase tracking-wider block flex items-center gap-1 justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {isToday ? 'En Vivo' : current.dayName}
            </span>
            <span className="text-xs font-mono-typewriter text-white font-bold">
              {selectedDate === '2026-11-26' && '26 Nov'}
              {selectedDate === '2026-11-27' && '27 Nov 2026'}
              {selectedDate === '2026-11-28' && '28 Nov'}
            </span>
          </div>
        </div>
      </div>

      {/* Tarjeta Deporte (Conectada con PLAN_SEMANAL_ACTUAL.md) */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono-typewriter text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Flame size={14} />
            Deporte & Rendimiento
          </span>
          <span className="text-[10px] font-mono-typewriter px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
            {current.carbLevel}
          </span>
        </div>

        <div>
          <h3 className="text-sm font-mono-typewriter font-bold text-white leading-snug">
            {current.sportTitle}
          </h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {current.sportDetails}
          </p>
        </div>

        <div className="pt-1 flex items-center justify-between text-[11px] font-mono-typewriter text-slate-400 border-t border-[#182238]">
          <span>Planificado:</span>
          <span className="text-[#FAFF00] font-semibold">{current.sportBadge}</span>
        </div>
      </div>

      {/* Tarjeta Radar Exámenes UPV */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono-typewriter text-sky-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen size={14} />
            Radar Exámenes de Diciembre
          </span>
          <span className="text-[10px] font-mono-typewriter px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 font-semibold">
            ETSII UPV
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono-typewriter pt-0.5">
          <div className="bg-[#0A0F1D] p-2.5 rounded-xl border border-[#182238]">
            <span className="text-[10px] text-slate-400 block">Imágenes (18 Dic)</span>
            <span className="text-sky-300 font-bold text-sm">21 días</span>
          </div>
          <div className="bg-[#0A0F1D] p-2.5 rounded-xl border border-[#182238]">
            <span className="text-[10px] text-slate-400 block">Instrumentación (22 Dic)</span>
            <span className="text-[#FAFF00] font-bold text-sm">25 días</span>
          </div>
        </div>
      </div>

      {/* Tareas Notion Reales de Hoy */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-mono-typewriter font-bold text-white uppercase tracking-wider">
              Tareas Notion ({current.tasks.filter(t => t.completed).length}/{current.tasks.length})
            </h3>
            <span className="text-[9px] font-mono-typewriter bg-[#FAFF00]/15 text-[#FAFF00] px-1.5 py-0.5 rounded">
              {liveSyncStatus}
            </span>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="text-xs font-mono-typewriter text-[#FAFF00] hover:text-[#F0F542] flex items-center gap-1"
          >
            <Plus size={14} />
            Añadir
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleCreateTask} className="bg-[#0A0F1D] border border-[#202D49] rounded-xl p-3 space-y-2">
            <input
              type="text"
              placeholder="Nueva tarea del día..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-[#111A2E] border border-[#202D49] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#FAFF00]"
            />
            <div className="flex items-center justify-between gap-2">
              <select
                value={newCategory}
                onChange={(e: any) => setNewCategory(e.target.value)}
                className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-slate-300 outline-none"
              >
                <option value="universidad">🎓 Universidad</option>
                <option value="deporte">🏋️ Deporte</option>
                <option value="tfg">💼 TFG</option>
                <option value="liderat">🚀 LideraT</option>
                <option value="personal">🌱 Personal</option>
              </select>
              <button
                type="submit"
                className="bg-[#FAFF00] text-[#0A0F1D] text-xs font-mono-typewriter font-bold px-3.5 py-1.5 rounded-lg"
              >
                Guardar
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2">
          {current.tasks.length === 0 ? (
            <p className="text-xs text-slate-400 italic bg-[#0A0F1D] p-3 rounded-xl border border-[#182238]">
              Sin tareas programadas para esta fecha.
            </p>
          ) : (
            current.tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => handleTaskClick(task.id, task.completed)}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none active:scale-[0.99] ${
                  task.completed
                    ? 'bg-[#0A0F1D]/70 border-[#182238] opacity-60'
                    : 'bg-[#182238]/60 hover:bg-[#182238] border-[#202D49]'
                }`}
              >
                <button className="mt-0.5 text-[#FAFF00] shrink-0">
                  {task.completed ? (
                    <CheckCircle2 size={18} className="text-[#FAFF00]" />
                  ) : (
                    <Circle size={18} className="text-slate-500 hover:text-[#FAFF00]" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs leading-relaxed ${task.completed ? 'line-through text-slate-400' : 'text-slate-100 font-medium'}`}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[10px] font-mono-typewriter uppercase text-slate-400">
                      #{task.category}
                    </span>
                    {task.time && (
                      <span className="text-[10px] font-mono-typewriter text-slate-500 flex items-center gap-0.5">
                        <Clock size={10} />
                        {task.time}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Notas / Prioridades Editables & Persistentes */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono-typewriter text-[#FAFF00] font-bold uppercase tracking-wider">
            Notas & Prioridades ({current.dayName})
          </span>
          {savedNotesToast && (
            <span className="text-[10px] font-mono-typewriter text-emerald-400">✓ Guardado</span>
          )}
        </div>
        <textarea
          value={localNotes}
          onChange={(e) => setLocalNotes(e.target.value)}
          placeholder={`Anota prioridades o reflexiones para ${current.dayName.toLowerCase()}...`}
          className="w-full h-20 bg-[#0A0F1D] border border-[#202D49] focus:border-[#FAFF00] rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 outline-none font-sans resize-none"
        />
        <div className="flex justify-end">
          <button
            onClick={handleSaveNotes}
            className="bg-[#FAFF00] hover:bg-[#F0F542] text-[#0A0F1D] px-3.5 py-1.5 rounded-xl text-xs font-mono-typewriter font-bold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
          >
            <Send size={12} />
            Guardar Nota
          </button>
        </div>
      </div>
    </div>
  )
}
