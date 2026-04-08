'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/animations'

const TABS = [
  { id: 'buy', label: 'Купить' },
  { id: 'invest', label: 'Инвестировать' },
  { id: 'select', label: 'Подобрать' },
  { id: 'consult', label: 'Консультация' },
]

interface ContactFormProps {
  onSuccess: () => void
  dark?: boolean
}

export default function ContactForm({ onSuccess, dark = false }: ContactFormProps) {
  const [activeTab, setActiveTab] = useState('buy')
  const [agreed1, setAgreed1] = useState(true)
  const [agreed2, setAgreed2] = useState(false)

  const borderColor = dark ? 'border-white/20' : 'border-[#c5caca]'
  const textColor = dark ? 'text-white' : 'text-[#0f0f0f]'
  const placeholderColor = dark ? 'placeholder:text-white/40' : 'placeholder:text-[#909497]'
  const tabBg = dark ? 'bg-white/10' : 'bg-[#f0f0f0]'
  const inputBg = 'bg-transparent'

  return (
    <div className={`w-full ${textColor}`}>
      {/* Tabs */}
      <div className={`flex border-b ${borderColor} mb-8`}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3.5 text-sm font-body transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? dark
                  ? 'text-white border-b-2 border-white -mb-px'
                  : 'text-[#0f0f0f] border-b-2 border-[#0f0f0f] -mb-px'
                : dark
                ? 'text-white/50 hover:text-white/80'
                : 'text-[#909497] hover:text-[#0f0f0f]'
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full border transition-all duration-200 ${
                activeTab === tab.id
                  ? dark
                    ? 'bg-white border-white'
                    : 'bg-[#0f0f0f] border-[#0f0f0f]'
                  : dark
                  ? 'border-white/40'
                  : 'border-[#909497]'
              }`}
            />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="space-y-6 mb-8">
        <div>
          <input
            type="text"
            placeholder="ФИО"
            className={`w-full ${inputBg} border-b ${borderColor} pb-3 text-sm font-body outline-none focus:border-current transition-colors duration-200 ${placeholderColor}`}
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <input
            type="email"
            placeholder="E-mail"
            className={`${inputBg} border-b ${borderColor} pb-3 text-sm font-body outline-none focus:border-current transition-colors duration-200 ${placeholderColor}`}
          />
          <input
            type="tel"
            placeholder="Телефон"
            className={`${inputBg} border-b ${borderColor} pb-3 text-sm font-body outline-none focus:border-current transition-colors duration-200 ${placeholderColor}`}
          />
        </div>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3 mb-8">
        <label className="flex items-start gap-3 cursor-pointer">
          <div
            onClick={() => setAgreed1(!agreed1)}
            className={`w-4 h-4 mt-0.5 shrink-0 border transition-all duration-200 flex items-center justify-center cursor-pointer ${
              agreed1
                ? dark
                  ? 'bg-white border-white'
                  : 'bg-[#0f0f0f] border-[#0f0f0f]'
                : dark
                ? 'border-white/40'
                : 'border-[#909497]'
            }`}
          >
            {agreed1 && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke={dark ? '#0f0f0f' : 'white'}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <span className={`text-xs font-body leading-relaxed ${dark ? 'text-white/60' : 'text-[#6e7377]'}`}>
            Я ознакомлен(-а) с{' '}
            <span className="underline cursor-pointer">Политикой в отношении обработки персональных данных</span>
            {' '}и даю своё{' '}
            <span className="underline cursor-pointer">согласие на обработку персональных данных.</span>
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <div
            onClick={() => setAgreed2(!agreed2)}
            className={`w-4 h-4 mt-0.5 shrink-0 border transition-all duration-200 flex items-center justify-center cursor-pointer ${
              agreed2
                ? dark
                  ? 'bg-white border-white'
                  : 'bg-[#0f0f0f] border-[#0f0f0f]'
                : dark
                ? 'border-white/40'
                : 'border-[#c5caca]'
            }`}
          >
            {agreed2 && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke={dark ? '#0f0f0f' : 'white'}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <span className={`text-xs font-body leading-relaxed ${dark ? 'text-white/60' : 'text-[#6e7377]'}`}>
            Даю своё согласие на получение рекламных материалов.
          </span>
        </label>
      </div>

      {/* Submit */}
      <button
        onClick={onSuccess}
        className={`w-full py-4 text-sm font-body tracking-wider transition-all duration-300 cursor-pointer ${
          dark
            ? 'bg-white text-[#0f0f0f] hover:bg-white/90'
            : 'bg-[#0f0f0f] text-white hover:bg-[#232323]'
        }`}
      >
        [→] Отправить
      </button>
    </div>
  )
}
