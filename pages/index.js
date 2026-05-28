import Head from 'next/head'
import { useRef } from 'react'
import Hero from '../components/Hero'
import PersonalSection from '../components/PersonalSection'
import FinalSection from '../components/FinalSection'

export default function Home(){
  const secondRef = useRef(null)

  const handleOpen = ()=>{
    secondRef.current?.scrollIntoView({behavior:'smooth', block:'start'})
  }

  return (
    <>
      <Head>
        <title>Для Каныкей</title>
        <meta name="description" content="Нежное приглашение на свидание в формате cinematic landing page." />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <main className="min-h-screen text-softText">
        <Hero onOpen={handleOpen} />
        <div ref={secondRef}>
          <PersonalSection />
          <FinalSection />
        </div>
      </main>
    </>
  )
}
