import { useEffect, useState, lazy, Suspense } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyBook from './components/WhyBook'
import Welcome from './components/Welcome'
import PopularTours from './components/PopularTours'
import Testimonials from './components/Testimonials'
import Enquiry from './components/Enquiry'
import Footer from './components/Footer'
import ShareFloat from './components/ShareFloat'
import BackToTop from './components/BackToTop'
import CustomizeModal from './components/CustomizeModal'
// Package / info pages alag file mein load hote hain (home page halka rahe)
const PackageDetail = lazy(() => import('./pages/PackageDetail'))
const InfoPage = lazy(() => import('./pages/InfoPage'))
import { Router, useRouter } from './lib/router'
import { HOME_SEO, packageSeo, applySeo } from './seo'
import { infoPages } from './infoPages'

function Home() {
  return (
    <>
      <Hero />
      <WhyBook />
      <Welcome />
      <PopularTours />
      <Testimonials />
      <Enquiry />
    </>
  )
}

function Pages({ onBook }) {
  const { path } = useRouter()
  const m = path.match(/^\/package\/([^/]+)\/?$/)
  const infoSlug = path.replace(/^\/|\/$/g, '')
  const info = infoPages[infoSlug]

  // Har page ka apna title / description / canonical (Google + share previews)
  useEffect(() => {
    if (m) {
      // package data alag chunk mein hai
      import('./packageData').then(({ getPackage }) => {
        const p = getPackage(m[1])
        applySeo(p ? packageSeo(p) : { ...HOME_SEO, path: '/', title: 'Package not found | ' + HOME_SEO.title })
      })
    } else if (info) applySeo({ title: info.seoTitle, description: info.description, image: HOME_SEO.image, path: '/' + infoSlug })
    else applySeo({ ...HOME_SEO, path: '/', title: HOME_SEO.title })
  }, [path])

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={path}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Suspense fallback={<div className="page-loading" />}>
          {m ? <PackageDetail slug={m[1]} onBook={onBook} /> : info ? <InfoPage slug={infoSlug} /> : <Home />}
        </Suspense>
      </motion.main>
    </AnimatePresence>
  )
}

export default function App() {
  const [modal, setModal] = useState(false)
  const [dest, setDest] = useState('')
  const openModal = (d) => { setDest(typeof d === 'string' ? d : ''); setModal(true) }

  // Pehli baar site khulne pe "Customize your Tour" popup (ek session mein ek hi baar)
  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('lw-popup') === '1' } catch {}
    if (seen) return
    const t = setTimeout(() => {
      openModal()
      try { sessionStorage.setItem('lw-popup', '1') } catch {}
    }, 3500)
    return () => clearTimeout(t)
  }, [])

  return (
    // reducedMotion="user": jinke system mein "reduce motion" on hai unke liye animations halki ho jaati hain
    <MotionConfig reducedMotion="user">
      <Router>
        <Header onCustomize={openModal} />
        <Pages onBook={() => openModal()} />
        <Footer />
        <ShareFloat />
        <BackToTop />
        <CustomizeModal open={modal} destination={dest} onClose={() => setModal(false)} />
      </Router>
    </MotionConfig>
  )
}
