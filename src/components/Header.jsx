import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { FiMenu, FiX, FiMapPin, FiPhone, FiChevronDown } from 'react-icons/fi'
import { brand, menu, menuPackages } from '../data'
import { ease } from '../lib/motion'
import { Link, useRouter } from '../lib/router'

// Menu item click: package hai to uska page, warna Customize form (destination ke saath)
function useMenuClick(onCustomize) {
  const { navigate } = useRouter()
  return (item, after) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    const slug = menuPackages[item]
    if (slug) navigate('/package/' + slug)
    else onCustomize(item)
    after && after()
  }
}
const itemHref = (item) => (menuPackages[item] ? '/package/' + menuPackages[item] : '#')

function DesktopItem({ m, onCustomize }) {
  const [hover, setHover] = useState(false)
  const click = useMenuClick(onCustomize)
  const hasDrop = m.items.length > 0
  return (
    <motion.li
      variants={{ hidden: { opacity: 0, y: -12 }, show: { opacity: 1, y: 0 } }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={hover ? 'active' : ''}
    >
      <a href="#" onClick={hasDrop ? (e) => e.preventDefault() : click(m.title)}>
        {m.title}
        {hasDrop && (
          <motion.span animate={{ rotate: hover ? 180 : 0 }} className="caret-wrap">
            <FiChevronDown className="caret" />
          </motion.span>
        )}
      </a>
      <motion.span className="nav-underline" initial={false} animate={{ scaleX: hover ? 1 : 0 }} transition={{ duration: 0.3, ease }} />
      <AnimatePresence>
        {hasDrop && hover && (
          <motion.div
            className={`dropdown ${m.items.length > 6 ? 'mega' : ''}`}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease }}
          >
            <h4>{m.title}</h4>
            <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.015 } } }}>
              {m.items.map((i) => (
                <motion.li key={i} variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}>
                  <a href={itemHref(i)} onClick={click(i, () => setHover(false))}>{i}</a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

function MobileItem({ m, onNavigate, onCustomize }) {
  const [open, setOpen] = useState(false)
  const click = useMenuClick(onCustomize)
  const hasDrop = m.items.length > 0
  return (
    <motion.li variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
      <a href="#" onClick={hasDrop ? (e) => { e.preventDefault(); setOpen(!open) } : click(m.title, onNavigate)}>
        {m.title}
        {hasDrop && (
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="caret-wrap"><FiChevronDown /></motion.span>
        )}
      </a>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            className="m-sub"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
          >
            {m.items.map((i) => <li key={i}><a href={itemHref(i)} onClick={click(i, onNavigate)}>{i}</a></li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export default function Header({ onCustomize }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      {/* Top contact strip */}
      <motion.div className="topbar" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease }}>
        <div className="container topbar-inner">
          <ul className="topbar-left">
            <li><FiMapPin /> <span>Contact: {brand.address}</span></li>
            <li><FiPhone /> <span>Phone: <a href={`tel:${brand.phoneLink}`}>{brand.phone}</a></span></li>
          </ul>
          <ul className="topbar-right">
            <li><button className="tb-btn tb-customize" onClick={() => onCustomize()}>Customize</button></li>
            <li><a className="tb-btn tb-signin" href="#">Sign In</a></li>
            <li><a className="tb-btn tb-signup" href="#">Sign Up</a></li>
          </ul>
        </div>
      </motion.div>

      {/* Main nav */}
      <motion.header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease, delay: 0.1 }}
      >
        <div className="container navbar-inner">
          <Link to="/" className="logo">
            <motion.img
              src={brand.logo}
              alt={brand.name}
              initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 140, damping: 12, delay: 0.3 }}
              whileHover={{ rotate: 8, scale: 1.08 }}
            />
            <motion.span
              className="logo-text"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {brand.name}
            </motion.span>
          </Link>

          <nav className="main-menu">
            <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } } }}>
              {menu.map((m) => <DesktopItem key={m.title} m={m} onCustomize={onCustomize} />)}
            </motion.ul>
          </nav>

          <motion.button whileTap={{ scale: 0.85 }} className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {open ? <FiX /> : <FiMenu />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.nav
              className="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
            >
              <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}>
                {menu.map((m) => <MobileItem key={m.title} m={m} onNavigate={() => setOpen(false)} onCustomize={onCustomize} />)}
              </motion.ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
