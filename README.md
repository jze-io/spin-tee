# SPIN

**SPIN** is a modern landing page for a streetwear clothing brand built around one idea: clothing that keeps up with every workout and every turn of the day.

The page presents the brand with a bold stencil-style hero, an editorial collage, a scrolling marquee, and a shop section where tee cards flip between the front and back prints. It is fully responsive and ships with a light/dark theme toggle that remembers the visitor's choice.

## Owner

SPIN clothing is owned by **Allen Belmonte**.

## Features

- Animated hero with a full-body model image, headline, call-to-actions, and theme toggle
- Light and dark mode, persisted in `localStorage`
- Editorial collage section with layered imagery and oversized type
- Infinite marquee with a flashing white-tee card (front and back)
- Shop section with product cards that flip on hover/tap
- Grouped footer with credits and links
- Responsive layout tuned for phone, tablet, and desktop

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- Plain CSS with custom properties for theming and fluid scaling

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

### Production build

```bash
npm run build
npm run preview
```

## Project Structure

```
public/images/     Local brand and product imagery
src/components/    Hero, Collage, Marquee, Shop, Footer, etc.
src/data/          Asset paths
src/hooks/         Theme and smooth-scroll hooks
src/lib/           Layout, motion, and easing helpers
src/styles/        Base, section, and responsive styles
```

## License

All brand assets and imagery belong to SPIN. Please do not reuse them without permission.
