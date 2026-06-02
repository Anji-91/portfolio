import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: React.CSSProperties
}

function AnimatedChar({
  char,
  scrollYProgress,
  index,
  total,
}: {
  char: string
  scrollYProgress: MotionValue<number>
  index: number
  total: number
}) {
  const start = index / total
  const end = Math.min(start + 1 / total + 0.05, 1)
  const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1])

  return (
    <span className="relative inline-block">
      <span aria-hidden className="invisible">
        {char === ' ' ? '\u00A0' : char}
      </span>
      <motion.span aria-hidden style={{ opacity }} className="absolute inset-0">
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  )
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const characters = text.split('')

  return (
    <p ref={ref} className={`relative ${className}`} aria-label={text} style={style}>
      {characters.map((char, i) => (
        <AnimatedChar
          key={i}
          char={char}
          scrollYProgress={scrollYProgress}
          index={i}
          total={characters.length}
        />
      ))}
    </p>
  )
}
