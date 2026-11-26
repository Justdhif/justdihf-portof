<div align="center">

# Justdhif Portfolio

**Modern, High-Performance Personal Portfolio & Engineering Showcase**

[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-14.x-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br />

[Live Demo](https://justdhif.dev) • [Featured Projects](#-featured-projects) • [Key Engineering Highlights](#-key-engineering-highlights) • [Getting Started](#-getting-started) • [Contact](#-contact)

</div>

---

## 🌟 Overview

A production-grade, minimalist portfolio engineered for **Muhammad Dhafin (Justdhif)** — a Software Developer and Student based in Indonesia.

This project embodies the **Ponytail** engineering philosophy (*"The best code is the code you never wrote"*) paired with modern web performance patterns: zero runtime bloat, fluid 60fps animations, accessible interaction models, and an interactive 3D physical card deck.

---

## ✨ Key Engineering Highlights

### 🗂️ 1. 3D Card Deck Scroll-Stack
- **Progressive Depth Scaling**: Sticky card stack with continuous scale transitions (`1.0` $\rightarrow$ `0.96`) and subtle brightness dimming to simulate physical depth.
- **Locked Uniform Tab Offsets**: Staggered tab headers (`01` through `09`) locked with precision offsets (`26px`) that never collapse or shift during scroll.
- **Interactive Click-to-Scroll**: Clicking on any covered or exposed tab smoothly scrolls the viewport to bring that project to the top of the deck.
- **Pinned Dwell Buffer**: In-flow content buffer ensuring all 9 stacked cards remain pinned together before transitioning to subsequent sections.

### 💡 2. Interactive Spring Physics Pull-Cord Switch
- **Realistic Tension & Damping**: Custom pull-cord light switch implemented with spring physics (`stiffness: 350`, `damping: 26`).
- **Interactive Feedback**: Dynamic cord elongation, snap-release triggers, and glow states when toggling between Dark and Light mode.

### 🧭 3. Responsive Horizontal Milestone Timeline
- **Desktop & Mobile Adaptability**: Converts cleanly from a vertical milestone tracker on desktop into a scroll-driven horizontal timeline with touch support on mobile.
- **Sub-Pixel Centering**: Precise milestone indicator dots and connector lines with real-time active state spy.

### ⚡ 4. Modern Web Standards & Performance
- **Tailwind CSS v4 Zero-Warning Classes**: Universal class naming compatible with modern bundlers and IDE IntelliSense.
- **Hardware-Accelerated Rendering**: All animated surfaces utilize GPU-accelerated transforms (`transform`, `opacity`, `filter`).
- **Accessibility First**: WCAG AA color contrast compliance in both light and dark themes, visible focus rings, and semantic ARIA labeling.

---

## 🚀 Featured Projects

Explore real-world applications, developer utilities, and AI-powered systems featured in the portfolio:

| # | Project | Category | Core Stack | Links |
|:---:|---|---|---|:---:|
| **01** | **Groq AI Assistant** | AI Chat & Intelligence | React 19, Vite 7, Tailwind 4, Groq SDK | [Demo](https://groq-react.vercel.app/) • [Code](https://github.com/Justdhif/groq-react) |
| **02** | **DevKit Platform** | Developer Productivity Hub | TypeScript, Next.js, Neon Postgres, Groq AI | [Demo](https://devkit-tools-api-delta.vercel.app) • [Code](https://github.com/Justdhif/devkit-tools) |
| **03** | **CuanBuddy** | AI Fintech & Budgeting | Dart, Flutter, Next.js API, Groq Whisper | [Demo](https://cuan-buddy-api.vercel.app) • [Code](https://github.com/Justdhif/cuan_buddy) |
| **04** | **CMD Todo List** | Minimalist UNIX-style CLI | React 19, TypeScript, Tailwind 4, Vite 7 | [Demo](https://cmd-todo-list.vercel.app/) • [Code](https://github.com/Justdhif/cmd-todo-list) |
| **05** | **Bookera UKK** | Enterprise Library System | Laravel 12, Next.js 16, TypeScript, MySQL | [Code](https://github.com/Justdhif/bookera-ukk) *(Internal)* |
| **06** | **Sisfo Sarpras** | Institutional Inventory System | Laravel 10, Livewire 3, Tailwind 4, MySQL | [Code](https://github.com/Justdhif/revisi-sarpras) *(Internal)* |
| **07** | **AyaaBot (CuanHD)** | Discord Bot & 4K Image AI | Next.js 15, TypeScript, Sharp, Neon Postgres | [Demo](https://ayaabot.vercel.app) • [Code](https://github.com/Justdhif/ayaabot) |
| **08** | **AM Prem VIP** | VIP Licensing & Automation | Express.js, Next.js, TypeScript, PostgreSQL | [Demo](https://amprem-api.vercel.app) • [Code](https://github.com/Justdhif/am_prem-api) |
| **09** | **Crossword Game** | Web Interactive Game Engine | Next.js, TypeScript, Tailwind CSS, Lucide | [Demo](https://crossword-dusky.vercel.app/) • [Code](https://github.com/Justdhif/crossword) |

---

## 🛠️ Tech Stack & Architecture

- **Core Framework:** React 19 + TypeScript (Strict mode)
- **Bundler & Tooling:** Vite 8 + `@vitejs/plugin-react`
- **Styling Engine:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation & Gestures:** Framer Motion 14
- **Iconography:** Lucide React
- **Linter & Formatting:** Oxlint

---

## 💻 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (version 18+ recommended) and `npm` installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Justdhif/justdihf-portof.git
   cd justdihf-portof
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Lint and Typecheck:**
   ```bash
   npm run lint
   npm run build
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 📬 Contact & Connect

- **GitHub:** [@Justdhif](https://github.com/Justdhif)
- **Email:** [noob1234five@gmail.com](mailto:noob1234five@gmail.com)
- **LinkedIn:** [Muhammad Dhafin](https://www.linkedin.com/)

---

<div align="center">
  <sub>Crafted with passion by Muhammad Dhafin. Open source under the MIT License.</sub>
</div>
