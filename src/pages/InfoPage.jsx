import { motion } from 'framer-motion'
import { FaCheckCircle, FaQuestionCircle } from 'react-icons/fa'
import { infoPages } from '../infoPages'
import { Link } from '../lib/router'
import { fadeUp, inView } from '../lib/motion'

// About / FAQ / Terms / Privacy / Booking policy pages
export default function InfoPage({ slug }) {
  const pg = infoPages[slug]
  if (!pg) return null
  return (
    <div className="info-page">
      <section className="info-banner">
        <div className="container">
          <p className="crumbs"><Link to="/">Home</Link> <span>/</span> {pg.title}</p>
          <h1>{pg.title}</h1>
        </div>
      </section>
      <section className="container info-body">
        {pg.sections?.map((s, i) => (
          <motion.div key={i} className="info-block" variants={fadeUp} {...inView}>
            {s.h && <h2>{s.h}</h2>}
            {s.p?.map((t, k) => <p key={k}>{t}</p>)}
            {s.list && <ul>{s.list.map((t, k) => <li key={k}><FaCheckCircle /> <span>{t}</span></li>)}</ul>}
          </motion.div>
        ))}
        {pg.faqs && (
          <div className="faq-list">
            {pg.faqs.map(([q, a], i) => (
              <details key={i} className="faq-item" open={i === 0}>
                <summary><FaQuestionCircle /> {q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        )}
        <p className="info-cta">Questions? <Link to="/#enquiry">Send us an enquiry</Link> or call <a href="tel:+919022052346">+91 90220 52346</a>.</p>
      </section>
    </div>
  )
}
