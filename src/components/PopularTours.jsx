import { popularTours, formatPrice } from '../data'
import ImageBox from './ImageBox'
import SectionTitle from './SectionTitle'

export default function PopularTours() {
  return (
    <section className="popular">
      <div className="container">
        <SectionTitle plain="Popular" accent="Tours" after=" in this month" />
        <div className="popular-grid">
          {popularTours.map((t) => (
            <div className="place" key={t.title}>
              <ImageBox src={t.image} alt={t.title} className="place-img" />
              <div className="place-body">
                <h3>{t.title}</h3>
                <p>{t.route}</p>
                <h4>Package Starting from <strong>{formatPrice(t.price)}</strong></h4>
                <a className="link-btn" href="#">Book Now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
