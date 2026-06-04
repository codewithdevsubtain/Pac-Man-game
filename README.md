<div align="center">
  <img src="icons/icon128.png" alt="Pac-Man Logo" width="128" />

  # 🟡 Pac-Man Chrome Extension

  **Play the classic Pac-Man game directly from your Chrome toolbar!**<br>
  No install, no downloads, just click and play!

  <p>
    <img src="https://img.shields.io/badge/Manifest-v3-blue?style=flat-square" alt="Manifest V3" />
    <img src="https://img.shields.io/badge/Version-1.0.0-yellow?style=flat-square" alt="Version 1.0.0" />
    <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License MIT" />
    <img src="https://img.shields.io/badge/Platform-Chrome%20%7C%20Edge-orange?style=flat-square" alt="Platform" />
    <img src="https://img.shields.io/badge/JavaScript-ES6-yellow?style=flat-square&logo=javascript" alt="JavaScript" />
    <img src="https://img.shields.io/badge/HTML5-Canvas-orange?style=flat-square&logo=html5" alt="HTML5 Canvas" />
  </p>
</div>

---

## 📸 See It In Action

<div align="center">
  <img src="screenshots/gameplay.png" alt="Gameplay" width="45%" />
  <img src="screenshots/start_screen.png" alt="Start Screen" width="45%" />
</div>

---

## 🚀 Quick Start (Installation)

Since this is a developer extension, you can easily load it into your browser manually:

1. Open your browser's extensions page (`chrome://extensions/` or `edge://extensions/`).
2. Turn on **Developer mode** (usually a toggle in the top-right corner).
3. Click **Load unpacked** and select the folder containing this project.
4. **Pin** the extension to your toolbar for easy access!

*To start playing, just click the Pac-Man icon in your toolbar, then press `ENTER` or `SPACE`.*

---

## 🎮 Controls

| Action | Keys |
| :--- | :--- |
| **Move** | `↑` `↓` `←` `→` or `W` `A` `S` `D` |
| **Start / Restart** | `ENTER` or `SPACE` |
| **Pause / Resume** | `P` |

---

## ✨ Key Features

- **Classic Gameplay:** Authentic 28×28 tile map with wrapping tunnels, pellets, and power-ups.
- **Advanced Ghost AI:** Each ghost (Blinky, Pinky, Inky, Clyde) uses its own classic targeting strategy.
- **Power Mode:** Eat power pellets to turn the tables on the ghosts and rack up bonus points!
- **Infinite Levels:** The game gets progressively faster and harder.
- **Persistent High Score:** Your best score is saved locally, surviving browser restarts.
- **Smooth Animations:** Closing-jaw death animation, glowing power pellets, and tracking ghost eyes.

---

## 👻 Ghost AI Strategies

<div align="center">
  <img src="screenshots/ghost_ai.png" alt="Ghost AI Diagram" width="80%" />
</div>

<details>
<summary><b>Click to read detailed Ghost behaviors</b></summary>

- 🔴 **Blinky (Red):** The relentless pursuer. Targets Pac-Man's exact tile.
- 🩷 **Pinky (Pink):** The ambusher. Targets 4 tiles ahead of Pac-Man's current direction.
- 🩵 **Inky (Cyan):** The unpredictable flanker. Uses a complex vector based on both Pac-Man and Blinky's positions.
- 🟠 **Clyde (Orange):** The shy one. Chases when far away, but retreats to his corner when he gets close.

The game faithfully alternates between **Scatter** (ghosts retreat to corners) and **Chase** modes.
</details>

---

## 🛠️ Technical Details

This project is built from scratch with zero dependencies, utilizing vanilla JavaScript, HTML5 Canvas, and modern Chrome Extension features (Manifest V3).

<details>
<summary><b>View Project Structure & File Details</b></summary>

```text
pacman-extension/
├── manifest.json        # Extension config (Manifest V3)
├── popup.html           # UI structure & HUD container
├── styles.css           # Arcade-style dark theme & animations
├── game.js              # 900+ lines of pure game engine logic
├── icons/               # Toolbar icons (16px to 128px)
└── screenshots/         # README visuals
```

</details>

<details>
<summary><b>View ASCII Maze Layout</b></summary>

```text
████████████████████████████
█·············██·············█
█·████·█████·██·█████·████·█
█③████·█████·██·█████·████③█
█·████·█████·██·█████·████·█
█··························· █
█·████·██·████████·██·████·█
█·████·██·████████·██·████·█
█········██····  ····██·······█
██████·███ ██████ ███·██████
     █·███ ██████ ███·█
     █·██             ██·█
     █·██ ┌──────┐ ██·█
██████·██ │GHOST │ ██·██████
←→→→→·   │HOUSE │   ·←→→→→  ← TUNNEL
██████·██ └──────┘ ██·██████
     █·██           ██·█
     █·██████████████·█
██████·██·████████·██·██████
█············██············█
█·████·█████·██·█████·████·█
█③··██·······  ·······██··③█
███·██·██·████████·██·██·███
███·██·██·████████·██·██·███
█········██············██·······█
█·████████·██·██·████████·█
█··························· █
████████████████████████████

③ = Power Pellet   · = Normal Pellet   █ = Wall
```

</details>

---

<p align="center">
  Made with ❤️ | Licensed under the MIT License.
</p>