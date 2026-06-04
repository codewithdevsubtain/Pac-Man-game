/* ============================================================
   PAC-MAN CHROME EXTENSION — game.js
   Complete game engine: maze, Pac-Man, 4 ghosts, AI, scoring
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   1. CONSTANTS
───────────────────────────────────────────────────────────────*/
const CELL        = 20;        // pixels per grid tile
const COLS        = 28;
const ROWS        = 28;
const FPS         = 60;
const FRAME_MS    = 1000 / FPS;

const TILE = {
  WALL:         1,
  PELLET:       2,
  POWER:        3,
  EMPTY:        0,
  GHOST_DOOR:   4,
  GHOST_HOUSE:  5
};

const GHOST_NAMES  = ['Blinky', 'Pinky', 'Inky', 'Clyde'];
const GHOST_COLORS = ['#FF0000', '#FFB8FF', '#00FFFF', '#FFB852'];

// Scatter corner targets (tile coords) for each ghost
const SCATTER_TARGETS = [
  { x: 25, y: 0  },   // Blinky — top-right
  { x: 2,  y: 0  },   // Pinky  — top-left
  { x: 27, y: 27 },   // Inky   — bottom-right
  { x: 0,  y: 27 }    // Clyde  — bottom-left
];

/* ─────────────────────────────────────────────────────────────
   2. MAZE TEMPLATE
   0 = empty  1 = wall  2 = pellet  3 = power pellet
   4 = ghost door  5 = ghost house interior
───────────────────────────────────────────────────────────────*/
const MAZE_BASE = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,1,0,0,1,2,1,0,0,0,1,2,1,1,2,1,0,0,0,1,2,1,0,0,1,3,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,5,5,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,5,5,5,5,5,5,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,0,2,0,0,0,1,5,5,5,5,5,5,1,0,0,0,2,0,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,5,5,5,5,5,5,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,4,4,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,3,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

/* ─────────────────────────────────────────────────────────────
   3. GAME STATE
───────────────────────────────────────────────────────────────*/
let maze        = [];
let pelletCount = 0;

let state = {
  score:      0,
  highScore:  parseInt(localStorage.getItem('pacman_hs') || '0'),
  lives:      3,
  level:      1,
  running:    false,
  gameOver:   false,
  paused:     false,
  powerMode:  false,
  powerTimer: 0,
  ghostEatMultiplier: 1,
  frameCount: 0,
  ghostModeTimer: 0,
  currentGhostMode: 'scatter'
};

/* ─────────────────────────────────────────────────────────────
   4. PAC-MAN
───────────────────────────────────────────────────────────────*/
let pacman = {
  tileX: 14, tileY: 23,
  px: 0, py: 0,
  dir:     { x: 0, y: 0 },
  nextDir: { x: 1, y: 0 },
  speed:   2,
  moving:  false,
  mouth:   0.05,
  mouthDir: 1,
  dead:    false,
  deathFrame: 0
};

/* ─────────────────────────────────────────────────────────────
   5. GHOSTS
───────────────────────────────────────────────────────────────*/
let ghosts = [];

function createGhosts() {
  ghosts = [
    // Blinky (Red) — starts outside house
    { name:'Blinky', color:'#FF0000', eyeColor:'#2121DE',
      tileX:14, tileY:11,
      px:0, py:0,
      dir:{x:1,y:0}, nextDir:{x:1,y:0},
      mode:'scatter', frightTimer:0,
      speed: 1.5 + (state.level - 1) * 0.1,
      inHouse:false, exitTimer:0,
      eaten:false,
      scatterTarget: SCATTER_TARGETS[0]
    },
    // Pinky (Pink) — starts in house
    { name:'Pinky', color:'#FFB8FF', eyeColor:'#2121DE',
      tileX:14, tileY:14,
      px:0, py:0,
      dir:{x:0,y:-1}, nextDir:{x:0,y:-1},
      mode:'scatter', frightTimer:0,
      speed: 1.5 + (state.level - 1) * 0.1,
      inHouse:true, exitTimer:60,
      eaten:false,
      scatterTarget: SCATTER_TARGETS[1]
    },
    // Inky (Cyan) — starts in house
    { name:'Inky', color:'#00FFFF', eyeColor:'#2121DE',
      tileX:12, tileY:14,
      px:0, py:0,
      dir:{x:0,y:1}, nextDir:{x:0,y:1},
      mode:'scatter', frightTimer:0,
      speed: 1.5 + (state.level - 1) * 0.1,
      inHouse:true, exitTimer:180,
      eaten:false,
      scatterTarget: SCATTER_TARGETS[2]
    },
    // Clyde (Orange) — starts in house
    { name:'Clyde', color:'#FFB852', eyeColor:'#2121DE',
      tileX:16, tileY:14,
      px:0, py:0,
      dir:{x:0,y:-1}, nextDir:{x:0,y:-1},
      mode:'scatter', frightTimer:0,
      speed: 1.5 + (state.level - 1) * 0.1,
      inHouse:true, exitTimer:300,
      eaten:false,
      scatterTarget: SCATTER_TARGETS[3]
    }
  ];
  ghosts.forEach(g => {
    g.px = g.tileX * CELL;
    g.py = g.tileY * CELL;
  });
}

