import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiMapPin, FiCalendar, FiAward, FiCode, FiBook, FiZap } from 'react-icons/fi'
import { SiLeetcode, SiGeeksforgeeks, SiGithub } from 'react-icons/si'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

function Section({ children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

const timelineItems = [
  {
    year: '2023',
    title: 'Started B.Tech Journey',
    desc: 'Joined R.M.K Engineering College — Computer Science & Business Systems (Honors)',
    icon: FiBook,
    color: 'from-primary-500 to-primary-600',
  },
  {
    year: '2024',
    title: 'First Major Projects',
    desc: 'Built Library Management System & QR Code Ticket Booking System using Spring Boot + React',
    icon: FiCode,
    color: 'from-accent-500 to-accent-600',
  },
  {
    year: '2025',
    title: 'SIH 2025 Grand Finalist & Winner',
    desc: 'Won Smart India Hackathon 2025 with an AI-powered Mine Safety System using YOLOv8 & IoT',
    icon: FiAward,
    color: 'from-amber-500 to-amber-600',
  },
  {
    year: '2025',
    title: 'Software Intern at NLC India',
    desc: 'Software Development Intern at Neyveli Lignite Corporation (NLC India Ltd.)',
    icon: FiZap,
    color: 'from-green-500 to-green-600',
  },
  {
    year: '2027',
    title: 'Expected Graduation',
    desc: 'B.Tech CSE (Honors) — Targeting Full Stack Java / Spring Boot Developer roles',
    icon: FiAward,
    color: 'from-primary-400 to-accent-500',
  },
]

const codingProfiles = [
  {
    name: 'LeetCode',
    username: 'Vishnu273_',
    url: 'https://leetcode.com/u/Vishnu273_/',
    icon: SiLeetcode,
    color: '#FFA116',
    bg: 'bg-[#FFA116]/10',
    border: 'border-[#FFA116]/30',
    desc: 'DSA problem solving',
  },
  {
    name: 'GeeksForGeeks',
    username: 'vishnuvarman273_',
    url: 'https://geeksforgeeks.org/profile/vishnuvarman273_',
    icon: SiGeeksforgeeks,
    color: '#2F8D46',
    bg: 'bg-[#2F8D46]/10',
    border: 'border-[#2F8D46]/30',
    desc: 'Competitive programming',
  },
  {
    name: 'GitHub',
    username: 'Vishnuvarman007',
    url: 'https://github.com/Vishnuvarman007',
    icon: SiGithub,
    color: '#333',
    bg: 'bg-slate-100 dark:bg-slate-800/50',
    border: 'border-slate-300 dark:border-slate-700',
    desc: 'Open source projects',
  },
]

const whyHireItems = [
  { emoji: '🏆', title: 'SIH 2025 Winner', desc: 'Proven ability to build innovative, real-world AI + IoT solutions under pressure.' },
  { emoji: '⚡', title: 'Full Stack Expertise', desc: 'End-to-end development with React + Vite frontend and Spring Boot backend.' },
  { emoji: '🔒', title: 'Security Aware', desc: 'Spring Security, role-based access control, and secure REST API design.' },
  { emoji: '📚', title: 'Fast Learner', desc: 'Oracle-certified, holds a patent, and consistently delivers quality code.' },
  { emoji: '🤝', title: 'Team Player', desc: 'Collaborated across hackathons at IIT Madras, Anna University, and nationals.' },
  { emoji: '🎯', title: 'Problem-First Mindset', desc: 'DSA-strong with interests in backend architecture and API design.' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 bg-white dark:bg-dark-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-accent-500/5 blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Heading */}
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-primary-600 dark:text-primary-400 mb-3">
            Get to know me
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-heading text-slate-900 dark:text-white">
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-4" />
        </motion.div>

        {/* Bio + Education */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Bio */}
          <Section>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Who I Am</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I'm <span className="font-semibold text-primary-600 dark:text-primary-400">Vishnu Varman P</span>, a passionate B.Tech Computer Science student specializing in Full Stack Java and Spring Boot development. I thrive on building scalable backend systems and clean frontend experiences.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                As the <span className="font-semibold text-amber-600 dark:text-amber-400">Smart India Hackathon 2025 Winner</span>, I've demonstrated my ability to architect and deliver production-grade AI + IoT solutions. I'm deeply interested in backend system design, REST API development, and Data Structures & Algorithms.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                With hands-on experience from my internship at <span className="font-semibold text-green-600 dark:text-green-400">NLC India Ltd.</span> and competitive appearances at IIT Madras and Anna University, I bring both technical depth and collaborative energy to every project.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <FiMapPin className="text-primary-500 w-4 h-4" /> Tamil Nadu, India
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <FiCalendar className="text-primary-500 w-4 h-4" /> 2023 – 2027
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <FiAward className="text-amber-500 w-4 h-4" /> SIH 2025 Winner
                </div>
              </div>
            </div>
          </Section>

          {/* Education */}
          <Section>
            <div className="glass-card p-6 space-y-5 bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Education</h3>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  RMK
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">B.Tech — Computer Science & Business Systems (Honors)</h4>
                  <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm">R.M.K. Engineering College</p>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <span className="text-sm text-slate-500 dark:text-slate-500 flex items-center gap-1">
                      <FiCalendar className="w-3.5 h-3.5" /> 2023 – 2027
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-500 flex items-center gap-1">
                      <FiMapPin className="w-3.5 h-3.5" /> Tamil Nadu, India
                    </span>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-green-700 dark:text-green-400 font-bold text-sm">CGPA: 8.59 / 10.0</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-dark-border pt-4">
                <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm uppercase tracking-wide">Career Objective</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  Aspiring to join a forward-thinking organization as a <strong className="text-slate-800 dark:text-slate-200">Full Stack Java / Spring Boot Developer</strong>, where I can leverage my backend expertise, AI hackathon experience, and Oracle certifications to build impactful systems and grow as an engineer.
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-dark-border pt-4">
                <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm uppercase tracking-wide">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {['Data Structures & Algorithms', 'Backend System Design', 'API Development', 'AI/ML Integration', 'Open Source'].map(i => (
                    <span key={i} className="skill-badge">{i}</span>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* Resume Timeline */}
        <Section className="mb-20">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-10">
            My <span className="gradient-text">Journey</span>
          </h3>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500 transform md:-translate-x-1/2" />
            <div className="space-y-8">
              {timelineItems.map((item, i) => {
                const Icon = item.icon
                const isEven = i % 2 === 0
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`relative flex items-start gap-6 md:gap-0 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Content */}
                    <div className={`flex-1 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <div className={`inline-block p-4 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-md hover:shadow-primary-500/10 transition-shadow card-hover`}>
                        <span className="text-xs font-bold text-primary-600 dark:text-primary-400 mb-1 block">{item.year}</span>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                      </div>
                    </div>

                    {/* Icon dot */}
                    <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg z-10 flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                    >
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    {/* Empty half (desktop) */}
                    <div className="hidden md:flex flex-1" />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </Section>

        {/* Coding Profiles */}
        <Section className="mb-20">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-8">
            Coding <span className="gradient-text">Profiles</span>
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {codingProfiles.map(({ name, username, url, icon: Icon, color, bg, border, desc }) => (
              <motion.a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`block p-5 rounded-2xl ${bg} border ${border} transition-all hover:shadow-xl cursor-pointer`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm">{name}</div>
                    <div className="text-xs text-slate-500">@{username}</div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{desc}</p>
                <div className="mt-3 text-xs font-semibold" style={{ color }}>View Profile →</div>
              </motion.a>
            ))}
          </div>
        </Section>

        {/* GitHub Stats */}
        <Section className="mb-20">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-8">
            GitHub <span className="gradient-text">Statistics</span>
          </h3>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <motion.img
              whileHover={{ scale: 1.02 }}
              src="https://github-readme-stats.vercel.app/api?username=Vishnuvarman007&show_icons=true&theme=tokyonight&hide_border=true&bg_color=1a1a2e&title_color=7c3aed&icon_color=06b6d4&text_color=94a3b8"
              alt="Vishnu's GitHub Stats"
              className="rounded-2xl max-w-sm w-full shadow-xl"
              loading="lazy"
            />
            <motion.img
              whileHover={{ scale: 1.02 }}
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=Vishnuvarman007&layout=compact&theme=tokyonight&hide_border=true&bg_color=1a1a2e&title_color=7c3aed&text_color=94a3b8"
              alt="Vishnu's Top Languages"
              className="rounded-2xl max-w-xs w-full shadow-xl"
              loading="lazy"
            />
          </div>
        </Section>

        {/* Why Hire Me */}
        <Section>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-8">
            Why <span className="gradient-text">Hire Me?</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyHireItems.map(({ emoji, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/10 transition-all"
              >
                <div className="text-3xl mb-3">{emoji}</div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">{title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>
    </section>
  )
}
