'use client'

import { motion } from 'framer-motion'

const navItems = ['О компании', 'Услуги', 'Как работаем', 'Контакты']

interface HeaderProps {
  onContactClick: () => void
}

export default function Header({ onContactClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
        animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="font-heading font-black text-base tracking-[0.15em] text-white uppercase"
      >
        Тактика
      </motion.div>

      <nav className="flex items-center gap-8">
        {navItems.map((item, i) => (
          <motion.a
            key={item}
            href="#"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.76, 0, 0.24, 1] }}
            className="text-white/75 text-sm hover:text-white transition-colors duration-200 font-body"
          >
            {item}
          </motion.a>
        ))}

        <motion.button
          initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
          animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
          onClick={onContactClick}
          className="border border-white/40 text-white text-sm px-5 py-2.5 font-body hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
        >
          [→] Написать
        </motion.button>
      </nav>
    </header>
  )
}
