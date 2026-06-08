import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CONFETTI_COLORS = ['#F6D6DA','#F3B8BF','#F9E4C8','#F3E6DF','#E8A0AA','#fff','#F7C5CB','#FADADD']

function useConfetti() {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  const launch = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const ctx = canvas.getContext('2d')

    const particles = []
    const origins = [
      { x: canvas.width * 0.3, y: canvas.height * 0.55 },
      { x: canvas.width * 0.7, y: canvas.height * 0.55 },
      { x: canvas.width * 0.5, y: canvas.height * 0.6 },
    ]

    for (let o = 0; o < origins.length; o++) {
      for (let i = 0; i < 80; i++) {
        const angle = (Math.random() * Math.PI * 2)
        const speed = 4 + Math.random() * 10
        particles.push({
          x: origins[o].x,
          y: origins[o].y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          size: 5 + Math.random() * 6,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 8,
          shape: Math.random() > 0.4 ? 'rect' : 'circle',
          alpha: 1,
          life: 0,
          maxLife: 90 + Math.random() * 40,
        })
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = false
      for (const p of particles) {
        p.life++
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.35
        p.vx *= 0.98
        p.rotation += p.rotSpeed
        p.alpha = Math.max(0, 1 - p.life / p.maxLife)
        if (p.alpha <= 0) continue
        alive = true
        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
      if (alive) rafRef.current = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }, [])

  return { canvasRef, launch }
}

function ConfettiCanvas({ canvasRef }) {
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  )
}

function RunAwayButton({ children, className }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const btnRef = useRef(null)

  function jump() {
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const parentRect = btn.closest('section').getBoundingClientRect()

    const maxX = parentRect.width - rect.width - 32
    const maxY = parentRect.height - rect.height - 32

    const randX = (Math.random() - 0.5) * 2
    const randY = (Math.random() - 0.5) * 2
    const jumpX = Math.max(-rect.left + 16, Math.min(maxX - rect.left, randX * 220))
    const jumpY = Math.max(-rect.top + parentRect.top + 16, Math.min(maxY - (rect.top - parentRect.top), randY * 140))

    setPos(p => ({ x: p.x + jumpX, y: p.y + jumpY }))
  }

  function handleTouch(e) {
    e.preventDefault()
    jump()
  }

  return (
    <motion.button
      ref={btnRef}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseEnter={jump}
      onTouchStart={handleTouch}
      className={className}
    >
      {children}
    </motion.button>
  )
}

const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь']
const DAYS = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс']

function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const offset = firstDay === 0 ? 6 : firstDay - 1
  const cells = []
  for (let i = 0; i < offset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  return cells
}

function pad(n) { return String(n).padStart(2, '0') }

const NEXT_MONTH_TOASTS = [
  'Я конечно буду ждать… но это слегка невыносимо 😮‍💨',
  'Ладно, подожду. Но имей совесть 🥲',
  'Серьёзно? Ещё дальше? 😳',
  'Окей окей, я терпеливый… наверное 🙃',
  'Может всё-таки поближе? 🥺',
]

const PREV_MONTH_TOASTS = [
  'Смотрю, сама поняла что переборщила 😏',
  'О, здравый смысл победил 🌸',
  'Вот это правильное решение 👀',
  'Хорошая идея — поближе лучше 😌',
]

