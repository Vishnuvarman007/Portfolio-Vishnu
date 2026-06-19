# Vishnu Varman P — Portfolio Setup Guide

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# Opens at http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Resume File
Place your resume PDF as `public/vishnu_resume_in.pdf` so the Download Resume button works.

## Enable Contact Form Emails
In `src/components/Contact.jsx`, replace the simulated send with EmailJS:

```bash
npm install @emailjs/browser
```

Then update the `handleSubmit` function with your EmailJS service/template IDs.

Alternatively use **Formspree** — change the form action to your Formspree endpoint.

## Add LinkedIn Projects
On the Projects page, there's a live **"Projects Shared on LinkedIn"** section with an
"Add LinkedIn Project" button. Just paste your LinkedIn post URL there — no code changes needed.

## Deploy (Free)
- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: drag the `dist/` folder after `npm run build`
- **GitHub Pages**: use `vite-plugin-gh-pages`

## Project Structure
```
src/
├── context/ThemeContext.jsx   — Dark/Light mode
├── components/
│   ├── Navbar.jsx             — Responsive + hamburger
│   ├── Hero.jsx               — Landing + avatar + typing
│   ├── DeveloperAvatar.jsx    — SVG developer avatar
│   ├── About.jsx              — Bio, timeline, GitHub stats
│   ├── Skills.jsx             — Skill cards + tech stack
│   ├── Projects.jsx           — Project cards + LinkedIn section
│   ├── Achievements.jsx       — SIH, certs, patent, internship
│   ├── Contact.jsx            — Form + social links
│   ├── Footer.jsx
│   ├── ScrollProgress.jsx     — Top progress bar
│   └── ScrollToTop.jsx        — Floating button
```
