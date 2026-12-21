(() => {
  // src/showroom/model.ts
  var vec = (x, y, z) => ({ x, y, z });
  var sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
  var cross = (a, b) => ({
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x
  });
  var dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  var unit = (a) => {
    const l = Math.hypot(a.x, a.y, a.z) || 1;
    return { x: a.x / l, y: a.y / l, z: a.z / l };
  };
  var mid = (pts) => {
    const s = pts.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y, z: acc.z + p.z }), vec(0, 0, 0));
    return { x: s.x / pts.length, y: s.y / pts.length, z: s.z / pts.length };
  };
  var clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
  var smooth = (edge0, edge1, v) => {
    const t = clamp01((v - edge0) / (edge1 - edge0 || 1e-6));
    return t * t * (3 - 2 * t);
  };
  function curve(points) {
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    const n = points.length;
    const slope = (i) => {
      const a = Math.max(0, i - 1);
      const b = Math.min(n - 1, i + 1);
      const dx = xs[b] - xs[a];
      return dx === 0 ? 0 : (ys[b] - ys[a]) / dx;
    };
    return (x) => {
      if (x <= xs[0]) return ys[0];
      if (x >= xs[n - 1]) return ys[n - 1];
      let i = 0;
      while (i < n - 2 && x > xs[i + 1]) i++;
      const h = xs[i + 1] - xs[i];
      const t = (x - xs[i]) / h;
      const t2 = t * t;
      const t3 = t2 * t;
      const m0 = slope(i) * h;
      const m1 = slope(i + 1) * h;
      return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * m1;
    };
  }
  var X_FRONT = 2.15;
  var X_REAR = -2.12;
  var WHEEL_FRONT = 1.44;
  var WHEEL_REAR = -1.38;
  var WHEEL_R = 0.35;
  var WHEEL_Z = 0.72;
  var ARCH_R = 0.4;
  var ARCH_H = 0.32;
  var bodyWidth = curve([
    [X_REAR, 0.62],
    [-2.02, 0.8],
    [-1.84, 0.9],
    [-1.5, 0.94],
    [-1, 0.955],
    [-0.3, 0.96],
    [0.4, 0.955],
    [1, 0.945],
    [1.5, 0.925],
    [1.84, 0.855],
    [1.98, 0.745],
    [X_FRONT, 0.46]
  ]);
  var bodyTop = curve([
    [X_REAR, 0.88],
    [-2, 0.925],
    [-1.8, 0.935],
    [-1.4, 0.935],
    [-0.8, 0.925],
    [-0.2, 0.915],
    [0.5, 0.905],
    [1, 0.885],
    [1.5, 0.855],
    [1.78, 0.795],
    [1.96, 0.725],
    [X_FRONT, 0.6]
  ]);
  var bodyFloor = curve([
    [X_REAR, 0.3],
    [-2, 0.26],
    [-1.8, 0.24],
    [-1.4, 0.225],
    [-0.8, 0.215],
    [-0.2, 0.21],
    [0.5, 0.21],
    [1, 0.215],
    [1.5, 0.225],
    [1.8, 0.24],
    [2, 0.26],
    [X_FRONT, 0.29]
  ]);
  var archLift = (x, centre) => {
    const d = Math.abs(x - centre) / ARCH_R;
    return d >= 1 ? 0 : ARCH_H * Math.pow(1 - d * d, 0.65);
  };
  var bodyBottom = (x) => bodyFloor(x) + archLift(x, WHEEL_FRONT) + archLift(x, WHEEL_REAR);
  var BODY_PROFILE = [
    [0, 0],
    [0.5, 0],
    [0.82, 0.02],
    [0.94, 0.11],
    [0.995, 0.3],
    [1, 0.52],
    [0.99, 0.72],
    [0.965, 0.86],
    [0.9, 0.955],
    [0.72, 1],
    [0.4, 1],
    [0, 1]
  ];
  var CABIN_PROFILE = [
    [0, 0],
    [0.88, 0],
    [0.955, 0.03],
    [0.98, 0.16],
    [0.975, 0.38],
    [0.95, 0.6],
    [0.89, 0.77],
    [0.78, 0.89],
    [0.56, 0.97],
    [0.3, 1],
    [0, 1]
  ];
  function resample(profile, count) {
    const lengths = [0];
    for (let i = 1; i < profile.length; i += 1) {
      const dx = profile[i][0] - profile[i - 1][0];
      const dy = profile[i][1] - profile[i - 1][1];
      lengths.push(lengths[i - 1] + Math.hypot(dx, dy));
    }
    const total = lengths[lengths.length - 1];
    const out = [];
    for (let k = 0; k < count; k += 1) {
      const target = k / (count - 1) * total;
      let i = 1;
      while (i < lengths.length - 1 && lengths[i] < target) i += 1;
      const span = lengths[i] - lengths[i - 1] || 1;
      const t = (target - lengths[i - 1]) / span;
      out.push([profile[i - 1][0] + (profile[i][0] - profile[i - 1][0]) * t, profile[i - 1][1] + (profile[i][1] - profile[i - 1][1]) * t]);
    }
    return out;
  }
  var POINTS = 24;
  var shoulderProfile = resample(BODY_PROFILE, POINTS);
  var cabinShoulder = resample(CABIN_PROFILE, POINTS);
  var oval = Array.from({ length: 64 }, (_, i) => {
    const a = i / 63 * Math.PI;
    return [Math.sin(a), (1 - Math.cos(a)) / 2];
  });
  var ovalProfile = resample(oval, POINTS);
  function blend(a, b, k) {
    return a.map((p, i) => [p[0] + (b[i][0] - p[0]) * k, p[1] + (b[i][1] - p[1]) * k]);
  }
  function ringFromProfile(profile, x, w, b, t) {
    const out = [];
    const add = (u, v) => {
      out.push({ p: vec(x, b + v * (t - b), u * w), u, v });
    };
    for (const [u, v] of profile) add(u, v);
    for (let i = profile.length - 2; i >= 1; i -= 1) add(-profile[i][0], profile[i][1]);
    return out;
  }
  function push(faces2, pts, mat, axis, glow = 0) {
    let n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    const c = mid(pts);
    if (axis && dot(n, sub(c, axis)) < 0) {
      n = { x: -n.x, y: -n.y, z: -n.z };
      pts = pts.slice().reverse();
    }
    faces2.push({ p: pts, mat, n, c, glow });
  }
  function capRing(faces2, ringPts, centre, facing, mat) {
    for (let i = 0; i < ringPts.length; i += 1) {
      const a = ringPts[i].p;
      const b = ringPts[(i + 1) % ringPts.length].p;
      push(faces2, [a, b, centre], mat, { x: centre.x + facing.x, y: centre.y + facing.y, z: centre.z + facing.z });
    }
  }
  function bodyMaterial(c, n, u, v) {
    if (v < 0.06) return { mat: "trim", glow: 0 };
    const top = bodyTop(c.x);
    const head = smooth(1.86, 1.99, c.x) * smooth(0.48, 0.56, v) * (1 - smooth(0.66, 0.72, v)) * (1 - smooth(0.66, 0.78, Math.abs(u))) * smooth(0.5, 0.8, n.x);
    if (head > 0.45) return { mat: "head", glow: 1 };
    const tail = smooth(-1.93, -2.04, c.x) * smooth(0.56, 0.64, v) * (1 - smooth(0.7, 0.76, v)) * (1 - smooth(0.62, 0.72, Math.abs(u))) * smooth(-0.6, -0.85, n.x);
    if (tail > 0.45) return { mat: "tail", glow: 1 };
    const mouth = smooth(1.94, 2.02, c.x) * smooth(0.1, 0.18, v) * (1 - smooth(0.26, 0.34, v)) * smooth(0.4, 0.7, n.x);
    if (mouth > 0.5) return { mat: "trim", glow: 0 };
    if (v < 0.13) return { mat: "trim", glow: 0 };
    return { mat: "paint", glow: 0 };
  }
  function buildShell(segments, ringCount) {
    const faces2 = [];
    const rows = [];
    const axes = [];
    const NOSE = 0.24;
    const TAIL = 0.2;
    const CAPS = 7;
    const xf = X_FRONT - NOSE;
    const xr = X_REAR + TAIL;
    const sample = (x, s) => {
      const b = bodyBottom(x);
      const t = bodyTop(x);
      const cy = (b + t) / 2;
      const k = smooth(2.05, 1.45, Math.abs(x));
      const prof = blend(shoulderProfile, ovalProfile, k);
      const ring = ringFromProfile(prof, x, bodyWidth(x), cy + (b - cy) * s, cy + (t - cy) * s);
      if (s < 1) for (const pt of ring) pt.p = vec(x, cy + (pt.p.y - cy) * s, pt.p.z * s);
      rows.push(ring);
      axes.push(vec(x, cy, 0));
    };
    for (let k = CAPS; k >= 1; k -= 1) {
      const f = k / CAPS;
      sample(xf + NOSE * Math.sin(f * Math.PI / 2), Math.cos(f * Math.PI / 2) * 0.999);
    }
    for (let i = 0; i <= segments; i += 1) {
      const x = xf + (xr - xf) * (i / segments);
      sample(x, 1);
    }
    for (let k = 1; k <= CAPS; k += 1) {
      const f = k / CAPS;
      sample(xr - TAIL * Math.sin(f * Math.PI / 2), Math.cos(f * Math.PI / 2) * 0.999);
    }
    const count = rows[0].length;
    for (let i = 0; i < segments; i += 1) {
      for (let j = 0; j < count; j += 1) {
        const j2 = (j + 1) % count;
        const a = rows[i][j];
        const bq = rows[i][j2];
        const cq = rows[i + 1][j2];
        const d = rows[i + 1][j];
        const quad = [a.p, bq.p, cq.p, d.p];
        const c = mid(quad);
        let n = unit(cross(sub(quad[1], quad[0]), sub(quad[2], quad[0])));
        if (dot(n, sub(c, axes[i])) < 0) n = { x: -n.x, y: -n.y, z: -n.z };
        const u = (a.u + bq.u) / 2;
        const v = (a.v + bq.v + cq.v + d.v) / 4;
        const interior = v > 0.86 && c.x < 0.98 && c.x > -1.56 && Math.abs(c.z) < cabinWidth(c.x) * 0.96;
        const pick = interior ? { mat: "trim", glow: 0 } : bodyMaterial(c, n, u, v);
        faces2.push({ p: quad, mat: pick.mat, n, c, glow: pick.glow });
      }
    }
    capRing(faces2, rows[rows.length - 1], vec(xr - TAIL, (bodyBottom(xr) + bodyTop(xr)) / 2, 0), vec(-1, 0, 0), "trim");
    capRing(faces2, rows[0], vec(xf + NOSE, (bodyBottom(xf) + bodyTop(xf)) / 2, 0), vec(1, 0, 0), "trim");
    return faces2;
  }
  var cabinWidth = curve([
    [-1.5, 0.58],
    [-1.34, 0.67],
    [-1.08, 0.73],
    [-0.8, 0.755],
    [-0.4, 0.77],
    [0, 0.765],
    [0.3, 0.75],
    [0.6, 0.725],
    [0.9, 0.66]
  ]);
  var cabinTop = curve([
    [-1.5, 1],
    [-1.34, 1.13],
    [-1.08, 1.27],
    [-0.8, 1.36],
    [-0.45, 1.4],
    [-0.1, 1.4],
    [0.2, 1.37],
    [0.55, 1.2],
    [0.92, 0.96]
  ]);
  function cabinMaterial(x, u, v) {
    const au = Math.abs(u);
    if (v > 0.94) return "paint";
    if (v < 0.05) return "paint";
    if (v < 0.09 && Math.abs(u) > 0.7) return "rim";
    if (x > 0.42 && x < 0.9) return au < 0.9 ? "glass" : "paint";
    if (x < -1.06 && x > -1.5) return au < 0.9 ? "glass" : "paint";
    if (x > -1.06 && x < 0.42 && v < 0.9 && au > 0.42) return "glass";
    return "paint";
  }
  function buildCabin(segments, ringCount) {
    const faces2 = [];
    const rows = [];
    const axes = [];
    for (let i = 0; i <= segments; i += 1) {
      const x = 0.92 + (-1.5 - 0.92) * (i / segments);
      const b = bodyTop(x) - 0.03;
      const t = cabinTop(x);
      const k = smooth(0.66, 0.34, Math.abs(x + 0.3));
      rows.push(ringFromProfile(blend(cabinShoulder, ovalProfile, k), x, cabinWidth(x), b, t));
      axes.push(vec(x, (b + t) / 2, 0));
    }
    const count = rows[0].length;
    for (let i = 0; i < segments; i += 1) {
      for (let j = 0; j < count; j += 1) {
        const j2 = (j + 1) % count;
        const a = rows[i][j];
        const bq = rows[i][j2];
        const cq = rows[i + 1][j2];
        const d = rows[i + 1][j];
        const quad = [a.p, bq.p, cq.p, d.p];
        const c = mid(quad);
        let n = unit(cross(sub(quad[1], quad[0]), sub(quad[2], quad[0])));
        if (dot(n, sub(c, axes[i])) < 0) n = { x: -n.x, y: -n.y, z: -n.z };
        const u = (a.u + bq.u) / 2;
        const v = (a.v + bq.v + cq.v + d.v) / 4;
        faces2.push({ p: quad, mat: cabinMaterial((a.p.x + cq.p.x) / 2, u, v), n, c, glow: 0 });
      }
    }
    return faces2;
  }
  function buildWheel(centreX, side, segs) {
    const faces2 = [];
    const cz = WHEEL_Z * side * (side < 0 ? 0.89 : 1);
    const halfWidth = 0.11;
    const profile = [
      [0.68, -halfWidth * 0.8],
      [0.9, -halfWidth],
      [0.985, -halfWidth * 0.7],
      [1, 0],
      [0.985, halfWidth * 0.7],
      [0.9, halfWidth],
      [0.68, halfWidth * 0.8]
    ];
    const outer = side > 0 ? 1 : -1;
    const at = (r, w, a) => vec(centreX + Math.cos(a) * WHEEL_R * r, WHEEL_R + Math.sin(a) * WHEEL_R * r, cz + w * outer);
    for (let k = 0; k < profile.length - 1; k += 1) {
      for (let s = 0; s < segs; s += 1) {
        const a0 = s / segs * Math.PI * 2;
        const a1 = (s + 1) / segs * Math.PI * 2;
        const quad = [at(profile[k][0], profile[k][1], a0), at(profile[k][0], profile[k][1], a1), at(profile[k + 1][0], profile[k + 1][1], a1), at(profile[k + 1][0], profile[k + 1][1], a0)];
        push(faces2, quad, "tire", vec(centreX, WHEEL_R, cz));
      }
    }
    const face = cz + halfWidth * 0.82 * outer;
    const disc = (radius, mat, glow) => {
      for (let s = 0; s < segs; s += 1) {
        const a0 = s / segs * Math.PI * 2;
        const a1 = (s + 1) / segs * Math.PI * 2;
        const p0 = vec(centreX + Math.cos(a0) * radius, WHEEL_R + Math.sin(a0) * radius, face);
        const p1 = vec(centreX + Math.cos(a1) * radius, WHEEL_R + Math.sin(a1) * radius, face);
        const centre = vec(centreX, WHEEL_R, face);
        const pts = [centre, p0, p1];
        faces2.push({ p: pts, mat, n: vec(0, 0, outer), c: mid(pts), glow });
      }
    };
    disc(WHEEL_R * 0.7, "trim", 0);
    for (let spoke = 0; spoke < 5; spoke += 1) {
      const base = spoke / 5 * Math.PI * 2;
      const w = 0.16;
      const inner = WHEEL_R * 0.18;
      const outerR = WHEEL_R * 0.72;
      const p = [
        vec(centreX + Math.cos(base - w) * inner, WHEEL_R + Math.sin(base - w) * inner, face + 2e-3 * outer),
        vec(centreX + Math.cos(base + w) * inner, WHEEL_R + Math.sin(base + w) * inner, face + 2e-3 * outer),
        vec(centreX + Math.cos(base + w * 0.65) * outerR, WHEEL_R + Math.sin(base + w * 0.65) * outerR, face + 2e-3 * outer),
        vec(centreX + Math.cos(base - w * 0.65) * outerR, WHEEL_R + Math.sin(base - w * 0.65) * outerR, face + 2e-3 * outer)
      ];
      faces2.push({ p, mat: "rim", n: vec(0, 0, outer), c: mid(p), glow: 0.6 });
    }
    disc(WHEEL_R * 0.22, "rim", 0.2);
    return faces2;
  }
  function buildCar(quality) {
    const segments = Math.round(96 * quality);
    const ringCount = 1;
    const faces2 = [];
    faces2.push(...buildShell(segments, ringCount));
    faces2.push(...buildCabin(Math.round(46 * quality), ringCount));
    for (const x of [WHEEL_FRONT, WHEEL_REAR]) {
      faces2.push(...buildWheel(x, 1, Math.round(24 * quality)));
      faces2.push(...buildWheel(x, -1, Math.round(24 * quality)));
    }
    return faces2;
  }

  // src/showroom/stage.ts
  var PAINTS = [
    { name: "\u0623\u062D\u0645\u0631", rgb: [0.58, 0.04, 0.07] },
    { name: "\u0623\u0632\u0631\u0642", rgb: [0.05, 0.15, 0.42] },
    { name: "\u0623\u062E\u0636\u0631", rgb: [0.04, 0.28, 0.2] },
    { name: "\u0628\u0631\u062A\u0642\u0627\u0644\u064A", rgb: [0.72, 0.25, 0.04] },
    { name: "\u0623\u0628\u064A\u0636 \u0644\u0624\u0644\u0624\u064A", rgb: [0.85, 0.86, 0.88] },
    { name: "\u0641\u0636\u064A", rgb: [0.55, 0.58, 0.62] },
    { name: "\u0623\u0633\u0648\u062F", rgb: [0.055, 0.06, 0.07] }
  ];
  var L1 = norm({ x: 0.52, y: 0.82, z: 0.68 });
  var L2 = norm({ x: -0.72, y: 0.34, z: -0.58 });
  var L3 = norm({ x: 0.1, y: 1, z: 0.16 });
  var L4 = norm({ x: -0.75, y: 0.55, z: 0.35 });
  var SKY_LOW = [0.035, 0.045, 0.07];
  var SKY_HIGH = [0.5, 0.58, 0.72];
  function norm(v) {
    const l = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / l, y: v.y / l, z: v.z / l };
  }
  function dot2(a, b) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }
  var clamp012 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
  var cache = /* @__PURE__ */ new Map();
  function css(r, g, b) {
    const ri = Math.min(255, Math.max(0, Math.round(r * 255)));
    const gi = Math.min(255, Math.max(0, Math.round(g * 255)));
    const bi = Math.min(255, Math.max(0, Math.round(b * 255)));
    const key = ri << 16 | gi << 8 | bi;
    const hit = cache.get(key);
    if (hit) return hit;
    const value = `rgb(${ri},${gi},${bi})`;
    cache.set(key, value);
    return value;
  }
  function tone(v) {
    return v / (1 + v * 0.32);
  }
  function shade(mat, n, view, paint, glow) {
    const ndv = Math.max(0, dot2(n, view));
    const diff = Math.max(0, dot2(n, L1)) * 1.05 + Math.max(0, dot2(n, L2)) * 0.28;
    const amb = 0.09 + 0.16 * Math.max(0, n.y) + 0.03 * Math.max(0, -n.y);
    const fres = Math.pow(1 - ndv, 3.1);
    const skyT = clamp012(n.y * 0.5 + 0.5);
    const sky = [SKY_LOW[0] + (SKY_HIGH[0] - SKY_LOW[0]) * skyT, SKY_LOW[1] + (SKY_HIGH[1] - SKY_LOW[1]) * skyT, SKY_LOW[2] + (SKY_HIGH[2] - SKY_LOW[2]) * skyT];
    const h1 = norm({ x: L1.x + view.x, y: L1.y + view.y, z: L1.z + view.z });
    const h3 = norm({ x: L3.x + view.x, y: L3.y + view.y, z: L3.z + view.z });
    const h4 = norm({ x: L4.x + view.x, y: L4.y + view.y, z: L4.z + view.z });
    const sharp = Math.pow(Math.max(0, dot2(n, h1)), 150) * 1.15;
    const strip = Math.pow(Math.max(0, dot2(n, h3)), 300) * 1.9 + Math.pow(Math.max(0, dot2(n, h4)), 220) * 0.9;
    const broad = Math.pow(Math.max(0, dot2(n, h1)), 14) * 0.18;
    const rim = Math.pow(1 - ndv, 5) * Math.max(0, dot2(n, L2)) * 0.55;
    let r = 0;
    let g = 0;
    let b = 0;
    if (mat === "paint") {
      const base = amb + diff;
      const band = Math.exp(-Math.pow((n.y - 0.18) / 0.13, 2)) * 0.4;
      const env = 0.14 + fres * 0.95 + band;
      r = paint[0] * base * 1.15 + sky[0] * env + sharp + strip + broad + rim;
      g = paint[1] * base * 1.15 + sky[1] * env + sharp + strip + broad + rim;
      b = paint[2] * base * 1.15 + sky[2] * env + sharp + strip + broad + rim;
    } else if (mat === "glass") {
      const gl = 0.1 + fres * 1.15;
      r = 0.03 + sky[0] * gl + sharp * 0.9 + strip * 0.9;
      g = 0.045 + sky[1] * gl + sharp * 0.9 + strip * 0.9;
      b = 0.065 + sky[2] * gl + sharp * 0.9 + strip * 0.9;
    } else if (mat === "tire") {
      const base = amb * 0.9 + diff * 0.7;
      const tyre = 0.085 * base + broad * 0.5 + Math.pow(1 - ndv, 3) * 0.09;
      r = tyre;
      g = tyre;
      b = tyre * 1.05;
    } else if (mat === "rim") {
      const metal = 0.28 + 0.72 * clamp012(fres * 1.4 + Math.max(0, dot2(n, L1)) * 0.5);
      r = metal * 0.95 + sharp * 0.5;
      g = metal * 0.97 + sharp * 0.5;
      b = metal * 1 + sharp * 0.5;
      const lift = glow * 0.18;
      r += lift;
      g += lift;
      b += lift;
    } else if (mat === "trim") {
      const base = amb * 0.85 + diff * 0.55;
      r = 0.115 * base + broad * 0.35;
      g = 0.12 * base + broad * 0.35;
      b = 0.13 * base + broad * 0.35;
    } else if (mat === "head") {
      const lift = 0.72 + 0.28 * Math.max(0, dot2(n, L1));
      r = 1 * lift;
      g = 0.96 * lift;
      b = 0.85 * lift;
    } else {
      const lift = 0.6 + 0.4 * Math.max(0, dot2(n, L1));
      r = 0.95 * lift;
      g = 0.06 * lift;
      b = 0.1 * lift;
    }
    return css(tone(r), tone(g), tone(b));
  }
  var faces = null;
  var qualityUsed = 0;
  var reflection = null;
  function carFaces(quality) {
    if (!faces || quality !== qualityUsed) {
      faces = buildCar(quality);
      qualityUsed = quality;
    }
    return faces;
  }
  function drawScene(ctx2, width, height, dpr, state) {
    const quality = width < 520 ? 0.72 : 1;
    const geometry = carFaces(quality);
    const target = { x: 0, y: 0.55, z: 0 };
    const dist = 24;
    const cp = Math.cos(state.pitch);
    const cam = {
      x: target.x + Math.sin(state.yaw) * cp * dist,
      y: target.y + Math.sin(state.pitch) * dist,
      z: target.z + Math.cos(state.yaw) * cp * dist
    };
    const forward = norm({ x: target.x - cam.x, y: target.y - cam.y, z: target.z - cam.z });
    const right = norm({ x: forward.y * 0 - forward.z * 1, y: forward.z * 0 - forward.x * 0, z: forward.x * 1 - forward.y * 0 });
    const up = { x: right.y * forward.z - right.z * forward.y, y: right.z * forward.x - right.x * forward.z, z: right.x * forward.y - right.y * forward.x };
    const narrow = width < 560;
    const focal = narrow ? width * 4.3 : Math.min(width * 4.9, height * 10.2);
    const cx = width / 2;
    const cy = height * (narrow ? 0.54 : 0.55);
    ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx2.clearRect(0, 0, width, height);
    const bg = ctx2.createRadialGradient(cx, height * 0.42, height * 0.05, cx, height * 0.55, Math.max(width, height) * 0.85);
    bg.addColorStop(0, "#242b38");
    bg.addColorStop(0.45, "#131822");
    bg.addColorStop(1, "#05070b");
    ctx2.fillStyle = bg;
    ctx2.fillRect(0, 0, width, height);
    const strip = (at, alpha) => {
      const w = Math.max(40, width * 0.09);
      const g = ctx2.createLinearGradient(at * width - w, 0, at * width + w, 0);
      g.addColorStop(0, "rgba(150,178,225,0)");
      g.addColorStop(0.5, `rgba(176,202,244,${alpha})`);
      g.addColorStop(1, "rgba(150,178,225,0)");
      ctx2.fillStyle = g;
      ctx2.fillRect(at * width - w, height * 0.03, w * 2, height * 0.62);
    };
    strip(0.22, 0.09);
    strip(0.78, 0.07);
    const project = (p) => {
      const vx = p.x - cam.x;
      const vy = p.y - cam.y;
      const vz = p.z - cam.z;
      const z = vx * forward.x + vy * forward.y + vz * forward.z;
      const sx = vx * right.x + vy * right.y + vz * right.z;
      const sy = vx * up.x + vy * up.y + vz * up.z;
      const s = focal / Math.max(0.05, z);
      return { x: cx + sx * s, y: cy - sy * s, z };
    };
    const floorPoint = project({ x: 0, y: 0, z: 0 });
    ctx2.save();
    const pool = ctx2.createRadialGradient(floorPoint.x, floorPoint.y, 0, floorPoint.x, floorPoint.y, width * 0.46);
    pool.addColorStop(0, "rgba(126,148,190,0.22)");
    pool.addColorStop(0.55, "rgba(90,108,145,0.08)");
    pool.addColorStop(1, "rgba(0,0,0,0)");
    ctx2.fillStyle = pool;
    ctx2.beginPath();
    ctx2.ellipse(floorPoint.x, floorPoint.y, width * 0.46, width * 0.1, 0, 0, Math.PI * 2);
    ctx2.fill();
    const shadow = ctx2.createRadialGradient(floorPoint.x, floorPoint.y, 0, floorPoint.x, floorPoint.y, width * 0.34);
    shadow.addColorStop(0, "rgba(0,0,0,0.62)");
    shadow.addColorStop(0.6, "rgba(0,0,0,0.22)");
    shadow.addColorStop(1, "rgba(0,0,0,0)");
    ctx2.fillStyle = shadow;
    ctx2.beginPath();
    ctx2.ellipse(floorPoint.x, floorPoint.y, width * 0.34, width * 0.045, 0, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.restore();
    const list = [];
    for (const face of geometry) {
      const view = norm({ x: cam.x - face.c.x, y: cam.y - face.c.y, z: cam.z - face.c.z });
      if (dot2(face.n, view) <= 1e-3) continue;
      const pts = [];
      let depth = 0;
      let behind = false;
      for (const p of face.p) {
        const s = project(p);
        if (s.z <= 0.08) {
          behind = true;
          break;
        }
        pts.push(s.x, s.y);
        depth += s.z;
      }
      if (behind) continue;
      list.push({ z: depth / face.p.length, pts, fill: shade(face.mat, face.n, view, state.paint, face.glow) });
    }
    list.sort((a, b) => b.z - a.z);
    ctx2.lineJoin = "round";
    for (const item of list) {
      const pts = item.pts;
      ctx2.beginPath();
      ctx2.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx2.lineTo(pts[i], pts[i + 1]);
      ctx2.closePath();
      ctx2.fillStyle = item.fill;
      ctx2.strokeStyle = item.fill;
      ctx2.lineWidth = 1;
      ctx2.fill();
      ctx2.stroke();
    }
    const floorY = Math.max(4, Math.min(height - 2, floorPoint.y));
    const devW = Math.round(width * dpr);
    const devH = Math.round(floorY * dpr);
    if (devW > 0 && devH > 4) {
      if (!reflection) reflection = document.createElement("canvas");
      const rctx = reflection.getContext("2d");
      if (rctx) {
        if (reflection.width !== devW || reflection.height !== devH) {
          reflection.width = devW;
          reflection.height = devH;
        }
        rctx.setTransform(1, 0, 0, 1, 0, 0);
        rctx.clearRect(0, 0, devW, devH);
        rctx.save();
        rctx.translate(0, devH);
        rctx.scale(1, -1);
        rctx.drawImage(ctx2.canvas, 0, 0, devW, devH, 0, 0, devW, devH);
        rctx.restore();
        rctx.globalCompositeOperation = "destination-out";
        const fade = rctx.createLinearGradient(0, 0, 0, devH);
        fade.addColorStop(0, "rgba(0,0,0,0.1)");
        fade.addColorStop(0.55, "rgba(0,0,0,0.72)");
        fade.addColorStop(1, "rgba(0,0,0,1)");
        rctx.fillStyle = fade;
        rctx.fillRect(0, 0, devW, devH);
        rctx.globalCompositeOperation = "source-over";
        ctx2.save();
        ctx2.globalAlpha = 0.3;
        ctx2.drawImage(reflection, 0, 0, devW, devH, 0, floorY, width, Math.min(height - floorY, floorY));
        ctx2.restore();
      }
    }
    const vig = ctx2.createRadialGradient(cx, height * 0.5, Math.min(width, height) * 0.25, cx, height * 0.5, Math.max(width, height) * 0.78);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx2.fillStyle = vig;
    ctx2.fillRect(0, 0, width, height);
  }

  // src/app.ts
  var NAMES = {
    ar: ["\u0623\u062D\u0645\u0631", "\u0623\u0632\u0631\u0642", "\u0623\u062E\u0636\u0631", "\u0628\u0631\u062A\u0642\u0627\u0644\u064A", "\u0623\u0628\u064A\u0636 \u0644\u0624\u0644\u0624\u064A", "\u0641\u0636\u064A", "\u0623\u0633\u0648\u062F"],
    en: ["Red", "Blue", "Green", "Orange", "Pearl white", "Silver", "Black"]
  };
  var VIEWS = [
    { id: "front", ar: "\u0623\u0645\u0627\u0645\u064A", en: "Front", yaw: 0.86, pitch: 0.17 },
    { id: "side", ar: "\u062C\u0627\u0646\u0628\u064A", en: "Side", yaw: 0.02, pitch: 0.14 },
    { id: "rear", ar: "\u062E\u0644\u0641\u064A", en: "Rear", yaw: -0.92, pitch: 0.17 },
    { id: "top", ar: "\u0645\u0646 \u0641\u0648\u0642", en: "Top", yaw: 0.58, pitch: 0.78 }
  ];
  var COPY = {
    ar: {
      title: "\u0645\u0639\u0631\u0636 \u0639\u0631\u0628\u064A\u0627\u062A \u062A\u0641\u0627\u0639\u0644\u064A \u2014 \u0639\u0635\u0627\u0645 \u0645\u062D\u0645\u062F | Esam Mohamed",
      langBtn: "English",
      themeLabel: "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0648\u0636\u0639",
      hint: "\u0627\u0633\u062D\u0628 \u0644\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",
      canvasLabel: "\u0639\u0627\u0631\u0636 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F. \u0627\u0633\u062D\u0628 \u0628\u0627\u0644\u0645\u0627\u0648\u0633 \u0623\u0648 \u0628\u0625\u0635\u0628\u0639\u0643 \u0644\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u060C \u0623\u0648 \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0623\u0633\u0647\u0645.",
      colours: "\u0627\u0644\u0644\u0648\u0646",
      views: "\u0627\u0644\u0632\u0627\u0648\u064A\u0629",
      auto: "\u062A\u062F\u0648\u064A\u0631 \u062A\u0644\u0642\u0627\u0626\u064A",
      navAbout: "\u0646\u0628\u0630\u0629",
      navCerts: "\u0627\u0644\u0634\u0647\u0627\u062F\u0627\u062A",
      navProjects: "\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639",
      navStack: "\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A",
      navContact: "\u062A\u0648\u0627\u0635\u0644",
      eyebrow: "\u0645\u0634\u0631\u0648\u0639 \u062A\u062F\u0631\u064A\u0628\u064A \xB7 Canvas",
      h1: "\u0645\u0639\u0631\u0636 \u0639\u0631\u0628\u064A\u0627\u062A \u062A\u0641\u0627\u0639\u0644\u064A",
      lead: "\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0646\u0635 \u0627\u0644\u0634\u0627\u0634\u0629. \u063A\u064A\u0651\u0631 \u0644\u0648\u0646\u0647\u0627\u060C \u0644\u0641\u0651\u0647\u0627 \u0628\u0625\u064A\u062F\u0643\u060C \u0648\u0634\u0648\u0641\u0647\u0627 \u0645\u0646 \u0623\u064A \u0632\u0627\u0648\u064A\u0629 \u0643\u0623\u0646\u0643 \u0648\u0627\u0642\u0641 \u0641\u064A \u0645\u0639\u0631\u0636.",
      worksT: "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u0634\u062A\u063A\u0644",
      w1: "\u062A\u0633\u062D\u0628 \u0628\u0625\u064A\u062F\u0643 \u064A\u0645\u064A\u0646 \u0648\u0634\u0645\u0627\u0644\u060C \u0648\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u062A\u0644\u0641 \u0645\u0639\u0627\u0643 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0644\u062D\u0638\u0629.",
      w2: "\u0633\u0628\u0639 \u0623\u0644\u0648\u0627\u0646. \u0627\u0644\u0644\u0648\u0646 \u0628\u064A\u0645\u0634\u064A \u0639\u0644\u0649 \u0627\u0644\u0647\u064A\u0643\u0644 \u0648\u0627\u0644\u0632\u062C\u0627\u062C \u0648\u0627\u0644\u0644\u0645\u0639\u0629 \u0645\u0639 \u0628\u0639\u0636.",
      w3: "\u0623\u0631\u0628\u0639 \u0632\u0648\u0627\u064A\u0627 \u0628\u0636\u063A\u0637\u0629: \u0623\u0645\u0627\u0645\u064A\u060C \u062C\u0627\u0646\u0628\u064A\u060C \u062E\u0644\u0641\u064A\u060C \u0648\u0645\u0646 \u0641\u0648\u0642.",
      w4: "\u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0646\u0641\u0633 \u0627\u0644\u062D\u0643\u0627\u064A\u0629: \u0627\u0644\u0633\u062D\u0628 \u0627\u0644\u0623\u0641\u0642\u064A \u0628\u064A\u0644\u0641 \u0627\u0644\u0639\u0631\u0628\u064A\u0629\u060C \u0648\u0627\u0644\u0631\u0623\u0633\u064A \u0628\u064A\u0633\u0643\u0631\u0648\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",
      howT: "\u0625\u0632\u0627\u064A \u0627\u062A\u0639\u0645\u0644",
      howP: "\u0627\u0644\u0647\u064A\u0643\u0644 \u0648\u0627\u0644\u0632\u062C\u0627\u062C \u0648\u0627\u0644\u0639\u062C\u0644\u0627\u062A \u0643\u0644\u0647\u0645 \u0645\u062A\u0648\u0644\u0651\u062F\u064A\u0646 \u0628\u0627\u0644\u0643\u0648\u062F. \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0628\u062A\u062A\u063A\u064A\u0651\u0631 \u0639\u0644\u0649 \u0637\u0648\u0644\u0647\u0627\u060C \u0648\u0627\u0644\u0644\u0645\u0639\u0629 \u0648\u0627\u0644\u0627\u0646\u0639\u0643\u0627\u0633 \u0628\u064A\u062A\u062D\u0633\u0628\u0648\u0627 \u0644\u0643\u0644 \u0648\u062C\u0647 \u0644\u0648\u062D\u062F\u0647 \u062D\u0633\u0628 \u0627\u062A\u062C\u0627\u0647\u0647 \u0644\u0644\u0646\u0648\u0631. \u0645\u0641\u064A\u0634 \u0645\u0648\u062F\u064A\u0644 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u062C\u0627\u0647\u0632 \u0648\u0644\u0627 \u0645\u0643\u062A\u0628\u0629 \u0631\u0633\u0645\u060C \u0628\u0633 Canvas \u0648JavaScript.",
      note: "\u0645\u0634\u0631\u0648\u0639 \u062A\u062F\u0631\u064A\u0628\u064A \u0636\u0645\u0646 \u0628\u0648\u0631\u062A\u0641\u0648\u0644\u064A\u0648 \u0627\u0644\u062A\u0639\u0644\u0651\u0645\u060C \u0645\u0634 \u0639\u0645\u0644 \u0639\u0645\u064A\u0644. \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0628\u062A\u062A\u062D\u0641\u0638.",
      back: "\u0643\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"
    },
    en: {
      title: "Interactive car showroom \u2014 Esam Mohamed | \u0639\u0635\u0627\u0645 \u0645\u062D\u0645\u062F",
      langBtn: "\u0639\u0631\u0628\u064A",
      themeLabel: "Toggle theme",
      hint: "Drag to spin the car",
      canvasLabel: "A 3D car viewer. Drag with the mouse or your finger to spin the car, or use the arrow keys.",
      colours: "Colour",
      views: "Angle",
      auto: "Auto-spin",
      navAbout: "About",
      navCerts: "Certificates",
      navProjects: "Projects",
      navStack: "Stack",
      navContact: "Contact",
      eyebrow: "practice project \xB7 Canvas",
      h1: "Interactive car showroom",
      lead: "One car, centred on screen. Change its colour, spin it with your hand, and look at it from any angle as if you were standing in a showroom.",
      worksT: "What it does",
      w1: "Drag left or right and the car turns with you, live.",
      w2: "Seven colours. The paint carries across the body, the glass and the highlights together.",
      w3: "Four angles in one tap: front, side, rear, top.",
      w4: "On a phone it is the same: a sideways drag spins the car, a vertical one scrolls the page.",
      howT: "How it is built",
      howP: "The body, the glass and the wheels are all generated in code. The car sections change along its length, and the gloss and reflection are computed per face from its angle to the light. No pre-made 3D model and no drawing library: just Canvas and JavaScript.",
      note: "A practice project in a learning portfolio, not client work. Nothing is saved.",
      back: "All projects"
    }
  };
  var read = (key, fallback) => {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  };
  var write = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
    }
  };
  var lang = read("em_lang", "ar") === "en" ? "en" : "ar";
  var stage = document.getElementById("sr-stage");
  var canvas = document.getElementById("sr-canvas");
  var colourLabel = document.getElementById("sr-colour");
  var swatchRow = document.getElementById("sr-swatches");
  var viewRow = document.getElementById("sr-views");
  var langBtn = document.getElementById("sr-lang");
  var themeBtn = document.getElementById("sr-theme");
  var live = {
    yaw: 0.78,
    pitch: 0.1,
    goalYaw: 0.78,
    goalPitch: 0.1,
    auto: true,
    dragging: false,
    paint: 0,
    visible: true,
    view: "front"
  };
  var drag = { x: 0, y: 0, moved: 0 };
  var size = { w: 0, h: 0, dpr: 1 };
  var dirty = true;
  var ctx = canvas.getContext("2d");
  var swatches = PAINTS.map((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "showroom-swatch";
    button.style.background = `rgb(${Math.round(option.rgb[0] * 235)},${Math.round(option.rgb[1] * 235)},${Math.round(option.rgb[2] * 235)})`;
    button.setAttribute("aria-pressed", index === live.paint ? "true" : "false");
    const tick2 = document.createElement("span");
    tick2.className = "showroom-tick";
    tick2.setAttribute("aria-hidden", "true");
    button.appendChild(tick2);
    button.addEventListener("click", () => setPaint(index));
    swatchRow.appendChild(button);
    return button;
  });
  var viewButtons = VIEWS.map((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "showroom-view";
    button.dataset.view = option.id;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => pickView(option.id));
    viewRow.appendChild(button);
    return button;
  });
  var autoButton = document.createElement("button");
  autoButton.type = "button";
  autoButton.className = "showroom-view showroom-spin";
  autoButton.setAttribute("aria-pressed", "true");
  autoButton.addEventListener("click", () => {
    live.auto = !live.auto;
    setAutoState();
  });
  viewRow.appendChild(autoButton);
  function setPaint(index) {
    live.paint = index;
    dirty = true;
    swatches.forEach((button, i) => button.setAttribute("aria-pressed", i === index ? "true" : "false"));
    colourLabel.textContent = NAMES[lang][index];
  }
  function setAutoState() {
    autoButton.setAttribute("aria-pressed", live.auto ? "true" : "false");
    if (live.auto) {
      viewButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
      live.view = "";
    }
  }
  function pickView(id) {
    const found = VIEWS.find((item) => item.id === id);
    if (!found) return;
    live.auto = false;
    live.goalYaw = found.yaw;
    live.goalPitch = found.pitch;
    live.view = id;
    setAutoState();
    viewButtons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.view === id ? "true" : "false"));
  }
  function draw() {
    if (!ctx) return;
    dirty = false;
    drawScene(ctx, size.w, size.h, size.dpr, { yaw: live.yaw, pitch: live.pitch, paint: PAINTS[live.paint].rgb });
  }
  function resize() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(240, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));
    size.w = w;
    size.h = h;
    size.dpr = dpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    dirty = true;
    draw();
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(
    (entries) => {
      for (const entry of entries) live.visible = entry.isIntersecting;
    },
    { threshold: 0.15 }
  ).observe(stage);
  resize();
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (still.matches) {
    live.auto = false;
    setAutoState();
  }
  var tick = () => {
    window.requestAnimationFrame(tick);
    if (!live.visible) return;
    if (live.auto && !live.dragging) live.goalYaw += 42e-4;
    const dy = live.goalYaw - live.yaw;
    const dp = live.goalPitch - live.pitch;
    const moving = Math.abs(dy) > 4e-4 || Math.abs(dp) > 4e-4;
    if (moving) {
      live.yaw += dy * 0.12;
      live.pitch += dp * 0.12;
    }
    if (!moving && !dirty) return;
    draw();
  };
  window.requestAnimationFrame(tick);
  canvas.addEventListener("pointerdown", (event) => {
    live.dragging = true;
    live.auto = false;
    setAutoState();
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.moved = 0;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!live.dragging) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    live.goalYaw -= dx * 85e-4;
    live.goalPitch = Math.min(0.95, Math.max(0.02, live.goalPitch + dy * 4e-3));
  });
  var release = () => {
    live.dragging = false;
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("keydown", (event) => {
    const step = 0.14;
    if (event.key === "ArrowLeft") {
      live.auto = false;
      setAutoState();
      live.goalYaw += step;
    } else if (event.key === "ArrowRight") {
      live.auto = false;
      setAutoState();
      live.goalYaw -= step;
    } else if (event.key === "ArrowUp") {
      live.goalPitch = Math.min(0.95, live.goalPitch + 0.1);
    } else if (event.key === "ArrowDown") {
      live.goalPitch = Math.max(0.02, live.goalPitch - 0.1);
    } else {
      return;
    }
    event.preventDefault();
    dirty = true;
  });
  function applyLang() {
    const copy = COPY[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = copy.title;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      const value = copy[key];
      if (typeof value === "string") node.textContent = value;
    });
    langBtn.textContent = copy.langBtn;
    themeBtn.setAttribute("aria-label", copy.themeLabel);
    canvas.setAttribute("aria-label", copy.canvasLabel);
    swatchRow.setAttribute("aria-label", copy.colours);
    viewRow.setAttribute("aria-label", copy.views);
    swatches.forEach((button, i) => {
      button.setAttribute("aria-label", NAMES[lang][i]);
      button.title = NAMES[lang][i];
    });
    viewButtons.forEach((button, i) => {
      button.textContent = VIEWS[i][lang];
    });
    autoButton.textContent = copy.auto;
    colourLabel.textContent = NAMES[lang][live.paint];
  }
  langBtn.addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    write("em_lang", lang);
    applyLang();
  });
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    write("em_theme", next);
  });
  applyLang();
  setPaint(live.paint);
  pickView("front");
})();
