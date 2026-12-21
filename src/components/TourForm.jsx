import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const range = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+']

const empty = {
  website: '', // honeypot (bots ke liye chhupa field)
  name: '', email: '', phone: '', days: '', date: '', origin: '', destination: '',
  hotel: '', adults: '', child6: '', child12: '', minBudget: '', maxBudget: '',
}

// Same form home page ke enquiry section aur "Customize your Tour" popup dono mein use hota hai.
export default function TourForm({ onDone }) {
  const [f, setF] = useState(empty)
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (f.website) return // bot ne hidden field bhara -> ignore
    // Saari values trim + length limit (sanitize). React khud HTML escape karta hai.
    const clean = Object.fromEntries(
      Object.entries(f).filter(([k]) => k !== 'website').map(([k, v]) => [k, String(v).trim().slice(0, 200)])
    )
    // TODO: yahan apna form/email service connect karo (Formspree / EmailJS / Web3Forms)
    //       aur `clean` bhejo. Koi secret API key frontend code mein mat daalna.
    void clean
    setSent(true)
    setF(empty)
    setTimeout(() => { setSent(false); onDone && onDone() }, 2500)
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
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <div className="frow">
        <input required maxLength={80} autoComplete="name" placeholder="Name *" value={f.name} onChange={set('name')} />
        <input required maxLength={120} type="email" autoComplete="email" placeholder="Email *" value={f.email} onChange={set('email')} />
      </div>
      <div className="frow">
        <input required type="tel" maxLength={14} autoComplete="tel" pattern="[0-9+ ]{10,14}" placeholder="Contact No *" value={f.phone} onChange={set('phone')} />
        <input type="number" min="1" max="60" placeholder="No of days" value={f.days} onChange={set('days')} />
      </div>
      <div className="frow one">
        <input type="text" placeholder="Departure Date" value={f.date}
          onFocus={(e) => (e.target.type = 'date')}
          onBlur={(e) => !e.target.value && (e.target.type = 'text')}
          onChange={set('date')} />
      </div>
      <div className="frow">
        <input maxLength={60} placeholder="Select Origin City" value={f.origin} onChange={set('origin')} />
        <input maxLength={60} placeholder="Select Destination City" value={f.destination} onChange={set('destination')} />
      </div>
      <div className="frow">
        <select value={f.hotel} onChange={set('hotel')}>
          <option value="">Select Hotel Category</option>
          <option>3 Star</option><option>4 Star</option><option>5 Star</option>
        </select>
        <select value={f.adults} onChange={set('adults')}>
          <option value="">No of adults (+12 years)</option>
          {range.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="frow">
        <select value={f.child6} onChange={set('child6')}>
          <option value="">No of Childrens (0-6 Years)</option>
          {range.map((n) => <option key={n}>{n}</option>)}
        </select>
        <select value={f.child12} onChange={set('child12')}>
          <option value="">No of Childrens (0-12 Years)</option>
          {range.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="frow">
        <select value={f.minBudget} onChange={set('minBudget')}>
          <option value="">Min Budget</option>
          <option>₹10,000</option><option>₹50,000</option><option>₹1,00,000</option><option>₹1,50,000</option>
        </select>
        <select value={f.maxBudget} onChange={set('maxBudget')}>
          <option value="">Max Budget</option>
          <option>₹50,000</option><option>₹1,00,000</option><option>₹1,50,000</option>
          <option>₹2,00,000</option><option>More than ₹2,00,000</option>
        </select>
      </div>
      <motion.button
        type="submit"
        className="submit-btn"
        whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(240,138,36,.45)' }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="shine" />
        Submit
      </motion.button>
    </form>
  )
}
