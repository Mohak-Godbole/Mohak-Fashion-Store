# Mohak Fashion Store

A premium cinematic fashion landing page with smooth GSAP-powered animations, directional model transitions, and an interactive semicircular arc navigation system.

## Live Website

**[https://mohak-fashion-store.vercel.app](https://mohak-fashion-store.vercel.app)**

## Features

- **5 Visual Themes** — Each slide pairs a unique background, model image, and logo
- **Directional Rotation** — Model images rotate clockwise or anticlockwise based on navigation direction
- **Semicircular Arc Navigation** — Bottom navigation buttons arranged on a trigonometric arc with smooth repositioning
- **Swipe Support** — Swipe left/right on mobile to switch slides
- **Keyboard Navigation** — Arrow keys to navigate between themes
- **Loading Screen** — Premium letter-by-letter reveal animation on page load
- **Smooth Crossfade Transitions** — GSAP-powered background and model layer transitions with no hard cuts
- **Mobile-First Design** — Fully responsive layout optimized for mobile, tablet, and desktop

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **GSAP 3** for animations

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
app/            → Next.js app router (layout, page, global styles)
components/     → React components (HeroScene, AnimatedLayers, ArcNavigation, etc.)
data/           → Slide data configuration
lib/            → Utilities (arc positioning math, animation helpers)
public/images/  → Asset images (backgrounds, models, logos)
```

## Updating Assets

Edit `data/slides.ts` to change images, titles, subtitles, or add new slides. Drop new PNGs into `public/images/`.
