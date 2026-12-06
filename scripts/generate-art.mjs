// Generates original, lightweight SVG landscape illustrations for every destination.
// Output: public/images/destinations/<slug>/{hero,g1,g2,g3}.svg
// These are stand-ins that ship with the repo so the site works offline and has no
// third-party image dependencies. Replace any file with a real photograph (same name,
// .jpg/.webp) and update the extension in src/data/destinations.js to use photography.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = 1600;
const H = 1000;
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'destinations');

function hash(s) {
  let h = 2166136261;
  for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;

const PAL = {
  dawn: { top: '#2b2d5b', bottom: '#f4a87c', sun: '#ffe2b8', far: '#7a6aa8', mid: '#5a4d86', near: '#2d2750', water: '#8a78b8', accent: '#ffd9a0', wall: '#e9c3a6', dark: '#1b1733' },
  day: { top: '#2f80c9', bottom: '#cdeaf7', sun: '#fff7d6', far: '#a9c0d8', mid: '#5f8f8b', near: '#2f5d50', water: '#3d8fb5', accent: '#f5d76e', wall: '#f1e6d2', dark: '#1d3a34' },
  sunset: { top: '#3b1f5e', bottom: '#ff8a4c', sun: '#ffd27a', far: '#9a5382', mid: '#6a3668', near: '#2a1740', water: '#b4547a', accent: '#ffb36b', wall: '#f3b98f', dark: '#1d0f30' },
  golden: { top: '#e59a4a', bottom: '#fbe2a8', sun: '#fff3c9', far: '#d39a62', mid: '#b2713f', near: '#6d3f25', water: '#d9b073', accent: '#fff0b8', wall: '#f6d7a8', dark: '#3c2314' },
  dusk: { top: '#141b3d', bottom: '#5a5aa6', sun: '#e9e4ff', far: '#46568f', mid: '#2d3a6a', near: '#121a38', water: '#3b4b86', accent: '#ffcf7a', wall: '#8f93c9', dark: '#0a0f26' },
  mist: { top: '#8fb0a8', bottom: '#e9f1ec', sun: '#fffbe8', far: '#9bbbad', mid: '#5d8c78', near: '#2f5d4a', water: '#86ada0', accent: '#f2ffe9', wall: '#eef3ea', dark: '#183a2e' },
  lagoon: { top: '#1a8fc4', bottom: '#d3f4f0', sun: '#fffbe0', far: '#86cfc9', mid: '#2fa39a', near: '#14695f', water: '#25b5c4', accent: '#fff2b0', wall: '#fff6e0', dark: '#0d4a44' },
};

// ---------- primitives ----------
const sky = (p, id) => `<linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.top}"/><stop offset="1" stop-color="${p.bottom}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#sky${id})"/>`;
const sun = (x, y, r, p, id) => `<radialGradient id="glow${id}"><stop offset="0" stop-color="${p.sun}" stop-opacity=".95"/><stop offset=".35" stop-color="${p.sun}" stop-opacity=".35"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r * 4}" fill="url(#glow${id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="${p.sun}"/>`;
function stars(r, n) { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f(r() * W)}" cy="${f(r() * H * 0.45)}" r="${f(0.8 + r() * 1.6)}" fill="#fff" opacity="${f(0.3 + r() * 0.6)}"/>`; return `<g>${s}</g>`; }
function clouds(r, n, opacity = 0.35) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = 60 + r() * 260, w = 120 + r() * 220;
    s += `<g opacity="${opacity}" fill="#fff"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w * 0.12)}"/><ellipse cx="${f(x + w * 0.3)}" cy="${f(y - w * 0.08)}" rx="${f(w * 0.5)}" ry="${f(w * 0.12)}"/></g>`;
  }
  return s;
}
function ridge(r, baseY, amp, color, n, snow = false) {
  const step = W / n;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const peak = i % 2 === 1;
    const x = i * step + (r() - 0.5) * step * 0.3;
    const y = peak ? baseY - amp * (0.45 + 0.55 * r()) : baseY - amp * 0.12 * r();
    pts.push([x, y]);
  }
  let d = `M0,${H} L${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' L')} L${W},${H} Z`;
  let out = `<path d="${d}" fill="${color}"/>`;
  if (snow) {
    for (let i = 1; i < pts.length - 1; i += 2) {
      const [px, py] = pts[i], [lx, ly] = pts[i - 1], [rx, ry] = pts[i + 1];
      if (baseY - py < amp * 0.55) continue;
      const a = [px + (lx - px) * 0.38, py + (ly - py) * 0.38];
      const b = [px + (rx - px) * 0.38, py + (ry - py) * 0.38];
      const m = [px + (rx - px) * 0.1, py + (b[1] - py) * 0.85];
      const m2 = [px + (lx - px) * 0.12, py + (a[1] - py) * 0.7];
      out += `<path d="M${f(px)},${f(py)} L${f(a[0])},${f(a[1])} L${f(m2[0])},${f(m2[1])} L${f(px)},${f(py + (a[1] - py) * 0.9)} L${f(m[0])},${f(m[1])} L${f(b[0])},${f(b[1])} Z" fill="#fff" opacity=".88"/>`;
    }
  }
  return out;
}
function hills(r, baseY, amp, color, steps = 48) {
  const ph = r() * 6, ph2 = r() * 6, fr = 0.004 + r() * 0.004;
  let pts = '';
  for (let i = 0; i <= steps; i++) {
    const x = (W / steps) * i;
    const y = baseY - amp * (0.5 + 0.35 * Math.sin(x * fr + ph) + 0.15 * Math.sin(x * fr * 2.7 + ph2));
    pts += ` L${f(x)},${f(y)}`;
  }
  return `<path d="M0,${H}${pts} L${W},${H} Z" fill="${color}"/>`;
}
function water(y, p, id) {
  return `<linearGradient id="wat${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.water}"/><stop offset="1" stop-color="${p.near}" stop-opacity=".85"/></linearGradient><rect x="0" y="${y}" width="${W}" height="${H - y}" fill="url(#wat${id})"/>`;
}
function shimmer(r, y0, p, n = 26) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = y0 + 12 + r() * (H - y0 - 20), x = r() * W, w = 30 + r() * 120;
    s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="2.5" rx="1.2" fill="${p.accent}" opacity="${f(0.1 + r() * 0.3)}"/>`;
  }
  return s;
}
function sunPath(x, y0, p) {
  let s = '';
  for (let i = 0; i < 9; i++) s += `<rect x="${f(x - 80 + i * 6 - i * i * 1.2)}" y="${y0 + 10 + i * 24}" width="${f(160 - i * 12)}" height="4" rx="2" fill="${p.sun}" opacity="${f(0.55 - i * 0.05)}"/>`;
  return s;
}
function palm(x, y, h, lean, c) {
  const tx = x + lean, ty = y - h;
  let s = `<path d="M${f(x)},${f(y)} Q${f(x + lean * 0.15)},${f(y - h * 0.6)} ${f(tx)},${f(ty)}" stroke="${c}" stroke-width="${f(h * 0.04)}" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 8; i++) {
    const a = ((-165 + i * 40) * Math.PI) / 180, L = h * 0.5;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.38;
    const cx = tx + Math.cos(a) * L * 0.55, cy = ty + Math.sin(a) * L * 0.85 - L * 0.1;
    s += `<path d="M${f(tx)},${f(ty)} Q${f(cx)},${f(cy)} ${f(ex)},${f(ey)}" stroke="${c}" stroke-width="${f(h * 0.028)}" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
function pine(x, y, h, c) {
  const w = h * 0.38;
  return `<path d="M${f(x)},${f(y - h)} L${f(x + w * 0.5)},${f(y - h * 0.55)} L${f(x + w * 0.25)},${f(y - h * 0.55)} L${f(x + w * 0.7)},${f(y - h * 0.2)} L${f(x + w * 0.1)},${f(y - h * 0.2)} L${f(x + w * 0.1)},${f(y)} L${f(x - w * 0.1)},${f(y)} L${f(x - w * 0.1)},${f(y - h * 0.2)} L${f(x - w * 0.7)},${f(y - h * 0.2)} L${f(x - w * 0.25)},${f(y - h * 0.55)} L${f(x - w * 0.5)},${f(y - h * 0.55)} Z" fill="${c}"/>`;
}
function dome(x, y, w, h, c) {
  return `<path d="M${f(x - w / 2)},${f(y)} C${f(x - w / 2)},${f(y - h * 1.25)} ${f(x + w / 2)},${f(y - h * 1.25)} ${f(x + w / 2)},${f(y)} Z" fill="${c}"/><rect x="${f(x - 1.5)}" y="${f(y - h * 1.15 - 16)}" width="3" height="16" fill="${c}"/>`;
}
function windows(x, y, w, h, cols, rows, color) {
  let s = '';
  const cw = w / cols, rh = h / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const ww = cw * 0.45, wh = rh * 0.55;
    s += `<path d="M${f(x + i * cw + (cw - ww) / 2)},${f(y + j * rh + (rh - wh) / 2 + wh)} v${f(-wh * 0.7)} a${f(ww / 2)},${f(ww / 2)} 0 0 1 ${f(ww)},0 v${f(wh * 0.7)} z" fill="${color}"/>`;
  }
  return s;
}
function palace(x, base, w, h, p, glow = false) {
  let s = `<rect x="${f(x)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="${p.wall}"/>`;
  s += windows(x + 10, base - h + 18, w - 20, h - 30, Math.max(4, Math.round(w / 38)), Math.max(2, Math.round(h / 55)), glow ? p.accent : p.dark);
  const tw = w / 8;
  for (const tx of [x, x + w - tw]) {
    s += `<rect x="${f(tx)}" y="${f(base - h * 1.35)}" width="${f(tw)}" height="${f(h * 1.35)}" fill="${p.wall}"/>${dome(tx + tw / 2, base - h * 1.35, tw * 1.25, tw * 0.9, p.wall)}`;
  }
  for (let i = 1; i < 4; i++) s += dome(x + (w * i) / 4, base - h, w / 9, w / 14, p.wall);
  return s;
}
function fortWall(r, x0, x1, y, p) {
  let s = `<path d="M${x0},${y} L${x1},${y - 40} L${x1},${y + 18} L${x0},${y + 58} Z" fill="${p.wall}" opacity=".95"/>`;
  const n = 22;
  for (let i = 0; i < n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, yy = y - 40 * t;
    s += `<rect x="${f(x)}" y="${f(yy - 10)}" width="${f((x1 - x0) / n * 0.55)}" height="10" fill="${p.wall}"/>`;
  }
  return s;
}
function spire(x, base, w, h, c) {
  return `<path d="M${f(x - w / 2)},${f(base)} Q${f(x - w * 0.42)},${f(base - h * 0.6)} ${f(x)},${f(base - h)} Q${f(x + w * 0.42)},${f(base - h * 0.6)} ${f(x + w / 2)},${f(base)} Z" fill="${c}"/><rect x="${f(x - 1.5)}" y="${f(base - h - 22)}" width="3" height="22" fill="${c}"/>`;
}
function boat(x, y, w, p, canopy = true) {
  let s = `<path d="M${f(x - w / 2)},${f(y)} Q${f(x)},${f(y + w * 0.14)} ${f(x + w / 2)},${f(y)} L${f(x + w / 2 + 14)},${f(y - 14)} L${f(x - w / 2 - 14)},${f(y - 14)} Z" fill="${p.dark}"/>`;
  if (canopy) s += `<path d="M${f(x - w * 0.3)},${f(y - 14)} Q${f(x)},${f(y - w * 0.28)} ${f(x + w * 0.3)},${f(y - 14)} Z" fill="${p.accent}" opacity=".9"/>`;
  return s;
}
function boulders(r, baseY, color, n, size = 90) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = r() * W, w = size * (0.6 + r()), h = w * (0.55 + r() * 0.4), y = baseY + r() * 60;
    s += `<path d="M${f(x - w / 2)},${f(y)} Q${f(x - w * 0.55)},${f(y - h * 0.7)} ${f(x - w * 0.15)},${f(y - h)} Q${f(x + w * 0.35)},${f(y - h * 1.05)} ${f(x + w / 2)},${f(y)} Z" fill="${color}"/>`;
  }
  return s;
}
function pillars(x, base, n, gap, h, color) {
  let s = `<rect x="${f(x - 20)}" y="${f(base - h - 26)}" width="${f(n * gap + 20)}" height="26" fill="${color}"/><rect x="${f(x - 30)}" y="${f(base - 10)}" width="${f(n * gap + 40)}" height="10" fill="${color}"/>`;
  for (let i = 0; i <= n; i++) s += `<rect x="${f(x + i * gap - 9)}" y="${f(base - h)}" width="18" height="${f(h)}" fill="${color}"/><rect x="${f(x + i * gap - 14)}" y="${f(base - h - 6)}" width="28" height="8" fill="${color}"/>`;
  return s;
}
function gopuram(x, base, w, h, c) {
  let s = '';
  const tiers = 6;
  for (let i = 0; i < tiers; i++) {
    const tw = w * (1 - i * 0.13), th = h / tiers;
    s += `<rect x="${f(x - tw / 2)}" y="${f(base - th * (i + 1))}" width="${f(tw)}" height="${f(th - 3)}" fill="${c}"/>`;
  }
  s += `<path d="M${f(x - w * 0.22)},${f(base - h)} Q${f(x)},${f(base - h - w * 0.3)} ${f(x + w * 0.22)},${f(base - h)} Z" fill="${c}"/>`;
  return s;
}
function bridge(x0, x1, y, color) {
  const mid = (x0 + x1) / 2, towerH = 190;
  let s = `<rect x="${x0 - 8}" y="${y - towerH}" width="16" height="${towerH + 120}" fill="${color}"/><rect x="${x1 - 8}" y="${y - towerH}" width="16" height="${towerH + 120}" fill="${color}"/>`;
  s += `<path d="M${x0},${y - towerH + 10} Q${mid},${y + 10} ${x1},${y - towerH + 10}" stroke="${color}" stroke-width="5" fill="none"/>`;
  s += `<rect x="${x0 - 60}" y="${y}" width="${x1 - x0 + 120}" height="9" fill="${color}"/>`;
  for (let i = 1; i < 26; i++) {
    const t = i / 26, cx = x0 + (x1 - x0) * t, cy = (1 - t) * (1 - t) * (y - towerH + 10) + 2 * (1 - t) * t * (y + 10) + t * t * (y - towerH + 10);
    s += `<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(cx)}" y2="${y}" stroke="${color}" stroke-width="1.6"/>`;
  }
  return s;
}
function flags(x0, y0, x1, y1, n = 14) {
  const cols = ['#2d6fd0', '#ffffff', '#d63b3b', '#3fae5f', '#f2c230'];
  let s = `<path d="M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + 40} ${x1},${y1}" stroke="#2a2a2a" stroke-width="2" fill="none"/>`;
  for (let i = 1; i < n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * ((y0 + y1) / 2 + 40) + t * t * y1;
    s += `<rect x="${f(x - 7)}" y="${f(y)}" width="14" height="18" fill="${cols[i % 5]}" opacity=".95"/>`;
  }
  return s;
}
function monastery(x, base, w, p) {
  let s = '';
  const tiers = [[w, 70], [w * 0.78, 64], [w * 0.55, 58]];
  let y = base;
  tiers.forEach(([tw, th], i) => {
    s += `<rect x="${f(x - tw / 2)}" y="${f(y - th)}" width="${f(tw)}" height="${f(th)}" fill="#f6efe3"/><rect x="${f(x - tw / 2)}" y="${f(y - th)}" width="${f(tw)}" height="12" fill="#a8362f"/>`;
    for (let k = 0; k < Math.round(tw / 44); k++) s += `<rect x="${f(x - tw / 2 + 18 + k * 44)}" y="${f(y - th + 26)}" width="14" height="22" fill="${p.dark}" opacity=".75"/>`;
    y -= th;
  });
  s += `<rect x="${f(x - w * 0.12)}" y="${f(y - 34)}" width="${f(w * 0.24)}" height="34" fill="#e0b13c"/><path d="M${f(x - w * 0.16)},${f(y - 34)} L${f(x)},${f(y - 58)} L${f(x + w * 0.16)},${f(y - 34)} Z" fill="#e0b13c"/>`;
  return s;
}
function church(x, base, w, h, p) {
  let s = `<rect x="${f(x - w / 2)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="#fbf6ec"/>`;
  s += `<rect x="${f(x - w / 2)}" y="${f(base - h * 1.35)}" width="${f(w * 0.22)}" height="${f(h * 0.35)}" fill="#fbf6ec"/><rect x="${f(x + w / 2 - w * 0.22)}" y="${f(base - h * 1.35)}" width="${f(w * 0.22)}" height="${f(h * 0.35)}" fill="#fbf6ec"/>`;
  s += `<path d="M${f(x - w * 0.5)},${f(base - h)} L${f(x)},${f(base - h * 1.25)} L${f(x + w * 0.5)},${f(base - h)} Z" fill="#fbf6ec"/>`;
  s += `<path d="M${f(x - w * 0.09)},${f(base)} v${f(-h * 0.4)} a${f(w * 0.09)},${f(w * 0.09)} 0 0 1 ${f(w * 0.18)},0 v${f(h * 0.4)} z" fill="${p.dark}" opacity=".8"/>`;
  s += `<path d="M${f(x - w * 0.36)},${f(base - h * 0.55)} h${f(w * 0.1)} v${f(h * 0.25)} h${f(-w * 0.1)} z M${f(x + w * 0.26)},${f(base - h * 0.55)} h${f(w * 0.1)} v${f(h * 0.25)} h${f(-w * 0.1)} z" fill="${p.dark}" opacity=".6"/>`;
  s += `<rect x="${f(x - 1.5)}" y="${f(base - h * 1.25 - 26)}" width="3" height="26" fill="#fbf6ec"/><rect x="${f(x - 9)}" y="${f(base - h * 1.25 - 18)}" width="18" height="3" fill="#fbf6ec"/>`;
  return s;
}
function reflect(inner, y) {
  return `<g opacity=".32" transform="translate(0 ${y * 2}) scale(1 -1)" style="filter:blur(2px)">${inner}</g>`;
}

