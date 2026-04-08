'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { revealDown, fadeUp, stagger } from '@/lib/animations'

const FAQ_ITEMS = [
  {
    q: 'Почему вам доверять?',
    a: 'Агентство новое. Брокеры — нет. 5 лет опыта, 100+ сделок. Мы не продаём то, что есть — мы ищем то, что нужно вам.',
  },
  {
    q: 'Почему не обратиться к застройщику напрямую?',
    a: 'Застройщик продаёт только свои объекты и в своих интересах. Мы работаем на вас: независимо оцениваем рынок, ведём переговоры о цене и проверяем документы до сделки.',
  },
  {
    q: 'Как долго длится сделка?',
    a: 'Стандартная сделка — 4–8 недель от первого брифинга до подписания. Срочные — ускоряем за счёт параллельной работы по нескольким направлениям.',
  },
]

interface FAQProps {
  onContactClick: () => void
}

export default function FAQ({ onContactClick }: FAQProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const ctaRef = useRef(null)
  const ctaInView = useInView(ctaRef, { once: true, margin: '-8%' })

  return (
    <section className="bg-white px-8 pt-20 pb-20">
      <div className="grid grid-cols-2 gap-16">
        {/* Left — empty by design */}
        <div />

        {/* Right — FAQ + CTA */}
        <div ref={ref}>
          {/* Heading */}
          <div className="overflow-hidden mb-10">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-heading font-black text-[22px] uppercase"
            >
              Почему Тактика?
            </motion.h2>
          </div>

          {/* Accordion */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="divide-y divide-[#e8e8e8] mb-16"
          >
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={i} item={item} />
            ))}
          </motion.div>

          {/* CTA */}
          <div ref={ctaRef}>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={ctaInView ? 'visible' : 'hidden'}
            >
              <motion.h3
                variants={fadeUp}
                className="font-heading font-black text-xl uppercase leading-tight mb-3"
              >
                Расскажите, что ищете — покажем варианты.
              </motion.h3>
              <motion.p variants={fadeUp} className="font-body text-sm text-[#909497] mb-6">
                Расскажите, что нужно. Остальное — за нами.
              </motion.p>
              <motion.button
                variants={fadeUp}
                onClick={onContactClick}
                className="border border-[#0f0f0f] text-[#0f0f0f] text-sm px-5 py-2.5 font-body hover:bg-[#0f0f0f] hover:text-white transition-all duration-300 cursor-pointer"
              >
                [+] Получить консультацию
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div variants={fadeUp} className="py-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left cursor-pointer group"
      >
        <span className="font-body text-sm text-[#0f0f0f] group-hover:text-[#232323] transition-colors">
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-[#909497] ml-4 shrink-0"
        >
          ∨
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-[#6e7377] leading-relaxed pt-3">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
