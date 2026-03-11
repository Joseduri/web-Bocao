import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import SocialProof from './components/SocialProof'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-dark">
      <Navbar />
      <Hero />
      <Features />
      <SocialProof />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
