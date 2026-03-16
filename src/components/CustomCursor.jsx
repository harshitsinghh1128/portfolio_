import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const smoothPos = useRef({ x: -100, y: -100 })
  const rafRef = useRef(null)

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    if (isMobile) return

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
    }

    const onMouseDown = () => setIsClicking(true)
    const onMouseUp = () => setIsClicking(false)

    const onHoverIn = () => setIsHovering(true)
    const onHoverOut = () => setIsHovering(false)

    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      smoothPos.current.x = lerp(smoothPos.current.x, pos.current.x, 0.1)
      smoothPos.current.y = lerp(smoothPos.current.y, pos.current.y, 0.1)

      if (cursorRef.current) {
        const size = isHovering ? 50 : 32
        const offset = size / 2
        cursorRef.current.style.transform = `translate(${smoothPos.current.x - offset}px, ${smoothPos.current.y - offset}px)`
        cursorRef.current.style.width = `${size}px`
        cursorRef.current.style.height = `${size}px`
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    const interactiveEls = document.querySelectorAll('a, button, [data-cursor-hover]')
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', onHoverIn)
      el.addEventListener('mouseleave', onHoverOut)
    })

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      const els = document.querySelectorAll('a, button, [data-cursor-hover]')
      els.forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn)
        el.removeEventListener('mouseleave', onHoverOut)
      })
    }
  }, [isHovering])

  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
    return null
  }

  return (
    <>
      {/* Outer ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-[width,height] duration-200"
        style={{
          border: `1.5px solid rgba(99,102,241,${isHovering ? 0.9 : 0.6})`,
          background: isHovering ? 'rgba(99,102,241,0.08)' : 'transparent',
          boxShadow: isHovering ? '0 0 20px rgba(99,102,241,0.3)' : 'none',
          transform: 'translate(-100px, -100px)',
          width: '32px',
          height: '32px',
        }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: '8px',
          height: '8px',
          background: 'rgba(99,102,241,0.9)',
          transform: 'translate(-100px, -100px)',
          boxShadow: '0 0 8px rgba(99,102,241,0.8)',
          transition: 'transform 0s',
        }}
      />
    </>
  )
}
