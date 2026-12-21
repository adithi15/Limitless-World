import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { brand } from '../data'

// Enquiry email Web3Forms se jaata hai (access key data.js mein: brand.web3formsKey)
const FORM_ENDPOINT = 'https://api.web3forms.com/submit'

const LABELS = {
  name: 'Name', email: 'Email', phone: 'Contact No', days: 'No of days', date: 'Departure Date',
  origin: 'Origin City', destination: 'Destination', hotel: 'Hotel Category', adults: 'Adults (12+)',
  child6: 'Children (0-6)', child12: 'Children (0-12)', minBudget: 'Min Budget', maxBudget: 'Max Budget',
}

const range = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+']

const empty = {
  website: '', // honeypot (bots ke liye chhupa field)
  name: '', email: '', phone: '', days: '', date: '', origin: '', destination: '',
  hotel: '', adults: '', child6: '', child12: '', minBudget: '', maxBudget: '',
}

// Same form home page ke enquiry section aur "Customize your Tour" popup dono mein use hota hai.
export default function TourForm({ onDone, destination = '' }) {
  const [f, setF] = useState({ ...empty, destination })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    if (f.website) return // bot ne hidden field bhara -> ignore
    // Saari values trim + length limit (sanitize). React khud HTML escape karta hai.
    const clean = Object.fromEntries(
      Object.entries(f).filter(([k]) => k !== 'website').map(([k, v]) => [k, String(v).trim().slice(0, 200)])
    )
    const body = {
      access_key: brand.web3formsKey,
      subject: `New enquiry: ${clean.destination || 'Holiday'} - ${clean.name}`,
      from_name: `${brand.name} Website`,
      replyto: clean.email,
      Page: typeof window !== 'undefined' ? window.location.href : '',
    }
    for (const [k, label] of Object.entries(LABELS)) if (clean[k]) body[label] = clean[k]

    setSending(true); setError('')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success !== true) throw new Error(data.message || 'Failed')
      setSent(true)
      setF({ ...empty, destination })
      setTimeout(() => { setSent(false); onDone && onDone() }, 2500)
    } catch {
      setError(`Sorry, could not send. Please call ${brand.phone} or WhatsApp us.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="tour-form" onSubmit={submit}>
      <AnimatePresence>
        {sent && (
          <motion.div
            className="succ-mess"
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
          >
            ✓ Thank you for contacting us we will get back to you soon.
          </motion.div>
        )}
      </AnimatePresence>
      {error && <div className="err-mess" role="alert">{error}</div>}
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <div className="frow">
        <input required maxLength={80} autoComplete="name" aria-label="Name" placeholder="Name *" value={f.name} onChange={set('name')} />
        <input required maxLength={120} type="email" autoComplete="email" aria-label="Email" placeholder="Email *" value={f.email} onChange={set('email')} />
      </div>
      <div className="frow">
        <input required type="tel" maxLength={14} autoComplete="tel" pattern="[0-9+ ]{10,14}" aria-label="Contact number" placeholder="Contact No *" value={f.phone} onChange={set('phone')} />
        <input type="number" min="1" max="60" aria-label="Number of days" placeholder="No of days" value={f.days} onChange={set('days')} />
      </div>
      <div className="frow one">
        <input type="text" aria-label="Departure date" placeholder="Departure Date" value={f.date}
          onFocus={(e) => (e.target.type = 'date')}
          onBlur={(e) => !e.target.value && (e.target.type = 'text')}
          onChange={set('date')} />
      </div>
      <div className="frow">
        <input maxLength={60} aria-label="Origin city" placeholder="Select Origin City" value={f.origin} onChange={set('origin')} />
        <input maxLength={60} aria-label="Destination city" placeholder="Select Destination City" value={f.destination} onChange={set('destination')} />
      </div>
      <div className="frow">
        <select aria-label="Hotel category" value={f.hotel} onChange={set('hotel')}>
          <option value="">Select Hotel Category</option>
          <option>3 Star</option><option>4 Star</option><option>5 Star</option>
        </select>
        <select aria-label="Number of adults" value={f.adults} onChange={set('adults')}>
          <option value="">No of adults (+12 years)</option>
          {range.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="frow">
        <select aria-label="Children 0-6 years" value={f.child6} onChange={set('child6')}>
          <option value="">No of Childrens (0-6 Years)</option>
          {range.map((n) => <option key={n}>{n}</option>)}
        </select>
        <select aria-label="Children 0-12 years" value={f.child12} onChange={set('child12')}>
          <option value="">No of Childrens (0-12 Years)</option>
          {range.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="frow">
        <select aria-label="Minimum budget" value={f.minBudget} onChange={set('minBudget')}>
          <option value="">Min Budget</option>
          <option>₹10,000</option><option>₹50,000</option><option>₹1,00,000</option><option>₹1,50,000</option>
        </select>
        <select aria-label="Maximum budget" value={f.maxBudget} onChange={set('maxBudget')}>
          <option value="">Max Budget</option>
          <option>₹50,000</option><option>₹1,00,000</option><option>₹1,50,000</option>
          <option>₹2,00,000</option><option>More than ₹2,00,000</option>
        </select>
      </div>
      <motion.button
        type="submit"
        disabled={sending}
        className="submit-btn"
        whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(240,138,36,.45)' }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="shine" />
        {sending ? 'Sending...' : 'Submit'}
      </motion.button>
    </form>
  )
}
