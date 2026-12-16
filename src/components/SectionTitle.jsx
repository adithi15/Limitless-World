import { motion } from 'framer-motion'
import { inView, ease } from '../lib/motion'

// "Top <span>Tour Packages</span>" style heading, scroll pe animate hota hai
export default function SectionTitle({ plain, accent, after = '', sub, children }) {
  return (
    <motion.div className="spe-title" initial="hidden" whileInView="show" viewport={inView.viewport}
      variants={{ show: { transition: { staggerChildren: 0.15 } } }}>
      <motion.h2 variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}>
        {plain}{' '}
        <motion.span
          className="accent"
          variants={{ hidden: { opacity: 0, scale: 0.7 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 180, damping: 12 } } }}
        >
          {accent}
        </motion.span>
        {after}
      </motion.h2>
      <div className="title-line">
        <motion.i variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6 } } }} style={{ originX: 1 }} />
        <motion.b variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 300 } } }} />
        <motion.i variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6 } } }} style={{ originX: 0 }} />
      </div>
      {children}
      {sub && (
        <motion.p className="spe-sub" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
          {sub}
        </motion.p>
      )}
    </motion.div>
  )
}
