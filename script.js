/* =========================================================
   Cozy Critters Tic-Tac-Toe — Game Logic, SVGs & Audio
   ========================================================= */

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

/* ---------- Adorable Custom Sticker SVGs ---------- */
const SVG_STICKERS = {
  bear: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fffdf9" stroke="#e8c8a2" stroke-width="4"/>
      <circle cx="27" cy="30" r="13" fill="#9e6238"/>
      <circle cx="27" cy="30" r="7" fill="#d9a173"/>
      <circle cx="73" cy="30" r="13" fill="#9e6238"/>
      <circle cx="73" cy="30" r="7" fill="#d9a173"/>
      <circle cx="50" cy="54" r="30" fill="#b37345"/>
      <ellipse cx="50" cy="62" rx="14" ry="11" fill="#f3d4b4"/>
      <circle cx="38" cy="49" r="3.8" fill="#3a2314"/>
      <circle cx="36.8" cy="47.5" r="1.2" fill="#fff"/>
      <circle cx="62" cy="49" r="3.8" fill="#3a2314"/>
      <circle cx="60.8" cy="47.5" r="1.2" fill="#fff"/>
      <ellipse cx="32" cy="57" rx="4.5" ry="2.8" fill="#f09a8e" opacity="0.65"/>
      <ellipse cx="68" cy="57" rx="4.5" ry="2.8" fill="#f09a8e" opacity="0.65"/>
      <ellipse cx="50" cy="58" rx="5" ry="3.6" fill="#472b19"/>
      <path d="M44 64 Q50 69 56 64" fill="none" stroke="#472b19" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,

  fox: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fffdf9" stroke="#bfe0c7" stroke-width="4"/>
      <polygon points="22,48 25,18 46,35" fill="#e67235"/>
      <polygon points="26,42 28,24 41,35" fill="#fff3e6"/>
      <polygon points="78,48 75,18 54,35" fill="#e67235"/>
      <polygon points="74,42 72,24 59,35" fill="#fff3e6"/>
      <path d="M22,52 C22,34 78,34 78,52 C78,70 62,80 50,82 C38,80 22,70 22,52 Z" fill="#f0803c"/>
      <path d="M23,54 C32,54 41,62 50,82 C36,79 24,69 23,54 Z" fill="#fff6ec"/>
      <path d="M77,54 C68,54 59,62 50,82 C64,79 76,69 77,54 Z" fill="#fff6ec"/>
      <circle cx="38" cy="53" r="3.6" fill="#3a2314"/>
      <circle cx="37" cy="51.6" r="1.2" fill="#fff"/>
      <circle cx="62" cy="53" r="3.6" fill="#3a2314"/>
      <circle cx="61" cy="51.6" r="1.2" fill="#fff"/>
      <ellipse cx="31" cy="60" rx="4.2" ry="2.5" fill="#f4978e" opacity="0.65"/>
      <ellipse cx="69" cy="60" rx="4.2" ry="2.5" fill="#f4978e" opacity="0.65"/>
      <polygon points="45,63 55,63 50,69" fill="#3a2314"/>
      <path d="M45 72 Q50 76 55 72" fill="none" stroke="#3a2314" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

  sunflower: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fffdf8" stroke="#f2db94" stroke-width="4"/>
      <g fill="#f7b924">
        <ellipse cx="50" cy="21" rx="8" ry="14"/>
        <ellipse cx="50" cy="79" rx="8" ry="14"/>
        <ellipse cx="21" cy="50" rx="14" ry="8"/>
        <ellipse cx="79" cy="50" rx="14" ry="8"/>
        <ellipse cx="29" cy="29" rx="8" ry="14" transform="rotate(-45 29 29)"/>
        <ellipse cx="71" cy="71" rx="8" ry="14" transform="rotate(-45 71 71)"/>
        <ellipse cx="71" cy="29" rx="8" ry="14" transform="rotate(45 71 29)"/>
        <ellipse cx="29" cy="71" rx="8" ry="14" transform="rotate(45 29 71)"/>
      </g>
      <circle cx="50" cy="50" r="22" fill="#7c4d2b"/>
      <circle cx="42" cy="47" r="3.2" fill="#2c1a0e"/>
      <circle cx="41" cy="45.8" r="1.1" fill="#fff"/>
      <circle cx="58" cy="47" r="3.2" fill="#2c1a0e"/>
      <circle cx="57" cy="45.8" r="1.1" fill="#fff"/>
      <ellipse cx="36.5" cy="53" rx="3.8" ry="2.2" fill="#f4978e" opacity="0.7"/>
      <ellipse cx="63.5" cy="53" rx="3.8" ry="2.2" fill="#f4978e" opacity="0.7"/>
      <path d="M44 55 Q50 61 56 55" fill="none" stroke="#fff2d6" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

  ladybug: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fffdf8" stroke="#f0bebc" stroke-width="4"/>
      <path d="M41 25 Q35 16 30 18" fill="none" stroke="#3c2f2f" stroke-width="3" stroke-linecap="round"/>
      <path d="M59 25 Q65 16 70 18" fill="none" stroke="#3c2f2f" stroke-width="3" stroke-linecap="round"/>
      <circle cx="30" cy="18" r="3" fill="#3c2f2f"/>
      <circle cx="70" cy="18" r="3" fill="#3c2f2f"/>
      <circle cx="50" cy="34" r="15" fill="#3c2f2f"/>
      <circle cx="50" cy="58" r="26" fill="#e54d48"/>
      <line x1="50" y1="36" x2="50" y2="84" stroke="#3c2f2f" stroke-width="3"/>
      <circle cx="37" cy="52" r="4.5" fill="#3c2f2f"/>
      <circle cx="63" cy="52" r="4.5" fill="#3c2f2f"/>
      <circle cx="39" cy="68" r="4" fill="#3c2f2f"/>
      <circle cx="61" cy="68" r="4" fill="#3c2f2f"/>
      <circle cx="44" cy="32" r="2.6" fill="#fff"/>
      <circle cx="56" cy="32" r="2.6" fill="#fff"/>
      <circle cx="44" cy="32" r="1.2" fill="#222"/>
      <circle cx="56" cy="32" r="1.2" fill="#222"/>
      <path d="M46 39 Q50 42 54 39" fill="none" stroke="#ffcabf" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  cupcake: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fffdf9" stroke="#f5c6d2" stroke-width="4"/>
      <polygon points="29,56 71,56 64,82 36,82" fill="#e8b88a"/>
      <line x1="40" y1="56" x2="43" y2="82" stroke="#d49e6a" stroke-width="2.5"/>
      <line x1="50" y1="56" x2="50" y2="82" stroke="#d49e6a" stroke-width="2.5"/>
      <line x1="60" y1="56" x2="57" y2="82" stroke="#d49e6a" stroke-width="2.5"/>
      <path d="M24,57 C20,44 31,38 35,38 C36,27 64,27 65,38 C69,38 80,44 76,57 Z" fill="#f79bb4"/>
      <circle cx="50" cy="25" r="7" fill="#e6495c"/>
      <circle cx="48" cy="23" r="2" fill="#ffb8c0"/>
      <circle cx="40" cy="48" r="3" fill="#4f2d34"/>
      <circle cx="60" cy="48" r="3" fill="#4f2d34"/>
      <path d="M46 52 Q50 56 54 52" fill="none" stroke="#4f2d34" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="34" y="36" width="5" height="2.4" rx="1.2" fill="#fff099" transform="rotate(-25 36 37)"/>
      <rect x="61" y="35" width="5" height="2.4" rx="1.2" fill="#9ee6cf" transform="rotate(20 63 36)"/>
    </svg>`,

  donut: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fffdf9" stroke="#e4cbb8" stroke-width="4"/>
      <circle cx="50" cy="52" r="31" fill="#e4a96b"/>
      <path d="M22,47 C24,28 76,28 78,47 C79,56 72,58 68,53 C64,49 60,57 55,54 C50,50 45,58 40,54 C35,49 29,58 24,52 Z" fill="#7d4f38"/>
      <circle cx="50" cy="52" r="11" fill="#fffdf9"/>
      <rect x="34" y="34" width="6" height="2.6" rx="1.3" fill="#ff9bb5" transform="rotate(-25 37 35)"/>
      <rect x="52" y="29" width="6" height="2.6" rx="1.3" fill="#ffe17d" transform="rotate(15 55 30)"/>
      <rect x="63" y="39" width="6" height="2.6" rx="1.3" fill="#8ce0c5" transform="rotate(35 66 40)"/>
      <circle cx="38" cy="65" r="2.7" fill="#4a2e1f"/>
      <circle cx="62" cy="65" r="2.7" fill="#4a2e1f"/>
      <path d="M46 69 Q50 73 54 69" fill="none" stroke="#4a2e1f" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
};

const THEMES = {
  woodland: {
    p1: { name: 'Bear', svg: SVG_STICKERS.bear },
    p2: { name: 'Fox', svg: SVG_STICKERS.fox }
  },
  garden: {
    p1: { name: 'Sunflower', svg: SVG_STICKERS.sunflower },
    p2: { name: 'Ladybug', svg: SVG_STICKERS.ladybug }
  },
  bakery: {
    p1: { name: 'Cupcake', svg: SVG_STICKERS.cupcake },
    p2: { name: 'Donut', svg: SVG_STICKERS.donut }
  }
};

/* ---------- Gentle Marimba Web Audio Engine ---------- */
class CozyAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.22, delay = 0, volume = 0.16) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    // Warm marimba-like timbre (fundamental + gentle octave overtone)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.15, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.02);
    overtone.stop(now + duration + 0.02);
  }

  playPlace(player) {
    // Cozy pentatonic marimba pop
    if (player === 'P1') {
      this.playTone(392.0, 0.2, 0, 0.16);   // G4
      this.playTone(523.25, 0.18, 0.05, 0.12); // C5
    } else {
      this.playTone(329.63, 0.2, 0, 0.16);  // E4
      this.playTone(440.0, 0.18, 0.05, 0.12); // A4
    }
  }

  playVanish() {
    this.playTone(587.33, 0.12, 0, 0.09);
    this.playTone(493.88, 0.14, 0.06, 0.07);
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((n, idx) => this.playTone(n, 0.32, idx * 0.09, 0.15));
  }

  playTie() {
    this.playTone(440.0, 0.22, 0, 0.12);
    this.playTone(392.0, 0.28, 0.14, 0.12);
  }

  playClick() {
    this.playTone(659.25, 0.08, 0, 0.07);
  }
}

/* ---------- Cheerful Confetti Canvas ---------- */
class ConfettiCelebration {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pieces = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst() {
    const colors = ['#f4a261', '#e76f51', '#e9c46a', '#68b077', '#f79bb4', '#72b5e8'];
    this.pieces = [];
    for (let i = 0; i < 95; i++) {
      this.pieces.push({
        x: this.canvas.width * (0.2 + Math.random() * 0.6),
        y: this.canvas.height * 0.35 + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 11 - 4,
        size: 7 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        shape: Math.random() > 0.45 ? 'rect' : 'circle',
        life: 1
      });
    }
    if (!this.running) {
      this.running = true;
      this.animate();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26; // gentle gravity
      p.vx *= 0.99;
      p.rotation += p.rotSpeed;
      p.life -= 0.008;

      if (p.life > 0) {
        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, p.life);
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        this.ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          this.ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
          this.ctx.fill();
        }
        this.ctx.restore();
      }
    });

    this.pieces = this.pieces.filter(p => p.life > 0 && p.y < this.canvas.height + 30);
    if (this.pieces.length > 0) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.running = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

/* ---------- Game State & Controller ---------- */
const audio = new CozyAudio();
const confetti = new ConfettiCelebration(document.getElementById('confettiCanvas'));

const state = {
  theme: 'woodland',
  mode: 'classic',       // 'classic' | 'magic3'
  opponent: 'bot',       // 'bot' | 'pvp'
  difficulty: 'medium',  // 'easy' | 'medium' | 'hard'
  board: Array(9).fill(null),
  queues: { P1: [], P2: [] }, // tracks piece order for Magic 3
  currentPlayer: 'P1',
  gameOver: false,
  winningLine: null,
  botThinking: false,
  scores: { P1: 0, P2: 0, ties: 0 }
};

// DOM Elements
const boardGrid = document.getElementById('boardGrid');
const brandIcon = document.getElementById('brandIcon');
const p1ScoreIcon = document.getElementById('p1ScoreIcon');
const p2ScoreIcon = document.getElementById('p2ScoreIcon');
const p1NameEl = document.getElementById('p1Name');
const p2NameEl = document.getElementById('p2Name');
const p1ScoreEl = document.getElementById('p1Score');
const p2ScoreEl = document.getElementById('p2Score');
const tieScoreEl = document.getElementById('tieScore');
const p1ScoreCard = document.getElementById('p1ScoreCard');
const p2ScoreCard = document.getElementById('p2ScoreCard');
const statusIcon = document.getElementById('statusIcon');
const statusText = document.getElementById('statusText');
const modeHint = document.getElementById('modeHint');
const difficultyGroup = document.getElementById('difficultyGroup');
const howToModal = document.getElementById('howToModal');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const soundIcon = document.getElementById('soundIcon');

/* ---------- Helpers ---------- */
function getThemeData() {
  return THEMES[state.theme];
}

function getPlayerLabel(player) {
  const t = getThemeData();
  if (player === 'P1') return t.p1.name;
  return state.opponent === 'bot' ? `${t.p2.name} (Bot)` : t.p2.name;
}

function checkWinner(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return null;
}

function getLeavingIndex(player) {
  if (state.mode !== 'magic3' || state.gameOver) return -1;
  return state.queues[player].length >= 3 ? state.queues[player][0] : -1;
}

/* ---------- Render Functions ---------- */
function updateThemeUI() {
  document.body.setAttribute('data-theme', state.theme);
  const t = getThemeData();
  brandIcon.innerHTML = t.p1.svg;
  p1ScoreIcon.innerHTML = t.p1.svg;
  p2ScoreIcon.innerHTML = t.p2.svg;
  p1NameEl.textContent = getPlayerLabel('P1');
  p2NameEl.textContent = getPlayerLabel('P2');
  renderBoard();
  updateStatusBanner();
}

function updateScoreboardUI() {
  p1ScoreEl.textContent = state.scores.P1;
  p2ScoreEl.textContent = state.scores.P2;
  tieScoreEl.textContent = state.scores.ties;

  p1ScoreCard.classList.toggle('active-turn', !state.gameOver && state.currentPlayer === 'P1');
  p2ScoreCard.classList.toggle('active-turn', !state.gameOver && state.currentPlayer === 'P2');
}

function updateStatusBanner(customMessage = null, iconPlayer = null) {
  const t = getThemeData();
  if (customMessage) {
    statusText.textContent = customMessage;
    statusIcon.innerHTML = iconPlayer ? t[iconPlayer.toLowerCase()].svg : '🎉';
    return;
  }

  if (state.botThinking) {
    statusIcon.innerHTML = t.p2.svg;
    statusText.textContent = `${t.p2.name} is thinking...`;
    return;
  }

  const activeData = state.currentPlayer === 'P1' ? t.p1 : t.p2;
  statusIcon.innerHTML = activeData.svg;

  if (state.mode === 'magic3' && state.queues[state.currentPlayer].length === 3) {
    statusText.textContent = `${activeData.name}'s turn! Oldest sticker leaves next.`;
  } else {
    statusText.textContent = `${activeData.name}'s turn! Pick a wooden tile.`;
  }
}

