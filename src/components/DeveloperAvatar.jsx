import { motion } from 'framer-motion'

export default function DeveloperAvatar() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-full max-w-sm mx-auto"
    >
      {/* Glow rings */}
      <div className="absolute inset-0 rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, #06b6d4 50%, transparent 70%)' }}
      />

      <svg
        viewBox="0 0 320 380"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl"
        role="img"
        aria-label="Developer avatar of Vishnu Varman"
      >
        <defs>
          <radialGradient id="avatarBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25"/>
            <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.15"/>
            <stop offset="100%" stopColor="#0a0a14" stopOpacity="0.05"/>
          </radialGradient>
          <linearGradient id="skinTone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDDCB5"/>
            <stop offset="100%" stopColor="#F0C090"/>
          </linearGradient>
          <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed"/>
            <stop offset="100%" stopColor="#4f46e5"/>
          </linearGradient>
          <linearGradient id="laptopScreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b"/>
            <stop offset="100%" stopColor="#0f172a"/>
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b2e"/>
            <stop offset="100%" stopColor="#0f0f1a"/>
          </linearGradient>
          <filter id="softShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#7c3aed" floodOpacity="0.3"/>
          </filter>
          <clipPath id="headClip">
            <ellipse cx="160" cy="148" rx="72" ry="76"/>
          </clipPath>
        </defs>

        {/* Background circle */}
        <circle cx="160" cy="190" r="155" fill="url(#avatarBg)" />
        <circle cx="160" cy="190" r="154" fill="none" stroke="url(#shirtGrad)" strokeWidth="1" strokeOpacity="0.3"/>

        {/* Decorative dots */}
        <circle cx="40" cy="80" r="3" fill="#7c3aed" opacity="0.6"/>
        <circle cx="280" cy="100" r="2" fill="#06b6d4" opacity="0.6"/>
        <circle cx="55" cy="300" r="4" fill="#7c3aed" opacity="0.4"/>
        <circle cx="265" cy="290" r="3" fill="#06b6d4" opacity="0.5"/>

        {/* Body / shirt */}
        <ellipse cx="160" cy="340" rx="105" ry="65" fill="url(#shirtGrad)"/>
        <rect x="92" y="265" width="136" height="85" rx="12" fill="url(#shirtGrad)"/>

        {/* Shirt collar details */}
        <polygon points="138,265 160,298 160,278" fill="white" opacity="0.9"/>
        <polygon points="182,265 160,298 160,278" fill="white" opacity="0.7"/>

        {/* Neck */}
        <rect x="142" y="220" width="36" height="50" rx="10" fill="url(#skinTone)"/>

        {/* Head base */}
        <ellipse cx="160" cy="148" rx="72" ry="76" fill="url(#skinTone)" filter="url(#softShadow)"/>

        {/* Hair */}
        <ellipse cx="160" cy="80" rx="72" ry="45" fill="url(#hairGrad)"/>
        <rect x="88" y="80" width="144" height="38" fill="url(#hairGrad)"/>
        <ellipse cx="88" cy="118" rx="14" ry="20" fill="url(#hairGrad)"/>
        <ellipse cx="232" cy="118" rx="14" ry="20" fill="url(#hairGrad)"/>
        {/* Hair fade */}
        <rect x="88" y="92" width="144" height="12" fill="url(#hairGrad)" opacity="0.7"/>

        {/* Ears */}
        <ellipse cx="88" cy="152" rx="12" ry="16" fill="url(#skinTone)"/>
        <ellipse cx="232" cy="152" rx="12" ry="16" fill="url(#skinTone)"/>
        {/* Ear details */}
        <ellipse cx="88" cy="152" rx="7" ry="10" fill="#E8A87C" opacity="0.5"/>
        <ellipse cx="232" cy="152" rx="7" ry="10" fill="#E8A87C" opacity="0.5"/>

        {/* Eyes whites */}
        <ellipse cx="136" cy="152" rx="16" ry="15" fill="white"/>
        <ellipse cx="184" cy="152" rx="16" ry="15" fill="white"/>

        {/* Irises */}
        <circle cx="137" cy="153" r="10" fill="#1e1b2e"/>
        <circle cx="185" cy="153" r="10" fill="#1e1b2e"/>

        {/* Pupils */}
        <circle cx="138" cy="154" r="6" fill="#0f0f1a"/>
        <circle cx="186" cy="154" r="6" fill="#0f0f1a"/>

        {/* Eye highlights */}
        <circle cx="141" cy="150" r="3" fill="white" opacity="0.9"/>
        <circle cx="189" cy="150" r="3" fill="white" opacity="0.9"/>
        <circle cx="135" cy="156" r="1.5" fill="white" opacity="0.5"/>
        <circle cx="183" cy="156" r="1.5" fill="white" opacity="0.5"/>

        {/* Eyebrows */}
        <path d="M 120 132 Q 136 124 153 128" fill="none" stroke="#1e1b2e" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M 167 128 Q 184 124 200 132" fill="none" stroke="#1e1b2e" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Glasses frames */}
        <rect x="118" y="142" width="34" height="23" rx="8" fill="none" stroke="#7c3aed" strokeWidth="2.5"/>
        <rect x="168" y="142" width="34" height="23" rx="8" fill="none" stroke="#7c3aed" strokeWidth="2.5"/>
        {/* Nose bridge */}
        <path d="M 152 153 Q 160 151 168 153" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Temple arms */}
        <line x1="118" y1="153" x2="100" y2="160" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="202" y1="153" x2="220" y2="160" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Lens tint */}
        <rect x="118" y="142" width="34" height="23" rx="8" fill="#7c3aed" opacity="0.08"/>
        <rect x="168" y="142" width="34" height="23" rx="8" fill="#7c3aed" opacity="0.08"/>

        {/* Nose */}
        <path d="M 160 162 Q 151 176 155 183 Q 160 186 165 183 Q 169 176 160 162" fill="none" stroke="#C97B52" strokeWidth="1.5" strokeLinecap="round"/>

        {/* Mouth / smile */}
        <path d="M 142 200 Q 160 215 178 200" fill="none" stroke="#C97B52" strokeWidth="2.5" strokeLinecap="round"/>

        {/* Cheek blush */}
        <ellipse cx="118" cy="175" rx="12" ry="8" fill="#ff6b6b" opacity="0.12"/>
        <ellipse cx="202" cy="175" rx="12" ry="8" fill="#ff6b6b" opacity="0.12"/>

        {/* Laptop body */}
        <rect x="90" y="290" width="160" height="5" rx="3" fill="#1e293b"/>

        {/* Laptop lid / screen */}
        <rect x="95" y="252" width="130" height="42" rx="8" fill="url(#laptopScreen)" stroke="#334155" strokeWidth="1"/>

        {/* Screen bezel */}
        <rect x="99" y="256" width="122" height="34" rx="5" fill="#0f172a"/>

        {/* Code lines on screen */}
        <rect x="104" y="261" width="45" height="2.5" rx="1" fill="#7c3aed" opacity="0.9"/>
        <rect x="108" y="266.5" width="32" height="2.5" rx="1" fill="#06b6d4" opacity="0.8"/>
        <rect x="104" y="272" width="55" height="2.5" rx="1" fill="#7c3aed" opacity="0.6"/>
        <rect x="108" y="277.5" width="38" height="2.5" rx="1" fill="#f59e0b" opacity="0.8"/>
        <rect x="108" y="283" width="28" height="2.5" rx="1" fill="#10b981" opacity="0.7"/>

        <rect x="162" y="261" width="50" height="2.5" rx="1" fill="#06b6d4" opacity="0.7"/>
        <rect x="162" y="266.5" width="35" height="2.5" rx="1" fill="#10b981" opacity="0.8"/>
        <rect x="166" y="272" width="42" height="2.5" rx="1" fill="#f59e0b" opacity="0.6"/>
        <rect x="162" y="277.5" width="48" height="2.5" rx="1" fill="#7c3aed" opacity="0.7"/>
        <rect x="166" y="283" width="30" height="2.5" rx="1" fill="#ef4444" opacity="0.7"/>

        {/* SIH Badge (floating) */}
        <motion.g>
          <rect x="220" y="50" width="80" height="32" rx="10" fill="#7c3aed" opacity="0.9"/>
          <text x="260" y="71" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="700" fill="white">SIH 2025 🏆</text>
        </motion.g>

        {/* Java badge */}
        <rect x="18" y="140" width="62" height="28" rx="8" fill="#1e293b" opacity="0.9" stroke="#7c3aed" strokeWidth="1"/>
        <text x="49" y="159" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="#7c3aed">&lt;Java/&gt;</text>

        {/* Spring badge */}
        <rect x="238" y="188" width="72" height="28" rx="8" fill="#1e293b" opacity="0.9" stroke="#10b981" strokeWidth="1"/>
        <text x="274" y="207" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600" fill="#10b981">⚡ Spring</text>
      </svg>
    </motion.div>
  )
}
