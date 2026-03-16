# Harshit Singh — 3D Developer Portfolio

A next-generation, immersive 3D developer portfolio for **Harshit Singh**, built with React, Three.js, Framer Motion, and GSAP. Designed for an Apple VisionOS-level spatial UI experience.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌐 3D Background Scene | Particle field, floating geometry, grid plane via React Three Fiber |
| 🪐 Tech Orbit | Interactive 3D orbital visualization of technologies |
| 🎬 Cinematic Hero | Animated text, parallax mouse effect, stat pills |
| 📖 About Panel | Glassmorphism card, trait grid, floating animation |
| 🗺 Timeline | Animated alternating timeline of learning journey |
| 💼 Projects | 3D tilt cards with hover expansion |
| 📊 Dashboard | Contribution heatmap, LeetCode rings, activity bars |
| 📬 Contact | Floating contact hub with social links |
| 🤖 AI Assistant | Claude-powered chatbot with local knowledge fallback |
| 💻 Terminal | Functional dev terminal with portfolio commands |
| 🎠 Loading Screen | Cinematic progress loader |
| 🖱 Custom Cursor | Glowing dot + ring cursor (desktop) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+**
- npm or pnpm

### Install & Run

```bash
# 1. Navigate to the project
cd harshit-portfolio

# 2. Install dependencies
npm install

# 3. (Optional) Set up AI Assistant
cp .env.example .env
# Edit .env and add your Anthropic API key

# 4. Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🤖 AI Assistant Setup

The AI assistant works in two modes:

### Mode 1 — Local Knowledge Base (No API Key)
Works out of the box. The assistant uses a built-in knowledge base to answer questions about Harshit. No setup needed.

### Mode 2 — Claude AI (Full Intelligence)
1. Get an API key from [console.anthropic.com](https://console.anthropic.com)
2. Create `.env` in the project root:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```
3. Restart the dev server

The assistant auto-upgrades to Claude when a valid key is detected.

---

## 💻 Terminal Commands

Type these in the floating terminal (bottom-left):

| Command | Description |
|---|---|
| `help` | Show all available commands |
| `about` | About Harshit |
| `skills` | Tech stack with progress bars |
| `projects` | Project showcase |
| `journey` | Learning timeline |
| `contact` | Contact details |
| `github` | Open GitHub profile |
| `leetcode` | Open LeetCode profile |
| `clear` | Clear terminal |
| `whoami` | Current user info |

---

## 🏗 Project Structure

```
harshit-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── three/
│   │   │   ├── BackgroundScene.jsx   # 3D particle + geometry scene
│   │   │   └── TechOrbit3D.jsx       # Interactive 3D tech orbit
│   │   ├── LoadingScreen.jsx         # Cinematic loader
│   │   ├── CustomCursor.jsx          # Glowing custom cursor
│   │   ├── Navigation.jsx            # Floating nav bar
│   │   ├── Hero.jsx                  # Landing hero section
│   │   ├── About.jsx                 # About me panel
│   │   ├── TechStack.jsx             # Tech stack + 3D orbit
│   │   ├── Timeline.jsx              # Learning journey timeline
│   │   ├── Projects.jsx              # Project showcase
│   │   ├── CodingDashboard.jsx       # GitHub/LeetCode activity
│   │   ├── Contact.jsx               # Contact hub
│   │   ├── AIAssistant.jsx           # Floating AI chat widget
│   │   └── Terminal.jsx              # Dev terminal
│   ├── data/
│   │   └── portfolioKnowledge.js     # AI knowledge base
│   ├── hooks/
│   │   └── useMouseParallax.js       # Mouse parallax & magnetic hooks
│   ├── App.jsx                       # Root component
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Global styles + Tailwind
├── .env.example
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
# Output → dist/
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

Add `VITE_ANTHROPIC_API_KEY` in Vercel project environment variables.

### Deploy to Netlify
```bash
npm run build
# Drag & drop dist/ folder to netlify.com
```

Add `VITE_ANTHROPIC_API_KEY` in Netlify → Site Settings → Environment Variables.

### Deploy to GitHub Pages
```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
"deploy": "gh-pages -d dist"

# Deploy
npm run build && npm run deploy
```

---

## ⚙ Customization

### Update Content
Edit `src/data/portfolioKnowledge.js` to update:
- Biography, skills, projects
- AI assistant knowledge base
- Contact links

### Change Colors
Edit `tailwind.config.js` — accent colors are under `theme.extend.colors.accent`.

### Add Projects
Add to the `PROJECTS` array in `src/components/Projects.jsx`.

### Add Timeline Events
Add to `TIMELINE` in `src/components/Timeline.jsx`.

---

## 🛠 Tech Stack

- **React 18** + **Vite** — Fast modern build tooling
- **React Three Fiber** + **@react-three/drei** — 3D scenes
- **Three.js** — 3D rendering
- **Framer Motion** — Animations and transitions
- **GSAP** — High-performance JS animations
- **TailwindCSS** — Utility-first styling
- **Anthropic Claude API** — AI assistant intelligence

---

## 📄 License

MIT © Harshit Singh 2026
