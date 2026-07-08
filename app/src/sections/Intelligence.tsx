import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Intelligence() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>('.line-text')

      if (lines.length > 0) {
        gsap.from(lines, {
          xPercent: 125,
          rotate: 2.5,
          ease: 'power2.inOut',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.kinetic-text',
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      className="relative py-40 px-6 lg:px-12"
    >
      <div
        className="kinetic-text max-w-5xl mx-auto py-32"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 100%)',
          borderRadius: 24,
          padding: '80px 48px',
        }}
      >
        <p className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-normal text-white leading-tight tracking-tight font-space">
          <span className="block overflow-hidden">
            <span className="block line-text">Directional clarity is not an</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block line-text">accident. It is the result of</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block line-text">disciplined pattern recognition.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block line-text">We surface the invisible.</span>
          </span>
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: 'Behavioral Input',
            desc: 'Daily choices, habits, and routines captured passively through your digital footprint.',
          },
          {
            title: 'Pattern Recognition',
            desc: 'AI detects directional signals and recurring themes across your behavioral data.',
          },
          {
            title: 'Directional Output',
            desc: 'Real-time trajectory insight, drift alerts, and alignment score — updated continuously.',
          },
        ].map((item, i) => (
          <div
            key={i}
            className="group p-8 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/20 transition-all duration-500"
          >
            <div className="font-space text-xs tracking-widest uppercase text-[#888888] mb-4">
              0{i + 1}
            </div>
            <h3 className="font-space text-2xl font-normal tracking-tight text-white mb-4">
              {item.title}
            </h3>
            <p className="font-inter text-sm leading-relaxed text-white/60">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
