<p align="center">
  <img src="assets/noir-readme-cover.jpg" alt="NOIR black liquid-glass artwork" width="100%">
</p>

<h1 align="center">NOIR</h1>

<p align="center">
  <strong>Sound, softened.</strong><br>
  A lightweight, interactive liquid-glass landing page built with zero frameworks.
</p>

<p align="center">
  <a href="https://amir-ali-dev.github.io/noir-liquid-glass/"><strong>View live site ↗</strong></a>
</p>

<p align="center">
  <img alt="HTML" src="https://img.shields.io/badge/HTML5-111111?style=flat-square&logo=html5&logoColor=d9ff74">
  <img alt="CSS" src="https://img.shields.io/badge/CSS3-111111?style=flat-square&logo=css&logoColor=d9ff74">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-111111?style=flat-square&logo=javascript&logoColor=d9ff74">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-d9ff74?style=flat-square&labelColor=111111">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/deployed-GitHub%20Pages-d9ff74?style=flat-square&labelColor=111111">
</p>

---

## About

NOIR is a fictional adaptive-audio product presented through a cinematic black liquid-glass interface. The experience combines organic shapes, restrained acid-lime accents, and responsive depth without a framework, build system, or external runtime dependency.

## Highlights

| Experience | Performance |
| --- | --- |
| Black liquid-glass visual system | GPU-friendly transform animations |
| Interactive player and mood controls | Off-screen animations pause automatically |
| Pointer depth on capable devices | No runtime packages or font downloads |
| Responsive desktop and mobile layout | Native browser scrolling |
| Reduced-motion accessibility | Heavy backdrop filters removed |

## Performance pass

The visual style stays intact while the expensive rendering work has been removed:

- Replaced animated `border-radius` repaints with composited transforms
- Replaced large blur filters with static radial gradients
- Removed scrolling backdrop filters from glass surfaces
- Paused motion outside the viewport and while the tab is hidden
- Disabled decorative motion on tablets and phones
- Removed continuous cursor repainting

## Project structure

```text
noir-liquid-glass/
├── assets/
│   └── noir-readme-cover.jpg
├── index.html
├── styles.css
├── script.js
├── .nojekyll
└── README.md
```

## Run locally

No installation or build command is needed:

1. Clone or download the repository.
2. Open `index.html` in a modern browser.

## Accessibility

- Semantic landmarks and descriptive labels
- Keyboard-accessible controls
- `prefers-reduced-motion` support
- Responsive typography and touch-friendly targets
- High-contrast dark palette

## Deployment

The `main` branch is deployed automatically through GitHub Pages.

<p align="center">
  Designed and built with plain HTML, CSS, and JavaScript.<br>
  <a href="https://github.com/Amir-Ali-Dev/noir-liquid-glass">Source</a> ·
  <a href="https://amir-ali-dev.github.io/noir-liquid-glass/">Live demo</a>
</p>
