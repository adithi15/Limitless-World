import { motion } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import { brand, footerLinks, socials } from '../data'
import { footerRoutes } from '../infoPages'
import { useGo } from '../lib/router'
import { fadeUp, stagger, inView } from '../lib/motion'

export const socialList = [
  { key: 'facebook', Icon: FaFacebookF },
  { key: 'instagram', Icon: FaInstagram },
  { key: 'whatsapp', Icon: FaWhatsapp },
  { key: 'youtube', Icon: FaYoutube },
].filter(({ key }) => socials[key] && socials[key] !== '#') // jiska link nahi, woh icon nahi dikhega

export default function Footer() {
  const go = useGo()
  return (
    <footer>
      <div className="footer">
        <motion.div className="container footer-grid" variants={stagger(0.15)} {...inView}>
          <motion.div className="foot-col" variants={fadeUp}>
            <motion.img
              src={brand.logo} alt={brand.name} className="foot-logo"
              whileHover={{ rotate: [0, -8, 8, 0], scale: 1.05 }} transition={{ duration: 0.6 }}
            />
            <h2 className="foot-h">Address &amp; Contact Info</h2>
            <p>{brand.address}</p>
            <p><b>Phone:</b> <a href={`tel:${brand.phoneLink}`}>{brand.phone}</a></p>
            <p><b>Email:</b> <a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          </motion.div>
          <motion.div className="foot-col" variants={fadeUp}>
            <h2 className="foot-h">Support &amp; Help</h2>
            <ul className="foot-links">
              {footerLinks.map((l) => (
                <li key={l}><motion.a href={footerRoutes[l] || '/'} onClick={go(footerRoutes[l] || '/')} whileHover={{ x: 6, color: '#ffb22d' }}>› {l}</motion.a></li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="foot-col" variants={fadeUp}>
            <h2 className="foot-h">Follow With Us</h2>
            <p>Join us on social media for information and updates</p>
            <motion.ul className="foot-social" variants={stagger(0.08, 0.3)}>
              {socialList.map(({ key, Icon }) => (
                <motion.li key={key} variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 300, damping: 15 } } }}>
                  <motion.a
                    href={socials[key]} className={`s-${key}`} target="_blank" rel="noreferrer" aria-label={key}
                    whileHover={{ y: -5, rotate: 360 }} transition={{ duration: 0.4 }}
                  >
                    <Icon />
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
      <div className="copy">
        <p>Copyright ©{new Date().getFullYear()} {brand.name} &amp; Holidays - All Rights Reserved</p>
      </div>
    </footer>
  )
}
