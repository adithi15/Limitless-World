import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiClock, FiArrowRight } from 'react-icons/fi'
import { topPackages, formatPrice } from '../data'
import ImageBox from './ImageBox'
import SectionTitle from './SectionTitle'
import { stagger, inView } from '../lib/motion'
import { useGo, packageUrl } from '../lib/router'

// Mouse ke saath halka 3D tilt hone wala card
function TiltCard({ p, index }) {
  const ref = useRef(null)
  const go = useGo()
  const url = packageUrl(p)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 })

  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const leave = () => { mx.set(0.5); my.set(0.5) }

  return (
    <motion.div
      ref={ref}
      className="pack-card"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={move}
      onMouseLeave={leave}
      variants={{ hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
      whileHover="hover"
    >
      <div className="pack-img-wrap">
        <a href={url} onClick={go(url)}>
          <motion.div variants={{ hover: { scale: 1.1 } }} transition={{ duration: 0.6 }}>
            <ImageBox src={p.image} alt={p.title} className="pack-img" small />
          </motion.div>
        </a>
        <span className="pack-ribbon">{p.duration.split('&')[0].trim()}</span>
        <span className="pack-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="pack-body">
        <h3 className="pack-title"><a href={url} onClick={go(url)}>{p.title}</a></h3>
        <p className="pack-dur"><FiClock /> {p.duration}</p>
        <p className="pack-price">
          Package Starting From <strong>{formatPrice(p.price)}</strong>
        </p>
        <motion.a href={url} onClick={go(url)} className="link-btn" whileTap={{ scale: 0.94 }}>
          Book Now
          <motion.span className="btn-arrow" variants={{ hover: { x: 5 } }}><FiArrowRight /></motion.span>
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function TopPackages() {
  return (
    <div className="top-packages" id="packages">
      <SectionTitle plain="Top" accent="Tour Packages" />
      <motion.div className="pack-grid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
        {topPackages.map((p, i) => <TiltCard key={p.title} p={p} index={i} />)}
      </motion.div>
    </div>
  )
}
