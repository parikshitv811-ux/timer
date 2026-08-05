# ChronoForm — Constructivist & 1970s Retro Productivity Machine

> **"Time is the material from which life is constructed."**

**ChronoForm** is an award-winning, high-performance web application and Pomodoro timer platform designed with a fusion of **Soviet Constructivism**, **1970s Retro Futurism**, **Swiss Typographic Design**, **Bauhaus Geometry**, and **Brutalist Web Aesthetics**.

---

## 🎨 Visual Identity & Design Philosophy

- **Bold Graphic Composition**: Oversized geometric shapes, diagonal composition bars, giant typography, and rotated labels.
- **Curated Color Tokens**: Signal Red (`#D62828`), Burnt Orange (`#D94E28`), Mustard Yellow (`#F4B400`), Olive Green (`#687864`), Deep Navy (`#13293D`), Cream (`#F5E9D8`), and Stark Black (`#111111`).
- **Tactile Paper Grain & Halftone Dot Shaders**: Authentic screen-print noise overlays, ink bleed effects, and brutalist offset shadows.
- **8 Aesthetic Themes**:
  1. *Constructivism* (Signal Red, Cream, Black, Burnt Orange)
  2. *1970s Retro* (Mustard Yellow, Burnt Orange, Navy)
  3. *Brutalist* (Stark Monochrome, Red accents, Heavy borders)
  4. *Minimal Black* (Deep Navy, Neon highlights)
  5. *Paper Poster* (Vintage cream paper, Ink bleed)
  6. *Swiss Design* (Helvetica/Space Grotesk grid)
  7. *Experimental* (Dynamic color shifts & rotated blocks)
  8. *Light Mode* (Clean high contrast)

---

## ⚙️ Core Features & Capabilities

1. **Kinetic Hero Timer Engine**:
   - Work / Short Break / Long Break / Ready state machine.
   - Preset selector (15, 20, 25, 30, 40, 45, 50, 60, 90, 120 minutes).
   - Modes: Classic Pomodoro (25/5), Deep Work (50/10), Study (40/10), Flow (90/20), Coding (50/10), Sprint (30/5), Writing (60/15), Gym, Meditation.
   - Animated SVG circular geometric countdown dial + brutalist linear progress bar.
   - Synchronized browser title countdown: `(12:21) Deep Work — ChronoForm`.

2. **Procedural Web Audio Synthesizer**:
   - Zero external audio asset dependencies!
   - 12 Ambient Channels: Rainfall, Ocean Waves, Deep Forest, Thunderstorm, Mountain Wind, Fireplace, Retro Cafe, Quiet Library, Mechanical Keyboard, Vinyl Crackle, White Noise, Pink Noise.
   - Individual channel volume sliders & master mute button.
   - Custom synthesized alarm chimes (Constructivist Bell, Vintage Chime, Mechanical Click, Digital Beep).

3. **Constructivist Task Manager**:
   - Task CRUD with priority badges (High, Medium, Low), tags, notes, and cycle estimations.
   - Link active tasks directly to your focus timer.
   - Export history to CSV and JSON formats.

4. **Kinetic Analytics & Industrial Badges**:
   - Today's focus time (formatted HH:MM:SS), session counters, daily streaks, average span.
   - 180-Day GitHub-style Activity Heatmap Calendar.
   - Unlockable Constructivist Industrial Badges (First Ignition, 10 Sessions, 100 Sessions, 100 Hour Vanguard, 7-Day Streak, etc.).

5. **Interactive Extras**:
   - **Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant keyboard search & execution for timer modes, themes, audio, tasks, and settings.
   - **Procedural Daily Poster Generator**: Generates SVG Constructivist daily exhibition posters combining geometric art and user focus stats.
   - **Fullscreen Focus Mode (`F` / `ESC`)**: Distraction-free cinematic focus display.
   - **Matrix / Analog Idle Screensaver**: Triggers after inactivity.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Space` | Start / Pause Timer |
| `R` | Reset Timer Session |
| `F` | Toggle Fullscreen Focus Mode |
| `M` | Toggle Audio Mute |
| `Ctrl + K` / `Cmd + K` | Open Command Palette |
| `ESC` | Exit Fullscreen / Close Modals |

---

## 🚀 Quick Start & Installation

```bash
# 1. Install dependencies
npm install

# 2. Setup Database & Seed Initial Data
npx prisma generate
npx prisma db push
npm run db:seed

# 3. Start Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14/15 App Router + React 18 + TypeScript
- **Styling**: Tailwind CSS + Custom SVG Shaders & Noise Filters
- **State Engine**: Zustand (Persisted client state)
- **Audio Engine**: Web Audio API (Procedural sound synthesis)
- **Database & ORM**: Prisma ORM + SQLite / PostgreSQL
- **Icons**: Lucide Icons
- **Typography**: Anton, Bebas Neue, Space Grotesk, IBM Plex Mono, Inter

---

## 📄 License

MIT License. Designed and engineered for experimental design excellence.
