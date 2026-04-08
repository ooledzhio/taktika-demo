'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { fadeUp, fadeIn, stagger, revealDown } from '@/lib/animations'
import ContactForm from '@/components/ui/ContactForm'

const CARDS = [
  {
    num: '(01)',
    title: 'Жилая\nнедвижимость',
    desc: '↪ Квартиры, дома, апартаменты. Найдём, проверим и доведём сделку до конца. Без сюрпризов после подписания.',
  },
  {
    num: '(02)',
    title: 'Коммерческая\nнедвижимость',
    desc: '↪ Офисы, склады, торговые помещения. Подбираем под задачи бизнеса, а не из того, что есть на рынке.',
  },
  {
    num: '(03)',
    title: 'Земельные\nучастки',
    desc: '↪ Под строительство, сельхоз или коммерцию. Разберёмся с документами и реальной рыночной стоимостью.',
  },
  {
    num: '(04)',
    title: 'Инвестиционные\nобъекты',
    desc: '↪ Арендный бизнес, готовые активы и объекты для перепродажи. Оцениваем доходность до сделки.',
  },
]

interface RequestFormatProps {
  onSuccess: () => void
}

export default function RequestFormat({ onSuccess }: RequestFormatProps) {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-8%' })

  const formRef = useRef(null)
  const formInView = useInView(formRef, { once: true, margin: '-8%' })

  return (
    <section className="bg-[#f0f0f0] pt-20 pb-20">
      {/* Heading */}
      <div ref={headingRef} className="px-8 mb-12">
        <div className="overflow-hidden">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate={headingInView ? 'visible' : 'hidden'}
            className="font-heading font-black text-[28px] uppercase leading-tight"
          >
            Приходите с любым запросом — мы разберёмся.
          </motion.h2>
        </div>
      </div>

      {/* Horizontal scroll cards */}
      <div className="overflow-x-auto scrollbar-hide mb-16 px-8">
        <div className="flex gap-0 min-w-max">
          {CARDS.map((card, i) => (
            <Card key={card.num} card={card} index={i} />
          ))}
        </div>
      </div>

      {/* Inline form */}
      <div ref={formRef} className="px-8">
        <motion.div
          variants={revealDown}
          initial="hidden"
          animate={formInView ? 'visible' : 'hidden'}
          className="bg-white p-10"
        >
          <ContactForm onSuccess={onSuccess} />
        </motion.div>
      </div>
    </section>
  )
}

function Card({ card, index }: { card: (typeof CARDS)[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <motion.div
      ref={ref}
      variants={fadeIn}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.1 }}
      style={{ y: inView ? 0 : 20 }}
      className="w-[340px] border border-[#e8e8e8] bg-white p-6 flex flex-col justify-between min-h-[260px] hover:bg-[#f8f8f8] transition-colors duration-300"
    >
      <div>
        <div className="flex items-start justify-between mb-4">
          <span className="font-body text-xs text-[#909497]">{card.num}</span>
          <span className="w-2 h-2 rounded-full bg-[#0f0f0f] mt-1" />
        </div>
        <h3 className="font-heading font-black text-lg uppercase leading-tight whitespace-pre-line">
          {card.title}
        </h3>
      </div>
      <p className="font-body text-xs text-[#6e7377] leading-relaxed mt-6">{card.desc}</p>
    </motion.div>
  )
}
