// Twin Lanterns — scene artwork.
//
// Three illustrated panels are drawn entirely with Canvas 2D paths.
// drawScene(ctx, level, x, y, w, h, altered, t) paints one panel;
// `altered` flips exactly the seven details listed for that level in
// LEVELS (panel-relative x/y plus a hit radius), so the game logic in
// main.js and the artwork can never disagree about where a difference
// lives. Coordinates are fractions of the panel, which keeps the game
// resolution independent.

export const LEVELS = [
  {
    name: "Lantern Festival",
    sub: "Dusk street fair",
    diffs: [
      { x: .82, y: .16, r: .075, label: "Moon turned teal" },
      { x: .30, y: .30, r: .070, label: "A lantern is missing" },
      { x: .55, y: .52, r: .085, label: "Sign now reads TEA" },
      { x: .16, y: .68, r: .085, label: "Awning stripes changed" },
      { x: .68, y: .78, r: .075, label: "A cat appeared" },
      { x: .44, y: .42, r: .065, label: "Window went dark" },
      { x: .90, y: .62, r: .070, label: "Balloon turned green" },
    ],
  },
  {
    name: "The Corner Bakery",
    sub: "Morning rush",
    diffs: [
      { x: .18, y: .24, r: .075, label: "Clock shows a new time" },
      { x: .48, y: .34, r: .080, label: "Cake lost its cherry" },
      { x: .76, y: .28, r: .075, label: "Menu board rewritten" },
      { x: .30, y: .66, r: .085, label: "Croissants became pretzels" },
      { x: .62, y: .60, r: .070, label: "Plant pot changed colour" },
      { x: .88, y: .54, r: .075, label: "Cat moved to the counter" },
      { x: .12, y: .82, r: .070, label: "Floor tile pattern flipped" },
    ],
  },
  {
    name: "Harbor at Dawn",
    sub: "First boats out",
    diffs: [
      { x: .20, y: .18, r: .075, label: "Sun rose higher" },
      { x: .52, y: .38, r: .080, label: "Sail gained a stripe" },
      { x: .80, y: .30, r: .070, label: "Lighthouse lamp is off" },
      { x: .34, y: .64, r: .080, label: "Buoy turned yellow" },
      { x: .66, y: .72, r: .075, label: "A seagull is missing" },
      { x: .12, y: .52, r: .070, label: "Flag changed colour" },
      { x: .88, y: .80, r: .080, label: "Crates restacked" },
    ],
  },
];

/* ---------- tiny drawing helpers ---------- */

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function label(ctx, text, x, y, size, colour, align = "center", weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/* A paper lantern: halo, ribbed body, caps and a swaying tassel. */
function lantern(ctx, x, y, r, colour, t) {
  glow(ctx, x, y, r * 2.6, colour + "aa");
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, r * .78, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(90,30,10,.55)";
  ctx.lineWidth = 2;
  for (const k of [-.45, 0, .45]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * .78 * k) + 2, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#5a2d12";
  ctx.fillRect(x - r * .35, y - r - 4, r * .7, 6);
  ctx.fillRect(x - r * .35, y + r - 2, r * .7, 6);
  ctx.strokeStyle = "#ffd98a";
  ctx.beginPath();
  ctx.moveTo(x, y + r + 4);
  ctx.lineTo(x + Math.sin(t * 2 + x) * 3, y + r + 16);
  ctx.stroke();
}

function person(ctx, x, y, s, coat, hat) {
  disc(ctx, x, y - 34 * s, 10 * s, "#f2c49b");
  ctx.fillStyle = hat;
  ctx.beginPath();
  ctx.ellipse(x, y - 42 * s, 14 * s, 6 * s, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 16 * s, y - 44 * s, 32 * s, 4 * s);
  ctx.fillStyle = coat;
  rounded(ctx, x - 13 * s, y - 24 * s, 26 * s, 42 * s, 9 * s);
  ctx.fill();
  ctx.fillStyle = "#26304a";
  ctx.fillRect(x - 11 * s, y + 16 * s, 8 * s, 24 * s);
  ctx.fillRect(x + 3 * s, y + 16 * s, 8 * s, 24 * s);
}

function cat(ctx, x, y, s, colour = "#2b2b3a") {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, 20 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x + 17 * s, y - 10 * s, 10 * s, colour);
  ctx.beginPath(); // ears
  ctx.moveTo(x + 10 * s, y - 17 * s); ctx.lineTo(x + 13 * s, y - 27 * s); ctx.lineTo(x + 18 * s, y - 18 * s);
  ctx.moveTo(x + 19 * s, y - 18 * s); ctx.lineTo(x + 24 * s, y - 27 * s); ctx.lineTo(x + 26 * s, y - 16 * s);
  ctx.fill();
  ctx.strokeStyle = colour;
  ctx.lineWidth = 5 * s;
  ctx.beginPath(); // tail
  ctx.moveTo(x - 18 * s, y - 2 * s);
  ctx.quadraticCurveTo(x - 34 * s, y - 16 * s, x - 28 * s, y - 30 * s);
  ctx.stroke();
  disc(ctx, x + 20 * s, y - 11 * s, 1.8 * s, "#ffe27a"); // eye
}

