# 🟡 Pac-Man Chrome Extension

> **Play the classic Pac-Man game directly from your Chrome toolbar — no install, no downloads, just click and play!**

![Manifest Version](https://img.shields.io/badge/Manifest-v3-blue?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-yellow?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-Chrome%20%7C%20Edge-orange?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=flat-square&logo=javascript)
![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas-orange?style=flat-square&logo=html5)

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [How to Install (Load Unpacked)](#-how-to-install-load-unpacked)
- [How to Run / Play](#-how-to-run--play)
- [Controls](#-controls)
- [Game Mechanics](#-game-mechanics)
- [Ghost AI Behaviour](#-ghost-ai-behaviour)
- [Scoring System](#-scoring-system)
- [Technical Architecture](#-technical-architecture)
- [File Reference](#-file-reference)
- [Customisation](#-customisation)
- [Browser Compatibility](#-browser-compatibility)
- [Contributing](#-contributing)

---

## 🎮 About

**Pac-Man Chrome Extension** is a full-featured, pixel-faithful recreation of the classic 1980 Namco arcade game, built entirely in **vanilla JavaScript**, **HTML5 Canvas**, and **CSS** — packaged as a **Chrome Extension (Manifest V3)**.

Click the Pac-Man icon in your Chrome toolbar and instantly play a fully-functional Pac-Man game in a 560×656 px popup window. No external libraries. No server. No data collection. Pure retro fun, right inside your browser.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🗺️ **Classic Maze** | Authentic 28×28 tile Pac-Man maze with walls, pellets, power pellets, ghost house & tunnel |
| 👻 **4 Unique Ghosts** | Blinky, Pinky, Inky, Clyde — each with their own AI targeting strategy |
| 🔮 **Power Mode** | Eat power pellets to frighten ghosts and eat them for bonus points |
| 📈 **Level Progression** | Unlimited levels — speed scales up each level |
| ❤️ **3 Lives** | Classic 3-life system with visual life icons |
| 🏆 **Persistent High Score** | Stored in `localStorage`, survives extension restarts |
| ⏸️ **Pause / Resume** | Press `P` anytime |
| 💀 **Death Animation** | Smooth Pac-Man closing-jaw death animation |
| ✨ **Animated Power Pellets** | Pulsing glow animation on power pellets |
| 👁️ **Ghost Eye Tracking** | Ghost pupils move to look in their travel direction |
| 🎨 **Full HUD** | Score, High Score, Lives, Level — all always visible |
| 🔄 **Tunnel Wrapping** | Walk off one side of the screen and appear on the other |
| 🌐 **Scatter / Chase** | Authentic ghost mode alternation schedule |

---

## 📁 Project Structure

```
pacman-extension/
│
├── manifest.json        # Chrome Extension manifest (v3)
├── popup.html           # Extension popup UI — game container & HUD
├── styles.css           # All styling — dark theme, HUD, overlays, animations
├── game.js              # Complete game engine (943 lines)
│
└── icons/
    ├── icon16.png       # Toolbar icon (16×16)
    ├── icon32.png       # Toolbar icon (32×32)
    ├── icon48.png       # Extensions page icon (48×48)
    └── icon128.png      # Chrome Web Store icon (128×128)
```

---

## 📸 Screenshots & Visuals

### 🎬 Gameplay — In Action
![Gameplay Screenshot](screenshots/gameplay.png)

> *28×28 tile maze · 4 ghosts with unique AI · Live Score & HUD · Power Mode*

---

### 🚀 Start Screen
![Start Screen](screenshots/start_screen.png)

> *Press `ENTER` or `SPACE` to begin. Arrow Keys / WASD to move.*

---

### 💀 Game Over Screen
![Game Over](screenshots/gameover.png)

> *Final score and high score displayed. Press `ENTER` to restart.*

---

### 👻 Ghost AI — How Each Ghost Thinks
![Ghost AI Diagram](screenshots/ghost_ai.png)

| Ghost | Color | Strategy | Scatter Corner |
|---|---|---|---|
| **Blinky** | 🔴 Red | Directly chases Pac-Man | Top-Right |
| **Pinky** | 🩷 Pink | Targets 4 tiles *ahead* of Pac-Man | Top-Left |
| **Inky** | 🩵 Cyan | Complex: uses Blinky + Pac-Man vector | Bottom-Right |
| **Clyde** | 🟠 Orange | Chases if far, flees if close (<8 tiles) | Bottom-Left |

---

### 🗺️ Maze Layout (ASCII)

```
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

---

## 🚀 How to Install (Load Unpacked)

Since this is a developer extension (not published to the Chrome Web Store), you load it manually:

### Step 1 — Open Chrome Extensions Page
```
chrome://extensions
```
Or: Chrome Menu → **More Tools** → **Extensions**

### Step 2 — Enable Developer Mode
Toggle **Developer Mode** in the top-right corner of the Extensions page.

### Step 3 — Load Unpacked
1. Click **"Load unpacked"**
2. Browse to and select the `pacman-extension/` folder
3. Click **Select Folder**

### Step 4 — Pin the Extension
- Click the puzzle-piece 🧩 icon in the Chrome toolbar
- Find **"Pac-Man Game"**
- Click the pin 📌 icon to pin it to your toolbar

The Pac-Man icon will now appear permanently in your Chrome toolbar.

> **Microsoft Edge users**: The same steps work on Edge via `edge://extensions`.

---

## ▶️ How to Run / Play

1. Click the **Pac-Man icon** in your Chrome toolbar
2. The game popup opens (560×656 px)
3. Press **`ENTER`** or **`SPACE`** to start
4. Use **Arrow Keys** or **WASD** to control Pac-Man
5. Eat all pellets to advance to the next level
6. Avoid ghosts — unless you've eaten a power pellet!

---

## 🕹️ Controls

| Key | Action |
|---|---|
| `↑` / `W` | Move Up |
| `↓` / `S` | Move Down |
| `←` / `A` | Move Left |
| `→` / `D` | Move Right |
| `ENTER` / `SPACE` | Start Game / Restart |
| `P` | Pause / Resume |

> **Note**: Direction input is **buffered** — you can press the next direction early and Pac-Man will turn as soon as he reaches the next valid tile intersection.

---

## 🎮 Game Mechanics

### The Maze
- **28 columns × 28 rows** of tiles
- **Tile types**:
  - `WALL` — Solid blue walls, impassable
  - `PELLET` — Small dots, worth 10 points each
  - `POWER` — Pulsing large dots, worth 50 points, activates Power Mode
  - `EMPTY` — Open floor
  - `GHOST_DOOR` — Pink barrier, only ghosts can pass through
  - `GHOST_HOUSE` — Ghost respawn area (centre of maze)
- **Tunnel**: Row 14 has a side-exit tunnel — walk off the left edge and wrap to the right, and vice versa.

### Pac-Man Movement
- Pac-Man moves at **2 px/frame** (speed 2)
- Movement is **tile-aligned** — turns only happen at tile grid intersections
- Input is **queued**: pressing a direction slightly early is remembered and applied at the next valid intersection
- Speed increases each level: `speed = min(2 + level × 0.15, 3.5)` capping at 3.5

### Lives & Death
- You start with **3 lives**
- Touching a non-frightened ghost triggers the **death animation** (Pac-Man's jaw slowly closes)
- After 1.8 seconds, positions reset — or if lives = 0, Game Over
- Lives are displayed as small Pac-Man icons in the bottom HUD

### Level Progression
- Clear all pellets and power pellets to **advance to the next level**
- A "LEVEL UP!" overlay appears for 2.5 seconds before the next level begins
- Ghost speed also scales: `1.5 + (level - 1) × 0.1`

### Power Mode
- Eating a **power pellet** activates Power Mode for `300 + level × 20` frames (~5–8 seconds)
- All ghosts outside the ghost house turn **blue (frightened)**
- Frightened ghosts move **randomly**
- Pac-Man can eat frightened ghosts for bonus points
- Ghost score multiplies: 200 → 400 → 800 → 1600 per ghost eaten in one Power Mode session
- Ghosts flash white as Power Mode is about to expire

---

## 👻 Ghost AI Behaviour

Each ghost has a **unique targeting strategy** in Chase mode, faithful to the original game:

### 🔴 Blinky ("Shadow")
- **Chase target**: Pac-Man's exact current tile
- **Scatter corner**: Top-right `(25, 0)`
- **Starts**: Outside the ghost house, immediately active
- **Behaviour**: Relentlessly pursues Pac-Man

### 🩷 Pinky ("Speedy")
- **Chase target**: 4 tiles ahead of Pac-Man's current direction
- **Scatter corner**: Top-left `(2, 0)`
- **Starts**: Inside ghost house, exits after ~1 second (60 frames)
- **Behaviour**: Tries to ambush Pac-Man from the front

### 🩵 Inky ("Bashful")
- **Chase target**: Complex — based on Pac-Man's position *and* Blinky's position:
  - Take the tile 2 ahead of Pac-Man → double the vector from Blinky to that tile
- **Scatter corner**: Bottom-right `(27, 27)`
- **Starts**: Inside ghost house, exits after ~3 seconds (180 frames)
- **Behaviour**: Unpredictable and erratic, depends on both Pac-Man and Blinky

### 🟠 Clyde ("Pokey")
- **Chase target**: If >8 tiles from Pac-Man → chase Pac-Man; else → retreat to scatter corner
- **Scatter corner**: Bottom-left `(0, 27)`
- **Starts**: Inside ghost house, exits after ~5 seconds (300 frames)
- **Behaviour**: Approaches but backs off when too close — least threatening ghost

### Ghost Mode Schedule (Scatter ↔ Chase)

The game alternates ghosts between **Scatter** (retreat to corners) and **Chase** (hunt Pac-Man) following the classic schedule:

| Phase | Mode | Duration |
|---|---|---|
| 1 | Scatter | 7 sec (420 frames) |
| 2 | Chase | 20 sec (1200 frames) |
| 3 | Scatter | 7 sec (420 frames) |
| 4 | Chase | 20 sec (1200 frames) |
| 5 | Scatter | 5 sec (300 frames) |
| 6 | Chase | 20 sec (1200 frames) |
| 7 | Scatter | 5 sec (300 frames) |
| 8 | Chase | Permanent |

> Power Mode pauses the mode schedule timer. After Power Mode ends, the schedule resumes.

### Eaten Ghost Behaviour
- When eaten, a ghost becomes **invisible** (eyes only) and **rushes straight back** to the ghost house at speed 3
- On arrival, it resets to the **current ghost mode** and rejoins the game

---

## 🏆 Scoring System

| Action | Points |
|---|---|
| Eat a pellet | **10** |
| Eat a power pellet | **50** |
| Eat 1st ghost (Power Mode) | **200** |
| Eat 2nd ghost (same Power Mode) | **400** |
| Eat 3rd ghost (same Power Mode) | **800** |
| Eat 4th ghost (same Power Mode) | **1,600** |

- **High Score** is persisted in `localStorage` under the key `pacman_hs`
- High score survives browser restarts and extension updates
- Score is updated in real-time in the top HUD

---

## 🏗️ Technical Architecture

### Game Loop
The engine uses `requestAnimationFrame` with a **60 FPS cap** (`FRAME_MS = 1000/60 ≈ 16.67ms`):

```
requestAnimationFrame(gameLoop)
  └─ movePacman()          — pixel-precise movement with grid snapping
  └─ moveGhosts()          — per-ghost movement + house exit timer
  └─ checkPellets()        — tile-based collection + level clear check
  └─ checkGhostCollisions()— pixel overlap detection
  └─ updatePowerMode()     — countdown frightened timer
  └─ updateGhostModes()    — scatter/chase schedule
  └─ drawMaze()            — render walls, pellets, power pellets
  └─ drawGhost() × 4       — render ghost bodies + eye tracking
  └─ drawPacman()          — animated mouth + direction-aware rotation
  └─ drawHUD()             — DOM update for score/lives/level
```

### Key Constants (`game.js`)

| Constant | Value | Description |
|---|---|---|
| `CELL` | 20 px | Tile size in pixels |
| `COLS` | 28 | Grid width |
| `ROWS` | 28 | Grid height (31 rows in map) |
| `FPS` | 60 | Target frame rate |
| `FRAME_MS` | ~16.67 ms | Minimum frame interval |

### State Object
```js
state = {
  score,          // Current score
  highScore,      // Persisted best score (localStorage)
  lives,          // Remaining lives (starts at 3)
  level,          // Current level (starts at 1)
  running,        // Is the game loop active?
  gameOver,       // Is game over?
  paused,         // Is game paused?
  powerMode,      // Is power mode active?
  powerTimer,     // Frames remaining in power mode
  ghostEatMultiplier, // 1–4, for scoring chain
  frameCount,     // Total rendered frames
  currentGhostMode    // 'scatter' | 'chase'
}
```

### Canvas Setup
- Canvas: `560 × 560 px` (`28 tiles × 20 px/tile`)
- Total popup height: `560 + 52 (top HUD) + 44 (bottom HUD) = 656 px`
- Background: `#000010` (near-black with blue tint)
- Walls: `#1a1aff` fill with `#4444ff` inner border
- Pellets: `#FFB8AE` (warm pink-white)
- Power Pellets: Animated `rgba(255, 184, 174, pulse)` with sinusoidal opacity

### Rendering Details
- **Pac-Man**: Arc-based, animates mouth angle `0.05 → 0.28π rad`, rotates to face direction
- **Ghosts**: Semi-circle head + 4-bump wavy skirt, frightened face with X eyes and squiggly mouth
- **Ghost eyes**: White circles + directional pupils that follow movement direction
- **Death animation**: `deathFrame` 0→1, mouth angle sweeps to close the body

---

## 📄 File Reference

### [`manifest.json`](manifest.json)
Chrome Extension Manifest V3 configuration:
- **`manifest_version`**: `3` (required for modern Chrome)
- **`name`**: "Pac-Man Game"
- **`version`**: "1.0.0"
- **`action.default_popup`**: `popup.html` — the game UI
- **`action.default_title`**: "Pac-Man" — tooltip on hover
- Icons declared for sizes: 16, 32, 48, 128

### [`popup.html`](popup.html)
The game's HTML shell:
- **`#game-wrapper`** — outer flex container
- **`#hud`** — top bar with SCORE, logo, HIGH SCORE
- **`#canvas-container`** — holds the `<canvas>` and all overlay `<div>`s
- **`#gameCanvas`** — 560×560 HTML5 Canvas (the entire game renders here)
- **Overlays**: `#overlay` (start), `#gameover-overlay`, `#levelup-overlay`, `#paused-overlay`
- **`#bottom-hud`** — lives icons, level display, pause hint

### [`styles.css`](styles.css)
- Dark arcade theme, `#000` background, `Courier New` monospace font
- Gold (`#FFD700`) for scores and Pac-Man
- Blue (`#1a1aff`) for walls and HUD borders
- `@keyframes pulse` — fades opacity for titles and power pellets
- `@keyframes blink` — defined for future use
- Fixed 560px width — matches extension popup and canvas

### [`game.js`](game.js)
The complete 943-line game engine, organized into 22 sections:

| Section | Lines | Description |
|---|---|---|
| 1. Constants | 1–35 | Grid size, FPS, tile types, ghost names/colors |
| 2. Maze Template | 37–74 | 28×28 tile map (`MAZE_BASE` array) |
| 3. Game State | 76–96 | `state` object, `localStorage` high score |
| 4. Pac-Man | 98–112 | Pac-Man position, direction, mouth, speed |
| 5. Ghosts | 114–170 | `createGhosts()` — 4 ghost objects with all properties |
| 6. Canvas Setup | 172–176 | `canvas` + `ctx` references |
| 7. Maze Functions | 178–201 | `initMaze()`, `getTile()`, `isWalkable()` |
| 8. Drawing | 203–414 | `drawMaze()`, `drawPacman()`, `drawGhost()`, `drawHUD()` |
| 9. Pac-Man Movement | 416–459 | Grid-aligned movement, tunnel wrap |
| 10. Ghost Movement | 461–531 | Per-ghost movement, house bobbing, eaten return |
| 11. Ghost Direction | 533–607 | `exitHouse()`, `chooseGhostDir()` — all 4 AI strategies |
| 12. Collision | 609–653 | `checkPellets()`, `checkGhostCollisions()` |
| 13. Power Mode | 655–682 | Activate/update power mode, frighten ghosts |
| 14. Ghost Mode Schedule | 684–715 | Scatter/Chase alternation timer |
| 15. Scoring | 717–726 | `addScore()` with high score persistence |
| 16. Lives / Death | 728–767 | Death animation, `resetPositions()` |
| 17. Level Transitions | 769–788 | `nextLevel()`, speed scaling |
| 18. Game Over | 790–799 | `triggerGameOver()` |
| 19. Overlay Helpers | 801–813 | `showOverlay()`, `hideOverlay()` |
| 20. Init / Start / Restart | 815–841 | `startGame()`, `restartGame()` |
| 21. Game Loop | 843–878 | `gameLoop()` — delta-time capped RAF loop |
| 22. Keyboard Input | 880–928 | Arrow keys, WASD, ENTER, SPACE, P |
| Boot | 930–943 | IIFE: draws static start screen |

---

## 🎨 Customisation

You can tweak the following to personalise the game:

### Change Ghost Speed
In `createGhosts()` in `game.js`, modify the base speed:
```js
speed: 1.5 + (state.level - 1) * 0.1,
// ↑ increase base or multiplier for faster ghosts
```

### Change Pac-Man Speed
In `startGame()`:
```js
pacman.speed = 2;  // change initial speed
```
Or in `nextLevel()`:
```js
pacman.speed = Math.min(2 + state.level * 0.15, 3.5); // cap and rate
```

### Change Power Mode Duration
In `activatePowerMode()`:
```js
state.powerTimer = 300 + state.level * 20;
// 300 frames ≈ 5 seconds at 60fps
```

### Change Starting Lives
In `startGame()`:
```js
state.lives = 3; // change to 5 for an easier game
```

### Change Ghost Colors
In `game.js` constants:
```js
const GHOST_COLORS = ['#FF0000', '#FFB8FF', '#00FFFF', '#FFB852'];
//                     Blinky    Pinky      Inky       Clyde
```

### Change Wall Colors
In `drawMaze()` inside `styles.css` or directly in `game.js`:
```js
ctx.fillStyle = '#1a1aff'; // wall fill — change to any color
ctx.strokeStyle = '#4444ff'; // inner border glow
```

---

## 🌐 Browser Compatibility

| Browser | Status |
|---|---|
| Google Chrome 88+ | ✅ Fully supported |
| Microsoft Edge 88+ | ✅ Fully supported (Chromium-based) |
| Mozilla Firefox | ⚠️ Not supported (uses Chrome Extension API format) |
| Safari | ❌ Not supported |

> Requires a browser that supports **Manifest V3** Chrome Extensions and **HTML5 Canvas**.

---

## 🤝 Contributing

1. Fork this repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Test by loading unpacked in Chrome (`chrome://extensions`)
5. Commit: `git commit -m "feat: add my feature"`
6. Push: `git push origin feature/my-feature`
7. Open a Pull Request

### Ideas for Contribution
- 🔊 Sound effects (Web Audio API)
- 📱 Mobile touch controls (swipe gestures)
- 🍒 Bonus fruits (cherry, strawberry, etc.) that appear mid-level
- 🏅 Multiple maze designs / themed mazes
- ✨ Particle effects on pellet collection
- 📊 Score leaderboard (using Chrome Storage API)

---

## 📜 License

This project is open source under the **MIT License**.

---

## 🙏 Acknowledgements

- **Namco** — Original Pac-Man (1980) game design
- **Ghost AI documentation** by Jamey Pittman — *"The Pac-Man Dossier"* for authentic ghost behaviour references
- Built with pure **HTML5 Canvas API**, **Vanilla JavaScript**, and **Chrome Extension Manifest V3**

---

<p align="center">
  Made with ❤️ and 🟡 | Press <kbd>ENTER</kbd> to Start
</p>
#   P a c - M a n - g a m e  
 