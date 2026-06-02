import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from '../components/FadeIn'


const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/anjani-singh-6bb790261',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Anji-91',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:anjani26singh@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
]

type FormState = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<FormState>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    // Simulate async send (replace with real API call)
    await new Promise((r) => setTimeout(r, 1800))
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  const inputBase =
    'w-full bg-transparent border-b border-[#D7E2EA]/15 py-4 text-[#D7E2EA] font-light placeholder-[#D7E2EA]/25 focus:outline-none focus:border-[#B600A8] transition-colors duration-300'

  return (
    <section
      id="contact"
      className="bg-[#0c0c0c] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-0"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-24">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Contact
          </h2>
        </FadeIn>

        {/* Two-col layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 mb-24">
          {/* Left — info */}
          <FadeIn delay={0.1} y={30}>
            <div className="flex flex-col gap-8">
              <p
                className="text-[#D7E2EA] font-light leading-relaxed opacity-60"
                style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}
              >
                Open to freelance projects, collaborations, and full-time opportunities. Have an idea? Let&apos;s build something remarkable together.
              </p>

              {/* Contact details */}
              <div className="flex flex-col gap-4">
                {[
                  { icon: '📧', label: 'anjani26singh@gmail.com', href: 'mailto:anjani26singh@gmail.com' },
                  { icon: '📞', label: '+91 700-765-8991', href: 'tel:+917007658991' },
                  { icon: '📍', label: 'Dehradun, India', href: null },
                ].map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 text-[#D7E2EA] font-light opacity-60 hover:opacity-100 transition-opacity duration-200"
                      style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1rem)' }}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </a>
                  ) : (
                    <span
                      key={item.label}
                      className="flex items-center gap-3 text-[#D7E2EA] font-light opacity-40"
                      style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1rem)' }}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </span>
                  )
                )}
              </div>

              {/* Social links */}
              <div className="flex gap-4 mt-4">
                {SOCIAL.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="flex items-center justify-center w-10 h-10 rounded-full text-[#D7E2EA] opacity-50 hover:opacity-100 transition-opacity duration-200"
                    style={{
                      border: '1px solid rgba(215,226,234,0.15)',
                    }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right — form */}
          <FadeIn delay={0.2} y={30}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              <div className="flex flex-col gap-1">
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className={inputBase}
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)' }}
                />
              </div>
              <div className="flex flex-col gap-1">
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className={inputBase}
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)' }}
                />
              </div>
              <div className="flex flex-col gap-1">
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className={`${inputBase} resize-none`}
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)' }}
                />
              </div>

              <div className="flex items-center gap-4 mt-2">
                <motion.button
                  id="contact-submit"
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center rounded-full font-medium uppercase tracking-widest text-white
                    px-10 py-3.5 text-sm transition-opacity duration-200 disabled:opacity-50"
                  style={{
                    background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow: '0px 4px 4px rgba(181,1,167,0.25), inset 4px 4px 12px #7721B1',
                    outline: '2px solid white',
                    outlineOffset: '-3px',
                    cursor: status === 'sending' ? 'wait' : 'pointer',
                  }}
                >
                  {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent ✓' : 'Send Message'}
                </motion.button>

                <AnimatePresence>
                  {status === 'error' && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 font-light text-sm"
                    >
                      Something went wrong. Try again.
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>

      {/* ── Footer ── */}
      <div
        className="border-t py-8 flex flex-col sm:flex-row justify-between items-center gap-4
          px-5 sm:px-8 md:px-10"
        style={{ borderColor: 'rgba(215,226,234,0.08)' }}
      >
        <span
          className="hero-heading font-black uppercase tracking-tighter leading-none"
          style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
        >
          Anjani Singh
        </span>

        <div className="flex gap-6">
          {SOCIAL.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D7E2EA] opacity-30 hover:opacity-70 transition-opacity duration-200 text-sm uppercase tracking-widest font-light"
            >
              {s.label}
            </a>
          ))}
        </div>

        <span
          className="text-[#D7E2EA] opacity-25 font-light"
          style={{ fontSize: 'clamp(0.65rem, 1vw, 0.8rem)' }}
        >
          © 2026 Anjani Singh. All rights reserved.
        </span>
      </div>
    </section>
  )
}
