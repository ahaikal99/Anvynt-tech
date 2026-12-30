import { motion, useScroll, useSpring } from 'framer-motion'
import ParticleBackground from './components/ParticleBackground.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TechMarquee from './components/TechMarquee.jsx'
import Stats from './components/Stats.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <ParticleBackground />
      <CursorGlow />
      <div className="noise" />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Stats />
        <Services />
        <Process />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
