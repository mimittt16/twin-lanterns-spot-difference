// Twin Lanterns — game state, HUD, input and screenshot staging.
//
// Two panels show the same scene; the right one carries seven small
// changes (see scenes.js). Clicking a change on either panel rings it
// on both. Wrong clicks cost five seconds, H spends one of three hints
// to pulse a ring around an unfound difference, and finishing a level
// banks a time/mistake/hint bonus plus 1–3 stars. Three levels, then a
// final score screen.
//
// Screenshot staging for the dossier: ?shot=start|play|level2|end
// freezes a rich, deterministic moment (timer stopped, gentle scene
// animation still running) so screenshots need no interaction.

import { LEVELS, drawScene } from "./scenes.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusLine = document.getElementById("status");

const W = 1280, H = 720;
const PANELS = [
  { x: 36, y: 118, w: 592, h: 520 },
  { x: 652, y: 118, w: 592, h: 520 },
];
const DIFFS_PER_LEVEL = 7;
const WRONG_CLICK_PENALTY = 5; // seconds added to the clock

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

/* ---------- mutable game state ---------- */

let level = 0;
let found = new Set();
let mistakes = 0;
let hintsLeft = 3;
let elapsed = 0;
let score = 0;
let totalScore = 0;
let levelScores = [];
let stars = 0;
let mode = "start"; // start | play | complete | end
let paused = false;
let muted = false;
let flash = null;   // {x, y, ok, until} — the X shown after a click
let hintIndex = null;
let lastFoundLabel = ""; // named in the footer so each find teaches the eye
let lastFrame = performance.now();

/* ---------- tiny synth ---------- */

let audio = null;
function beep(freq, dur = .15, type = "sine", gain = .12) {
  if (muted) return;
  try {
    audio ??= new AudioContext();
    const osc = audio.createOscillator();
    const vol = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    vol.gain.setValueAtTime(gain, audio.currentTime);
    vol.gain.exponentialRampToValueAtTime(.001, audio.currentTime + dur);
    osc.connect(vol).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + dur);
  } catch { /* audio is decoration; never break the game for it */ }
}
const chime = () => { beep(880, .12); setTimeout(() => beep(1320, .18), 90); };
const buzz = () => beep(180, .2, "square", .07);
const fanfare = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .25), i * 130));

/* ---------- flow ---------- */

function announce() {
  statusLine.textContent =
    `${LEVELS[level].name}. Found ${found.size} of ${DIFFS_PER_LEVEL}. ` +
    `${DIFFS_PER_LEVEL - found.size} remain.`;
}

function startLevel(n) {
  level = n;
  found = new Set();
  mistakes = 0;
  hintsLeft = 3;
  elapsed = 0;
  mode = "play";
  paused = false;
  flash = null;
  hintIndex = null;
  lastFoundLabel = "";
  announce();
}

function finishLevel() {
  const bonus = Math.max(0,
    600 - Math.floor(elapsed) * 3 - mistakes * 40 - (3 - hintsLeft) * 60);
  score += bonus;
  levelScores[level] = score - levelScores.reduce((a, b) => a + b, 0);
  totalScore = levelScores.reduce((a, b) => a + b, 0);
  stars = bonus > 380 ? 3 : bonus > 180 ? 2 : 1;
  mode = "complete";
  fanfare();
}

// Staged moments for screenshots; normal play starts at the title.
if (shot === "play") {
  startLevel(0);
  found = new Set([0, 2, 4]);
  elapsed = 74;
  score = 420;
  hintIndex = 1;
} else if (shot === "level2") {
  startLevel(1);
  found = new Set([1, 3]);
  elapsed = 51;
  score = 980;
} else if (shot === "end") {
  level = 2;
  mode = "end";
  found = new Set([0, 1, 2, 3, 4, 5, 6]);
  totalScore = 2840;
  levelScores = [940, 960, 940];
  stars = 3;
  elapsed = 88;
} else {
  mode = "start";
}

/* ---------- input ---------- */

