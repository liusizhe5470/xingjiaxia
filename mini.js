"use strict";
const lh = (h) => lin4(rgb01(h));
const MC = {
  huo: { e: [0.215, -0.17, 0.49, 0.175, 0.28], l: "#ff8a1e", b: [0.3, 0.17, "#a81a08"], f: [0.27, 0.16, "#c22a0c"], h: [0.86, -0.36, 0.3, "#ff7a1c"], i: [[0.45, 0.05, 0.02], [0.15, 0.01, 0.01]] },
  bing: { e: [0.235, -0.12, 0.53, 0.18, 0.12], l: "#4aa6f2", b: [0.29, 0.17, "#2a62c4"], f: [0.3, 0.12, "#2f6fd6"], h: [0.88, -0.42, 0.22, "#6fc4ff"], i: [[0.1, 0.45, 1], [0.02, 0.12, 0.55]] },
  feng: { e: [0.235, 0.27, 0.42, 0.165, 0.22], l: "#9ccdf6", b: [0.27, 0.16, "#4f93dc"], h: [0.88, -0.02, 0.22, "#d8f0ff"], y: 0.1, i: [[0.1, 0.55, 0.95], [0.02, 0.16, 0.5]] },
  hei: { e: [0.225, 0.2, 0.41, 0.19, 0.22], l: "#3a2a80", b: [0.3, 0.17, "#120a2c"], h: [0.8, -0.12, 0.3, "#33246e"], y: 0.16, i: [[1, 0.82, 0.12], [1, 0.42, 0.02]] },
  chan: { e: [0.225, 0.28, 0.47, 0.185, 0.22], l: "#ff8ab0", b: [0.29, 0.16, "#b02458"], f: [0.3, 0.16, "#c2325f"], h: [0.9, -0.22, 0.26, "#ff8fb4"], i: [[0.38, 0.16, 0.06], [0.12, 0.03, 0.01]] },
  shu: { e: [0.195, 0.24, 0.4, 0.165, 0.26], l: "#a8a2bc", b: [0.27, 0.14, "#4c4664"], f: [0.24, 0.18, "#ff9fb8"], h: [0.62, -0.42, 0.34, "#d6d0e2"], i: [[0.3, 0.1, 0.06], [0.08, 0.02, 0.02]] },
  wen: { e: [0.215, 0.26, 0.5, 0.2, 0.3], l: "#7a68d2", b: [0.31, 0.15, "#2a2070"], y: 0.62, i: [[1, 0.2, 0.16], [0.45, 0.01, 0.04]] },
  ni: { e: [0.225, 0.02, 0.49, 0.185, 0.2], l: "#9a6536", b: [0.29, 0.16, "#3c2210"], h: [0.9, -0.52, 0.3, "#8f5c30"], i: [[0.35, 0.55, 0.12], [0.08, 0.2, 0.03]] },
  shi: { e: [0.245, 0.04, 0.57, 0.17, 0.12], l: "#8b91aa", b: [0, 0, "#5b6079"], f: [0.32, 0.14, "#5b6079"], h: [0.98, -0.34, 0.24, "#9aa0b8"], i: [[1, 0.55, 0.1], [0.65, 0.18, 0.01]] },
  ku: { e: [0.225, -0.13, 0.49, 0.195, 0.22], l: "#4aa2f0", b: [0.31, 0.15, "#134a9c"], f: [0.26, 0.12, "#1a62cc"], h: [0.86, -0.42, 0.26, "#5ab6ff"], i: [[0.12, 0.3, 0.8], [0.02, 0.07, 0.35]] },
  nao: { e: [0.225, 0.3, 0.26, 0.185, 0.16], l: "#ff6a5c", b: [0.3, 0.17, "#7c1030"], f: [0.28, 0.06, "#8f1a34"], h: [0.88, -0.16, 0.2, "#ff7a6a"], i: [[1, 0.72, 0.1], [0.75, 0.25, 0.01]] },
  ke: { e: [0.215, 0.02, 0.69, 0.165, 0.2], l: "#5ab43c", b: [0.25, 0.13, "#2f7a2c"], i: [[0.2, 0.5, 0.16], [0.04, 0.18, 0.04]], lid0: 0.82 },
  hui: { e: [0.235, 0.12, 0.42, 0.185, 0.16], l: "#a4a8b8", b: [0.29, 0.16, "#4d5164"], f: [0.28, 0.1, "#6a6e82"], h: [0.86, -0.34, 0.22, "#b9bdca"], i: [[0.55, 0.58, 0.68], [0.18, 0.2, 0.28]] },
  qiu: { e: [0.225, 0.34, 0.53, 0.185, 0.2], l: "#ff6a94", b: [0.29, 0.16, "#a01440"], h: [0.86, 0.02, 0.24, "#ff86a8"], y: 0.34, i: [[0.2, 0.45, 0.9], [0.03, 0.12, 0.45]] },
  tou: { e: [0.195, 0.03, 0.43, 0.15, 0.2], l: "#2a3152", b: [0.24, 0.13, "#1a2038"], f: [0.25, 0.14, "#7a4a2c"], h: [0.78, -0.38, 0.3, "#f6b98a"], i: [[0.38, 0.2, 0.06], [0.12, 0.04, 0.01]] },
  cao: { e: [0.215, -0.24, 0.43, 0.175, 0.2], l: "#58b03e", b: [0.28, 0.15, "#1f5a26"], f: [0.26, 0.1, "#8a5a34"], h: [0.8, -0.46, 0.3, "#6cc04a"], i: [[0.7, 0.35, 0.05], [0.3, 0.08, 0.01]] },
  xiang: { e: [0.255, 0.245, 0.43, 0.165, 0.1], l: "#b06a34", b: [0.26, 0.16, "#5e2f14"], f: [0.42, 0.12, "#ffc53d"], i: [[1, 0.62, 0.1], [0.7, 0.2, 0.01]] },
  meng: { e: [0.235, -0.17, 0.49, 0.205, 0.18], l: "#b98af0", b: [0.32, 0.15, "#5a2a9c"], f: [0.3, 0.2, "#6a35b0"], h: [0.86, -0.42, 0.28, "#c79bff"], i: [[0.2, 0.6, 0.9], [0.05, 0.15, 0.5]], odd: 1 }
};
const MS0 = 0.6;
class Mini {
  constructor(k, o = {}) {
    var _a, _b;
    const c = MC[k];
    Object.assign(this, { k, c, pos: [0, 0, 0], ry: -1, s: 1, x: 0, y: 0, z: 0, rx: 0, rz: 0, ry2: 0, sx: 1, sy: 1, vis: true, t: Math.random() * 9, jig: 0, jv: 0, lid: (_a = c.lid0) != null ? _a : 0.2, lt: (_b = c.lid0) != null ? _b : 0.2, blink: rand(1, 4), gz: [0, 0], gt: [0, 0], ang: 0.34, at_: 0.34, walk: 0, ph: 0, hl: [0, 0, 0, 0], hr: [0, 0, 0, 0], flash: [1, 1, 1, 0], tn: [0, 0, 0, 0], open: 0.06, flap: 1, dead: false, emi: 1 }, o);
    this.pos = [...this.pos];
    this.w = new Float32Array(16);
    this.solve();
  }
  bump(v) {
    this.jv += v;
  }
  update(dt) {
    this.t += dt;
    const c = this.c;
    this.blink -= dt;
    if (this.blink < 0) this.blink = rand(1.6, 4.5);
    this.lid = damp(this.lid, this.lt, 12, dt);
    this.ang = damp(this.ang, this.at_, 10, dt);
    for (const i of [0, 1]) this.gz[i] = damp(this.gz[i], this.gt[i], 8, dt);
    this.jv += (-this.jig * 260 - this.jv * 11) * dt;
    this.jig += this.jv * dt;
    if (this.walk) this.ph += dt * this.walk;
    this.solve();
  }
  solve() {
    const c = this.c, j = clamp(this.jig, -0.35, 0.4), s = this.s * MS0, b = this.walk ? Math.abs(Math.sin(this.ph)) * 0.1 : 0, h = c.y ? c.y + Math.sin(this.t * 2.3) * 0.07 : 0, br = 1 + Math.sin(this.t * 3.1) * 0.018;
    M4.trs(this.w, this.pos[0] + this.x, this.pos[1] + this.y + (0.95 + h + b) * s * this.sy, this.pos[2] + this.z, this.rx, this.ry + this.ry2, this.rz + (this.walk ? Math.sin(this.ph) * 0.07 : 0), s * this.sx * (1 - j * 0.5) / br, s * this.sy * (1 + j) * br, s * this.sx * (1 - j * 0.5) / br);
  }
  at(x = 0, y = 0, z = 0) {
    return M4.pt(this.w, x, y, z);
  }
  get head() {
    return this.at(0, 1.05, 0);
  }
  get mid() {
    return this.at(0, -0.1, 0.3);
  }
  // 打它的东西停在这里，不会被它挡住
  get front() {
    const p = this.at(0, -0.05, 0);
    return [p[0] - 0.35 * this.s, p[1], p[2] + 0.62 * this.s];
  }
  draw(u) {
    if (!this.vis || this.s < 0.02) return;
    const P = E.models.mini && E.models.mini.part;
    if (!P) return;
    const c = this.c, depth = u === E.depth, F = Mini.F, S = Mini.S, W = this.w, f = E.soft && this.flash[3] ? [this.flash[0], this.flash[1], this.flash[2], this.flash[3] * 0.4] : this.flash, tn = this.tn[3] > 0.01 ? lin4(this.tn) : null, o = depth ? void 0 : { flash: f, emi: this.emi }, put = (n, ...a) => {
      M4.trs(S, ...a);
      M4.mul(F, W, S);
      E.drawPart(u, P[n], F, o);
    };
    if (o && tn) o.tint = tn;
    E.drawPart(u, P[this.k], W, o);
    if (this.k === "xiang") {
      const a = this.open, y = -0.1, z = -0.46;
      put("xiang2", 0, y - Math.sin(-a) * z * -1 + (1 - Math.cos(a)) * 0, z - Math.cos(a) * z, -a, 0, 0);
    }
    if (this.k === "wen") for (const m of [-1, 1]) {
      const a = Math.sin(this.t * 46) * 0.55 * this.flap;
      put("wing", m * 0.16, 0.1, -0.16, -0.35, m * 0.25, -m * (0.75 + a), 1, 1, 1);
    }
    if (depth && this.lite) return;
    if (depth) {
      if (c.f) for (const m of [-1, 1]) put("shoe", m * c.f[0], -0.8, c.f[1], 0, m * 0.12, 0, 0.25, 0.25, 0.25);
      return;
    }
    const [ex, ey, ez, er, ew] = c.e, up = this.k === "xiang" ? this.open : 0, bl = this.blink < 0.13 ? 1 : 0;
    for (const m of [-1, 1]) {
      const d = c.odd ? m : 0, y = ey + (up ? Math.sin(up) * 0.9 : 0), z = ez - (up ? (1 - Math.cos(up)) * 0.9 : 0), r = er * (c.odd && m > 0 ? 0.86 : 1);
      o.tint = tn;
      o.gaze = [this.gz[0] + d * 0.22, this.gz[1] + d * 0.1, 1];
      o.ia = c.i[0];
      o.ib = c.i[1];
      put("eye", m * ex, y, z, -up, m * (ew || 0), 0, r, r, r);
      if (!this.lite || bl || this.lid > 0.5) {
        o.tint = tn && tn[3] > 0.6 ? tn : lh_(c.l);
        const L = bl ? 1 : this.lid;
        put("lid", m * ex, y, z, lerp(-1.05, 0.3, L) - up, m * (ew || 0), m * this.ang * 0.9, r, r, r);
      }
      if (c.b[1]) {
        o.tint = tn && tn[3] > 0.6 ? tn : lh_(c.b[2]);
        put("brow", m * ex * 1.06, y + c.b[0] - Math.max(0, this.ang) * 0.1, z + er * 0.42, -0.1 - up, m * (ew || 0), m * this.ang, c.b[1], c.b[1], c.b[1]);
      }
    }
    if (this.lite) return;
    if (c.f) {
      o.tint = tn && tn[3] > 0.6 ? tn : lh_(c.f[2]);
      for (const m of [-1, 1]) {
        const a = this.walk ? Math.sin(this.ph + (m > 0 ? 0 : Math.PI)) : 0;
        put("shoe", m * c.f[0], -0.8 + Math.max(0, a) * 0.16, c.f[1] + (this.walk ? Math.cos(this.ph + (m > 0 ? 0 : Math.PI)) * 0.2 : 0), -a * 0.3, m * 0.12, 0, 0.25, 0.25, 0.25);
      }
    }
    if (c.h) {
      o.tint = tn && tn[3] > 0.6 ? tn : lh_(c.h[3]);
      for (const m of [-1, 1]) {
        const q = m > 0 ? this.hl : this.hr, k = this.walk ? Math.sin(this.ph + (m > 0 ? Math.PI : 0)) * 0.14 : Math.sin(this.t * 2.6 + m) * 0.035;
        put("paw", m * (c.h[0] + q[0]), c.h[1] + q[1] + (this.walk ? 0 : k), c.h[2] + q[2] + (this.walk ? k : 0), q[3] || 0, 0, m * 0.25, 0.235 * -m, 0.235, 0.235);
      }
    }
  }
  drawGlass() {
  }
}
Mini.F = new Float32Array(16);
Mini.S = new Float32Array(16);
const LHC = {}, lh_ = (h) => LHC[h] || (LHC[h] = lh(h));
