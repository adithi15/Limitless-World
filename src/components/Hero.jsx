import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiSearch } from 'react-icons/fi'
import { heroImage, heroStats } from '../data'
import { ease } from '../lib/motion'
import { useGo } from '../lib/router'

export default function Hero() {
  const go = useGo()
  const ref = useRef(null)
  const [q, setQ] = useState('')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const search = (e) => {
    e.preventDefault()
    // TODO: search page ready ho to yahan query bhejo. Abhi packages section pe le jaata hai.
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={ref} className="hero">
      {/* Background photo (parallax + slow zoom-in) */}
      <motion.div
        className={`hero-bg ${heroImage ? '' : 'hero-empty'}`}
        style={{ y: bgY, ...(heroImage ? { backgroundImage: `url(${heroImage})` } : {}) }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease }}
      />

      <div className="container hero-content">
        <div className="hero-top">
          <motion.h1
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            Plan Your Travel Now!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.55 }}
          >
            Experience the various exciting tour and travel packages
          </motion.p>

          <motion.form
            className="hero-search"
            onSubmit={search}
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.8 }}
          >
            <div className="hs-input">
              <FiSearch />
              <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search destination" />
            </div>
            <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Search
            </motion.button>
          </motion.form>
        </div>

        <motion.ul
          className="hero-stats"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } } }}
        >
          {heroStats.map((s) => (
            <motion.li
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 60 },
                show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 150, damping: 15 } },
              }}
            >
              <motion.a href={s.href} onClick={go(s.href)} whileHover={{ y: -8 }} whileTap={{ scale: 0.96 }}>
                <motion.img src={s.icon} alt="" whileHover={{ scale: 1.15, rotate: -6 }} />
                <span>{s.label}</span>
              </motion.a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
