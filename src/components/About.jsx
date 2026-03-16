import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const traits = [
  { icon: '🔬', label: 'Curious Learner', desc: 'Always exploring new technologies ' },
  { icon: '🔨', label: 'Hands-On Builder', desc: 'Learning by building real projects that solve problems' },
  { icon: '🤝', label: 'Collaborative', desc: 'Love working with others and sharing knowledge' },
  { icon: '🎯', label: 'Goal-Oriented', desc: 'Focused on becoming a proficient full-stack developer' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
  }

  return (
    <section id="about" className="relative py-32 px-6" ref={ref}>
      {/* Section glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-indigo-500" />
            <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase"></span>
          </div>
          <h2 className="text-5xl font-bold text-white">
            Driven by curiosity,
            <br />
            <span className="gradient-text">built by code.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio card */}
          <motion.div
            className="glass-card p-8 float-b"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Avatar area */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                  boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                }}
              >
                HS
              </div>
              <div>
                <div className="font-bold text-white text-lg">Harshit Singh</div>

                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                </div>
              </div>
            </div>

            {/* Bio text */}
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                I'm Harshit, a Computer Science student passionate about building software
                that <span className="text-indigo-300 font-medium">solves real problems</span>.
                I believe in learning by doing — actively working on projects that challenge
                me and help me grow.
              </p>
              <p>
                My journey started with curiosity about how technology works. I dove into{' '}
                <span className="text-amber-300 font-medium">Java</span> to strengthen my
                programming fundamentals, then discovered the excitement of mobile development
                with <span className="text-cyan-300 font-medium">Flutter</span>. Alongside this,
                I've been grinding through{' '}
                <span className="text-green-300 font-medium">Data Structures & Algorithms</span>
                {' '}to build a strong foundation.
              </p>
              <p>
                I'm currently exploring <span className="text-purple-300 font-medium">backend
                  development</span> and APIs, with dreams of becoming a full-stack developer.
                I love collaborating, solving problems, and never stopping the learning process.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-3 mt-8">
              <a
                href="https://github.com/harshitsinghh1128"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-300 transition-all hover:text-white"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/harshit-singh-882b46309/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-300 transition-all hover:text-white"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Traits grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            variants={container}
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
          >
            {traits.map((t, i) => (
              <motion.div
                key={i}
                variants={item}
                className="glass-card p-5 group cursor-default transition-all duration-300 hover:border-indigo-500/30"
                style={{ animationDelay: `${i * 0.1}s` }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="text-3xl mb-3">{t.icon}</div>
                <div className="font-semibold text-white text-sm mb-1 group-hover:text-indigo-300 transition-colors">
                  {t.label}
                </div>
                <div className="text-slate-500 text-xs leading-relaxed">{t.desc}</div>
              </motion.div>
            ))}

            {/* Currently learning card */}
            <motion.div
              variants={item}
              className="col-span-2 glass-card p-5"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                <span className="text-indigo-400 text-xs font-medium tracking-widest uppercase">Currently Learning</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Backend Dev', 'Node.js', 'REST APIs', 'Databases', 'Full-Stack Architecture'].map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium text-indigo-300"
                    style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
