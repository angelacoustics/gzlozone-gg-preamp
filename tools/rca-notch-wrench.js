// Socket wrench for the knurled RCA ring with 3 notches.
// Sizes are estimated from the chassis photo (no calipers). If the
// socket will not slip over the ring, raise KNURL_OD by 0.4 and rerun:
//   node tools/rca-notch-wrench.js
const fs = require("fs");
const path = require("path");

const KNURL_OD = 15.2;
const GAP = 0.55;
const TOOTH_DEPTH = 1.7;
const TOOTH_HALF_DEG = 8.5;
const HEIGHT = 8;
const HEAD_R = 13.5;
const HANDLE_END_X = 44;
const HANDLE_HALF_H = 7.5;
const STEP_DEG = 2;
const TOOTH_ANGLES = [90, 210, 330];

const socketR = KNURL_OD / 2 + GAP;
const toothR = socketR - TOOTH_DEPTH;
const beta = Math.atan2(
  HANDLE_HALF_H,
  Math.sqrt(HEAD_R * HEAD_R - HANDLE_HALF_H * HANDLE_HALF_H)
) * 180 / Math.PI;
const endAng = Math.atan2(HANDLE_HALF_H, HANDLE_END_X) * 180 / Math.PI;

function outerPoint(deg) {
  const a = ((deg % 360) + 360) % 360;
  const rad = a * Math.PI / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const d = a > 180 ? a - 360 : a;
  const ad = Math.abs(d);
  if (ad <= beta) {
    if (ad <= endAng) {
      const t = HANDLE_END_X / c;
      return [t * c, t * s];
    }
    const y = Math.sign(d || 1) * HANDLE_HALF_H;
    const t = y / s;
    return [t * c, t * s];
  }
  const from180 = Math.abs(Math.abs(d) - 180);
  if (from180 <= beta) {
    if (from180 <= endAng) {
      const t = -HANDLE_END_X / c;
      return [t * c, t * s];
    }
    const y = Math.sign(s || 1) * HANDLE_HALF_H;
    const t = y / s;
    return [t * c, t * s];
  }
  return [HEAD_R * c, HEAD_R * s];
}

function innerR(deg) {
  const a = ((deg % 360) + 360) % 360;
  for (const t of TOOTH_ANGLES) {
    const delta = Math.abs(((a - t + 540) % 360) - 180);
    if (delta <= TOOTH_HALF_DEG) return toothR;
  }
  return socketR;
}

function innerPoint(deg) {
  const rad = deg * Math.PI / 180;
  const r = innerR(deg);
  return [r * Math.cos(rad), r * Math.sin(rad)];
}

const degs = [];
for (let d = 0; d < 360; d += STEP_DEG) degs.push(d);

const outer = degs.map(outerPoint);
const inner = degs.map(innerPoint);
const n = degs.length;
const tris = [];

function add(a, b, c) {
  tris.push([a, b, c]);
}

for (let k = 0; k < n; k++) {
  const k2 = (k + 1) % n;
  const o0 = outer[k];
  const o1 = outer[k2];
  const i0 = inner[k];
  const i1 = inner[k2];
  const O0t = [o0[0], o0[1], HEIGHT];
  const O1t = [o1[0], o1[1], HEIGHT];
  const I0t = [i0[0], i0[1], HEIGHT];
  const I1t = [i1[0], i1[1], HEIGHT];
  const O0b = [o0[0], o0[1], 0];
  const O1b = [o1[0], o1[1], 0];
  const I0b = [i0[0], i0[1], 0];
  const I1b = [i1[0], i1[1], 0];
  add(O0t, I0t, I1t);
  add(O0t, I1t, O1t);
  add(O0b, I1b, I0b);
  add(O0b, O1b, I1b);
  add(O0b, O1b, O1t);
  add(O0b, O1t, O0t);
  add(I0b, I1t, I1b);
  add(I0b, I0t, I1t);
}

function fmt(v) {
  return v.toFixed(4);
}

let min = [Infinity, Infinity, Infinity];
let max = [-Infinity, -Infinity, -Infinity];
const lines = ["solid rca_notch_wrench"];
for (const [a, b, c] of tris) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len; ny /= len; nz /= len;
  lines.push(`  facet normal ${fmt(nx)} ${fmt(ny)} ${fmt(nz)}`);
  lines.push("    outer loop");
  for (const p of [a, b, c]) {
    lines.push(`      vertex ${fmt(p[0])} ${fmt(p[1])} ${fmt(p[2])}`);
    for (let i = 0; i < 3; i++) {
      if (p[i] < min[i]) min[i] = p[i];
      if (p[i] > max[i]) max[i] = p[i];
    }
  }
  lines.push("    endloop");
  lines.push("  endfacet");
}
lines.push("endsolid rca_notch_wrench");

const out = path.join(__dirname, "rca-notch-wrench.stl");
fs.writeFileSync(out, lines.join("\n"));
const toothWidth = 2 * toothR * Math.sin(TOOTH_HALF_DEG * Math.PI / 180);
console.log(`wrote ${out}`);
console.log(`triangles ${tris.length}`);
console.log(`size x ${ (max[0] - min[0]).toFixed(1) } y ${ (max[1] - min[1]).toFixed(1) } z ${HEIGHT}`);
console.log(`socket ID ${ (socketR * 2).toFixed(2) } mm, tooth inner diameter ${ (toothR * 2).toFixed(2) } mm`);
console.log(`tooth width about ${ toothWidth.toFixed(2) } mm, depth ${ TOOTH_DEPTH } mm`);
console.log(`assumed knurl OD ${ KNURL_OD } mm`);
