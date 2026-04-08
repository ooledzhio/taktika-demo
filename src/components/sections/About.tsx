'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { revealDown, fadeUp, stagger } from '@/lib/animations'

interface AboutProps {
  onContactClick: () => void
}

export default function About({ onContactClick }: AboutProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const imgRef = useRef(null)
  const imgInView = useInView(imgRef, { once: true, margin: '-8%' })

  return (
    <section ref={ref} className="bg-[#0f0f0f] text-white px-8 pt-20 pb-16">
      <div className="grid grid-cols-2 gap-12 min-h-[600px]">
        {/* Left column */}
        <div className="flex flex-col justify-between">
          <div className="overflow-hidden">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-heading font-black text-[32px] leading-[1.1] uppercase"
            >
              Тактика — брокерское агентство с простой идеей: сделки с недвижимостью{' '}
              <span className="text-[#6e7377]">не должны быть стрессом.</span>
            </motion.h2>
          </div>

          {/* Image */}
          <div ref={imgRef} className="mt-10 overflow-hidden">
            <motion.div
              variants={revealDown}
              initial="hidden"
              animate={imgInView ? 'visible' : 'hidden'}
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/img9.jpg"
                alt="Тактика"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col justify-between py-2">
          <div>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-4 mb-10"
            >
              <motion.p variants={fadeUp} className="font-body text-sm text-white/70 leading-relaxed">
                ↪ За плечами каждого из нашей команды годы опыта, и мы знаем наверняка, что стандартных
                решений почти не бывает. Поэтому не работаем по шаблону, а подходим к каждому запросу
                индивидуально.
              </motion.p>
              <motion.p variants={fadeUp} className="font-body text-sm text-white/70 leading-relaxed">
                Наш принцип работы: меньше громких слов, больше эффективных решений.
              </motion.p>
            </motion.div>

            <div className="border-t border-white/10 pt-10">
              <motion.h3
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                transition={{ delay: 0.3 }}
                className="font-heading font-black text-xl uppercase leading-tight mb-6"
              >
                Подбор, проверка, переговоры и сопровождение{' '}
                <span className="text-[#6e7377]">от первого контакта до ключей.</span>
              </motion.h3>

              <motion.button
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                transition={{ delay: 0.4 }}
                onClick={onContactClick}
                className="border border-white/40 text-white text-sm px-5 py-2.5 font-body hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
              >
                [→] Написать
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
