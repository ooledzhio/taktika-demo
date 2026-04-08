'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import RequestFormat from '@/components/sections/RequestFormat'
import Tasks from '@/components/sections/Tasks'
import Images from '@/components/sections/Images'
import FAQ from '@/components/sections/FAQ'
import Checklist from '@/components/sections/Checklist'
import Footer from '@/components/sections/Footer'
import Modal from '@/components/ui/Modal'

export default function Page() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Header onContactClick={() => setModalOpen(true)} />

      <main>
        <Hero onModalOpen={() => setModalOpen(true)} />
        <About onContactClick={() => setModalOpen(true)} />
        <RequestFormat onSuccess={() => setModalOpen(true)} />
        <Tasks />
        <Images />
        <FAQ onContactClick={() => setModalOpen(true)} />
        <Checklist />
      </main>

      <Footer />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
