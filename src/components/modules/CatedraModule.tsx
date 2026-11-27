import React, { useState } from 'react'
import { CatedraCard, CatedraContact } from '../../types'
import { TEN_PRINCIPLES } from '../../data/mockData'
import { Award, Search, Plus, CheckCircle2, ChevronRight, X, Edit3, Users, BookOpen, Trash2 } from 'lucide-react'

interface Props {
  cards: CatedraCard[]
  onUpdateCard: (id: string, updated: Partial<CatedraCard>) => void
  onAddCard: (card: Omit<CatedraCard, 'id' | 'sessionNumber'>) => void
  contacts: CatedraContact[]
  onAddContact: (contact: Omit<CatedraContact, 'id'>) => void
  onUpdateContact: (id: string, updated: Partial<CatedraContact>) => void
  onDeleteContact: (id: string) => void
}

export const CatedraModule: React.FC<Props> = ({
  cards,
  onUpdateCard,
  contacts,
  onAddContact,
  onDeleteContact
}) => {
  const [subTab, setSubTab] = useState<'sesiones' | 'contactos' | 'principios'>('sesiones')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'visita' | 'clase_upv'>('all')
  const [selectedCard, setSelectedCard] = useState<CatedraCard | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  // Edit states for session card
  const [editNotes, setEditNotes] = useState('')
  const [editNotes2, setEditNotes2] = useState('')
  const [editTakeaways, setEditTakeaways] = useState('')

  // New contact form
  const [showAddContact, setShowAddContact] = useState(false)
  const [cPerson, setCPerson] = useState('')
  const [cCompany, setCCompany] = useState('')
  const [cRole, setCRole] = useState('')
  const [cPhone, setCPhone] = useState('')
  const [cEmail, setCEmail] = useState('')
  const [cLinkedin, setCLinkedin] = useState('')
  const [cNotes, setCNotes] = useState('')

  const filteredCards = cards.filter(c => {
    const matchesSearch =
      c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.speaker2 || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' ? true : c.type === filterType
    return matchesSearch && matchesType
  })

  const filteredContacts = contacts.filter(c =>
    c.person.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenCard = (c: CatedraCard) => {
    setSelectedCard(c)
    setEditNotes(c.notes)
    setEditNotes2(c.speaker2Notes || '')
    setEditTakeaways(c.keyTakeaways)
    setIsEditing(false)
  }

  const handleSaveCard = () => {
    if (!selectedCard) return
    onUpdateCard(selectedCard.id, {
      notes: editNotes,
      speaker2Notes: editNotes2,
      keyTakeaways: editTakeaways
    })
    setSelectedCard({
      ...selectedCard,
      notes: editNotes,
      speaker2Notes: editNotes2,
      keyTakeaways: editTakeaways
    })
    setIsEditing(false)
  }

  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cPerson.trim() || !cCompany.trim()) return
    onAddContact({
      person: cPerson.trim(),
      company: cCompany.trim(),
      role: cRole.trim(),
      phone: cPhone.trim(),
      email: cEmail.trim(),
      linkedin: cLinkedin.trim(),
      notes: cNotes.trim()
    })
    setCPerson('')
    setCCompany('')
    setCRole('')
    setCPhone('')
    setCEmail('')
    setCLinkedin('')
    setCNotes('')
    setShowAddContact(false)
  }

  return (
    <div className="space-y-4">
      {/* Cabecera Cátedra */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Award size={16} />
            </div>
            <div>
              <h2 className="text-sm font-mono-typewriter font-bold text-white">Cátedra Líderes (18ª Ed.)</h2>
              <p className="text-[10px] font-mono-typewriter text-slate-400">Dossier completo · 16 sesiones</p>
            </div>
          </div>
          <span className="text-xs font-mono-typewriter text-[#FAFF00] bg-[#FAFF00]/15 border border-[#FAFF00]/40 px-2.5 py-0.5 rounded-full font-bold">
            13 / 16
          </span>
        </div>

        {/* Sub-navegación */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#0A0F1D] p-1 rounded-xl border border-[#182238]">
          <button
            onClick={() => setSubTab('sesiones')}
            className={`py-1.5 text-[11px] font-mono-typewriter rounded-lg transition-all ${
              subTab === 'sesiones' ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sesiones ({cards.length})
          </button>
          <button
            onClick={() => setSubTab('contactos')}
            className={`py-1.5 text-[11px] font-mono-typewriter rounded-lg transition-all ${
              subTab === 'contactos' ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Contactos ({contacts.length})
          </button>
          <button
            onClick={() => setSubTab('principios')}
            className={`py-1.5 text-[11px] font-mono-typewriter rounded-lg transition-all ${
              subTab === 'principios' ? 'bg-[#FAFF00] text-[#0A0F1D] font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            10 Principios
          </button>
        </div>
      </div>

      {/* TAB 1: SESIONES */}
      {subTab === 'sesiones' && (
        <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar empresa o ponente (ej: Power Electronics, Bertolín)..."
              className="w-full bg-[#0A0F1D] border border-[#202D49] focus:border-[#FAFF00] rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>

          <div className="flex gap-1.5">
            {(['all', 'visita', 'clase_upv'] as const).map(t => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono-typewriter border transition-all ${
                  filterType === t
                    ? 'bg-[#FAFF00]/20 text-[#FAFF00] border-[#FAFF00]/40 font-bold'
                    : 'bg-[#0A0F1D] text-slate-400 border-[#182238]'
                }`}
              >
                {t === 'all' ? 'Todas' : t === 'visita' ? 'Visitas' : 'Clases UPV'}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filteredCards.map(c => (
              <div
                key={c.id}
                onClick={() => handleOpenCard(c)}
                className={`p-3 rounded-xl border cursor-pointer transition-all space-y-1.5 ${
                  c.completed
                    ? 'bg-[#0A0F1D] border-[#202D49] hover:border-[#FAFF00]/50'
                    : 'bg-[#0A0F1D]/60 border-amber-500/30 hover:border-amber-400'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono-typewriter text-[#FAFF00] font-bold">
                        #{c.sessionNumber} · {c.date}
                      </span>
                      <span className={`text-[9px] font-mono-typewriter px-1.5 py-0.5 rounded uppercase ${
                        c.type === 'visita' ? 'bg-sky-500/15 text-sky-400' : 'bg-purple-500/15 text-purple-400'
                      }`}>
                        {c.type === 'visita' ? 'Visita' : c.speaker2 ? 'Clase (2 Ponentes)' : 'Clase UPV'}
                      </span>
                      {!c.completed && (
                        <span className="text-[9px] font-mono-typewriter px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                          Próxima
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs font-bold text-white mt-0.5">{c.company} — {c.title}</h3>
                    <p className="text-[11px] text-slate-400">{c.speaker}</p>
                    {c.speaker2 && <p className="text-[11px] text-purple-300">{c.speaker2}</p>}
                  </div>
                  <ChevronRight size={15} className="text-slate-500 shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: DIRECTORIO DE CONTACTOS (TIPO EXCEL) */}
      {subTab === 'contactos' && (
        <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-typewriter font-bold text-white uppercase flex items-center gap-1.5">
              <Users size={14} className="text-[#FAFF00]" />
              Directorio de Contactos
            </span>
            <button
              onClick={() => setShowAddContact(!showAddContact)}
              className="text-[11px] font-mono-typewriter text-[#FAFF00] bg-[#FAFF00]/10 hover:bg-[#FAFF00]/20 px-2.5 py-1 rounded-lg border border-[#FAFF00]/30 flex items-center gap-1"
            >
              <Plus size={12} /> Añadir Contacto
            </button>
          </div>

          {showAddContact && (
            <form onSubmit={handleCreateContact} className="bg-[#0A0F1D] p-3 rounded-xl border border-[#202D49] space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={cPerson} onChange={e => setCPerson(e.target.value)} placeholder="Persona *" className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
                <input type="text" value={cCompany} onChange={e => setCCompany(e.target.value)} placeholder="Empresa *" className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
                <input type="text" value={cRole} onChange={e => setCRole(e.target.value)} placeholder="Cargo" className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
                <input type="text" value={cPhone} onChange={e => setCPhone(e.target.value)} placeholder="Teléfono" className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
                <input type="email" value={cEmail} onChange={e => setCEmail(e.target.value)} placeholder="Email" className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
                <input type="text" value={cLinkedin} onChange={e => setCLinkedin(e.target.value)} placeholder="LinkedIn URL / usuario" className="bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
              </div>
              <input type="text" value={cNotes} onChange={e => setCNotes(e.target.value)} placeholder="Notas / contexto..." className="w-full bg-[#111A2E] border border-[#202D49] rounded-lg px-2 py-1.5 text-xs text-white outline-none" />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowAddContact(false)} className="text-xs font-mono-typewriter text-slate-400 px-2">Cancelar</button>
                <button type="submit" className="bg-[#FAFF00] text-[#0A0F1D] px-3 py-1 rounded-lg text-xs font-mono-typewriter font-bold">Guardar</button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#202D49] text-[10px] font-mono-typewriter text-[#FAFF00] uppercase">
                  <th className="py-2 pr-2">Persona</th>
                  <th className="py-2 pr-2">Empresa</th>
                  <th className="py-2 pr-2">Contacto (Tel / Mail / LI)</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#182238]">
                {filteredContacts.map(cnt => (
                  <tr key={cnt.id} className="hover:bg-[#0A0F1D]/60">
                    <td className="py-2.5 pr-2">
                      <p className="font-bold text-white">{cnt.person}</p>
                      <p className="text-[10px] text-slate-400">{cnt.role}</p>
                    </td>
                    <td className="py-2.5 pr-2 text-slate-300">{cnt.company}</td>
                    <td className="py-2.5 pr-2 text-[10px] font-mono-typewriter text-slate-300 space-y-0.5">
                      {cnt.phone && <p>Tel: {cnt.phone}</p>}
                      {cnt.email && <p>Mail: {cnt.email}</p>}
                      {cnt.linkedin && <p className="text-sky-400">LI: {cnt.linkedin}</p>}
                      {!cnt.phone && !cnt.email && !cnt.linkedin && <span className="text-slate-500">Sin datos aún</span>}
                    </td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => onDeleteContact(cnt.id)} className="text-slate-500 hover:text-red-400 p-1">
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: LOS 10 PRINCIPIOS */}
      {subTab === 'principios' && (
        <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <BookOpen size={15} className="text-[#FAFF00]" />
            <h3 className="text-xs font-mono-typewriter font-bold text-white uppercase">
              10 Principios del Empresario Valenciano
            </h3>
          </div>
          <div className="space-y-2">
            {TEN_PRINCIPLES.map(p => (
              <div key={p.num} className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
                <span className="text-xs font-mono-typewriter font-bold text-[#FAFF00]">
                  {p.num}. {p.title}
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL DETALLADO DE SESIÓN (Con soporte para 1 o 2 Ponentes) */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3">
          <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl w-full max-w-md max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-[#182238] flex items-center justify-between">
              <span className="text-xs font-mono-typewriter text-[#FAFF00] font-bold">
                #{selectedCard.sessionNumber} · {selectedCard.date}
              </span>
              <div className="flex items-center gap-2">
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-xs font-mono-typewriter text-[#FAFF00] bg-[#FAFF00]/10 px-2.5 py-1 rounded-lg border border-[#FAFF00]/30 flex items-center gap-1"
                  >
                    <Edit3 size={12} /> Editar Apuntes
                  </button>
                )}
                <button onClick={() => setSelectedCard(null)} className="p-1 text-slate-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto space-y-3 flex-1">
              <div>
                <h3 className="text-sm font-mono-typewriter font-bold text-white">{selectedCard.company}</h3>
                <p className="text-xs font-bold text-slate-300">{selectedCard.title}</p>
                {selectedCard.phrase && (
                  <p className="text-xs italic text-[#FAFF00] mt-1.5 bg-[#0A0F1D] p-2.5 rounded-xl border border-[#182238]">
                    {selectedCard.phrase}
                  </p>
                )}
              </div>

              {selectedCard.companyInfo && (
                <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
                  <span className="text-[10px] font-mono-typewriter text-slate-400 uppercase font-bold block">La Empresa / Contexto:</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedCard.companyInfo}</p>
                </div>
              )}

              {/* Ponente 1 */}
              <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
                <span className="text-[10px] font-mono-typewriter text-sky-400 uppercase font-bold block">
                  {selectedCard.speaker2 ? 'Ponente 1' : 'Ponente'}:
                </span>
                <p className="text-xs font-bold text-white">{selectedCard.speaker}</p>
                <p className="text-[11px] text-slate-400">{selectedCard.speakerBio}</p>
              </div>

              {/* Ponente 2 (si es clase UPV con 2 ponentes) */}
              {selectedCard.speaker2 && (
                <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
                  <span className="text-[10px] font-mono-typewriter text-purple-400 uppercase font-bold block">Ponente 2:</span>
                  <p className="text-xs font-bold text-white">{selectedCard.speaker2}</p>
                  <p className="text-[11px] text-slate-400">{selectedCard.speaker2Bio}</p>
                </div>
              )}

              {isEditing ? (
                <div className="space-y-3 pt-1">
                  <div>
                    <span className="text-[10px] font-mono-typewriter text-[#FAFF00] uppercase font-bold block mb-1">
                      Ideas y Aprendizajes Desarrollados:
                    </span>
                    <textarea
                      value={editTakeaways}
                      onChange={(e) => setEditTakeaways(e.target.value)}
                      className="w-full h-32 bg-[#0A0F1D] border border-[#202D49] rounded-xl p-2.5 text-xs text-slate-200 outline-none focus:border-[#FAFF00]"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-typewriter text-sky-400 uppercase font-bold block mb-1">
                      {selectedCard.speaker2 ? 'Tus Apuntes — Ponente 1:' : 'Tus Apuntes / Dictado:'}
                    </span>
                    <textarea
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Escribe o dicta tus apuntes de esta ponencia..."
                      className="w-full h-24 bg-[#0A0F1D] border border-[#202D49] rounded-xl p-2.5 text-xs text-slate-200 outline-none focus:border-[#FAFF00]"
                    />
                  </div>
                  {selectedCard.speaker2 && (
                    <div>
                      <span className="text-[10px] font-mono-typewriter text-purple-400 uppercase font-bold block mb-1">
                        Tus Apuntes — Ponente 2:
                      </span>
                      <textarea
                        value={editNotes2}
                        onChange={(e) => setEditNotes2(e.target.value)}
                        placeholder="Escribe o dicta tus apuntes del segundo ponente..."
                        className="w-full h-24 bg-[#0A0F1D] border border-[#202D49] rounded-xl p-2.5 text-xs text-slate-200 outline-none focus:border-[#FAFF00]"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#202D49] space-y-1">
                    <span className="text-[10px] font-mono-typewriter text-emerald-400 uppercase font-bold block">
                      Aprendizajes Desarrollados:
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">{selectedCard.keyTakeaways}</p>
                  </div>

                  <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
                    <span className="text-[10px] font-mono-typewriter text-sky-400 uppercase font-bold block">
                      {selectedCard.speaker2 ? 'Tus Apuntes — Ponente 1:' : 'Tus Apuntes:'}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                      {selectedCard.notes || 'Sin apuntes personales aún. Pulsa "Editar Apuntes" para añadir.'}
                    </p>
                  </div>

                  {selectedCard.speaker2 && (
                    <div className="bg-[#0A0F1D] p-3 rounded-xl border border-[#182238] space-y-1">
                      <span className="text-[10px] font-mono-typewriter text-purple-400 uppercase font-bold block">
                        Tus Apuntes — Ponente 2:
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                        {selectedCard.speaker2Notes || 'Sin apuntes del segundo ponente aún.'}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {isEditing && (
              <div className="p-3 border-t border-[#182238] bg-[#0A0F1D] flex justify-end gap-2">
                <button onClick={() => setIsEditing(false)} className="px-3 py-1.5 text-xs font-mono-typewriter text-slate-400">
                  Cancelar
                </button>
                <button
                  onClick={handleSaveCard}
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