/* ─────────────────────────────────────────────────────────────
   6. CANVAS SETUP
───────────────────────────────────────────────────────────────*/
const canvas = document.getElementById('gameCanvas');
const ctx    = canvas.getContext('2d');

/* ─────────────────────────────────────────────────────────────
   7. MAZE FUNCTIONS
───────────────────────────────────────────────────────────────*/
function initMaze() {
  maze = MAZE_BASE.map(row => [...row]);
  pelletCount = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (maze[r][c] === TILE.PELLET || maze[r][c] === TILE.POWER)
        pelletCount++;
}

function getTile(col, row) {
  if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return TILE.WALL;
  return maze[row][col];
}

function isWalkable(col, row, forGhost) {
  const t = getTile(col, row);
  if (forGhost) {
    return t !== TILE.WALL; // ghosts can go through ghost door
  }
  return t !== TILE.WALL && t !== TILE.GHOST_DOOR && t !== TILE.GHOST_HOUSE;
}

/* ─────────────────────────────────────────────────────────────
   8. DRAWING FUNCTIONS
───────────────────────────────────────────────────────────────*/
function drawMaze() {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const t = maze[row][col];
      const x = col * CELL;
      const y = row * CELL;

      if (t === TILE.WALL) {
        // Outer wall fill
        ctx.fillStyle = '#1a1aff';
        ctx.fillRect(x, y, CELL, CELL);
        // Inner glow border
        ctx.strokeStyle = '#4444ff';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1.5, y + 1.5, CELL - 3, CELL - 3);
      } else if (t === TILE.GHOST_DOOR) {
        ctx.fillStyle = '#FFB8FF';
        ctx.fillRect(x + 2, y + CELL/2 - 1, CELL - 4, 3);
      } else {
        // Floor
        ctx.fillStyle = '#000010';
        ctx.fillRect(x, y, CELL, CELL);

        if (t === TILE.PELLET) {
          ctx.fillStyle = '#FFB8AE';
          ctx.beginPath();
          ctx.arc(x + CELL/2, y + CELL/2, 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (t === TILE.POWER) {
          // Animated power pellet
          const pulse = 0.6 + 0.4 * Math.sin(state.frameCount * 0.12);
          ctx.fillStyle = `rgba(255,184,174,${pulse})`;
          ctx.beginPath();
          ctx.arc(x + CELL/2, y + CELL/2, 6 * pulse, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }
}

function drawPacman() {
  if (pacman.dead) {
    drawPacmanDeath();
    return;
  }

  // Animate mouth
  pacman.mouth += 0.12 * pacman.mouthDir;
  if (pacman.mouth > 0.28) { pacman.mouth = 0.28; pacman.mouthDir = -1; }
  if (pacman.mouth < 0.01) { pacman.mouth = 0.01; pacman.mouthDir =  1; }

  const cx = pacman.px + CELL / 2;
  const cy = pacman.py + CELL / 2;
  const r  = CELL / 2 - 1;

  const angle = (pacman.dir.x === 0 && pacman.dir.y === 0)
    ? 0
    : Math.atan2(pacman.dir.y, pacman.dir.x);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // Body
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, pacman.mouth * Math.PI, (2 - pacman.mouth) * Math.PI);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(r * 0.25, -r * 0.5, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawPacmanDeath() {
  pacman.deathFrame = Math.min(pacman.deathFrame + 0.06, 1);
  const cx = pacman.px + CELL / 2;
  const cy = pacman.py + CELL / 2;
  const r  = CELL / 2 - 1;
  const angle = pacman.deathFrame * Math.PI;

  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r, angle, (2 - (pacman.deathFrame * 0)) * Math.PI - angle);
  ctx.closePath();
  ctx.fill();
}

function drawGhost(g) {
  const cx = g.px + CELL / 2;
  const cy = g.py + CELL / 2;
  const r  = CELL / 2 - 1;
  const baseY = cy - r * 0.25;

  // Body color
  let bodyColor = g.color;
  if (g.mode === 'frightened') {
    bodyColor = (g.frightTimer < 120 && Math.floor(state.frameCount / 15) % 2 === 0)
      ? '#ffffff'
      : '#0000CC';
  }
  if (g.eaten) bodyColor = 'transparent';

  if (!g.eaten) {
    // Head (semi-circle)
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.arc(cx, baseY, r, Math.PI, 0);
    ctx.lineTo(cx + r, cy + r * 0.5);

    // Wavy bottom skirt — 4 bumps
    const bumpW = (r * 2) / 4;
    for (let i = 0; i < 4; i++) {
      const bx = cx + r - i * bumpW;
      ctx.arc(bx - bumpW / 2, cy + r * 0.5, bumpW / 2,
        0, Math.PI, i % 2 !== 0);
    }
    ctx.lineTo(cx - r, cy + r * 0.5);
    ctx.closePath();
    ctx.fill();
  }

  // Eyes
  const eyeOffX = r * 0.35;
  const eyeOffY = baseY - r * 0.1;
  const eyeR    = r * 0.3;
  const pupilR  = eyeR * 0.55;

  // Look direction for pupils
  let px = g.dir.x * eyeR * 0.4;
  let py = g.dir.y * eyeR * 0.4;
  if (g.mode === 'frightened' && !g.eaten) {
    // Scared face
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx - eyeOffX, eyeOffY, eyeR, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + eyeOffX, eyeOffY, eyeR, 0, Math.PI*2); ctx.fill();
    // X eyes
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 1.5;
    [-eyeOffX, eyeOffX].forEach(ex => {
      ctx.beginPath();
      ctx.moveTo(cx + ex - 3, eyeOffY - 3);
      ctx.lineTo(cx + ex + 3, eyeOffY + 3);
      ctx.moveTo(cx + ex + 3, eyeOffY - 3);
      ctx.lineTo(cx + ex - 3, eyeOffY + 3);
      ctx.stroke();
    });
    // Squiggly mouth
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.5, baseY + r * 0.6);
    for (let i = 0; i < 5; i++) {
      ctx.lineTo(cx - r * 0.5 + i * (r / 2.5), baseY + r * 0.6 + (i % 2 === 0 ? 4 : -4));
    }
    ctx.stroke();
  } else {
    // Normal eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx - eyeOffX, eyeOffY, eyeR, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + eyeOffX, eyeOffY, eyeR, 0, Math.PI*2); ctx.fill();
    // Pupils (colored)
    ctx.fillStyle = g.eaten ? '#2121DE' : g.eyeColor;
    ctx.beginPath(); ctx.arc(cx - eyeOffX + px, eyeOffY + py, pupilR, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + eyeOffX + px, eyeOffY + py, pupilR, 0, Math.PI*2); ctx.fill();
  }

  // Eaten ghost score popup
  if (g.eaten) {
    ctx.fillStyle = '#00FFFF';
    ctx.font = 'bold 12px Courier New';
    ctx.textAlign = 'center';
    const pts = [200, 400, 800, 1600][Math.min(state.ghostEatMultiplier - 2, 3)];
    ctx.fillText(pts, cx, cy);
  }
}

function drawHUD() {
  document.getElementById('score').textContent     = state.score;
  document.getElementById('highscore').textContent = state.highScore;
  document.getElementById('level-display').textContent = state.level;
  renderLives();
}

function renderLives() {
  const el = document.getElementById('lives-icons');
  el.innerHTML = '';
  for (let i = 0; i < state.lives; i++) {
    const c = document.createElement('canvas');
    c.className = 'life-icon';
    c.width = 18; c.height = 18;
    const lx = c.getContext('2d');
    lx.fillStyle = '#FFD700';
    lx.beginPath();
    lx.moveTo(9, 9);
    lx.arc(9, 9, 7, 0.2 * Math.PI, 1.8 * Math.PI);
    lx.closePath();
    lx.fill();
    el.appendChild(c);
  }
}

/* ─────────────────────────────────────────────────────────────
   9. MOVEMENT — PAC-MAN
───────────────────────────────────────────────────────────────*/
function movePacman() {
  if (pacman.dead) return;

  const tileX = Math.round(pacman.px / CELL);
  const tileY = Math.round(pacman.py / CELL);

  // Try to turn in nextDir when aligned to grid
  const aligned = Math.abs(pacman.px - tileX * CELL) < pacman.speed &&
                  Math.abs(pacman.py - tileY * CELL) < pacman.speed;

  if (aligned) {
    const nd = pacman.nextDir;
    if (nd.x !== 0 || nd.y !== 0) {
      if (isWalkable(tileX + nd.x, tileY + nd.y, false)) {
        pacman.dir = { ...nd };
      }
    }
    // Snap to grid when aligned
    pacman.px = tileX * CELL;
    pacman.py = tileY * CELL;
  }

  // Move in current direction
  const nx = pacman.px + pacman.dir.x * pacman.speed;
  const ny = pacman.py + pacman.dir.y * pacman.speed;

  const nextTileX = Math.round(nx / CELL);
  const nextTileY = Math.round(ny / CELL);

  if (isWalkable(nextTileX, nextTileY, false)) {
    pacman.px = nx;
    pacman.py = ny;
  } else {
    // Wall hit — snap back to the current tile centre so that
    // the `aligned` check fires on the VERY NEXT frame and
    // nextDir (queued key press) can be applied immediately.
    // Without this, px/py land between tiles and aligned is
    // never true again → all key input gets silently ignored.
    pacman.px = tileX * CELL;
    pacman.py = tileY * CELL;
  }

  // Tunnel wrap (row 14 — the corridor)
  if (pacman.px < -CELL)        pacman.px = COLS * CELL;
  if (pacman.px > COLS * CELL)  pacman.px = -CELL;

  pacman.tileX = Math.round(pacman.px / CELL);
  pacman.tileY = Math.round(pacman.py / CELL);
}

/* ─────────────────────────────────────────────────────────────
   10. MOVEMENT — GHOSTS
───────────────────────────────────────────────────────────────*/
function moveGhosts() {
  ghosts.forEach(g => {
    if (g.inHouse) {
      // Bob up and down inside house
      g.py += (state.frameCount % 60 < 30) ? 1 : -1;
      g.exitTimer--;
      if (g.exitTimer <= 0) exitHouse(g);
      return;
    }

    if (g.eaten) {
      // Rush back to ghost house
      const targetX = 14 * CELL;
      const targetY = 14 * CELL;
      const dx = targetX - g.px;
      const dy = targetY - g.py;
      if (Math.abs(dx) < 2 && Math.abs(dy) < 2) {
        g.eaten = false;
        g.mode  = state.currentGhostMode;
        g.px    = targetX;
        g.py    = targetY;
      } else {
        g.px += Math.sign(dx) * 3;
        g.py += Math.sign(dy) * 3;
      }
      return;
    }

    // Update fright timer
    if (g.mode === 'frightened') {
      g.frightTimer--;
      if (g.frightTimer <= 0) {
        g.mode = state.currentGhostMode;
      }
    }

    // Choose new direction at tile intersections
    const tileX = Math.round(g.px / CELL);
    const tileY = Math.round(g.py / CELL);
    const aligned = Math.abs(g.px - tileX * CELL) < g.speed &&
                    Math.abs(g.py - tileY * CELL) < g.speed;

    if (aligned) {
      g.px = tileX * CELL;
      g.py = tileY * CELL;
      chooseGhostDir(g, tileX, tileY);
    }

    // Move
    const nx = g.px + g.dir.x * g.speed;
    const ny = g.py + g.dir.y * g.speed;
    const ntx = Math.round(nx / CELL);
    const nty = Math.round(ny / CELL);

    if (isWalkable(ntx, nty, true)) {
      g.px = nx;
      g.py = ny;
    } else {
      chooseGhostDir(g, tileX, tileY);
    }

    // Tunnel wrap
    if (g.px < -CELL)        g.px = COLS * CELL;
    if (g.px > COLS * CELL)  g.px = -CELL;

    g.tileX = Math.round(g.px / CELL);
    g.tileY = Math.round(g.py / CELL);
  });
}

function exitHouse(g) {
  g.inHouse = false;
  g.tileX   = 14;
  g.tileY   = 11;
  g.px      = 14 * CELL;
  g.py      = 11 * CELL;
  g.dir     = { x: 1, y: 0 };
}

function chooseGhostDir(g, tileX, tileY) {
  let targetX, targetY;
  const pacTX = pacman.tileX;
  const pacTY = pacman.tileY;

  if (g.mode === 'frightened') {
    targetX = Math.floor(Math.random() * COLS);
    targetY = Math.floor(Math.random() * ROWS);
  } else if (g.mode === 'scatter') {
    targetX = g.scatterTarget.x;
    targetY = g.scatterTarget.y;
  } else {
    // Chase mode — each ghost has unique targeting
    switch (g.name) {
      case 'Blinky':
        targetX = pacTX;
        targetY = pacTY;
        break;
      case 'Pinky':
        targetX = pacTX + pacman.dir.x * 4;
        targetY = pacTY + pacman.dir.y * 4;
        break;
      case 'Inky': {
        const blinky = ghosts[0];
        const refX   = pacTX + pacman.dir.x * 2;
        const refY   = pacTY + pacman.dir.y * 2;
        targetX = refX + (refX - blinky.tileX);
        targetY = refY + (refY - blinky.tileY);
        break;
      }
      case 'Clyde': {
        const dist = Math.hypot(tileX - pacTX, tileY - pacTY);
        targetX = dist > 8 ? pacTX : g.scatterTarget.x;
        targetY = dist > 8 ? pacTY : g.scatterTarget.y;
        break;
      }
    }
  }

  const dirs = [
    { x:  1, y:  0 },
    { x: -1, y:  0 },
    { x:  0, y:  1 },
    { x:  0, y: -1 }
  ];
  const reverse = { x: -g.dir.x, y: -g.dir.y };

  let best = null, bestDist = Infinity;
  for (const d of dirs) {
    if (d.x === reverse.x && d.y === reverse.y) continue;
    const nx = tileX + d.x;
    const ny = tileY + d.y;
    if (!isWalkable(nx, ny, true)) continue;
    const dist = (nx - targetX) ** 2 + (ny - targetY) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      best = d;
    }
  }

  if (best) {
    g.dir    = { ...best };
    g.nextDir = { ...best };
  }
}

