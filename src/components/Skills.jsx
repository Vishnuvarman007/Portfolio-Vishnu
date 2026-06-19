import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SiPython, SiJavascript, SiHtml5, SiCss,
  SiSpring, SiHibernate, SiMysql, SiPostgresql,
  SiGit, SiGithub, SiIntellijidea,
} from 'react-icons/si'
import { FiCode as SiJava, FiMonitor as SiVisualstudiocode } from 'react-icons/fi'
import { FiServer, FiDatabase, FiCode, FiTool, FiLayout, FiCpu } from 'react-icons/fi'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: FiCode,
    color: 'from-violet-500 to-purple-600',
    glow: 'shadow-violet-500/20',
    skills: [
      { name: 'Java', icon: SiJava, color: '#f89820', level: 90 },
      { name: 'Python', icon: SiPython, color: '#3776ab', level: 70 },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', level: 75 },
      { name: 'SQL', icon: FiDatabase, color: '#00618a', level: 85 },
    ],
  },
  {
    title: 'Frontend',
    icon: FiLayout,
    color: 'from-cyan-500 to-sky-600',
    glow: 'shadow-cyan-500/20',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#e34f26', level: 88 },
      { name: 'CSS3', icon: SiCss, color: '#1572b6', level: 80 },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', level: 75 },
      { name: 'Responsive Design', icon: FiLayout, color: '#06b6d4', level: 82 },
    ],
  },
  {
    title: 'Backend',
    icon: FiServer,
    color: 'from-emerald-500 to-green-600',
    glow: 'shadow-emerald-500/20',
    skills: [
      { name: 'Spring Boot', icon: SiSpring, color: '#6db33f', level: 88 },
      { name: 'Hibernate', icon: SiHibernate, color: '#59666c', level: 80 },
      { name: 'REST APIs', icon: FiServer, color: '#7c3aed', level: 85 },
      { name: 'Spring Security', icon: FiServer, color: '#6db33f', level: 78 },
    ],
  },
  {
    title: 'Database',
    icon: FiDatabase,
    color: 'from-orange-500 to-amber-600',
    glow: 'shadow-orange-500/20',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#00618a', level: 88 },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', level: 80 },
    ],
  },
  {
    title: 'Core CS',
    icon: FiCpu,
    color: 'from-rose-500 to-pink-600',
    glow: 'shadow-rose-500/20',
    skills: [
      { name: 'DSA', icon: FiCode, color: '#7c3aed', level: 82 },
      { name: 'OOP', icon: FiCpu, color: '#f89820', level: 90 },
      { name: 'DBMS', icon: FiDatabase, color: '#00618a', level: 85 },
      { name: 'OS & Networks', icon: FiServer, color: '#06b6d4', level: 78 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: FiTool,
    color: 'from-slate-500 to-zinc-600',
    glow: 'shadow-slate-500/20',
    skills: [
      { name: 'Git', icon: SiGit, color: '#f05032', level: 88 },
      { name: 'GitHub', icon: SiGithub, color: '#333', level: 88 },
      { name: 'VS Code', icon: SiVisualstudiocode, color: '#007acc', level: 90 },
      { name: 'IntelliJ IDEA', icon: SiIntellijidea, color: '#fe315d', level: 85 },
    ],
  },
]

function SkillBar({ level, color }) {
  return (
    <div className="w-full h-1.5 bg-slate-200 dark:bg-dark-border rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  )
}

function SkillCard({ skill }) {
  const Icon = skill.icon
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4 }}
      className="flex flex-col gap-2 p-3 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border hover:border-primary-500/40 hover:shadow-lg transition-all"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${skill.color}15` }}>
          <Icon className="w-4 h-4" style={{ color: skill.color }} />
        </div>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
        <span className="ml-auto text-xs text-slate-400 dark:text-slate-500 font-mono">{skill.level}%</span>
      </div>
      <SkillBar level={skill.level} color={skill.color} />
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-primary-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-accent-500/5 blur-3xl pointer-events-none" />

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
            What I work with
          </p>
          <h2 className="section-heading text-slate-900 dark:text-white">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-4" />
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            A full-stack toolkit spanning Java backend, Spring Boot microservices, SQL databases, and modern frontend — built through projects, hackathons, and certifications.
          </p>
        </motion.div>

        {/* Skill Category Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const CatIcon = cat.icon
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm hover:shadow-xl hover:${cat.glow} transition-all`}
              >
                {/* Card header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg`}>
                    <CatIcon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{cat.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-3">
                  {cat.skills.map(skill => (
                    <SkillCard key={skill.name} skill={skill} />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Tech Stack Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-br from-primary-600/10 to-accent-500/10 border border-primary-500/20 dark:border-primary-500/20"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center mb-6">
            Full Tech Stack at a Glance
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: 'Java', color: '#f89820' },
              { name: 'Spring Boot', color: '#6db33f' },
              { name: 'Spring Security', color: '#6db33f' },
              { name: 'Hibernate / JPA', color: '#59666c' },
              { name: 'REST APIs', color: '#7c3aed' },
              { name: 'MySQL', color: '#00618a' },
              { name: 'PostgreSQL', color: '#336791' },
              { name: 'HTML5', color: '#e34f26' },
              { name: 'CSS3', color: '#1572b6' },
              { name: 'JavaScript', color: '#f7df1e' },
              { name: 'Python', color: '#3776ab' },
              { name: 'Git', color: '#f05032' },
              { name: 'GitHub', color: '#7c3aed' },
              { name: 'VS Code', color: '#007acc' },
              { name: 'IntelliJ IDEA', color: '#fe315d' },
              { name: 'YOLOv8', color: '#06b6d4' },
              { name: 'MobileFaceNet', color: '#06b6d4' },
              { name: 'RFID / IoT', color: '#f59e0b' },
              { name: 'DSA', color: '#8b5cf6' },
            ].map(({ name, color }) => (
              <motion.span
                key={name}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-4 py-2 rounded-xl text-sm font-semibold border cursor-default transition-all"
                style={{
                  borderColor: `${color}40`,
                  color,
                  background: `${color}10`,
                }}
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
