'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface HeroProps {
  onModalOpen: () => void
}

export default function Hero({ onModalOpen }: HeroProps) {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background image reveals top to bottom */}
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      >
        <Image
          src="/images/img5.jpg"
          alt="Тактика — брокерское агентство"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />
      </motion.div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-8 pb-10">
        {/* Heading + descriptor */}
        <div className="max-w-lg">
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="font-heading font-black text-[52px] leading-[1.05] text-white uppercase"
            >
              Брокер, который доводит сделки до конца.
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.85, ease: [0.76, 0, 0.24, 1] }}
              className="font-body text-sm text-white/75 leading-relaxed"
            >
              Мы — Тактика, брокерское агентство.<br />
              Работаем с жилой и коммерческой недвижимостью,<br />
              а также с земельными участками. Для частных покупателей,<br />
              инвесторов и компаний.
            </motion.p>
          </div>
        </div>

        {/* CTA buttons — reveal bottom to top */}
        <div className="flex gap-3">
          <motion.button
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.76, 0, 0.24, 1] }}
            onClick={onModalOpen}
            className="border border-white/40 text-white text-sm px-6 py-3 font-body hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            [→] Купить
          </motion.button>
          <motion.button
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.0, ease: [0.76, 0, 0.24, 1] }}
            onClick={onModalOpen}
            className="border border-white/40 text-white text-sm px-6 py-3 font-body hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            [→] Продать
          </motion.button>
        </div>
      </div>
    </section>
  )
}
