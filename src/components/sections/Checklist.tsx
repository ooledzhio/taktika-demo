'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { revealDown, fadeUp, stagger } from '@/lib/animations'

export default function Checklist() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const [agreed, setAgreed] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="bg-[#f0f0f0] px-8 py-20">
      <motion.div
        ref={ref}
        variants={revealDown}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid grid-cols-2 gap-16 items-start"
      >
        {/* Left — heading */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2
            variants={fadeUp}
            className="font-heading font-black text-[26px] uppercase leading-tight"
          >
            Получить чек-лист покупателя:{' '}
            <span className="text-[#909497]">проверьте до подписания</span>
          </motion.h2>
        </motion.div>

        {/* Right — form */}
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <p className="font-heading font-black text-base uppercase">Готово!</p>
            <p className="font-body text-sm text-[#909497]">Чек-лист отправим на почту.</p>
          </motion.div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-4"
          >
            <motion.input
              variants={fadeUp}
              type="email"
              placeholder="E-mail"
              className="w-full bg-transparent border-b border-[#c5caca] pb-3 text-sm font-body outline-none placeholder:text-[#909497] focus:border-[#0f0f0f] transition-colors"
            />

            <motion.label variants={fadeUp} className="flex items-start gap-3 cursor-pointer">
              <div
                onClick={() => setAgreed(!agreed)}
                className={`w-4 h-4 mt-0.5 shrink-0 border transition-all duration-200 flex items-center justify-center cursor-pointer ${
                  agreed ? 'bg-[#0f0f0f] border-[#0f0f0f]' : 'border-[#909497]'
                }`}
              >
                {agreed && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <span className="text-xs font-body text-[#6e7377] leading-relaxed">
                Я ознакомлен(-а) с{' '}
                <span className="underline">Политикой в отношении обработки персональных данных</span>
                {' '}и даю своё{' '}
                <span className="underline">согласие на обработку персональных данных.</span>
              </span>
            </motion.label>

            <motion.button
              variants={fadeUp}
              onClick={() => setSubmitted(true)}
              className="border border-[#0f0f0f] text-[#0f0f0f] text-sm px-5 py-2.5 font-body hover:bg-[#0f0f0f] hover:text-white transition-all duration-300 cursor-pointer"
            >
              [+] Написать
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
