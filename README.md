# 🍋 Limón Brain OS — PWA Móvil Ejecutiva

> **Sistema Operativo Personal & Progressive Web App de Lucía Martí Cobo ("Limón")**  
> Diseñada mobile-first para iPhone, conectada a los repositorios de conocimiento del workspace `00_Cerebro` y lista para desplegar en **Vercel** o utilizar en local.

---

## 🎨 1. Sistema de Diseño: "Limón Typewriter Dark"

- **Paleta Base:**
  - Fondo Primario: Azul marino profundo `#0A0F1D`
  - Tarjetas y Paneles: Pizarra medianoche `#111A2E` y `#182238`
  - Bordes y Separadores: `#202D49`
- **Acento de Identidad:**
  - Amarillo Limón Eléctrico: `#FAFF00` (Activo, selectores, botones primarios)
  - Verde Esmeralda: `#10B981` (Rendimiento atlético, hábitos completados)
  - Azul Cielo: `#38BDF8` (Ingeniería Biomédica UPV)
  - Púrpura y Naranja: `#A855F7` / `#F97316` (TFG y LideraT)
- **Tipografía:**
  - Monospace Typewriter (`Space Mono`, `Courier Prime`) para titulares, métricas, fórmulas, badges y selectores.
  - Sans-serif pulida (`Inter`, `-apple-system`) para párrafos de lectura rápida.
- **Experiencia de Usuario:**
  - Inspirada en la estética minimalista y ejecutiva de **Linear** y **Things 3**.
  - `viewport-fit=cover` y safe-areas automáticas para el notch y barra de inicio de iPhone.

---

## 🏛️ 2. Arquitectura de Módulos & Ciclo de Vida

La aplicación implementa un gestor de ciclo de vida para que los paneles puedan activarse, ocultarse o **archivarse** a medida que concluyan etapas vitales:

### ☀️ Módulo 1: Daily Brief & Date Navigator
- **Selector de Tres Días:** `[ ‹ Ayer ] [ HOY ] [ Mañana › ]`.
- **Vista Ayer:** Consulta histórica del briefing y cuadrante deportivo/académico completado.
- **Vista Hoy:** Carga en directo la prescripción de entrenamiento, radar de exámenes y check-in de tareas de Notion conectadas por API con micro-animación de confeti.
- **Vista Mañana:** Pantalla informativa de pre-generación (08:00 AM) con captura persistente de *Notas & Prioridades Previas* en LocalStorage para inyectar al script matinal.

### 🏋️ Módulo 2: Deporte & Hevy Analytics
- **Datos Reales de Cerebro:** Análisis de **290 sesiones históricas** y **4.897 series** desde `workout_data.csv`.
- **Reparto de Volumen:** Desglose interactivo (73.9% Torso, 15.4% Pierna, 1.8% Core, 8.9% Otros).
- **Prescripción Diaria:** Rutina sincronizada con `PLAN_SEMANAL_ACTUAL.md` (ej: Fútbol nocturno + descanso de hipertrofia).
- **Semáforo de Micro-Nutrición:** Carb Cycling visual (Día Verde: Carga de carbohidratos pre-partido vs Día Amarillo: Déficit ligero).
- **Hevy Fast-Logger:** Entrada rápida para cambios de ejercicios o notas de fatiga.

### 🎓 Módulo 3: UPV Studio (Exámenes de Diciembre)
- **Radar de Cuenta Atrás:** Imágenes Biomédicas (18 Dic - 23 días) e Instrumentación Biomédica (22 Dic - 27 días).
- **Navegador de Temas:** Selector "¿Qué tema revisamos hoy?" con puntos clave de examen.
- **Chuletario Interactivo de Instrumentación Biomédica:**
  1. *Amplificador de Instrumentación (INA 3-OpAmps):* Ganancia $V_{out} = (1 + 2R_1/R_g)(R_3/R_2)(V_2 - V_1)$ y conservación de CMRR.
  2. *Circuito RLD (Pierna Derecha Activa):* Cancelación activa de la interferencia a 50Hz de la red y resistencia limitadora de seguridad.
  3. *Seguridad Eléctrica IEC 60601-1:* Corrientes de fuga máximas ($10\mu A$ Tipo CF), microshock y barreras galvánicas.
  4. *Test Interactivo Oficial:* Preguntas tipo test de exámenes anteriores con corrección y explicación pedagógica inmediata.

### 💼 Módulo 4: TFG (Trabajo Fin de Grado)
- **Marco:** "Tecnología para la Autonomía Humana" (UPV DOE/ROGLE + Fundación Espurna).
- **Restricciones:** 100% software, compatible con Erasmus UniFI Florencia y defensa ordinaria en Julio 2027.
- **Bitácora de Campo:** Registro atómico de reuniones y acuerdos técnicos de consorcio.

### 🚀 Módulo 5: Liderat en Rueda
- **Podcasts:** Banco de ideas y preguntas reflexivas en preparación para CEOs y ponentes.
- **Eventos:** Calendario de networking (Torrecid, eventos del viernes).

### 🏛️ Módulo 6: Cátedra Líderes (Módulo Archivable)
- **Biblioteca de Viñetas:** Resúmenes y citas de CEOs (Grupo Bertolín, Anitín, S2 Grupo, Vicky Foods, Porcelanosa, Power Electronics...).
- **Botón "Archivar Módulo":** Permite al finalizar el cuatrimestre archivar el módulo fuera de la barra principal, manteniéndolo accesible en la sección "Memoria / Histórico".

---

## 🚀 3. PWA & Despliegue en Vercel

### Despliegue en Vercel
El proyecto incluye `vercel.json` con reescritura de rutas para SPA:
```bash
cd "00_Cerebro/04_Apps/limon_brain_os"
# Con Vercel CLI:
vercel
```

### Ejecución Local
```bash
npm run dev
# Abre http://localhost:3000 en Safari de tu Mac o red local desde el iPhone
```

### Instalación en iPhone
1. Abre la URL en **Safari**.
2. Pulsa el botón **Compartir** (icono de cuadrado con flecha hacia arriba).
3. Selecciona **"Añadir a la pantalla de inicio"** (Add to Home Screen).
4. La app se abrirá a pantalla completa como una app nativa de iOS, sin barras de navegación del navegador y con soporte offline gracias a su Service Worker (`sw.js`).