/* ─────────────────────────────────────────────────────────────
   11. COLLISION DETECTION
───────────────────────────────────────────────────────────────*/
function checkPellets() {
  const col = pacman.tileX;
  const row = pacman.tileY;
  if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return;

  const t = maze[row][col];
  if (t === TILE.PELLET) {
    maze[row][col] = TILE.EMPTY;
    addScore(10);
    pelletCount--;
  } else if (t === TILE.POWER) {
    maze[row][col] = TILE.EMPTY;
    addScore(50);
    pelletCount--;
    activatePowerMode();
  }

  if (pelletCount <= 0) {
    setTimeout(() => nextLevel(), 800);
  }
}

function checkGhostCollisions() {
  if (pacman.dead) return;
  for (const g of ghosts) {
    if (g.eaten) continue;
    const dx = Math.abs(pacman.px - g.px);
    const dy = Math.abs(pacman.py - g.py);
    if (dx < CELL - 6 && dy < CELL - 6) {
      if (g.mode === 'frightened') {
        // Eat the ghost
        g.eaten = true;
        const pts = [200, 400, 800, 1600][Math.min(state.ghostEatMultiplier - 1, 3)];
        addScore(pts);
        state.ghostEatMultiplier++;
      } else {
        pacmanDeath();
        return;
      }
    }
  }
}

