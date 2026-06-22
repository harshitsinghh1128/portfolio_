import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const words = ['Full Stack Developer']

export default function Hero({ mouseX, mouseY }) {
  const textRef = useRef(null)
  const wordIndexRef = useRef(0)
  const wordRef = useRef(null)

  useEffect(() => {
    // Cycle through words
    const cycle = () => {
      if (!wordRef.current) return
      const next = words[wordIndexRef.current % words.length]
      wordIndexRef.current++

      gsap.to(wordRef.current, {
        opacity: 0, y: -10, duration: 0.4, ease: 'power2.in',
        onComplete: () => {
          if (wordRef.current) wordRef.current.textContent = next
          gsap.fromTo(wordRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
          )
        }
      })
    }

    const timer = setInterval(cycle, 3000)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Radial background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at ${50 + mouseX * 5}% ${50 + mouseY * 5}%, rgba(99,102,241,0.1) 0%, rgba(168,85,247,0.05) 40%, transparent 70%)`,
          transition: 'background 0.1s ease',
        }}
      />

      {/* Subtle noise overlay */}
      <div className="absolute inset-0 noise-texture pointer-events-none opacity-30" />

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto"
        style={{
          transform: `translate(${mouseX * -8}px, ${mouseY * -6}px)`,
          transition: 'transform 0.1s ease',
        }}
      >
        {/* Status badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm"
          style={{
            background: 'rgba(99,102,241,0.1)',
            border: '1px solid rgba(99,102,241,0.25)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="relative flex w-2.5 h-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
          </span>

        </motion.div>

        {/* Main headline */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-none mb-2">
            Harshit
          </h1>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none gradient-text">
            Singh
          </h1>
        </motion.div>

        {/* Animated role */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6 h-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="text-slate-500">Future</span>
          <span
            ref={wordRef}
            className="text-xl md:text-2xl font-semibold"
            style={{
              background: 'linear-gradient(90deg, #6366f1, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Full Stack Developer
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-slate-400 max-w-xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Building software that solves real-world problems.
          <br />
          <span className="text-slate-500 text-base"> Learning by doing · Never stopping.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.button
            onClick={() => scrollTo('#projects')}
            className="btn-primary text-white font-semibold"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Explore Projects
            </span>
          </motion.button>

          <motion.button
            onClick={() => scrollTo('#journey')}
            className="btn-ghost text-slate-300 font-semibold"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            View Learning Journey
          </motion.button>

          <motion.button
            onClick={() => scrollTo('#contact')}
            className="btn-ghost text-slate-300 font-semibold"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Contact
          </motion.button>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          {[
            { label: 'CS Student', value: '2025–' },
            { label: 'Projects Built', value: '3+' },
            { label: 'LeetCode', value: 'Active' },
            { label: 'Stack', value: 'Flutter · Java · JS' },
          ].map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center px-5 py-3 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span className="text-lg font-bold text-white">{s.value}</span>
              <span className="text-xs text-slate-500">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-indigo-500/50 to-transparent"
          animate={{ scaleY: [0, 1, 0], transformOrigin: 'top' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
