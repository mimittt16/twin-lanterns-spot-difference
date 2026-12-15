// Twin Lanterns — spot the seven differences in each pair of pictures.
// State, HUD, input, sound and screenshot staging live here; the artwork
// itself is in scenes.js.
import { LEVELS, drawScene } from "./scenes.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const W = 1280, H = 720;
const PANELS = [
  { x: 36, y: 118, w: 592, h: 520 },
  { x: 652, y: 118, w: 592, h: 520 },
];
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

let mode = "start";           // start | play | complete | end
let level = 0;
let found = new Set();
let mistakes = 0, hintsLeft = 3, elapsed = 0;
let score = 0, totalScore = 0, stars = 0;
let levelScores = [];
let paused = false, muted = false;
let hintIndex = null;
let flash = null;             // {x, y, ok, until}
let lastFrame = performance.now();

// --- tiny synth -----------------------------------------------------------
let audio = null;
function tone(freq, dur = .15, type = "sine", gain = .12) {
  if (muted) return;
  try {
    audio ??= new AudioContext();
    const osc = audio.createOscillator(), vol = audio.createGain();
    osc.type = type; osc.frequency.value = freq;
    vol.gain.setValueAtTime(gain, audio.currentTime);
    vol.gain.exponentialRampToValueAtTime(.001, audio.currentTime + dur);
    osc.connect(vol).connect(audio.destination);
    osc.start(); osc.stop(audio.currentTime + dur);
  } catch { /* sound is optional */ }
}
const chime = () => { tone(880, .12); setTimeout(() => tone(1318, .2), 90); };
const buzz = () => tone(175, .22, "square", .07);
const fanfare = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, .26), i * 130));

// --- flow -----------------------------------------------------------------
function announce() {
  statusEl.textContent =
    `${LEVELS[level].name}. Found ${found.size} of 7 differences, ${7 - found.size} remain.`;
}
function startLevel(n) {
  level = n; found = new Set(); mistakes = 0; hintsLeft = 3;
  elapsed = 0; hintIndex = null; flash = null; paused = false; mode = "play";
  announce();
}
function finishLevel() {
  const bonus = Math.max(0, 600 - Math.floor(elapsed) * 3 - mistakes * 40 - (3 - hintsLeft) * 60);
  score += bonus;
  const before = levelScores.reduce((a, b) => a + b, 0);
  levelScores[level] = score - before;
  totalScore = levelScores.reduce((a, b) => a + b, 0);
  stars = bonus > 380 ? 3 : bonus > 180 ? 2 : 1;
  mode = "complete";
  fanfare();
}
function press(mx, my) {
  if (mode === "start") { score = 0; levelScores = []; startLevel(0); return; }
  if (mode === "complete") {
    if (level < 2) startLevel(level + 1);
    else { mode = "end"; fanfare(); }
    return;
  }
  if (mode === "end") { score = 0; totalScore = 0; levelScores = []; startLevel(0); return; }
  if (paused) { paused = false; return; }
  for (const p of PANELS) {
    if (mx < p.x || mx > p.x + p.w || my < p.y || my > p.y + p.h) continue;
    const u = (mx - p.x) / p.w, v = (my - p.y) / p.h;
    const hit = LEVELS[level].diffs.findIndex((d, i) =>
      !found.has(i) && Math.hypot((u - d.x) * p.w, (v - d.y) * p.h) < Math.max(36, d.r * p.w));
    if (hit >= 0) {
      found.add(hit); score += 150; chime();
      flash = { x: mx, y: my, ok: true, until: performance.now() + 450 };
      if (hintIndex === hit) hintIndex = null;
      announce();
      if (found.size === 7) finishLevel();
    } else {
      mistakes++; elapsed += 5; buzz();
      flash = { x: mx, y: my, ok: false, until: performance.now() + 600 };
    }
    return;
  }
}
function useHint() {
  if (mode !== "play" || hintsLeft <= 0) return;
  const left = LEVELS[level].diffs.map((_, i) => i).filter(i => !found.has(i));
  if (!left.length) return;
  hintIndex = left[0]; hintsLeft--; tone(660, .16);
}

// screenshot staging: deterministic mid-game states, timer frozen
if (shot === "play") { startLevel(0); found = new Set([0, 2, 4]); elapsed = 74; score = 420; hintIndex = 1; }
else if (shot === "level2") { startLevel(1); found = new Set([1, 3]); elapsed = 51; score = 980; }
else if (shot === "end") {
  level = 2; mode = "end"; found = new Set([0, 1, 2, 3, 4, 5, 6]);
  levelScores = [940, 960, 940]; totalScore = 2840; stars = 3; elapsed = 88;
} else if (shot === "start") { mode = "start"; }

// --- input ----------------------------------------------------------------
function fit() {
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * d; canvas.height = innerHeight * d;
}
addEventListener("resize", fit); fit();
canvas.addEventListener("pointerdown", e => {
  const s = Math.min(innerWidth / W, innerHeight / H);
  press((e.clientX - (innerWidth - W * s) / 2) / s,
        (e.clientY - (innerHeight - H * s) / 2) / s);
});
addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if (k === "m") muted = !muted;
  else if (k === "p" || k === "escape") paused = !paused;
  else if (k === "r" && mode === "play") startLevel(level);
  else if (k === "h") useHint();
  else if (k === " " || k === "enter") { if (mode !== "play") press(W / 2, H / 2); e.preventDefault(); }
});

