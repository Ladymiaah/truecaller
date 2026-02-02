# Truecaller — Landing UI

**A minimal React + TypeScript + Vite landing UI built with Tailwind CSS.**

---

## ✨ Overview

This repository contains the UI for a Truecaller-inspired landing page built with:

- **React** + **TypeScript**
- **Vite** (dev server & build)
- **Tailwind CSS** for styling
- **lucide-react** for icons

The project is a small component-first UI with a responsive `Navbar` and `HeroSection` as primary examples.

---

## 🚀 Quick start

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview production build locally

```bash
npm run preview
```

5. Lint

```bash
npm run lint
```

---

## 📁 Project structure

- `src/` — Application source
  - `main.tsx` — App entry
  - `App.tsx` — Root component
  - `component/` — UI components (e.g. `Navbar.tsx`, `HeroSection.tsx`)
- `public/` — Static assets
- `vite.config.ts`, `tsconfig.json`, `tailwind.config.js` — config files

---

## 🛠️ Notes & developer tips

- The mobile navbar is implemented in `src/component/Navbar.tsx`. The mobile menu is rendered in-flow (below the `nav`) so it **pushes page content down** and uses `min-h-screen` to occupy the full viewport on mobile.

- Tailwind classes are used across components — adjust `tailwind.config.js` if you need custom colors or breakpoints.

- Icons use `lucide-react` (see `HeroSection.tsx` and `Navbar.tsx`).
