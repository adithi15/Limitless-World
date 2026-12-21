import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaUmbrellaBeach, FaRegClock, FaCheckCircle, FaTimesCircle, FaInfoCircle, FaRupeeSign,
  FaFacebookF, FaWhatsapp, FaPhoneAlt, FaChevronLeft, FaChevronRight, FaStar, FaHotel,
} from 'react-icons/fa'
import { brand, packagesList, formatPrice } from '../data'
import { getPackage } from '../packageData'
import { Link, useGo, packageUrl } from '../lib/router'
import ImageBox from '../components/ImageBox'
import { fadeUp, stagger, inView, ease } from '../lib/motion'

function Block({ title, children, id }) {
  return (
    <motion.div className="tour-block" id={id} variants={fadeUp} {...inView}>
      <h3 className="tour-head"><FaUmbrellaBeach /> {title}</h3>
      {children}
    </motion.div>
  )
}

function Gallery({ images }) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const n = images.length
  const go = (d) => { setDir(d); setI((v) => (v + d + n) % n) }
  return (
    <div className="gallery">
      <div className="gallery-main">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={i}
            className="gallery-slide"
            custom={dir}
            initial={{ x: dir > 0 ? '100%' : '-100%', opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir > 0 ? '-100%' : '100%', opacity: 0.5 }}
            transition={{ duration: 0.5, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1) }}
          >
            <ImageBox src={images[i]} alt={`Photo ${i + 1}`} className="gallery-img" eager />
          </motion.div>
        </AnimatePresence>
        <button className="g-nav prev" onClick={() => go(-1)} aria-label="Previous"><FaChevronLeft /></button>
        <button className="g-nav next" onClick={() => go(1)} aria-label="Next"><FaChevronRight /></button>
        <span className="g-count">{i + 1} / {n}</span>
      </div>
      <div className="gallery-thumbs">
        {images.map((src, k) => (
          <button key={k} aria-label={`Show photo ${k + 1}`} className={`g-thumb ${k === i ? 'on' : ''}`} onClick={() => { setDir(k > i ? 1 : -1); setI(k) }}>
            <ImageBox src={src} alt="" className="g-thumb-img" small />
          </button>
        ))}
      </div>
    </div>
  )
}

