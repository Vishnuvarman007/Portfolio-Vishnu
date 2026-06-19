import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: FiGithub, href: 'https://github.com/Vishnuvarman007', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/vishnu-varman-p/', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/Vishnu273_/', label: 'LeetCode' },
  { icon: SiGeeksforgeeks, href: 'https://geeksforgeeks.org/profile/vishnuvarman273_', label: 'GFG' },
  { icon: FiMail, href: 'mailto:vishnuvarmanp@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-slate-900 dark:bg-dark-bg border-t border-slate-800 dark:border-dark-border text-slate-300 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-primary-500/10 blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white font-bold text-lg">V</div>
              <span className="font-bold text-white text-lg">Vishnu Varman P</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Full Stack Java Developer & Spring Boot enthusiast. SIH 2025 Winner. B.Tech CSE @ R.M.K. Engineering College.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg bg-slate-800 dark:bg-dark-card border border-slate-700 dark:border-dark-border flex items-center justify-center text-slate-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors hover:translate-x-1 inline-block"
                  >
                    → {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Contact</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p>📧 <a href="mailto:vishnuvarmanp@gmail.com" className="hover:text-primary-400 transition-colors">vishnuvarmanp@gmail.com</a></p>
              <p>📱 <a href="tel:+919791251129" className="hover:text-primary-400 transition-colors">+91 9791251129</a></p>
              <p>📍 Tamil Nadu, India</p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/15 border border-green-500/30 text-green-400 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-800 dark:border-dark-border text-sm text-slate-500">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} Vishnu Varman P · Built with
            <FiHeart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            using React & Tailwind
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-1.5 text-slate-500 hover:text-primary-400 transition-colors"
          >
            <FiArrowUp className="w-4 h-4" /> Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
