import { FiClock } from 'react-icons/fi'
import { topPackages, formatPrice } from '../data'
import ImageBox from './ImageBox'
import SectionTitle from './SectionTitle'

export default function TopPackages() {
  return (
    <div className="top-packages">
      <SectionTitle plain="Top" accent="Tour Packages" />
      <div className="pack-grid">
        {topPackages.map((p) => (
          <div className="pack-card" key={p.title}>
            <ImageBox src={p.image} alt={p.title} className="pack-img" />
            <div className="pack-body">
              <h4><a href="#">{p.title}</a></h4>
              <p className="pack-dur"><FiClock /> {p.duration}</p>
              <h4 className="pack-price">
                Package Starting From <strong>{formatPrice(p.price)}</strong>
              </h4>
              <a href="#" className="link-btn">Book Now</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
