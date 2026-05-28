import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

export default function Hero({onOpen}){
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const [enableParallax, setEnableParallax] = useState(false)

  useEffect(()=>{
    const mq = typeof window !== 'undefined' && window.matchMedia('(min-width:769px)')
    if(!mq) return
    setEnableParallax(mq.matches)
    const handler = (e)=> setEnableParallax(e.matches)
    mq.addEventListener('change', handler)
    return ()=> mq.removeEventListener('change', handler)
  },[])

  return (
    <motion.section ref={ref} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1}} className="w-full min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Parallax background image as absolutely positioned element */}
      <motion.img src="/hero.jpg" alt="hero" className="absolute inset-0 w-[110%] h-[110%] object-cover -z-10"
        style={enableParallax ? { y } : { transform: 'none' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-rose-50/30" />
      <div className="absolute inset-0 grain" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(246,214,218,0.24),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(243,230,223,0.24),_transparent_24%)]" />

      <motion.div initial={{opacity:0, y:22, scale:0.98}} animate={{opacity:1, y:0, scale:1}} transition={{duration:1, ease:'easeOut'}} className="relative z-10 max-w-2xl text-center px-6">
        <p className="text-sm uppercase tracking-[0.35em] text-muted mb-6">Для Каныкей</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-normal leading-tight text-softText mb-6">Некоторые люди появляются неожиданно.
          <span className="block mt-3">И почему-то остаются в голове дольше остальных.</span>
        </h1>
        <p className="text-base sm:text-lg max-w-xl mx-auto mb-8">
          <span className="inline-block bg-white/70 text-softText/90 px-4 py-2 rounded-full backdrop-blur-sm">
            У меня есть один вопрос к тебе.
          </span>
        </p>
        <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.98}} onClick={onOpen} className="btn-primary inline-flex items-center justify-center rounded-full bg-blush px-8 py-3 text-sm font-semibold text-softText shadow-soft">
          Открыть
        </motion.button>
      </motion.div>
    </motion.section>
  )
}
