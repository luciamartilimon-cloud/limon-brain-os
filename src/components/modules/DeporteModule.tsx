import React, { useState } from 'react'
import { MUSCLE_GLOBAL_DATA, MUSCLE_MONTHLY_DATA, MUSCLE_WEEKLY_DATA } from '../../data/mockData'
import { MuscleSeriesData, SportDayPlan } from '../../types'
import { Activity, Plus, CheckCircle, Calendar, ArrowRightLeft, Edit3, X } from 'lucide-react'

interface Props {
  weeklySport: SportDayPlan[]
  onUpdateSportDay: (day: SportDayPlan['day'], updated: Partial<SportDayPlan>) => void
  onMoveSportActivity: (fromDay: SportDayPlan['day'], toDay: SportDayPlan['day'], activity: string) => void
  hevyLogs: string[]
  onAddHevyLog: (log: string) => void
}

const ALL_DAYS: SportDayPlan['day'][] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
const ACTIVITY_OPTIONS = ['Gimnasio', 'Fútbol (Entrenamiento)', 'Salir a correr', 'Partido', 'Descanso']

export const DeporteModule: React.FC<Props> = ({
  weeklySport,
  onUpdateSportDay,
  onMoveSportActivity,
  hevyLogs,
  onAddHevyLog
}) => {
  const [chartView, setChartView] = useState<'global' | 'monthly' | 'weekly'>('global')
  const [fastLogText, setFastLogText] = useState('')
  const [logSuccess, setLogSuccess] = useState(false)

  // Expanded day for editing quick note / moving activities
  const [expandedDay, setExpandedDay] = useState<SportDayPlan['day'] | null>(null)
  const [movingItem, setMovingItem] = useState<{ from: SportDayPlan['day']; activity: string } | null>(null)
  const [newActivityToAdd, setNewActivityToAdd] = useState<string>('Gimnasio')

  const activeMuscleData: MuscleSeriesData =
    chartView === 'global' ? MUSCLE_GLOBAL_DATA :
    chartView === 'monthly' ? MUSCLE_MONTHLY_DATA : MUSCLE_WEEKLY_DATA

  const muscleList: Array<{ key: keyof MuscleSeriesData; label: string; priority: 'Alta' | 'Media' }> = [
    { key: 'hombro', label: 'Hombro', priority: 'Alta' },
    { key: 'espalda', label: 'Espalda', priority: 'Alta' },
    { key: 'gluteo', label: 'Glúteo', priority: 'Alta' },
    { key: 'cuadriceps', label: 'Cuádriceps', priority: 'Alta' },
    { key: 'femoral', label: 'Femoral', priority: 'Alta' },
    { key: 'core', label: 'Core', priority: 'Alta' },
    { key: 'biceps', label: 'Bíceps', priority: 'Media' },
    { key: 'triceps', label: 'Tríceps', priority: 'Media' },
    { key: 'pecho', label: 'Pecho', priority: 'Media' }
  ]

  const maxVal = Math.max(...muscleList.map(m => activeMuscleData[m.key])) || 1

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fastLogText.trim()) return
    onAddHevyLog(fastLogText.trim())
    setFastLogText('')
    setLogSuccess(true)
    setTimeout(() => setLogSuccess(false), 2000)
  }

  const handleAddActivityToDay = (dayPlan: SportDayPlan) => {
    const filtered = dayPlan.activities.filter(a => a !== 'Descanso')
    if (!filtered.includes(newActivityToAdd)) {
      onUpdateSportDay(dayPlan.day, { activities: [...filtered, newActivityToAdd] })
    }
  }

  const handleRemoveActivity = (dayPlan: SportDayPlan, act: string) => {
    const remaining = dayPlan.activities.filter(a => a !== act)
    onUpdateSportDay(dayPlan.day, { activities: remaining.length ? remaining : ['Descanso'] })
  }

  return (
    <div className="space-y-4">
      {/* 1. Planificador Condensado Lunes a Domingo (Movible y Editable) */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#FAFF00]/15 border border-[#FAFF00]/30 flex items-center justify-center text-[#FAFF00]">
              <Calendar size={16} />
            </div>
            <div>
              <h2 className="text-sm font-mono-typewriter font-bold text-white">Semana Deportiva (Lun–Dom)</h2>
              <p className="text-[10px] font-mono-typewriter text-slate-400">Pulsa un día para notas o mover sesiones</p>
            </div>
          </div>
        </div>

        {/* Modal/Banner si está moviendo una actividad */}
        {movingItem && (
          <div className="bg-[#0A0F1D] border border-[#FAFF00] rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-typewriter text-[#FAFF00] font-bold">
                Moviendo "{movingItem.activity}" desde {movingItem.from} a:
              </span>
              <button onClick={() => setMovingItem(null)} className="text-slate-400 hover:text-white">
                <X size={14} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALL_DAYS.filter(d => d !== movingItem.from).map(targetDay => (
                <button
                  key={targetDay}
                  onClick={() => {
                    onMoveSportActivity(movingItem.from, targetDay, movingItem.activity)
                    setMovingItem(null)
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#111A2E] border border-[#202D49] hover:border-[#FAFF00] text-[11px] font-mono-typewriter text-white transition-all"
                >
                  {targetDay}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Lista condensada de Lunes a Domingo */}
        <div className="space-y-1.5">
          {weeklySport.map(dayPlan => {
            const isExpanded = expandedDay === dayPlan.day
            const isWednesday = dayPlan.day === 'Miércoles'

            return (
              <div
                key={dayPlan.day}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isWednesday
                    ? 'bg-[#16233E] border-[#FAFF00]/60'
                    : 'bg-[#0A0F1D] border-[#182238] hover:border-[#202D49]'
                }`}
              >
                <div
                  onClick={() => setExpandedDay(isExpanded ? null : dayPlan.day)}
                  className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`text-xs font-mono-typewriter font-bold w-20 shrink-0 ${isWednesday ? 'text-[#FAFF00]' : 'text-slate-300'}`}>
                      {dayPlan.day}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {dayPlan.activities.map(act => (
                        <span
                          key={act}
                          className={`text-[10px] font-mono-typewriter px-2 py-0.5 rounded-md font-bold ${
                            act === 'Descanso'
                              ? 'bg-slate-800 text-slate-400'
                              : act.includes('Fútbol') || act.includes('Partido')
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : act.includes('Gimnasio')
                              ? 'bg-[#FAFF00]/15 text-[#FAFF00] border border-[#FAFF00]/30'
                              : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                          }`}
                        >
                          {act}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Edit3 size={13} className="text-slate-500 shrink-0" />
                </div>

                {isExpanded && (
                  <div className="px-3 pb-3 pt-1 border-t border-[#182238] space-y-2.5 bg-[#070B14]">
                    {/* Acciones por actividad (Mover o Quitar) */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {dayPlan.activities.map(act => (
                        <div key={act} className="flex items-center gap-1 bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1">
                          <span className="text-[10px] font-mono-typewriter text-white">{act}</span>
                          {act !== 'Descanso' && (
                            <>
                              <button
                                onClick={() => setMovingItem({ from: dayPlan.day, activity: act })}
                                className="text-[#FAFF00] hover:text-white ml-1"
                                title="Mover a otro día"
                              >
                                <ArrowRightLeft size={11} />
                              </button>
                              <button
                                onClick={() => handleRemoveActivity(dayPlan, act)}
                                className="text-slate-400 hover:text-red-400 ml-0.5"
                                title="Quitar"
                              >
                                <X size={11} />
                              </button>
                            </>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Añadir otra actividad a este día */}
                    <div className="flex items-center gap-1.5">
                      <select
                        value={newActivityToAdd}
                        onChange={(e) => setNewActivityToAdd(e.target.value)}
                        className="flex-1 bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1 text-[11px] font-mono-typewriter text-white outline-none"
                      >
                        {ACTIVITY_OPTIONS.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => handleAddActivityToDay(dayPlan)}
                        className="bg-[#FAFF00] text-[#0A0F1D] px-2.5 py-1 rounded-lg text-[10px] font-mono-typewriter font-bold flex items-center gap-1"
                      >
                        <Plus size={11} /> Añadir
                      </button>
                    </div>

                    {/* Nota / Filosofía de ejercicios del día */}
                    <div>
                      <span className="text-[9px] font-mono-typewriter text-slate-400 uppercase block mb-1">
                        Nota / Filosofía de ejercicios:
                      </span>
                      <textarea
                        value={dayPlan.note}
                        onChange={(e) => onUpdateSportDay(dayPlan.day, { note: e.target.value })}
                        placeholder="Ej: Importante hacer press inclinado, evitar fatiga de pierna..."
                        className="w-full h-16 bg-[#111A2E] border border-[#202D49] focus:border-[#FAFF00] rounded-lg p-2 text-xs text-slate-200 outline-none resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. Analítica Hevy */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Activity size={16} />
          </div>
          <div>
            <h2 className="text-sm font-mono-typewriter font-bold text-white">Series por Grupo Muscular (Hevy)</h2>
            <p className="text-[10px] font-mono-typewriter text-slate-400">Histórico +290 sesiones</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-[#0A0F1D] p-1 rounded-xl border border-[#182238]">
          {(['global', 'monthly', 'weekly'] as const).map(v => (
            <button
              key={v}
              onClick={() => setChartView(v)}
              className={`py-1.5 text-xs font-mono-typewriter rounded-lg transition-all ${
                chartView === v
                  ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {v === 'global' ? 'Global' : v === 'monthly' ? 'Mensual' : 'Semanal'}
            </button>
          ))}
        </div>

        <div className="space-y-2 pt-1">
          {muscleList.map(m => {
            const val = activeMuscleData[m.key]
            const pct = Math.round((val / maxVal) * 100)
            const isPriority = m.priority === 'Alta'

            return (
              <div key={m.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono-typewriter">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <span className={`w-2 h-2 rounded-full ${isPriority ? 'bg-[#FAFF00]' : 'bg-slate-500'}`} />
                    {m.label}
                  </span>
                  <span className="text-white font-bold">
                    {val} <span className="text-[10px] text-slate-400 font-normal">series</span>
                  </span>
                </div>
                <div className="w-full h-2 bg-[#0A0F1D] rounded-full overflow-hidden border border-[#182238]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isPriority ? 'bg-gradient-to-r from-[#FAFF00] to-emerald-400' : 'bg-slate-600'
                    }`}
                    style={{ width: `${Math.max(pct, 4)}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 3. Fast Logger Hevy */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono-typewriter font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Plus size={14} className="text-[#FAFF00]" />
            Registrar Entreno (Hevy)
          </span>
          {logSuccess && (
            <span className="text-[10px] font-mono-typewriter text-emerald-400 flex items-center gap-1 font-bold">
              <CheckCircle size={12} /> Guardado
            </span>
          )}
        </div>

        <form onSubmit={handleAddLog} className="space-y-2">
          <textarea
            value={fastLogText}
            onChange={(e) => setFastLogText(e.target.value)}
            placeholder="Pega tu resumen de Hevy o anota pesos/cambios..."
            className="w-full h-16 bg-[#0A0F1D] border border-[#202D49] focus:border-[#FAFF00] rounded-xl p-2.5 text-xs text-slate-200 placeholder-slate-600 outline-none resize-none"
          />
          <button
            type="submit"
            className="w-full bg-[#FAFF00] hover:bg-[#F0F542] text-[#0A0F1D] py-2 rounded-xl text-xs font-mono-typewriter font-bold transition-all"
          >
            Guardar en Registro
          </button>
        </form>

        {hevyLogs.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-[#182238]">
            {hevyLogs.map((log, i) => (
              <div key={i} className="bg-[#0A0F1D] p-2.5 rounded-xl border border-[#182238] text-xs text-slate-300">
                {log}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