// --- drawing --------------------------------------------------------------
function text(s, x, y, size, col, align = "center", weight = 800) {
  ctx.fillStyle = col;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}
function pill(x, y, w, h) {
  ctx.fillStyle = "rgba(255,255,255,.12)";
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
}
function overlay(title, lines) {
  ctx.fillStyle = "rgba(10,12,30,.62)"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,250,240,.97)";
  ctx.beginPath(); ctx.roundRect(290, 190, 700, 340, 28); ctx.fill();
  text(title, 640, 262, 46, "#3a2350");
  lines.forEach((line, i) => text(line, 640, 332 + i * 38, 25, "#4a4460", "center", 600));
}
function draw(t) {
  const d = Math.min(devicePixelRatio || 1, 2);
  const s = Math.min(innerWidth / W, innerHeight / H);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.fillStyle = "#141a33"; ctx.fillRect(0, 0, innerWidth, innerHeight);
  ctx.translate((innerWidth - W * s) / 2, (innerHeight - H * s) / 2);
  ctx.scale(s, s);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#1b2350"); bg.addColorStop(1, "#3a2350");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // HUD
  text("🏮 Twin Lanterns", 36, 42, 34, "#ffe9b0", "left", 900);
  text(`${LEVELS[level].name} · ${LEVELS[level].sub}`, 36, 80, 19, "#cfd6ff", "left", 600);
  pill(430, 20, 300, 58);
  text(`Found ${found.size} / 7`, 505, 49, 27, "#ffffff");
  text(`${7 - found.size} remain`, 655, 49, 27, "#ffd23a");
  pill(760, 20, 150, 58);
  text(`⏱ ${Math.floor(elapsed / 60)}:${String(Math.floor(elapsed % 60)).padStart(2, "0")}`, 835, 49, 26, "#ffffff");
  pill(930, 20, 150, 58);
  text(`Score ${mode === "end" ? totalScore : score}`, 1005, 49, 24, "#9be15d");
  pill(1100, 20, 144, 58);
  text(`💡 ${hintsLeft}  ✗ ${mistakes}`, 1172, 49, 24, "#ffffff");
  text("Tap a difference on either picture to ring it · H hint · R restart · P pause · M mute", 640, 676, 19, "#aeb8e8");
  text(`Level ${level + 1} of 3`, 640, 704, 16, "#7f8ac0");

  drawScene(ctx, level, PANELS[0].x, PANELS[0].y, PANELS[0].w, PANELS[0].h, false, t);
  drawScene(ctx, level, PANELS[1].x, PANELS[1].y, PANELS[1].w, PANELS[1].h, true, t);

  // green rings on both panels for everything found
  for (const i of found) {
    const diff = LEVELS[level].diffs[i];
    for (const p of PANELS) {
      const x = p.x + diff.x * p.w, y = p.y + diff.y * p.h;
      const r = Math.max(30, diff.r * p.w * .85);
      ctx.strokeStyle = "#2ee66b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, r + 5, 0, Math.PI * 2); ctx.stroke();
      text("✓", x + r * .72, y - r * .72, 26, "#2ee66b");
    }
  }
  // pulsing dashed hint ring
  if (hintIndex !== null && !found.has(hintIndex) && mode === "play") {
    const diff = LEVELS[level].diffs[hintIndex];
    for (const p of PANELS) {
      const x = p.x + diff.x * p.w, y = p.y + diff.y * p.h;
      ctx.strokeStyle = "rgba(255,210,58,.95)"; ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath(); ctx.arc(x, y, 64 + Math.sin(t * 5) * 10, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (flash && performance.now() < flash.until) {
    ctx.strokeStyle = flash.ok ? "#2ee66b" : "#ff4d4d"; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(flash.x - 18, flash.y - 18); ctx.lineTo(flash.x + 18, flash.y + 18);
    ctx.moveTo(flash.x + 18, flash.y - 18); ctx.lineTo(flash.x - 18, flash.y + 18);
    ctx.stroke();
  }
  if (paused && mode === "play") overlay("Paused", ["Press P or click to keep looking"]);
  if (mode === "start") overlay("🏮 Twin Lanterns", [
    "Spot the 7 differences in each pair of pictures.",
    "Click either picture. Wrong clicks cost 5 seconds.",
    "3 levels: festival, bakery, harbor.",
    "",
    "Click or press SPACE to start",
  ]);
  if (mode === "complete") overlay(`${"★".repeat(stars)}${"☆".repeat(3 - stars)}  Level complete!`, [
    `${LEVELS[level].name} solved in ${Math.floor(elapsed)}s · ${mistakes} mistakes`,
    `Score so far: ${totalScore}`,
    "",
    level < 2 ? "Click for the next level" : "Click for your final score",
  ]);
  if (mode === "end") overlay("🎉 All differences found!", [
    `Final score: ${totalScore}`,
    `Festival ${levelScores[0] ?? 0} · Bakery ${levelScores[1] ?? 0} · Harbor ${levelScores[2] ?? 0}`,
    "",
    "Click to play again",
  ]);
}
function loop(now) {
  const dt = Math.min(.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (mode === "play" && !paused && !shot) elapsed += dt;
  draw(now / 1000);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
