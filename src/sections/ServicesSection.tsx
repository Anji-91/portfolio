import FadeIn from '../components/FadeIn'

const SERVICES = [
  {
    num: '01',
    name: 'Web Design',
    desc: 'Crafting clean, modern, and conversion-focused websites using React, Tailwind CSS, and TypeScript — with a deep focus on responsive layout, typography, and user experience.',
  },
  {
    num: '02',
    name: 'AI & ML Development',
    desc: 'Building and deploying AI-powered applications using Python, PyTorch, and TensorFlow — from deep learning models and NLP pipelines to autonomous AI agents and automation systems.',
  },
  {
    num: '03',
    name: 'Computer Vision',
    desc: 'Designing vision pipelines using CNN, Vision Transformer (ViT), and OpenCV — including multi-stage classification, object detection, and Explainable AI via Grad-CAM and attention heatmaps.',
  },
  {
    num: '04',
    name: 'UI/UX & Prototyping',
    desc: 'Designing intuitive digital experiences in Figma — from wireframes and high-fidelity mockups to full app prototyping for web and mobile products.',
  },
  {
    num: '05',
    name: 'AI Automation',
    desc: 'Engineering intelligent automation systems — including AI-powered Discord bots, multi-agent orchestration via FastAPI, and real-time data pipelines that eliminate manual workflows.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black uppercase text-center text-[#0c0c0c] mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* Services list */}
      <div className="max-w-5xl mx-auto">
        {SERVICES.map((svc, i) => (
          <FadeIn key={svc.num} delay={i * 0.1} y={30}>
            <div
              className="flex items-start gap-6 md:gap-10 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: i === 0 ? '1px solid rgba(12,12,12,0.15)' : 'none',
                borderBottom: '1px solid rgba(12,12,12,0.15)',
              }}
            >
              {/* Number */}
              <span
                className="font-black text-[#0c0c0c] leading-none flex-shrink-0 -mt-1 sm:-mt-2"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {svc.num}
              </span>

              {/* Name + description */}
              <div className="flex flex-col gap-2 sm:gap-3 pt-2">
                <span
                  className="font-medium uppercase text-[#0c0c0c] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {svc.name}
                </span>
                <p
                  className="font-light leading-relaxed text-[#0c0c0c] max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {svc.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
