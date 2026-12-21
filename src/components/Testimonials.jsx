import { motion } from 'framer-motion'
import { FaStar, FaGoogle, FaQuoteLeft } from 'react-icons/fa'
import { testimonials, googleRating } from '../data'
import SectionTitle from './SectionTitle'
import { inView } from '../lib/motion'

const Stars = ({ n = 5 }) => (
  <span className="t-stars" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => <FaStar key={i} className={i < n ? 'on' : ''} />)}
  </span>
)

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()

// Asli Google reviews - "What our travellers say"
export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <SectionTitle plain="What Our" accent="Travellers" after=" Say" />

        <motion.a
          className="g-summary"
          href={googleRating.url}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView.viewport}
        >
          <FaGoogle className="g-logo" />
          <b>{googleRating.rating}</b>
          <Stars n={5} />
          <span>{googleRating.count} Google reviews</span>
        </motion.a>

        <div className="t-grid">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              className="t-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <FaQuoteLeft className="t-quote" />
              <Stars n={5} />
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <span className="t-avatar">{initials(t.name)}</span>
                <span>
                  <b>{t.name}</b>
                  <small><FaGoogle /> Google review · {t.when}</small>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
