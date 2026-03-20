import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WaveDivider from './components/WaveDivider'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WaveDivider fillColor="text-gray-900" />
        <Features />
        <WaveDivider fillColor="text-gray-950" />
        <Services />
        <WaveDivider fillColor="text-gray-900" />
        <Testimonials />
        <WaveDivider fillColor="text-gray-950" />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
