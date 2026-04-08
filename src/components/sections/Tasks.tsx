'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { revealDown, fadeUp, stagger } from '@/lib/animations'

const TASKS = [
  {
    num: '01',
    title: 'Бриф и анализ задачи',
    desc: 'Формируем план поиска за один рабочий день. Вы не тратите время на варианты, которые изначально не подходят.',
  },
  {
    num: '02',
    title: 'Подбор объектов',
    desc: 'Готовим шорт-лист из 3–7 вариантов с комментариями брокера. Без воды, только то, что реально соответствует запросу.',
  },
  {
    num: '03',
    title: 'Юридическая проверка объекта',
    desc: 'Проверяем объект до того, как вы приняли решение. Никаких скрытых обременений и судебных рисков.',
  },
  {
    num: '04',
    title: 'Переговоры от вашего имени',
    desc: 'Ведём переговоры по цене и условиям от вашего имени и в ваших интересах. Мы знаем, где есть пространство для торга.',
  },
  {
    num: '05',
    title: 'Сопровождение до регистрации',
    desc: 'Остаёмся рядом до последнего шага — до регистрации и передачи документов.',
  },
]

export default function Tasks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  return (
    <section className="bg-white px-8 pt-20 pb-20">
      <div ref={ref}>
        <div className="overflow-hidden mb-12">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-heading font-black text-[28px] uppercase leading-tight"
          >
            Приходите с любым запросом — мы разберёмся.
          </motion.h2>
        </div>

        {/* Task rows */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="divide-y divide-[#e8e8e8]"
        >
          {TASKS.map((task) => (
            <motion.div
              key={task.num}
              variants={fadeUp}
              className="grid grid-cols-[60px_1fr_1fr] gap-8 py-6"
            >
              <span className="font-body text-sm text-[#909497] pt-0.5">{task.num}</span>
              <span className="font-heading font-black text-sm uppercase leading-snug">{task.title}</span>
              <span className="font-body text-sm text-[#6e7377] leading-relaxed">{task.desc}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