function DateTimePicker({ onConfirm }) {
  const today = new Date()
  const todayFlat = new Date(); todayFlat.setHours(0,0,0,0)
  const maxMonth = (today.getMonth() + 2) % 12
  const maxYear = today.getMonth() >= 11 ? today.getFullYear() + 1 : today.getFullYear()

  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState(null)
  const [hour, setHour] = useState(18)
  const [minute, setMinute] = useState(0)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const cells = getCalendarDays(viewYear, viewMonth)

  const isCurrentMonth = viewMonth === today.getMonth() && viewYear === today.getFullYear()
  const isMaxMonth = viewMonth === maxMonth && viewYear === maxYear

  function showToast(list) {
    const msg = list[Math.floor(Math.random() * list.length)]
    setToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 3000)
  }

  function prevMonth() {
    if (isCurrentMonth) return
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
    showToast(PREV_MONTH_TOASTS)
  }
  function nextMonth() {
    if (isMaxMonth) return
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
    showToast(NEXT_MONTH_TOASTS)
  }

  const isToday = (d) => d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()
  const isPast = (d) => {
    const cellDate = new Date(viewYear, viewMonth, d)
    cellDate.setHours(0,0,0,0)
    return cellDate < todayFlat
  }
  const isSelected = (d) => selectedDate && selectedDate.d === d && selectedDate.m === viewMonth && selectedDate.y === viewYear

  function handleDayClick(d) {
    if (!d || isPast(d)) return
    setSelectedDate({ d, m: viewMonth, y: viewYear })
  }

  const confirmed = selectedDate !== null

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-8 space-y-5"
    >
      <p className="text-2xl sm:text-3xl font-serif text-softText leading-snug -mt-4 mb-2">
        Выбери дату и время — и я буду ждать 🌸
      </p>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-[#F6D6DA] bg-white/95 px-5 py-3 shadow-soft text-sm text-softText">
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calendar */}
      <div className="rounded-3xl border border-[#F6D6DA] bg-white/90 p-5 shadow-soft">
        {/* Month nav */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} disabled={isCurrentMonth} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blush/50 transition-colors text-lg disabled:opacity-0 disabled:pointer-events-none text-softText/60">‹</button>
          <span className="text-sm font-semibold text-softText">{MONTHS[viewMonth]} {viewYear}</span>
          <button onClick={nextMonth} disabled={isMaxMonth} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blush/50 transition-colors text-lg disabled:opacity-0 disabled:pointer-events-none text-softText/60">›</button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS.map(d => (
            <div key={d} className="text-center text-[10px] font-semibold text-muted uppercase py-1">{d}</div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((d, i) => {
            const past = d ? isPast(d) : false
            const sel = d ? isSelected(d) : false
            const tod = d ? isToday(d) : false
            const hidden = !d || past
            return (
              <button
                key={i}
                disabled={hidden}
                onClick={() => handleDayClick(d)}
                className={[
                  'mx-auto w-9 h-9 rounded-full text-sm transition-all duration-150 flex items-center justify-center',
                  hidden ? 'invisible' : 'cursor-pointer',
                  sel ? 'bg-[#F6D6DA] text-softText font-semibold shadow-sm' : '',
                  !sel && tod ? 'border border-[#F6D6DA] text-softText' : '',
                  !sel && !tod ? 'hover:bg-blush/40 text-softText' : '',
                ].join(' ')}
              >
                {d}
              </button>
            )
          })}
        </div>
      </div>

      {/* Time picker */}
      <div className="rounded-3xl border border-[#F6D6DA] bg-white/90 px-6 py-5 shadow-soft flex items-center gap-4">
        <span className="text-sm text-softText/60 mr-auto">Время</span>
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1">
            <button onClick={() => setHour(h => (h + 1) % 24)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-blush/50 transition-colors text-softText/50 text-xs">▲</button>
            <input
              type="number"
              min={0} max={23}
              value={pad(hour)}
              onChange={e => {
                const v = Math.max(0, Math.min(23, parseInt(e.target.value) || 0))
                setHour(v)
              }}
              className="w-12 text-center text-2xl font-serif text-softText bg-transparent outline-none border-b border-transparent focus:border-blush transition-colors"
            />
            <button onClick={() => setHour(h => (h - 1 + 24) % 24)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-blush/50 transition-colors text-softText/50 text-xs">▼</button>
          </div>
          <span className="text-2xl font-serif text-softText/40 mb-0.5">:</span>
          <div className="flex flex-col items-center gap-1">
            <button onClick={() => setMinute(m => (m + 5) % 60)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-blush/50 transition-colors text-softText/50 text-xs">▲</button>
            <input
              type="number"
              min={0} max={59}
              value={pad(minute)}
              onChange={e => {
                const v = Math.max(0, Math.min(59, parseInt(e.target.value) || 0))
                setMinute(v)
              }}
              className="w-12 text-center text-2xl font-serif text-softText bg-transparent outline-none border-b border-transparent focus:border-blush transition-colors"
            />
            <button onClick={() => setMinute(m => (m - 5 + 60) % 60)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-blush/50 transition-colors text-softText/50 text-xs">▼</button>
          </div>
        </div>
      </div>

      {/* Confirm */}
      <AnimatePresence>
        {confirmed && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onConfirm({ date: selectedDate, hour, minute })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-full bg-blush px-8 py-3 text-sm font-semibold text-softText shadow-soft transition-all"
          >
            Подтвердить — {pad(selectedDate.d)}.{pad(selectedDate.m + 1)}.{selectedDate.y} в {pad(hour)}:{pad(minute)}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FinalSection() {
  const [stage, setStage] = useState('ask')
  const [dateInfo, setDateInfo] = useState(null)
  const { canvasRef, launch } = useConfetti()

  function handleYes() {
    launch()
    setStage('surprised')
  }

  async function handleConfirm(info) {
    launch()
    setDateInfo(info)
    setStage('confirmed')
    try {
      await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(info),
      })
    } catch (_) {}
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6">
      <ConfettiCanvas canvasRef={canvasRef} />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="section-card relative z-10 max-w-2xl w-full p-10 text-center rounded-[32px]"
      >
        {stage === 'ask' && (
          <h2 className="text-3xl sm:text-4xl font-serif font-normal mb-8">
            Каныкей, как насчёт сходить со мной на свидание? 🌸
          </h2>
        )}

        {stage === 'ask' && (
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <motion.button
              onClick={handleYes}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary inline-flex items-center justify-center rounded-full bg-blush px-8 py-3 text-sm font-semibold text-softText shadow-soft"
            >
              С удовольствием
            </motion.button>
            <RunAwayButton className="btn-secondary inline-flex items-center justify-center rounded-full border border-muted bg-white/80 px-8 py-3 text-sm font-semibold text-softText">
              Нет :(
            </RunAwayButton>
          </div>
        )}

        {stage === 'surprised' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="mt-4 space-y-6"
          >
            <p className="text-2xl sm:text-3xl font-serif text-softText leading-snug">
              Ого… нифига себе 😳
            </p>
            <p className="text-base text-softText/60">
              Честно, думал нажмёшь «Нет» 🙈
            </p>
            <motion.button
              onClick={() => setStage('picking')}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full bg-blush px-8 py-3 text-sm font-semibold text-softText shadow-soft"
            >
              Выбрать дату 🗓
            </motion.button>
          </motion.div>
        )}

        {stage === 'picking' && (
          <DateTimePicker onConfirm={handleConfirm} />
        )}

        {stage === 'confirmed' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="py-4 space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-4xl sm:text-5xl"
            >
              🎉
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-2xl sm:text-3xl font-serif text-softText leading-snug"
            >
              Договорились!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-3 rounded-2xl border border-[#F6D6DA] bg-white/80 px-6 py-4 shadow-soft"
            >
              <span className="text-xl">📅</span>
              <span className="font-serif text-lg text-softText">
                {pad(dateInfo.date.d)}.{pad(dateInfo.date.m + 1)}.{dateInfo.date.y}
              </span>
              <span className="text-muted">·</span>
              <span className="text-xl">🕐</span>
              <span className="font-serif text-lg text-softText">
                {pad(dateInfo.hour)}:{pad(dateInfo.minute)}
              </span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-muted"
            >
              Напишу ближе, чтобы уточнить детали 🤍
            </motion.p>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
