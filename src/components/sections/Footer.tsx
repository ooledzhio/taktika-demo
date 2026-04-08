'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/animations'

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <footer className="bg-[#0f0f0f] text-white px-8 pt-16 pb-8">
      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Top row */}
        <div className="grid grid-cols-3 gap-8 pb-12 border-b border-white/10">
          <motion.div variants={fadeUp}>
            <span className="font-heading font-black text-base tracking-[0.15em] uppercase">
              Тактика
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-1">
            <a
              href="mailto:hello@taktika.com"
              className="block font-heading font-black text-base uppercase tracking-wide hover:text-white/70 transition-colors"
            >
              hello@taktika.com
            </a>
            <a
              href="tel:+79999999999"
              className="block font-heading font-black text-base uppercase tracking-wide hover:text-white/70 transition-colors"
            >
              +7 999 999-99-99
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-6">
            <a href="#" className="font-body text-sm text-white/60 hover:text-white transition-colors uppercase tracking-wider">
              Telegram
            </a>
            <a href="#" className="font-body text-sm text-white/60 hover:text-white transition-colors uppercase tracking-wider">
              WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Bottom row */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-between pt-6 text-xs font-body text-white/40"
        >
          <span>© «Тактика», 2026</span>
          <a href="#" className="hover:text-white/70 transition-colors">
            Политика конфиденциальности
          </a>
          <span>Created by Fancy Solutions</span>
        </motion.div>
      </motion.div>
    </footer>
  )
}
