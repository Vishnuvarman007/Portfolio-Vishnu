import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiPlus, FiTrash2, FiLinkedin } from 'react-icons/fi'
import { SiSpring, SiReact, SiMysql, SiPostgresql, SiPython } from 'react-icons/si'

const tagColors = {
  'Spring Boot': 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30',
  'Java': 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/30',
  'React': 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
  'MySQL': 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30',
  'PostgreSQL': 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/30',
  'YOLOv8': 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30',
  'Python': 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
  'IoT': 'bg-pink-500/10 text-pink-700 dark:text-pink-400 border-pink-500/30',
  'REST API': 'bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/30',
  'Spring Security': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  'QR Code': 'bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-500/30',
  'RFID': 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30',
  'MobileFaceNet': 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/30',
  'Vite': 'bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-400 border-fuchsia-500/30',
}

const projects = [
  {
    title: 'AI-Powered PPE Compliance & Mine Safety System',
    emoji: '⛏️',
    badge: '🏆 SIH 2025 Winner',
    badgeColor: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30',
    description:
      'Real-time PPE compliance and worker authentication system using YOLOv8 and MobileFaceNet. Integrated smart wearables (RFID + sensors) for continuous underground worker monitoring with a centralized geo-tagged dashboard, automated alerts, ERP integration, and automated PPE inventory management.',
    tags: ['Python', 'YOLOv8', 'MobileFaceNet', 'IoT', 'RFID', 'Spring Boot', 'Java'],
    github: 'https://github.com/Vishnuvarman007',
    demo: null,
    gradient: 'from-amber-500/20 to-orange-500/10',
    border: 'border-amber-500/30',
  },
  {
    title: 'Library Management System',
    emoji: '📚',
    badge: 'Full Stack',
    badgeColor: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
    description:
      'Full-stack project with React + Vite frontend and Spring Boot backend for managing books, members, and transactions. Implemented secure REST APIs with role-based access control using Spring Security, and Spring Data JPA for efficient book inventory management and issue/return tracking.',
    tags: ['React', 'Vite', 'Spring Boot', 'Spring Security', 'Java', 'REST API', 'PostgreSQL'],
    github: 'https://github.com/Vishnuvarman007',
    demo: null,
    gradient: 'from-cyan-500/20 to-blue-500/10',
    border: 'border-cyan-500/30',
  },
  {
    title: 'QR Code Ticket Booking System',
    emoji: '🎫',
    badge: 'Individual Project',
    badgeColor: 'bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/30',
    description:
      'Full-stack ticket booking system using React, Spring Boot, and MySQL. Implemented secure booking workflow with automatic Ticket ID generation and QR-based verification. Developed backend APIs for ticket management, authentication, and complete transaction handling.',
    tags: ['React', 'Spring Boot', 'Java', 'MySQL', 'QR Code', 'REST API'],
    github: 'https://github.com/Vishnuvarman007',
    demo: null,
    gradient: 'from-violet-500/20 to-purple-500/10',
    border: 'border-violet-500/30',
  },
]

