import { FiCompass, FiShield, FiHeadphones } from 'react-icons/fi'
import { brand, features } from '../data'
import TopPackages from './TopPackages'

const icons = { compass: FiCompass, shield: FiShield, headset: FiHeadphones }

export default function Welcome() {
  return (
    <section className="welcome-bg">
      <div className="container welcome-box">
        <div className="spe-title">
          <h2>Welcome to <span>{brand.name}</span></h2>
          <div className="title-line"><i /><b /><i /></div>
          <h5>
            "{brand.name}" is an Indian based specialist niche service provider for the
            tourism and events markets both domestically and internationally
          </h5>
        </div>

        <ul className="features">
          {features.map((f) => {
            const Icon = icons[f.icon]
            return (
              <li key={f.title}>
                <div className="feature-card">
                  <div className="feature-icon"><Icon /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <TopPackages />
      </div>
    </section>
  )
}
