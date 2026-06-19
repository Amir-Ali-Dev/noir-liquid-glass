<div align="center">
  <a href="https://amir-ali-dev.github.io/noir-liquid-glass/">
    <img src=".github/assets/noir-cover.jpg" alt="NOIR — black liquid glass experience" width="100%">
  </a>

  <br><br>

  <h1>NOIR</h1>
  <p><em>Sound, softened.</em></p>

  <p>
    A cinematic, zero-dependency liquid-glass landing page.<br>
    Built to feel premium. Engineered to stay fast.
  </p>

  <p>
    <a href="https://amir-ali-dev.github.io/noir-liquid-glass/"><b>Explore the live experience</b></a>
    &nbsp;·&nbsp;
    <a href="#-quick-start"><b>Run locally</b></a>
    &nbsp;·&nbsp;
    <a href="#-inside-noir"><b>See the details</b></a>
  </p>

  <p>
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-0b0c0b?style=for-the-badge&logo=html5&logoColor=d9ff74">
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-0b0c0b?style=for-the-badge&logo=css&logoColor=d9ff74">
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-0b0c0b?style=for-the-badge&logo=javascript&logoColor=d9ff74">
    <img alt="GitHub Pages" src="https://img.shields.io/badge/LIVE-GitHub_Pages-d9ff74?style=for-the-badge&logo=github&logoColor=0b0c0b&labelColor=d9ff74&color=d9ff74">
  </p>
</div>

---

## ◈ The idea

NOIR imagines an adaptive audio product that quietly reshapes itself around your focus. The interface follows the same philosophy: a dark, tactile environment that feels alive without becoming another distraction.

> **A little less noise. A lot more you.**

The entire experience is plain HTML, CSS, and JavaScript. There is no framework, package manager, font request, or build pipeline hiding behind the glass.

<br>

## ✦ Inside NOIR

<table>
  <tr>
    <td width="50%">
      <img src=".github/assets/noir-core.jpg" alt="NOIR adaptive audio core" width="100%">
    </td>
    <td width="50%">
      <img src=".github/assets/noir-flow.jpg" alt="NOIR liquid glass flow" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Adaptive Core</b><br>
      <sub>A focused visual language built around calm, depth, and precision.</sub>
    </td>
    <td align="center">
      <b>Liquid Motion</b><br>
      <sub>Organic movement translated into lightweight composited transforms.</sub>
    </td>
  </tr>
</table>

<br>

## What makes it different

| | Feature | What it delivers |
|:--:|---|---|
| ◉ | **Black liquid glass** | Layered highlights and depth without expensive live distortion |
| ⌁ | **Motion with restraint** | Organic transforms that stay out of the way of reading and scrolling |
| ◌ | **Responsive by design** | A deliberate layout for desktop, tablet, and mobile—not a squeezed desktop page |
| ⚡ | **Native performance** | No dependencies, no build step, no framework runtime |
| ♿ | **Accessible motion** | Reduced-motion support, semantic landmarks, and keyboard-ready controls |
| ∞ | **Living details** | Player states, mood controls, reveal timing, and pointer depth on capable devices |

<br>

## Performance, without losing the atmosphere

<div align="center">

| `0` | `0` | `3` | `100%` |
|:---:|:---:|:---:|:---:|
| Runtime dependencies | Build commands | Runtime files | Vanilla web |

</div>

The performance pass is structural rather than cosmetic:

- **GPU-friendly motion** — liquid forms move with transforms instead of repainting their border geometry every frame.
- **No live blur stack** — large blur and backdrop-filter layers were replaced with static gradients and carefully tuned surfaces.
- **Viewport-aware animation** — decorative motion pauses when its section leaves the viewport.
- **Visibility-aware animation** — all motion pauses while the browser tab is hidden.
- **Mobile restraint** — costly decoration is disabled on smaller and touch-first devices.
- **Native scrolling** — no scroll-jacking library, synthetic easing loop, or oversized framework runtime.

<br>

## Visual system

```text
MIDNIGHT BLACK     #050606   — canvas
GRAPHITE GLASS     #262a26   — elevated surfaces
SOFT WHITE         #f6f7f2   — primary type
MUTED SILVER       #989d96   — supporting type
ACID LIME          #d9ff74   — energy and interaction
```

The system uses asymmetric radii, narrow rim highlights, deep graphite gradients, and a small amount of acid-lime energy. The result is recognizably glassy without relying on heavy WebGL or a 3D library.

<br>

## Project architecture

```text
noir-liquid-glass/
│
├── .github/
│   └── assets/                 # README-only artwork
│       ├── noir-cover.jpg
│       ├── noir-core.jpg
│       └── noir-flow.jpg
│
├── docs/                       # Deployable GitHub Pages site
│   ├── assets/
│   │   ├── css/
│   │   │   └── styles.css
│   │   └── js/
│   │       └── script.js
│   ├── .nojekyll
│   └── index.html
│
├── .gitignore
└── README.md
```

The repository root stays intentionally quiet: presentation assets live under `.github/`, while every file required by the live experience lives under `docs/`.

<br>

## 🚀 Quick start

### Open directly

```text
docs/index.html
```

That is it. No installation is required.

### Or clone it

```bash
git clone https://github.com/Amir-Ali-Dev/noir-liquid-glass.git
cd noir-liquid-glass
```

Then open `docs/index.html` in a modern browser.

<br>

## Interaction map

```mermaid
flowchart LR
    A[Enter NOIR] --> B[Explore the liquid core]
    B --> C[Choose a mood]
    C --> D[Read the adaptive system]
    D --> E[Begin the experience]

    V[Viewport observer] -. pauses .-> M[Decorative motion]
    R[Reduced motion] -. simplifies .-> M
```

<br>

## Browser support

| Browser | Support |
|---|:---:|
| Chrome / Edge | ✅ |
| Firefox | ✅ |
| Safari | ✅ |
| Mobile Safari / Chrome | ✅ |

Modern CSS is used with graceful fallbacks. The core content and controls remain usable when motion is reduced or advanced visual effects are unavailable.

<br>

## Deployment

The live site is served directly from `main/docs` through GitHub Pages. Every published update remains reproducible because the deployed output is the source—there is no generated build directory.

<div align="center">
  <br>
  <a href="https://amir-ali-dev.github.io/noir-liquid-glass/">
    <img alt="Open live experience" src="https://img.shields.io/badge/OPEN_THE_LIVE_EXPERIENCE-d9ff74?style=for-the-badge&logo=github&logoColor=0b0c0b">
  </a>
  <br><br>
  <sub>Designed and built with plain HTML, CSS, and JavaScript.</sub>
  <br>
  <sub>© 2026 NOIR · Crafted by <a href="https://github.com/Amir-Ali-Dev">Amir-Ali-Dev</a></sub>
</div>