// Placeholder LinkedIn projects the user can manage
const defaultLinkedInProjects = [
  {
    id: 1,
    title: 'SIH 2025 Mine Safety Project',
    url: 'https://linkedin.com/in/vishnu-varman-p/',
    desc: 'AI-Powered PPE Compliance showcase post',
  },
]

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className={`relative flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-dark-card border ${project.border} dark:border-opacity-50 shadow-lg hover:shadow-2xl hover:shadow-primary-500/10 transition-all`}
    >
      {/* Gradient header */}
      <div className={`h-36 bg-gradient-to-br ${project.gradient} dark:from-dark-border flex items-center justify-center relative`}>
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <span className="text-6xl relative z-10 drop-shadow-lg">{project.emoji}</span>
        {project.badge && (
          <span className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full border ${project.badgeColor} backdrop-blur-sm`}>
            {project.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-3 leading-snug">
          {project.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(tag => (
            <span key={tag} className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${tagColors[tag] || 'bg-slate-100 dark:bg-dark-border text-slate-600 dark:text-slate-400 border-slate-300 dark:border-dark-border'}`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.github && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 hover:bg-primary-500 hover:text-white hover:border-primary-500 text-sm font-semibold transition-all"
            >
              <FiGithub className="w-4 h-4" /> GitHub
            </motion.a>
          )}
          {project.demo && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl btn-primary text-sm"
            >
              <FiExternalLink className="w-4 h-4" /> Live Demo
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [linkedInProjects, setLinkedInProjects] = useState(defaultLinkedInProjects)
  const [newUrl, setNewUrl] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [showForm, setShowForm] = useState(false)

  const addLinkedIn = () => {
    if (!newUrl.trim()) return
    setLinkedInProjects(prev => [
      ...prev,
      { id: Date.now(), title: newTitle || 'LinkedIn Project', url: newUrl.trim(), desc: newDesc },
    ])
    setNewUrl('')
    setNewTitle('')
    setNewDesc('')
    setShowForm(false)
  }

  const removeLinkedIn = (id) => setLinkedInProjects(prev => prev.filter(p => p.id !== id))

  return (
    <section className="py-24 bg-white dark:bg-dark-surface relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-primary-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-72 h-72 rounded-full bg-accent-500/5 blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary-600 dark:text-primary-400 mb-3">
            What I've built
          </p>
          <h2 className="section-heading text-slate-900 dark:text-white">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-4" />
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            From SIH-winning AI systems to full-stack web applications — each project demonstrates end-to-end engineering capability.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* LinkedIn Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#0077b5]/10 to-blue-500/5 border border-[#0077b5]/20 dark:border-[#0077b5]/30"
        >
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0077b5] flex items-center justify-center">
                <FiLinkedin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Projects Shared on LinkedIn</h3>
                <p className="text-sm text-slate-500 dark:text-slate-500">View my work posts on LinkedIn</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0077b5] text-white text-sm font-semibold hover:bg-[#006097] transition-colors"
            >
              <FiPlus className="w-4 h-4" /> Add LinkedIn Project
            </motion.button>
          </div>

          {/* Add form */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mb-6 p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border space-y-3">
                  <input
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="Project title (e.g. My Spring Boot Project)"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 text-sm placeholder-slate-400 focus:outline-none focus:border-primary-500 transition"
                  />
                  <input
                    value={newUrl}
                    onChange={e => setNewUrl(e.target.value)}
                    placeholder="LinkedIn post URL (required)"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 text-sm placeholder-slate-400 focus:outline-none focus:border-primary-500 transition"
                  />
                  <input
                    value={newDesc}
                    onChange={e => setNewDesc(e.target.value)}
                    placeholder="Short description (optional)"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 text-sm placeholder-slate-400 focus:outline-none focus:border-primary-500 transition"
                  />
                  <div className="flex gap-2">
                    <button onClick={addLinkedIn} className="btn-primary text-sm py-2 flex-1 justify-center">Add Project</button>
                    <button onClick={() => setShowForm(false)} className="btn-outline text-sm py-2 px-4">Cancel</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* LinkedIn project cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {linkedInProjects.map(lp => (
                <motion.div
                  key={lp.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-[#0077b5]/40 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">{lp.title}</h4>
                    <button
                      onClick={() => removeLinkedIn(lp.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
                      aria-label="Remove"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {lp.desc && <p className="text-xs text-slate-500 dark:text-slate-500 mb-3">{lp.desc}</p>}
                  <a
                    href={lp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#0077b5] hover:text-[#006097] transition-colors"
                  >
                    <FiLinkedin className="w-3.5 h-3.5" /> View on LinkedIn →
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {linkedInProjects.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-500 text-sm py-6">
              No LinkedIn projects added yet. Click "Add LinkedIn Project" to get started.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
