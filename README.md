# Kahf Web — Cinematic Experience

An immersive, scroll-driven cinematic web experience built with React, Vite, Tailwind CSS, and GSAP. It features frame-by-frame canvas animation synchronized with scroll progression, transitioning through atmospheric cave exploration scenes into an interactive architectural "Think Tank" section.

## 🚀 Live Demo & Visuals

### 🎥 Scroll Exploration Video
<p align="center">
  <video src="docs/media/kahf-scroll-demo.mp4" width="100%" controls autoplay muted loop></video>
</p>

### 📱 Cinematic Preview GIF
<p align="center">
  <img src="docs/media/kahf-scroll-demo-preview.gif" alt="Kahf Scroll Preview" width="100%" />
</p>

---

## 📸 Key Screenshots

| Intro & Atmosphere | Scene 1 Transition |
| :---: | :---: |
| ![Intro](docs/media/01-intro.jpg) | ![Scene 1](docs/media/02-scene-1.jpg) |
| *Initial dark ambient landing* | *First cave scene frame sequence* |

| Scene 2 Transition | Think Tank Section |
| :---: | :---: |
| ![Scene 2](docs/media/03-scene-2.jpg) | ![Think Tank](docs/media/04-think-tank.jpg) |
| *Deep tunnel exploration* | *Architectural transition (`#E0D3AF`)* |

| Insight Cards Grid | Micro-Essays & Foyer |
| :---: | :---: |
| ![Cards](docs/media/05-insight-cards.jpg) | ![Essays](docs/media/06-micro-essays.jpg) |
| *Refined editorial layout* | *Subterranean philosophy & thought* |

| Newsletter & Foyer CTA | Mobile Experience |
| :---: | :---: |
| ![Newsletter](docs/media/07-newsletter.jpg) | ![Mobile](09-mobile-insights.jpg) |
| *Custom interactive forms* | *Responsive touch layouts* |

---

## 🛠️ Tech Stack

- **Framework:** React 18, Vite 5
- **Styling:** Tailwind CSS, Custom Glassmorphism UI
- **Animations & Scroll:** GSAP (GreenSock Animation Platform) + ScrollTrigger
- **Media Delivery:** Optimized sequential frame rendering via HTML5 `<canvas>`

## 📂 Project Structure

```text
kahf-web/
├── src/
│   ├── components/
│   │   ├── Canvas.jsx          # Frame-by-frame canvas renderer
│   │   ├── Header.jsx          # Glassmorphic floating header
│   │   ├── IntroPhrases.jsx    # Cinematic entry text
│   │   ├── Loader.jsx          # Asynchronous asset loader
│   │   └── ThinkTank/          # Architectural insights & essays
│   ├── hooks/
│   │   └── useFrameScroll.js   # GSAP ScrollTrigger hook
│   ├── App.jsx                 # Scene manager
│   └── index.css               # Global styles & Tailwind
├── public/
│   └── scenes/                 # Frame sequences (Scene 1 & Scene 2)
└── docs/
    └── media/                  # Videos, GIFs, and screenshots
```

## ⚙️ Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Assil10/kahf-web.git
   cd kahf-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📄 License

MIT © Assil Khaldi
