import { motion } from 'framer-motion'
import { FiTag, FiSmile, FiClock, FiCoffee } from 'react-icons/fi'
import { brand, whyBook } from '../data'
import { fadeUp, stagger, inView } from '../lib/motion'

const icons = [FiTag, FiSmile, FiClock, FiCoffee]

export default function WhyBook() {
  return (
    <section id="about" className="container why-book">
      <motion.h2 className="page-title" variants={fadeUp} {...inView}>
        {brand.name.toUpperCase()} - Domestic &amp; International Tour Packages
      </motion.h2>

      <motion.div className="why-head" variants={fadeUp} {...inView}>
        <h3>Why Book With Us?</h3>
        <p>{whyBook.intro}</p>
      </motion.div>

      <motion.div className="why-grid" variants={stagger(0.12)} {...inView}>
        {whyBook.points.map((p, i) => {
          const Icon = icons[i % icons.length]
          return (
            <motion.div
              key={p.title}
              className="why-card"
              variants={{ hidden: { opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }, show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.6 } } }}
              whileHover={{ y: -6 }}
            >
              <motion.span className="why-icon" whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                <Icon />
              </motion.span>
              <div>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
