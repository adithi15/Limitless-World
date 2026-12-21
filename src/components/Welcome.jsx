import { motion } from 'framer-motion'
import { FaPlane, FaShieldAlt, FaHeadphones } from 'react-icons/fa'
import { brand, features } from '../data'
import TopPackages from './TopPackages'
import SectionTitle from './SectionTitle'
import { stagger, inView } from '../lib/motion'

const icons = { plane: FaPlane, shield: FaShieldAlt, headset: FaHeadphones }

export default function Welcome() {
  return (
    <section className="welcome-bg">
      <motion.div
        className="container welcome-box"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.8 }}
      >
        <SectionTitle plain="Welcome to" accent={brand.name}>
          <motion.p className="spe-h5" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
            {brand.name} &amp; Holidays is a Mumbai-based tour operator in Dahisar West, planning
            holidays, honeymoons, educational tours and industrial visits across India and abroad
          </motion.p>
        </SectionTitle>

        <motion.ul className="features" variants={stagger(0.18)} {...inView}>
          {features.map((f) => {
            const Icon = icons[f.icon]
            return (
              <motion.li
                key={f.title}
                variants={{ hidden: { opacity: 0, y: 50, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } } }}
              >
                <motion.div className="feature-card" whileHover="hover" initial="rest" animate="rest">
                  <motion.div
                    className="feature-icon"
                    variants={{ rest: { rotateY: 0, scale: 1 }, hover: { rotateY: 360, scale: 1.1, transition: { duration: 0.6 } } }}
                  >
                    <Icon />
                  </motion.div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <motion.span className="feature-bar" variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }} />
                </motion.div>
              </motion.li>
            )
          })}
        </motion.ul>

        <TopPackages />
      </motion.div>
    </section>
  )
}
