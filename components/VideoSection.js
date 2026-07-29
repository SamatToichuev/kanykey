import { motion } from 'framer-motion'
import { useRef, useState } from 'react'

export default function VideoSection() {
  const videoRef = useRef(null)
  const [started, setStarted] = useState(false)

  function handlePlay() {
    const video = videoRef.current
    if (!video) return
    video.play()
    setStarted(true)
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="section-card relative z-10 max-w-3xl w-full p-6 sm:p-10 text-center rounded-[32px]"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-muted mb-4">30 июля</p>
        <h2 className="text-3xl sm:text-4xl font-serif font-normal mb-8">
          С Днём Рождения, Каныкей 🌸
        </h2>

        <div className="relative rounded-3xl overflow-hidden shadow-soft bg-black">
          <video
            ref={videoRef}
            className="w-full aspect-video"
            controls={started}
            poster="/kanykey-video-poster.jpg"
            preload="none"
            playsInline
          >
            <source src="/kanykey-video.mp4" type="video/mp4" />
          </video>

          {!started && (
            <motion.button
              onClick={handlePlay}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Воспроизвести видео"
              className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors"
            >
              <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 shadow-soft">
                <svg viewBox="0 0 24 24" fill="#3E3A39" className="w-7 h-7 sm:w-8 sm:h-8 ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </motion.button>
          )}
        </div>

        <p className="text-sm text-muted mt-6">Небольшое видео-поздравление для тебя 🤍</p>
      </motion.div>
    </section>
  )
}
