import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const isVisible = useRef(false)

  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 })

  // Trailing dot — softer spring
  const dotX = useSpring(cursorX, { stiffness: 150, damping: 20 })
  const dotY = useSpring(cursorY, { stiffness: 150, damping: 20 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible.current) {
        isVisible.current = true
      }
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest('a, button, [role="button"], input, textarea, select')
      setHovering(!!interactive)
    }

    const down = () => setClicking(true)
    const up = () => setClicking(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', handleOver)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    // Hide default cursor site-wide
    document.documentElement.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.documentElement.style.cursor = ''
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Outer glow ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            width: hovering ? 56 : clicking ? 28 : 40,
            height: hovering ? 56 : clicking ? 28 : 40,
            opacity: hovering ? 0.85 : 0.55,
            background: hovering
              ? 'radial-gradient(circle, rgba(182,0,168,0.5) 0%, rgba(118,33,176,0.2) 60%, transparent 100%)'
              : 'radial-gradient(circle, rgba(182,0,168,0.35) 0%, rgba(118,33,176,0.1) 60%, transparent 100%)',
            boxShadow: hovering
              ? '0 0 24px 8px rgba(182,0,168,0.35), 0 0 60px 20px rgba(118,33,176,0.15)'
              : '0 0 16px 4px rgba(182,0,168,0.2)',
            borderColor: hovering ? 'rgba(215,226,234,0.8)' : 'rgba(215,226,234,0.3)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          style={{
            borderRadius: '50%',
            border: '1px solid rgba(215,226,234,0.3)',
          }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            width: clicking ? 6 : 8,
            height: clicking ? 6 : 8,
            opacity: 1,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          style={{
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #B600A8, #7621B0)',
            boxShadow: '0 0 8px rgba(182,0,168,0.8)',
          }}
        />
      </motion.div>
    </>
  )
}
