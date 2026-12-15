// Twin Lanterns scenes: three panels drawn entirely with canvas shapes.
// drawScene(ctx, level, px, py, pw, ph, alt, t) paints one picture inside
// the rect; when alt is true the seven listed differences are applied.
export const LEVELS = [
  { name: "Lantern Festival", sub: "Dusk street fair", diffs: [
    { x: .82, y: .16, r: .075, label: "Moon changed colour" },
    { x: .30, y: .30, r: .07, label: "One lantern vanished" },
    { x: .55, y: .52, r: .085, label: "The sign says something else" },
    { x: .16, y: .68, r: .085, label: "Awning stripes swapped" },
    { x: .68, y: .78, r: .075, label: "A cat showed up" },
    { x: .44, y: .42, r: .065, label: "That window went dark" },
    { x: .90, y: .62, r: .07, label: "Balloon changed colour" } ] },
  { name: "The Corner Bakery", sub: "Morning rush", diffs: [
    { x: .18, y: .24, r: .075, label: "Clock tells a different time" },
    { x: .48, y: .34, r: .08, label: "Cherry missing from the cake" },
    { x: .76, y: .28, r: .075, label: "Menu board rewritten" },
    { x: .30, y: .66, r: .085, label: "Croissants became pretzels" },
    { x: .62, y: .60, r: .07, label: "Plant pot repainted" },
    { x: .88, y: .54, r: .075, label: "Cat climbed on the counter" },
    { x: .12, y: .82, r: .07, label: "Floor tiles flipped" } ] },
  { name: "Harbor at Dawn", sub: "First boats out", diffs: [
    { x: .20, y: .18, r: .075, label: "Sun climbed higher" },
    { x: .52, y: .38, r: .08, label: "Sail gained a stripe" },
    { x: .80, y: .30, r: .07, label: "Lighthouse lamp went out" },
    { x: .34, y: .64, r: .08, label: "Buoy repainted" },
    { x: .66, y: .72, r: .075, label: "A seagull is missing" },
    { x: .12, y: .52, r: .07, label: "Flag changed colour" },
    { x: .88, y: .80, r: .08, label: "Crates restacked" } ] },
];

const TAU = Math.PI * 2;
function box(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function label(c, s, x, y, size, col) {
  c.fillStyle = col; c.font = `800 ${size}px system-ui, sans-serif`;
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, x, y);
}
function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
function lantern(c, x, y, r, col, t) {
  glow(c, x, y, r * 3, col + "55");
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r * .8, r, 0, 0, TAU); c.fill();
  c.strokeStyle = "rgba(80,25,5,.5)"; c.lineWidth = 1.6;
  for (const k of [-.5, 0, .5]) { c.beginPath(); c.ellipse(x, y, Math.max(2, r * .8 * Math.abs(k)), r, 0, 0, TAU); c.stroke(); }
  c.fillStyle = "#4a2408"; c.fillRect(x - r * .35, y - r - 3, r * .7, 5); c.fillRect(x - r * .35, y + r - 2, r * .7, 5);
  c.strokeStyle = "#ffd98a"; c.lineWidth = 2; c.beginPath();
  c.moveTo(x, y + r + 3); c.lineTo(x + Math.sin(t * 2.4 + x * .05) * 3, y + r + 15); c.stroke();
}
function person(c, x, y, s, coat, hat) {
  dot(c, x, y - 36 * s, 10 * s, "#f0c297");
  c.fillStyle = hat; c.beginPath(); c.ellipse(x, y - 43 * s, 15 * s, 6 * s, 0, Math.PI, 0); c.fill();
  c.fillRect(x - 17 * s, y - 45 * s, 34 * s, 4 * s);
  c.fillStyle = coat; box(c, x - 13 * s, y - 26 * s, 26 * s, 44 * s, 9 * s); c.fill();
  c.fillStyle = "#232c44"; c.fillRect(x - 11 * s, y + 16 * s, 8 * s, 25 * s); c.fillRect(x + 3 * s, y + 16 * s, 8 * s, 25 * s);
}
function cat(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 21 * s, 12 * s, 0, 0, TAU); c.fill();
  dot(c, x + 18 * s, y - 10 * s, 10 * s, col);
  c.beginPath();
  c.moveTo(x + 11 * s, y - 17 * s); c.lineTo(x + 14 * s, y - 28 * s); c.lineTo(x + 19 * s, y - 18 * s);
  c.moveTo(x + 20 * s, y - 18 * s); c.lineTo(x + 25 * s, y - 28 * s); c.lineTo(x + 27 * s, y - 16 * s);
  c.fill();
  c.strokeStyle = col; c.lineWidth = 5 * s; c.beginPath();
  c.moveTo(x - 19 * s, y - 2 * s); c.quadraticCurveTo(x - 36 * s, y - 14 * s, x - 29 * s, y - 31 * s); c.stroke();
  dot(c, x + 21 * s, y - 11 * s, 1.9 * s, "#ffe27a");
}

