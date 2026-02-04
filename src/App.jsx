import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import About from './components/About'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBFBFB' }}>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