/* ─────────────────────────────────────────────────────────────
   12. POWER MODE
───────────────────────────────────────────────────────────────*/
function activatePowerMode() {
  state.powerMode  = true;
  state.powerTimer = 300 + state.level * 20;
  state.ghostEatMultiplier = 1;
  ghosts.forEach(g => {
    if (!g.eaten && !g.inHouse) {
      g.mode = 'frightened';
      g.frightTimer = state.powerTimer;
      // Reverse direction
      g.dir = { x: -g.dir.x, y: -g.dir.y };
    }
  });
}

function updatePowerMode() {
  if (!state.powerMode) return;
  state.powerTimer--;
  if (state.powerTimer <= 0) {
    state.powerMode = false;
    state.ghostEatMultiplier = 1;
    ghosts.forEach(g => {
      if (g.mode === 'frightened') g.mode = state.currentGhostMode;
    });
  }
}

/* ─────────────────────────────────────────────────────────────
   13. GHOST MODE SCHEDULING
   Scatter → Chase alternating (classic Pac-Man timing)
───────────────────────────────────────────────────────────────*/
const MODE_SCHEDULE = [
  { mode: 'scatter', frames: 420 },
  { mode: 'chase',   frames: 1200 },
  { mode: 'scatter', frames: 420 },
  { mode: 'chase',   frames: 1200 },
  { mode: 'scatter', frames: 300 },
  { mode: 'chase',   frames: 1200 },
  { mode: 'scatter', frames: 300 },
  { mode: 'chase',   frames: Infinity }
];
let modeScheduleIdx = 0;
let modeSwitchTimer = 0;