export function drawScene(c, level, px, py, pw, ph, alt, t) {
  const X = u => px + u * pw, Y = v => py + v * ph, S = pw / 592;
  c.save(); box(c, px, py, pw, ph, 18); c.clip();
  if (level === 0) festival(c, X, Y, px, py, pw, ph, S, alt, t);
  else if (level === 1) bakery(c, X, Y, px, py, pw, ph, S, alt, t);
  else harbor(c, X, Y, px, py, pw, ph, S, alt, t);
  c.restore();
  c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = 4; box(c, px, py, pw, ph, 18); c.stroke();
  const tag = alt ? "ALTERED" : "ORIGINAL";
  c.fillStyle = alt ? "#c94f7c" : "#2e7db8";
  box(c, px + 14, py + 12, alt ? 98 : 108, 30, 15); c.fill();
  label(c, tag, px + 14 + (alt ? 49 : 54), py + 28, 15, "#ffffff");
}

function festival(c, X, Y, px, py, pw, ph, S, alt, t) {
  const sky = c.createLinearGradient(0, py, 0, py + ph);
  sky.addColorStop(0, "#1c2860"); sky.addColorStop(.55, "#7c3a6d"); sky.addColorStop(1, "#e2703a");
  c.fillStyle = sky; c.fillRect(px, py, pw, ph);
  for (let i = 0; i < 46; i++) dot(c, px + (i * 89) % pw, py + (i * 53) % (ph * .42), i % 6 ? 1.4 : 2.4, "rgba(255,255,255,.85)");
  // moon (diff 1)
  glow(c, X(.82), Y(.16), 90 * S, alt ? "rgba(55,200,180,.35)" : "rgba(255,233,176,.4)");
  dot(c, X(.82), Y(.16), 34 * S, alt ? "#37c8b4" : "#ffe9b0");
  dot(c, X(.82) - 12 * S, Y(.16) - 8 * S, 7 * S, "rgba(0,0,0,.12)");
  dot(c, X(.82) + 11 * S, Y(.16) + 12 * S, 5 * S, "rgba(0,0,0,.12)");
  // rooftops
  c.fillStyle = "#2a2350";
  for (const [bx, bw, bh] of [[0, .16, .44], [.15, .14, .56], [.71, .18, .40], [.87, .15, .52]])
    c.fillRect(X(bx), Y(1 - bh), bw * pw, bh * ph);
  // lit windows; the one at (.44,.42) is diff 6
  for (let i = 0; i < 24; i++) {
    const wx = X(.035 + (i % 8) * .12), wy = Y(.36 + Math.floor(i / 8) * .15);
    c.fillStyle = "#ffd98a"; c.fillRect(wx, wy, 15 * S, 21 * S);
  }
  c.fillStyle = alt ? "#191930" : "#ffedb4";
  c.fillRect(X(.44) - 9 * S, Y(.42) - 12 * S, 18 * S, 24 * S);
  // two sagging lantern strings; diff 2 removes the pink one at (.30,.30)
  const cols = ["#ff5a4e", "#ffb03a", "#ff7ab0", "#ffd23a"];
  for (let row = 0; row < 2; row++) {
    c.strokeStyle = "rgba(18,14,38,.85)"; c.lineWidth = 2.5; c.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40; c.lineTo(X(u), Y(.19 + row * .13) + Math.sin(u * Math.PI) * 26 * S); }
    c.stroke();
    for (let i = 0; i < 7; i++) {
      const u = .07 + i * .145;
      if (row === 0 && i === 2) continue; // the special lantern, drawn below
      lantern(c, X(u), Y(.19 + row * .13) + Math.sin(u * Math.PI) * 26 * S + 21 * S, 16 * S, cols[(i + row) % 4], t);
    }
  }
  if (!alt) lantern(c, X(.30), Y(.30), 19 * S, "#ff7ab0", t);
  // street
  c.fillStyle = "#3a2b4f"; c.fillRect(px, Y(.78), pw, ph * .22);
  c.fillStyle = "rgba(255,190,110,.3)"; c.fillRect(px, Y(.78), pw, 4);
  // fruit stall, striped awning is diff 4
  c.fillStyle = "#6b3a24"; c.fillRect(X(.04), Y(.68), .24 * pw, .24 * ph);
  for (let i = 0; i < 6; i++) {
    c.fillStyle = ((i % 2 === 0) !== alt) ? "#e84a4a" : "#fff3e0";
    const ax = X(.02 + i * .045);
    c.beginPath(); c.moveTo(ax, Y(.68)); c.lineTo(ax + .045 * pw, Y(.68));
    c.lineTo(ax + .056 * pw, Y(.60)); c.lineTo(ax + .011 * pw, Y(.60)); c.closePath(); c.fill();
  }
  for (let i = 0; i < 8; i++)
    dot(c, X(.07 + (i % 4) * .055), Y(.76 + Math.floor(i / 4) * .07), 11 * S, ["#ffb03a", "#ff5a4e", "#9be15d", "#ff7ab0"][i % 4]);
  // noodle stall + sign (diff 3)
  c.fillStyle = "#fff3e0"; box(c, X(.45), Y(.47), .20 * pw, .10 * ph, 8 * S); c.fill();
  c.strokeStyle = "#b8542e"; c.lineWidth = 3; c.stroke();
  label(c, alt ? "TEA" : "RAMEN", X(.55), Y(.52), 27 * S, "#b83a2e");
  c.fillStyle = "#6b3a24"; c.fillRect(X(.46), Y(.57), .18 * pw, .35 * ph);
  for (let i = 0; i < 4; i++) {
    const bx = X(.485 + i * .042);
    c.fillStyle = "#ffffff"; box(c, bx - 13 * S, Y(.635), 26 * S, 16 * S, 6 * S); c.fill();
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 2.5; c.beginPath();
    c.moveTo(bx, Y(.62)); c.quadraticCurveTo(bx + 5 * S, Y(.595), bx, Y(.57)); c.stroke();
  }
  person(c, X(.36), Y(.84), 1.15 * S, "#2e7db8", "#ffd23a");
  person(c, X(.72), Y(.87), 1.0 * S, "#c94f7c", "#fff3e0");
  person(c, X(.59), Y(.91), .85 * S, "#3fae6a", "#ff5a4e");
  if (alt) cat(c, X(.68), Y(.78), 1.1 * S, "#2b2b3a"); // diff 5
  // balloon (diff 7)
  c.strokeStyle = "#ffffff"; c.lineWidth = 2; c.beginPath();
  c.moveTo(X(.90), Y(.70)); c.quadraticCurveTo(X(.875), Y(.665), X(.90), Y(.635)); c.stroke();
  c.fillStyle = alt ? "#3fae6a" : "#e84a4a";
  c.beginPath(); c.ellipse(X(.90), Y(.585), 24 * S, 30 * S, 0, 0, TAU); c.fill();
  dot(c, X(.90) - 8 * S, Y(.575), 6 * S, "rgba(255,255,255,.5)");
}

