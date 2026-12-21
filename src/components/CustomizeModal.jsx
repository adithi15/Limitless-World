import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { brand } from '../data'
import TourForm from './TourForm'

export default function CustomizeModal({ open, onClose, destination = '' }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => document.removeEventListener('keydown', esc)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 60, scale: 0.9, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            style={{ transformPerspective: 1000 }}
          >
            <motion.button className="modal-close" onClick={onClose} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              Close X
            </motion.button>
            <motion.h4 className="modal-title" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              Customize your <span>Tour</span>
            </motion.h4>
            <motion.p className="modal-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
              Welcome to {brand.name} &amp; Holidays 😊<br />
              We look forward to serve you from our heart{' '}
              <motion.span className="heart" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>❤</motion.span>
            </motion.p>
            <TourForm key={destination} destination={destination} onDone={onClose} animated />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
