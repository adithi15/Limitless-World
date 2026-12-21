import { useEffect, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyBook from './components/WhyBook'
import Welcome from './components/Welcome'
import PopularTours from './components/PopularTours'
import Enquiry from './components/Enquiry'
import Footer from './components/Footer'
import ShareFloat from './components/ShareFloat'
import BackToTop from './components/BackToTop'
import CustomizeModal from './components/CustomizeModal'
import PackageDetail from './pages/PackageDetail'
import { Router, useRouter } from './lib/router'

function Home() {
  return (
    <>
      <Hero />
      <WhyBook />
      <Welcome />
      <PopularTours />
      <Enquiry />
    </>
  )
}

function Pages({ onBook }) {
  const { path } = useRouter()
  const m = path.match(/^\/package\/([^/]+)\/?$/)

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={path}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {m ? <PackageDetail slug={m[1]} onBook={onBook} /> : <Home />}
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
