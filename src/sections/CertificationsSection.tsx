import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const CERTS = [
  {
    id: 'oci',
    title: 'Oracle Cloud Infrastructure',
    subtitle: 'AI Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    badge: '☁️',
    color: 'from-[#C74634] to-[#F80000]',
    glow: 'rgba(200,70,52,0.3)',
  },
  {
    id: 'jpmorgan',
    title: 'Quantitative Research',
    subtitle: 'Job Simulation',
    issuer: 'JPMorgan Chase & Co. · Forage',
    year: 'Oct 2025',
    badge: '📊',
    color: 'from-[#00539B] to-[#0077C8]',
    glow: 'rgba(0,119,200,0.3)',
  },
  {
    id: 'icps',
    title: 'Cybersecurity & Artificial Intelligence',
    subtitle: 'Advanced Workshop',
    issuer: 'ICPS & BHU',
    year: 'Feb 2026',
    badge: '🔐',
    color: 'from-[#1a1a2e] to-[#7621B0]',
    glow: 'rgba(118,33,176,0.3)',
  },
  {
    id: 'aumbram',
    title: 'Marketing Internship',
    subtitle: 'Certificate of Completion',
    issuer: 'Aumbram (Startup)',
    year: '2024',
    badge: '🚀',
    color: 'from-[#0c3b2e] to-[#1a7a4a]',
    glow: 'rgba(26,122,74,0.3)',
  },
]

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="bg-[#0c0c0c] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40} className="text-center mb-16 sm:mb-20 md:mb-24">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
        >
          Certifications
        </h2>
      </FadeIn>

      {/* Cards grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
        {CERTS.map((cert, i) => (
          <FadeIn key={cert.id} delay={i * 0.1} y={30}>
            <motion.div
              whileHover={{ scale: 1.025, y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative flex flex-col gap-4 p-6 sm:p-8 rounded-[28px] overflow-hidden cursor-default"
              style={{
                background: 'rgba(215,226,234,0.03)',
                border: '1px solid rgba(215,226,234,0.08)',
                boxShadow: `0 0 40px ${cert.glow}`,
              }}
            >
              {/* Gradient accent top bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${cert.color}`}
              />

              {/* Badge & year row */}
              <div className="flex items-center justify-between">
                <span className="text-3xl">{cert.badge}</span>
                <span
                  className="font-light uppercase tracking-widest opacity-40"
                  style={{ color: '#D7E2EA', fontSize: 'clamp(0.65rem, 1vw, 0.8rem)' }}
                >
                  {cert.year}
                </span>
              </div>

              {/* Title */}
              <div className="flex flex-col gap-1">
                <span
                  className="text-[#D7E2EA] font-medium leading-tight"
                  style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)' }}
                >
                  {cert.title}
                </span>
                <span
                  className="text-[#D7E2EA] font-light opacity-50 leading-tight"
                  style={{ fontSize: 'clamp(0.75rem, 1.2vw, 0.95rem)' }}
                >
                  {cert.subtitle}
                </span>
              </div>

              {/* Issuer */}
              <div className="flex items-center gap-2 mt-auto">
                <div
                  className="h-[1px] flex-1"
                  style={{ background: 'rgba(215,226,234,0.1)' }}
                />
                <span
                  className="text-[#D7E2EA] font-light uppercase tracking-widest opacity-40 flex-shrink-0"
                  style={{ fontSize: 'clamp(0.6rem, 0.9vw, 0.75rem)' }}
                >
                  {cert.issuer}
                </span>
              </div>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
