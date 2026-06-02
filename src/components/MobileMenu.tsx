import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = ['About', 'Services', 'Projects', 'Contact']

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Hamburger button – only visible on mobile */}
      <button
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="sm:hidden fixed top-5 right-5 z-[9997] flex flex-col gap-[5px] p-2"
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }}
          transition={{ duration: 0.25 }}
          className="block h-[2px] w-6 bg-[#D7E2EA] rounded-full origin-center"
        />
        <motion.span
          animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className="block h-[2px] w-6 bg-[#D7E2EA] rounded-full"
        />
        <motion.span
          animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }}
          transition={{ duration: 0.25 }}
          className="block h-[2px] w-6 bg-[#D7E2EA] rounded-full origin-center"
        />
      </button>

      {/* Slide-in drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[9995] sm:hidden"
              style={{ background: 'rgba(12,12,12,0.7)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Drawer panel */}
            <motion.nav
              key="drawer"
              className="fixed top-0 right-0 h-full z-[9996] sm:hidden flex flex-col justify-center gap-8 px-10"
              style={{
                width: 'min(280px, 80vw)',
                background: 'linear-gradient(135deg, rgba(12,12,12,0.98) 0%, rgba(30,5,40,0.98) 100%)',
                borderLeft: '1px solid rgba(215,226,234,0.1)',
                boxShadow: '-20px 0 60px rgba(0,0,0,0.5)',
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                  className="hero-heading font-black uppercase text-[2.5rem] leading-none tracking-tight
                    transition-opacity duration-200 hover:opacity-70"
                >
                  {link}
                </motion.a>
              ))}

              {/* Bottom contact info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="absolute bottom-10 left-10 flex flex-col gap-2"
              >
                <a
                  href="mailto:anjanisingh7991@gmail.com"
                  className="text-[#D7E2EA] font-light text-sm opacity-50 hover:opacity-80 transition-opacity"
                >
                  anjanisingh7991@gmail.com
                </a>
                <span className="text-[#D7E2EA] font-light text-sm opacity-50">+91 700-765-8991</span>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
