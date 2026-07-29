import Head from 'next/head'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import VideoSection from '../components/VideoSection'

const BIRTHDAY_MONTH = 6 // июль (0-indexed)
const BIRTHDAY_DAY = 30
const PREVIEW_MODE = false

export default function HappyBirthday() {
  const [isBirthday, setIsBirthday] = useState(PREVIEW_MODE)

  useEffect(() => {
    if (PREVIEW_MODE) return
    const now = new Date()
    setIsBirthday(now.getMonth() === BIRTHDAY_MONTH && now.getDate() === BIRTHDAY_DAY)
  }, [])

  return (
    <>
      <Head>
        <title>С Днём Рождения, Каныкей</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <main className="min-h-screen text-softText flex items-center justify-center px-6">
        {isBirthday ? (
          <VideoSection />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="section-card max-w-md w-full p-10 text-center rounded-[32px]"
          >
            <p className="text-3xl mb-4">🌸</p>
            <p className="font-serif text-xl text-softText">Ещё не время</p>
            <p className="text-sm text-muted mt-2">Загляни сюда 30 июля</p>
          </motion.div>
        )}
      </main>
    </>
  )
}
