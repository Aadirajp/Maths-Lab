# NST Maths Lab

Source-grounded Maths Lab companion extracted strictly from the 12 Year-1 Maths Lab PDF sheets, structured into two self-contained projects:

- **`app/`** — Offline-first Android mobile app built with React, Vite, Tailwind CSS, Framer Motion, KaTeX, and Capacitor (`com.nst.mathslab`).
- **`website/`** — Responsive Web Studio built with React 18, Vite, Tailwind CSS, Framer Motion, and KaTeX featuring the Lab Sheets Explorer, Timed Sprints & Custom Timer Tests, and Groq Vision AI Answer Checker (`qwen/qwen3.8-27b`).

## Quick Start (`website/`)

```bash
cd website
npm install
npm run dev
```

To build for production or deploy on Vercel (set **Root Directory** to `website`, **Output Directory** to `dist`):

```bash
cd website
npm run build
```

## Quick Start (`app/` Android)

```bash
cd app
npm install
npm run build && npx cap sync android
cd android && ./gradlew assembleDebug
```
