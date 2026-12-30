"use strict";
const KX = 3.35, KZ = -2.3;
const kEye = (m, p, S) => {
  if (p.n === "slit") {
    if (m.good || m.sleep) return null;
    const k = (m.bl ? 0.12 : 1) * (1 - 0.45 * m.lid * (m.dizzy ? 1 : 0)) * (1 + 0.22 * Math.max(0, m.at_ - 0.5));
    return M4.trs(S, 0, 0, 0, 0, 0, 0, 1, k, 1);
  }
  if (p.n === "arc") return m.good || m.sleep ? void 0 : null;
  if (p.n === "stem" || p.n === "petal" || p.n === "fcent") return m.grow(S, ...FLW[m.key]);
};
const FLW = { yan: [0, 0.84, 0], niu: [0, 0.92, 0.1], sha: [0, 0.86, 0.6], long: [0, 0.88, 0.2], qiao: [0, 0.96, 0], hei: [0, 1.2, 0], mam: [0, 1.2, 0.1], jix: [0, 1.04, 0], fei: [0, 0.6, -0.06] };
const kGlow = (m, c, s = 0.62, a = 0.42) => {
  if (m.good || m.sleep || m.bl) return;
  const f = m.dark ? 1.35 : 1;
  for (const j of ["eyL", "eyR"]) E.immediate.push({ p: m.at(j, 0, 0, 0.12), s: s * m.scale * f * (1 + 0.1 * Math.sin(m.t * 3.1)), c, a: a * f });
};
const kPuff = (p, v, c, s, o = {}) => E.spawn(Object.assign({ p, v, img: 4, s, s2: s * 2.6, life: rand(0.7, 1.3), c, a: 0.55, add: 0, vr: rand(-1, 1), rot: rand(6) }, o));
const KSP = (id, o) => Object.assign({ id: 17 + id, king: 1, file: "k" + (id + 1) + ".bin", theme: "dusk", lid: [0.2, 0.2, 0.2], ia: [1, 1, 1], ib: [1, 1, 1], voice: "k" + (id + 1), dt: [0.8, 0.8, 0.8, 0.1], wd: 1.5, thr: ["boulder"], gst: [9, [1, 0.5, 0.2]], shs: ["#ffd98a", "#ff7a2a", "#7a2a1a", "#2a1a2a"], shc: [[1, 0.5, 0.2], [1, 0.8, 0.4], [0.4, 0.3, 0.4]], part: kEye }, o);
Object.assign(SPEC, {
  yan: KSP(0, {
    name: "熔岩巨人",
    short: "熔岩巨人",
    scale: 1.42,
    h: 6.4,
    dt: [0.9, 0.9, 0.9, 0.4],
    talk: "吼……轰隆隆……",
    idle(t, m) {
      const s = wave(t, 1.25), c = wave(t, 0.62), w = 1 - m.dizzy, j = m.mouth;
      return { body: [s * 0.025, c * 0.05 * w, c * 0.025 * w], "body:p": [0, s * 0.035, 0], head: [-j * 0.2 - s * 0.015, -c * 0.07, 0], jaw: [j * 0.62, 0, 0], shL: [s * 0.05, 0, 0.03 + s * 0.035], shR: [-s * 0.05, 0, -0.03 - s * 0.035], haL: [-0.05 + s * 0.05, 0, 0], haR: [-0.05 - s * 0.05, 0, 0] };
    },
    mouth: (m) => m.at("head", 0, -0.22, 0.95),
    top: (m) => m.at("head", 0, 0.95, 0),
    belly: (m) => m.at("body", 0, 1.06, 1.15),
    dz: ["head", 1.35, 0, 1.3],
    tick(m, dt) {
      kGlow(m, [1, 0.72, 0.25]);
      if (m.good) return;
      if (Math.random() < dt * 9) {
        const p = m.at("body", rand(-1.3, 1.3), rand(0.4, 2.6), rand(-0.4, 1));
        E.spawn({ p, v: [rand(-0.3, 0.3), rand(0.9, 2), 0], img: pick([0, 9]), s: rand(0.05, 0.13), s2: 0.02, life: rand(0.7, 1.5), c: pick([[1, 0.5, 0.12], [1, 0.75, 0.25]]), add: 0.8 });
      }
      if (Math.random() < dt * 3) kPuff(m.at("shL", 0.3, 0.7, 0), [0, 0.9, 0], [0.32, 0.24, 0.3], 0.3);
      E.immediate.push({ p: m.at("body", 0, 1.06, 1), s: (1.5 + 0.25 * Math.sin(m.t * 2.5) + m.mouth * 0.6) * m.scale, c: [1, 0.45, 0.1], a: 0.42 });
    },
    emi: (m, p) => p.mat === 15 ? 0.72 + 0.3 * Math.sin(m.t * 2.5) + m.mouth * 0.5 + (m.erupt || 0) : 1
  }),
  niu: KSP(1, {
    name: "铁甲蛮牛",
    short: "铁甲蛮牛",
    scale: 1.72,
    h: 6,
    dt: [1.4, 1.4, 1.4, 0.1],
    talk: "哞……哼……",
    shs: ["#e6ecf6", "#8a93a8", "#d59a3a", "#2a181c"],
    shc: [[0.8, 0.85, 0.95], [1, 0.75, 0.3], [0.5, 0.3, 0.25]],
    gst: [4, [0.95, 0.92, 0.9]],
    idle(t, m) {
      const s = wave(t, 1.5), c = wave(t, 0.75), w = 1 - m.dizzy, j = m.mouth, q = Math.max(0, Math.sin(t * 0.55) - 0.72) * 3.4, f = Math.max(0, Math.sin(t * 7)) * q;
      return { body: [s * 0.018, c * 0.03 * w, c * 0.015 * w], "body:p": [0, s * 0.03, 0], head: [-j * 0.22 + s * 0.03 + q * 0.1, c * 0.1, c * 0.02], jaw: [j * 0.55, 0, 0], shR: [f * 0.55, 0, 0], haR: [f * -0.95, 0, 0], tl1: [0, wave(t, 2.1, 0.35), 0], tl2: [wave(t, 1.3, 0.15), wave(t - 0.4, 2.1, 0.5), 0] };
    },
    mouth: (m) => m.at("head", 0, -0.4, 1.05),
    top: (m) => m.at("head", 0, 1, 0.3),
    belly: (m) => m.at("body", 0, 0.25, 1.9),
    dz: ["head", 1.6, 0, 1.2],
    tick(m, dt) {
      kGlow(m, [1, 0.35, 0.15]);
      if (m.good) return;
      const q = m.t % 2.6;
      if (q < 0.55 && Math.random() < dt * 34) for (const x of [-0.2, 0.2]) {
        const p = m.at("head", x, -0.18, 1.18), z = m.at("head", x * 1.5, -0.45, 2.2);
        E.spawn({ p, v: [(z[0] - p[0]) * 1.8, (z[1] - p[1]) * 1.8, (z[2] - p[2]) * 1.8], img: 4, s: 0.12 * m.scale, s2: 0.55 * m.scale, life: 0.7, c: [0.95, 0.92, 0.95], a: 0.5, add: 0, drag: 1.5, vr: 1 });
      }
      if (Math.sin(m.t * 0.55) > 0.8 && Math.random() < dt * 14) FX.puff(m.at("haR", 0, -0.9, 0.2).map((v, i) => i === 1 ? 0.05 : v), 1, { s: 0.9 });
    }
  }),
  sha: KSP(2, {
    name: "深海巨鲨",
    short: "深海巨鲨",
    scale: 1.62,
    h: 6.6,
    legs: false,
    dt: [1, 1, 1, 0.06],
    talk: "嘶……哗啦啦……",
    hover: 0.1,
    shs: ["#e8f8ff", "#5ad0ff", "#2f6796", "#10203f"],
    shc: [[0.5, 0.85, 1], [0.9, 0.98, 1], [0.2, 0.5, 0.8]],
    gst: [3, [0.8, 0.95, 1]],
    idle(t, m) {
      const s = wave(t, 1.3), c = wave(t, 0.65), w = 1 - m.dizzy, j = m.mouth, f = m.fast ? 2.4 : 1;
      return { body: [s * 0.03 - 0.04, c * 0.09 * w, c * 0.05 * w], "body:p": [0, s * 0.12, 0], head: [-j * 0.26, wave(t - 0.2, 0.65, 0.06) - c * 0.05, 0], jaw: [0.06 + j * 0.72, 0, 0], shL: [s * 0.1, 0, wave(t, 1.3, 0.16)], shR: [s * 0.1, 0, wave(t, 1.3, -0.16)], haL: [0, 0, wave(t - 0.5, 1.3, 0.22)], haR: [0, 0, wave(t - 0.5, 1.3, -0.22)], tl1: [0, wave(t, 2.1 * f, 0.26), 0], tl2: [0, wave(t - 0.45, 2.1 * f, 0.44), 0], anc: [wave(t, 1.1, 0.12), 0, wave(t, 1.45, 0.16)] };
    },
    mouth: (m) => m.at("head", 0, -0.25, 1.75),
    top: (m) => m.at("body", 0, 1.7, 0.6),
    belly: (m) => m.at("body", 0, -0.1, 1.9),
    dz: ["head", 1.6, 0.4, 1.3],
    tick(m, dt) {
      kGlow(m, [0.35, 0.9, 1]);
      if (m.good) return;
      if (Math.random() < dt * 7) E.spawn({ p: m.at("head", rand(-0.7, 0.7), rand(-0.7, 0.1), 1.6), v: [rand(-0.3, 0.3), rand(0.7, 1.5), 0], img: 3, s: rand(0.05, 0.2), life: rand(1, 2), c: [0.75, 0.95, 1], a: 0.8, add: 0.3 });
    },
    emi: (m, p) => p.n === "glow" ? 0.7 + 0.5 * Math.sin(m.t * 3) : 1
  }),
  long: KSP(3, {
    name: "霸王龙",
    short: "霸王龙",
    scale: 1.46,
    h: 6.7,
    dt: [1.2, 1.2, 1.2, 0.14],
    talk: "嗷……吼……",
    shs: ["#f4e6c8", "#ff7a2a", "#98201f", "#160810"],
    shc: [[1, 0.5, 0.2], [0.95, 0.88, 0.7], [0.6, 0.15, 0.12]],
    gst: [9, [1, 0.5, 0.15]],
    idle(t, m) {
      const s = wave(t, 1.4), c = wave(t, 0.7), w = 1 - m.dizzy, j = m.mouth, q = Math.max(0, Math.sin(t * 0.9) - 0.8) * 4;
      return { body: [s * 0.02, c * 0.06 * w, c * 0.02 * w], "body:p": [0, s * 0.03, 0], head: [-j * 0.2 + s * 0.02 + q * 0.04, -c * 0.16, c * 0.03], jaw: [j * 0.62 + q * 0.1, 0, 0], shL: [s * 0.08, 0, 0], shR: [-s * 0.08, 0, 0], haL: [wave(t, 2.6, 0.16), 0, 0], haR: [wave(t + 0.4, 2.6, 0.16), 0, 0], tl1: [0, wave(t, 1.05, 0.12), 0], tl2: [s * 0.03, wave(t - 0.45, 1.05, 0.18), 0], tl3: [s * 0.05, wave(t - 0.9, 1.05, 0.26), 0] };
    },
    mouth: (m) => m.at("head", 0, -0.3, 1.6),
    top: (m) => m.at("head", 0, 1.15, 0.4),
    belly: (m) => m.at("body", 0, 0.2, 1.5),
    dz: ["head", 1.6, 0.3, 1.3],
    tick(m, dt) {
      kGlow(m, [1, 0.75, 0.2]);
      if (m.good) return;
      if (m.mouth > 0.4 && Math.random() < 0.5) E.spawn({ p: m.sp.mouth(m), v: [rand(-3, -1), rand(-1, 0.4), rand(0, 1.4)], img: 10, s: rand(0.04, 0.1), g: 6, life: 0.6, c: [0.95, 0.9, 0.85], add: 0 });
      if (Math.random() < dt * 1.6) kPuff(m.at("head", rand(-0.3, 0.3), 0.42, 1.7), [-0.4, 0.3, 0.4], [0.92, 0.88, 0.88], 0.16);
    }
  }),
  qiao: KSP(4, {
    name: "黑巧克力巨怪",
    short: "巧克力巨怪",
    scale: 1.38,
    h: 6.6,
    dt: [1, 1, 1, 0.03],
    talk: "咕噜……咕咚……",
    shs: ["#fff4ee", "#f2a83c", "#5e2f1c", "#2a120c"],
    shc: [[0.45, 0.22, 0.12], [1, 0.65, 0.2], [1, 0.45, 0.7]],
    gst: [8, [0.4, 0.19, 0.1]],
    idle(t, m) {
      const s = wave(t, 1.2), c = wave(t, 0.6), w = 1 - m.dizzy, j = m.mouth;
      return { body: [s * 0.018, c * 0.05 * w, c * 0.022 * w], "body:p": [0, s * 0.03, 0], head: [-j * 0.16, -c * 0.09, c * 0.02], jaw: [j * 0.58, 0, 0], shL: [s * 0.05, 0, 0.02 + s * 0.03], shR: [-s * 0.05, 0, -0.02 - s * 0.03], haL: [s * 0.06, 0, 0], haR: [-s * 0.06, 0, 0] };
    },
    mouth: (m) => m.at("head", 0, -0.25, 0.95),
    top: (m) => m.at("head", 0, 1.1, 0),
    belly: (m) => m.at("body", 0, -0.1, 1),
    dz: ["head", 1.5, 0, 1.3],
    tick(m, dt) {
      kGlow(m, [1, 0.35, 0.72]);
      if (m.good) return;
      if (Math.random() < dt * 3.2) {
        const p = m.at(pick(["body", "body", "haL"]), rand(-1.2, 1.2), rand(-0.6, 0.8), 0.8);
        E.spawn({ p, v: [0, -0.2, 0], g: 8, img: 10, s: rand(0.07, 0.15), life: 1.1, c: pick([[0.95, 0.58, 0.16], [0.36, 0.17, 0.09]]), add: 0, fade: () => 1, floor: 0.05 });
      }
    }
  }),
  hei: KSP(5, {
    name: "黑洞魔王",
    short: "黑洞魔王",
    scale: 1.4,
    h: 7,
    legs: false,
    dt: [1, 1, 1, 0.02],
    talk: "呵……呵……嗡……",
    hover: 0.35,
    shs: ["#ffffff", "#ff6ae0", "#6a2af0", "#130a2e"],
    shc: [[1, 0.45, 0.9], [0.5, 0.3, 1], [0.3, 0.8, 1]],
    gst: [1, [1, 0.6, 1]],
    idle(t, m) {
      const s = wave(t, 1.1), c = wave(t, 0.55), w = 1 - m.dizzy;
      return { body: [s * 0.03, c * 0.1 * w, c * 0.035 * w], "body:p": [0, s * 0.1, 0], head: [s * 0.03, -c * 0.12, c * 0.05], shL: [0, 0, s * 0.06], shR: [0, 0, -s * 0.06], "haL:p": [0, wave(t, 1.4, 0.13), 0], "haR:p": [0, wave(t + 1.1, 1.4, 0.13), 0], haL: [wave(t, 0.9, 0.12), 0, 0], haR: [wave(t + 0.8, 0.9, 0.12), 0, 0], rng: [0, t * (m.fast ? 7 : 1.6), 0], orb: [0, t * (m.fast ? 2.6 : 0.55), 0] };
    },
    mouth: (m) => m.at("head", 0, 0.02, 0.95),
    top: (m) => m.at("head", 0, 1.5, 0),
    belly: (m) => m.at("body", 0, 0.42, 1.45),
    dz: ["head", 1.9, 0, 1.2],
    part(m, p, S) {
      if (p.n === "grin") {
        if (m.good) return null;
        const k = 0.55 + m.mouth * 1.15;
        return M4.trs(S, 0, 0.04 * (1 - k), 0, 0, 0, 0, 1 + m.mouth * 0.15, k, 1);
      }
      return kEye(m, p, S);
    },
    tick(m, dt) {
      kGlow(m, [1, 0.5, 1]);
      if (m.good) return;
      const c = m.at("body", 0, 0.42, 1);
      E.immediate.push({ p: c, s: (2.1 + 0.3 * Math.sin(m.t * 2)) * m.scale, c: [0.85, 0.25, 0.95], a: 0.26 });
      if (Math.random() < dt * 26) {
        const a = rand(6.283), r = rand(1.6, 2.7) * m.scale, q = [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2] + rand(-0.2, 0.8)];
        E.spawn({ p: q, v: [0, 0, 0], fn: (e, d) => {
          const k = Math.min(1, d * 3.2);
          for (let i = 0; i < 3; i++) e.p[i] += (c[i] - e.p[i]) * k;
        }, img: pick([0, 1, 2]), s: rand(0.05, 0.13), s2: 0.01, life: 0.9, c: pick([[1, 0.6, 0.95], [0.6, 0.5, 1], [0.5, 0.9, 1]]), vr: 4 });
      }
    },
    emi: (m, p) => p.n === "disk" ? 0.8 + 0.25 * Math.sin(m.t * 5) : p.mat === 9 ? 1 + 0.5 * Math.sin(m.t * 2.2) : 1
  }),
  mam: KSP(6, {
    name: "冰原猛犸",
    short: "冰原猛犸",
    scale: 1.52,
    h: 6.8,
    dt: [1.3, 1.3, 1.3, 0.12],
    talk: "嘟……呜……",
    shs: ["#ffffff", "#9fe0ff", "#3f6a9e", "#16244a"],
    shc: [[0.75, 0.93, 1], [0.4, 0.75, 1], [1, 1, 1]],
    thr: ["snowball"],
    gst: [11, [0.85, 0.95, 1]],
    idle(t, m) {
      const s = wave(t, 1.1), c = wave(t, 0.55), w = 1 - m.dizzy, j = m.mouth, r = m.lift_ || 0;
      return { body: [s * 0.016, c * 0.035 * w, c * 0.014 * w], "body:p": [0, s * 0.035, 0], head: [-j * 0.22 + s * 0.025 - r * 0.18, c * 0.08, c * 0.02], jaw: [j * 0.5, 0, 0], tr1: [0.1 + s * 0.06 - r * 1.35, c * 0.12, wave(t, 0.8, 0.07)], tr2: [wave(t - 0.3, 1.1, 0.12) - r * 0.75, 0, wave(t - 0.3, 0.8, 0.1)], tr3: [wave(t - 0.6, 1.1, 0.2) - r * 0.55, 0, wave(t - 0.6, 0.8, 0.13)], tl1: [0, 0, wave(t, 2, 0.3)] };
    },
    mouth: (m) => m.at("tr3", 0, -0.55, 0.55),
    top: (m) => m.at("head", 0, 1.9, 0.2),
    belly: (m) => m.at("body", 0, -0.1, 2.1),
    dz: ["head", 2.2, 0, 1.3],
    tick(m, dt) {
      kGlow(m, [0.6, 0.95, 1]);
      m.lift_ = damp(m.lift_ || 0, m.mt > 0.7 ? 1 : 0, 7, dt);
      if (m.good) return;
      if (Math.random() < dt * 8) E.spawn({ p: m.at("body", rand(-1.4, 1.4), rand(-1.2, 1.8), rand(-1, 2)), v: [rand(-0.6, 0.1), rand(-0.3, 0.3), rand(0, 0.4)], img: 11, s: rand(0.04, 0.1), life: rand(1, 2), c: [0.85, 0.95, 1], add: 0.4, vr: rand(-2, 2) });
      const q = m.t % 3.1;
      if (q < 0.7 && Math.random() < dt * 22) {
        const p = m.at("tr3", 0, -0.52, 0.55), z = m.at("tr3", 0, -0.62, 1.7);
        E.spawn({ p, v: z.map((v, i) => (v - p[i]) * 1.5), img: 4, s: 0.14, s2: 0.7, life: 0.9, c: [0.88, 0.96, 1], a: 0.5, add: 0, vr: 1 });
      }
    },
    emi: (m, p) => p.mat === 9 ? 0.8 + 0.35 * Math.sin(m.t * 1.9) : 1
  }),
  jix: KSP(7, {
    name: "铁皮机甲",
    short: "铁皮机甲",
    scale: 1.26,
    h: 6.7,
    dt: [1, 1, 1, 0.02],
    talk: "嘀……咔嚓……",
    shs: ["#fff6c0", "#ffc21a", "#d8362a", "#1c1a22"],
    shc: [[1, 0.3, 0.2], [1, 0.8, 0.2], [0.7, 0.75, 0.85]],
    gst: [4, [0.75, 0.72, 0.72]],
    idle(t, m) {
      const s = tick_(t * 0.8), c = wave(t, 0.7), w = 1 - m.dizzy, j = m.mouth, v = Math.sin(t * 44) * 6e-3;
      return { body: [0, c * 0.05 * w, s * 0.012 * w], "body:p": [v, Math.abs(s) * 0.035, 0], head: [0, tick_(t * 0.37) * 0.2 * w, 0], "head:p": [0, j * 0.1, 0], jaw: [j * 0.55 + Math.max(0, wave(t, 9, 0.05)) * j, 0, 0], shL: [s * 0.06, 0, 0.03], shR: [-s * 0.06, 0, -0.03], haL: [s * 0.07, 0, 0], haR: [-s * 0.07, 0, 0], drl: [0, 0, -t * (m.fast ? 22 : 3.2)], key: [0, 0, t * 1.6] };
    },
    mouth: (m) => m.at("head", 0, -0.18, 0.85),
    top: (m) => m.at("head", 0, 1.15, 0),
    belly: (m) => m.at("body", 0, 0.18, 1.15),
    dz: ["head", 1.6, 0, 1.3],
    tick(m, dt) {
      kGlow(m, [1, 0.22, 0.15]);
      if (m.good) return;
      for (const x of [-0.58, 0.58]) if (Math.random() < dt * (6 + m.mouth * 16)) kPuff(m.at("body", x, 2.05, -0.52), [rand(-0.2, 0.2), rand(1.2, 2.2), 0], pick([[0.36, 0.33, 0.36], [0.52, 0.48, 0.5]]), 0.22, { s2: 0.95, life: rand(1, 1.8) });
      const k = 0.5 + 0.5 * Math.sin(m.t * 5);
      E.immediate.push({ p: m.at("head", 0, 0.95, 0), s: (0.7 + 0.5 * k) * m.scale, c: [1, 0.15, 0.1], a: 0.5 * k });
      E.immediate.push({ p: m.at("body", 0, 0.18, 1), s: (1.35 + 0.15 * Math.sin(m.t * 9)) * m.scale, c: [1, 0.55, 0.15], a: 0.45 });
      if (Math.random() < dt * 1.3) FX.sparks(m.at(pick(["haL", "haR"]), 0, 0, 0.3), 4, { v1: 3 });
    },
    emi: (m, p) => p.mat === 15 ? 0.75 + 0.35 * Math.sin(m.t * 9) + m.mouth * 0.5 : p.n === "siren" ? 0.35 + 0.9 * (Math.sin(m.t * 5) > 0) : 1
  }),
  fei: KSP(8, {
    name: "雷霆飞龙",
    short: "雷霆飞龙",
    scale: 1.52,
    h: 7.8,
    legs: false,
    dt: [1.2, 1.2, 1.2, 0.06],
    talk: "呼……轰……",
    hover: 0.55,
    shs: ["#fff8c0", "#6af4ff", "#4a3ab8", "#141a4e"],
    shc: [[1, 0.95, 0.5], [0.4, 0.9, 1], [0.5, 0.4, 1]],
    gst: [15, [0.8, 0.95, 1]],
    idle(t, m) {
      const f = m.fast ? 2.1 : 1, a = t * 3.1 * f, s = Math.sin(a), c = Math.sin(a - 0.9), q = wave(t, 0.7), w = 1 - m.dizzy, j = m.mouth;
      return { body: [0.06 + s * 0.02, q * 0.06 * w, q * 0.02 * w], "body:p": [0, -s * 0.16, 0], nk1: [-0.05 + wave(t, 1.3, 0.05), q * 0.1, 0], nk2: [0.05 + wave(t - 0.3, 1.3, 0.06), -q * 0.06, 0], head: [0.05 - j * 0.24 + wave(t - 0.5, 1.3, 0.05), -q * 0.12, 0], jaw: [j * 0.62, 0, 0], wgL: [0, s * 0.1, 0.12 + s * 0.46], wgR: [0, -s * 0.1, -0.12 - s * 0.46], wtL: [0, c * 0.16, -0.05 + c * 0.38], wtR: [0, -c * 0.16, 0.05 - c * 0.38], shL: [wave(t, 1.6, 0.1), 0, 0], shR: [wave(t + 0.6, 1.6, 0.1), 0, 0], lgL: [0.35 + wave(t, 1.2, 0.08), 0, 0], lgR: [0.3 - wave(t, 1.2, 0.08), 0, 0], tl1: [-0.1 + wave(t, 1.1, 0.08), wave(t, 0.8, 0.12), 0], tl2: [wave(t - 0.5, 1.1, 0.12), wave(t - 0.5, 0.8, 0.18), 0], tl3: [wave(t - 1, 1.1, 0.16), wave(t - 1, 0.8, 0.24), 0] };
    },
    mouth: (m) => m.at("head", 0, -0.18, 1.35),
    top: (m) => m.at("head", 0, 1, 0),
    belly: (m) => m.at("body", 0, 0.1, 1.35),
    dz: ["head", 1.5, 0, 1.1],
    tick(m, dt) {
      kGlow(m, [1, 0.92, 0.3], 0.52);
      if (m.good) return;
      if (Math.random() < dt * 5) {
        const p = m.at(pick(["head", "tl3", "wtL", "wtR"]), rand(-0.4, 0.4), rand(-0.2, 0.8), rand(-0.6, 0.4));
        E.spawn({ p, v: FX.dir(rand(0.5, 2)), dir: true, dl: 0.28, img: 5, s: rand(0.05, 0.1), life: rand(0.12, 0.3), c: pick([[0.6, 0.95, 1], [1, 0.95, 0.5]]), add: 1 });
      }
      const k = m.t * 1.7 % 4;
      if (k < 0.12) E.immediate.push({ p: m.at("head", rand(-0.5, 0.5), 0.9, -0.9), s: 1.6, c: [0.6, 0.95, 1], a: 0.8 });
    },
    emi: (m, p) => p.mat === 9 ? 0.8 + 0.5 * Math.sin(m.t * 6) : 1
  })
});
SPEC.long.scale = 1.34;
SPEC.hei.scale = 1.2;
SPEC.mam.scale = 1.36;
SPEC.jix.scale = 1.24;
SPEC.fei.scale = 1.24;
SPEC.sha.scale = 1.52;
SPEC.yan.scale = 1.38;
SPEC.qiao.scale = 1.34;
SPEC.hei.hover = 0.16;
SPEC.fei.hover = 0.22;
SPEC.sha.hover = -0.06;
SPEC.fei.pose = { body: 0.3, nk1: 0.34, nk2: 0.3, head: -0.62, lgL: 0.1, lgR: 0.1 };
for (const [k, v] of Object.entries({ yan: [-0.35, 2.05], niu: [0.85, 2.55], sha: [1.5, 3.2], long: [0.15, 2.35], qiao: [-0.2, 2.2], hei: [-0.1, 2.2], mam: [0.95, 2.5], jix: [-0.1, 2.35], fei: [0.1, 2.5] })) SPEC[k].plate = v;
MAT.push([0.92, 0, 0.02, 0.3, 0], [0.66, 0, 0.12, 0.25, 0], [0.34, 0.78, 0.4, 0, 0], [0.72, 0, 0.06, 0.15, 0], [0.46, 0, 0.28, 0.25, 0], [0.3, 0, 0.55, 0.05, 0]);
const KMT = { niu: { furt: 20, furu: 20, furh: 21, leg: 21, farm: 21, jaw: 21, tail1: 21 }, mam: { furt: 20, furh: 20, fure: 20, furl: 20, furm: 20, tr1: 21, tr2: 21, tr3: 21, shin: 21, foot2: 21, jaw: 21, tail: 20 }, long: { torso: 24, head: 24, jaw: 24, tail1: 24, tail2: 24, tail3: 24, arm: 24, hand: 24, leg: 24 }, fei: { torso: 24, nk: 24, nk2: 24, head: 24, jaw: 24, leg: 24, uarm: 24, hand: 24, tail1: 24, tail2: 24, tail3: 24, wing1b: 24, wing2b: 24 }, hei: { cloak: 23, hood: 23, hole: 23, face: 23 } };
for (const k in KMT) SPEC[k].mt = KMT[k];
Object.assign(SPEC.niu, { dts: { 20: [4.4, 1.2, 4.4, 0.55], 21: [1.5, 1.5, 1.5, 0.1] } });
Object.assign(SPEC.mam, { dts: { 20: [4, 1, 4, 0.6], 21: [1.6, 1.6, 1.6, 0.16] } });
const KA = {
  two: {
    roar: [[0, {}], [0.3, { idle: 0.3, body: [0.26, 0, 0], "body:p": [0, -0.2, -0.08], head: [0.26, 0, 0], shL: [0.4, 0, 0.05], shR: [0.4, 0, -0.05] }, "out"], [0.52, { idle: 0.2, body: [-0.26, 0, 0], "body:p": [0, 0.1, 0], head: [-0.3, 0, 0], shL: [-0.55, 0, 1.05], shR: [-0.55, 0, -1.05], haL: [-0.95, 0, 0], haR: [-0.95, 0, 0] }, "back"], [1.6, { idle: 0.2, body: [-0.22, 0, 0.03], "body:p": [0, 0.08, 0], head: [-0.26, 0.06, 0], shL: [-0.6, 0, 1.1], shR: [-0.6, 0, -1.1], haL: [-1, 0, 0], haR: [-1, 0, 0] }], [2.15, { idle: 1 }]],
    stomp: [[0, {}], [0.42, { idle: 0.2, body: [-0.3, 0, 0], "body:p": [0, 0.14, 0], head: [-0.15, 0, 0], shL: [-2.75, 0, 0.18], shR: [-2.75, 0, -0.18], haL: [-0.35, 0, 0], haR: [-0.35, 0, 0] }, "out"], [0.62, { body: [0.5, 0, 0], "body:p": [0, -0.3, 0.25], head: [-0.35, 0, 0], shL: [-0.95, 0, -0.05], shR: [-0.95, 0, 0.05] }, "in"], [1.05, { body: [0.48, 0, 0], "body:p": [0, -0.28, 0.25], head: [-0.35, 0, 0], shL: [-0.95, 0, -0.05], shR: [-0.95, 0, 0.05] }], [1.5, { idle: 1 }]],
    lift: [[0, {}], [0.3, { idle: 0.3, body: [-0.16, 0, 0], shL: [-2.7, 0, 0.2], shR: [-2.7, 0, -0.2] }, "out"], [0.9, { idle: 0.3, body: [-0.18, 0, 0], shL: [-2.7, 0, 0.2], shR: [-2.7, 0, -0.2] }]],
    throw_: [[0, { body: [-0.25, 0, 0], shL: [-2.8, 0, 0.2], shR: [-2.8, 0, -0.2] }], [0.18, { body: [0.32, 0, 0], shL: [-1.1, 0, 0.1], shR: [-1.1, 0, -0.1] }, "in"], [0.6, { idle: 1 }]],
    blow: [[0, {}], [0.28, { idle: 0.3, body: [-0.22, 0, 0], head: [-0.3, 0, 0], "body:p": [0, 0.08, -0.1] }, "out"], [0.42, { idle: 0.3, body: [0.28, 0, 0], head: [0.08, 0, 0], "body:p": [0, -0.1, 0.25], shL: [0.5, 0, 0.3], shR: [0.5, 0, -0.3] }, "out"], [1.15, { idle: 0.3, body: [0.26, 0, 0], head: [0.08, 0, 0], "body:p": [0, -0.1, 0.22], shL: [0.5, 0, 0.3], shR: [0.5, 0, -0.3] }], [1.5, { idle: 1 }]],
    taunt: (t) => {
      const s = Math.sin(t * 11.4);
      return { idle: 0.5, body: [-0.1, s * 0.1, 0], head: [-0.12, 0, 0], shL: [-1.15 - Math.max(0, s) * 0.35, 0, 0.1], shR: [-1.15 - Math.max(0, -s) * 0.35, 0, -0.1], haL: [-1.25, 0, -0.4], haR: [-1.25, 0, 0.4] };
    },
    hit: [[0, {}], [0.12, { x: 0.22, z: -0.18, body: [-0.26, 0.16, 0], head: [-0.3, 0.2, 0.06], shL: [-0.7, 0, 0.6], shR: [-0.7, 0, -0.6] }, "out"], [0.55, { x: 0.28, z: -0.22, body: [0.2, 0.04, 0.05], "body:p": [0, -0.22, 0], head: [0.22, 0, 0], shL: [-0.2, 0, 0.2], shR: [-0.2, 0, -0.2] }], [1.05, { idle: 1 }]],
    poke: [[0, {}], [0.07, { body: [-0.09, 0.1, 0.02], head: [-0.12, 0, 0.03] }, "out"], [0.32, {}]],
    blown: [[0, {}], [0.16, { x: 0.4, body: [-0.4, 0.2, 0], head: [-0.4, 0.2, 0], shL: [-1.4, 0, 1], shR: [-1.4, 0, -1] }, "out"], [0.62, { x: 0.5, body: [-0.2, 0, 0.16], head: [-0.1, 0, -0.1], shL: [-0.6, 0, 0.7], shR: [-0.3, 0, -0.5] }], [1.05, { x: 0.5, y: -0.1, body: [0.66, 0, 0.06], "body:p": [0, -0.62, 0.15], head: [0.42, 0.15, 0.1], shL: [-0.75, 0, 0.08], shR: [-0.75, 0, -0.08], haL: [-0.4, 0, 0], haR: [-0.4, 0, 0] }, "in"], [1.22, { x: 0.5, body: [0.56, 0, 0.05], "body:p": [0, -0.5, 0.15], head: [0.3, 0.15, 0.1], shL: [-0.75, 0, 0.1], shR: [-0.75, 0, -0.1], haL: [-0.4, 0, 0], haR: [-0.4, 0, 0] }, "out"], [9, { x: 0.5, body: [0.64, 0, 0.05], "body:p": [0, -0.6, 0.15], head: [0.42, 0.15, 0.1], shL: [-0.75, 0, 0.1], shR: [-0.75, 0, -0.1], haL: [-0.4, 0, 0], haR: [-0.4, 0, 0] }]],
    dizzy: (t) => {
      const s = Math.sin(t * 2.6), c = Math.cos(t * 2.6);
      return { idle: 0.3, body: [0.34 + c * 0.05, s * 0.12, s * 0.08], "body:p": [0, -0.42, 0.1], head: [0.24 + c * 0.1, s * 0.2, s * 0.14], shL: [-0.35, 0, 0.2], shR: [-0.35, 0, -0.2] };
    },
    walk: (t) => {
      const a = t * 4.19, s = Math.sin(a), c = Math.cos(a);
      return { idle: 0.4, rz: s * 0.05, y: Math.abs(c) * 0.06, body: [0.12, s * 0.12, 0], head: [-0.06, -s * 0.1, 0], "lgL:p": [0, Math.max(0, s) * 0.36, c * 0.3], "lgR:p": [0, Math.max(0, -s) * 0.36, -c * 0.3], lgL: [-Math.max(0, s) * 0.3, 0, 0], lgR: [-Math.max(0, -s) * 0.3, 0, 0], shL: [-c * 0.42, 0, 0.06], shR: [c * 0.42, 0, -0.06] };
    }
  },
  four: {
    roar: [[0, {}], [0.28, { idle: 0.3, "body:p": [0, -0.16, -0.12], body: [0.1, 0, 0], head: [0.45, 0, 0] }, "out"], [0.55, { idle: 0.2, body: [-0.2, 0, 0], "body:p": [0, 0.18, -0.12], head: [-0.2, 0, 0], shL: [-0.62, 0, 0.06], haL: [1, 0, 0] }, "back"], [1.4, { idle: 0.2, body: [-0.18, 0, 0.02], "body:p": [0, 0.16, -0.12], head: [-0.16, 0.1, 0], shL: [-0.55, 0, 0.06], haL: [0.9, 0, 0] }], [1.66, { body: [0.08, 0, 0], "body:p": [0, -0.14, 0], head: [0.2, 0, 0] }, "in"], [2.1, { idle: 1 }]],
    stomp: [[0, {}], [0.42, { idle: 0.2, body: [-0.42, 0, 0], "body:p": [0, 0.4, -0.25], head: [-0.2, 0, 0], shL: [-0.8, 0, 0.1], shR: [-0.8, 0, -0.1], haL: [1.1, 0, 0], haR: [1.1, 0, 0] }, "out"], [0.62, { body: [0.12, 0, 0], "body:p": [0, -0.22, 0.15], head: [0.34, 0, 0] }, "in"], [1, { body: [0.1, 0, 0], "body:p": [0, -0.18, 0.12], head: [0.3, 0, 0] }], [1.45, { idle: 1 }]],
    lift: [[0, {}], [0.3, { idle: 0.3, body: [-0.1, 0, 0], head: [-0.42, 0, 0] }, "out"], [0.9, { idle: 0.3, body: [-0.1, 0, 0], head: [-0.42, 0, 0] }]],
    throw_: [[0, { head: [-0.45, 0, 0], body: [-0.12, 0, 0] }], [0.18, { head: [0.4, 0, 0], body: [0.08, 0, 0] }, "in"], [0.6, { idle: 1 }]],
    blow: [[0, {}], [0.28, { idle: 0.3, body: [-0.12, 0, 0], head: [-0.3, 0, 0] }, "out"], [0.42, { idle: 0.3, body: [0.06, 0, 0], head: [0.16, 0, 0], "body:p": [0, 0, 0.25] }, "out"], [1.15, { idle: 0.3, body: [0.06, 0, 0], head: [0.16, 0, 0], "body:p": [0, 0, 0.22] }], [1.5, { idle: 1 }]],
    taunt: (t) => {
      const s = Math.sin(t * 9);
      return { idle: 0.4, head: [0.18 + s * 0.16, 0, s * 0.1], shR: [Math.max(0, s) * 0.5, 0, 0], haR: [-Math.max(0, s) * 0.9, 0, 0] };
    },
    hit: [[0, {}], [0.12, { x: 0.24, z: -0.18, body: [-0.08, 0.12, 0.07], head: [-0.38, 0.24, 0.1] }, "out"], [0.55, { x: 0.3, z: -0.2, body: [0.05, 0.05, 0.03], "body:p": [0, -0.18, 0], head: [0.24, 0.1, 0] }], [1.05, { idle: 1 }]],
    poke: [[0, {}], [0.07, { body: [-0.02, 0.04, 0.02], head: [-0.14, 0.06, 0.03] }, "out"], [0.32, {}]],
    blown: [[0, {}], [0.16, { x: 0.4, body: [-0.22, 0.1, 0], head: [-0.5, 0.2, 0] }, "out"], [0.62, { x: 0.5, body: [-0.05, 0, -0.14], head: [0.1, 0, -0.1] }], [1.05, { x: 0.5, body: [0.14, 0, 0.05], "body:p": [0, -1.02, 0], head: [0.4, 0.15, 0.12], shL: [-1.2, 0, 0.15], shR: [-1.2, 0, -0.15], haL: [0.35, 0, 0], haR: [0.35, 0, 0], lgL: [-1, 0, 0.2], lgR: [-1, 0, -0.2] }, "in"], [1.22, { x: 0.5, body: [0.1, 0, 0.04], "body:p": [0, -0.92, 0], head: [0.3, 0.15, 0.1], shL: [-1.2, 0, 0.15], shR: [-1.2, 0, -0.15], haL: [0.35, 0, 0], haR: [0.35, 0, 0], lgL: [-1, 0, 0.2], lgR: [-1, 0, -0.2] }, "out"], [9, { x: 0.5, body: [0.14, 0, 0.04], "body:p": [0, -1, 0], head: [0.4, 0.15, 0.1], shL: [-1.2, 0, 0.15], shR: [-1.2, 0, -0.15], haL: [0.35, 0, 0], haR: [0.35, 0, 0], lgL: [-1, 0, 0.2], lgR: [-1, 0, -0.2] }]],
    dizzy: (t) => {
      const s = Math.sin(t * 2.6), c = Math.cos(t * 2.6);
      return { idle: 0.3, body: [0.1, s * 0.05, s * 0.04], "body:p": [0, -0.75, 0], head: [0.26 + c * 0.1, s * 0.2, s * 0.16], shL: [-1, 0, 0.15], shR: [-1, 0, -0.15], haL: [0.35, 0, 0], haR: [0.35, 0, 0], lgL: [-0.8, 0, 0.2], lgR: [-0.8, 0, -0.2] };
    },
    walk: (t) => {
      const a = t * 4.19, s = Math.sin(a), c = Math.cos(a), p = Math.max(0, s), q = Math.max(0, -s);
      return { idle: 0.4, "body:p": [0, Math.abs(c) * 0.08, 0], body: [0, s * 0.03, s * 0.035], head: [0.1 + Math.abs(c) * 0.06, -s * 0.06, 0], shL: [c * 0.42 - p * 0.25, 0, 0], haL: [-p * 0.15 + p * 0.5, 0, 0], shR: [-c * 0.42 - q * 0.25, 0, 0], haR: [q * 0.35, 0, 0], lgL: [-c * 0.4, 0, 0], lgR: [c * 0.4, 0, 0], "lgL:p": [0, q * 0.22, 0], "lgR:p": [0, p * 0.22, 0] };
    }
  },
  rex: {
    roar: [[0, {}], [0.3, { idle: 0.3, body: [0.3, 0, 0], "body:p": [0, -0.24, -0.1], head: [0.3, 0, 0], tl1: [0.12, 0, 0] }, "out"], [0.55, { idle: 0.2, body: [-0.14, 0, 0], "body:p": [0, 0.14, 0], head: [0.02, 0, 0], shL: [-0.6, 0, 0.5], shR: [-0.6, 0, -0.5], tl1: [0.2, 0, 0], tl2: [0.2, 0, 0] }, "back"], [1.6, { idle: 0.2, body: [-0.12, 0, 0.03], "body:p": [0, 0.12, 0], head: [0.04, 0.1, 0], shL: [-0.6, 0, 0.55], shR: [-0.6, 0, -0.55], tl1: [0.18, 0, 0], tl2: [0.2, 0, 0] }], [2.15, { idle: 1 }]],
    stomp: [[0, {}], [0.42, { idle: 0.2, rz: -0.1, body: [-0.12, 0, 0], "body:p": [0, 0.16, 0], "lgR:p": [0, 0.95, 0.35], lgR: [-0.6, 0, 0], head: [-0.1, 0, 0] }, "out"], [0.62, { rz: 0.03, body: [0.26, 0, 0], "body:p": [0, -0.24, 0.1], head: [-0.05, 0, 0] }, "in"], [1, { body: [0.24, 0, 0], "body:p": [0, -0.2, 0.1], head: [-0.05, 0, 0] }], [1.45, { idle: 1 }]],
    poke: [[0, {}], [0.07, { body: [-0.08, 0.08, 0.02], head: [-0.1, 0.08, 0.03] }, "out"], [0.32, {}]],
    blown: [[0, {}], [0.16, { x: 0.4, body: [-0.4, 0.2, 0], head: [-0.4, 0.2, 0], shL: [-1, 0, 0.8], shR: [-1, 0, -0.8] }, "out"], [0.62, { x: 0.5, body: [-0.1, 0, 0.18], head: [0.1, 0, -0.1] }], [1.05, { x: 0.5, body: [0.86, 0, 0.1], "body:p": [0, -0.55, 0.15], head: [-0.05, 0.2, 0.25], tl1: [0.5, 0, 0], tl2: [-0.2, 0, 0] }, "in"], [1.22, { x: 0.5, body: [0.76, 0, 0.08], "body:p": [0, -0.44, 0.15], head: [-0.05, 0.2, 0.2], tl1: [0.4, 0, 0], tl2: [-0.2, 0, 0] }, "out"], [9, { x: 0.5, body: [0.84, 0, 0.08], "body:p": [0, -0.54, 0.15], head: [-0.05, 0.2, 0.2], tl1: [0.5, 0, 0], tl2: [-0.2, 0, 0] }]],
    dizzy: (t) => {
      const s = Math.sin(t * 2.6), c = Math.cos(t * 2.6);
      return { idle: 0.3, body: [0.5 + c * 0.04, s * 0.1, s * 0.07], "body:p": [0, -0.32, 0.1], head: [0.05 + c * 0.1, s * 0.22, s * 0.16], tl1: [0.2, 0, 0] };
    },
    walk: (t) => {
      const a = t * 4.19, s = Math.sin(a), c = Math.cos(a);
      return { idle: 0.4, rz: s * 0.05, "body:p": [0, Math.abs(c) * 0.1, 0], body: [0.1, s * 0.1, 0], head: [0.05 + Math.abs(c) * 0.08, -s * 0.14, 0], "lgL:p": [0, Math.max(0, s) * 0.42, c * 0.42], "lgR:p": [0, Math.max(0, -s) * 0.42, -c * 0.42], lgL: [-c * 0.25, 0, 0], lgR: [c * 0.25, 0, 0], tl1: [0, -s * 0.22, 0], tl2: [0, -s * 0.22, 0] };
    }
  },
  sha: {
    roar: [[0, {}], [0.3, { idle: 0.3, body: [0.18, 0, 0], "body:p": [0, -0.15, -0.35], shL: [0, 0, -0.4], shR: [0, 0, 0.4] }, "out"], [0.52, { idle: 0.3, body: [-0.26, 0, 0], "body:p": [0, 0.2, 0.35], shL: [0, 0, 0.7], shR: [0, 0, -0.7], haL: [0, 0, 0.3], haR: [0, 0, -0.3] }, "back"], [1.6, { idle: 0.3, body: [-0.22, 0, 0.04], "body:p": [0, 0.18, 0.35], shL: [0, 0, 0.75], shR: [0, 0, -0.75], haL: [0, 0, 0.3], haR: [0, 0, -0.3] }], [2.1, { idle: 1 }]],
    stomp: [[0, {}], [0.42, { idle: 0.3, body: [-0.35, 0, 0], "body:p": [0, 0.55, 0], shL: [0, 0, 0.8], shR: [0, 0, -0.8] }, "out"], [0.62, { body: [0.18, 0, 0], "body:p": [0, -0.55, 0.2], shL: [0, 0, -0.35], shR: [0, 0, 0.35], tl1: [-0.5, 0, 0], tl2: [-0.6, 0, 0] }, "in"], [1, { body: [0.14, 0, 0], "body:p": [0, -0.45, 0.2], tl1: [-0.4, 0, 0] }], [1.45, { idle: 1 }]],
    poke: [[0, {}], [0.07, { body: [-0.06, 0.08, 0.03], head: [-0.06, 0.06, 0] }, "out"], [0.32, {}]],
    blown: [[0, {}], [0.2, { x: 0.4, body: [-0.45, 0.2, 0.2], "body:p": [0, 0.5, -0.2] }, "out"], [0.7, { x: 0.5, body: [-0.1, 0.1, -0.3], "body:p": [0, 0.35, 0] }], [1.05, { x: 0.5, body: [0.1, 0, 0.4], "body:p": [0, -1.05, 0], shL: [0, 0, 0.5], shR: [0, 0, -0.2], anc: [-1.4, 0, 0] }, "in"], [1.22, { x: 0.5, body: [0.06, 0, 0.36], "body:p": [0, -0.92, 0], shL: [0, 0, 0.5], shR: [0, 0, -0.2], anc: [-1.4, 0, 0] }, "out"], [9, { x: 0.5, body: [0.1, 0, 0.38], "body:p": [0, -1.03, 0], shL: [0, 0, 0.5], shR: [0, 0, -0.2], anc: [-1.4, 0, 0] }]],
    dizzy: (t) => {
      const s = Math.sin(t * 2.6), c = Math.cos(t * 2.6);
      return { idle: 0.4, body: [0.06 + c * 0.05, s * 0.14, 0.22 + s * 0.1], "body:p": [0, -0.75 + c * 0.06, 0], anc: [-1.2, 0, 0] };
    },
    walk: (t) => ({ idle: 1, body: [Math.sin(t * 2) * 0.05, Math.sin(t * 4.2) * 0.1, 0] })
  },
  hei: {
    roar: [[0, {}], [0.3, { idle: 0.4, body: [0.16, 0, 0], "haL:p": [-0.3, -0.2, 0.1], "haR:p": [0.3, -0.2, 0.1] }, "out"], [0.52, { idle: 0.4, body: [-0.2, 0, 0], head: [-0.12, 0, 0], "body:p": [0, 0.22, 0], "haL:p": [0.45, 1.15, 0.1], "haR:p": [-0.45, 1.15, 0.1], haL: [-0.7, 0, 0.3], haR: [-0.7, 0, -0.3] }, "back"], [1.6, { idle: 0.4, body: [-0.18, 0, 0.03], head: [-0.12, 0, 0], "body:p": [0, 0.2, 0], "haL:p": [0.5, 1.2, 0.1], "haR:p": [-0.5, 1.2, 0.1], haL: [-0.7, 0, 0.3], haR: [-0.7, 0, -0.3] }], [2.1, { idle: 1 }]],
    stomp: [[0, {}], [0.42, { idle: 0.4, body: [-0.14, 0, 0], "haL:p": [0, 1.9, 0.2], "haR:p": [0, 1.9, 0.2], haL: [-1.2, 0, 0], haR: [-1.2, 0, 0] }, "out"], [0.62, { idle: 0.4, body: [0.24, 0, 0], "haL:p": [-0.4, -0.75, 1], "haR:p": [0.4, -0.75, 1] }, "in"], [1, { idle: 0.4, body: [0.22, 0, 0], "haL:p": [-0.4, -0.7, 1], "haR:p": [0.4, -0.7, 1] }], [1.45, { idle: 1 }]],
    lift: [[0, {}], [0.3, { idle: 0.5, "haL:p": [0, 1.8, 0.2], "haR:p": [0, 1.8, 0.2], haL: [-1.3, 0, 0], haR: [-1.3, 0, 0] }, "out"], [0.9, { idle: 0.5, "haL:p": [0, 1.8, 0.2], "haR:p": [0, 1.8, 0.2], haL: [-1.3, 0, 0], haR: [-1.3, 0, 0] }]],
    throw_: [[0, { "haL:p": [0, 1.9, 0.1], "haR:p": [0, 1.9, 0.1], haL: [-1.4, 0, 0], haR: [-1.4, 0, 0] }], [0.18, { body: [0.2, 0, 0], "haL:p": [-0.3, 0.3, 1.1], "haR:p": [0.3, 0.3, 1.1] }, "in"], [0.6, { idle: 1 }]],
    poke: [[0, {}], [0.07, { body: [-0.08, 0.08, 0.03], head: [-0.1, 0.1, 0.05] }, "out"], [0.32, {}]],
    blown: [[0, {}], [0.2, { x: 0.4, body: [-0.4, 0.2, 0.1], "body:p": [0, 0.4, 0], "haL:p": [0.8, 1, 0], "haR:p": [-0.8, 1, 0] }, "out"], [0.7, { x: 0.5, body: [-0.1, 0, -0.2], "haL:p": [0.5, 0.4, 0], "haR:p": [-0.5, 0.4, 0] }], [1.05, { x: 0.5, body: [0.45, 0, 0.1], "body:p": [0, -0.75, 0], head: [0.4, 0.1, 0.1], "haL:p": [0.2, -0.75, 0.4], "haR:p": [-0.2, -0.75, 0.4] }, "in"], [9, { x: 0.5, body: [0.45, 0, 0.08], "body:p": [0, -0.72, 0], head: [0.4, 0.1, 0.1], "haL:p": [0.2, -0.75, 0.4], "haR:p": [-0.2, -0.75, 0.4] }]],
    dizzy: (t) => {
      const s = Math.sin(t * 2.6), c = Math.cos(t * 2.6);
      return { idle: 0.4, body: [0.25 + c * 0.05, s * 0.12, s * 0.08], "body:p": [0, -0.55, 0], head: [0.2 + c * 0.1, s * 0.2, s * 0.2], "haL:p": [0.1, -0.6, 0.3], "haR:p": [-0.1, -0.6, 0.3] };
    },
    walk: (t) => ({ idle: 1, body: [0.12, Math.sin(t * 2) * 0.05, 0] })
  },
  fei: {
    roar: [[0, {}], [0.3, { idle: 0.4, body: [0.1, 0, 0], nk1: [0.3, 0, 0], head: [0.2, 0, 0], wgL: [0, 0, -0.7], wgR: [0, 0, 0.7] }, "out"], [0.55, { idle: 0.3, body: [-0.2, 0, 0], "body:p": [0, 0.15, 0], nk1: [-0.1, 0, 0], nk2: [0.02, 0, 0], head: [0.16, 0, 0], wgL: [0, 0.25, 0.62], wgR: [0, -0.25, -0.62], wtL: [0, 0.1, 0.3], wtR: [0, -0.1, -0.3], shL: [-0.5, 0, 0.7], shR: [-0.5, 0, -0.7] }, "back"], [1.6, { idle: 0.3, body: [-0.18, 0, 0.03], "body:p": [0, 0.15, 0], nk1: [-0.08, 0.08, 0], nk2: [0.02, 0, 0], head: [0.16, 0.06, 0], wgL: [0, 0.25, 0.66], wgR: [0, -0.25, -0.66], wtL: [0, 0.1, 0.32], wtR: [0, -0.1, -0.32], shL: [-0.5, 0, 0.75], shR: [-0.5, 0, -0.75] }], [2.1, { idle: 1 }]],
    stomp: [[0, {}], [0.42, { idle: 0.2, body: [-0.3, 0, 0], "body:p": [0, 0.5, 0], wgL: [0, 0.2, 0.85], wgR: [0, -0.2, -0.85], wtL: [0, 0, 0.4], wtR: [0, 0, -0.4] }, "out"], [0.62, { idle: 0.1, body: [0.18, 0, 0], "body:p": [0, -0.3, 0.2], wgL: [0, -0.5, -0.75], wgR: [0, 0.5, 0.75], wtL: [0, -0.3, -0.4], wtR: [0, 0.3, 0.4] }, "in"], [1, { idle: 0.3, body: [0.16, 0, 0], wgL: [0, -0.3, -0.4], wgR: [0, 0.3, 0.4] }], [1.45, { idle: 1 }]],
    poke: [[0, {}], [0.07, { body: [-0.07, 0.06, 0.02], nk1: [-0.08, 0.08, 0] }, "out"], [0.32, {}]],
    blown: [[0, {}], [0.2, { x: 0.4, body: [-0.45, 0.2, 0.1], "body:p": [0, 0.5, 0], wgL: [0, 0, 0.7], wgR: [0, 0, -0.7] }, "out"], [0.7, { x: 0.5, body: [-0.1, 0, -0.2], "body:p": [0, 0.25, 0], wgL: [0, 0, -0.5], wgR: [0, 0, 0.9] }], [1.05, { x: 0.5, body: [0.42, 0, 0.08], "body:p": [0, -0.72, 0], nk1: [0.5, 0, 0.1], nk2: [0.4, 0, 0.1], head: [-0.2, 0.1, 0.2], wgL: [0, -0.3, -0.75], wgR: [0, 0.3, 0.75], wtL: [0, 0, -0.5], wtR: [0, 0, 0.5] }, "in"], [9, { x: 0.5, body: [0.42, 0, 0.08], "body:p": [0, -0.7, 0], nk1: [0.5, 0, 0.1], nk2: [0.4, 0, 0.1], head: [-0.2, 0.1, 0.2], wgL: [0, -0.3, -0.7], wgR: [0, 0.3, 0.7], wtL: [0, 0, -0.5], wtR: [0, 0, 0.5] }]],
    dizzy: (t) => {
      const s = Math.sin(t * 2.6), c = Math.cos(t * 2.6);
      return { idle: 0.25, body: [0.25 + c * 0.04, s * 0.08, s * 0.06], "body:p": [0, -0.6, 0], nk1: [0.2 + c * 0.1, s * 0.15, 0], head: [c * 0.1, s * 0.2, s * 0.2], wgL: [0, -0.3, -0.6], wgR: [0, 0.3, 0.6], wtL: [0, 0, -0.4], wtR: [0, 0, 0.4] };
    },
    walk: (t) => ({ idle: 1.2 })
  }
};
for (const k of ["rex", "sha", "hei", "fei"]) for (const c of ["hit", "blow", "lift", "throw_", "taunt"]) if (!KA[k][c]) KA[k][c] = c === "hit" ? KA.two.hit.map(([t, o, e]) => {
  const q = Object.assign({}, o);
  delete q.shL;
  delete q.shR;
  return e ? [t, q, e] : [t, q];
}) : c === "taunt" ? (t) => ({ idle: 0.6, body: [Math.sin(t * 9) * 0.06 - 0.05, 0, 0], head: [Math.sin(t * 9) * 0.12 - 0.08, 0, 0] }) : KA.four[c].map(([t, o, e]) => {
  const q = Object.assign({}, o);
  return e ? [t, q, e] : [t, q];
});
const KBODY = { yan: "two", qiao: "two", jix: "two", niu: "four", mam: "four", long: "rex", sha: "sha", hei: "hei", fei: "fei" };
{
  const same = [["roar", "roar"], ["stomp", "stomp"], ["lift", "lift"], ["throw_", "throw_"], ["blow", "blow"], ["taunt", "taunt"], ["hit", "hit"], ["blown", "blown"], ["dizzy", "dizzy"], ["walk", "walk"], ["think", "poke"], ["shakeOff", "poke"], ["nudge", "poke"], ["jump", "stomp"]];
  for (const k of KINGK) {
    const T = KA[KBODY[k]], M_ = SPEC[k].mv = /* @__PURE__ */ new Map();
    for (const [a, b] of same) M_.set(MA[a], T[b]);
    for (const c of ["poke", "pokeR", "pat"]) M_.set(CL[c], T.poke);
    for (const c of ["flip", "toss", "squash", "slip", "roll"]) M_.set(CL[c], T.hit);
  }
  const tame = (c) => {
    const f = typeof c === "function" ? c : (t) => keys(c, t), g = (t) => {
      var _a;
      const q = f(t), o = { idle: Math.max(0.6, (_a = q.idle) != null ? _a : 1) };
      for (const k in q) {
        const v = q[k];
        if (k === "sx" || k === "sy") o[k] = 1 + (v - 1) * 0.2;
        else if (k === "x" || k === "y" || k === "z") o[k] = v * 0.22;
        else if (k === "rx" || k === "rz") o[k] = Math.sin(v) * 0.14;
      }
      return o;
    };
    g.d = Array.isArray(c) ? c[c.length - 1][0] : void 0;
    return g;
  }, seen = /* @__PURE__ */ new Map();
  const play0 = Monster.prototype.play, bump0 = Monster.prototype.bump;
  const jig4 = (t) => {
    const a = t * 6.4, s = Math.sin(a), c = Math.cos(a);
    return { idle: 0.4, rz: s * 0.09, y: Math.abs(c) * 0.16, body: [0, s * 0.1, 0], head: [Math.sin(a * 2) * 0.14 - 0.06, s * 0.3, -s * 0.1], shL: [Math.max(0, s) * -0.5, 0, 0], shR: [Math.max(0, -s) * -0.5, 0, 0] };
  };
  Monster.prototype.play = function(c, o = {}) {
    if (this.sp.king && this.good && c === MA.dance && KBODY[this.key] === "four") return play0.call(this, jig4, o);
    const K = this.sp.king && !this.good && !o.raw ? this.sp.mv : null;
    if (!K) return play0.call(this, c, o);
    if (K.has(c)) return play0.call(this, K.get(c), o);
    if (KOWN.has(c)) return play0.call(this, c, o);
    let g = seen.get(c);
    if (!g) {
      g = tame(c);
      if (typeof c !== "function") seen.set(c, g);
    }
    return play0.call(this, g, Object.assign(g.d ? { dur: g.d } : {}, o));
  };
  Monster.prototype.bump = function(v) {
    return bump0.call(this, this.sp.king && !this.good ? v * 0.3 : v);
  };
}
const KOWN = /* @__PURE__ */ new Set();
const kplay = (c, o = {}) => {
  KOWN.add(c);
  return G.mon.play(c, o).then((r) => {
    if (typeof c === "function") KOWN.delete(c);
    return r;
  });
};
G.storm = 1;
const kHome = (m) => [KX, 0, KZ], feet = (m) => [m.pos[0], 0.05, m.pos[2] + 1.2];
const quake = (a = 1.4, x = G.mon.pos[0], c = [1, 0.6, 0.35]) => {
  Cam.shake(a);
  if (!Snd.play("kstep", 0.55 + a * 0.4, rand(0.92, 1.04))) Snd.play("step", 1.2, 0.55);
  Snd.play("hit3", 0.35 + a * 0.2, 0.5);
  if (a > 1.3) Snd.play("rumble", 0.5 + a * 0.2, 0.8);
  FX.ground(x, KZ + 0.8, c, 7 + a * 2, 0.9, 1.4 + a * 0.5);
  FX.puff([x - 0.9, 0.05, KZ + 1.6], 7 + a * 5 | 0, { v: 2 + a * 1.6, s: 1.2 + a * 0.3 });
  FX.puff([x + 0.9, 0.05, KZ + 1.4], 5 + a * 4 | 0, { v: 2 + a * 1.4, s: 1.2 });
  for (let i = 0; i < a * 6; i++) E.spawn({ p: [x + rand(-2, 2), 0.1, KZ + 1.4 + rand(-0.6, 0.8)], v: [rand(-2.4, 2.4), rand(2, 4 + a), rand(0, 1.6)], g: 10, img: 6, s: rand(0.06, 0.13), life: rand(0.7, 1.1), c: pick([[0.42, 0.36, 0.46], [0.6, 0.52, 0.6], [0.3, 0.26, 0.36]]), add: 0, vr: rand(-9, 9), floor: 0.05 });
  const h = G.hero;
  if (h.vis && !h.act) h.play([[0, {}], [0.12, { y: 0.22 + a * 0.14 }, "out"], [0.3, { y: 0, sy: 0.9 }, "in"], [0.45, { idle: 1 }]]);
};
const leftEdge = (z) => {
  let a = -14, b = -1;
  for (let i = 0; i < 14; i++) {
    const c = (a + b) / 2;
    if (E.project([c, 0.6, z])[0] > E.w * 0.012) b = c;
    else a = c;
  }
  return b;
};
const heroFly = async (p = 1, up = 1) => {
  const h = G.hero, X = clamp(leftEdge(h.pos[2]) + 3.05 - h.pos[0], -0.7 * p, 0.55), Y = Math.max(X * 0.8, -0.55 * p);
  Snd.play("h_ow", 0.9);
  red(0.7);
  FX.stars(h.at("head", 0, 0.6, 0.3), 8);
  h.ft.open = 0.3;
  await h.play([[0, {}], [0.28, { x: Y, y: 1.2 * up, rz: 0.9, shL: [-1.8, 0, 0.9], shR: [-1.8, 0, -0.9], fL: [0.05, 0, 0.3], fR: [-0.05, 0, -0.3] }, "out"], [0.55, { x: X, y: 0, rz: 1.35, sy: 0.92 }, "in"], [0.95, { x: X, y: 0, rz: 1.32 }], [1.35, { x: X * 0.2, rz: 0, idle: 0.8 }], [1.55, { idle: 1 }]], { at: [[0.55, () => {
    thump(0.8, h.pos[0] + X - 1);
  }]] });
  h.ft.open = 1;
};
const dash = async (x, z, d, ez = "in") => {
  const m = G.mon, a = [...m.pos];
  await G.tween(d, (k) => {
    m.pos[0] = lerp(a[0], x, k);
    m.pos[2] = lerp(a[2], z, k);
  }, ez);
}, goHome = async (d = 0.7) => {
  const m = G.mon, a = [...m.pos], b = kHome(m);
  await G.tween(d, (k) => {
    for (let i = 0; i < 3; i++) m.pos[i] = lerp(a[i], b[i], k);
  }, "io");
  m.pos = b;
};
const kLob = async (n, from, to, o = {}) => {
  var _a, _b;
  const q = o.tex ? Stk.add(o.tex, { p: [...from], s: o.s || 0.8 }) : Props.add(n, { p: [...from], s: o.s || 0.9, tint: o.tint });
  if (o.trail) q.fn = (z, dt) => {
    var _a2;
    if (Math.random() < 0.9) E.spawn({ p: z.p.map((v) => v + rand(-0.2, 0.2)), v: [rand(0.5, 2), rand(0.2, 1), 0], img: o.trail[0], s: rand(0.18, 0.34), s2: 0.05, life: 0.45, c: o.trail[1], add: (_a2 = o.trail[2]) != null ? _a2 : 0.7 });
  };
  await moveTo(q, to, o.d || 0.5, { h: (_a = o.h) != null ? _a : 1.6, spin: (_b = o.spin) != null ? _b : 7, ez: o.ez || "io" });
  q.dead = 1;
  return q;
};
const HP = (x = 0, y = 0, z = 0.5) => G.hero.at("chest", x, y, z);
const KSTR = {
  yan: [
    // 双拳砸地：一条岩浆裂缝一路裂到星甲侠脚下
    async (m) => {
      m.say("mad", 1);
      await new Promise((ok) => kplay(KA.two.stomp, { at: [[0.62, ok]] }));
      quake(1.7, m.pos[0], [1, 0.5, 0.15]);
      const x0 = m.pos[0] - 2.2, x1 = G.hero.pos[0];
      for (let i = 0; i < 7; i++) {
        const x = lerp(x0, x1, i / 6), z = lerp(KZ + 1.8, 0.5, i / 6);
        Snd.play("flame", 0.35, 1.2 + i * 0.05);
        for (let j = 0; j < 9; j++) E.spawn({ p: [x + rand(-0.3, 0.3), 0.08, z + rand(-0.2, 0.2)], v: [rand(-0.5, 0.5), rand(2, 4.5 + i * 0.3), 0], g: 7, img: pick([9, 0]), s: rand(0.14, 0.34), s2: 0.03, life: rand(0.4, 0.8), c: pick([[1, 0.45, 0.1], [1, 0.75, 0.25]]), add: 0.7 });
        FX.light([x, 0.6, z], [2.4, 1, 0.3], 0.3);
        await G.wait(0.055);
      }
      await heroFly(0.9, 1.1);
    },
    // 扔一块着火的大石头
    async (m) => {
      kplay(KA.two.lift);
      m.say("call", 0.9);
      const p = m.sp.top(m).map((v, i) => v + (i === 1 ? 0.3 : 0)), q = Props.add("boulder", { p, s: 0.01, tint: [1, 0.26, 0.03, 0.86] });
      await pop(q, 1.25, 0.35);
      await G.wait(0.12);
      q.dead = 1;
      kplay(KA.two.throw_);
      Snd.play("swish", 1, 0.6);
      await kLob("boulder", p, HP(0, 0.2), { s: 1.25, tint: [1, 0.26, 0.03, 0.86], d: 0.5, h: 0.8, trail: [9, [1, 0.5, 0.12]] });
      FX.flash(HP(0, 0.2), 4, [1, 0.6, 0.2]);
      shards(HP(0, 0.3), 26, SPEC.yan.shc);
      Snd.play("big", 0.7, 1);
      Cam.shake(1.2);
      await heroFly(1);
    }
  ],
  niu: [
    // 刨刨蹄子，低下头，冲过来！
    async (m) => {
      m.say("mad", 1);
      m.at_ = 1;
      const c = (t) => {
        const f2 = Math.max(0, Math.sin(t * 15));
        return { idle: 0.3, head: [0.34, 0, 0], body: [0.05, 0, 0], shR: [f2 * 0.7, 0, 0], haR: [-f2 * 1.1, 0, 0] };
      };
      kplay(c, { loop: true, dur: 9 });
      for (let i = 0; i < 3; i++) {
        Snd.play("step", 0.8, 0.9);
        FX.puff(m.at("haR", 0, -0.9, -0.4).map((v, i2) => i2 === 1 ? 0.05 : v), 6, { v: 3, s: 1 });
        await G.wait(0.21);
      }
      const r = (t) => {
        const a = t * 26, s = Math.sin(a), k = Math.cos(a);
        return { idle: 0.2, head: [0.46, 0, 0], body: [0.04, 0, 0], "body:p": [0, Math.abs(s) * 0.12, 0], shL: [k * 0.8, 0, 0], shR: [-k * 0.8, 0, 0], lgL: [-k * 0.7, 0, 0], lgR: [k * 0.7, 0, 0] };
      };
      kplay(r, { loop: true, dur: 9 });
      Snd.play("rumble", 1, 1.4);
      const off = G.on(() => {
        FX.puff([m.pos[0] + 1.6, 0.05, m.pos[2] + rand(-0.6, 0.8)], 2, { s: 1.3, v: 2 });
      });
      await dash(G.hero.pos[0] + 3.3, -0.3, 0.4);
      off();
      Cam.shake(1.8);
      Snd.play("hit", 1, 0.6);
      Snd.play("clank", 1, 0.7);
      FX.flash(HP(0.4, 0.1), 4.4);
      FX.sparks(HP(0.4, 0.1), 30, { v1: 9 });
      const f = heroFly(1.25, 1.5);
      kplay(KA.four.throw_);
      await G.wait(0.45);
      kplay(KA.four.walk, { loop: true, dur: 9 });
      await goHome(0.9);
      m.stop();
      await f;
    },
    // 抬起前蹄，重重一踏
    async (m) => {
      m.say("call", 1);
      await new Promise((ok) => kplay(KA.four.stomp, { at: [[0.62, ok]] }));
      quake(1.9, m.pos[0] - 0.8, [0.8, 0.85, 1]);
      for (let i = 0; i < 3; i++) {
        FX.ground(m.pos[0] - 1.5, KZ + 1.5, [0.9, 0.8, 0.6], 9, 0.6, 1.6);
        await G.wait(0.1);
      }
      await heroFly(0.7, 1.6);
    }
  ],
  sha: [
    // 游过来，一大口！再把星甲侠吐出去
    async (m) => {
      m.say("mad", 1);
      m.fast = 1;
      const h = G.hero;
      m.mt = 0.2;
      await G.tween(0.4, (k) => {
        m.pos[0] = KX + 1 * k;
        m.pos[1] = 0.4 * k;
      }, "out");
      m.mt = 1;
      Snd.play("water", 1, 0.8);
      const off = G.on(() => {
        for (let i = 0; i < 3; i++) E.spawn({ p: [m.pos[0] + rand(0, 2.6), rand(0.5, 4), m.pos[2] + rand(0, 2)], v: [rand(1, 4), rand(-0.5, 1), 0], img: pick([3, 3, 10]), s: rand(0.08, 0.28), life: rand(0.5, 1), c: [0.7, 0.93, 1], a: 0.8, add: 0.25 });
      });
      await G.tween(0.36, (k) => {
        m.pos[0] = lerp(KX + 1, h.pos[0] + 3, k);
        m.pos[1] = lerp(0.4, -1.35, k);
        m.pos[2] = lerp(KZ, 0.1, k);
      }, "in");
      m.mt = 0;
      m.mouth = 0.1;
      Snd.play("chomp", 1.2, 0.55);
      Cam.shake(1.5);
      h.vis = false;
      m.bump(6);
      for (let i = 0; i < 2; i++) {
        await G.wait(0.24);
        Snd.play("chomp", 0.9, 0.7 + i * 0.1);
        m.bump(4);
        FX.stars(m.sp.mouth(m), 5);
      }
      m.mt = 1;
      Snd.play("burp", 1, 0.7);
      await G.wait(0.12);
      h.vis = true;
      const f = heroFly(1.3, 1.6);
      splash(HP(0.3, 0), 30);
      m.mt = 0;
      await G.wait(0.3);
      off();
      await goHome(0.8);
      m.fast = 0;
      await f;
    },
    // 甩起船锚砸下来
    async (m) => {
      m.say("call", 1);
      const c = [[0, {}], [0.45, { idle: 0.5, body: [-0.2, 0, 0.1], "body:p": [0, 0.8, 0], anc: [0.9, 0, 0.4] }, "out"], [0.7, { idle: 0.4, body: [0.24, 0, 0], "body:p": [0, -0.1, 0.5], anc: [-1.9, 0, -0.3] }, "in"], [1.1, { idle: 0.5, anc: [-0.6, 0, 0] }], [1.5, { idle: 1 }]];
      Snd.play("clank", 0.7, 0.6);
      await dash(1.6, -0.9, 0.35, "io");
      await new Promise((ok) => kplay(c, { at: [[0.7, ok]] }));
      quake(1.6, -1.4, [0.6, 0.85, 1]);
      Snd.play("clank", 1.2, 0.5);
      FX.sparks([G.hero.pos[0] + 0.8, 0.4, 0.6], 26, { up: 4 });
      await Promise.all([heroFly(1, 1.1), G.wait(0.4).then(() => goHome(0.8))]);
    }
  ],
  long: [
    // 转身，尾巴横扫
    async (m) => {
      m.say("mad", 1);
      await dash(1.9, -1.4, 0.45, "io");
      const c = [[0, {}], [0.28, { idle: 0.3, ry: 0.55, body: [0.1, 0.35, 0], tl1: [0, 0.5, 0], tl2: [0, 0.5, 0], tl3: [0, 0.5, 0] }, "out"], [0.72, { idle: 0.2, ry: -3, body: [0.12, -0.2, 0], tl1: [0.05, -0.55, 0], tl2: [0, -0.6, 0], tl3: [0, -0.6, 0] }, "in"], [1, { idle: 0.3, ry: -3.9, tl1: [0, -0.2, 0], tl2: [0, -0.2, 0] }], [1.45, { ry: -6.283 }, "io"]];
      Snd.play("swish", 1, 0.5);
      await new Promise((ok) => kplay(c, { at: [[0.66, ok]] }));
      Snd.play("hit", 1.1, 0.6);
      Cam.shake(1.6);
      FX.flash(HP(0.2, -0.2), 4);
      FX.puff([G.hero.pos[0] + 0.6, 0.05, 0.6], 18, { v: 5, s: 1.4 });
      await Promise.all([heroFly(1.35, 1.2), G.wait(0.9).then(() => goHome(0.7))]);
    },
    // 跺脚，把天上的石头都震下来
    async (m) => {
      m.say("call", 1);
      await new Promise((ok) => kplay(KA.rex.stomp, { at: [[0.62, ok]] }));
      quake(1.8, m.pos[0], [1, 0.7, 0.3]);
      const h = G.hero, L = [];
      for (let i = 0; i < 4; i++) {
        const x = h.pos[0] + [-0.9, 0.8, -0.1, 0.2][i], z = [0.9, 0.2, 0.5, 0.6][i];
        L.push(kLob("boulder", [x + 0.6, 8.5, z], [x, i < 2 ? 0.4 : 2.6, z], { s: i < 2 ? 0.8 : 0.95, d: 0.55, h: 0, ez: "in", spin: 5 }).then((q) => {
          shards(q.p, 12, SPEC.long.shc);
          thump(0.8, x, z);
        }));
        await G.wait(0.16);
      }
      await L[2];
      await flat(0.7);
    }
  ],
  qiao: [
    // 走上前，一记巧克力大重拳
    async (m) => {
      m.say("mad", 1);
      kplay(KA.two.walk, { loop: true, dur: 9 });
      await dash(1, -1.3, 0.75, "lin");
      quake(1, 1, [1, 0.7, 0.4]);
      const c = [[0, {}], [0.34, { idle: 0.3, body: [-0.1, -0.55, 0], shL: [0.75, 0, 0.3], haL: [-1.1, 0, 0], head: [0, 0.4, 0] }, "out"], [0.48, { body: [0.28, 0.62, 0], "body:p": [0, -0.1, 0.4], shL: [-1.52, 0, -0.25], haL: [0.05, 0, 0], head: [-0.1, -0.4, 0] }, "in"], [0.85, { body: [0.28, 0.6, 0], "body:p": [0, -0.1, 0.4], shL: [-1.5, 0, -0.25], head: [-0.1, -0.4, 0] }], [1.25, { idle: 1 }]];
      Snd.play("swish", 1, 0.5);
      await new Promise((ok) => kplay(c, { at: [[0.47, ok]] }));
      Snd.play("hit", 1.2, 0.55);
      Cam.shake(1.7);
      FX.flash(HP(0.3, 0.1), 4.4, [1, 0.75, 0.45]);
      splatHero(SPEC.qiao.shc);
      const f = heroFly(1.3, 1.2);
      await G.wait(0.5);
      kplay(KA.two.walk, { loop: true, dur: 9 });
      await goHome(0.85);
      m.stop();
      await f;
    },
    // 一把糖豆丢过来，蹦蹦跳跳砸在身上
    async (m) => {
      m.say("laugh", 1);
      kplay(KA.two.lift);
      await G.wait(0.35);
      kplay(KA.two.throw_);
      const C = [[1, 0.29, 0.48, 1], [1, 0.78, 0.23, 1], [0.29, 0.82, 0.91, 1], [0.55, 0.85, 0.35, 1], [0.75, 0.45, 1, 1]], L = [];
      for (let i = 0; i < 5; i++) {
        L.push((async () => {
          const a = m.sp.top(m), q = Props.add("ball", { p: a, s: 0.52 + i % 2 * 0.16, tint: C[i] }), z = 0.3 + i % 3 * 0.3;
          Snd.play("swish", 0.6, 0.9 + i * 0.08);
          await moveTo(q, [0.6 - i * 0.2, 0.5, z], 0.42, { h: 1.2, spin: 6, ez: "in" });
          Snd.play("bounce", 0.9, 0.8 + i * 0.1);
          await moveTo(q, HP(0, 0.3 - i * 0.15), 0.26, { h: 0.9, spin: 6 });
          Snd.play("bounce", 0.7, 1.3);
          FX.stars(q.p, 4);
          G.hero.bump(3);
          moveTo(q, [G.hero.pos[0] - rand(1, 2.4), 0.4, 1.6], 0.5, { h: 1.2, spin: 6 }).then(() => shrink(q, 0.3));
        })());
        await G.wait(0.11);
      }
      await L[0];
      await heroFly(0.9, 0.9);
      await Promise.all(L);
    }
  ],
  hei: [
    // 黑洞转起来，把星甲侠吸进去，再吐出来
    async (m) => {
      m.say("mad", 1);
      m.fast = 1;
      const h = G.hero, x0 = h.pos[0], c = () => m.at("body", 0, 0.42, 1.2);
      kplay(KA.hei.blow);
      Snd.play("wind", 1, 0.6);
      G.tween(0.3, (k) => {
        G.dim = lerp(1, 0.5, k);
      });
      const off = G.on(() => {
        const p2 = c();
        for (let i = 0; i < 4; i++) {
          const a = [p2[0] - rand(2, 9), p2[1] + rand(-3, 2.4), rand(-1, 2)];
          E.spawn({ p: a, v: p2.map((v, j) => (v - a[j]) * 1.9), dir: true, dl: 0.1, img: 5, s: rand(0.04, 0.08), life: 0.48, c: pick([[1, 0.55, 0.95], [0.6, 0.55, 1]]), a: 0.8, add: 0.6, fade: () => 1 });
        }
      });
      Snd.play("h_ow", 0.8);
      await G.tween(0.75, (k) => {
        const p2 = c(), e = k * k;
        h.pos[0] = lerp(x0, p2[0] - 0.2, e);
        h.pos[1] = (p2[1] - 1.8) * e + Math.sin(k * 3.14) * 0.5;
        h.r.rz = k * 9;
        h.scale = 1 - 0.86 * e;
      }, "lin");
      h.vis = false;
      Snd.play("pop", 1, 0.5);
      m.bump(8);
      FX.ring(c(), 3, [1, 0.5, 0.95], 0.4);
      await G.wait(0.45);
      h.vis = true;
      h.scale = 1;
      h.r.rz = 0;
      m.mt = 1;
      const p = c();
      Snd.play("burp", 0.9, 0.6);
      await G.tween(0.34, (k) => {
        h.pos[0] = lerp(p[0] - 0.4, x0, k);
        h.pos[1] = (p[1] - 1.8) * (1 - k) + Math.sin(k * 3.14) * 1;
        h.r.rz = -k * 6.283;
      }, "lin");
      off();
      h.pos = [x0, 0, 0];
      h.r.rz = 0;
      m.mt = 0;
      m.fast = 0;
      G.dim = 1;
      Cam.shake(1.3);
      FX.puff([x0, 0.05, 0.3], 16, { v: 4 });
      await heroFly(0.6, 0.3);
    },
    // 手一挥，流星砸下来
    async (m) => {
      m.say("laugh", 1);
      kplay(KA.hei.lift);
      G.dim = 0.6;
      await G.wait(0.45);
      kplay(KA.hei.throw_);
      const h = G.hero, L = [];
      for (let i = 0; i < 5; i++) {
        const x = h.pos[0] + [1.4, -1.2, 0.7, -0.4, 0][i], z = [0.2, 0.8, 1.1, 0.2, 0.5][i];
        L.push(kLob("boulder", [x + 4.5, 9, z - 1], [x, i < 4 ? 0.35 : 2.3, z], { s: 0.55 + i * 0.08, tint: [0.55, 0.25, 0.95, 0.75], d: 0.55, h: 0, ez: "in", spin: 9, trail: [0, [0.85, 0.4, 1]] }).then((q) => {
          FX.flash(q.p, 2.6, [0.9, 0.5, 1]);
          shards(q.p, 8, SPEC.hei.shc);
          thump(0.7, x, z);
        }));
        Snd.play("meteor", 0.4, 0.9 + i * 0.08);
        await G.wait(0.13);
      }
      await L[4];
      G.dim = 1;
      await heroFly(1, 1.1);
    }
  ],
  mam: [
    // 低头冲过来，长牙一挑，把星甲侠挑上天
    async (m) => {
      m.say("mad", 1);
      kplay(KA.four.walk, { loop: true, dur: 9 });
      await dash(1.1, -0.9, 0.8, "lin");
      quake(1.1, 1.1, [0.7, 0.9, 1]);
      const c = [[0, {}], [0.28, { idle: 0.3, head: [0.52, 0, 0], body: [0.06, 0, 0], "body:p": [0, -0.1, 0.2] }, "out"], [0.46, { head: [-0.62, 0, 0], body: [-0.14, 0, 0], "body:p": [0, 0.12, 0.1] }, "in"], [0.9, { head: [-0.5, 0, 0], body: [-0.1, 0, 0] }], [1.3, { idle: 1 }]];
      await new Promise((ok) => kplay(c, { at: [[0.4, ok]] }));
      Snd.play("hit", 1.1, 0.6);
      Snd.play("swish", 1, 0.6);
      Cam.shake(1.5);
      FX.flash(HP(0.3, 0), 4, [0.7, 0.9, 1]);
      const h = G.hero;
      Snd.play("h_ow", 0.9);
      red(0.7);
      const f = h.play([[0, {}], [0.62, { y: 4.6, rz: 7, shL: [-2, 0, 0.9], shR: [-2, 0, -0.9] }, "out"], [1.15, { y: 0, rz: 12.566, sy: 0.9 }, "in"], [1.28, { rz: 12.566, sy: 0.58, sx: 1.3 }, "out"], [1.8, { rz: 12.566 }]], { at: [[1.15, () => thump(1.3, h.pos[0])]] });
      await G.wait(0.6);
      kplay(KA.four.walk, { loop: true, dur: 9 });
      await goHome(0.9);
      m.stop();
      await f;
    },
    // 长鼻子一卷，喷出一大片冰雪
    async (m) => {
      kplay(KA.four.blow, { at: [[0.3, () => {
        m.mt = 1;
        m.say("call", 1.1);
        Snd.play("wind", 1, 0.7);
      }], [1.25, () => {
        m.mt = 0;
      }]] });
      await G.wait(0.42);
      const h = G.hero;
      G.wait(0.35).then(() => {
        Snd.play("freeze", 1, 0.8);
      });
      await G.tween(0.9, () => {
        const a = m.sp.mouth(m), b2 = HP(0, 0);
        for (let i = 0; i < 5; i++) E.spawn({ p: a.map((v) => v + rand(-0.15, 0.15)), v: b2.map((v, j) => (v - a[j]) * 1.7 + rand(-1, 1)), img: pick([11, 11, 4]), s: rand(0.1, 0.22), s2: rand(0.2, 0.7), life: 0.62, c: [0.86, 0.96, 1], a: 0.85, add: 0.2, vr: 4 });
      }, "lin");
      const b = Props.add("ice", { p: [h.pos[0], 1.72, 0.05], s: 0.01, r: [0, 0.2, 0], glass: [0.46, 0.8, 1, 0.52] });
      red(0.5, [0.5, 0.8, 1]);
      Snd.play("h_ow", 0.7);
      await pop(b, 1.75, 0.2);
      await G.wait(0.55);
      shards([h.pos[0], 1.8, 0.7], 40);
      Snd.play("crack", 1);
      b.dead = 1;
      await h.play(HA.shiver, { dur: 0.8 });
      h.stop();
    }
  ],
  jix: [
    // 钻头转起来，钻过来
    async (m) => {
      m.say("mad", 1);
      m.fast = 1;
      Snd.play("engine", 1, 1.5);
      await G.wait(0.35);
      kplay(KA.two.walk, { loop: true, dur: 9 });
      await dash(0.9, -1.2, 0.75, "lin");
      quake(1, 0.9, [1, 0.8, 0.3]);
      const c = [[0, {}], [0.25, { idle: 0.3, body: [-0.05, -0.5, 0], shL: [0.45, 0, 0.25], haL: [-0.6, 0, 0], head: [0, 0.4, 0] }, "out"], [0.4, { body: [0.16, 0.5, 0], "body:p": [0, 0, 0.35], shL: [-1.28, 0, -0.25], haL: [0.28, 0, 0], head: [0, -0.4, 0] }, "in"], [1.15, { body: [0.18, 0.52, 0], "body:p": [0, 0, 0.42], shL: [-1.3, 0, -0.25], haL: [0.28, 0, 0], head: [0, -0.4, 0] }], [1.5, { idle: 1 }]];
      const h = G.hero;
      await new Promise((ok) => kplay(c, { at: [[0.4, ok]] }));
      red(0.7);
      Snd.play("h_ow", 0.8);
      await G.tween(0.62, (k) => {
        h.r.x = Math.sin(k * 90) * 0.07;
        if (Math.random() < 0.9) FX.sparks(HP(0.45, 0.1), 7, { v1: 9 });
        Cam.shake(0.6);
      }, "lin");
      h.r.x = 0;
      const f = heroFly(1.2, 0.9);
      await G.wait(0.4);
      m.fast = 0;
      kplay(KA.two.walk, { loop: true, dur: 9 });
      await goHome(0.8);
      m.stop();
      await f;
    },
    // 大铁爪从上面拍下来
    async (m) => {
      m.say("call", 1);
      kplay(KA.two.walk, { loop: true, dur: 9 });
      await dash(1.2, -1.3, 0.6, "lin");
      const c = [[0, {}], [0.36, { idle: 0.3, body: [-0.18, 0.35, 0], shR: [-2.8, 0, 0.1], haR: [-0.3, 0, 0] }, "out"], [0.54, { body: [0.42, -0.25, 0], "body:p": [0, -0.2, 0.3], shR: [-1.05, 0, 0.3], haR: [0.1, 0, 0] }, "in"], [0.95, { body: [0.42, -0.25, 0], "body:p": [0, -0.2, 0.3], shR: [-1.05, 0, 0.3], haR: [0.1, 0, 0] }], [1.35, { idle: 1 }]];
      Snd.play("engine", 0.8, 0.8);
      await new Promise((ok) => kplay(c, { at: [[0.54, ok]] }));
      quake(1.5, -1.6, [1, 0.8, 0.4]);
      Snd.play("clank", 1.2, 0.55);
      FX.sparks(HP(0.2, 0.6), 30, { v1: 8 });
      red(0.6);
      await flat(0.7);
      kplay(KA.two.walk, { loop: true, dur: 9 });
      await goHome(0.8);
      m.stop();
    }
  ],
  fei: [
    // 翅膀一扇，刮起大风
    async (m) => {
      m.fast = 1;
      m.say("mad", 1);
      const h = G.hero;
      h.play((t) => ({ idle: 0.2, x: -0.9 * Math.min(1, t * 1.4) + Math.sin(t * 46) * 0.02, h: [0, -0.08, 0], chest: [0.32, 0, 0], shL: [-1.9, 0, 0.1], shR: [-1.9, 0, -0.1], elL: [-1.2, 0, 0], elR: [-1.2, 0, 0] }), { loop: true, dur: 9 });
      for (let j = 0; j < 3; j++) {
        kplay(KA.fei.stomp, { at: [[0.55, () => {
          Snd.play("wind", 1, 0.7 + j * 0.1);
          Cam.shake(0.8);
        }]] });
        await G.wait(0.36);
        await G.tween(0.34, () => {
          for (let i = 0; i < 6; i++) E.spawn({ p: [m.pos[0] - rand(0, 2), rand(0.3, 5.5), rand(-1.5, 1.6)], v: [rand(-20, -14), rand(-2, 0.4), 0], dir: true, dl: 0.12, img: 5, s: rand(0.04, 0.09), life: 0.55, c: [0.8, 0.93, 1], a: 0.8, add: 0.4, fade: () => 1 });
          if (Math.random() < 0.5) E.spawn({ p: [4, rand(0.3, 2), rand(0, 1.4)], v: [rand(-15, -11), rand(0, 2), 0], img: pick([15, 6, 4]), s: rand(0.08, 0.2), life: 0.7, c: [0.8, 0.8, 0.9], add: 0, vr: 9 });
        }, "lin");
      }
      m.fast = 0;
      h.stop();
      await heroFly(1.4, 1.5);
    },
    // 闪电吐息：一道电光从嘴里喷出来
    async (m) => {
      kplay(KA.fei.roar, { at: [[0.5, () => {
        m.mt = 1;
        m.say("mad", 1.1);
      }]] });
      G.dim = 0.5;
      Snd.play("charge", 1, 0.8);
      const off = G.on(() => {
        const p = m.sp.mouth(m);
        E.immediate.push({ p, s: rand(1.2, 2), c: [0.6, 0.95, 1], a: 0.8 });
      });
      await G.wait(0.62);
      Snd.play("zap", 1) || Snd.play("crack", 1, 1.2);
      Snd.play("beam", 1, 1.4);
      const n = G.on(() => {
        boltLine(m.sp.mouth(m), HP(0, 0.1));
      });
      red(0.8, [1, 1, 0.5]);
      Cam.shake(1.5);
      await OUCH.lei();
      n();
      off();
      m.mt = 0;
      G.dim = 1;
      await G.wait(0.2);
    }
  ]
};
const boltLine = (a, b, w = 0.16, c = [0.65, 0.95, 1]) => {
  const N = 9;
  let p = a;
  for (let i = 1; i <= N; i++) {
    const k = i / N, j = i === N ? 0 : 0.42 * Math.sin(k * 3.14), q = [0, 1, 2].map((x) => lerp(a[x], b[x], k) + rand(-j, j) * (x === 2 ? 0.4 : 1));
    for (let s = 0; s < 4; s++) {
      const u = s / 4, e = [0, 1, 2].map((x) => lerp(p[x], q[x], u));
      E.immediate.push({ p: e, s: w * 4.2, c, a: 0.55 });
      E.immediate.push({ p: e, s: w * 1.7, c: [1, 1, 0.95], a: 1 });
    }
    p = q;
  }
  E.immediate.push({ p: b, s: 2.4, c, a: 0.8 });
};
const kStrike = async () => {
  var _a;
  const m = G.mon, L = KSTR[m.key], i = m.kn_ = (((_a = m.kn_) != null ? _a : -1) + 1) % L.length;
  m.at_ = 0.9;
  Cam.to(WIDE, 0.35);
  await L[i](m);
  m.stop();
  m.fast = 0;
  m.mt = 0;
  m.pos = kHome(m);
  m.at_ = 0.6;
  G.hero.pos = [HX, 0, 0];
  G.hero.vis = true;
  G.hero.scale = 1;
  Cam.to(BAT, 0.5);
};
for (const n of ["stomp", "throw_", "gust"]) {
  const f = Strike[n];
  Strike[n] = () => G.mon.sp.king ? kStrike() : f();
}
Object.assign(MOVE, { yan: ["岩浆大爆发", "熔岩巨人要喷岩浆啦！"], niu: ["铁蹄大冲锋", "铁甲蛮牛冲过来啦！"], sha: ["大漩涡", "深海巨鲨卷起了大漩涡！"], long: ["霸王大吼", "霸王龙要大吼啦！捂住耳朵！"], qiao: ["巧克力瀑布", "巧克力巨怪要倒巧克力啦！"], hei: ["黑洞大吸力", "黑洞魔王要把东西都吸进去啦！"], mam: ["冰川暴雪", "冰原猛犸要刮大暴雪啦！"], jix: ["火箭齐发", "铁皮机甲要发射火箭啦！"], fei: ["雷霆万钧", "雷霆飞龙要放大闪电啦！"] });
for (const k of KINGK) {
  LINES["mv_" + k] = MOVE[k][1];
  LINES["fm_" + k] = MOVE[k][0] + "！";
}
Object.assign(Fx, {
  // 地裂开，一根一根岩浆柱子喷上来
  async yan(A, B, d, hit) {
    const a = A(), b = B();
    Snd.play("rumble", 1.1, 0.7);
    Cam.shake(1);
    FX.ground(b[0], 0.2, [1, 0.45, 0.1], 9, 1.2, 2.6);
    for (let i = 0; i < 6; i++) {
      const x = lerp(a[0] + d * 1.4, b[0], Math.min(1, i / 4)) + (i > 4 ? d * 0.8 : 0), z = 0.2 + i % 2 * 0.7, big = i > 3;
      if (i === 4) hit();
      Snd.play("flame", 0.8, 0.7 + i * 0.06);
      Snd.play("big", 0.3, 1 + i * 0.05);
      const col = W.beam([x, 0, z - 0.3], big ? 1.3 : 0.7, big ? 6 : 3.4, [1, 0.45, 0.12], 0, { a: 0.9 });
      G.tween(0.6, (k) => {
        col.a = 0.9 * (1 - k);
      }).then(() => {
        col.dead = 1;
      });
      for (let j = 0; j < (big ? 26 : 14); j++) E.spawn({ p: [x + rand(-0.3, 0.3), 0.1, z + rand(-0.2, 0.3)], v: [rand(-1.4, 1.4), rand(4, big ? 9.5 : 6.5), rand(-0.5, 1)], g: 9, img: pick([9, 9, 0]), s: rand(0.18, big ? 0.5 : 0.34), s2: 0.05, life: rand(0.7, 1.2), c: pick([[1, 0.42, 0.08], [1, 0.7, 0.2], [1, 0.25, 0.05]]), add: 0.7, floor: 0.06 });
      vx_("boom", { p: [x, 0.6, z], s: 0.6, s2: big ? 3.2 : 1.8, life: 0.4, pal: "h", z: 0.4 });
      await G.wait(0.12);
    }
    await G.wait(0.35);
  },
  // 冲锋：大魔王自己撞过来；星甲侠用的时候，一头铁牛的影子冲出去
  async niu(A, B, d, hit, me) {
    const b = B();
    if (me) {
      const c = (t) => {
        const a = t * 26, k = Math.cos(a);
        return { idle: 0.2, head: [0.46, 0, 0], "body:p": [0, Math.abs(Math.sin(a)) * 0.12, 0], shL: [k * 0.8, 0, 0], shR: [-k * 0.8, 0, 0], lgL: [-k * 0.7, 0, 0], lgR: [k * 0.7, 0, 0] };
      };
      kplay(c, { loop: true, dur: 9 });
      Snd.play("rumble", 1.1, 1.3);
      const off = G.on(() => {
        FX.puff([me.pos[0] + 1.6, 0.05, me.pos[2] + rand(-0.6, 0.8)], 3, { s: 1.4, v: 2.4 });
        streaks(me.pos[0] - 2, me.pos[0] + 3, 0.6, 4, 2, [1, 0.8, 0.5]);
      });
      await dash(b[0] + 2.7, -0.3, 0.42);
      off();
      hit();
      Cam.shake(1.8);
      await G.wait(0.45);
      kplay(KA.four.walk, { loop: true, dur: 9 });
      await goHome(0.8);
      return;
    }
    await kGhost("niu", A, B, d, hit);
  },
  // 大漩涡：一根水龙卷转过去
  async sha(A, B, d, hit) {
    const a = A(), b = B(), t = { p: [a[0] + d * 1.2, 0, 0.3], r: 0.1, h: 0.4, a: 0, c: [0.35, 0.75, 1] };
    W.torn.push(t);
    Snd.play("water", 1.1, 0.7);
    Snd.play("wind", 0.8, 0.7);
    const off = G.on(() => {
      for (let i = 0; i < 3; i++) {
        const w = rand(6.28), y = rand(0, t.h);
        E.spawn({ p: [t.p[0] + Math.cos(w) * t.r * (0.6 + y * 0.3), y, t.p[2] + Math.sin(w) * t.r], v: [-Math.sin(w) * 5, 2.4, Math.cos(w) * 5], g: 2, img: pick([10, 3, 8]), s: rand(0.08, 0.24), life: 0.6, c: pick([[0.4, 0.75, 1], [0.8, 0.95, 1], [0.3, 0.6, 1]]), a: 0.9, add: 0.15 });
      }
    });
    G.wait(0.62).then(hit);
    await G.tween(0.95, (k) => {
      t.p[0] = lerp(a[0] + d * 1.2, b[0], ease.io(Math.min(1, k * 1.5)));
      t.r = 0.2 + 1.35 * k;
      t.h = 0.8 + 5.2 * k;
      t.a = Math.min(1, k * 4);
    }, "lin");
    splash([b[0], 1.4, 0.8], 46);
    Snd.play("splat", 1, 0.7);
    G.tween(0.35, (k) => {
      t.a = 1 - k;
    }).then(() => {
      t.dead = 1;
      off();
    });
    await G.wait(0.25);
  },
  // 大吼：一圈一圈的声浪，石头都被吼飞了
  async long(A, B, d, hit) {
    const a = A(), b = B();
    Snd.play("k4_mad", 1.2, d < 0 ? 1 : 1.12);
    Cam.shake(1.4);
    G.wait(0.42).then(hit);
    for (let i = 0; i < 6; i++) {
      E.spawn({ p: [...a], v: b.map((v, j) => (v - a[j]) * 1.9), img: 3, s: 0.5, s2: 4.6, life: 0.62, c: i % 2 ? [1, 0.55, 0.2] : [1, 0.85, 0.45], a: 0.9, add: 0.5 });
      for (let j = 0; j < 5; j++) E.spawn({ p: [lerp(a[0], b[0], rand(0.1, 0.8)), rand(0.1, 0.5), rand(0, 1.4)], v: [d * rand(8, 14), rand(1, 5), 0], g: 7, img: pick([6, 15, 4]), s: rand(0.08, 0.22), life: 0.7, c: pick([[0.6, 0.5, 0.45], [0.5, 0.7, 0.35], [0.9, 0.85, 0.8]]), add: 0, vr: 9 });
      Cam.shake(1);
      await G.wait(0.11);
    }
    await G.wait(0.3);
  },
  // 巧克力从天上哗啦啦倒下来
  async qiao(A, B, d, hit) {
    const b = B();
    Snd.play("blub", 1, 0.55);
    Snd.play("water", 0.8, 0.55);
    const X = [-0.95, 0.75, -0.2, 1.35, -1.5], Z = [0.5, 0.7, 1.1, 0.1, 0.2];
    X.forEach((x, i) => VX.rib({ pal: "q", wet: 1, t: -i * 0.05, life: 1.25, n: 26, a: 1.35, k: 0.75, sp: 3.4, f: (u, t) => [b[0] + x + Math.sin(u * 5 + t * 7 + i * 2) * 0.07, lerp(8.6, 8.6 - Math.min(1, t / 0.36) * 8.55, u), Z[i]], w: (u) => (0.52 - 0.16 * u + (u > 0.93 ? 0.3 : 0)) * (i > 2 ? 0.7 : 1), fade: (k) => Math.min(1, k * 12) * Math.min(1, (1 - k) * 5) }));
    const drops = (n2, y, v) => {
      for (let i = 0; i < n2; i++) E.spawn({ p: [b[0] + rand(-1.5, 1.5), y, rand(0.1, 1.5)], v: [rand(-4.5, 4.5), rand(v * 0.4, v), rand(0, 2)], g: 12, img: 10, s: rand(0.07, 0.2), life: rand(0.6, 0.9), c: pick([[0.28, 0.12, 0.06], [0.4, 0.2, 0.1], [0.52, 0.29, 0.16]]), add: 0, floor: 0.05 });
    };
    G.wait(0.4).then(() => {
      hit();
      if (d < 0) mud("#4a2413", 7);
      Snd.play("splat", 1, 0.55);
      drops(26, 0.5, 7);
      for (let i = 0; i < 2; i++) VX.add("wash", { p: [b[0] + (i ? 0.5 : -0.4), 0.05, 0.8 + i * 0.4], s: 1.5, an: 1, life: 0.8, t: -i * 0.16, pal: "q", glow: 0.5, smoke: 1.4 });
    });
    let n = 0;
    const off = G.on(() => {
      if (++n % 2 === 0) drops(2, rand(0.1, 0.3), 5);
    });
    await G.wait(1.05);
    off();
    await G.wait(0.4);
  },
  // 一个小黑洞在他身边打开，什么都往里吸
  async hei(A, B, d, hit) {
    const b = B(), c = [b[0], b[1] + 0.5, b[2] + 0.4];
    Snd.play("wind", 1, 0.5);
    Snd.play("charge", 0.9, 0.5);
    let s = 0;
    const off = G.on(() => {
      E.immediate.push({ p: c, s: 3.6 * s, c: [0.9, 0.3, 1], a: 0.6 });
      E.immediate.push({ p: c, s: 1.9 * s, c: [0.02, 0, 0.05], a: 1, img: 0, add: 0 });
      E.immediate.push({ p: c, s: 1.75 * s, c: [0.01, 0, 0.03], a: 1, img: 0, add: 0 });
      E.immediate.push({ p: c, s: 2.3 * s, c: [1, 0.7, 0.95], a: 0.9, img: 3, add: 0.6, rot: G.time * 3 });
      for (let i = 0; i < 4; i++) {
        const w = rand(6.283), r = rand(2, 5), p = [c[0] + Math.cos(w) * r, c[1] + Math.sin(w) * r * 0.8, c[2] + rand(-0.5, 0.5)];
        E.spawn({ p, v: [0, 0, 0], fn: (e, dt) => {
          const k = Math.min(1, dt * 5), x = c[0] - e.p[0], y = c[1] - e.p[1];
          e.p[0] += (x - y * 0.8) * k;
          e.p[1] += (y + x * 0.8) * k;
          e.p[2] += (c[2] - e.p[2]) * k;
        }, img: pick([1, 0, 2]), s: rand(0.07, 0.2), s2: 0.02, life: 0.6, c: pick([[1, 0.6, 0.95], [0.6, 0.5, 1], [1, 0.9, 0.6]]), vr: 5 });
      }
    });
    const o = d < 0 ? G.hero : G.mon, sc = o.scale;
    await G.tween(0.55, (k) => {
      s = k;
    }, "back");
    await G.tween(0.35, (k) => {
      o.r.rz = Math.sin(k * 40) * 0.1;
    }, "lin");
    hit();
    await G.tween(0.18, (k) => {
      s = 1 + 1.4 * k;
    }, "in");
    off();
    o.r.rz = 0;
    o.scale = sc;
    UI.white(0.35, 0.3);
    FX.ring(c, 7, [1, 0.6, 1], 0.5);
    FX.flash(c, 5, [1, 0.6, 1]);
    await G.wait(0.4);
  },
  // 暴风雪里夹着大冰锥
  async mam(A, B, d, hit) {
    const b = B();
    Snd.play("wind", 1.1, 0.65);
    let n = 0;
    const off = G.on(() => {
      for (let i = 0; i < 7; i++) E.spawn({ p: [b[0] - d * rand(3, 8), rand(0.2, 6), rand(-1, 2)], v: [d * rand(13, 20), rand(-3, -1), 0], img: pick([11, 11, 4]), s: rand(0.08, 0.24), life: 0.6, c: [0.9, 0.97, 1], a: 0.85, add: 0.2, vr: 5, fade: () => 1 });
    });
    const L = [];
    for (let i = 0; i < 5; i++) {
      const x = b[0] + [-1.1, 0.9, -0.4, 0.5, 0][i], z = [0.2, 0.6, 1, 0.1, 0.5][i], q = Props.add("xice", { set: "mini", p: [x - d * 1.6, 8.2, z], s: 1 + i * 0.12, r: [0, rand(3), -d * 0.14] });
      Snd.play("freeze", 0.6, 0.8 + i * 0.08);
      L.push(moveTo(q, [x, i < 4 ? 1.1 : 2.5, z], 0.42, { ez: "in", h: 0 }).then(() => {
        q.dead = 1;
        shards(q.p, 12);
        Snd.play("crack", 0.8, 1 + i * 0.1);
        Cam.shake(0.7);
        if (!n++) hit();
      }));
      await G.wait(0.13);
    }
    await Promise.all(L);
    off();
    await G.wait(0.35);
  },
  // 一枚接一枚的小火箭
  async jix(A, B, d, hit) {
    const L = [];
    for (let i = 0; i < 6; i++) {
      const a = A(), b = B(), e = b.map((v, j) => v + [rand(-0.7, 0.7), rand(-0.7, 0.8), 0][j]), q = Props.add("xrkt", { set: "mini", p: [a[0], a[1] + 0.4, a[2]], s: 0.7, r: [0, 0.5, 0] });
      Snd.play("fly", 0.8, 0.7 + i * 0.05);
      let o = [...q.p], ang = Math.PI / 2 - d * 0.5;
      q.fn = (z, dt) => {
        const x = z.p[0] - o[0], y = z.p[1] - o[1];
        if (Math.hypot(x, y) > 1e-3) ang = Math.atan2(y, x);
        z.r[2] = ang - Math.PI / 2;
        o = [...z.p];
        const c = Math.cos(ang), n = Math.sin(ang), t = [z.p[0] - c * 0.6, z.p[1] - n * 0.6, z.p[2]];
        E.spawn({ p: [...t], v: [rand(-0.4, 0.4), rand(-0.4, 0.4), 0], img: 4, s: 0.18, s2: 0.62, life: 0.7, c: [0.88, 0.85, 0.88], a: 0.6, add: 0 });
        for (let k = 0; k < 2; k++) E.spawn({ p: [...t], v: [-c * 3, -n * 3, 0], img: k ? 0 : 9, s: 0.34, s2: 0.05, life: 0.2, c: k ? [1, 0.6, 0.2] : [1, 0.85, 0.4] });
      };
      L.push(moveTo(q, e, 0.6, { h: 2.4 + i % 3 * 0.5, ez: "in" }).then(() => {
        q.dead = 1;
        FX.flash(e, 3, [1, 0.65, 0.3]);
        VX.add("boom", { p: e, s: 1.5, life: 0.7, pal: "h", rot: rand(6) });
        FX.sparks(e, 14, { v1: 7 });
        Snd.play("big", 0.55, 1.2 + i * 0.05);
        Cam.shake(0.8);
        if (i === 1) hit();
      }));
      await G.wait(0.12);
    }
    await Promise.all(L);
    await G.wait(0.35);
  },
  // 天黑了，闪电一道接一道
  async fei(A, B, d, hit) {
    G.dim = 0.4;
    Snd.play("rumble", 1.1, 0.7);
    await G.wait(0.3);
    for (let i = 0; i < 4; i++) {
      const b = B();
      zapAt(b[0] + [-1.1, 1, -0.4, 0][i], 0.3, 1.1);
      Snd.play("crack", 0.9, 0.7 + i * 0.08);
      if (i === 2) hit();
      await G.wait(0.15);
    }
    const t0 = G.time, off = G.on(() => {
      const a = A(), b = B();
      boltLine(a, b, 0.2);
      boltLine([b[0] + rand(-1, 1), 8.5, 0], b, 0.14, [1, 0.95, 0.55]);
    });
    Cam.shake(1.6);
    UI.white(0.3, 0.25);
    Snd.play("beam", 1, 1.5);
    await G.wait(0.42);
    off();
    FX.ring(B(), 6, [0.7, 0.95, 1], 0.5);
    FX.sparks(B(), 40, { v1: 10 });
    G.dim = 1;
    void t0;
    await G.wait(0.3);
  }
});
const kGhost = async (k, A, B, d, hit) => {
  const T = await Moves.face(k), a = A(), b = B();
  if (!T) {
    hit();
    return;
  }
  const g = Stk.add(T, { p: [a[0] - d * 1.6, 2.2, 0.4], s: 0.01, a: 0, nosh: 1 });
  Snd.play("rumble", 1, 1.3);
  await G.tween(0.3, (q) => {
    g.s = 2.4 * q;
    g.a = 0.95 * q;
  }, "back");
  const x0 = g.p[0];
  await G.tween(0.4, (q) => {
    g.p[0] = lerp(x0, b[0] - d * 0.9, q);
    g.p[1] = 2.2 + Math.abs(Math.sin(q * 16)) * 0.22;
    FX.puff([g.p[0] - d, 0.05, 0.6], 1, { s: 1.2 });
  }, "in");
  hit();
  await G.tween(0.35, (q) => {
    g.p[0] = b[0] - d * 0.9 + d * 3 * q;
    g.a = 0.95 * (1 - q);
  }, "out");
  g.dead = 1;
};
const kWind = async (m) => {
  m.at_ = 1;
  m.lt = 0.1;
  m.play(MA.roar, { at: [[0.3, () => {
    m.mt = 1;
    m.say("mad", 1.2);
    Cam.shake(1);
  }]] });
  const p = m.sp.mouth(m);
  for (let i = 0; i < 14; i++) E.spawn({ p: p.map((v) => v + rand(-2.4, 2.4)), v: [0, 0, 0], fn: (q, dt) => {
    const e = m.sp.mouth(m), k = Math.min(1, dt * 4);
    for (let j = 0; j < 3; j++) q.p[j] += (e[j] - q.p[j]) * k;
  }, img: pick([0, 1]), s: rand(0.1, 0.24), s2: 0.02, life: rand(0.5, 0.9), c: m.sp.shc[0] });
  await G.wait(0.95);
};
for (const k of KINGK) WIND[k] = kWind;
FROM.jix = (m) => m.at("body", 0.58, 2.2, -0.4);
FROM.niu = (m) => m.at("head", 0, 0.2, 1.4);
FROM.hei = (m) => m.at("body", 0, 0.42, 1.3);
OUCH.yan = OUCH.hong;
OUCH.fei = OUCH.lei;
OUCH.niu = () => heroFly(1.3, 1.5);
OUCH.sha = () => heroFly(1, 1.8);
OUCH.long = () => heroFly(1.4, 1.1);
OUCH.jix = () => heroFly(1.1, 1.2);
OUCH.hei = () => heroFly(1, 1.4);
OUCH.mam = OUCH.dong;
OUCH.qiao = async () => {
  const h = G.hero;
  await oof(1.2);
  h.flash = [0.3, 0.14, 0.07, 0.8];
  G.tween(1.2, (k) => {
    h.flash = [0.3, 0.14, 0.07, 0.8 * (1 - k)];
  }).then(() => {
    h.flash = [1, 1, 1, 0];
  });
};
Object.assign(WEAK, { yan: ["w", "a"], niu: ["k", "f"], sha: ["z", "h"], long: ["k", "z"], qiao: ["h", "w"], hei: ["h", "z"], mam: ["h", "k"], jix: ["w", "z"], fei: ["a", "k"] });
for (const k of KINGK) HARD[k] = HARD[k] || [];
Object.assign(MUS, Object.fromEntries(KINGK.map((k) => [k, "battle"])));
const kVeil = (n) => {
  $("kveil").className = "full" + (n ? " v" + n : "");
};
const kBan = (n, s = 2.2, top = "大魔王") => {
  const b = $("ban"), e = el("i", "kbn");
  b.innerHTML = "";
  b.classList.add("klow");
  e.append(el("em", "", top), el("b", "", n));
  b.append(e);
  setTimeout(() => {
    e.classList.add("out");
    setTimeout(() => {
      e.remove();
      b.classList.remove("klow");
    }, 340);
  }, G.ff ? 0 : s * 1e3);
};
const kFlash = async (x = 0, a = 0.5) => {
  const m = G.mon, d = m.dark;
  zapAt(x, -4.5, 1.2);
  UI.white(a * 0.5, 0.35);
  Snd.play("crack", 0.5, 0.6);
  G.wait(0.1).then(() => Snd.play("rumble", 0.8, 0.8));
  m.dark = Math.min(d, 0.35);
  await G.wait(0.09);
  m.dark = d;
  await G.wait(0.07);
  m.dark = Math.min(d, 0.5);
  await G.wait(0.06);
  m.dark = d;
};
const KFX = {
  yan(m) {
    Fx.yan(() => m.at("body", -1, 0.5, 1), () => [m.pos[0] - 2.6, 1, 0], -1, () => {
    });
  },
  niu(m) {
    for (let i = 0; i < 40; i++) G.wait(i * 0.03).then(() => {
      for (const x of [-0.2, 0.2]) {
        const p = m.at("head", x, -0.18, 1.18), z = m.at("head", x * 1.8, -0.3, 3);
        E.spawn({ p, v: z.map((v, j) => (v - p[j]) * 1.4), img: 4, s: 0.2, s2: 1.1, life: 0.9, c: [0.95, 0.92, 0.95], a: 0.5, add: 0, drag: 1, vr: 1 });
      }
    });
    FX.sparks(m.at("haL", 0, -0.9, 0), 24, { v1: 7 });
  },
  sha(m) {
    for (let i = 0; i < 3; i++) splash([m.pos[0] + [-2.4, 0, 2][i], 0.4, 0.4], 30);
    Snd.play("water", 1, 0.6);
    G.tween(1.4, () => {
      for (let i = 0; i < 4; i++) E.spawn({ p: [m.pos[0] + rand(-3.5, 2.5), 0.1, rand(-1, 1.6)], v: [0, rand(3, 6), 0], img: 3, s: rand(0.1, 0.36), life: rand(1, 1.6), c: [0.75, 0.95, 1], a: 0.85, add: 0.3 });
    }, "lin");
  },
  long(m) {
    for (let i = 0; i < 14; i++) G.wait(i * 0.1).then(() => {
      const x = m.pos[0] + rand(-4, 2);
      E.spawn({ p: [x, 8, rand(-1, 1)], v: [0, -2, 0], g: 12, img: 6, s: rand(0.12, 0.3), life: 1.3, c: pick([[0.5, 0.42, 0.38], [0.62, 0.55, 0.48]]), add: 0, vr: 7, floor: 0.06 });
    });
  },
  qiao(m) {
    for (let i = 0; i < 46; i++) E.spawn({ p: m.at("body", rand(-1.4, 1.4), rand(-1, 1.6), 0.7), v: [rand(-5, 5), rand(2, 7), rand(0, 3)], g: 10, img: 10, s: rand(0.12, 0.34), life: rand(0.8, 1.3), c: pick([[0.95, 0.58, 0.16], [0.36, 0.17, 0.09], [0.28, 0.12, 0.06]]), add: 0, floor: 0.05 });
    Snd.play("splat", 0.9, 0.6);
  },
  hei(m) {
    m.fast = 1;
    G.wait(1.5).then(() => {
      m.fast = 0;
    });
    for (let i = 0; i < 5; i++) G.wait(i * 0.16).then(() => FX.ring(m.sp.belly(m), 7, i % 2 ? [0.6, 0.4, 1] : [1, 0.5, 0.95], 0.7));
    Snd.play("wind", 0.8, 0.5);
  },
  mam(m) {
    Snd.play("wind", 1, 0.7);
    G.tween(1.5, () => {
      for (let i = 0; i < 6; i++) E.spawn({ p: [rand(3, 9), rand(0.2, 7), rand(-3, 2)], v: [rand(-17, -10), rand(-2, 0.5), 0], img: pick([11, 11, 4]), s: rand(0.06, 0.18), life: 0.9, c: [0.9, 0.97, 1], a: 0.8, add: 0.3, vr: 4 });
    }, "lin");
  },
  jix(m) {
    m.fast = 1;
    G.wait(1.5).then(() => {
      m.fast = 0;
    });
    Snd.play("horn", 0.8, 0.6);
    Snd.play("engine", 0.9, 1.3);
    for (let i = 0; i < 8; i++) G.wait(i * 0.15).then(() => {
      FX.sparks(m.at(pick(["haL", "haR"]), 0, -0.4, 0.3), 10, { v1: 7 });
      for (const x of [-0.58, 0.58]) kPuff(m.at("body", x, 2.1, -0.5), [rand(-0.4, 0.4), rand(2, 3.4), 0], [0.3, 0.27, 0.3], 0.36, { s2: 1.5, life: 1.5 });
    });
  },
  fei(m) {
    for (let i = 0; i < 5; i++) G.wait(i * 0.22).then(() => zapAt(m.pos[0] + [-4.5, 1.8, -2.2, 3, -6][i], [-2, -4, 0.2, -1, -3][i], 1.1));
  }
};
const kingIn = async (m) => {
  const k = m.key, B = KBODY[k], fly = B === "sha" || B === "hei" || B === "fei", T = KA[B];
  m.small = 0;
  m.dark = 0.97;
  m.at_ = 0.95;
  m.lt = 0.2;
  m.stop();
  m.pos = [12, 0, KZ];
  m.ry = -1.15;
  Snd.stopMusic(0.4);
  W.signs.forEach((s) => {
    s.on = 0;
  });
  kVeil(1);
  G.storm = 0.24;
  E.env.dim = 0.5;
  G.night = 0.95;
  G.pow = 0.05;
  W.waves[6] = [0, 0, 60, 0];
  Snd.grp("vox3");
  Snd.need("king");
  Cam.to({ eye: [-1, 0.72, 10.6], tgt: [0.9, 2.1, 0], fov: 0.62, shift: 0, own: 1 }, 0);
  Snd.play("wind", 0.6, 0.6);
  await G.wait(0.35);
  if (!fly) {
    Cam.to({ eye: [0.1, 0.58, 11.6], tgt: [1.9, 3, 0], fov: 0.68, own: 1 }, 3.3, "io");
    for (let i = 0; i < 2; i++) {
      quake(0.35 + i * 0.25, 7);
      await G.wait(0.62);
    }
    kplay(T.walk, { loop: true, dur: 60 });
    const X = [12, 9.4, 7.2, 5.2, KX];
    for (let i = 0; i < 4; i++) {
      if (i === 2) kFlash(-3, 0.5);
      await G.tween(0.75, (q) => {
        m.pos[0] = lerp(X[i], X[i + 1], q * q * (3 - 2 * q));
        if (i === 3) m.ry = lerp(-1.15, -0.72, q);
      }, "lin");
      quake(0.8 + i * 0.3, m.pos[0]);
    }
    m.stop();
  } else if (B === "sha") {
    Cam.to({ eye: [0.1, 0.8, 11.6], tgt: [1.7, 2.8, 0], fov: 0.66, own: 1 }, 3.4, "io");
    Snd.play("blub", 0.8, 0.5);
    G.wait(1.2).then(() => kFlash(-3, 0.4));
    let n = 0;
    await G.tween(3.4, (q) => {
      const e = 1 - q;
      m.pos = [KX + 9 * e + Math.sin(q * 9) * 0.6 * e, -3 * e * e, KZ - 1.5 * e];
      m.ry = lerp(-1.3, -0.72, q) + Math.sin(q * 11) * 0.12 * e;
      if (++n % 2) E.spawn({ p: [m.pos[0] + rand(-2, 2), rand(0, 2), m.pos[2] + 1.6], v: [rand(-0.4, 0.4), rand(1, 2.4), 0], img: 3, s: rand(0.08, 0.3), life: 1.2, c: [0.7, 0.93, 1], a: 0.7, add: 0.3 });
      if (n % 22 === 0) {
        Snd.play("water", 0.5, 0.6);
        Cam.shake(0.4);
      }
    }, "lin");
  } else if (B === "hei") {
    Cam.to({ eye: [0.1, 0.8, 11.6], tgt: [1.8, 3.2, 0], fov: 0.66, own: 1 }, 3.4, "io");
    m.pos = [KX, 0, KZ - 1];
    m.ry = -0.72;
    Snd.play("charge", 1, 0.4);
    const c = [KX, 3.4, KZ - 1.4];
    m.scale = 0.01;
    m.fast = 1;
    G.wait(1.6).then(() => kFlash(-3, 0.4));
    await G.tween(3.2, (q) => {
      const e = smooth(0.25, 0.95, q);
      m.scale = m.sp.scale * Math.max(0.01, e);
      m.pos[1] = 2.2 * (1 - e);
      m.pos[2] = KZ - 1 + e;
      const r = 1 + 4 * Math.sin(Math.min(1, q * 1.4) * 1.57);
      E.immediate.push({ p: c, s: r * 1.7, c: [0.7, 0.2, 0.9], a: 0.4 });
      E.immediate.push({ p: c, s: r, c: [0.02, 0, 0.04], a: 1, img: 0, add: 0 });
      for (let i = 0; i < 3; i++) {
        const w = rand(6.283), R = rand(3, 7);
        E.spawn({ p: [c[0] + Math.cos(w) * R, c[1] + Math.sin(w) * R, c[2] + 0.5], v: [0, 0, 0], fn: (z, dt) => {
          const f = Math.min(1, dt * 3), x = c[0] - z.p[0], y = c[1] - z.p[1];
          z.p[0] += (x - y * 0.8) * f;
          z.p[1] += (y + x * 0.8) * f;
        }, img: pick([1, 2, 0]), s: rand(0.06, 0.2), s2: 0.02, life: 1, c: pick([[1, 0.6, 0.95], [0.6, 0.5, 1]]) });
      }
      if (Math.random() < 0.1) Cam.shake(0.3);
    }, "lin");
    m.scale = m.sp.scale;
    m.fast = 0;
  } else {
    Cam.to({ eye: [0.1, 0.7, 11.8], tgt: [1.7, 3.6, 0], fov: 0.7, own: 1 }, 3.4, "io");
    for (let i = 0; i < 3; i++) G.wait(0.3 + i * 1).then(() => kFlash([-5, 5, -1][i], 0.5));
    let w = 0;
    m.fast = 1;
    await G.tween(3.4, (q) => {
      const e = 1 - ease.out(q);
      m.pos = [KX + 5 * e, 11 * e, KZ - 3 * e];
      m.ry = lerp(-1.2, -0.72, q);
      const f = Math.floor(m.t * 1.04);
      if (f !== w) {
        w = f;
        Snd.play("wind", 0.9, 0.6);
        Cam.shake(0.6 + q * 0.6);
        FX.puff([KX - 1, 0.05, 0.4], 10, { v: 5, s: 1.4 });
      }
    }, "lin");
    m.fast = 0;
    quake(1.6, KX);
  }
  m.pos = kHome(m);
  m.ry = -0.72;
  await G.wait(0.3);
  const p = m.at("head", 0, -0.05, 0.8), bk = B === "fei" ? 2.6 : B === "four" ? 0.5 : 0;
  zapAt(-1.2, -3.5, 1.3);
  zapAt(7.5, -4, 1.2);
  UI.white(0.75, 0.5);
  Snd.play("crack", 1, 0.6);
  Snd.play("ksting", 1);
  G.tween(0.18, (q) => {
    m.dark = 0.97 * (1 - q);
  }).then(() => {
    m.dark = 0;
  });
  G.storm = 0.56;
  G.night = 0.8;
  G.pow = 0.35;
  kVeil(2);
  const P = E.asp < 1, dn = B === "rex" ? 1.1 : 2;
  Cam.to({ eye: [p[0] - 3.4, Math.max(0.9, p[1] - dn), p[2] + (P ? 6.4 : 5.6) + bk], tgt: [p[0] + 0.35, p[1] + 0.15, p[2] - 0.9], fov: 0.74, shift: 0, own: 1 }, 0);
  Cam.to({ eye: [p[0] - 2.9, Math.max(1, p[1] - dn * 0.85), p[2] + (P ? 5.6 : 4.7) + bk], tgt: [p[0] + 0.25, p[1] + 0.2, p[2] - 0.9], fov: 0.74, own: 1 }, 1.9, "lin");
  m.play(MA.roar, { at: [[0.42, () => {
    m.mt = 1;
    m.say("mad", 1.3);
    Cam.shake(1.8);
    KFX[k](m);
  }], [1.62, () => {
    m.mt = 0;
  }]] });
  await G.wait(0.46);
  kBan(m.sp.name, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = m.sp.mouth(m);
    E.spawn({ p: a, v: [-2.6, -0.8, 3.4], img: 3, s: 0.3, s2: 5, life: 0.6, c: m.sp.shc[0], a: 0.7, add: 0.5 });
    Cam.shake(1.2);
    await G.wait(0.24);
  }
  const v = say("i_" + k);
  await G.wait(0.7);
  Snd.music("king");
  Cam.to(WIDE, 0.9, "io");
  m.say("laugh", 0.9);
  await v;
};
for (const k of KINGK) {
  ENTER[k] = kingIn;
  WALK[k] = KA[KBODY[k]].walk;
}
const hueRot = (c, h) => {
  const a = Math.cos(h), b = Math.sin(h), [r, g, l] = c, f = (x, y, z) => Math.max(0, r * x + g * y + l * z);
  return [f(0.299 + 0.701 * a + 0.168 * b, 0.587 - 0.587 * a + 0.33 * b, 0.114 - 0.114 * a - 0.497 * b), f(0.299 - 0.299 * a - 0.328 * b, 0.587 + 0.413 * a + 0.035 * b, 0.114 - 0.114 * a + 0.292 * b), f(0.299 - 0.3 * a + 1.25 * b, 0.587 - 0.588 * a - 1.05 * b, 0.114 + 0.886 * a - 0.203 * b)];
};
for (const k of KINGK) {
  const t0 = SPEC[k].tick;
  if (t0) SPEC[k].tick = (m, dt) => {
    const h = m.hue;
    if (!h) return t0(m, dt);
    const s0 = E.spawn, n = E.immediate.length;
    E.spawn = (o) => s0(o.c ? Object.assign({}, o, { c: hueRot(o.c, h) }) : o);
    try {
      t0(m, dt);
    } finally {
      E.spawn = s0;
    }
    for (let i = n; i < E.immediate.length; i++) if (E.immediate[i].c) E.immediate[i].c = hueRot(E.immediate[i].c, h);
  };
}
const KGIFT = { yan: "sun", niu: "apple", sha: "fish", long: "egg", qiao: "pie", hei: "star", mam: "snowball", jix: "car", fei: "cloud" };
for (const k of KINGK) SORRY[k] = async (m) => {
  m.play(MA.bow);
  await G.wait(0.45);
  const n = KGIFT[k], q = Props.add(E.models.toy.part[n] ? n : "star", { p: m.sp.mouth(m), s: 0.01 });
  await pop(q, 0.62, 0.3);
  Snd.play("magic", 0.8, 1.3);
  m.mt = 0.4;
  await moveTo(q, [G.hero.pos[0] + 1, 1.1, 1.1], 0.7, { h: 1.6, spin: 6.283 });
  m.mt = 0;
  FX.stars(q.p, 14, { v: 4 });
  q.jv = -4;
  Snd.play("ok", 0.7, 1.2);
};
Object.assign(LINES, {
  i_yan: "大魔王，熔岩巨人来啦！他走一步，地都在抖！",
  i_niu: "大魔王，铁甲蛮牛来啦！小心他的大牛角！",
  i_sha: "大魔王，深海巨鲨来啦！快看他的大牙齿！",
  i_long: "大魔王，霸王龙来啦！他的吼声好吓人！",
  i_qiao: "大魔王，巧克力巨怪来啦！他比房子还要高！",
  i_hei: "大魔王，黑洞魔王来啦！他什么都想吸进去！",
  i_mam: "大魔王，冰原猛犸来啦！好冷好冷的风呀！",
  i_jix: "大魔王，铁皮机甲来啦！他的钻头转得飞快！",
  i_fei: "最厉害的大魔王，雷霆飞龙来啦！",
  e_yan: "他说对不起，要给大家烤面包！",
  e_niu: "他说对不起，要帮农场的伯伯拉车！",
  e_sha: "他说对不起，要带大家去海里玩！",
  e_long: "他说对不起，要给大家当滑梯！",
  e_qiao: "他说对不起，要请大家吃巧克力！",
  e_hei: "他说对不起，要把星星还给天空！",
  e_mam: "他说对不起，要用长鼻子帮大家浇花！",
  e_jix: "他说对不起，要帮大家盖房子！",
  e_fei: "他说对不起，要带大家飞上天！"
});
Object.assign(CARDTX, { yan: "以前走到哪里，烧到哪里。现在缩成小小的一个，天天给大家烤面包。", niu: "以前见谁撞谁。现在帮农场的伯伯拉车，力气可大啦。", sha: "以前张嘴就咬。现在驮着大家在海里玩。", long: "以前一吼，山都在抖。现在尾巴给小朋友当滑梯。", qiao: "以前到处滴巧克力。现在请大家排队来吃，一人一块。", hei: "以前什么都往里吸。现在把星星一颗一颗还给了天空。", mam: "以前走到哪里，哪里就结冰。现在用长鼻子帮大家浇花。", jix: "以前见什么拆什么。现在帮大家盖房子，盖得又快又好。", fei: "以前飞到哪里，雷就打到哪里。现在带着大家在天上飞。" });