// ---------- scenes ----------
const scenes = {
  peaks(r, p, id) {
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 90 : 0) + sun(300 + r() * 1000, 330, 46, p, id) + clouds(r, 3);
    s += ridge(r, 640, 380, p.far, 12, true) + ridge(r, 760, 300, p.mid, 14, true) + hills(r, 900, 200, p.near);
    for (let i = 0; i < 26; i++) s += pine(r() * W, 960 + r() * 30, 90 + r() * 110, p.dark);
    return s;
  },
  'lake-peaks'(r, p, id) {
    const wy = 640;
    const far = ridge(r, wy, 380, p.far, 12, true), mid = ridge(r, wy + 30, 250, p.mid, 14, false);
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 80 : 0) + sun(400 + r() * 800, 300, 44, p, id) + clouds(r, 3) + far + mid;
    s += water(wy, p, id) + reflect(far + mid, wy).replace(/<g /, `<g clip-path="url(#cw${id})" `);
    s = s.replace('<g opacity=".32"', `<clipPath id="cw${id}"><rect x="0" y="${wy}" width="${W}" height="${H - wy}"/></clipPath><g opacity=".32"`);
    s += shimmer(r, wy, p, 30) + boat(300 + r() * 900, 800 + r() * 80, 170, p) + hills(r, 1010, 90, p.near);
    for (let i = 0; i < 12; i++) s += pine(r() * W, 1000, 100 + r() * 80, p.dark);
    return s;
  },
  'desert-monastery'(r, p, id) {
    let s = sky(p, id) + sun(1250, 260, 42, p, id) + clouds(r, 2, 0.2);
    s += ridge(r, 600, 360, p.far, 11, true) + ridge(r, 740, 300, p.mid, 12, false);
    s += `<path d="M0,${H} L0,760 Q300,640 520,700 L820,${H} Z" fill="${p.mid}"/>`;
    s += monastery(560, 720, 300, p) + flags(420, 520, 740, 600, 12);
    s += hills(r, 960, 190, p.near) + boulders(r, 930, p.dark, 8, 70);
    return s;
  },
  facade(r, p, id) {
    let s = sky(p, id) + sun(1250, 300, 48, p, id) + clouds(r, 2, 0.25) + ridge(r, 650, 200, p.far, 10);
    s += `<rect x="440" y="260" width="520" height="560" fill="#e9a58c"/>`;
    for (let row = 0; row < 7; row++) for (let c = 0; c < 9; c++) {
      s += `<path d="M${470 + c * 56},${330 + row * 66} v-22 a18,18 0 0 1 36,0 v22 z" fill="#8a3b32"/>`;
    }
    s += `<path d="M440,260 Q700,120 960,260 Z" fill="#e9a58c"/><rect x="450" y="250" width="500" height="14" fill="#f5cbb7"/>`;
    s += `<rect x="330" y="560" width="250" height="260" fill="#f1b9a0"/><rect x="820" y="520" width="280" height="300" fill="#f1b9a0"/>`;
    s += windows(340, 580, 230, 220, 5, 3, p.dark) + windows(830, 540, 260, 260, 6, 4, p.dark);
    s += `<rect x="0" y="820" width="${W}" height="180" fill="${p.near}"/>`;
    for (let i = 0; i < 12; i++) s += `<path d="M${i * 140},1000 v-110 a40,40 0 0 1 80,0 v110 z" fill="${p.dark}" opacity=".7"/>`;
    return s;
  },
  fort(r, p, id) {
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 70 : 0) + sun(260 + r() * 400, 280, 44, p, id) + clouds(r, 2, 0.22);
    s += ridge(r, 560, 190, p.far, 9) + `<path d="M0,${H} L0,700 Q500,380 900,420 Q1250,450 ${W},620 L${W},${H} Z" fill="${p.mid}"/>`;
    s += fortWall(r, 420, 1150, 560, p);
    s += `<rect x="600" y="400" width="360" height="190" fill="${p.wall}"/>` + windows(610, 420, 340, 150, 8, 3, p.dark);
    s += dome(650, 400, 70, 46, p.wall) + dome(780, 400, 90, 56, p.wall) + dome(910, 400, 70, 46, p.wall);
    s += `<path d="M0,${H} L0,860 Q400,780 800,830 T${W},800 L${W},${H} Z" fill="${p.near}"/>`;
    for (let i = 0; i < 14; i++) s += `<rect x="${f(r() * W)}" y="${f(900 + r() * 60)}" width="${f(40 + r() * 70)}" height="${f(40 + r() * 70)}" fill="${p.dark}" opacity=".55"/>`;
    return s;
  },
  'lake-palace'(r, p, id) {
    const wy = 640;
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 90 : 0) + sun(1150, 300, 46, p, id) + clouds(r, 2, 0.25);
    const behind = ridge(r, wy - 60, 260, p.far, 10) + ridge(r, wy, 150, p.mid, 14);
    const pal = palace(380, wy + 8, 520, 190, p, p === PAL.dusk || p === PAL.sunset) + palace(960, wy + 8, 280, 120, p, p === PAL.dusk) + spire(910, wy, 70, 140, p.wall);
    s += behind + pal + water(wy, p, id);
    s += `<clipPath id="cw${id}"><rect x="0" y="${wy}" width="${W}" height="${H - wy}"/></clipPath>` + reflect(pal, wy).replace('<g ', `<g clip-path="url(#cw${id})" `);
    s += shimmer(r, wy, p, 34) + boat(420 + r() * 700, 850, 190, p) + hills(r, 1020, 110, p.near);
    return s;
  },
  backwater(r, p, id) {
    const wy = 560;
    let s = sky(p, id) + sun(800, 330, 50, p, id) + clouds(r, 3, 0.3) + hills(r, wy + 10, 90, p.mid, 40);
    s += water(wy, p, id) + sunPath(800, wy, p) + shimmer(r, wy, p, 28);
    s += `<path d="M0,${wy} Q0,${wy + 140} 0,${H} L0,${H} L0,${wy} Z" fill="${p.near}"/>`;
    s += `<path d="M0,${wy - 30} Q260,${wy - 10} 420,${wy + 40} Q250,${wy + 150} 0,${H - 120} Z" fill="${p.near}"/><path d="M${W},${wy - 30} Q1340,${wy} 1180,${wy + 50} Q1360,${wy + 160} ${W},${H - 100} Z" fill="${p.near}"/>`;
    for (let i = 0; i < 8; i++) s += palm(40 + i * 55 + r() * 20, wy + 70 + r() * 150, 260 + r() * 160, 40 + r() * 70, p.dark);
    for (let i = 0; i < 8; i++) s += palm(W - 40 - i * 55 - r() * 20, wy + 70 + r() * 150, 260 + r() * 160, -40 - r() * 70, p.dark);
    const bx = 760 + r() * 150, by = 760;
    s += `<path d="M${bx - 190},${by} Q${bx},${by + 50} ${bx + 190},${by} L${bx + 210},${by - 24} L${bx - 210},${by - 24} Z" fill="${p.dark}"/><path d="M${bx - 160},${by - 24} Q${bx},${by - 170} ${bx + 160},${by - 24} Z" fill="${p.accent}" opacity=".92"/>`;
    return s;
  },
  ghat(r, p, id) {
    const wy = 700;
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 90 : 0) + sun(800, 360, 70, p, id) + clouds(r, 2, 0.2);
    s += `<rect x="0" y="560" width="${W}" height="150" fill="${p.mid}"/>`;
    for (let i = 0; i < 11; i++) s += `<rect x="${i * 150 + r() * 20}" y="${f(500 + r() * 60)}" width="${f(90 + r() * 50)}" height="${f(120 + r() * 60)}" fill="${i % 2 ? p.wall : p.far}"/>` + windows(i * 150 + 12, 530, 80, 90, 3, 2, p.dark);
    for (const [x, h] of [[200, 190], [560, 150], [1060, 220], [1400, 170]]) s += spire(x, 600, 90, h, p.wall);
    s += water(wy, p, id) + sunPath(800, wy, p) + shimmer(r, wy, p, 24);
    for (let i = 0; i < 12; i++) s += `<path d="M0,${wy + 6 - i * 12} H${W}" stroke="${p.dark}" stroke-width="0" />`;
    s += `<path d="M0,640 L${W},620 L${W},${wy + 6} L0,${wy + 20} Z" fill="${p.wall}" opacity=".95"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M0,${628 + i * 10} L${W},${610 + i * 11}" stroke="${p.dark}" stroke-width="3" opacity=".35"/>`;
    s += boat(420, 850, 210, p) + boat(1150, 900, 240, p);
    for (let i = 0; i < 18; i++) s += `<circle cx="${f(r() * W)}" cy="${f(760 + r() * 220)}" r="${f(4 + r() * 4)}" fill="${p.accent}" opacity=".9"/>`;
    return s;
  },
  'green-hills'(r, p, id) {
    let s = sky(p, id) + sun(1250, 260, 44, p, id) + clouds(r, 5, 0.45);
    s += hills(r, 560, 240, p.far, 40) + hills(r, 680, 260, p.mid, 40);
    s += `<rect x="900" y="400" width="130" height="330" fill="${p.mid}"/><path d="M930,420 L930,760 M968,420 L968,760 M1000,420 L1000,760" stroke="#fff" stroke-width="${f(9)}" opacity=".85"/>`;
    s += hills(r, 850, 240, p.near, 40) + `<rect width="${W}" height="${H}" fill="${p.bottom}" opacity=".12"/>`;
    for (let i = 0; i < 40; i++) s += `<circle cx="${f(r() * W)}" cy="${f(760 + r() * 240)}" r="${f(24 + r() * 40)}" fill="${p.dark}" opacity=".5"/>`;
    s += `<ellipse cx="400" cy="620" rx="520" ry="42" fill="#fff" opacity=".35"/><ellipse cx="1200" cy="740" rx="560" ry="38" fill="#fff" opacity=".3"/>`;
    return s;
  },
  'root-bridge'(r, p, id) {
    let s = sky(p, id) + clouds(r, 3, 0.3) + hills(r, 420, 160, p.far, 30);
    s += `<path d="M0,0 H${W} V340 Q800,500 0,300 Z" fill="${p.mid}" opacity=".5"/>`;
    s += `<path d="M0,${H} L0,330 Q200,300 380,420 Q540,540 560,${H} Z" fill="${p.near}"/><path d="M${W},${H} L${W},300 Q1400,280 1220,420 Q1080,540 1050,${H} Z" fill="${p.near}"/>`;
    s += water(840, p, id).replace(`x="0" y="840" width="${W}"`, 'x="500" y="840" width="600"');
    s += `<path d="M360,470 Q800,620 1240,470" stroke="#6b4a2e" stroke-width="16" fill="none"/><path d="M360,500 Q800,650 1240,500" stroke="#4b3220" stroke-width="10" fill="none"/>`;
    for (let i = 0; i < 24; i++) {
      const t = i / 24, x = 360 + 880 * t, y = (1 - t) * (1 - t) * 470 + 2 * (1 - t) * t * 620 + t * t * 470;
      s += `<path d="M${f(x)},${f(y)} q${f((r() - 0.5) * 30)},${f(50 + r() * 70)} ${f((r() - 0.5) * 20)},${f(120 + r() * 60)}" stroke="#5b3d26" stroke-width="${f(3 + r() * 4)}" fill="none" stroke-linecap="round"/>`;
    }
    for (let i = 0; i < 60; i++) s += `<circle cx="${f(r() * W)}" cy="${f(300 + r() * 700)}" r="${f(18 + r() * 34)}" fill="${p.dark}" opacity="${f(0.35 + r() * 0.3)}"/>`;
    s += `<path d="M1180,60 V300" stroke="#fff" stroke-width="12" opacity=".7"/>`;
    return s;
  },
  'monastery-valley'(r, p, id) {
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 60 : 0) + sun(400, 340, 40, p, id);
    s += ridge(r, 560, 470, p.far, 8, true) + ridge(r, 700, 250, p.mid, 11) + hills(r, 860, 240, p.near);
    s += monastery(1000, 800, 260, p) + flags(780, 560, 1280, 700, 16);
    for (let i = 0; i < 60; i++) s += `<circle cx="${f(r() * W)}" cy="${f(820 + r() * 170)}" r="${f(10 + r() * 16)}" fill="${i % 3 ? '#e2527a' : '#f08aa8'}" opacity=".9"/>`;
    for (let i = 0; i < 16; i++) s += pine(r() * W, 1000, 120 + r() * 90, p.dark);
    return s;
  },
  beach(r, p, id) {
    const hy = 520;
    let s = sky(p, id) + sun(700 + r() * 300, hy - 90, 56, p, id) + clouds(r, 3, 0.3);
    s += water(hy, p, id) + sunPath(820, hy, p) + shimmer(r, hy, p, 20);
    for (let i = 0; i < 7; i++) s += `<path d="M0,${f(640 + i * 52)} Q400,${f(610 + i * 52)} 800,${f(640 + i * 52)} T${W},${f(640 + i * 52)}" stroke="#fff" stroke-width="${f(2 + i * 0.8)}" fill="none" opacity="${f(0.25 + i * 0.05)}"/>`;
    s += `<path d="M0,${H} L0,840 Q500,760 ${W},880 L${W},${H} Z" fill="${p.wall}"/><path d="M0,${H} L0,900 Q500,840 ${W},930 L${W},${H} Z" fill="${p.accent}" opacity=".35"/>`;
    s += palm(180, 900, 440, 70, p.dark) + palm(300, 930, 360, 40, p.dark) + palm(1380, 900, 420, -80, p.dark) + palm(1240, 930, 330, -40, p.dark);
    return s;
  },
  church(r, p, id) {
    let s = sky(p, id) + sun(1250, 300, 50, p, id) + clouds(r, 3, 0.3) + hills(r, 700, 240, p.far, 40);
    s += `<path d="M0,${H} L0,760 Q500,500 900,520 Q1300,540 ${W},700 L${W},${H} Z" fill="${p.mid}"/>`;
    s += church(780, 560, 260, 190, p);
    s += `<path d="M0,${H} L0,860 Q400,780 800,840 T${W},820 L${W},${H} Z" fill="${p.near}"/>`;
    s += palm(160, 940, 400, 60, p.dark) + palm(1400, 940, 440, -70, p.dark) + palm(300, 960, 300, 30, p.dark) + palm(1260, 970, 320, -30, p.dark);
    return s;
  },
  'bridge-river'(r, p, id) {
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 70 : 0) + sun(1250, 290, 44, p, id) + clouds(r, 3, 0.3);
    s += ridge(r, 600, 300, p.far, 9) + hills(r, 680, 200, p.mid, 36);
    s += `<path d="M0,${H} L0,640 Q300,720 520,${H} Z" fill="${p.near}"/><path d="M${W},${H} L${W},620 Q1300,700 1080,${H} Z" fill="${p.near}"/>`;
    s += water(780, p, id).replace(`x="0" y="780"`, 'x="440" y="780"').replace(`width="${W}"`, 'width="720"');
    s += bridge(380, 1220, 560, p.dark) + shimmer(r, 800, p, 14);
    s += `<path d="M560,1000 q120,-60 240,-20 q-50,40 -240,20z" fill="#f08a2a"/><path d="M820,930 q110,-50 230,-10 q-50,34 -230,10z" fill="#f2c230"/>`;
    for (let i = 0; i < 10; i++) s += pine(r() * 360, 1000, 120 + r() * 90, p.dark) + pine(1240 + r() * 360, 1000, 120 + r() * 90, p.dark);
    return s;
  },
  ruins(r, p, id) {
    let s = sky(p, id) + stars(r, p === PAL.dusk ? 70 : 0) + sun(1150, 330, 52, p, id) + clouds(r, 2, 0.25);
    s += hills(r, 640, 160, p.far, 40) + boulders(r, 640, p.mid, 14, 160);
    s += gopuram(1250, 700, 190, 260, p.wall) + pillars(260 + (r() * 80), 790, 6, 74, 190, p.wall);
    s += boulders(r, 800, p.near, 12, 220);
    s += water(860, p, id).replace(`x="0"`, 'x="0"') + shimmer(r, 860, p, 12);
    s += `<ellipse cx="${f(500 + r() * 400)}" cy="930" rx="62" ry="20" fill="${p.dark}"/>`;
    s += boulders(r, 990, p.dark, 8, 260);
    return s;
  },
  islands(r, p, id) {
    const hy = 450;
    let s = sky(p, id) + sun(760 + r() * 200, hy - 70, 52, p, id) + clouds(r, 4, 0.45);
    s += `<linearGradient id="lg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.far}"/><stop offset=".55" stop-color="${p.water}"/><stop offset="1" stop-color="${p.mid}"/></linearGradient><rect y="${hy}" width="${W}" height="${H - hy}" fill="url(#lg${id})"/>`;
    s += shimmer(r, hy, p, 26);
    for (const [x, y, w, h] of [[330, 520, 340, 70], [1180, 560, 420, 90], [760, 480, 160, 40]]) {
      s += `<ellipse cx="${x}" cy="${y + 8}" rx="${w / 2 + 24}" ry="${h * 0.28}" fill="#fff" opacity=".45"/><path d="M${x - w / 2},${y} Q${x},${y - h * 1.6} ${x + w / 2},${y} Z" fill="${p.near}"/>`;
      for (let k = 0; k < 5; k++) s += `<circle cx="${f(x - w / 3 + r() * w * 0.66)}" cy="${f(y - h * 0.4 - r() * h * 0.3)}" r="${f(14 + r() * 16)}" fill="${p.dark}"/>`;
    }
    s += `<path d="M0,${H} L0,820 Q500,740 ${W},840 L${W},${H} Z" fill="${p.wall}" opacity=".95"/><path d="M0,740 Q500,700 ${W},760 L${W},840 Q500,740 0,820 Z" fill="${p.accent}" opacity=".28"/>`;
    s += palm(210, 930, 400, 70, p.dark) + palm(1340, 930, 380, -80, p.dark) + palm(1470, 960, 300, -30, p.dark);
    s += boat(900, 700, 150, p, false);
    return s;
  },
};