function renderBoard() {
  const t = getThemeData();
  const leavingIdx = getLeavingIndex(state.currentPlayer);
  boardGrid.innerHTML = '';

  state.board.forEach((cell, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tile';
    btn.setAttribute('role', 'gridcell');
    btn.setAttribute('aria-label', `Tile ${idx + 1}${cell ? ', occupied by ' + getPlayerLabel(cell) : ', empty'}`);

    const isWinning = state.winningLine && state.winningLine.includes(idx);
    const isLeaving = idx === leavingIdx;

    if (isWinning) btn.classList.add('winning-tile');
    if (isLeaving) btn.classList.add('leaving-next');

    if (cell) {
      const stickerWrap = document.createElement('div');
      stickerWrap.className = 'tile-sticker';
      stickerWrap.innerHTML = cell === 'P1' ? t.p1.svg : t.p2.svg;
      btn.appendChild(stickerWrap);

      if (isLeaving) {
        const tag = document.createElement('span');
        tag.className = 'leaving-tag';
        tag.textContent = '✨ Leaving next!';
        btn.appendChild(tag);
      }
    }

    btn.disabled = Boolean(cell) || state.gameOver || state.botThinking;
    btn.addEventListener('click', () => handleTileClick(idx));
    boardGrid.appendChild(btn);
  });
}

