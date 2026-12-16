import { FiUsers, FiMap, FiCalendar, FiAward } from 'react-icons/fi'
import { heroImage, heroStats } from '../data'

const icons = { users: FiUsers, map: FiMap, calendar: FiCalendar, award: FiAward }

export default function Hero() {
  return (
    <section
      className={`hero ${heroImage ? '' : 'hero-empty'}`}
      style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined}
    >
      <div className="hero-overlay" />
      <div className="container hero-content">
        <h1>Plan Your Travel Now!</h1>
        <p>Experience the various exciting tour and travel packages</p>
        <ul className="hero-stats">
          {heroStats.map((s) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.label}>
                <a href="#">
                  <Icon />
                  <span>{s.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
