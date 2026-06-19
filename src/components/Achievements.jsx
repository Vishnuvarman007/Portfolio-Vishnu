import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiAward, FiStar, FiZap, FiBook, FiCheckCircle } from 'react-icons/fi'

const mainAchievements = [
  {
    emoji: '🏆',
    title: 'Smart India Hackathon 2025 — Winner',
    subtitle: 'Grand Finale · National Level · Government of India',
    desc: 'Built an AI-powered computer vision and IoT solution to improve safety and compliance monitoring of mine workers. Competed against thousands of teams nationwide to win India\'s largest hackathon.',
    color: 'from-amber-400 to-yellow-500',
    bg: 'bg-amber-500/10 dark:bg-amber-500/10',
    border: 'border-amber-500/30',
    glow: 'hover:shadow-amber-500/20',
    tags: ['YOLOv8', 'MobileFaceNet', 'IoT', 'RFID', 'AI/ML'],
  },
  {
    emoji: '🚀',
    title: 'E-Summit Hackathon — IIT Madras',
    subtitle: 'Participant · Prestigious National Event',
    desc: 'Competed in the prestigious E-Summit Hackathon hosted by IIT Madras, one of India\'s premier engineering institutions. Showcased innovative problem-solving in a highly competitive environment.',
    color: 'from-blue-400 to-cyan-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    glow: 'hover:shadow-blue-500/20',
    tags: ['Innovation', 'Problem Solving', 'IIT Madras'],
  },
  {
    emoji: '⚡',
    title: 'ABACUS\'25 — Anna University',
    subtitle: 'Participant · Technical Symposium',
    desc: 'Participated in ABACUS\'25, the annual technical symposium at Anna University, demonstrating technical proficiency and competitive coding skills.',
    color: 'from-purple-400 to-violet-500',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'hover:shadow-purple-500/20',
    tags: ['Anna University', 'Technical', 'Coding'],
  },
]

const certifications = [
  {
    title: 'Oracle Certified Associate: MySQL',
    issuer: 'Oracle Corporation',
    icon: '🔵',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/30',
    desc: 'Certified expertise in MySQL database design, querying, and administration.',
  },
  {
    title: 'Oracle AI Vector Search',
    issuer: 'Oracle Corporation',
    icon: '🤖',
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/30',
    desc: 'Certified in AI Vector Search capabilities within Oracle Database.',
  },
]

const patent = {
  title: 'Smart Yoga Mat With Smartphone Integration',
  status: 'Patent Published — India, 2025',
  appNo: '202541102170 A',
  icon: '📋',
  desc: 'Invented and filed a patent for a Smart Yoga Mat with integrated smartphone connectivity for real-time posture tracking and guided yoga sessions.',
}

const codingAchievements = [
  { icon: '💻', title: 'Active LeetCode Practitioner', desc: 'Consistent DSA problem solving on LeetCode', link: 'https://leetcode.com/u/Vishnu273_/' },
  { icon: '📝', title: 'GeeksForGeeks Contributor', desc: 'Programming articles and solutions on GFG', link: 'https://geeksforgeeks.org/profile/vishnuvarman273_' },
  { icon: '🔨', title: 'Full Stack Project Builder', desc: '3+ complete production-ready projects', link: 'https://github.com/Vishnuvarman007' },
  { icon: '⚙️', title: 'NLC India Intern', desc: 'Software Development Intern, May–June 2025', link: null },
]

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary-500/5 blur-3xl pointer-events-none" />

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
            Milestones & Recognition
          </p>
          <h2 className="section-heading text-slate-900 dark:text-white">
            Achievements & <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-4" />
        </motion.div>

        {/* Main Achievements */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {mainAchievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative p-6 rounded-3xl ${a.bg} border ${a.border} hover:shadow-xl ${a.glow} transition-all`}
            >
              {/* Top gradient line */}
              <div className={`absolute top-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${a.color}`} />

              <div className="text-5xl mb-4">{a.emoji}</div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1 leading-snug">{a.title}</h3>
              <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-3">{a.subtitle}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">{a.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {a.tags.map(tag => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-lg bg-white/60 dark:bg-dark-card/60 text-slate-700 dark:text-slate-300 border border-white/80 dark:border-dark-border font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications + Patent row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <FiAward className="text-primary-500" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className={`flex gap-4 p-5 rounded-2xl border ${cert.bg} transition-all hover:shadow-md`}
                >
                  <div className="text-3xl">{cert.icon}</div>
                  <div>
                    <h4 className={`font-bold ${cert.color} mb-0.5`}>{cert.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mb-1">Issued by {cert.issuer}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{cert.desc}</p>
                  </div>
                  <FiCheckCircle className="w-5 h-5 text-green-500 ml-auto flex-shrink-0 mt-0.5" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Patent */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <FiStar className="text-amber-500" /> Patents & Publications
            </h3>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-yellow-500/5 border border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/10 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{patent.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">{patent.title}</h4>
                  <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2">{patent.status}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-mono font-bold mb-3">
                    App. No: {patent.appNo}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{patent.desc}</p>
                </div>
              </div>
            </motion.div>

            {/* Internship */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-4 p-5 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/30 hover:shadow-xl hover:shadow-green-500/10 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">🏭</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Software Development Intern</h4>
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">Neyveli Lignite Corporation (NLC India Ltd.)</p>
                  <p className="text-xs text-slate-500 mt-1">May 2025 – June 2025 · Neyveli, Tamil Nadu</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Gained real-time exposure to enterprise software systems, worked under industry professionals on practical software development workflows.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Coding Achievements Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <FiZap className="text-primary-500" /> Academic & Coding Highlights
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {codingAchievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/10 transition-all"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-500">{item.desc}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-2 block">
                    View Profile →
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