/* ---------- Move Execution ---------- */
function applyMove(index, player) {
  let vanished = false;
  if (state.mode === 'magic3' && state.queues[player].length >= 3) {
    const oldestIdx = state.queues[player].shift();
    state.board[oldestIdx] = null;
    vanished = true;
  }

  state.board[index] = player;
  if (state.mode === 'magic3') {
    state.queues[player].push(index);
  }

  if (vanished) {
    audio.playVanish();
  }
  audio.playPlace(player);

  // Check for winner
  const result = checkWinner(state.board);
  if (result) {
    state.gameOver = true;
    state.winningLine = result.line;
    state.scores[result.winner] += 1;
    renderBoard();
    updateScoreboardUI();
    const winnerName = getPlayerLabel(result.winner);
    updateStatusBanner(`🎉 ${winnerName} wins the round!`, result.winner);
    audio.playWin();
    confetti.burst();
    return;
  }

  // Check for tie (Classic mode only)
  if (state.mode === 'classic' && state.board.every(cell => cell !== null)) {
    state.gameOver = true;
    state.scores.ties += 1;
    renderBoard();
    updateScoreboardUI();
    updateStatusBanner("🤝 It's a cozy tie! Try another round.");
    audio.playTie();
    return;
  }

  // Switch turns
  state.currentPlayer = player === 'P1' ? 'P2' : 'P1';
  renderBoard();
  updateScoreboardUI();
  updateStatusBanner();

  // Trigger Bot if needed
  if (!state.gameOver && state.opponent === 'bot' && state.currentPlayer === 'P2') {
    triggerBotTurn();
  }
}

