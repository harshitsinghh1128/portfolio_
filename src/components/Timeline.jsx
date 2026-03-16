import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TIMELINE = [
  {
    year: '2025',
    icon: '🎓',
    title: 'Started College',
    detail: 'Began my Computer Science degree and discovered my passion for software development.',
    color: '#6366f1',
    tags: ['CS Degree', 'New Beginnings'],
  },
  {
    year: '2025',
    icon: '☕',
    title: 'Learning Java',
    detail: 'Focused on Java fundamentals, object-oriented programming, and core programming concepts.',
    color: '#f89820',
    tags: ['Java', 'OOP', 'Fundamentals'],
  },
  {
    year: '2025',
    icon: '🧠',
    title: 'DSA Grinding',
    detail: 'Started grinding Data Structures & Algorithms on LeetCode to build a strong problem-solving foundation.',
    color: '#10b981',
    tags: ['DSA', 'LeetCode', 'Algorithms'],
    link: { label: 'LeetCode Profile', url: 'https://leetcode.com/u/aHu59DzfYF/' },
  },
  {
    year: '2026',
    icon: '📱',
    title: 'Discovered Flutter',
    detail: 'building cross-platform mobile applications. ',
    color: '#54c5f8',
    tags: ['Flutter', 'Mobile Dev'],
    link: { label: 'See ParkEz', url: 'https://github.com/harshitsinghh1128/ParkEz' },
  },
  {
    year: '2026',
    icon: '🔧',
    title: 'Exploring Backend',
    detail: 'Diving into backend development, REST APIs, databases, and server-side architecture.',
    color: '#a855f7',
    tags: ['Backend', 'APIs', 'Databases'],
  },
  {
    year: 'Future',
    icon: '🚀',
    title: 'Full Stack Mastery',
    detail: 'Goal: Become a proficient full-stack developer and contribute to meaningful, impactful projects.',
    color: '#06b6d4',
    tags: ['Full Stack', 'Goal'],
    isFuture: true,
  },
]

function TimelineNode({ event, index, isInView }) {
  const isLeft = index % 2 === 0

  return (
    <div className={`relative flex items-center gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-8 md:mb-0`}>
      {/* Card */}
      <motion.div
        className="flex-1 max-w-[420px] glass-card p-6 cursor-default group"
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        whileHover={{ y: -4, borderColor: `${event.color}40`, transition: { duration: 0.2 } }}
        style={{ borderColor: event.isFuture ? `${event.color}30` : undefined }}
      >
        {/* Year badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold font-mono"
            style={{
              background: `${event.color}20`,
              color: event.color,
              border: `1px solid ${event.color}30`,
            }}
          >
            {event.year}
          </span>
          {event.isFuture && (
            <span className="text-xs text-slate-500 italic">Goal</span>
          )}
        </div>

        <div className="flex items-start gap-3 mb-3">
          <span className="text-2xl">{event.icon}</span>
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-slate-100 transition-colors">
              {event.title}
            </h3>
            <p className="text-slate-400 text-sm mt-1 leading-relaxed">{event.detail}</p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {event.tags.map(tag => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full font-medium"
              style={{ background: `${event.color}15`, color: event.color, border: `1px solid ${event.color}20` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link */}
        {event.link && (
          <a
            href={event.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-medium transition-colors"
            style={{ color: event.color }}
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            {event.link.label}
          </a>
        )}
      </motion.div>

      {/* Center dot */}
      <div className="relative z-10 shrink-0">
        <motion.div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
          style={{
            background: `${event.color}20`,
            border: `2px solid ${event.color}50`,
            boxShadow: `0 0 20px ${event.color}30`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.1, type: 'spring' }}
          whileHover={{ scale: 1.2, boxShadow: `0 0 30px ${event.color}50` }}
        >
          {event.icon}
        </motion.div>
      </div>

      {/* Empty spacer */}
      <div className="flex-1 max-w-[420px] hidden md:block" />
    </div>
  )
}

export default function Timeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="journey" className="relative py-32 px-6 overflow-hidden" ref={ref}>
      <div
        className="absolute top-1/4 left-0 w-72 h-72 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-purple-500" />
            <span className="text-purple-400 text-sm font-medium tracking-widest uppercase"></span>
            <div className="w-8 h-px bg-purple-500" />
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">
            The learning
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #a855f7, #6366f1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>never stops.</span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            From curious beginner to aspiring full-stack developer — every step counts.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.3), rgba(168,85,247,0.3), transparent)' }}
          />

          {/* Mobile: vertical line on left */}
          <div className="absolute left-6 top-0 bottom-0 w-px md:hidden"
            style={{ background: 'rgba(99,102,241,0.3)' }}
          />

          <div className="space-y-6 md:space-y-12">
            {TIMELINE.map((event, i) => (
              <TimelineNode
                key={i}
                event={event}
                index={i}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
