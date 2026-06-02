import { useEffect, useState } from 'react'
import Lenis from 'lenis'

import CustomCursor from './components/CustomCursor'
import IntroScreen from './components/IntroScreen'
import MobileMenu from './components/MobileMenu'

import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ServicesSection from './sections/ServicesSection'
import ProjectsSection from './sections/ProjectsSection'
import CertificationsSection from './sections/CertificationsSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Mobile hamburger nav */}
      <MobileMenu />

      {/* Intro loading screen */}
      <IntroScreen onComplete={() => setIntroComplete(true)} />

      {/* Main content — renders immediately but is hidden until intro completes */}
      <main
        style={{
          overflowX: 'clip',
          background: '#0c0c0c',
          opacity: introComplete ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </>
  )
}
