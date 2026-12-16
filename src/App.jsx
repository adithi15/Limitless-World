import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyBook from './components/WhyBook'
import Welcome from './components/Welcome'
import PopularTours from './components/PopularTours'
import Enquiry from './components/Enquiry'
import Footer from './components/Footer'
import ShareFloat from './components/ShareFloat'
import CustomizeModal from './components/CustomizeModal'

export default function App() {
  const [modal, setModal] = useState(false)

  // Original site ki tarah page khulte hi "Customize your Tour" popup aata hai
  useEffect(() => {
    const t = setTimeout(() => setModal(true), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Header onCustomize={() => setModal(true)} />
      <main>
        <Hero />
        <WhyBook />
        <Welcome />
        <PopularTours />
        <Enquiry />
      </main>
      <Footer />
      <ShareFloat />
      <CustomizeModal open={modal} onClose={() => setModal(false)} />
    </>
  )
}
