import { useEffect } from 'react'
import { brand } from '../data'
import TourForm from './TourForm'

export default function CustomizeModal({ open, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => document.removeEventListener('keydown', esc)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>Close X</button>
        <h4 className="modal-title">Customize your <span>Tour</span></h4>
        <p className="modal-sub">
          Welcome to {brand.name} Holidays 😊<br />
          We look forward to serve you from our heart <span className="heart">❤</span>
        </p>
        <TourForm onDone={onClose} />
      </div>
    </div>
  )
}