function bakery(c, X, Y, px, py, pw, ph, S, alt, t) {
  c.fillStyle = "#f7e3c3"; c.fillRect(px, py, pw, ph);
  label(c, "BAKERY", X(.50), Y(.07), 34 * S, "#a8542e");
  // floor tiles; corner pattern flips in alt (diff 7)
  c.fillStyle = "#e8b07d"; c.fillRect(px, Y(.72), pw, ph * .28);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) {
    const flip = alt && i < 3 && j === 2;
    c.fillStyle = (((i + j) % 2 === 0) !== flip) ? "rgba(160,90,50,.35)" : "rgba(255,255,255,.28)";
    c.fillRect(X(i / 10), Y(.72 + j * .093), pw / 10, ph * .093);
  }
  // wall clock (diff 1)
  dot(c, X(.18), Y(.24), 38 * S, "#fffaf0");
  c.strokeStyle = "#8a5a34"; c.lineWidth = 6 * S;
  c.beginPath(); c.arc(X(.18), Y(.24), 38 * S, 0, TAU); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    dot(c, X(.18) + Math.cos(a) * 30 * S, Y(.24) + Math.sin(a) * 30 * S, 2.4 * S, "#8a5a34");
  }
  const hourA = alt ? 2.6 : -1.2, minA = alt ? .4 : 1.9;
  c.strokeStyle = "#333333"; c.lineWidth = 5 * S; c.beginPath();
  c.moveTo(X(.18), Y(.24)); c.lineTo(X(.18) + Math.cos(hourA) * 20 * S, Y(.24) + Math.sin(hourA) * 20 * S);
  c.moveTo(X(.18), Y(.24)); c.lineTo(X(.18) + Math.cos(minA) * 30 * S, Y(.24) + Math.sin(minA) * 30 * S);
  c.stroke(); dot(c, X(.18), Y(.24), 4 * S, "#c94f4f");
  // shelves of jam jars
  c.fillStyle = "#a06a3c";
  c.fillRect(X(.34), Y(.205), .30 * pw, 10 * S); c.fillRect(X(.34), Y(.445), .30 * pw, 10 * S);
  const jam = ["#e8a13a", "#c94f7c", "#7db85e", "#e84a4a", "#f2d06b"];
  for (let i = 0; i < 5; i++) {
    c.fillStyle = jam[i]; box(c, X(.355 + i * .058), Y(.13), 34 * S, 56 * S, 8 * S); c.fill();
    c.fillStyle = "rgba(255,255,255,.45)"; c.fillRect(X(.362 + i * .058), Y(.145), 8 * S, 38 * S);
    c.fillStyle = "#8a5a34"; c.fillRect(X(.355 + i * .058), Y(.118), 34 * S, 11 * S);
  }
  // celebration cake; cherry is diff 2
  c.fillStyle = "#ffffff"; box(c, X(.40), Y(.405), .16 * pw, 13 * S, 6 * S); c.fill();
  c.fillStyle = "#f7b8c8"; box(c, X(.415), Y(.34), .13 * pw, .065 * ph, 8 * S); c.fill();
  c.fillStyle = "#fff3f6"; box(c, X(.415), Y(.34), .13 * pw, .022 * ph, 8 * S); c.fill();
  for (let i = 0; i < 5; i++) dot(c, X(.435 + i * .025), Y(.35), 7 * S, "#ff8fab");
  if (!alt) {
    dot(c, X(.48), Y(.32), 11 * S, "#d81f3e");
    dot(c, X(.476), Y(.316), 3.5 * S, "rgba(255,255,255,.6)");
    c.strokeStyle = "#3f7a34"; c.lineWidth = 3; c.beginPath();
    c.moveTo(X(.48), Y(.31)); c.quadraticCurveTo(X(.496), Y(.288), X(.512), Y(.293)); c.stroke();
  }
  // chalk menu (diff 3)
  c.fillStyle = "#2f3a3a"; box(c, X(.68), Y(.14), .17 * pw, .28 * ph, 8 * S); c.fill();
  c.strokeStyle = "#a06a3c"; c.lineWidth = 5 * S; c.stroke();
  label(c, alt ? "SOUP" : "MENU", X(.765), Y(.20), 26 * S, "#ffe9b0");
  for (let i = 0; i < 4; i++) {
    c.fillStyle = "rgba(255,255,255,.85)";
    c.fillRect(X(.705), Y(.255 + i * .045), (alt ? .07 : .105) * pw, 5 * S);
    label(c, alt ? "$9" : "$4", X(.828), Y(.262 + i * .045), 16 * S, "#ffd98a");
  }
  // counter + glass case of pastries
  c.fillStyle = "#8a5a34"; c.fillRect(X(.06), Y(.58), .88 * pw, .20 * ph);
  c.fillStyle = "#c98d54"; c.fillRect(X(.06), Y(.58), .88 * pw, 16 * S);
  const pastry = ["#e8a13a", "#f7b8c8", "#c94f4f", "#f2d06b", "#9be15d", "#ff8fab"];
  for (let i = 0; i < 6; i++) {
    c.fillStyle = pastry[i]; c.beginPath();
    c.ellipse(X(.15 + i * .065), Y(.528), 20 * S, 13 * S, 0, 0, TAU); c.fill();
  }
  c.fillStyle = "rgba(190,230,240,.32)"; box(c, X(.10), Y(.47), .42 * pw, .11 * ph, 10 * S); c.fill();
  c.strokeStyle = "rgba(120,160,170,.85)"; c.lineWidth = 3; c.stroke();
  // tray: croissants, or pretzels in alt (diff 4)
  for (let i = 0; i < 4; i++) {
    const cx = X(.16 + i * .10), cy = Y(.66);
    if (alt) {
      c.strokeStyle = "#a86a34"; c.lineWidth = 9 * S;
      c.beginPath(); c.arc(cx, cy, 17 * S, 0, TAU); c.stroke();
      c.beginPath();
      c.moveTo(cx - 14 * S, cy + 12 * S); c.lineTo(cx + 14 * S, cy - 12 * S);
      c.moveTo(cx + 14 * S, cy + 12 * S); c.lineTo(cx - 14 * S, cy - 12 * S); c.stroke();
    } else {
      c.fillStyle = "#e09a44"; c.beginPath();
      c.ellipse(cx, cy, 26 * S, 15 * S, -.3, 0, TAU); c.fill();
      c.strokeStyle = "#b8742e"; c.lineWidth = 3;
      for (const k of [-14, 0, 14]) { c.beginPath(); c.moveTo(cx + k * S, cy - 12 * S); c.lineTo(cx + k * S, cy + 12 * S); c.stroke(); }
    }
  }
  // potted plant; pot colour is diff 5
  c.fillStyle = alt ? "#2e7db8" : "#c94f4f";
  c.beginPath(); c.moveTo(X(.585), Y(.63)); c.lineTo(X(.655), Y(.63));
  c.lineTo(X(.64), Y(.71)); c.lineTo(X(.60), Y(.71)); c.closePath(); c.fill();
  c.strokeStyle = "#3f7a34"; c.lineWidth = 5 * S;
  for (const a of [-.8, -.3, .2, .7]) {
    const tx = X(.62) + Math.sin(a) * 44 * S, ty = Y(.50) - Math.abs(a) * 10 * S;
    c.beginPath(); c.moveTo(X(.62), Y(.63));
    c.quadraticCurveTo(X(.62) + Math.sin(a) * 30 * S, Y(.55), tx, ty); c.stroke();
    dot(c, tx, ty, 9 * S, "#57a84e");
  }
  person(c, X(.78), Y(.52), .95 * S, "#fff3e0", "#c94f4f");
  // cat: floor normally, counter in alt (diff 6)
  if (alt) cat(c, X(.88), Y(.54), 1.0 * S, "#8a6a4a");
  else cat(c, X(.88), Y(.90), 1.0 * S, "#8a6a4a");
}

