import { useEffect, useRef } from 'react'

export default function FluidField() {
  const blob3Ref = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const currentRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const blob3 = blob3Ref.current
    if (!blob3) return

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    document.addEventListener('mousemove', onMouseMove)

    const animateBlob = () => {
      const dx = mouseRef.current.x - currentRef.current.x
      const dy = mouseRef.current.y - currentRef.current.y
      currentRef.current.x += dx * 0.05
      currentRef.current.y += dy * 0.05

      blob3.style.transform = `translate(${currentRef.current.x - blob3.offsetWidth / 2}px, ${currentRef.current.y - blob3.offsetHeight / 2}px)`

      rafRef.current = requestAnimationFrame(animateBlob)
    }

    animateBlob()

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      id="fluid-field"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        overflow: 'hidden',
        background: '#0a0a0a',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }}
    >
      <div
        id="blob1"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40vw',
          height: '40vw',
          minWidth: 500,
          minHeight: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FF5F6D 0%, #FFC371 100%)',
          mixBlendMode: 'screen',
          opacity: 0.85,
          animation: 'drift1 15s infinite alternate ease-in-out',
        }}
      />
      <div
        id="blob2"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40vw',
          height: '40vw',
          minWidth: 500,
          minHeight: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #36D1DC 0%, #5B86E5 100%)',
          mixBlendMode: 'screen',
          opacity: 0.85,
          animation: 'drift2 20s infinite alternate ease-in-out',
          animationDelay: '-5s',
        }}
      />
      <div
        ref={blob3Ref}
        id="blob3"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40vw',
          height: '40vw',
          minWidth: 500,
          minHeight: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FF5F6D 40%, #5B86E5 100%)',
          mixBlendMode: 'screen',
          opacity: 0.6,
          animation: 'drift3 25s infinite alternate ease-in-out',
          animationDelay: '-10s',
        }}
      />
    </div>
  )
}
