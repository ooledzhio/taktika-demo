'use client'

import { motion, AnimatePresence } from 'framer-motion'
import ContactForm from './ContactForm'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function Modal({ isOpen, onClose }: ModalProps) {
  const handleSuccess = () => {
    // switch to success state handled inside
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[100]"
            style={{ backgroundColor: 'rgba(15,15,15,0.7)', backdropFilter: 'blur(4px)' }}
          />

          {/* Modal card */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-8">
            <motion.div
              initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
              animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
              exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="bg-white w-full max-w-2xl p-10 relative"
            >
              <ModalContent onClose={onClose} />
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

function ModalContent({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)

  return submitted ? (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-16"
    >
      <div className="w-14 h-14 rounded-full bg-[#0f0f0f] flex items-center justify-center mb-6">
        <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
          <path
            d="M1.5 9L7.5 15L20.5 1.5"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="font-heading font-black text-xl uppercase tracking-wide mb-2">
        Заявка принята.
      </h3>
      <p className="font-body text-sm text-[#909497]">Свяжемся сегодня</p>
    </motion.div>
  ) : (
    <ContactForm onSuccess={() => setSubmitted(true)} />
  )
}

// Need useState in ModalContent
import { useState } from 'react'
