import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const gridImages = [
  { src: '/grid-1.jpg', label: 'Pattern Recognition', span: 'col-span-1 row-span-2' },
  { src: '/grid-2.jpg', label: 'Fluid Dynamics', span: 'col-span-1 row-span-1' },
  { src: '/grid-3.jpg', label: 'Structural Clarity', span: 'col-span-1 row-span-1' },
  { src: '/grid-4.jpg', label: 'Organic Flow', span: 'col-span-1 row-span-2' },
  { src: '/grid-5.jpg', label: 'Neural Mapping', span: 'col-span-1 row-span-1' },
  { src: '/grid-6.jpg', label: 'Light Refraction', span: 'col-span-1 row-span-1' },
  { src: '/grid-7.jpg', label: 'Topographic Data', span: 'col-span-1 row-span-1' },
  { src: '/grid-8.jpg', label: 'Ripple Effect', span: 'col-span-1 row-span-1' },
]

export default function Platform() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      const items = gridRef.current?.querySelectorAll('.reveal-item')
      if (items) {
        items.forEach((el) => {
          const img = el.querySelector('.reveal-item__img') as HTMLElement
          const overlay = el.querySelector('.reveal-item__content') as HTMLElement

          if (img && overlay) {
            gsap.set(img, { yPercent: 100, scale: 1.2 })
            gsap.set(el, { filter: 'blur(10px)' })

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                end: 'top 20%',
                scrub: true,
              },
            })

            tl.to(
              overlay,
              { yPercent: -100, ease: 'power1.inOut', duration: 1 },
              0
            )
              .to(
                img,
                { yPercent: 0, scale: 1, opacity: 1, ease: 'power1.inOut', duration: 1 },
                0
              )
              .to(
                el,
                { filter: 'blur(0px)', duration: 0.5, ease: 'none' },
                0.7
              )
          }
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="platform"
      ref={sectionRef}
      className="relative py-40 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headerRef}
          className="font-space text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.1] tracking-[-2.4px] text-white text-center mb-20 opacity-0"
        >
          The architecture of choice.
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 auto-rows-[200px] md:auto-rows-[240px]"
        >
          {gridImages.map((item, i) => (
            <div
              key={i}
              className={`reveal-item relative overflow-hidden rounded-xl ${
                i === 0 || i === 3 ? 'row-span-2' : ''
              }`}
              style={{ willChange: 'transform, filter' }}
            >
              <div className="reveal-item__inner w-full h-full">
                <div
                  className="reveal-item__img absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.src})` }}
                />
              </div>
              <div
                className="reveal-item__content absolute top-0 left-0 w-full h-full flex items-center justify-center"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span
                  className="font-space text-sm font-medium tracking-widest uppercase text-white/90"
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