/* ---------- level 1: lantern festival ---------- */

function festival(ctx, P, alt, t) {
  const { X, Y, S, px, py, pw, ph } = P;
  const sky = ctx.createLinearGradient(0, py, 0, py + ph);
  sky.addColorStop(0, "#1d2a5e");
  sky.addColorStop(.55, "#7a3b6e");
  sky.addColorStop(1, "#e2703a");
  ctx.fillStyle = sky;
  ctx.fillRect(px, py, pw, ph);

  for (let i = 0; i < 50; i++) // stars
    disc(ctx, px + ((i * 97) % pw), py + ((i * 57) % (ph * .45)), i % 5 ? 1.4 : 2.4, "rgba(255,255,255,.8)");

  // difference 1 — the moon changes colour
  disc(ctx, X(.82), Y(.16), 34 * S, alt ? "#37c8b4" : "#ffe9b0");
  disc(ctx, X(.82) - 12 * S, Y(.16) - 8 * S, 7 * S, "rgba(0,0,0,.12)");
  disc(ctx, X(.82) + 10 * S, Y(.16) + 12 * S, 5 * S, "rgba(0,0,0,.12)");

  ctx.fillStyle = "#2a2350"; // rooftops
  for (const [w, h, x] of [[.16, .42, 0], [.14, .55, .15], [.18, .38, .72], [.15, .5, .87]])
    ctx.fillRect(X(x), Y(1 - h), w * pw, h * ph);

  for (let i = 0; i < 26; i++) { // lit windows
    ctx.fillStyle = "#ffd98a";
    ctx.fillRect(X(.03 + (i % 9) * .105), Y(.34 + Math.floor(i / 9) * .16), 16 * S, 22 * S);
  }
  // difference 6 — one window goes dark
  ctx.fillStyle = alt ? "#1c1c30" : "#ffe9a8";
  ctx.fillRect(X(.44) - 9 * S, Y(.42) - 12 * S, 18 * S, 24 * S);

  // two sagging strings of lanterns; difference 2 removes one
  const colours = ["#ff5a4e", "#ffb03a", "#ff7ab0", "#ffd23a"];
  for (const row of [0, 1]) {
    ctx.strokeStyle = "rgba(20,16,40,.8)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      ctx.lineTo(X(u), Y(.20 + row * .13) + Math.sin(u * Math.PI) * 26 * S);
    }
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      if (alt && row === 0 && i === 2) continue;
      const u = .07 + i * .145;
      lantern(ctx, X(u), Y(.20 + row * .13) + Math.sin(u * Math.PI) * 26 * S + 20 * S,
        17 * S, colours[(i + row) % 4], t);
    }
  }
  if (!alt) lantern(ctx, X(.30), Y(.30), 19 * S, "#ff7ab0", t);

  ctx.fillStyle = "#3a2b4f"; // street
  ctx.fillRect(px, Y(.78), pw, ph * .22);
  ctx.fillStyle = "rgba(255,190,110,.25)";
  ctx.fillRect(px, Y(.78), pw, 4);
  for (let i = 0; i < 14; i++) // fireflies drifting over the street
    disc(ctx, X(.05 + ((i * 61) % 90) / 100) + Math.sin(t * 1.7 + i * 2) * 6 * S,
      Y(.72 + ((i * 37) % 20) / 100) + Math.cos(t * 2.3 + i) * 4 * S,
      2.2 * S, "rgba(255,226,122,.85)");

  // fruit stall; difference 4 swaps its awning stripes
  ctx.fillStyle = "#6b3a24";
  ctx.fillRect(X(.04), Y(.68), .24 * pw, .24 * ph);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = ((i % 2 === 0) !== alt) ? "#e84a4a" : "#fff3e0";
    const ax = X(.02 + i * .045);
    ctx.beginPath();
    ctx.moveTo(ax, Y(.68));
    ctx.lineTo(ax + .045 * pw, Y(.68));
    ctx.lineTo(ax + .055 * pw, Y(.60));
    ctx.lineTo(ax + .01 * pw, Y(.60));
    ctx.fill();
  }
  for (let i = 0; i < 8; i++)
    disc(ctx, X(.07 + (i % 4) * .055), Y(.76 + Math.floor(i / 4) * .07), 11 * S,
      ["#ffb03a", "#ff5a4e", "#9be15d", "#ff7ab0"][i % 4]);

  // noodle stall; difference 3 rewrites the sign
  ctx.fillStyle = "#fff3e0";
  rounded(ctx, X(.45), Y(.47), .20 * pw, .10 * ph, 8 * S);
  ctx.fill();
  ctx.strokeStyle = "#b8542e";
  ctx.lineWidth = 3;
  ctx.stroke();
  label(ctx, alt ? "TEA" : "RAMEN", X(.55), Y(.52), 27 * S, "#b83a2e");
  ctx.fillStyle = "#6b3a24";
  ctx.fillRect(X(.46), Y(.57), .18 * pw, .35 * ph);
  for (let i = 0; i < 5; i++) { // steaming bowls
    ctx.fillStyle = "#fff";
    rounded(ctx, X(.475 + i * .034), Y(.64), 26 * S, 18 * S, 5 * S);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.beginPath();
    ctx.moveTo(X(.49 + i * .034), Y(.62));
    ctx.quadraticCurveTo(X(.50 + i * .034), Y(.59), X(.49 + i * .034), Y(.565));
    ctx.stroke();
  }

  person(ctx, X(.36), Y(.84), 1.15 * S, "#2e7db8", "#ffd23a");
  person(ctx, X(.72), Y(.86), 1.0 * S, "#c94f7c", "#fff3e0");
  person(ctx, X(.60), Y(.90), .85 * S, "#3fae6a", "#ff5a4e");

  if (alt) cat(ctx, X(.68), Y(.78), 1.1 * S); // difference 5

  // difference 7 — balloon colour
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(X(.90), Y(.70));
  ctx.quadraticCurveTo(X(.88), Y(.66), X(.90), Y(.62));
  ctx.stroke();
  ctx.fillStyle = alt ? "#3fae6a" : "#e84a4a";
  ctx.beginPath();
  ctx.ellipse(X(.90), Y(.58), 24 * S, 30 * S, 0, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, X(.90) - 8 * S, Y(.58) - 10 * S, 6 * S, "rgba(255,255,255,.5)");
}