function harbor(c, X, Y, px, py, pw, ph, S, alt, t) {
  const sky = c.createLinearGradient(0, py, 0, py + ph * .62);
  sky.addColorStop(0, "#8ec9e8"); sky.addColorStop(.7, "#f7c98b"); sky.addColorStop(1, "#f2a56b");
  c.fillStyle = sky; c.fillRect(px, py, pw, ph * .62);
  // sun; higher in alt (diff 1)
  const sunY = alt ? .12 : .20;
  glow(c, X(.20), Y(sunY), 115 * S, "rgba(255,220,140,.5)");
  dot(c, X(.20), Y(sunY), 36 * S, "#ffdf8a");
  for (const [cx, cy] of [[.45, .14], [.68, .10], [.88, .20]])
    for (const [o, r] of [[-30, 20], [0, 27], [32, 19]])
      dot(c, X(cx) + o * S, Y(cy), r * S, "rgba(255,255,255,.9)");
  // lighthouse; lamp lit only in the original (diff 3)
  c.fillStyle = "#5a6a7a"; c.beginPath();
  c.moveTo(X(.74), Y(.62)); c.lineTo(X(.86), Y(.62)); c.lineTo(X(.83), Y(.48)); c.lineTo(X(.77), Y(.48));
  c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) {
    c.fillStyle = i % 2 ? "#e84a4a" : "#ffffff";
    c.fillRect(X(.775), Y(.30 + i * .045), .045 * pw, .045 * ph);
  }
  c.fillStyle = "#333333"; c.fillRect(X(.77), Y(.26), .055 * pw, .04 * ph);
  if (!alt) {
    glow(c, X(.80), Y(.28), 85 * S, "rgba(255,226,122,.75)");
    dot(c, X(.80), Y(.28), 13 * S, "#ffe27a");
  } else dot(c, X(.80), Y(.28), 10 * S, "#4a4a55");
  // sea
  const sea = c.createLinearGradient(0, Y(.62), 0, py + ph);
  sea.addColorStop(0, "#2e8fb8"); sea.addColorStop(1, "#17607f");
  c.fillStyle = sea; c.fillRect(px, Y(.62), pw, ph * .38);
  c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const wy = Y(.66 + (i % 5) * .065), wx = X(((i * 37) % 90) / 100) + Math.sin(t * 2 + i) * 6 * S;
    c.beginPath(); c.moveTo(wx, wy); c.quadraticCurveTo(wx + 22 * S, wy - 7 * S, wx + 44 * S, wy); c.stroke();
  }
  // big sailboat; red stripe appears in alt (diff 2)
  c.strokeStyle = "#6b3a24"; c.lineWidth = 5 * S; c.beginPath();
  c.moveTo(X(.52), Y(.60)); c.lineTo(X(.52), Y(.30)); c.stroke();
  c.fillStyle = "#fffaf0"; c.beginPath();
  c.moveTo(X(.525), Y(.31)); c.lineTo(X(.525), Y(.58)); c.lineTo(X(.63), Y(.58)); c.closePath(); c.fill();
  if (alt) {
    c.fillStyle = "#e84a4a"; c.beginPath();
    c.moveTo(X(.525), Y(.42)); c.lineTo(X(.525), Y(.50)); c.lineTo(X(.585), Y(.50)); c.lineTo(X(.56), Y(.42));
    c.closePath(); c.fill();
  }
  c.fillStyle = "#f2d06b"; c.beginPath();
  c.moveTo(X(.515), Y(.34)); c.lineTo(X(.515), Y(.58)); c.lineTo(X(.44), Y(.58)); c.closePath(); c.fill();
  c.fillStyle = "#b8542e"; c.beginPath();
  c.moveTo(X(.40), Y(.60)); c.lineTo(X(.66), Y(.60)); c.lineTo(X(.61), Y(.68)); c.lineTo(X(.45), Y(.68));
  c.closePath(); c.fill();
  // little boat with flag (diff 6)
  c.fillStyle = "#2e7db8"; c.beginPath();
  c.moveTo(X(.04), Y(.58)); c.lineTo(X(.20), Y(.58)); c.lineTo(X(.17), Y(.65)); c.lineTo(X(.07), Y(.65));
  c.closePath(); c.fill();
  c.strokeStyle = "#6b3a24"; c.lineWidth = 4 * S; c.beginPath();
  c.moveTo(X(.12), Y(.58)); c.lineTo(X(.12), Y(.46)); c.stroke();
  c.fillStyle = alt ? "#3fae6a" : "#e84a4a"; c.beginPath();
  c.moveTo(X(.12), Y(.46)); c.lineTo(X(.175), Y(.485)); c.lineTo(X(.12), Y(.51)); c.closePath(); c.fill();
  // buoy (diff 4)
  c.fillStyle = alt ? "#ffd23a" : "#e84a4a"; c.beginPath();
  c.moveTo(X(.34), Y(.58)); c.lineTo(X(.375), Y(.68)); c.lineTo(X(.305), Y(.68)); c.closePath(); c.fill();
  c.fillStyle = "#ffffff"; c.fillRect(X(.322), Y(.625), .036 * pw, 10 * S);
  // gulls; the low one over the water vanishes in alt (diff 5)
  c.strokeStyle = "#ffffff"; c.lineWidth = 4 * S;
  const gulls = alt ? [[.30, .24], [.40, .18]] : [[.30, .24], [.40, .18], [.66, .72]];
  for (const [gx, gy] of gulls) {
    c.beginPath(); c.arc(X(gx) - 14 * S, Y(gy), 14 * S, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.beginPath(); c.arc(X(gx) + 14 * S, Y(gy), 14 * S, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  // dock and crates; top crate shifts in alt (diff 7)
  c.fillStyle = "#8a5a34"; c.fillRect(X(.70), Y(.86), .30 * pw, .05 * ph);
  for (let i = 0; i < 4; i++) c.fillRect(X(.72 + i * .07), Y(.91), 10 * S, .09 * ph);
  const crates = alt ? [[.80, .78], [.88, .78], [.84, .68]] : [[.80, .78], [.88, .78], [.80, .68]];
  for (const [cx, cy] of crates) {
    c.fillStyle = "#c98d54"; c.fillRect(X(cx), Y(cy), .07 * pw, .08 * ph);
    c.strokeStyle = "#8a5a34"; c.lineWidth = 3; c.strokeRect(X(cx), Y(cy), .07 * pw, .08 * ph);
    c.beginPath();
    c.moveTo(X(cx), Y(cy)); c.lineTo(X(cx + .07), Y(cy + .08));
    c.moveTo(X(cx + .07), Y(cy)); c.lineTo(X(cx), Y(cy + .08)); c.stroke();
  }
  person(c, X(.74), Y(.82), .8 * S, "#e8a13a", "#2e7db8");
}
