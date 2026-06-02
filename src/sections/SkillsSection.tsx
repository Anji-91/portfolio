import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const SKILL_CATEGORIES = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React / TypeScript', level: 92 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Figma / UI Design', level: 88 },
    ],
  },
  {
    label: 'AI & ML',
    skills: [
      { name: 'Python / PyTorch', level: 87 },
      { name: 'Computer Vision (OpenCV)', level: 85 },
      { name: 'Vision Transformer (ViT)', level: 82 },
      { name: 'NLP / Deep Learning', level: 80 },
    ],
  },
  {
    label: 'Tools & Cloud',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'FastAPI / REST APIs', level: 83 },
      { name: 'Oracle Cloud (OCI)', level: 78 },
      { name: 'Neo4j / Databases', level: 74 },
    ],
  },
]

const TECH_ICONS = [
  { label: 'React', emoji: '⚛️' },
  { label: 'Python', emoji: '🐍' },
  { label: 'TypeScript', emoji: '𝗧𝗦' },
  { label: 'PyTorch', emoji: '🔥' },
  { label: 'Tailwind', emoji: '🌊' },
  { label: 'Figma', emoji: '🎨' },
  { label: 'OpenCV', emoji: '👁️' },
  { label: 'FastAPI', emoji: '⚡' },
  { label: 'Neo4j', emoji: '🕸️' },
  { label: 'OCI', emoji: '☁️' },
  { label: 'Git', emoji: '🌿' },
  { label: 'TensorFlow', emoji: '🧠' },
]

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span
          className="text-[#D7E2EA] font-medium uppercase tracking-wider"
          style={{ fontSize: 'clamp(0.7rem, 1.2vw, 0.95rem)' }}
        >
          {name}
        </span>
        <span
          className="font-light opacity-50"
          style={{ color: '#D7E2EA', fontSize: 'clamp(0.65rem, 1vw, 0.85rem)' }}
        >
          {level}%
        </span>
      </div>
      <div className="w-full h-[3px] rounded-full" style={{ background: 'rgba(215,226,234,0.08)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #7621B0, #B600A8)',
            boxShadow: '0 0 10px rgba(182,0,168,0.5)',
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 1.2,
            delay: index * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
      </div>
    </div>
  )
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#0c0c0c] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40} className="text-center mb-16 sm:mb-20 md:mb-24">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      {/* Skill bars grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-20 md:mb-28">
        {SKILL_CATEGORIES.map((cat, ci) => (
          <FadeIn key={cat.label} delay={ci * 0.1} y={30}>
            <div className="flex flex-col gap-8">
              <h3
                className="text-[#D7E2EA] font-black uppercase tracking-widest opacity-40"
                style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
              >
                {cat.label}
              </h3>
              <div className="flex flex-col gap-6">
                {cat.skills.map((skill, si) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} index={si} />
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Tech icon floating grid */}
      <FadeIn delay={0.1} y={20}>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {TECH_ICONS.map((tech, i) => (
            <motion.div
              key={tech.label}
              whileHover={{ scale: 1.1, y: -4 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="flex flex-col items-center gap-2 px-5 py-3 rounded-2xl cursor-default select-none"
              style={{
                background: 'rgba(215,226,234,0.04)',
                border: '1px solid rgba(215,226,234,0.08)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>{tech.emoji}</span>
              <span
                className="text-[#D7E2EA] font-medium uppercase tracking-widest opacity-60"
                style={{ fontSize: '0.65rem' }}
              >
                {tech.label}
              </span>
            </motion.div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
