import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

const PROJECTS = [
  {
    id: "parkez",
    name: "ParkEz",
    tagline: "Smart Parking, Simplified",
    description:
      "A platform that simplifies parking management and improves accessibility. ParkEz streamlines the parking experience with real-time slot availability.",

    status: "Completed",
    year: "2026",

    github: "https://github.com/harshitsinghh1128/ParkEz",

    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "#54c5f8",
    icon: "🚗",

    tech: ["Html", "Css", "JavaScript"],

    highlights: [
      "Real-time slot availability",
      "Smart parking management",
      "User-friendly interface",
    ],
  },
  {
    id: "marupade",
    name: "Marupade",
    tagline: "Smart Campus Lost & Found Ecosystem",
    description:
      "A campus-wide lost and found platform that allows users to report lost items, report found items, search listings and reclaim belongings through ownership verification and fraud prevention workflows.",

    status: "Completed",
    year: "2026",

    github: "https://github.com/harshitsinghh1128/lost_and_found_portal",

    gradient: "from-emerald-500/20 to-teal-500/20",
    accentColor: "#10b981",
    icon: "🔍",

    tech: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"],

    highlights: [
      "Report lost & found items",
      "Campus-wide search listings",
      "Ownership verification",
      "Fraud prevention workflows",
    ],
  },
  {
    id: "creditcardui",
    name: "Flutter Credit Card UI",
    tagline: "Interactive Credit Card Interface",
    description:
      "A modern Flutter application showcasing an interactive credit card interface with responsive layouts, smooth animations, reusable widgets and fintech-inspired design.",

    status: "Completed",
    year: "2026",

    github: "https://github.com/harshitsinghh1128/Flutter-Credit-Card-UI",

    gradient: "from-blue-500/20 to-indigo-500/20",
    accentColor: "#6366f1",
    icon: "💳",

    tech: ["Flutter", "Dart", "UI/UX", "Fintech"],

    highlights: [
      "Interactive credit card UI",
      "Responsive fintech layouts",
      "Smooth card animations",
      "Reusable widgets & components",
    ],
  },
]

function ProjectCard({ project, isInView, index }) {
  const [hovered, setHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()

    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    setMousePos({ x, y })
  }

  return (
    <motion.div
      ref={cardRef}
      className="glass-card overflow-hidden cursor-default group"
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${-mousePos.y * 6}deg) rotateY(${mousePos.x * 6
          }deg)`
          : "perspective(1000px) rotateX(0) rotateY(0)",

        transition: "transform 0.2s ease",
        borderColor: hovered
          ? `${project.accentColor}40`
          : "rgba(99,102,241,0.15)",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setMousePos({ x: 0, y: 0 })
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 + 0.3 }}
    >
      {/* Header */}
      <div
        className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}
      >
        <motion.div
          className="text-6xl"
          animate={hovered ? { scale: 1.15 } : { scale: 1 }}
        >
          {project.icon}
        </motion.div>

        <div
          className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium"
          style={{
            background: `${project.accentColor}20`,
            border: `1px solid ${project.accentColor}40`,
            color: project.accentColor,
          }}
        >
          {project.status}
        </div>

        <div className="absolute top-4 left-4 text-xs text-slate-500">
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-1">{project.name}</h3>

        <p
          className="text-sm font-medium mb-3"
          style={{ color: project.accentColor }}
        >
          {project.tagline}
        </p>

        <p className="text-slate-400 text-sm mb-5">{project.description}</p>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {project.highlights?.map((h) => (
            <div key={h} className="flex items-start gap-1 text-xs text-slate-400">
              <span style={{ color: project.accentColor }}>✓</span>
              {h}
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech?.map((t) => (
            <span
              key={t}
              className="px-2 py-1 rounded-full text-xs"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#94a3b8",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Button */}
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}30, ${project.accentColor}60)`,
            border: `1px solid ${project.accentColor}40`,
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          View on GitHub
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Built with intention.
          </h2>

          <p className="text-slate-400">
            Real projects tackling real problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              isInView={isInView}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}