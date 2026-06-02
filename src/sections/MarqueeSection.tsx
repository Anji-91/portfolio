import { useEffect, useRef, useState } from 'react'

/* ─────────────────────────────────────────────
   21 free-to-embed Pixabay / public CDN videos
   Themes: abstract, tech, AI, design, motion
─────────────────────────────────────────────── */
const VIDEOS: { src: string; poster?: string }[] = [
  // Abstract / generative art
  { src: 'https://cdn.pixabay.com/video/2020/07/07/44447-437054782_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2016/09/01/4830-181402426_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2020/08/26/49100-452572086_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2020/04/09/35544-407794285_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2020/03/18/34026-399881494_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2019/10/10/27694-365770463_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2022/08/11/127691-739107434_large.mp4' },
  // Tech / digital / data
  { src: 'https://cdn.pixabay.com/video/2023/03/10/153819-806168786_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2021/11/03/94102-641738843_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2020/07/21/45188-440771149_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2021/02/19/65628-514442088_large.mp4' },
  // Neon / futuristic
  { src: 'https://cdn.pixabay.com/video/2020/07/09/44531-437726096_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2019/04/08/23001-330037893_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2021/08/09/83832-585266128_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2020/05/04/38205-415854565_large.mp4' },
  // Nature / space / particles
  { src: 'https://cdn.pixabay.com/video/2016/12/30/6962-197634485_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2022/10/12/134803-761904780_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2016/09/28/5487-185843513_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2018/12/26/20212-309523166_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2022/05/13/116891-709839786_large.mp4' },
  { src: 'https://cdn.pixabay.com/video/2021/05/24/74949-554764903_large.mp4' },
]

const ROW1 = [...VIDEOS.slice(0, 11), ...VIDEOS.slice(0, 11), ...VIDEOS.slice(0, 11)]
const ROW2 = [...VIDEOS.slice(11), ...VIDEOS.slice(11), ...VIDEOS.slice(11)]

function VideoTile({ src }: { src: string }) {
  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      className="rounded-2xl object-cover flex-shrink-0 bg-[#111]"
      style={{ width: '420px', height: '270px' }}
      onError={(e) => {
        // Fallback: hide broken video tiles gracefully
        const el = e.currentTarget as HTMLVideoElement
        el.style.display = 'none'
      }}
    />
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      const raw = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(raw)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="bg-[#0c0c0c] overflow-hidden pt-24 sm:pt-32 md:pt-40 pb-10"
    >
      {/* Row 1 – moves right */}
      <div
        className="flex gap-3 mb-3"
        style={{
          willChange: 'transform',
          transform: `translateX(${offset - 200}px)`,
        }}
      >
        {ROW1.map((v, i) => (
          <VideoTile key={`r1-${i}`} src={v.src} />
        ))}
      </div>

      {/* Row 2 – moves left */}
      <div
        className="flex gap-3"
        style={{
          willChange: 'transform',
          transform: `translateX(${-(offset - 200)}px)`,
        }}
      >
        {ROW2.map((v, i) => (
          <VideoTile key={`r2-${i}`} src={v.src} />
        ))}
      </div>
    </section>
  )
}