function handleClick(mx, my) {
  if (mode === "start") { startLevel(0); return; }
  if (mode === "complete") {
    if (level < LEVELS.length - 1) startLevel(level + 1);
    else { mode = "end"; fanfare(); }
    return;
  }
  if (mode === "end") {
    totalScore = 0;
    score = 0;
    levelScores = [];
    startLevel(0);
    return;
  }
  if (paused) { paused = false; return; }

  for (const panel of PANELS) {
    if (mx < panel.x || mx > panel.x + panel.w ||
        my < panel.y || my > panel.y + panel.h) continue;
    const u = (mx - panel.x) / panel.w;
    const v = (my - panel.y) / panel.h;
    const hit = LEVELS[level].diffs.findIndex((d, i) =>
      !found.has(i) &&
      Math.hypot((u - d.x) * panel.w, (v - d.y) * panel.h) < Math.max(34, d.r * panel.w));
    if (hit >= 0) {
      found.add(hit);
      lastFoundLabel = LEVELS[level].diffs[hit].label;
      score += 150;
      chime();
      flash = { x: mx, y: my, ok: true, until: performance.now() + 500 };
      announce();
      if (found.size === DIFFS_PER_LEVEL) finishLevel();
    } else {
      mistakes++;
      elapsed += WRONG_CLICK_PENALTY;
      buzz();
      flash = { x: mx, y: my, ok: false, until: performance.now() + 600 };
    }
    return;
  }
}

function toLogical(event) {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  return [
    (event.clientX - (innerWidth - W * scale) / 2) / scale,
    (event.clientY - (innerHeight - H * scale) / 2) / scale,
  ];
}

canvas.addEventListener("pointerdown", event => {
  const [x, y] = toLogical(event);
  handleClick(x, y);
});

addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  if (key === "m") muted = !muted;
  else if (key === "p" || key === "escape") paused = !paused;
  else if (key === "r" && mode === "play") startLevel(level);
  else if (key === "h" && mode === "play" && hintsLeft > 0) {
    const remaining = LEVELS[level].diffs
      .map((_, i) => i)
      .filter(i => !found.has(i));
    if (remaining.length) {
      hintIndex = remaining[0];
      hintsLeft--;
      beep(660, .15);
    }
  } else if (key === " " || key === "enter") {
    if (mode !== "play") handleClick(W / 2, H / 2);
    event.preventDefault();
  }
});

/* ---------- drawing ---------- */

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
}
addEventListener("resize", resize);
resize();

