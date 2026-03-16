import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const CONTACTS = [
  {
    label: 'Email',
    value: 'harshitsinghh1128@gmail.com',
    href: 'mailto:harshitsinghh1128@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: '#6366f1',
    description: 'Best for opportunities and collaborations',
  },
  {
    label: 'LinkedIn',
    value: 'harshit-singh-882b46309',
    href: 'https://www.linkedin.com/in/harshit-singh-882b46309/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/>
      </svg>
    ),
    color: '#0a66c2',
    description: 'Professional networking and updates',
  },
  {
    label: 'GitHub',
    value: 'harshitsinghh1128',
    href: 'https://github.com/harshitsinghh1128',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    color: '#f0f0f0',
    description: 'Open source projects and code',
  },
  {
    label: 'LeetCode',
    value: 'aHu59DzfYF',
    href: 'https://leetcode.com/u/aHu59DzfYF/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
      </svg>
    ),
    color: '#f89820',
    description: 'DSA progress and problem solving',
  },
]

function ContactCard({ contact, index, isInView }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (e) => {
    e.preventDefault()
    const text = contact.label === 'Email' ? contact.value : contact.href
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <motion.a
      href={contact.href}
      target={contact.label !== 'Email' ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="glass-card p-5 flex items-center gap-4 group transition-all duration-300"
      style={{ textDecoration: 'none' }}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      whileHover={{
        y: -4,
        borderColor: `${contact.color}40`,
        boxShadow: `0 10px 30px ${contact.color}15`,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Icon */}
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
        style={{
          background: `${contact.color}15`,
          border: `1px solid ${contact.color}25`,
          color: contact.color,
        }}
        whileHover={{ scale: 1.1 }}
      >
        {contact.icon}
      </motion.div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-white text-sm">{contact.label}</div>
        <div className="text-slate-400 text-xs mt-0.5 truncate">{contact.value}</div>
        <div className="text-slate-600 text-[10px] mt-0.5">{contact.description}</div>
      </div>

      {/* Arrow */}
      <motion.div
        className="shrink-0 text-slate-600 group-hover:text-slate-400 transition-colors"
        animate={{ x: 0 }}
        whileHover={{ x: 3 }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.div>
    </motion.a>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="relative py-32 px-6 pb-40" ref={ref}>
      {/* Radial glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-indigo-500" />
            <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase"></span>
            <div className="w-8 h-px bg-indigo-500" />
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">
            Let's build
            <br />
            <span className="gradient-text">something together.</span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Open to internships, collaborations, and conversations. Drop me a message — 
            I respond quickly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-4xl mx-auto">
          {/* Contact links */}
          <div className="flex flex-col gap-3">
            {CONTACTS.map((c, i) => (
              <ContactCard key={c.label} contact={c} index={i} isInView={isInView} />
            ))}
          </div>

          {/* Right side — availability card + quote */}
          <div className="flex flex-col gap-6">
            {/* Availability */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex w-3 h-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
                </span>
              
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Currently a CS student actively looking for collaborative projects, and freelance opportunities. Let's connect!
              </p>
              <div className="flex flex-wrap gap-2">
                {['Internships', 'Collaborations', 'Open Source', 'Freelance'].map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium text-green-300"
                    style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Quote card */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="text-indigo-400/50 text-5xl font-serif leading-none mb-3">"</div>
              <p className="text-slate-300 text-sm leading-relaxed italic mb-4">
                I love collaborating, solving problems, and never stopping the learning process. 
                The best software is built together.
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                >
                  HS
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">Harshit Singh</div>
                 
                </div>
              </div>
            </motion.div>

            {/* Quick email */}
            <motion.a
              href="mailto:harshitsinghh1128@gmail.com"
              className="btn-primary text-center text-white font-semibold flex items-center justify-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send a Quick Email
            </motion.a>
          </div>
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-20 pt-8 border-t border-white/5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="text-slate-600 text-sm">
            Built by <span className="text-slate-400 font-medium">Harshit Singh</span> · 
            ·{' '}
            <span className="text-indigo-400">2026</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