function handleTileClick(index) {
  if (state.gameOver || state.botThinking || state.board[index] !== null) return;
  applyMove(index, state.currentPlayer);
}

/* ---------- Friendly Bot AI (Classic + Magic 3) ---------- */
function triggerBotTurn() {
  state.botThinking = true;
  renderBoard();
  updateStatusBanner();

  const delay = 480 + Math.random() * 240;
  setTimeout(() => {
    if (state.gameOver || state.opponent !== 'bot' || state.currentPlayer !== 'P2') {
      state.botThinking = false;
      return;
    }
    const move = chooseBotMove();
    state.botThinking = false;
    if (move !== -1) {
      applyMove(move, 'P2');
    }
  }, delay);
}

function getAvailableMoves(board) {
  const moves = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) moves.push(i);
  }
  return moves;
}

function simulateStep(board, queues, idx, player) {
  const nextBoard = board.slice();
  const nextQueues = { P1: queues.P1.slice(), P2: queues.P2.slice() };
  if (state.mode === 'magic3' && nextQueues[player].length >= 3) {
    const oldIdx = nextQueues[player].shift();
    nextBoard[oldIdx] = null;
  }
  nextBoard[idx] = player;
  if (state.mode === 'magic3') {
    nextQueues[player].push(idx);
  }
  return { nextBoard, nextQueues };
}

