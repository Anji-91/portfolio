import React from 'react'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import AnimatedText from '../components/AnimatedText'
import AnimatedCounter from '../components/AnimatedCounter'

const ABOUT_TEXT =
  'With 3+ years of hands-on experience, i design and build responsive digital products and AI-powered solutions. I co-developed a government-funded research project achieving 97.6% accuracy in crop disease detection using CNN and Vision Transformer architectures. Oracle Cloud Infrastructure 2025 Certified. Let\u2019s build something incredible together!'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden
        px-5 sm:px-8 md:px-10 py-20"
      style={{ background: '#0c0c0c' }}
    >
      {/* ── Decorative Corner Images ── */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="" className="w-[120px] sm:w-[160px] md:w-[210px] object-contain" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="" className="w-[100px] sm:w-[140px] md:w-[180px] object-contain" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="" className="w-[120px] sm:w-[160px] md:w-[210px] object-contain" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="" className="w-[130px] sm:w-[170px] md:w-[220px] object-contain" loading="lazy" />
      </FadeIn>

      {/* ── Content ── */}
      <div className="flex flex-col items-center text-center relative z-10">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            About me
          </h2>
        </FadeIn>

        <div className="mt-10 sm:mt-14 md:mt-16">
          <AnimatedText text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }} />
        </div>

        {/* Animated Stats row */}
        <FadeIn delay={0.2} y={20} className="mt-12 sm:mt-14 flex gap-10 sm:gap-16 md:gap-20">
          {[
            {
              node: <AnimatedCounter to={3} suffix="+" className="hero-heading font-black leading-none"
                style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' } as React.CSSProperties} />,
              label: 'Years Experience',
            },
            {
              node: <AnimatedCounter to={97.6} decimals={1} suffix="%" className="hero-heading font-black leading-none"
                style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' } as React.CSSProperties} />,
              label: 'Research Accuracy',
            },
            {
              node: <AnimatedCounter to={500} suffix="+" className="hero-heading font-black leading-none"
                style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' } as React.CSSProperties} />,
              label: 'Users Served',
            },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              {stat.node}
              <span className="text-[#D7E2EA] font-light uppercase tracking-widest opacity-60"
                style={{ fontSize: 'clamp(0.6rem, 1vw, 0.85rem)' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </FadeIn>

        <div className="mt-12 sm:mt-16 md:mt-20">
          <ContactButton />
        </div>
      </div>
    </section>
  )
}
