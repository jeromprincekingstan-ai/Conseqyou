import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const tagRef = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(
      tagRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    )
      .fromTo(
        h1Ref.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(
        bodyRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.4'
      )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20">
        <div className="max-w-[600px]">
          <div
            ref={tagRef}
            className="font-space text-sm tracking-widest text-[#888888] uppercase mb-8 opacity-0"
          >
            Personal Behavioral Intelligence
          </div>

          <h1
            ref={h1Ref}
            className="font-space text-5xl sm:text-6xl lg:text-[94px] font-normal leading-[1.05] tracking-[-3.77px] text-white mb-8 opacity-0"
          >
            Your decisions compound.
            <br />
            We map the trajectory.
          </h1>

          <p
            ref={bodyRef}
            className="font-inter text-lg lg:text-xl font-normal leading-relaxed text-white/70 mb-12 max-w-lg opacity-0"
          >
            Analyze your daily digital momentum. Surface hidden behavioral
            patterns. Correct course before your trajectory solidifies.
          </p>

          <button
            ref={ctaRef}
            className="group relative font-space text-base font-medium tracking-wide h-[72px] w-[180px] rounded-full bg-white text-black overflow-hidden transition-all duration-300 hover:scale-[1.02] opacity-0"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#FF5F6D] via-[#FFC371] to-[#36D1DC] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 group-hover:text-white transition-colors duration-500">
              Start Mapping
            </span>
          </button>
        </div>

        <div className="hidden lg:block" />
      </div>
    </section>
  )
}
