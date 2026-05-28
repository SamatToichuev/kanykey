import { motion } from 'framer-motion'

export default function PersonalSection(){
  return (
    <section className="py-16 px-6 flex items-center justify-center relative">
      <div className="absolute inset-0 bg-white/70" />
      <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.9}} className="section-card relative z-10 max-w-2xl p-10 rounded-[28px]">
        <p className="font-sans text-lg sm:text-xl text-softText leading-relaxed mb-6">Мне всегда казалось, что красивые люди — это не только про внешность. Иногда это про энергию. Про то, как человек остается у тебя в мыслях даже после коротких разговоров.</p>
        <p className="font-sans text-lg sm:text-xl text-softText">И мне захотелось пригласить тебя на свидание.</p>
      </motion.div>
    </section>
  )
}
