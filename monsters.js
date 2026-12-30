"use strict";
const wave = (t, n, k = 1) => Math.sin(t * n) * k;
const SPEC = {
  /* 大嘴怪：什么都想吃 */
  wala: {
    id: 0,
    file: "m1.bin",
    dt: [1.7, 1.7, 1.7, 0.1],
    name: "大嘴怪·哇啦啦",
    short: "哇啦啦",
    theme: "dusk",
    scale: 1,
    voice: "wa",
    talk: "哇啦……哇啦啦……",
    h: 3.3,
    idle(t, m) {
      const s = wave(t, 2.1), c = Math.cos(t * 1.05), w = 1 - m.dizzy, o = {};
      for (let i = 0; i < 6; i++) o["t" + i] = [wave(t - i * 0.24, 2.1, 0.05), wave(t - i * 0.23, 2.4, 0.13), 0];
      return Object.assign(o, { body: [s * 0.018, c * 0.05 * w, c * 0.02 * w], "body:p": [0, s * 0.022 - 0.01, 0], head: [-m.mouth * 0.62 - 0.02 + s * 0.012, c * 0.06, 0], shL: [-0.12 + s * 0.09, 0, 0.05 + c * 0.07], shR: [-0.12 - s * 0.09, 0, -0.05 + c * 0.07], haL: [s * 0.15, 0, 0], haR: [-s * 0.15, 0, 0], tong: [-0.05 - m.mouth * 0.1 + s * 0.04, c * 0.1, 0] });
    },
    mouth: (m) => m.at("head", 0, 0.02, 1.35),
    top: (m) => m.at("head", 0, 1, 0.9),
    belly: (m) => m.at("body", -0.1, 1.3, 1.05),
    dz: ["head", 1.35, 0.9, 0.85],
    tick(m) {
      const j = clamp(m.jv * 0.02, -0.3, 0.3);
      for (const g of m.gl_) {
        if (g.on < 0.02) continue;
        const t = m.t * g.sp, x = Math.cos(t + g.a) * 0.4 * g.r, y = 1.1 + Math.sin(t * 1.3 + g.b) * 0.38 * g.r + j * 0.3, z = 0.88 + Math.sin(t * 0.8 + g.a * 2) * 0.13;
        E.immediate.push({ p: m.at("body", x, y, z), s: g.s * m.r.sx * m.scale * g.on, c: [1, 1, 1], a: 1, img: g.g, add: 0, rot: Math.sin(t * 1.7 + g.b) * 0.5 });
      }
      if (m.glow > 0) E.immediate.push({ p: m.at("body", 0, 1.13, 0.7), s: 0.8 * m.scale, c: [0.75, 0.35, 1], a: 0.22 * m.glow });
    },
    part(m, p, S) {
      if (p.mat === 9) {
        if (m.cry < 0.02) return null;
        const s = m.cry, c = { bcry: [0, 1.35, -0.8], hcry: [0, 0.7, 0.55], tcry: [0, 0, -0.2] }[p.n];
        return M4.trs(S, c[0] * (1 - s), c[1] * (1 - s), c[2] * (1 - s), 0, 0, 0, s, s, s);
      }
      if (p.n === "bteeth") {
        const k = smooth(0.1, 0.34, m.mouth);
        return k < 0.02 ? null : M4.trs(S, 0, 2.08 * (1 - k), 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "hteeth") {
        const k = 1 - smooth(0, 0.4, m.mouth);
        return M4.trs(S, 0, 0, 0.075 * k, 0, 0, 0, 1, 1, 1);
      }
      if (p.n === "stem" || p.n === "petal" || p.n === "fcent") return m.grow(S, 0, 0.82, 0.86);
    }
  },
  /* 冰棍怪：怕热，走路一蹦一蹦 */
  dong: {
    id: 1,
    file: "m2.bin",
    name: "冰棍怪·冻冻",
    short: "冻冻",
    theme: "snow",
    scale: 1,
    voice: "do",
    talk: "冻……冻……冻……",
    h: 3.4,
    lid: [0.1, 0.42, 0.92],
    ia: [0.62, 0.92, 1],
    ib: [0.1, 0.38, 0.95],
    idle(t, m) {
      const s = wave(t, 2.6), c = wave(t, 1.3), w = 1 - m.dizzy;
      return { body: [s * 0.012, c * 0.07 * w, c * 0.035 * w], "body:p": [0, Math.abs(wave(t, 2.6)) * 0.05, 0], shL: [-0.35 + s * 0.18, 0, 0.1 + c * 0.1], shR: [-0.35 - s * 0.18, 0, -0.1 + c * 0.1], haL: [-0.3 + s * 0.3, 0, 0], haR: [-0.3 - s * 0.3, 0, 0] };
    },
    mouth: (m) => m.at("body", 0, 0.95, 0.8),
    top: (m) => m.at("body", 0, 2.95, 0.2),
    belly: (m) => m.at("body", -0.1, 1, 0.75),
    dz: ["body", 3.15, 0, 0.95],
    tick(m, dt) {
      if (!m.good && Math.random() < dt * 7) E.spawn({ p: m.at("body", rand(-1, 1), rand(0.4, 2.6), rand(-0.5, 0.8)), v: [rand(-0.3, 0.3), rand(-0.5, 0.1), rand(0.1, 0.5)], img: 11, s: rand(0.04, 0.09), life: rand(0.8, 1.6), c: [0.85, 0.95, 1], add: 0.4, vr: rand(-2, 2) });
      if (Math.random() < dt * (1.5 + m.melt * 40)) {
        const x = rand(-0.9, 0.9);
        E.spawn({ p: m.at("body", x, 0.05, 0.35), v: [0, -0.1, 0], g: 6, img: 10, s: rand(0.05, 0.08) + m.melt * 0.05, life: 0.7, c: x > 0 ? [1, 0.45, 0.68] : [1, 0.55, 0.75], add: 0, fade: () => 1 });
      }
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.22 + m.mouth * 1.05;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return m.good || m.sleep ? M4.trs(S, 0, 5.56 + 0.1, 0.02, 0, 0, 0, 1, -1, 1) : M4.trs(S, 0, (0.34 - m.ang) * 0.3, 0, 0, 0, 0, 1, 1, 1);
      if (p.n === "scarf2") return m.good ? m.flower < 0.02 ? null : M4.trs(S, 0, 0, 0, 0, 0, 0, 0.9 + 0.1 * m.flower, 1, 0.9 + 0.1 * m.flower) : null;
      if (p.n === "stem" || p.n === "petal" || p.n === "fcent") return m.grow(S, -0.28, 2.6, 0);
    }
  },
  /* 火山怪：又重又慢，一生气就喷火 */
  hong: {
    id: 2,
    file: "m3.bin",
    dt: [0.75, 0.75, 0.75, 0.6],
    name: "火山怪·轰隆隆",
    short: "轰隆隆",
    theme: "lava",
    scale: 1,
    voice: "ho",
    talk: "轰……隆隆……",
    h: 3.5,
    lid: [0.3, 0.16, 0.36],
    ia: [1, 0.9, 0.3],
    ib: [1, 0.3, 0.02],
    idle(t, m) {
      const s = wave(t, 1.6), c = wave(t, 0.8), w = 1 - m.dizzy;
      return { body: [s * 0.02, c * 0.06 * w, c * 0.025 * w], "body:p": [0, s * 0.025, 0], shL: [s * 0.08, 0, c * 0.06], shR: [-s * 0.08, 0, c * 0.06], haL: [s * 0.12, 0, 0.05], haR: [-s * 0.12, 0, -0.05] };
    },
    mouth: (m) => m.at("body", 0, 1.36, 1.25),
    top: (m) => m.at("body", 0, 3.25, 0),
    belly: (m) => m.at("body", -0.1, 1.3, 1.2),
    dz: ["body", 3.5, 0, 1],
    tick(m, dt) {
      if (m.good) {
        return;
      }
      const k = m.erupt || 0, p = m.at("body", rand(-0.25, 0.25), 3.1, rand(-0.25, 0.25));
      if (Math.random() < dt * 6 * (1 - m.wet)) E.spawn({ p, v: [rand(-0.2, 0.2), rand(0.7, 1.3), 0], img: 4, s: 0.22, s2: rand(0.5, 0.9), life: rand(1.4, 2.4), c: m.wet > 0.5 ? [0.9, 0.92, 0.96] : [0.42, 0.32, 0.4], a: 0.5, add: 0, vr: rand(-1, 1), rot: rand(6) });
      if (Math.random() < dt * (4 + k * 90) * (1 - m.wet)) E.spawn({ p: [...p], v: [rand(-1, 1) * (0.5 + k), rand(1.5, 3) + k * 3.2, rand(-1, 1) * (0.5 + k)], g: 5, img: pick([0, 9, 9]), s: rand(0.06, 0.14) + k * 0.13, life: rand(0.5, 1.1), c: pick([[1, 0.55, 0.12], [1, 0.78, 0.25], [1, 0.35, 0.08]]), add: 0.8 });
      if (m.wet < 0.5) E.immediate.push({ p: m.at("body", 0, 3.12, 0.05), s: 0.85 + 0.1 * Math.sin(m.t * 5) + k * 0.5, c: [1, 0.42, 0.1], a: 0.5 });
    },
    part(m, p, S) {
      if (p.n === "lava") return m.good ? null : void 0;
      if (p.n === "gum") {
        const k = 0.45 + m.mouth * 0.75;
        return M4.trs(S, 0, 1.36 * (1 - k), 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "moss" || p.n === "flow" || p.n === "flowc") {
        if (m.flower < 0.02) return null;
        const k = m.flower;
        return M4.trs(S, 0, 3 * (1 - k), 0, 0, 0, 0, k, k, k);
      }
      if (p.n === "brow") return m.good || m.sleep ? M4.trs(S, 0, 4.86 + 0.1, 0, 0, 0, 0, 1, -1, 1) : M4.trs(S, 0, (0.34 - m.ang) * 0.28, 0, 0, 0, 0, 1, 1, 1);
    },
    emi: (m, p) => p.mat === 15 ? (0.85 + 0.25 * Math.sin(m.t * 3.3 + p.io) + (m.erupt || 0) * 0.8 + m.mouth * 0.4) * (1 - m.wet * 0.8) : 1,
    tint: (m, p) => m.good && p.mat === 16 ? [0.2, 0.34, 0.14, 0.22] : m.wet > 0.02 && p.mat === 15 ? [0.16, 0.1, 0.16, m.wet * 0.85] : null
  },
  /* 章鱼怪：会飞，会吐泡泡 */
  bobo: {
    id: 3,
    file: "m4.bin",
    dt: [1.5, 1.5, 1.5, 0.08],
    name: "章鱼怪·啵啵",
    short: "啵啵",
    theme: "night",
    scale: 1,
    voice: "bo",
    talk: "啵……呜……啵……",
    h: 3.9,
    hover: 0.42,
    lid: [0.08, 0.55, 0.66],
    ia: [0.55, 1, 0.85],
    ib: [0.02, 0.52, 0.55],
    legs: false,
    idle(t, m) {
      var _a;
      const o = {}, s = wave(t, 1.9), c = wave(t, 0.95), w = 1 - m.dizzy, f = (_a = m.flap) != null ? _a : 1;
      o.body = [s * 0.03, c * 0.1 * w, c * 0.06 * w];
      o["body:p"] = [0, s * 0.16, 0];
      o.fiL = [0, wave(t, 6.2, 0.22 * f), wave(t, 6.2, 0.55 * f)];
      o.fiR = [0, wave(t, 6.2, -0.22 * f), wave(t, 6.2, -0.55 * f)];
      o.mou = [s * 0.08, c * 0.1, 0];
      for (let k = 0; k < 6; k++) for (let i = 0; i < 5; i++) {
        const q = t * 2.6 + k * 1.05 - i * 0.75;
        o["a" + k + i] = [Math.sin(q) * (0.06 + i * 0.045), 0, Math.cos(q * 0.8) * (0.03 + i * 0.04)];
      }
      return o;
    },
    mouth: (m) => m.at("mou", 0, -0.1, 0.55),
    top: (m) => m.at("body", 0, 3.7, 0.1),
    belly: (m) => m.at("body", -0.2, 2, 1),
    dz: ["body", 4, 0, 1],
    tick(m, dt) {
      if (Math.random() < dt * 2.2) {
        const p = m.at("mou", 0, -0.1, 0.5);
        E.spawn({ p, v: [rand(-0.3, 0.1), rand(0.3, 0.7), rand(0.1, 0.4)], img: 3, s: rand(0.05, 0.14), life: rand(1.2, 2.2), c: [0.8, 0.95, 1], a: 0.8, add: 0.3 });
      }
    },
    part(m, p, S) {
      if (p.n === "snout") {
        const k = 1 + m.mouth * 0.35;
        return M4.trs(S, 0, 0, 0, 0, 0, 0, k, k, 1 + m.mouth * 0.25);
      }
      if (p.n === "stem" || p.n === "petal" || p.n === "fcent") return m.grow(S, 0.02, 3.6, 0.06);
    }
  }
};
const SPECS = ["wala", "dong", "hong", "bobo"];
const SMOOTH = { brow: 1, nose: 1, mouth: 1, gum: 1, tong: 1 };
const NOHUE = { 10: 1, 11: 1, 12: 1 }, HUE8 = /* @__PURE__ */ new Set(["pot", "ling", "fang", "dang"]);
class Monster extends Actor {
  constructor(key) {
    super("mon_" + key);
    const s = this.sp = SPEC[key];
    this.key = key;
    if (s.pose && !this.m.posed) {
      this.m.posed = 1;
      for (const j in s.pose) this.m.joints[this.m.ix[j]].rot[0] += s.pose[j];
    }
    this.mouth = 0;
    this.mt = 0;
    this.lid = 0.3;
    this.lt = 0.3;
    this.ang = 0.32;
    this.at_ = 0.32;
    this.low = 0;
    this.lot = 0;
    this.gaze = [-0.2, 0];
    this.gt = [-0.2, 0];
    this.blink = 2;
    this.good = 0;
    this.cry = 1;
    this.flower = 0;
    this.glow = 0.8;
    this.talk = 0;
    this.dizzy = 0;
    this.k = 18;
    this.melt = 0;
    this.wet = 0;
    this.erupt = 0;
    this.tn = [0, 0, 0, 0];
    this.stage = 1;
    this.hov = 1;
    this.sleep = 0;
    this.lidTint = s.lid ? [...s.lid, 1] : null;
    const r = rng(9);
    this.gl_ = Array.from({ length: 15 }, (_, i) => ({ g: 16 + (i < 5 ? [0, 1, 2, 9, 12][i] : i < 10 ? 16 + [0, 1, 2, 4, 7][i - 5] : 26 + [0, 1, 2, 4, 7][i - 10]), a: r() * 6.28, b: r() * 6.28, r: 0.35 + r() * 0.65, s: 0.135 + r() * 0.04, sp: 0.5 + r() * 0.7, on: 1 }));
  }
  get left() {
    return this.gl_.filter((g) => g.on > 0.5);
  }
  reset() {
    Object.assign(this, { js: null, open: 1, good: 0, flower: 0, cry: 1, dizzy: 0, lt: 0.28, at_: 0.34, lot: 0, mt: 0, glow: 1, melt: 0, wet: 0, erupt: 0, scale: this.sp.scale, sleep: 0, hov: 1, talk: 0, vis: true, flash: [1, 1, 1, 0], tn: [0, 0, 0, 0], ry: -0.72 });
    this.stop();
    this.gt = [-0.25, -0.03];
    this.gl_.forEach((g) => g.on = 1);
    this.r = { x: 0, y: 0, z: 0, ry: 0, rx: 0, rz: 0, sx: 1, sy: 1 };
  }
  grow(S, x, y, z) {
    if (this.flower < 0.02) return null;
    const s = this.flower;
    return M4.trs(S, x * (1 - s), y * (1 - s), z * (1 - s), 0, 0, 0, s, s, s);
  }
  idle(t) {
    return this.sp.idle(t, this);
  }
  update(dt) {
    const sl = this.sleep;
    this.lid = damp(this.lid, sl ? 1 : this.lt, 12, dt);
    this.ang = damp(this.ang, this.at_, 9, dt);
    this.low = damp(this.low, sl ? 0.5 : this.lot, 10, dt);
    this.gaze[0] = damp(this.gaze[0], this.gt[0], 8, dt);
    this.gaze[1] = damp(this.gaze[1], this.gt[1], 8, dt);
    let m = this.mt;
    if (this.talk > 0) {
      this.talk -= dt;
      m = Math.max(m, 0.16 + 0.34 * Math.abs(Math.sin(this.t * 13) * Math.sin(this.t * 5.3 + 1)));
    }
    if (sl) m = 0.12 + 0.12 * Math.sin(this.t * 2.2);
    this.mouth = damp(this.mouth, m, 20, dt);
    this.blink -= dt;
    this.bl = this.blink < 0.13 && !sl ? 1 : 0;
    this.bl3 = this.blink > 0.28 && this.blink < 0.42 && !sl ? 1 : 0;
    if (this.blink < 0) this.blink = rand(1.5, 4);
    const y0 = this.pos[1];
    if (this.sp.hover) this.pos[1] = y0 + this.sp.hover * this.hov * this.scale;
    super.update(dt);
    this.pos[1] = y0;
    if (!this.vis) return;
    this.sp.tick(this, dt);
    if (this.dizzy > 0.05) {
      const d = this.sp.dz;
      for (let i = 0; i < 4; i++) {
        const a = this.t * 4 + i * 1.57;
        E.immediate.push({ p: this.at(d[0], Math.cos(a) * d[3], d[1] + Math.sin(a * 2) * 0.06, d[2] + Math.sin(a) * d[3]), s: 0.15 * this.dizzy, c: [1, 0.85, 0.3], a: 1, img: 2, add: 0, rot: a });
      }
    }
    if (sl && Math.random() < dt * 1.7) E.spawn({ p: this.sp.top(this), v: [0.35, 0.7, 0.2], img: 13, s: 0.1, s2: 0.3, life: 1.9, c: [0.75, 0.85, 1], add: 0, fade: (k) => k < 0.2 ? k * 5 : 1 - k * k });
  }
  partMat(p, mi, S) {
    if (p.n === "lid") {
      const a = lerp(-1.02, 0.12, clamp(this.lid)) + (this.bl ? 0.75 : 0) + (this.sleep ? 0.45 : 0);
      return M4.trs(S, 0, 0, 0, a, 0, p.jm >= 0 ? this.ang : 0, 1, 1, 1);
    }
    if (p.n === "lidlo") {
      if (this.low < 0.03 && !this.bl) return null;
      return M4.trs(S, 0, 0, 0, lerp(0.95, 0.22, this.bl ? 0.9 : this.low), 0, 0, 0.985, -0.985, 0.985);
    }
    return this.sp.part(this, p, S);
  }
  opts(p) {
    const o = super.opts(p);
    if (this.hue && !NOHUE[p.mat] && (p.mat !== 8 || HUE8.has(this.key)) && p.n !== "coin") o.hue = this.hue;
    if (this.sp.mt) {
      const q = this.sp.mt[p.n];
      if (q) o.mat = q;
      if (this.sp.dts && this.sp.dts[q]) o.dt = this.sp.dts[q];
    }
    if (this.sp.king && this.dark > 0.01 && p.mat !== 6 && p.mat !== 15) o.flash = [4e-3, 3e-3, 0.012, this.dark];
    if (p.mat === 11) {
      const d = this.dizzy > 0.4 ? [Math.sin(this.t * 9) * 0.3, Math.cos(this.t * 9) * 0.3] : this.gaze;
      o.gaze = [d[0], d[1], 1];
      o.ia = this.sp.ia;
      o.ib = this.sp.ib;
    }
    o.belly = this.key === "wala" ? this.glow : 0;
    if ((p.mat === 7 || p.mat === 16) && !SMOOTH[p.n] && !o.dt) o.dt = this.sp.dt;
    o.emi = this.sp.emi ? this.sp.emi(this, p) : 1 + 0.5 * Math.sin(this.t * 3);
    if (p.n === "stem") o.tint = [0.25, 0.72, 0.35, 1];
    else if (p.n === "lid" || p.n === "lidlo" || p.n === "lid3" || p.n === "lidlo3" || p.n === "rim") {
      if (this.lidTint) o.tint = this.lidTint;
    }
    const t = this.sp.tint && this.sp.tint(this, p);
    if (t) o.tint = t;
    if (this.tn[3] > 0.01 && p.mat !== 11) {
      const q = lin4(this.tn);
      o.tint = o.tint ? [...o.tint.slice(0, 3).map((v, i) => lerp(v, q[i], q[3])), Math.max(o.tint[3], q[3])] : q;
    }
    return o;
  }
  drawGlass() {
    if (!this.vis || !this.m.part.glass) return;
    const gl = E.gl, u = E.glass;
    E.useLight(u);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    E.drawPart(u, this.m.part.glass, this.w[1], { a: 1 });
    gl.depthMask(true);
    gl.disable(gl.BLEND);
  }
  // call mad laugh hurt sad joy: every monster only ever says its own name, each in its own voice; the little ones sound smaller
  say(kind, v = 1) {
    const t = performance.now();
    if (kind === "hurt" && t - (this.sv || 0) < 260) return;
    this.sv = t;
    Snd.play(this.sp.voice + "_" + (kind === "roar" ? "mad" : kind), Math.min(1.3, v * 1.25), (this.small ? 1.6 : this.sp.small ? 1.32 : 1) * rand(0.96, 1.05));
  }
  tween(c, a) {
    this.tn = [...c, 0];
    return G.tween(a, (k) => {
      this.tn = [...c, k];
    });
  }
}
const WALK = {
  wala: MA.walk,
  dong: (t) => {
    const b = t * 2 % 1, h = Math.sin(b * Math.PI);
    return { idle: 0.5, y: h * 0.42, sy: 1 + (h - 0.5) * 0.12, sx: 1 - (h - 0.5) * 0.07, rz: Math.sin(t * 6.2) * 0.07, shL: [-1 - h * 0.5, 0, 0.7], shR: [-1 - h * 0.5, 0, -0.7] };
  },
  hong: (t) => {
    const a = t * 3.6, s = Math.sin(a), c = Math.cos(a);
    return { idle: 0.5, rz: s * 0.09, "body:p": [0, Math.abs(c) * 0.1, 0], body: [0.1, s * 0.16, 0], "lgL:p": [0, Math.max(0, s) * 0.3, s * 0.12], "lgR:p": [0, Math.max(0, -s) * 0.3, -s * 0.12], shL: [-0.5 + s * 0.8, 0, 0.1], shR: [-0.5 - s * 0.8, 0, -0.1] };
  },
  bobo: (t) => ({ idle: 1.4, y: 0.5 + Math.sin(t * 2.2) * 0.28, rz: Math.sin(t * 2.2) * 0.1, rx: 0.12 })
};
