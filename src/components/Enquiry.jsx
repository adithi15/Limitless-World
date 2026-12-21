import { motion } from 'framer-motion'
import { enquiryImage, googleRating } from '../data'
import SectionTitle from './SectionTitle'
import TourForm from './TourForm'
import ImageBox from './ImageBox'
import { fadeLeft, fadeRight, inView } from '../lib/motion'

export default function Enquiry() {
  return (
    <section className="enquiry" id="enquiry">
      <div className="container">
        <SectionTitle
          plain="Where do you want to go for"
          accent="a holiday"
          after="?"
          sub="Tell us where and when – our team plans holiday, honeymoon and educational tours across India and abroad, and gets back to you quickly with the best options."
        />
        <div className="enquiry-grid">
          <motion.div className="enquiry-form-card" variants={fadeLeft} {...inView}>
            <TourForm />
          </motion.div>
          <motion.div className="enquiry-img" variants={fadeRight} {...inView}>
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
              <ImageBox src={enquiryImage} alt="Shikara boats on Dal Lake, Kashmir" className="family-img" />
            </motion.div>
            <motion.div
              className="enq-badge"
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.4 }}
            >
              <b>{googleRating.rating}★</b>
              <span>Google Rating</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
