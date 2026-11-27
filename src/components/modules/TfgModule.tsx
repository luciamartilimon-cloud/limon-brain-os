import React, { useState } from 'react'
import { TfgNote } from '../../types'
import { FileCode2, Plus, Edit3, Trash2, CheckCircle2, ChevronRight, X } from 'lucide-react'

interface Props {
  notes: TfgNote[]
  onAddNote: (note: Omit<TfgNote, 'id' | 'date'>) => void
  onUpdateNote: (id: string, updated: Partial<TfgNote>) => void
  onDeleteNote: (id: string) => void
}

export const TfgModule: React.FC<Props> = ({ notes, onAddNote, onUpdateNote, onDeleteNote }) => {
  const [selectedNote, setSelectedNote] = useState<TfgNote | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [editSummary, setEditSummary] = useState('')

  // Form para crear nueva nota
  const [showCreate, setShowCreate] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newSummary, setNewSummary] = useState('')
  const [newContent, setNewContent] = useState('')

  const handleOpenNote = (n: TfgNote) => {
    setSelectedNote(n)
    setEditTitle(n.title)
    setEditContent(n.content)
    setEditSummary(n.summary)
    setIsEditing(false)
  }

  const handleSaveEdit = () => {
    if (!selectedNote) return
    onUpdateNote(selectedNote.id, {
      title: editTitle,
      summary: editSummary,
      content: editContent
    })
    setSelectedNote({
      ...selectedNote,
      title: editTitle,
      summary: editSummary,
      content: editContent
    })
    setIsEditing(false)
  }

  const handleDelete = (id: string) => {
    onDeleteNote(id)
    if (selectedNote?.id === id) setSelectedNote(null)
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newContent.trim()) return
    onAddNote({
      title: newTitle.trim(),
      summary: newSummary.trim() || newContent.trim().slice(0, 70) + '...',
      content: newContent.trim(),
      tags: ['TFG', 'Campo']
    })
    setNewTitle('')
    setNewSummary('')
    setNewContent('')
    setShowCreate(false)
  }

  return (
    <div className="space-y-4">
      {/* Header Info: Foco Real del TFG */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <FileCode2 size={16} />
            </div>
            <div>
              <h2 className="text-sm font-mono-typewriter font-bold text-white">TFG • Consorcio Espurna</h2>
              <p className="text-[10px] font-mono-typewriter text-slate-400">UPV ROGLE + HumanTech + AIJU + Factor</p>
            </div>
          </div>
          <span className="text-[10px] font-mono-typewriter text-[#FAFF00] bg-[#FAFF00]/15 border border-[#FAFF00]/30 px-2 py-0.5 rounded-full font-bold">
            Caso 1 (AR)
          </span>
        </div>

        <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
          <span className="text-[10px] font-mono-typewriter text-[#FAFF00] font-bold uppercase tracking-wider block">
            Estrategia Temporal:
          </span>
          <p className="text-xs text-slate-300 leading-relaxed">
            • <strong className="text-white">Ene–Feb (Valencia/Gandía):</strong> Trabajo de campo presencial en talleres de Espurna y cierre de métricas con Javier Saiz.
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            • <strong className="text-white">Mar–Jun (Florencia UniFI):</strong> Desarrollo software y redacción a distancia.
          </p>
        </div>
      </div>

      {/* Lista de Notas Interactivas */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono-typewriter text-white font-bold uppercase tracking-wider">
            Bitácora & Acuerdos ({notes.length})
          </span>
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="text-[11px] font-mono-typewriter text-[#FAFF00] bg-[#FAFF00]/10 hover:bg-[#FAFF00]/20 px-2.5 py-1 rounded-lg border border-[#FAFF00]/30 flex items-center gap-1 transition-all"
          >
            <Plus size={12} /> Nueva Nota
          </button>
        </div>

        {showCreate && (
          <form onSubmit={handleCreate} className="bg-[#0A0F1D] p-3 rounded-xl border border-[#202D49] space-y-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Título (ej: Reunión con Cristóbal / Julio)..."
              className="w-full bg-[#111A2E] border border-[#202D49] focus:border-[#FAFF00] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
            />
            <input
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Resumen corto..."
              className="w-full bg-[#111A2E] border border-[#202D49] focus:border-[#FAFF00] rounded-lg px-2.5 py-1.5 text-xs text-slate-300 outline-none"
            />
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Detalles, contactos o decisiones..."
              className="w-full h-24 bg-[#111A2E] border border-[#202D49] focus:border-[#FAFF00] rounded-lg p-2.5 text-xs text-slate-200 outline-none resize-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="text-xs font-mono-typewriter text-slate-400 px-3 py-1"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#FAFF00] text-[#0A0F1D] px-3 py-1 rounded-lg text-xs font-mono-typewriter font-bold"
              >
                Guardar
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2.5">
          {notes.map((n) => (
            <div
              key={n.id}
              onClick={() => handleOpenNote(n)}
              className="p-3 rounded-xl bg-[#0A0F1D] border border-[#202D49] hover:border-[#FAFF00]/50 cursor-pointer transition-all space-y-1.5 group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5 flex-1">
                  <span className="text-[10px] font-mono-typewriter text-purple-400 block">{n.date}</span>
                  <h3 className="text-xs font-bold text-white leading-snug">{n.title}</h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(n.id)
                    }}
                    className="p-1 text-slate-500 hover:text-red-400 transition-colors"
                    title="Eliminar nota"
                  >
                    <Trash2 size={13} />
                  </button>
                  <ChevronRight size={15} className="text-slate-500" />
                </div>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">{n.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal para Leer y Editar */}
      {selectedNote && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3">
          <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-[#182238] flex items-center justify-between">
              <span className="text-xs font-mono-typewriter text-purple-400 font-bold uppercase">
                {selectedNote.date}
              </span>
              <div className="flex items-center gap-2">
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-xs font-mono-typewriter text-[#FAFF00] bg-[#FAFF00]/10 px-2.5 py-1 rounded-lg border border-[#FAFF00]/30 flex items-center gap-1"
                  >
                    <Edit3 size={12} /> Editar
                  </button>
                )}
                <button
                  onClick={() => handleDelete(selectedNote.id)}
                  className="p-1 text-slate-400 hover:text-red-400"
                  title="Eliminar nota"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  onClick={() => setSelectedNote(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto space-y-3 flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-[#0A0F1D] border border-[#202D49] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#FAFF00]"
                  />
                  <input
                    type="text"
                    value={editSummary}
                    onChange={(e) => setEditSummary(e.target.value)}
                    className="w-full bg-[#0A0F1D] border border-[#202D49] rounded-lg px-2.5 py-1.5 text-xs text-slate-300 outline-none focus:border-[#FAFF00]"
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full h-44 bg-[#0A0F1D] border border-[#202D49] rounded-xl p-3 text-xs text-slate-200 outline-none focus:border-[#FAFF00]"
                  />
                </div>
              ) : (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-mono-typewriter font-bold text-white leading-snug">{selectedNote.title}</h3>
                  <p className="text-xs text-[#FAFF00]/90 font-medium">{selectedNote.summary}</p>
                  <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                    {selectedNote.content}
                  </div>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="p-3 border-t border-[#182238] bg-[#0A0F1D] flex justify-end gap-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1.5 text-xs font-mono-typewriter text-slate-400"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="bg-[#FAFF00] text-[#0A0F1D] px-4 py-1.5 rounded-lg text-xs font-mono-typewriter font-bold flex items-center gap-1"
                >
                  <CheckCircle2 size={13} /> Guardar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