/* ---------- level 2: corner bakery ---------- */

function bakery(ctx, P, alt) {
  const { X, Y, S, px, py, pw, ph } = P;
  ctx.fillStyle = "#f7e3c3";
  ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = "#e8b07d";
  ctx.fillRect(px, Y(.72), pw, ph * .28);
  // chequered floor; difference 7 flips one patch of tiles
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 3; j++) {
      const flip = alt && i < 3 && j === 2;
      ctx.fillStyle = (((i + j) % 2 === 0) !== flip)
        ? "rgba(160,90,50,.35)" : "rgba(255,255,255,.25)";
      ctx.fillRect(X(i / 10), Y(.72 + j * .093), pw / 10, ph * .093);
    }

  label(ctx, "BAKERY", X(.50), Y(.07), 34 * S, "#a8542e");

  // difference 1 — clock hands move
  disc(ctx, X(.18), Y(.24), 38 * S, "#fffaf0");
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 6 * S;
  ctx.beginPath();
  ctx.arc(X(.18), Y(.24), 38 * S, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) { // hour ticks
    const a = i * Math.PI / 6;
    disc(ctx, X(.18) + Math.cos(a) * 31 * S, Y(.24) + Math.sin(a) * 31 * S, 2 * S, "#b08a5a");
  }
  const hourAngle = alt ? 2.6 : -1.2, minuteAngle = alt ? .4 : 1.9;
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 5 * S;
  ctx.beginPath();
  ctx.moveTo(X(.18), Y(.24));
  ctx.lineTo(X(.18) + Math.cos(hourAngle) * 20 * S, Y(.24) + Math.sin(hourAngle) * 20 * S);
  ctx.moveTo(X(.18), Y(.24));
  ctx.lineTo(X(.18) + Math.cos(minuteAngle) * 30 * S, Y(.24) + Math.sin(minuteAngle) * 30 * S);
  ctx.stroke();
  disc(ctx, X(.18), Y(.24), 4 * S, "#c94f4f");

  // shelves of preserve jars
  ctx.fillStyle = "#a06a3c";
  ctx.fillRect(X(.34), Y(.20), .30 * pw, 10 * S);
  ctx.fillRect(X(.34), Y(.44), .30 * pw, 10 * S);
  const jarColours = ["#e8a13a", "#c94f7c", "#7db85e", "#e84a4a", "#f2d06b"];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = jarColours[i];
    rounded(ctx, X(.355 + i * .058), Y(.125), 34 * S, 58 * S, 8 * S);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.75)"; // paper label
    ctx.fillRect(X(.355 + i * .058) + 6 * S, Y(.155), 22 * S, 18 * S);
    ctx.fillStyle = "#8a5a34"; // lid
    ctx.fillRect(X(.355 + i * .058), Y(.115), 34 * S, 10 * S);
  }

  // celebration cake; difference 2 takes the cherry
  ctx.fillStyle = "#fff";
  rounded(ctx, X(.40), Y(.40), .16 * pw, 14 * S, 6 * S);
  ctx.fill();
  ctx.fillStyle = "#f7b8c8";
  rounded(ctx, X(.415), Y(.335), .13 * pw, .065 * ph, 8 * S);
  ctx.fill();
  ctx.fillStyle = "#fff3f6";
  rounded(ctx, X(.415), Y(.335), .13 * pw, .022 * ph, 8 * S);
  ctx.fill();
  for (let i = 0; i < 5; i++)
    disc(ctx, X(.435 + i * .025), Y(.345), 7 * S, "#ff8fab");
  if (!alt) {
    disc(ctx, X(.48), Y(.315), 11 * S, "#d81f3e");
    ctx.strokeStyle = "#3f7a34";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(X(.48), Y(.305));
    ctx.quadraticCurveTo(X(.495), Y(.285), X(.51), Y(.29));
    ctx.stroke();
  }

  // difference 3 — menu board rewritten
  ctx.fillStyle = "#2f3a3a";
  rounded(ctx, X(.68), Y(.14), .17 * pw, .28 * ph, 8 * S);
  ctx.fill();
  ctx.strokeStyle = "#a06a3c";
  ctx.lineWidth = 5 * S;
  ctx.stroke();
  label(ctx, alt ? "SOUP" : "MENU", X(.765), Y(.20), 26 * S, "#ffe9b0");
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.fillRect(X(.705), Y(.255 + i * .045), (alt ? .07 : .11) * pw, 5 * S);
    label(ctx, alt ? "$9" : "$4", X(.825), Y(.26 + i * .045), 17 * S, "#ffd98a");
  }

  // counter with a glass display of pastries
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(X(.06), Y(.58), .88 * pw, .20 * ph);
  ctx.fillStyle = "#c98d54";
  ctx.fillRect(X(.06), Y(.58), .88 * pw, 16 * S);
  const pastryColours = ["#e8a13a", "#f7b8c8", "#c94f4f", "#f2d06b", "#9be15d", "#ff8fab"];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = pastryColours[i];
    ctx.beginPath();
    ctx.ellipse(X(.15 + i * .065), Y(.525), 20 * S, 13 * S, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(190,230,240,.35)";
  rounded(ctx, X(.10), Y(.47), .42 * pw, .11 * ph, 10 * S);
  ctx.fill();
  ctx.strokeStyle = "rgba(120,160,170,.8)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // difference 4 — croissants become pretzels
  for (let i = 0; i < 4; i++) {
    const cx = X(.16 + i * .10), cy = Y(.66);
    if (alt) {
      ctx.strokeStyle = "#a86a34";
      ctx.lineWidth = 9 * S;
      ctx.beginPath();
      ctx.arc(cx, cy, 17 * S, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 14 * S, cy + 12 * S); ctx.lineTo(cx + 14 * S, cy - 12 * S);
      ctx.moveTo(cx + 14 * S, cy + 12 * S); ctx.lineTo(cx - 14 * S, cy - 12 * S);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#e09a44";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 26 * S, 15 * S, -.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#b8742e";
      ctx.lineWidth = 3;
      for (const k of [-14, 0, 14]) {
        ctx.beginPath();
        ctx.moveTo(cx + k * S, cy - 12 * S);
        ctx.lineTo(cx + k * S, cy + 12 * S);
        ctx.stroke();
      }
    }
  }

  // difference 5 — plant pot colour
  ctx.fillStyle = alt ? "#2e7db8" : "#c94f4f";
  ctx.beginPath();
  ctx.moveTo(X(.585), Y(.63));
  ctx.lineTo(X(.655), Y(.63));
  ctx.lineTo(X(.64), Y(.71));
  ctx.lineTo(X(.60), Y(.71));
  ctx.fill();
  ctx.strokeStyle = "#3f7a34";
  ctx.lineWidth = 5 * S;
  for (const a of [-.8, -.3, .2, .7]) {
    ctx.beginPath();
    ctx.moveTo(X(.62), Y(.63));
    ctx.quadraticCurveTo(X(.62) + Math.sin(a) * 30 * S, Y(.55),
      X(.62) + Math.sin(a) * 44 * S, Y(.50) - Math.abs(a) * 10 * S);
    ctx.stroke();
    disc(ctx, X(.62) + Math.sin(a) * 44 * S, Y(.50) - Math.abs(a) * 10 * S, 9 * S, "#57a84e");
  }

  person(ctx, X(.78), Y(.52), .95 * S, "#fff3e0", "#c94f4f");
  // difference 6 — the cat hops onto the counter
  if (alt) cat(ctx, X(.88), Y(.54), 1.0 * S, "#8a6a4a");
  else cat(ctx, X(.88), Y(.90), 1.0 * S, "#8a6a4a");
}

