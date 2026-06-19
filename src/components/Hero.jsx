import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from 'react-icons/fi'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/Vishnuvarman007', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/vishnu-varman-p/', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/Vishnu273_/', label: 'LeetCode' },
  { icon: SiGeeksforgeeks, href: 'https://geeksforgeeks.org/profile/vishnuvarman273_', label: 'GeeksForGeeks' },
  { icon: FiMail, href: 'mailto:vishnuvarmanp@gmail.com', label: 'Email' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-50 dark:bg-dark-bg">
      {/* Animated background */}
      <div className="absolute inset-0 grid-pattern opacity-40 dark:opacity-20" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/10 dark:bg-primary-500/15 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-500/10 dark:bg-accent-500/15 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-3xl" />
      </div>

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary-500/40 dark:bg-primary-400/40"
          style={{
            top: `${15 + i * 10}%`,
            left: `${5 + i * 12}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}

      <div className="section-container relative z-10 py-28 md:py-32 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left — Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 dark:bg-primary-500/20 border border-primary-500/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Open to opportunities
            </motion.div>

            {/* Greeting */}
            <motion.p variants={itemVariants} className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-2">
              👋 Hello, It's
            </motion.p>

            {/* Name */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 leading-tight">
              <span className="gradient-text">Vishnu Varman</span>
              <span className="block text-slate-800 dark:text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mt-1">
                P
              </span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div variants={itemVariants} className="text-xl sm:text-2xl font-semibold mb-6 h-10 flex items-center justify-center lg:justify-start gap-2">
              <span className="text-slate-600 dark:text-slate-400">I'm a </span>
              <span className="gradient-text">
                <TypeAnimation
                  sequence={[
                    'Java Developer',     1800,
                    'Spring Boot Dev',    1800,
                    'Problem Solver',     1800,
                    'Software Engineer',  1800,
                    'Tech Enthusiast',    1800,
                    'Full Stack Dev',     1800,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              B.Tech CSE student at <span className="font-semibold text-primary-600 dark:text-primary-400">R.M.K. Engineering College</span> ·
              <span className="font-semibold text-amber-600 dark:text-amber-400"> SIH 2025 Winner</span> ·
              Passionate about building scalable backends with Java & Spring Boot.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToProjects}
                className="btn-primary"
              >
                View Projects
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/vishnu_resume_in.pdf"
                download="Vishnu_Varman_Resume.pdf"
                className="btn-outline"
              >
                <FiDownload className="w-4 h-4" />
                Download Resume
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-200 dark:bg-dark-card text-slate-700 dark:text-slate-300 rounded-xl font-semibold text-sm hover:scale-105 transition-all border border-slate-300 dark:border-dark-border"
              >
                <FiMail className="w-4 h-4" />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 dark:hover:bg-primary-500 dark:hover:border-primary-500 shadow-sm hover:shadow-primary-500/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-6 mt-10 pt-8 border-t border-slate-200 dark:border-dark-border">
              {[
                { value: '8.59', label: 'CGPA' },
                { value: '3+', label: 'Projects' },
                { value: 'SIH', label: '2025 Winner' },
                { value: '2+', label: 'Certifications' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-xl sm:text-2xl font-black gradient-text">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Code Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="flex-1 flex justify-center items-center w-full max-w-xs sm:max-w-sm lg:max-w-md xl:max-w-lg"
          >
            <div className="relative">
              {/* Orbital rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-40px] rounded-full border border-dashed border-primary-500/20 dark:border-primary-400/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-80px] rounded-full border border-dashed border-accent-500/15 dark:border-accent-400/15"
              />

              {/* Glow backdrop */}
              <div className="absolute inset-0 rounded-2xl bg-primary-500/10 blur-2xl scale-110" />

              {/* Terminal card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-72 sm:w-80 bg-[#0d1117] rounded-2xl border border-primary-500/30 shadow-2xl shadow-primary-500/20 overflow-hidden"
              >
                {/* Terminal header */}
                <div className="flex items-center gap-1.5 px-4 py-3 bg-[#161b22] border-b border-slate-700/50">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-xs text-slate-400 font-mono">Main.java</span>
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                </div>

                {/* Code body */}
                <div className="p-4 font-mono text-xs leading-6 space-y-0.5">
                  <div><span className="text-purple-400">@SpringBootApplication</span></div>
                  <div><span className="text-blue-400">public class</span> <span className="text-yellow-300">Main</span> <span className="text-slate-400">{'{'}</span></div>
                  <div className="pl-4"><span className="text-blue-400">public static void</span> <span className="text-green-400">main</span><span className="text-slate-400">(</span></div>
                  <div className="pl-8"><span className="text-blue-300">String</span><span className="text-slate-400">[] args) {'{'}</span></div>
                  <div className="pl-8"><span className="text-yellow-300">SpringApplication</span></div>
                  <div className="pl-10"><span className="text-slate-400">.</span><span className="text-green-400">run</span><span className="text-slate-400">(</span><span className="text-yellow-300">Main</span><span className="text-slate-400">.class, args);</span></div>
                  <div className="pl-4"><span className="text-slate-400">{'}'}</span></div>
                  <div className="mt-1 text-slate-600">{'// REST endpoint'}</div>
                  <div><span className="text-purple-400">@GetMapping</span><span className="text-slate-400">(</span><span className="text-green-300">"/api/hello"</span><span className="text-slate-400">)</span></div>
                  <div><span className="text-blue-400">public</span> <span className="text-blue-300">String</span> <span className="text-green-400">hello</span><span className="text-slate-400">() {'{'}</span></div>
                  <div className="pl-4"><span className="text-blue-400">return</span> <span className="text-green-300">"Hello, World!"</span><span className="text-slate-400">;</span></div>
                  <div><span className="text-slate-400">{'}'}</span></div>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-green-400">$</span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="inline-block w-2 h-4 bg-green-400"
                    />
                  </div>
                </div>

                {/* Status bar */}
                <div className="px-4 py-2 bg-[#161b22] border-t border-slate-700/50 flex items-center gap-4">
                  <span className="text-xs text-green-400 font-mono">● Running</span>
                  <span className="text-xs text-slate-500 font-mono">Port: 8080</span>
                  <span className="ml-auto text-xs text-slate-600 font-mono">Java 17</span>
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -top-4 -right-6 flex items-center gap-1.5 px-3 py-1.5 bg-purple-600/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold shadow-lg shadow-purple-500/30 border border-purple-500/50 whitespace-nowrap"
              >
                🏆 SIH 2025
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [2, -2, 2] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/3 -left-12 flex items-center gap-1.5 px-3 py-1.5 bg-[#0d1117]/95 backdrop-blur-sm rounded-lg text-xs font-mono font-semibold shadow-lg border border-primary-500/40 whitespace-nowrap"
              >
                <span className="text-primary-400">{'<Java/>'}</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -5, 0], rotate: [-1, 1, -1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute bottom-6 -right-10 flex items-center gap-1.5 px-3 py-1.5 bg-[#0d1117]/95 backdrop-blur-sm rounded-lg text-xs font-semibold shadow-lg border border-green-500/40 whitespace-nowrap"
              >
                <span className="text-green-400">⚡ Spring</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-16"
        >
          <motion.button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500 hover:text-primary-500 transition-colors"
            aria-label="Scroll down"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll Down</span>
            <FiArrowDown className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
