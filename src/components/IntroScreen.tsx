import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const raf = useRef<number | null>(null)
  const start = useRef<number | null>(null)
  const DURATION = 2200 // ms

  useEffect(() => {
    const animate = (ts: number) => {
      if (!start.current) start.current = ts
      const elapsed = ts - start.current
      const p = Math.min(elapsed / DURATION, 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))
      if (p < 1) {
        raf.current = requestAnimationFrame(animate)
      } else {
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 800)
        }, 300)
      }
    }
    raf.current = requestAnimationFrame(animate)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [onComplete])

  const letters = 'ANJANI'.split('')

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
          style={{ background: '#0c0c0c' }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Animated name */}
          <div className="flex gap-[0.05em] overflow-hidden mb-10">
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                className="hero-heading font-black uppercase"
                style={{ fontSize: 'clamp(4rem, 15vw, 140px)' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {ch}
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            className="text-[#D7E2EA] font-light uppercase tracking-[0.4em] mb-16 opacity-60"
            style={{ fontSize: 'clamp(0.65rem, 1.5vw, 1rem)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Web Designer &amp; AI Developer
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 sm:w-64 h-[1px] bg-[#D7E2EA]/10 relative overflow-hidden rounded-full">
            <motion.div
              className="absolute left-0 top-0 h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #7621B0, #B600A8)',
                boxShadow: '0 0 12px rgba(182,0,168,0.6)',
              }}
            />
          </div>

          {/* Percentage */}
          <motion.span
            className="text-[#D7E2EA] font-light mt-4 opacity-40 tabular-nums"
            style={{ fontSize: 'clamp(0.7rem, 1.2vw, 0.9rem)' }}
          >
            {progress}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