function updateGhostModes() {
  if (state.powerMode) return;
  modeSwitchTimer++;
  const sched = MODE_SCHEDULE[modeScheduleIdx];
  if (!sched) return;
  if (modeSwitchTimer >= sched.frames) {
    modeScheduleIdx = Math.min(modeScheduleIdx + 1, MODE_SCHEDULE.length - 1);
    modeSwitchTimer = 0;
    const next = MODE_SCHEDULE[modeScheduleIdx].mode;
    state.currentGhostMode = next;
    ghosts.forEach(g => {
      if (g.mode !== 'frightened' && !g.eaten && !g.inHouse) g.mode = next;
    });
  }
}

/* ─────────────────────────────────────────────────────────────
   14. SCORING
───────────────────────────────────────────────────────────────*/
function addScore(pts) {
  state.score += pts;
  if (state.score > state.highScore) {
    state.highScore = state.score;
    localStorage.setItem('pacman_hs', state.highScore);
  }
}

/* ─────────────────────────────────────────────────────────────
   15. LIVES / DEATH
───────────────────────────────────────────────────────────────*/
function pacmanDeath() {
  state.running = false;
  pacman.dead = true;
  pacman.deathFrame = 0;

  // Animate death, then reset or game over
  setTimeout(() => {
    state.lives--;
    if (state.lives <= 0) {
      triggerGameOver();
    } else {
      resetPositions();
      state.running = true;
      requestAnimationFrame(gameLoop);
    }
  }, 1800);
}

