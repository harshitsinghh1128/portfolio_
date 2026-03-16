import { useRef, lazy, Suspense } from 'react'
import { motion, useInView } from 'framer-motion'

const TechOrbit3D = lazy(() => import('./three/TechOrbit3D'))

const TECH_CARDS = [
  { name: 'Java', icon: '☕', color: '#f89820', desc: 'Primary language — OOP, algorithms, problem solving' },
  { name: 'Flutter', icon: '📱', color: '#54c5f8', desc: 'Cross-platform mobile app development' },
  { name: 'HTML/CSS', icon: '🌐', color: '#e34f26', desc: 'Web markup, styling, and layout' },
  { name: 'DSA', icon: '🧠', color: '#10b981', desc: 'Data Structures & Algorithms — LeetCode grinding' },
  { name: 'Git', icon: '🔧', color: '#f05032', desc: 'Version control and collaboration' },
]

function SkillCard({ skill }) {
  return (
    <motion.div
      className="group p-4 rounded-xl transition-all duration-300 cursor-default"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
      whileHover={{ scale: 1.02, borderColor: `${skill.color}30` }}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-xl">{skill.icon}</span>
        <span className="font-medium text-white text-sm">{skill.name}</span>
      </div>

      <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
        {skill.desc}
      </p>
    </motion.div>
  )
}

export default function TechStack() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="relative py-32 px-6" ref={ref}>
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)' }}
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
            <div className="w-8 h-px bg-cyan-500" />
            <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase">
             
            </span>
          </div>

          <h2 className="text-5xl font-bold text-white">
            Tools of the
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #6366f1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              trade.
            </span>
          </h2>

          <p className="text-slate-400 mt-4 max-w-lg">
            Technologies orbiting my daily development workflow — from fundamentals to frameworks.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Orbit */}
          <motion.div
            className="glass-card overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="px-6 pt-6 pb-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-xs text-slate-500 font-mono">
                  Interactive 3D Tech Orbit
                </span>
              </div>
              <p className="text-xs text-slate-600">

              </p>
            </div>

            <Suspense
              fallback={
                <div className="h-[520px] flex items-center justify-center text-slate-500 text-sm">

                </div>
              }
            >
              <TechOrbit3D />
            </Suspense>
          </motion.div>

          {/* Skill Cards */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white mb-2">
                Technologies I Use
              </h3>
              <p className="text-slate-500 text-sm">
                Tools and technologies I work with regularly.
              </p>
            </div>

            {TECH_CARDS.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.07 }}
              >
                <SkillCard skill={skill} />
              </motion.div>
            ))}

            {/* Also learning tags */}
            <div
              className="mt-4 p-4 rounded-xl"
              style={{
                background: 'rgba(99,102,241,0.05)',
                border: '1px solid rgba(99,102,241,0.1)',
              }}
            >
              <div className="text-xs text-indigo-400 font-medium mb-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse inline-block" />
                Also exploring
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  'Backend Dev',
                  'Node.js',
                  'Databases',
                  'REST APIs',
                  'React',
                  'TypeScript',
                ].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full text-slate-400"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}