function text(str, x, y, size, colour, align = "center", weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

function pill(x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
}

function drawHud() {
  text("🏮 Twin Lanterns", 36, 42, 34, "#ffe9b0", "left", 900);
  text(`${LEVELS[level].name} · ${LEVELS[level].sub}`, 36, 80, 19, "#cfd6ff", "left", 600);

  pill(430, 20, 300, 58, "rgba(255,255,255,.12)");
  text(`Found ${found.size} / ${DIFFS_PER_LEVEL}`, 505, 49, 27, "#fff");
  text(`${DIFFS_PER_LEVEL - found.size} remain`, 655, 49, 27, "#ffd23a");

  const clock = `${Math.floor(elapsed / 60)}:${String(Math.floor(elapsed % 60)).padStart(2, "0")}`;
  pill(760, 20, 150, 58, "rgba(255,255,255,.12)");
  text(`⏱ ${clock}`, 835, 49, 26, "#fff");

  pill(930, 20, 150, 58, "rgba(255,255,255,.12)");
  text(`Score ${mode === "end" ? totalScore : score}`, 1005, 49, 24, "#9be15d");

  pill(1100, 20, 144, 58, "rgba(255,255,255,.12)");
  text(`💡 ${hintsLeft}  ✗ ${mistakes}`, 1172, 49, 24, "#fff");

  // progress dots: one per difference, filled as they are found
  for (let i = 0; i < DIFFS_PER_LEVEL; i++) {
    ctx.fillStyle = found.has(i) ? "#2ee66b" : "rgba(255,255,255,.28)";
    ctx.beginPath();
    ctx.arc(556 + i * 28, 96, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  text(lastFoundLabel && mode === "play"
      ? `✓ ${lastFoundLabel} — ${DIFFS_PER_LEVEL - found.size} to go`
      : "Click a difference on either picture · H hint · R restart · P pause · M mute",
    640, 676, 19, lastFoundLabel && mode === "play" ? "#9be15d" : "#aeb8e8");
  text(`Level ${level + 1} of ${LEVELS.length}`, 640, 704, 16, "#7f8ac0");
}

function drawRings(t) {
  for (const i of found) {
    const d = LEVELS[level].diffs[i];
    for (const panel of PANELS) {
      const x = panel.x + d.x * panel.w;
      const y = panel.y + d.y * panel.h;
      const r = Math.max(30, d.r * panel.w * .85);
      ctx.strokeStyle = "#2ee66b";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, r + 5, 0, Math.PI * 2);
      ctx.stroke();
      text("✓", x + r * .72, y - r * .72, 26, "#2ee66b");
    }
  }

  if (hintIndex !== null && !found.has(hintIndex) && mode === "play") {
    const d = LEVELS[level].diffs[hintIndex];
    for (const panel of PANELS) {
      const x = panel.x + d.x * panel.w;
      const y = panel.y + d.y * panel.h;
      ctx.strokeStyle = "rgba(255,210,58,.95)";
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.arc(x, y, 64 + Math.sin(t * 5) * 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  if (flash && performance.now() < flash.until) {
    ctx.strokeStyle = flash.ok ? "#2ee66b" : "#ff4d4d";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(flash.x - 18, flash.y - 18);
    ctx.lineTo(flash.x + 18, flash.y + 18);
    ctx.moveTo(flash.x + 18, flash.y - 18);
    ctx.lineTo(flash.x - 18, flash.y + 18);
    ctx.stroke();
  }
}

function overlay(title, body) {
  ctx.fillStyle = "rgba(10,12,30,.62)";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,250,240,.97)";
  ctx.beginPath();
  ctx.roundRect(290, 190, 700, 340, 28);
  ctx.fill();
  text(title, 640, 262, 46, "#3a2350");
  body.split("\n").forEach((line, i) =>
    text(line, 640, 330 + i * 38, 25, "#4a4460", "center", 600));
}

function draw(t) {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  const dpr = Math.min(devicePixelRatio || 1, 2);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#141a33";
  ctx.fillRect(0, 0, innerWidth, innerHeight);
  ctx.translate((innerWidth - W * scale) / 2, (innerHeight - H * scale) / 2);
  ctx.scale(scale, scale);

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#1b2350");
  bg.addColorStop(1, "#3a2350");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawHud();
  drawScene(ctx, level, PANELS[0].x, PANELS[0].y, PANELS[0].w, PANELS[0].h, false, t);
  drawScene(ctx, level, PANELS[1].x, PANELS[1].y, PANELS[1].w, PANELS[1].h, true, t);
  drawRings(t);

  if (paused) overlay("Paused", "Press P or click to keep looking");
  if (mode === "start") {
    overlay("🏮 Twin Lanterns",
      "Spot the 7 differences in each pair of pictures.\n" +
      "Click either picture. Wrong clicks cost 5 seconds.\n" +
      "3 levels: festival, bakery, harbor.\n\n" +
      "Click or press SPACE to start");
  }
  if (mode === "complete") {
    overlay(`${"★".repeat(stars)}${"☆".repeat(3 - stars)}  Level complete!`,
      `${LEVELS[level].name} solved in ${Math.floor(elapsed)}s · ${mistakes} mistakes\n` +
      `Score so far: ${totalScore}\n\n` +
      (level < LEVELS.length - 1 ? "Click for the next level" : "Click for your final score"));
  }
  if (mode === "end") {
    overlay("🎉 All differences found!",
      `Final score: ${totalScore}\n` +
      `Festival ${levelScores[0] ?? 0} · Bakery ${levelScores[1] ?? 0} · Harbor ${levelScores[2] ?? 0}\n\n` +
      "Click to play again");
  }
}

function frame(now) {
  const dt = Math.min(.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (mode === "play" && !paused && !shot) elapsed += dt;
  draw(now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
