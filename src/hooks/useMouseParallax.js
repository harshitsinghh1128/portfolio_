import { useState, useEffect, useCallback } from 'react'

export function useMouseParallax(strength = 0.02) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [smoothMouse, setSmoothMouse] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2
    const y = (e.clientY / window.innerHeight - 0.5) * 2
    setMouse({ x, y })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  useEffect(() => {
    let rafId
    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      setSmoothMouse(prev => ({
        x: lerp(prev.x, mouse.x, 0.06),
        y: lerp(prev.y, mouse.y, 0.06),
      }))
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [mouse])

  return {
    raw: mouse,
    smooth: smoothMouse,
    parallax: {
      x: smoothMouse.x * strength,
      y: smoothMouse.y * strength,
    },
  }
}

export function useMagneticEffect(ref, strength = 0.3) {
  useEffect(() => {
    if (!ref.current) return
    const el = ref.current

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      const maxDist = 80

      if (dist < maxDist) {
        const factor = (1 - dist / maxDist) * strength
        el.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`
      }
    }

    const handleLeave = () => {
      el.style.transform = 'translate(0, 0)'
      el.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [ref, strength])
}