function resetPositions() {
  // Reset pacman
  pacman.tileX   = 14;
  pacman.tileY   = 23;
  pacman.px      = 14 * CELL;
  pacman.py      = 23 * CELL;
  pacman.dir     = { x: 0, y: 0 };
  pacman.nextDir = { x: 1, y: 0 };
  pacman.dead    = false;
  pacman.deathFrame = 0;

  // Reset ghosts
  createGhosts();
  state.powerMode = false;
  state.ghostEatMultiplier = 1;
  modeScheduleIdx = 0;
  modeSwitchTimer = 0;
  state.currentGhostMode = 'scatter';
}

/* ─────────────────────────────────────────────────────────────
   16. LEVEL TRANSITIONS
───────────────────────────────────────────────────────────────*/
function nextLevel() {
  state.running = false;
  state.level++;

  showOverlay('levelup-overlay');
  document.getElementById('level-text').textContent = `LEVEL ${state.level}`;

  setTimeout(() => {
    hideOverlay('levelup-overlay');
    initMaze();
    resetPositions();
    // Increase speed slightly each level
    pacman.speed = Math.min(2 + state.level * 0.15, 3.5);
    state.running = true;
    requestAnimationFrame(gameLoop);
  }, 2500);
}

/* ─────────────────────────────────────────────────────────────
   17. GAME OVER
───────────────────────────────────────────────────────────────*/
function triggerGameOver() {
  state.gameOver = true;
  state.running  = false;
  document.getElementById('final-score-text').textContent =
    `SCORE: ${state.score}  |  BEST: ${state.highScore}`;
  showOverlay('gameover-overlay');
}

