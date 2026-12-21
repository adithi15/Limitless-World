import { motion } from 'framer-motion'
import { FiArrowRight, FiMapPin } from 'react-icons/fi'
import { popularTours, formatPrice } from '../data'
import ImageBox from './ImageBox'
import SectionTitle from './SectionTitle'
import { useGo, packageUrl } from '../lib/router'

export default function PopularTours() {
  const go = useGo()
  return (
    <section className="popular">
      {/* moving background shapes */}
      <motion.span className="pop-shape s1" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} />
      <motion.span className="pop-shape s2" animate={{ y: [0, -30, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />

      <div className="container">
        <SectionTitle plain="Popular" accent="Tours" after=" in this month" />
        <div className="popular-grid">
          {popularTours.map((t, i) => (
            <motion.div
              className="place"
              key={t.title}
              initial={{ opacity: 0, x: i % 2 ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover="hover"
            >
              <div className="place-img-wrap">
                <motion.div variants={{ hover: { scale: 1.1 } }} transition={{ duration: 0.6 }} style={{ height: '100%' }}>
                  <ImageBox src={t.image} alt={t.title} className="place-img" small />
                </motion.div>
                <motion.span className="place-price-tag" variants={{ hover: { scale: 1.08, rotate: -3 } }}>
                  {formatPrice(t.price)}
                </motion.span>
              </div>
              <div className="place-body">
                <h3><a href={packageUrl(t)} onClick={go(packageUrl(t))}>{t.title}</a></h3>
                <p><FiMapPin /> {t.route}</p>
                <p className="place-from">Package Starting from <strong>{formatPrice(t.price)}</strong></p>
                <motion.a className="link-btn" href={packageUrl(t)} onClick={go(packageUrl(t))} whileTap={{ scale: 0.94 }}>
                  Book Now <motion.span className="btn-arrow" variants={{ hover: { x: 5 } }}><FiArrowRight /></motion.span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