function findImmediateWin(board, queues, player) {
  const moves = getAvailableMoves(board);
  for (const idx of moves) {
    const { nextBoard } = simulateStep(board, queues, idx, player);
    const res = checkWinner(nextBoard);
    if (res && res.winner === player) return idx;
  }
  return -1;
}

function minimaxClassic(board, depth, isMaximizing) {
  const res = checkWinner(board);
  if (res) return res.winner === 'P2' ? 10 - depth : depth - 10;
  if (board.every(c => c !== null)) return 0;

  const moves = getAvailableMoves(board);
  if (isMaximizing) {
    let best = -Infinity;
    for (const idx of moves) {
      board[idx] = 'P2';
      best = Math.max(best, minimaxClassic(board, depth + 1, false));
      board[idx] = null;
    }
    return best;
  } else {
    let best = Infinity;
    for (const idx of moves) {
      board[idx] = 'P1';
      best = Math.min(best, minimaxClassic(board, depth + 1, true));
      board[idx] = null;
    }
    return best;
  }
}

function scoreBoardHeuristic(board) {
  let score = 0;
  for (const [a, b, c] of WIN_LINES) {
    const vals = [board[a], board[b], board[c]];
    const p2Count = vals.filter(v => v === 'P2').length;
    const p1Count = vals.filter(v => v === 'P1').length;
    if (p2Count === 2 && p1Count === 0) score += 3;
    if (p1Count === 2 && p2Count === 0) score -= 3;
  }
  if (board[4] === 'P2') score += 2;
  if (board[4] === 'P1') score -= 2;
  return score;
}

