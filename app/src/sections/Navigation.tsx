import { useState, useEffect } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
      style={{ height: 80 }}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6 lg:px-12">
        <div className="font-space text-base font-bold tracking-tight text-white">
          ConseqYou
        </div>

        <div className="hidden md:flex items-center gap-10">
          <button
            onClick={() => scrollToSection('platform')}
            className="font-space text-sm font-medium tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-300"
          >
            Platform
          </button>
          <button
            onClick={() => scrollToSection('intelligence')}
            className="font-space text-sm font-medium tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-300"
          >
            Intelligence
          </button>
          <button
            onClick={() => scrollToSection('connect')}
            className="font-space text-sm font-medium tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-300"
          >
            Connect
          </button>
        </div>

        <button
          onClick={() => scrollToSection('connect')}
          className="font-space text-sm font-medium tracking-wider uppercase px-6 py-2.5 border border-white/30 rounded-full text-white hover:bg-white hover:text-black transition-all duration-300"
        >
          JOIN WAITLIST
        </button>
      </div>
    </nav>
  )
}