/* ---------- level 3: harbor at dawn ---------- */

function harbor(ctx, P, alt, t) {
  const { X, Y, S, px, py, pw, ph } = P;
  const sky = ctx.createLinearGradient(0, py, 0, py + ph);
  sky.addColorStop(0, "#8ec9e8");
  sky.addColorStop(.5, "#f7c98b");
  sky.addColorStop(.62, "#f2a56b");
  ctx.fillStyle = sky;
  ctx.fillRect(px, py, pw, ph * .62);

  // difference 1 — the sun sits higher in the altered panel
  const sunY = alt ? .12 : .20;
  glow(ctx, X(.20), Y(sunY), 110 * S, "rgba(255,220,140,.55)");
  disc(ctx, X(.20), Y(sunY), 36 * S, "#ffdf8a");

  for (const [cx, cy] of [[.45, .14], [.68, .10], [.88, .20]])
    for (const [o, r] of [[-30, 20], [0, 27], [32, 19]])
      disc(ctx, X(cx) + o * S, Y(cy), r * S, "rgba(255,255,255,.9)");

  // lighthouse; difference 3 switches its lamp off
  ctx.fillStyle = "#5a6a7a";
  ctx.beginPath();
  ctx.moveTo(X(.74), Y(.62));
  ctx.lineTo(X(.86), Y(.62));
  ctx.lineTo(X(.83), Y(.48));
  ctx.lineTo(X(.77), Y(.48));
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? "#e84a4a" : "#fff";
    ctx.fillRect(X(.775 + i * .001), Y(.30 + i * .045), .045 * pw, .045 * ph);
  }
  ctx.fillStyle = "#333";
  ctx.fillRect(X(.77), Y(.26), .055 * pw, .04 * ph);
  if (!alt) {
    glow(ctx, X(.80), Y(.28), 80 * S, "rgba(255,226,122,.8)");
    disc(ctx, X(.80), Y(.28), 13 * S, "#ffe27a");
  }

  // sea with a glitter path under the sun
  const sea = ctx.createLinearGradient(0, Y(.62), 0, py + ph);
  sea.addColorStop(0, "#2e8fb8");
  sea.addColorStop(1, "#17607f");
  ctx.fillStyle = sea;
  ctx.fillRect(px, Y(.62), pw, ph * .38);
  ctx.strokeStyle = "rgba(255,226,150,.75)";
  ctx.lineWidth = 3.5;
  for (let i = 0; i < 7; i++) {
    const wy = Y(.65 + i * .045), half = (16 + i * 7) * S;
    ctx.beginPath();
    ctx.moveTo(X(.20) - half + Math.sin(t * 2 + i * 1.7) * 5 * S, wy);
    ctx.lineTo(X(.20) + half + Math.cos(t * 1.8 + i) * 5 * S, wy);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const wy = Y(.66 + (i % 5) * .065), wx = X(((i * 37) % 90) / 100);
    ctx.beginPath();
    ctx.moveTo(wx + Math.sin(t * 2 + i) * 6 * S, wy);
    ctx.quadraticCurveTo(wx + 22 * S, wy - 7 * S, wx + 44 * S, wy);
    ctx.stroke();
  }

  // sailboat; difference 2 adds a red stripe to the mainsail
  ctx.strokeStyle = "#6b3a24";
  ctx.lineWidth = 5 * S;
  ctx.beginPath();
  ctx.moveTo(X(.52), Y(.60));
  ctx.lineTo(X(.52), Y(.30));
  ctx.stroke();
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.moveTo(X(.525), Y(.31));
  ctx.lineTo(X(.525), Y(.58));
  ctx.lineTo(X(.63), Y(.58));
  ctx.fill();
  if (alt) {
    ctx.fillStyle = "#e84a4a";
    ctx.beginPath();
    ctx.moveTo(X(.525), Y(.42));
    ctx.lineTo(X(.525), Y(.50));
    ctx.lineTo(X(.585), Y(.50));
    ctx.lineTo(X(.56), Y(.42));
    ctx.fill();
  }
  ctx.fillStyle = "#f2d06b"; // jib
  ctx.beginPath();
  ctx.moveTo(X(.515), Y(.34));
  ctx.lineTo(X(.515), Y(.58));
  ctx.lineTo(X(.44), Y(.58));
  ctx.fill();
  ctx.fillStyle = "#b8542e"; // hull
  ctx.beginPath();
  ctx.moveTo(X(.40), Y(.60));
  ctx.lineTo(X(.66), Y(.60));
  ctx.lineTo(X(.61), Y(.68));
  ctx.lineTo(X(.45), Y(.68));
  ctx.fill();

  // fishing boat; difference 6 changes its flag
  ctx.fillStyle = "#2e7db8";
  ctx.beginPath();
  ctx.moveTo(X(.04), Y(.58));
  ctx.lineTo(X(.20), Y(.58));
  ctx.lineTo(X(.17), Y(.65));
  ctx.lineTo(X(.07), Y(.65));
  ctx.fill();
  ctx.strokeStyle = "#6b3a24";
  ctx.lineWidth = 4 * S;
  ctx.beginPath();
  ctx.moveTo(X(.12), Y(.58));
  ctx.lineTo(X(.12), Y(.46));
  ctx.stroke();
  ctx.fillStyle = alt ? "#3fae6a" : "#e84a4a";
  ctx.beginPath();
  ctx.moveTo(X(.12), Y(.46));
  ctx.lineTo(X(.175), Y(.485));
  ctx.lineTo(X(.12), Y(.51));
  ctx.fill();

  // difference 4 — buoy colour
  ctx.fillStyle = alt ? "#ffd23a" : "#e84a4a";
  ctx.beginPath();
  ctx.moveTo(X(.34), Y(.58));
  ctx.lineTo(X(.375), Y(.68));
  ctx.lineTo(X(.305), Y(.68));
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillRect(X(.322), Y(.625), .036 * pw, 10 * S);

  // difference 5 — a low gull over the water is missing when altered
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 4 * S;
  const gulls = alt ? [[.30, .24], [.40, .18]] : [[.30, .24], [.40, .18], [.66, .72]];
  for (const [gx, gy] of gulls) {
    ctx.beginPath();
    ctx.arc(X(gx) - 14 * S, Y(gy), 14 * S, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(X(gx) + 14 * S, Y(gy), 14 * S, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  // dock and crates; difference 7 restacks the top crate
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(X(.70), Y(.86), .30 * pw, .05 * ph);
  for (let i = 0; i < 4; i++)
    ctx.fillRect(X(.72 + i * .07), Y(.91), 10 * S, .09 * ph);
  const crates = alt ? [[.80, .78], [.88, .78], [.84, .68]] : [[.80, .78], [.88, .78], [.80, .68]];
  for (const [cx, cy] of crates) {
    ctx.fillStyle = "#c98d54";
    ctx.fillRect(X(cx), Y(cy), .07 * pw, .08 * ph);
    ctx.strokeStyle = "#8a5a34";
    ctx.lineWidth = 3;
    ctx.strokeRect(X(cx), Y(cy), .07 * pw, .08 * ph);
    ctx.beginPath();
    ctx.moveTo(X(cx), Y(cy));
    ctx.lineTo(X(cx + .07), Y(cy + .08));
    ctx.moveTo(X(cx + .07), Y(cy));
    ctx.lineTo(X(cx), Y(cy + .08));
    ctx.stroke();
  }
  person(ctx, X(.74), Y(.82), .8 * S, "#e8a13a", "#2e7db8");
}

/* ---------- panel entry point ---------- */

export function drawScene(ctx, level, px, py, pw, ph, alt, t) {
  const P = {
    px, py, pw, ph,
    X: u => px + u * pw,
    Y: v => py + v * ph,
    S: pw / 580, // artwork was composed on a 580px-wide panel
  };
  ctx.save();
  rounded(ctx, px, py, pw, ph, 18);
  ctx.clip();
  if (level === 0) festival(ctx, P, alt, t);
  else if (level === 1) bakery(ctx, P, alt);
  else harbor(ctx, P, alt, t);
  ctx.restore();

  // frame and ORIGINAL / ALTERED tag
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 4;
  rounded(ctx, px, py, pw, ph, 18);
  ctx.stroke();
  ctx.fillStyle = alt ? "#c94f7c" : "#2e7db8";
  rounded(ctx, px + 14, py + 12, alt ? 96 : 104, 30, 15);
  ctx.fill();
  label(ctx, alt ? "ALTERED" : "ORIGINAL", px + 14 + (alt ? 48 : 52), py + 28, 16, "#fff");
}
