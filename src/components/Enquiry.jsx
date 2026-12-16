import { brand, enquiryImage } from '../data'
import SectionTitle from './SectionTitle'
import TourForm from './TourForm'
import ImageBox from './ImageBox'

export default function Enquiry() {
  return (
    <section className="enquiry">
      <div className="container">
        <SectionTitle
          plain="Where do you want to go for"
          accent="a holiday"
          after="?"
          sub={`${brand.name} is selling 587+ holiday and family packages to your favourite destinations. Discover, Compare, and Enquire!`}
        />
        <div className="enquiry-grid">
          <div className="enquiry-form-card">
            <TourForm />
          </div>
          <div className="enquiry-img">
            <ImageBox src={enquiryImage} alt="Happy family holiday" className="family-img" />
          </div>
        </div>
      </div>
    </section>
  )
}
