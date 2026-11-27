import React, { useState } from 'react'
import { useAppStore } from './store/useAppStore'
import { DailyBriefModule } from './components/modules/DailyBriefModule'
import { DeporteModule } from './components/modules/DeporteModule'
import { UpvStudioModule } from './components/modules/UpvStudioModule'
import { TfgModule } from './components/modules/TfgModule'
import { LideratModule } from './components/modules/LideratModule'
import { CatedraModule } from './components/modules/CatedraModule'
import {
  Key,
  Copy,
  Check,
  Zap
} from 'lucide-react'

export function App() {
  const {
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
    liveSyncStatus
  } = useAppStore()

  const [showTokenModal, setShowTokenModal] = useState(false)
  const [copied, setCopied] = useState(false)

  const navTabs = [
    { id: 'daily-brief', label: 'Daily', emoji: '☀️' },
    { id: 'deporte', label: 'Deporte', emoji: '🏋️' },
    { id: 'upv-studio', label: 'UPV', emoji: '🎓' },
    { id: 'tfg', label: 'TFG', emoji: '💼' },
    { id: 'liderat', label: 'LideraT', emoji: '🚀' },
    { id: 'catedra', label: 'Cátedra', emoji: '🏛️' }
  ]

  const handleCopyToken = () => {
    navigator.clipboard.writeText(notionToken)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#0A0F1D] text-slate-100 flex flex-col font-sans max-w-md mx-auto relative safe-top border-x border-[#182238]/60 shadow-2xl selection:bg-[#FAFF00] selection:text-[#0A0F1D]">
      {/* Top Mobile Bar */}
      <header className="sticky top-0 z-40 bg-[#0A0F1D]/90 backdrop-blur-md px-4 py-3 border-b border-[#182238] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#FAFF00] flex items-center justify-center text-[#0A0F1D] font-bold font-mono-typewriter text-xs shadow-md shadow-[#FAFF00]/20">
            🍋
          </div>
          <div>
            <h1 className="text-xs font-mono-typewriter font-bold tracking-tight text-white flex items-center gap-1.5">
              Limón Brain OS <span className="text-[10px] text-[#FAFF00] px-1 py-0.2 bg-[#FAFF00]/10 rounded font-normal">v1.2</span>
            </h1>
            <p className="text-[9px] font-mono-typewriter text-slate-500">Viernes 27 Nov 2026 • 00_Cerebro</p>
          </div>
        </div>

        <button
          onClick={() => setShowTokenModal(!showTokenModal)}
          className="p-1.5 px-2.5 rounded-xl bg-[#111A2E] text-slate-300 border border-[#202D49] hover:text-[#FAFF00] hover:border-[#FAFF00]/40 transition-all flex items-center gap-1 text-[11px] font-mono-typewriter active:scale-95 shadow-sm"
          title="Tokens Notion & Antigravity"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{liveSyncStatus}</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 pb-28 overflow-y-auto">
        {showTokenModal ? (
          <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono-typewriter font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Key size={14} className="text-[#FAFF00]" />
                Conexión Notion & Antigravity
              </h2>
              <button
                onClick={() => setShowTokenModal(false)}
                className="text-xs font-mono-typewriter text-slate-400 hover:text-white"
              >
                Cerrar
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Token Oficial de Notion (<code>Limón Xcode Manager</code>) sincronizado en tu workspace:
            </p>

            <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-2">
              <span className="text-[10px] font-mono-typewriter text-slate-400 block uppercase">Notion API Secret:</span>
              <div className="font-mono-typewriter text-xs text-[#FAFF00] break-all bg-[#111A2E] p-2 rounded-lg border border-[#202D49]">
                {notionToken}
              </div>
              <button
                onClick={handleCopyToken}
                className="w-full bg-[#FAFF00] hover:bg-[#F0F542] text-[#0A0F1D] py-1.5 rounded-lg text-xs font-mono-typewriter font-bold flex items-center justify-center gap-1.5 transition-all active:scale-98"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? '¡Copiado al Portapapeles!' : 'Copiar Token de Notion'}
              </button>
            </div>

            <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1.5 text-xs text-slate-300">
              <span className="text-[10px] font-mono-typewriter text-emerald-400 font-bold uppercase block flex items-center gap-1">
                <Zap size={13} /> Sincronización Automática con Cerebro:
              </span>
              <p>
                Cada mañana a las 08:00 AM tu script matinal (<code>.scripts/daily_brief.py</code>) consulta Apple Calendar y Notion, calcula las series de Hevy y vuelca los datos en <code>public/live_daily_brief.json</code>, actualizando la PWA en tu iPhone al instante sin que tengas que tocar nada.
              </p>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'daily-brief' && (
              <DailyBriefModule
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                schedule={schedule}
                onToggleTask={toggleTask}
                onAddTask={addTask}
                onUpdateNotes={updateDayNotes}
                liveSyncStatus={liveSyncStatus}
              />
            )}
            {activeTab === 'deporte' && (
              <DeporteModule
                weeklySport={weeklySport}
                onUpdateSportDay={onUpdateSportDay}
                onMoveSportActivity={onMoveSportActivity}
                hevyLogs={hevyLogs}
                onAddHevyLog={addHevyLog}
              />
            )}
            {activeTab === 'upv-studio' && <UpvStudioModule />}
            {activeTab === 'tfg' && (
              <TfgModule
                notes={tfgNotes}
                onAddNote={addTfgNote}
                onUpdateNote={updateTfgNote}
                onDeleteNote={deleteTfgNote}
              />
            )}
            {activeTab === 'liderat' && (
              <LideratModule
                speakers={speakers}
                onAddSpeaker={addSpeaker}
                onUpdateSpeakerQuestions={updateSpeakerQuestions}
              />
            )}
            {activeTab === 'catedra' && (
              <CatedraModule
                cards={catedraCards}
                onUpdateCard={updateCatedraCard}
                onAddCard={addCatedraCard}
                contacts={contacts}
                onAddContact={addContact}
                onUpdateContact={updateContact}
                onDeleteContact={deleteContact}
              />
            )}
          </>
        )}
      </main>

      {/* Floating iPhone Bottom Dock */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto px-3 safe-bottom pointer-events-none">
        <div className="pointer-events-auto bg-[#111A2E]/95 backdrop-blur-lg border border-[#202D49] rounded-2xl p-1.5 mb-2 shadow-2xl grid grid-cols-6 gap-1">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id && !showTokenModal
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setShowTokenModal(false)
                }}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-[#0A0F1D] bg-[#FAFF00] font-bold shadow-md shadow-[#FAFF00]/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#182238]/60'
                }`}
              >
                <span className="text-base leading-none mb-1">{tab.emoji}</span>
                <span className="text-[10px] font-mono-typewriter tracking-tighter leading-none">
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
