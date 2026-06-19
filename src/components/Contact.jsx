import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiDownload, FiCheckCircle } from 'react-icons/fi'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'vishnuvarmanp@gmail.com', href: 'mailto:vishnuvarmanp@gmail.com', color: 'text-red-500' },
  { icon: FiPhone, label: 'Phone', value: '+91 9791251129', href: 'tel:+919791251129', color: 'text-green-500' },
  { icon: FiMapPin, label: 'Location', value: 'Tamil Nadu, India', href: null, color: 'text-blue-500' },
]

const socialLinks = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/Vishnuvarman007', color: '#333', bg: 'bg-slate-100 dark:bg-slate-800', hover: 'hover:bg-slate-800 hover:text-white dark:hover:bg-slate-700' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/vishnu-varman-p/', color: '#0077b5', bg: 'bg-blue-50 dark:bg-blue-900/20', hover: 'hover:bg-[#0077b5] hover:text-white' },
  { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/Vishnu273_/', color: '#FFA116', bg: 'bg-orange-50 dark:bg-orange-900/20', hover: 'hover:bg-[#FFA116] hover:text-white' },
  { icon: SiGeeksforgeeks, label: 'GFG', href: 'https://geeksforgeeks.org/profile/vishnuvarman273_', color: '#2F8D46', bg: 'bg-green-50 dark:bg-green-900/20', hover: 'hover:bg-[#2F8D46] hover:text-white' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSending(true)
    // Simulate send (replace with EmailJS / Formspree in production)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section className="py-24 bg-white dark:bg-dark-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-primary-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-accent-500/5 blur-3xl pointer-events-none" />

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
            Let's connect
          </p>
          <h2 className="section-heading text-slate-900 dark:text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-4" />
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            I'm actively looking for opportunities as a Java Developer / Spring Boot Developer / Full Stack Developer. Whether you have a role, project, or just want to connect — drop me a message!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact info cards */}
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-primary-500/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border flex items-center justify-center flex-shrink-0">
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-500 font-medium uppercase tracking-wide">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-slate-900 dark:text-white">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Find me on</h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ icon: Icon, label, href, color, bg, hover }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${bg} border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 ${hover} text-sm font-semibold transition-all`}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                    {label}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Resume download */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/vishnu_resume_in.pdf"
              download="Vishnu_Varman_Resume.pdf"
              className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-primary-600/10 to-accent-500/10 border border-primary-500/30 hover:border-primary-500/60 hover:shadow-lg hover:shadow-primary-500/10 transition-all group"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Download My Resume</p>
                <p className="text-sm text-slate-500 dark:text-slate-500">PDF · Updated 2025</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                <FiDownload className="w-5 h-5" />
              </div>
            </motion.a>

            {/* Availability badge */}
            <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-green-500/10 border border-green-500/30">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
              <p className="text-green-700 dark:text-green-400 font-semibold text-sm">
                Available for full-time Java / Spring Boot / Full Stack roles
              </p>
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border space-y-5">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Send a Message</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Java Developer Opportunity at XYZ"
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Hello Vishnu, I'd like to discuss..."
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending || sent}
                whileHover={!sending && !sent ? { scale: 1.02 } : {}}
                whileTap={!sending && !sent ? { scale: 0.98 } : {}}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all ${
                  sent
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                    : 'btn-primary'
                } disabled:opacity-70`}
              >
                {sent ? (
                  <>
                    <FiCheckCircle className="w-5 h-5" />
                    Message Sent! I'll reply soon.
                  </>
                ) : sending ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
                💡 Tip: To enable actual email delivery, integrate <strong>EmailJS</strong> or <strong>Formspree</strong> in this component.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