function render(sceneName, palName, seed) {
  const r = rng(hash(seed));
  const body = scenes[sceneName](r, PAL[palName], 'a');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" role="img"><defs/>${body}</svg>`;
}

// slug -> [hero, g1, g2, g3] each as "scene:palette"
const PLAN = {
  kashmir: ['lake-peaks:day', 'lake-peaks:dawn', 'peaks:mist', 'lake-peaks:sunset'],
  ladakh: ['desert-monastery:day', 'desert-monastery:sunset', 'peaks:golden', 'lake-peaks:dusk'],
  jaipur: ['facade:golden', 'fort:sunset', 'fort:day', 'facade:dusk'],
  udaipur: ['lake-palace:golden', 'lake-palace:sunset', 'lake-palace:dusk', 'fort:dawn'],
  kerala: ['backwater:day', 'backwater:sunset', 'green-hills:mist', 'beach:golden'],
  varanasi: ['ghat:dawn', 'ghat:dusk', 'ghat:golden', 'ghat:day'],
  meghalaya: ['root-bridge:mist', 'green-hills:day', 'green-hills:dawn', 'root-bridge:day'],
  sikkim: ['monastery-valley:dawn', 'peaks:sunset', 'monastery-valley:mist', 'lake-peaks:day'],
  goa: ['beach:golden', 'church:day', 'beach:sunset', 'beach:day'],
  rishikesh: ['bridge-river:day', 'bridge-river:dawn', 'bridge-river:dusk', 'ghat:dusk'],
  hampi: ['ruins:golden', 'ruins:sunset', 'ruins:dawn', 'ruins:day'],
  andaman: ['islands:lagoon', 'beach:lagoon', 'islands:sunset', 'islands:day'],
};
const NAMES = ['hero', 'g1', 'g2', 'g3'];

let count = 0;
for (const [slug, plan] of Object.entries(PLAN)) {
  const dir = join(OUT, slug);
  mkdirSync(dir, { recursive: true });
  plan.forEach((spec, i) => {
    const [scene, pal] = spec.split(':');
    writeFileSync(join(dir, `${NAMES[i]}.svg`), render(scene, pal, `${slug}-${NAMES[i]}`));
    count++;
  });
}
console.log(`Generated ${count} illustrations in public/images/destinations`);