function minimaxMagic(board, queues, depth, maxDepth, isMaximizing, alpha, beta) {
  const res = checkWinner(board);
  if (res) return res.winner === 'P2' ? 100 - depth : depth - 100;
  if (depth >= maxDepth) return scoreBoardHeuristic(board);

  const moves = getAvailableMoves(board);
  if (isMaximizing) {
    let best = -Infinity;
    for (const idx of moves) {
      const { nextBoard, nextQueues } = simulateStep(board, queues, idx, 'P2');
      const val = minimaxMagic(nextBoard, nextQueues, depth + 1, maxDepth, false, alpha, beta);
      best = Math.max(best, val);
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const idx of moves) {
      const { nextBoard, nextQueues } = simulateStep(board, queues, idx, 'P1');
      const val = minimaxMagic(nextBoard, nextQueues, depth + 1, maxDepth, true, alpha, beta);
      best = Math.min(best, val);
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

function chooseBotMove() {
  const moves = getAvailableMoves(state.board);
  if (moves.length === 0) return -1;

  // Sleepy Cub (Easy): mostly random, occasional obvious win
  if (state.difficulty === 'easy') {
    if (Math.random() < 0.35) {
      const win = findImmediateWin(state.board, state.queues, 'P2');
      if (win !== -1) return win;
    }
    return moves[Math.floor(Math.random() * moves.length)];
  }

  // Clever Fox (Medium): takes immediate win, blocks immediate threat, otherwise prefers center/corners
  if (state.difficulty === 'medium') {
    const win = findImmediateWin(state.board, state.queues, 'P2');
    if (win !== -1) return win;

    if (Math.random() < 0.8) {
      const block = findImmediateWin(state.board, state.queues, 'P1');
      if (block !== -1) return block;
    }

    if (state.board[4] === null && Math.random() < 0.65) return 4;
    const corners = [0, 2, 6, 8].filter(i => state.board[i] === null);
    if (corners.length && Math.random() < 0.6) {
      return corners[Math.floor(Math.random() * corners.length)];
    }
    return moves[Math.floor(Math.random() * moves.length)];
  }

  // Wise Owl (Hard): full minimax for Classic, alpha-beta depth search for Magic 3
  let bestScore = -Infinity;
  let bestMoves = [];

  for (const idx of moves) {
    let score;
    if (state.mode === 'classic') {
      const copy = state.board.slice();
      copy[idx] = 'P2';
      score = minimaxClassic(copy, 0, false);
    } else {
      const { nextBoard, nextQueues } = simulateStep(state.board, state.queues, idx, 'P2');
      score = minimaxMagic(nextBoard, nextQueues, 1, 5, false, -Infinity, Infinity);
    }

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [idx];
    } else if (score === bestScore) {
      bestMoves.push(idx);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

/* ---------- Reset & Mode Handlers ---------- */
function startNewRound() {
  state.board = Array(9).fill(null);
  state.queues = { P1: [], P2: [] };
  state.currentPlayer = 'P1';
  state.gameOver = false;
  state.winningLine = null;
  state.botThinking = false;
  renderBoard();
  updateScoreboardUI();
  updateStatusBanner();
}

function resetScores() {
  state.scores = { P1: 0, P2: 0, ties: 0 };
  startNewRound();
}

function bindSegmentedButtons(attr, onSelect) {
  const buttons = document.querySelectorAll(`[${attr}]`);
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      audio.playClick();
      onSelect(btn.getAttribute(attr));
    });
  });
}

/* ---------- Event Listeners ---------- */
bindSegmentedButtons('data-theme-choice', theme => {
  state.theme = theme;
  updateThemeUI();
});

bindSegmentedButtons('data-mode-choice', mode => {
  state.mode = mode;
  modeHint.textContent = mode === 'classic'
    ? 'Line up 3 matching stickers in a row, column, or diagonal to win!'
    : 'Each player keeps only 3 stickers on the board. Your oldest sticker wobbles and hops off on your next move — no ties!';
  startNewRound();
});

bindSegmentedButtons('data-opponent-choice', opponent => {
  state.opponent = opponent;
  difficultyGroup.classList.toggle('hidden-group', opponent !== 'bot');
  updateThemeUI();
  startNewRound();
});

bindSegmentedButtons('data-diff-choice', diff => {
  state.difficulty = diff;
  startNewRound();
});

document.getElementById('newRoundBtn').addEventListener('click', () => {
  audio.playClick();
  startNewRound();
});

document.getElementById('resetScoresBtn').addEventListener('click', () => {
  audio.playClick();
  resetScores();
});

soundToggleBtn.addEventListener('click', () => {
  audio.enabled = !audio.enabled;
  soundIcon.textContent = audio.enabled ? '🔊' : '🔇';
  soundToggleBtn.title = audio.enabled ? 'Sound On' : 'Sound Off';
  if (audio.enabled) audio.playClick();
});

// Modal Controls
function openModal() {
  audio.playClick();
  howToModal.classList.remove('hidden');
}

function closeModal() {
  audio.playClick();
  howToModal.classList.add('hidden');
}

document.getElementById('howToPlayBtn').addEventListener('click', openModal);
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
document.getElementById('gotItBtn').addEventListener('click', closeModal);
howToModal.addEventListener('click', e => {
  if (e.target === howToModal) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !howToModal.classList.contains('hidden')) {
    closeModal();
  }
});

/* ---------- Initialize ---------- */
updateThemeUI();
updateScoreboardUI();
