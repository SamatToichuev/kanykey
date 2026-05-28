import { motion } from 'framer-motion'
import Particles from './Particles'

export default function QuoteSection(){
  return (
    <section className="min-h-screen relative flex items-center justify-center py-20 px-6">
      <Particles />
      <div className="absolute inset-0 bg-white/55" />
      <motion.div initial={{opacity:0, y:24}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.9}} className="section-card relative z-10 max-w-3xl p-10 sm:p-14 rounded-[32px]">
        <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-softText leading-relaxed">Иногда встреча — это тихое начало истории. Люди становятся важными не потому, что они были нужны, а потому что остались в мыслях и сердце, словно образ, который хочется хранить тихо и нежно.</p>
      </motion.div>
    </section>
  )
}
