import { useState } from 'react'
import { motion } from 'framer-motion'

export default function FinalSection(){
  const [answer, setAnswer] = useState(null)

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6">
      <motion.div initial={{opacity:0, y:18}} animate={{opacity:1, y:0}} transition={{duration:0.9}} className="section-card relative z-10 max-w-2xl p-10 text-center rounded-[32px]">
        <h2 className="text-3xl sm:text-4xl font-serif font-normal mb-8">Каныкей, как насчёт сходить со мной на свидание? 🌸</h2>

        {!answer && (
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <motion.button onClick={() => setAnswer('yes')} whileHover={{scale:1.02}} whileTap={{scale:0.98}} className="btn-primary inline-flex items-center justify-center rounded-full bg-blush px-8 py-3 text-sm font-semibold text-softText shadow-soft">
              С удовольствием
            </motion.button>
            <motion.button onClick={() => setAnswer('no')} whileHover={{scale:1.02}} whileTap={{scale:0.98}} className="btn-secondary inline-flex items-center justify-center rounded-full border border-muted bg-white/80 px-8 py-3 text-sm font-semibold text-softText">
              Подумаю :)
            </motion.button>
          </div>
        )}

        {answer === 'yes' && (
          <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="mt-8 space-y-5">
            <div className="rounded-3xl border border-[#F6D6DA] bg-white/90 p-6 shadow-soft">
              <p className="text-sm text-muted mb-3">Напиши мне, когда захочешь:</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a href="https://www.instagram.com/_tchvsmt/?hl=ru" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-blush px-5 py-2 text-sm font-semibold text-softText">Instagram</a>
                <a href="https://t.me/tchvsmt" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-blush px-5 py-2 text-sm font-semibold text-softText">Telegram</a>
              </div>
            </div>
          </motion.div>
        )}

        {answer === 'no' && (
          <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="mt-8">
            <p className="text-lg sm:text-xl">Тогда спасибо, что дочитала до конца.🤍</p>
            <p className="mt-4 text-sm text-muted">Если захочешь, просто открой обратно и нажми другую кнопку.</p>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
