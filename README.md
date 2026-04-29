# GenAI for Software Engineers: From Copilot to Co-worker

An immersive, interactive web application for a 2-hour live webinar that transforms how software engineers work with AI — from code completion to autonomous AI co-workers.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🎯 What Is This?

Not a slide deck. Not a video player. This is a **learning operating system** — an elite, hands-on AI masterclass where engineers interact with live AI simulations, solve challenges, build prompts, debug AI outputs, and progress from "Copilot user" to "AI co-worker architect."

Every screen is interactive. Attendees don't watch — they **do**.

---

## 🚀 Features

### 6 Progressive Learning Modules

| Module | Title | Interactive Elements |
|--------|-------|---------------------|
| 1 | **Code Completion Mastery** | Code Playground with simulated Copilot suggestions |
| 2 | **AI-Powered Debugging** | Bug Hunt Simulator + Prompt Refinement Lab |
| 3 | **Architecture Assistance** | System Design Canvas + AI Architect Chat |
| 4 | **AI Agents & Co-workers** | Agent Co-worker Simulator + Role-Play |
| 5 | **Fine-Tuning Sandbox** | Parameter Tuning + A/B Model Evaluator |
| 6 | **Enterprise AI Workflows** | AI Ops Dashboard + Security Scanner |

### Interactive Components
- 🎮 **CodePlayground** — Monaco-style editor with ghost text AI suggestions
- 🎯 **PromptLab** — Write prompts, get AI-scored responses (0-10 scale)
- 📊 **QuizComponent** — A/B comparisons with detailed explanations
- 🏆 **Leaderboard** — Real-time rankings with XP and badges
- 📚 **Resource Hub** — Post-webinar downloads, certificates, workshops

### Gamification
- ⚡ 600 XP total across 6 modules
- 🎖️ 9 badges (6 module + 3 special)
- 🏆 Certificate tiers: Bronze, Silver, Gold, Platinum
- 📊 Live leaderboard with cohort progress

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Vanilla CSS (dark theme, glassmorphism, micro-animations) |
| Typography | Inter + JetBrains Mono |
| Animations | CSS keyframes + transitions |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css              # Design system (500+ lines)
│   ├── layout.tsx               # Root layout with SEO metadata
│   ├── page.tsx                 # Landing/Lobby page
│   ├── module/[id]/page.tsx     # Module classroom (split-pane)
│   ├── leaderboard/page.tsx     # Live leaderboard + badges
│   └── resources/page.tsx       # Post-webinar resource hub
├── components/
│   ├── Navbar.tsx               # Global navigation bar
│   ├── CodePlayground.tsx       # Simulated Copilot experience
│   ├── PromptLab.tsx            # Prompt engineering + scoring
│   └── QuizComponent.tsx        # A/B comparison quizzes
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm 11+

### Installation

```bash
# Clone the repository
git clone https://github.com/writersrinivasan/webinarnotesprep.git
cd webinarnotesprep

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 📖 Pages

### Landing / Lobby (`/`)
Hero section with gradient title, live attendee counter, countdown timer, 6 module preview cards with lock/unlock states, pre-session skill check modal, and profile card with XP tracking.

### Module 1 Classroom (`/module/1`)
Split-pane layout: 30% instructor panel (narrative, concept cards) + 70% workspace (code editor, prompt lab, quizzes). 5-step progression within the module.

### Leaderboard (`/leaderboard`)
Top 10 rankings, cohort progress bar, current user highlight, and badge showcase with glow animations.

### Resources (`/resources`)
Session replay, downloadable PDFs, exercise code solutions, completion certificate with LinkedIn sharing, advanced workshop upsells, and community links.

---

## 🎨 Design System

- **Theme**: Deep dark (`#0a0a12`) with purple/cyan gradients
- **Glass effects**: `backdrop-filter: blur()` on all cards and panels
- **Animations**: `fadeInUp`, `float`, `pulse-dot`, `glow-pulse`
- **Responsive**: Mobile-first with breakpoints at 768px

---

## 🗺️ Roadmap

- [x] Phase 1: Foundation (scaffold, design system, landing page)
- [x] Phase 2: Core Experience (code playground, prompt lab, quiz, leaderboard, resources)
- [ ] Phase 3: Advanced Modules (architecture canvas, agent simulator, fine-tuning sandbox)
- [ ] Phase 4: Real-Time (WebSocket sync, instructor panel, live polls)
- [ ] Phase 5: Backend (PostgreSQL, auth, OpenAI API, admin dashboard)

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 👤 Author

Built by [@writersrinivasan](https://github.com/writersrinivasan)
