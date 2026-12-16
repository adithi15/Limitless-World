import { motion } from 'framer-motion'
import { socials } from '../data'
import { socialList } from './Footer'

// Left side fixed social bar
export default function ShareFloat() {
  return (
    <motion.div
      className="icon-float"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 2 } } }}
    >
      <ul>
        {socialList.map(({ key, Icon }) => (
          <motion.li key={key} variants={{ hidden: { x: -60 }, show: { x: 0 } }}>
            <motion.a
              href={socials[key]} className={`s-${key}`} target="_blank" rel="noreferrer" aria-label={key}
              whileHover={{ width: 58, paddingLeft: 12 }}
            >
              <Icon />
            </motion.a>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}
