# Orbit 3D

An interactive 3D card carousel with a neon aesthetic. Drag the scene or tap the arrow buttons to spin a glowing cylinder of cards with gradient highlights and subtle glassy shine.

## Features
- 3D scene on Framer Motion: smooth spins with snapping to individual cards.
- Adaptive sizing: width, height, and radius auto-adjust for mobile screens.
- Rich card states: hover glow, gradient overlays, titles, and descriptions.
- Gesture-friendly controls: drag to rotate, arrow buttons for precise steps.
- Realistic visuals: each card pulls a unique picsum.photos image based on keywords.

## Tech Stack
- React 19 + Vite 6 (ESM, importmap).
- Framer Motion - animations and drag handling.
- Tailwind CSS via CDN + custom CSS for the 3D scene and scrollbar.
- Lucide React - control icons.
- (Optional) Gemini API (@google/genai) - reserved for future content generation.

## Quick Start
1) Make sure Node.js 18+ and npm are installed.
2) Install dependencies:
```bash
npm install
```
3) Run the dev server (port 3000 by default):
```bash
npm run dev
```
4) Build for production and preview if needed:
```bash
npm run build
npm run preview
```

## Environment Variables
For upcoming AI features, use `GEMINI_API_KEY`. Add to `.env.local` or `.env`:
```bash
GEMINI_API_KEY=your_api_key_here
```
In `vite.config.ts`, the value is exposed to `process.env.GEMINI_API_KEY`.

## Key Files
- `App.tsx` - page shell, header, and ambient glows.
- `components/Carousel3D.tsx` - 3D carousel core, drag logic, and cards.
- `constants.ts` - radius/size config and initial items.
- `types.ts` - card types and generation status enum.
- `index.html` / `index.tsx` - entry point, Tailwind CDN, and React mounting.
- `vite.config.ts` - alias `@`, port 3000, and env passthrough.

## How to Drive the Carousel
- Click and drag (or touch-drag) the scene to spin the cylinder.
- Use the arrow buttons under the scene for step-by-step rotation.
- Swap card content easily: edit `INITIAL_ITEMS` in `constants.ts` (keywords update the images).

## Good to Know
- Fonts and Tailwind come from CDN, so no extra CSS setup is needed locally.
- If images do not load, check access to `https://picsum.photos` or swap in your own image URLs.
