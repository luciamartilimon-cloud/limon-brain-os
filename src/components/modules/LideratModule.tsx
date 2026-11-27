import React, { useState } from 'react'
import { PodcastSpeaker } from '../../types'
import { Compass, Mic, Sparkles, Plus, MessageSquare, CheckCircle2, ChevronRight, Laptop, Calendar } from 'lucide-react'

interface Props {
  speakers: PodcastSpeaker[]
  onAddSpeaker: (speaker: Omit<PodcastSpeaker, 'id'>) => void
  onUpdateSpeakerQuestions: (id: string, questions: string[]) => void
}

export const LideratModule: React.FC<Props> = ({ speakers, onAddSpeaker, onUpdateSpeakerQuestions }) => {
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string>(speakers[0]?.id || '')
  const [newQuestionInput, setNewQuestionInput] = useState('')
  const [aiGenerating, setAiGenerating] = useState(false)
  const [showAddSpeakerForm, setShowAddSpeakerForm] = useState(false)

  // Speaker Form
  const [newName, setNewName] = useState('')
  const [newRole, setNewRole] = useState('')
  const [newCompany, setNewCompany] = useState('')
  const [newBio, setNewBio] = useState('')

  // App Tracker
  const [appTasks, setAppTasks] = useState([
    { id: '1', title: 'Diseño UX del Pasaporte y asistencias en Figma/SwiftUI', done: true },
    { id: '2', title: 'Modelo de datos de miembros y roles en Supabase / CloudKit', done: true },
    { id: '3', title: 'Desarrollo del módulo de dinámicas de grupo y feedback', done: false },
    { id: '4', title: 'Pruebas piloto con el grupo directivo de LideraT', done: false }
  ])

  const currentSpeaker = speakers.find(s => s.id === selectedSpeakerId) || speakers[0]

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newQuestionInput.trim() || !currentSpeaker) return
    const updated = [...currentSpeaker.customQuestions, newQuestionInput.trim()]
    onUpdateSpeakerQuestions(currentSpeaker.id, updated)
    setNewQuestionInput('')
  }

  const handleSimulateAiQuestions = () => {
    if (!currentSpeaker) return
    setAiGenerating(true)
    setTimeout(() => {
      const generated = [
        `¿Qué metodología recomendarías para evaluar el impacto cualitativo de las dinámicas en ${currentSpeaker.company}?`,
        `Desde tu rol como ${currentSpeaker.role}, ¿cuál ha sido el mayor reto al coordinar a estudiantes de perfiles diversos?`
      ]
      onUpdateSpeakerQuestions(currentSpeaker.id, [...currentSpeaker.customQuestions, ...generated])
      setAiGenerating(false)
    }, 1200)
  }

  const handleCreateSpeaker = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    onAddSpeaker({
      name: newName.trim(),
      role: newRole.trim() || 'Ponente / Directivo',
      company: newCompany.trim() || 'Organización',
      bio: newBio.trim(),
      suggestedQuestions: [
        '¿Cuál ha sido la decisión estratégica más difícil en tu trayectoria?',
        '¿Qué cualidad valoras más en un estudiante de ingeniería para liderar proyectos?'
      ],
      customQuestions: []
    })
    setNewName('')
    setNewRole('')
    setNewCompany('')
    setNewBio('')
    setShowAddSpeakerForm(false)
  }

  const toggleAppTask = (id: string) => {
    setAppTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <div className="space-y-4">
      {/* Eventos Próximos Reales */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono-typewriter text-[#FAFF00] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Calendar size={14} />
            Eventos LideraT
          </span>
          <span className="text-[10px] font-mono-typewriter text-slate-400">Próxima semana</span>
        </div>

        <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-typewriter font-bold text-white">Encuentro & Networking Torrecid</span>
            <span className="text-[10px] font-mono-typewriter text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded">
              Semana que viene
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Jornada de interacción con directivos de Torrecid y dinamización con el equipo de LideraT.
          </p>
        </div>
      </div>

      {/* Banco de Ponentes para el Podcast: Gabriela Vives & Personalizados */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Mic size={15} className="text-[#FAFF00]" />
            <h3 className="text-xs font-mono-typewriter font-bold text-white uppercase tracking-wider">
              Podcast LideraT en Rueda
            </h3>
          </div>
          <button
            onClick={() => setShowAddSpeakerForm(!showAddSpeakerForm)}
            className="text-xs font-mono-typewriter text-[#FAFF00] hover:text-[#F0F542] flex items-center gap-1"
          >
            <Plus size={13} />
            Nuevo Ponente
          </button>
        </div>

        {showAddSpeakerForm && (
          <form onSubmit={handleCreateSpeaker} className="bg-[#0A0F1D] p-3 rounded-xl border border-[#202D49] space-y-2">
            <input
              type="text"
              placeholder="Nombre (ej: Gabriela Vives)..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full bg-[#111A2E] border border-[#202D49] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-[#FAFF00]"
            />
            <input
              type="text"
              placeholder="Cargo (ej: Nueva Tutora de LideraT)..."
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full bg-[#111A2E] border border-[#202D49] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-[#FAFF00]"
            />
            <input
              type="text"
              placeholder="Empresa / Dpto (ej: Dpto Organización UPV)..."
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              className="w-full bg-[#111A2E] border border-[#202D49] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-[#FAFF00]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddSpeakerForm(false)}
                className="px-3 py-1 rounded-lg text-xs text-slate-400"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#FAFF00] text-[#0A0F1D] px-3.5 py-1 rounded-lg text-xs font-mono-typewriter font-bold"
              >
                Añadir Ponente
              </button>
            </div>
          </form>
        )}

        {/* Selector de Ponentes */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {speakers.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedSpeakerId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono-typewriter whitespace-nowrap transition-all border ${
                currentSpeaker?.id === s.id
                  ? 'bg-[#FAFF00] text-[#0A0F1D] border-[#FAFF00] font-bold shadow-sm'
                  : 'bg-[#0A0F1D] text-slate-300 border-[#182238] hover:border-slate-500'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* Ficha del Ponente & Preguntas */}
        {currentSpeaker && (
          <div className="bg-[#0A0F1D] p-3.5 rounded-xl border border-[#182238] space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-mono-typewriter font-bold text-white">{currentSpeaker.name}</h4>
                <p className="text-xs text-[#FAFF00]">{currentSpeaker.role} • {currentSpeaker.company}</p>
                <p className="text-[11px] text-slate-400 mt-1">{currentSpeaker.bio}</p>
              </div>
            </div>

            {/* Botón de Ayuda IA */}
            <div className="pt-1">
              <button
                onClick={handleSimulateAiQuestions}
                disabled={aiGenerating}
                className="w-full bg-[#182238] hover:bg-[#202D49] border border-[#FAFF00]/40 text-[#FAFF00] py-2 px-3 rounded-xl text-xs font-mono-typewriter font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-[0.99]"
              >
                <Sparkles size={13} className={aiGenerating ? 'animate-spin' : ''} />
                {aiGenerating ? 'Analizando perfil y generando preguntas...' : '✨ Sugerir Preguntas con IA'}
              </button>
            </div>

            {/* Preguntas de Entrevista */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-mono-typewriter text-slate-400 uppercase tracking-wider block">
                Preguntas en Preparación ({currentSpeaker.suggestedQuestions.length + currentSpeaker.customQuestions.length}):
              </span>
              {currentSpeaker.suggestedQuestions.map((q, i) => (
                <div key={i} className="text-xs text-slate-300 bg-[#111A2E] p-2.5 rounded-lg border border-[#202D49] flex items-start gap-2">
                  <span className="text-[#FAFF00] font-mono-typewriter font-bold mt-0.5">P{i + 1}</span>
                  <p className="leading-relaxed">{q}</p>
                </div>
              ))}
              {currentSpeaker.customQuestions.map((q, i) => (
                <div key={i} className="text-xs text-emerald-200 bg-[#111A2E] p-2.5 rounded-lg border border-emerald-500/30 flex items-start gap-2">
                  <span className="text-emerald-400 font-mono-typewriter font-bold mt-0.5">★</span>
                  <p className="leading-relaxed">{q}</p>
                </div>
              ))}
            </div>

            {/* Añadir pregunta manual */}
            <form onSubmit={handleAddQuestion} className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Añade una pregunta personalizada..."
                value={newQuestionInput}
                onChange={(e) => setNewQuestionInput(e.target.value)}
                className="flex-1 bg-[#111A2E] border border-[#202D49] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-[#FAFF00]"
              />
              <button
                type="submit"
                className="bg-[#FAFF00] text-[#0A0F1D] px-3 rounded-lg text-xs font-mono-typewriter font-bold"
              >
                Añadir
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Tracker: Desarrollo de la App de LideraT */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Laptop size={15} className="text-sky-400" />
            <h3 className="text-xs font-mono-typewriter font-bold text-white uppercase tracking-wider">
              Desarrollo App LideraT (Swift/React)
            </h3>
          </div>
          <span className="text-[10px] font-mono-typewriter text-sky-400">Roadmap</span>
        </div>

        <div className="space-y-2">
          {appTasks.map(task => (
            <div
              key={task.id}
              onClick={() => toggleAppTask(task.id)}
              className="flex items-center justify-between bg-[#0A0F1D] p-2.5 rounded-xl border border-[#182238] cursor-pointer"
            >
              <span className={`text-xs ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                {task.title}
              </span>
              <span className={`text-[10px] font-mono-typewriter px-2 py-0.5 rounded font-bold ${
                task.done ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
              }`}>
                {task.done ? 'Hecho' : 'Pendiente'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