/* ─────────────────────────────────────────────────────────────
   18. OVERLAY HELPERS
───────────────────────────────────────────────────────────────*/
function showOverlay(id) {
  document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function hideOverlay(id) {
  document.getElementById(id).classList.remove('active');
}
function hideAllOverlays() {
  document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active'));
}

/* ─────────────────────────────────────────────────────────────
   19. GAME INIT / START / RESTART
───────────────────────────────────────────────────────────────*/
function startGame() {
  state.score     = 0;
  state.lives     = 3;
  state.level     = 1;
  state.running   = true;
  state.gameOver  = false;
  state.paused    = false;
  state.powerMode = false;
  state.frameCount = 0;
  pacman.speed    = 2;
  modeScheduleIdx = 0;
  modeSwitchTimer = 0;
  state.currentGhostMode = 'scatter';

  initMaze();
  resetPositions();
  hideAllOverlays();
  drawHUD();
  requestAnimationFrame(gameLoop);
}

function restartGame() {
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   20. MAIN GAME LOOP
───────────────────────────────────────────────────────────────*/
let lastTime = 0;

function gameLoop(timestamp) {
  if (!state.running) return;

  const delta = timestamp - lastTime;
  if (delta < FRAME_MS * 0.5) {
    requestAnimationFrame(gameLoop);
    return;
  }
  lastTime = timestamp;
  state.frameCount++;

  // Clear
  ctx.fillStyle = '#000010';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update
  movePacman();
  moveGhosts();
  checkPellets();
  checkGhostCollisions();
  updatePowerMode();
  updateGhostModes();

  // Draw
  drawMaze();
  ghosts.forEach(drawGhost);
  drawPacman();
  drawHUD();

  requestAnimationFrame(gameLoop);
}

/* ─────────────────────────────────────────────────────────────
   21. KEYBOARD INPUT
───────────────────────────────────────────────────────────────*/
const DIR_MAP = {
  ArrowUp:    { x:  0, y: -1 },
  ArrowDown:  { x:  0, y:  1 },
  ArrowLeft:  { x: -1, y:  0 },
  ArrowRight: { x:  1, y:  0 },
  w: { x:  0, y: -1 },
  s: { x:  0, y:  1 },
  a: { x: -1, y:  0 },
  d: { x:  1, y:  0 },
};

document.addEventListener('keydown', e => {
  const dir = DIR_MAP[e.key];
  if (dir) {
    e.preventDefault();
    pacman.nextDir = { ...dir };
    return;
  }

  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (!state.running && state.gameOver) {
      restartGame();
    } else if (!state.running && !state.paused) {
      startGame();
    }
    return;
  }

  if ((e.key === 'p' || e.key === 'P') && state.running) {
    e.preventDefault();
    state.paused  = true;
    state.running = false;
    showOverlay('paused-overlay');
    return;
  }

  if ((e.key === 'p' || e.key === 'P') && state.paused) {
    e.preventDefault();
    state.paused  = false;
    state.running = true;
    hideOverlay('paused-overlay');
    requestAnimationFrame(gameLoop);
    return;
  }
});

/* ─────────────────────────────────────────────────────────────
   22. BOOT — Draw initial state
───────────────────────────────────────────────────────────────*/
(function boot() {
  document.getElementById('highscore').textContent = state.highScore;
  initMaze();
  resetPositions();

  // Draw static start screen maze
  ctx.fillStyle = '#000010';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawMaze();
  drawHUD();
})();