'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { revealDown } from '@/lib/animations'

export default function Images() {
  const ref1 = useRef(null)
  const ref2 = useRef(null)
  const inView1 = useInView(ref1, { once: true, margin: '-8%' })
  const inView2 = useInView(ref2, { once: true, margin: '-8%' })

  return (
    <section className="grid grid-cols-2 gap-0">
      <div ref={ref1} className="overflow-hidden">
        <motion.div
          variants={revealDown}
          initial="hidden"
          animate={inView1 ? 'visible' : 'hidden'}
          className="relative w-full aspect-[4/3]"
        >
          <Image
            src="/images/img7.jpg"
            alt="Тактика — объекты"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>

      <div ref={ref2} className="overflow-hidden">
        <motion.div
          variants={revealDown}
          initial="hidden"
          animate={inView2 ? 'visible' : 'hidden'}
          transition={{ delay: 0.15 }}
          className="relative w-full aspect-[4/3]"
        >
          <Image
            src="/images/img10.jpg"
            alt="Тактика — недвижимость"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}