function List({ items, icon: Icon, cls }) {
  return (
    <motion.ul className={`tour-list ${cls}`} variants={stagger(0.05)} {...inView}>
      {items.map((t, k) => (
        <motion.li key={k} variants={{ hidden: { opacity: 0, x: -15 }, show: { opacity: 1, x: 0 } }}>
          <Icon /> <span>{t}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default function PackageDetail({ slug, onBook }) {
  const go = useGo()
  const p = getPackage(slug)

  if (!p) {
    return (
      <section className="container not-found">
        <h2>Package not found</h2>
        <Link to="/" className="link-btn">Back to Home</Link>
      </section>
    )
  }

  const d = p.details
  const shareUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : ''
  const shareText = encodeURIComponent(`${p.title} - ${brand.name}`)
  const others = packagesList.filter((x) => x.slug !== p.slug).slice(0, 3)

  return (
    <div className="pkg-page">
      {/* Banner */}
      <section className="inner-banner">
        <motion.div
          className={`inner-banner-bg ${d.bannerImage || p.image ? '' : 'hero-empty'}`}
          style={d.bannerImage || p.image ? { backgroundImage: `url(${d.bannerImage || p.image})` } : undefined}
          initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease }}
        />
        <div className="container inner-banner-content">
          <motion.p className="crumbs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <Link to="/">Home</Link> <span>/</span> Packages <span>/</span> {p.title}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.25 }}>
            {p.title}
          </motion.h2>
          {p.route && (
            <motion.p className="sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>{p.route}</motion.p>
          )}
        </div>
      </section>

      {/* Price / duration bar */}
      <motion.section className="book-bar" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
        <div className="container book-bar-inner">
          <ul>
            <li><FaRupeeSign /> Price : <b>{formatPrice(p.oldPrice || p.price)}</b></li>
            {(d.duration || p.duration) && <li><FaRegClock /> Duration : <b>{d.duration || p.duration.replace('&', '/')}</b></li>}
          </ul>
          <motion.button className="link-btn" onClick={onBook} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            Book Now
          </motion.button>
        </div>
      </motion.section>

      <section className="pkg-body">
        <div className="container pkg-box">
          <div className="pkg-main">
            {d.description && (
              <Block title="Description">
                {d.description.split(/\n\n+/).map((t, k) => <p key={k} className="tour-text">{t}</p>)}
              </Block>
            )}

            <Block title="Photo Gallery"><Gallery images={d.gallery} /></Block>

            <Block title="Itinerary">
              <ul className="timeline">
                {d.itinerary.map((day, k) => (
                  <motion.li
                    key={k}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <motion.span
                      className="tl-dot"
                      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.15 }}
                    >
                      <FaRegClock />
                    </motion.span>
                    <h4>
                      <span className="day-no">Day : {k + 1}</span> {day.title}
                      {day.meals && <em className="meals">{day.meals}</em>}
                    </h4>
                    <p>{day.text}</p>
                  </motion.li>
                ))}
              </ul>
            </Block>

            <Block title="Inclusions"><List items={d.inclusions} icon={FaCheckCircle} cls="inc" /></Block>
            <Block title="Exclusions"><List items={d.exclusions} icon={FaTimesCircle} cls="exc" /></Block>
            {d.notes.length > 0 && <Block title="Notes"><List items={d.notes} icon={FaInfoCircle} cls="note" /></Block>}

            <Block title="Booking & Cancellation Policy">
              <h4 className="pol-head">Payment Policy</h4>
              <List items={d.paymentPolicy} icon={FaCheckCircle} cls="inc" />
              <h4 className="pol-head">Cancellation Policy</h4>
              <p className="tour-text">{d.cancellationIntro}</p>
              <List items={d.cancellationPolicy} icon={FaTimesCircle} cls="exc" />
            </Block>

            <motion.div className="tour-block" variants={fadeUp} {...inView}>
              <h3 className="season-head">Season List :</h3>
              <motion.ul className="season-list" variants={stagger(0.08)} {...inView}>
                {d.seasons.map((s) => (
                  <motion.li key={s} variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }} whileHover={{ y: -3 }}>
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {d.hotelPackages.map((h, hi) => (
              <motion.div className="hotel-card" key={h.name} variants={fadeUp} {...inView} whileHover={{ y: -4 }}>
                <ImageBox src={h.image || d.gallery[(hi + 1) % d.gallery.length] || p.image} alt={`${h.name} – ${p.title}`} className="hotel-img" small />
                <div className="hotel-info">
                  <h3><FaHotel /> {h.name}</h3>
                  <ul>
                    {h.hotels.map((x) => (
                      <li key={x}><FaStar /> {x}</li>
                    ))}
                  </ul>
                </div>
                <div className="hotel-price">
                  <span className="pp">Price Per Person</span>
                  {(h.oldPrice || p.oldPrice) && <s>Rs. {(h.oldPrice || p.oldPrice).toLocaleString('en-IN')}/-</s>}
                  <b>Rs. {(h.price || p.price).toLocaleString('en-IN')}</b>
                  <motion.button className="link-btn" onClick={onBook} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="pkg-side">
            <motion.div className="side-box" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <h3>Share This Package</h3>
              <ul className="side-share">
                <li><a className="s-facebook" aria-label="Share on Facebook" target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}><FaFacebookF /></a></li>
                <li><a className="s-whatsapp" aria-label="Share on WhatsApp" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${shareText}%20${shareUrl}`}><FaWhatsapp /></a></li>
              </ul>
            </motion.div>

            <motion.div className="side-box" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.62 }}>
              <h3>Help &amp; Support</h3>
              <div className="side-help">
                <motion.span className="call-icon" animate={{ rotate: [0, -15, 15, -10, 10, 0] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2 }}>
                  <FaPhoneAlt />
                </motion.span>
                <h4 className="call-now">Call Us Now</h4>
                <a href={`tel:${brand.phoneLink}`} className="call-no">{brand.phone}</a>
                <button className="link-btn" onClick={onBook}>Enquire Now</button>
              </div>
            </motion.div>

            <motion.div className="side-box" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.74 }}>
              <h3>Popular Packages</h3>
              <div className="side-pop">
                {others.map((o) => (
                  <motion.a key={o.slug} href={packageUrl(o)} onClick={go(packageUrl(o))} className="side-pop-item" whileHover={{ x: 4 }}>
                    <ImageBox src={o.image} alt={o.title} className="side-pop-img" small />
                    <div>
                      <h4>{o.title}</h4>
                      <span>From <b>{formatPrice(o.price)}</b></span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </aside>
        </div>
      </section>
    </div>
  )
}
