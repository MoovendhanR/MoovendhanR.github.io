# Moovendhan R — Portfolio

A personal portfolio for Moovendhan R, a Full-Stack Engineer focused on fintech, payments, browser automation, and AI agents.

Live site: [https://moovendhanr.github.io](https://moovendhanr.github.io)

## Experience

The site offers two views:

- **3D journey** — the default experience on browsers with WebGL support. It presents the portfolio as a scroll-driven ride with chapter navigation, optional sound, and automatic/high/low graphics quality modes.
- **Classic portfolio** — a responsive React site with about, experience, skills, projects, testimonials, and contact sections. Open `?view=classic` or use the **Classic view** link from the journey.

The 3D journey automatically falls back to the classic portfolio when WebGL is unavailable.

## Features

- Scroll-driven Three.js journey with chapter-based navigation
- Adaptive graphics quality and optional ambient sound
- Responsive classic portfolio layout
- Work experience and technical skills
- Featured project and testimonial sections
- Resume download
- EmailJS-powered contact form
- GitHub Pages deployment

## Tech Stack

- React 18
- Create React App
- Three.js
- Swiper
- React Icons
- EmailJS
- gh-pages

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install

```bash
npm install
```

### Run Locally

```bash
npm start
```

The development server runs at `http://localhost:3000`.

To open the classic portfolio directly:

```text
http://localhost:3000/?view=classic
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Run the app in development mode |
| `npm test` | Run tests in interactive watch mode |
| `npm run build` | Create an optimized production build in `build/` |
| `npm run deploy` | Build and deploy `build/` to GitHub Pages |
| `npm run eject` | Eject Create React App configuration (irreversible) |

## Deployment

The project is configured for GitHub Pages through the `homepage` field in `package.json`.

```bash
npm run deploy
```

This runs the production build and publishes the `build/` directory to the `gh-pages` branch.

## Project Structure

```text
src/
├── App.jsx                 # Chooses the 3D journey or classic portfolio
├── components/
│   ├── header/
│   ├── intro/
│   ├── work/
│   ├── experience/
│   ├── portfolio/
│   ├── testimonials/
│   ├── contact/
│   └── footer/
├── journey/
│   ├── Journey.jsx         # Scroll-driven 3D experience
│   ├── chapters.js         # Journey content and links
│   ├── world.js            # Three.js scene and animation
│   └── sound.js            # Optional journey audio
└── assets/                 # Images and resume
```

## Browser Support

The classic portfolio works without WebGL. The 3D journey requires a browser with WebGL support; unsupported devices automatically use the classic view.
