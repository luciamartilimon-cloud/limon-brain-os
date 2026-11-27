import React, { useState } from 'react'
import { GraduationCap, BookOpen, Layers, CheckCircle2, Sparkles, Clock } from 'lucide-react'

function daysRemaining(targetIso: string): number {
  const today = new Date('2026-11-25T00:00:00')
  const target = new Date(targetIso + 'T00:00:00')
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)))
}

export const UpvStudioModule: React.FC = () => {
  const [activeSubject, setActiveSubject] = useState<'imagenes' | 'instrumentacion'>('imagenes')
  const [selectedTopicId, setSelectedTopicId] = useState<string>('img-t4')

  const daysImb = daysRemaining('2026-12-18')
  const daysInb = daysRemaining('2026-12-22')

  const syllabusData = {
    imagenes: {
      title: 'Imágenes Biomédicas',
      dateLabel: 'Viernes 18 Dic',
      daysLeft: daysImb,
      exam1Passed: [
        { id: 'img-t1', title: 'Tema 1: Introducción a las Imágenes Biomédicas (Física y Modos)', status: 'Evaluado en 1P' },
        { id: 'img-t2', title: 'Tema 2: Transformaciones de Intensidad y Realce Espacial', status: 'Evaluado en 1P' }
      ],
      exam2Upcoming: [
        {
          id: 'img-t4',
          title: 'Tema 4: Análisis Espectral y Transformada de Fourier 2D',
          status: '2º Parcial (CLAVE)',
          summary: 'Propiedades de la DFT 2D, filtrado en el dominio frecuencial (pasa-bajos Butterworth/Gaussiano, pasa-altos).',
          examFocus: 'Cálculo de frecuencias de corte, efecto ringing y convolución circular vs lineal.'
        },
        {
          id: 'img-t5',
          title: 'Tema 5: Reconstrucción Tomográfica (Radon & FBP)',
          status: '2º Parcial (CLAVE)',
          summary: 'Transformada de Radon, Teorema del Corte Central de Fourier (Fourier Slice Theorem) y retroproyección filtrada (FBP) con filtro Ram-Lak.',
          examFocus: 'Pregunta fija de examen: Deducción gráfica del corte central y por qué la retroproyección simple sin filtrar genera borrosidad 1/r.'
        },
        {
          id: 'img-t6',
          title: 'Tema 6: Operadores Morfológicos en Imagen Médica',
          status: '2º Parcial',
          summary: 'Erosión, dilatación, apertura y cierre morfológico. Elementos estructurantes en segmentación ósea y vascular.',
          examFocus: 'Diferencia entre apertura (elimina ruido claro) y cierre (rellena huecos oscuros).'
        },
        {
          id: 'img-t7',
          title: 'Tema 7: Técnicas de Segmentación y Detección de Bordes',
          status: '2º Parcial',
          summary: 'Gradiente de Sobel, Laplaciana de Gaussiana (LoG), Canny y métodos basados en umbralización adaptativa (Otsu).',
          examFocus: 'Criterio de optimalidad de Otsu (maximización de varianza inter-clase).'
        }
      ]
    },
    instrumentacion: {
      title: 'Instrumentación Biomédica',
      dateLabel: 'Martes 22 Dic',
      daysLeft: daysInb,
      exam1Passed: [
        { id: 'inb-t1', title: 'Tema 1: Conceptos Básicos, Transductores y Carga', status: 'Evaluado en 1P' }
      ],
      exam2Upcoming: [
        {
          id: 'inb-t3',
          title: 'Tema 3: Medidas en el Sistema Circulatorio (ECG y PPG)',
          status: '2º Parcial (CLAVE)',
          summary: 'Electrodos Ag/AgCl, derivaciones de Einthoven/Goldberger/Wilson, amplificador de instrumentación de 3 OpAmps y circuito RLD.',
          examFocus: 'Ajuste de Rg para no degradar CMRR y cálculo de ganancia con resistencias emparejadas.'
        },
        {
          id: 'inb-t4',
          title: 'Tema 4: Medidas de Señales Bioeléctricas Extracelulares (EMG / EEG)',
          status: '2º Parcial (CLAVE)',
          summary: 'Modelado del potencial de acción extracelular, relación señal-ruido, filtros de banda específicos y rechazo de artefacto de movimiento.',
          examFocus: 'Ancho de banda estándar para EMG (20-500Hz) vs ECG (0.05-100Hz).'
        },
        {
          id: 'inb-t5',
          title: 'Tema 5: Filtrado Analógico & Barreras IEC 60601-1',
          status: '2º Parcial',
          summary: 'Aislamiento galvánico con optoacopladores, transformadores de pulso y corrientes de fuga de paciente.',
          examFocus: 'Límites máximos de corriente de fuga para partes aplicadas Tipo CF (10 µA en normal).'
        }
      ]
    }
  }

  const current = syllabusData[activeSubject]
  const allUpcoming = current.exam2Upcoming
  const activeTopic = allUpcoming.find(t => t.id === selectedTopicId) || allUpcoming[0]

  return (
    <div className="space-y-4">
      {/* Radar Exclusivo de Cuenta Atrás de Exámenes */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={() => {
            setActiveSubject('imagenes')
            setSelectedTopicId('img-t4')
          }}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            activeSubject === 'imagenes'
              ? 'bg-[#FAFF00] text-[#0A0F1D] border-[#FAFF00] shadow-md shadow-[#FAFF00]/20'
              : 'bg-[#111A2E] text-white border-[#202D49] hover:border-[#FAFF00]/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <GraduationCap size={16} />
            <span className={`text-xs font-mono-typewriter font-bold px-2 py-0.5 rounded-full ${
              activeSubject === 'imagenes' ? 'bg-[#0A0F1D] text-[#FAFF00]' : 'bg-[#FAFF00]/15 text-[#FAFF00]'
            }`}>
              {daysImb} días
            </span>
          </div>
          <p className="text-xs font-mono-typewriter font-bold leading-tight">Imágenes</p>
          <p className={`text-[10px] font-mono-typewriter mt-0.5 ${activeSubject === 'imagenes' ? 'text-[#0A0F1D]/80' : 'text-slate-400'}`}>
            18 Dic (2º Parcial)
          </p>
        </button>

        <button
          onClick={() => {
            setActiveSubject('instrumentacion')
            setSelectedTopicId('inb-t3')
          }}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            activeSubject === 'instrumentacion'
              ? 'bg-[#FAFF00] text-[#0A0F1D] border-[#FAFF00] shadow-md shadow-[#FAFF00]/20'
              : 'bg-[#111A2E] text-white border-[#202D49] hover:border-[#FAFF00]/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <GraduationCap size={16} />
            <span className={`text-xs font-mono-typewriter font-bold px-2 py-0.5 rounded-full ${
              activeSubject === 'instrumentacion' ? 'bg-[#0A0F1D] text-[#FAFF00]' : 'bg-amber-500/15 text-amber-400'
            }`}>
              {daysInb} días
            </span>
          </div>
          <p className="text-xs font-mono-typewriter font-bold leading-tight">Instrumentación</p>
          <p className={`text-[10px] font-mono-typewriter mt-0.5 ${activeSubject === 'instrumentacion' ? 'text-[#0A0F1D]/80' : 'text-slate-400'}`}>
            22 Dic (Compensación)
          </p>
        </button>
      </div>

      {/* Tarjeta Principal de Cuenta Atrás */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono-typewriter text-[#FAFF00] uppercase font-bold tracking-wider">
            Foco Activo • {current.dateLabel}
          </span>
          <h2 className="text-sm font-mono-typewriter font-bold text-white mt-0.5">{current.title}</h2>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-[#FAFF00] font-mono-typewriter font-bold text-lg">
            <Clock size={16} />
            <span>{current.daysLeft}d</span>
          </div>
          <p className="text-[9px] font-mono-typewriter text-slate-400">restantes</p>
        </div>
      </div>

      {/* Selector de Temas */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono-typewriter font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen size={14} className="text-[#FAFF00]" />
            ¿Qué tema revisamos hoy?
          </h3>
        </div>

        <div className="space-y-1.5">
          {allUpcoming.map(topic => {
            const isSelected = topic.id === activeTopic.id
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#182542] border-[#FAFF00] text-white'
                    : 'bg-[#0A0F1D] border-[#182238] text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="pr-2">
                  <p className="text-xs font-bold leading-snug">{topic.title}</p>
                  <span className={`text-[10px] font-mono-typewriter ${isSelected ? 'text-[#FAFF00]' : 'text-slate-500'}`}>
                    {topic.status}
                  </span>
                </div>
                {isSelected && <Sparkles size={14} className="text-[#FAFF00] shrink-0" />}
              </button>
            )
          })}
        </div>

        {/* Detalle del Tema Activo */}
        <div className="bg-[#0A0F1D] p-3.5 rounded-xl border border-[#202D49] space-y-2.5 mt-2">
          <div>
            <span className="text-[10px] font-mono-typewriter text-sky-400 uppercase font-bold block mb-0.5">
              Resumen Técnico:
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">{activeTopic.summary}</p>
          </div>
          <div className="pt-2 border-t border-[#182238]">
            <span className="text-[10px] font-mono-typewriter text-[#FAFF00] uppercase font-bold block mb-0.5">
              Cómo lo preguntan en Examen:
            </span>
            <p className="text-xs text-amber-200/90 leading-relaxed">{activeTopic.examFocus}</p>
          </div>
        </div>
      </div>

      {/* Temario 1er Parcial */}
      <div className="bg-[#111A2E] border border-[#202D49] rounded-2xl p-4 space-y-2">
        <span className="text-[10px] font-mono-typewriter text-slate-400 uppercase font-bold flex items-center gap-1.5">
          <Layers size={12} /> Temas ya evaluados en 1P
        </span>
        {current.exam1Passed.map(t => (
          <div key={t.id} className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
            <span>{t.title}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
