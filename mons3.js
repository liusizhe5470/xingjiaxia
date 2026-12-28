"use strict";
const petalsAt = (p, n = 14, up = 1.5) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.8, 0.8), p[1] + rand(-0.6, 0.8), p[2] + rand(-0.1, 0.6)], v: FX.dir(rand(0.8, 2.8), up), img: 4, s: rand(0.07, 0.13), life: rand(1, 2), c: pick([[1, 0.3, 0.58], [1, 0.62, 0.84], [0.9, 0.32, 0.78]]), a: 0.95, add: 0, g: 1.6, drag: 1.5, vr: rand(-4, 4) });
};
const drops = (p, n = 12, v = 3) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1] + rand(-0.2, 0.4), p[2] + rand(-0.1, 0.4)], v: FX.dir(rand(1, v), 2), g: 8, img: 10, s: rand(0.06, 0.13), life: rand(0.5, 0.9), c: pick([[0.7, 0.3, 0.07], [1, 0.82, 0.35], [1, 0.9, 0.62]]), add: 0, fade: () => 1 });
};
const ufoRay = (x, z = 0.2, w = 1.5) => {
  const b = W.beam([x, 0, z], w, 4.2, [0.55, 1, 0.62], 0, { a: 0 });
  G.tween(0.3, (k) => {
    b.a = k * 0.75;
  });
  b.off = () => G.tween(0.3, (k) => {
    b.a = 0.75 * (1 - k);
  }).then(() => {
    b.dead = 1;
  });
  return b;
};
Object.assign(SPEC, {
  pot: {
    id: 8,
    file: "m9.bin",
    dt: [1.8, 1.8, 1.8, 0.07],
    name: "花盆怪·啪嗒",
    short: "啪嗒",
    theme: "jungle",
    scale: 0.83,
    voice: "pa",
    talk: "啪嗒……啪嗒……",
    h: 3.6,
    legs: false,
    wd: 1.0526,
    lid: [0.88, 0.42, 0.03],
    ia: [0.62, 1, 0.55],
    ib: [0.06, 0.5, 0.2],
    shs: ["#ff9ad0", "#ff2f7d", "#8a0f52", "#ffe04a"],
    shc: [[1, 0.3, 0.58], [1, 0.88, 0.32], [0.4, 0.85, 0.35]],
    thr: ["egg", [0.34, 0.17, 0.06, 0.92]],
    gst: [4, [1, 0.86, 0.3]],
    idle(t, m) {
      const s = wave(t, 1.7), c = wave(t, 0.85), w = 1 - m.dizzy;
      return { body: [0, 0, 0], n0: [s * 0.05, 0, c * 0.1 * w], n1: [-s * 0.04, 0, c * 0.13 * w], head: [-m.mouth * 0.16 + s * 0.03, c * 0.12 * w, -c * 0.17 * w], shL: [s * 0.1, 0, 0.06 + wave(t, 2.6, 0.1)], shR: [-s * 0.1, 0, -0.06 + wave(t, 2.6, 0.1)], haL: [wave(t, 2.6, 0.16), 0, 0], haR: [-wave(t, 2.6, 0.16), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("head", 0, 2, 0.1),
    belly: (m) => m.at("head", -0.1, 0.3, 0.55),
    dz: ["head", 2.3, 0, 1],
    tick(m, dt) {
      if (Math.random() < dt * (m.good ? 1.6 : 0.8)) petalsAt(m.at("head", rand(-1.1, 1.1), rand(0.2, 1.7), 0.1), 1, 0.2);
    },
    part(m, p, S) {
      var _a;
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "corol" || p.n === "corol2") {
        const o = (_a = m.open) != null ? _a : 1, k = o * (1 + 0.035 * Math.sin(m.t * 2.1 + (p.n === "corol" ? 0 : 1.4)) + m.mouth * 0.07) * (1 - m.dizzy * 0.1), a = (m.sp_ || 0) * (p.n === "corol" ? 1 : -0.6);
        return k < 0.02 ? null : M4.trs(S, Math.sin(a) * 0.8 * k, 0.8 - 0.8 * k * Math.cos(a), 0, 0, 0, a, k, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 1.35);
      if (isFl(p)) return growAt(m, S, [0.3, 1.46, 0.3]);
    }
  },
  pud: {
    id: 9,
    file: "m10.bin",
    dt: [1.2, 1.2, 1.2, 0.05],
    name: "布丁怪·糯糯",
    short: "糯糯",
    theme: "candy",
    scale: 0.98,
    voice: "no",
    talk: "糯……糯……",
    h: 3.4,
    wd: 1.0472,
    lid: [0.8, 0.42, 0.06],
    ia: [1, 0.72, 0.4],
    ib: [0.62, 0.2, 0.03],
    shs: ["#fff0b0", "#ffc23a", "#8a3a08", "#ff8fb8"],
    shc: [[1, 0.8, 0.28], [0.72, 0.3, 0.07], [1, 0.6, 0.74]],
    thr: ["ball", [1, 0.12, 0.2, 0.85]],
    gst: [10, [0.75, 0.36, 0.09]],
    idle(t, m) {
      const s = wave(t, 2.4), c = wave(t, 1.2), w = 1 - m.dizzy;
      return { body: [s * 0.02 - m.mouth * 0.05, c * 0.06 * w, c * 0.045 * w], top: [wave(t - 0.16, 2.4, 0.05), 0, wave(t - 0.22, 1.2, 0.16)], shL: [s * 0.14, 0, 0.08 + c * 0.08], shR: [-s * 0.14, 0, -0.08 + c * 0.08], haL: [s * 0.2, 0, 0], haR: [0, 0, wave(t, 2.4, 0.1)] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("top", 0, 0.9, 0),
    belly: (m) => m.at("body", -0.1, 1.15, 1.05),
    dz: ["top", 1.45, 0, 0.8],
    // 一直在轻轻地晃
    tick(m, dt) {
      m.jv += Math.sin(m.t * 6.2) * dt * (4 + m.mouth * 7);
      if (!m.good && Math.random() < dt * 1.4) {
        const a = rand(-1.2, 1.2);
        E.spawn({ p: m.at("body", Math.sin(a) * 1.05, rand(1.2, 1.6), Math.cos(a) * 1.05), v: [0, -0.2, 0], g: 5, img: 10, s: rand(0.05, 0.08), life: 0.7, c: [0.62, 0.26, 0.06], add: 0, fade: () => 1 });
      }
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.03);
      if (isFl(p)) return growAt(m, S, [-0.44, 0.08, 0.34]);
    }
  },
  ali: {
    id: 10,
    file: "m11.bin",
    dt: [1.4, 1.4, 1.4, 0.06],
    name: "外星怪·叽咕",
    short: "叽咕",
    theme: "space",
    scale: 0.98,
    voice: "xi",
    talk: "叽咕……叽咕……",
    h: 3.8,
    hover: 0.34,
    legs: false,
    wd: 2.856,
    lid: [0.24, 0.52, 0.1],
    ia: [1, 0.66, 0.95],
    ib: [0.62, 0.1, 0.72],
    shs: ["#d8ff8a", "#8ae03a", "#2f6a12", "#a98bff"],
    shc: [[0.6, 1, 0.35], [0.66, 0.45, 1], [0.35, 0.92, 1]],
    thr: ["boulder", [0.52, 0.34, 0.95, 0.8]],
    gst: [3, [0.62, 1, 0.55]],
    idle(t, m) {
      const s = wave(t, 2.2), c = wave(t, 1.1), w = 1 - m.dizzy;
      return { body: [s * 0.035, 0, c * 0.085 * w], "body:p": [0, s * 0.09, 0], head: [-m.mouth * 0.12, c * 0.12 * w, -c * 0.1 * w], ring: [0, t * 1.1, 0], anL: [wave(t - 0.2, 2.2, 0.1), 0, wave(t, 3.1, 0.13)], anR: [wave(t - 0.2, 2.2, 0.1), 0, wave(t + 0.4, 3.1, 0.13)], shL: [s * 0.12, 0, 0.08 + c * 0.08], shR: [-s * 0.12, 0, -0.08 + c * 0.08], haL: [s * 0.2, 0, 0], haR: [-s * 0.2, 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.3),
    top: (m) => m.at("head", 0, 1.9, 0),
    belly: (m) => m.at("body", -0.1, 1.45, 0.85),
    dz: ["head", 1.75, 0, 1],
    tick(m, dt) {
      E.immediate.push({ p: m.at("body", 0, 0.28, 0), s: 1 + 0.12 * Math.sin(m.t * 5), c: [0.55, 0.45, 1], a: 0.3 });
      if (Math.random() < dt * 5) E.spawn({ p: m.at("body", rand(-0.6, 0.6), 0.2, rand(-0.4, 0.5)), v: [rand(-0.2, 0.2), rand(-1.4, -0.6), 0], img: 1, s: rand(0.05, 0.11), life: rand(0.4, 0.8), c: pick([[0.7, 1, 0.5], [0.6, 0.8, 1], [1, 0.7, 1]]), a: 0.8, vr: 4 });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.08, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 1.04);
      if (isFl(p)) return growAt(m, S, [-0.14, 1.32, 0.04]);
      if (p.n === "lid3") {
        const a = lerp(-1.02, 0.12, clamp(m.lid)) + (m.bl3 ? 0.75 : 0) + (m.sleep ? 0.45 : 0);
        return M4.trs(S, 0, 0, 0, a, 0, 0, 1, 1, 1);
      }
      if (p.n === "lidlo3") {
        if (m.low < 0.03 && !m.bl3) return null;
        return M4.trs(S, 0, 0, 0, lerp(0.95, 0.22, m.bl3 ? 0.9 : m.low), 0, 0, 0.985, -0.985, 0.985);
      }
    },
    emi: (m, p) => p.mat === 15 ? p.n === "antb" ? 0.55 + m.mouth * 0.9 + 0.25 * Math.sin(m.t * 5) : 0.6 + 0.35 * Math.sin(m.t * 7) : 1
  }
});
SPECS.push("pot", "pud", "ali");
Object.assign(WEAK, { pot: ["h", "k"], pud: ["h", "a"], ali: ["k", "w"] });
Object.assign(HARD, { pot: ["w"], pud: ["k"], ali: ["a"] });
Object.assign(WALK, {
  pot: (t) => {
    const q = t * 1.9, b = q % 1, h = Math.sin(b * Math.PI), l = Math.sin(b * Math.PI * 2), k = Math.floor(q) % 2 ? -1 : 1;
    return { idle: 0.35, y: h * 0.55, sy: 1 + (h - 0.45) * 0.16, sx: 1 - (h - 0.45) * 0.09, rz: k * h * 0.09, n0: [-0.1 + l * 0.2, 0, 0], n1: [0.05 + l * 0.26, 0, -k * h * 0.1], head: [-l * 0.3, 0, -k * h * 0.06], shL: [-0.5 - h * 0.7, 0, 0.35], shR: [-0.5 - h * 0.7, 0, -0.35] };
  },
  pud: (t) => {
    const a = t * 6, s = Math.sin(a), c = Math.abs(Math.cos(a));
    return { idle: 0.3, rz: s * 0.13, sy: 1 + (c - 0.5) * 0.13, sx: 1 - (c - 0.5) * 0.08, "body:p": [0, c * 0.1, 0], body: [0.05, s * 0.14, -s * 0.05], top: [0, 0, -s * 0.28], "lgL:p": [0, Math.max(0, s) * 0.24, s * 0.16], "lgR:p": [0, Math.max(0, -s) * 0.24, -s * 0.16], shL: [-0.4 + s * 0.5, 0, 0.2], shR: [-0.9 - s * 0.2, 0, -0.2] };
  },
  ali: (t) => ({ idle: 1.2, y: 0.35 + Math.sin(t * 2.2) * 0.22, rz: Math.sin(t * 2.2) * 0.14, rx: 0.16 })
});
Object.assign(ENTER, {
  async pot(m) {
    m.pos = [MX, 9, 0];
    m.ry = -0.45;
    m.stop();
    m.js = { n0: 1e-3 };
    m.open = 0.12;
    m.lt = 1;
    m.lid = 1;
    Cam.to({ eye: [1.2, 1.1, 8.6], tgt: [2.6, 1, 0], fov: 0.6, shift: 0 }, 0);
    Snd.play("whistle", 0.5, 0.8);
    await G.tween(0.62, (k) => {
      m.pos[1] = 9 * (1 - k);
    }, "in");
    m.pos[1] = 0;
    thump(1.3, MX);
    Snd.play("clank", 0.8, 0.6);
    m.bump(-5);
    await G.wait(0.75);
    for (let i = 0; i < 2; i++) {
      m.play(MA.shakeOff, { speed: 2 });
      Snd.play("tick", 0.8, 0.8 + i * 0.2);
      await G.wait(0.34);
    }
    Snd.play("up", 0.9, 0.7);
    Snd.play("grow", 0.8, 0.8);
    FX.puff([MX, 0.95, 0.1], 8, { c: [0.55, 0.36, 0.22], s: 0.5, v: 2 });
    Cam.to({ eye: [0.4, 1.5, 10.2], tgt: [2, 1.95, 0], fov: 0.6 }, 0.7, "io");
    await G.tween(0.62, (k) => {
      m.js.n0 = Math.max(1e-3, k);
      m.ry = -0.45 + (1 - k) * 5.6;
    }, "back");
    m.js = null;
    m.ry = -0.45;
    await G.wait(0.12);
    m.lt = 0.28;
    m.mt = 1;
    Snd.play("magic", 0.7, 1.2);
    await G.tween(0.45, (k) => {
      m.open = 0.12 + 0.88 * k;
    }, "back");
    m.open = 1;
    petalsAt(m.at("head", 0, 0.9, 0.4), 34, 1.6);
    Cam.shake(0.8);
    G.tween(0.4, (k) => {
      m.ry = lerp(-0.45, -0.72, k);
    });
    m.say("call", 1.1);
    const v = G.wait(1.25).then(() => say("i_pot"));
    await G.wait(0.5);
    m.mt = 0;
    m.play(WALK.pot, { loop: true, dur: wdur(m) });
    for (let i = 0; i < 2; i++) {
      await G.wait(0.526);
      thump(0.6, MX);
    }
    m.stop();
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  },
  async pud(m) {
    m.pos = [MX, 9.5, 0];
    m.ry = -0.4;
    m.stop();
    Cam.to({ eye: [1, 1.2, 9], tgt: [2.4, 1.2, 0], fov: 0.6, shift: 0 }, 0);
    Snd.play("whistle", 0.5, 0.7);
    await G.tween(0.6, (k) => {
      m.pos[1] = 9.5 * (1 - k);
    }, "in");
    m.pos[1] = 0;
    Snd.play("splat", 1, 0.7);
    Snd.play("hit", 0.5, 0.7);
    Cam.shake(1.1);
    drops([MX, 0.5, 0.6], 34, 5);
    m.lt = 1;
    m.lid = 1;
    m.play([[0, { sy: 0.16, sx: 1.55 }], [0.55, { sy: 0.2, sx: 1.5 }], [0.72, { sy: 1.42, sx: 0.8, y: 0.35 }, "out"], [0.9, { sy: 0.72, sx: 1.2 }, "in"], [1.06, { sy: 1.2, sx: 0.9 }, "out"], [1.22, { sy: 0.86, sx: 1.09 }], [1.38, { sy: 1.09, sx: 0.95 }], [1.54, { sy: 0.95, sx: 1.03 }], [1.75, {}]]);
    await G.wait(0.56);
    Snd.play("boing", 1, 0.8);
    m.lt = 0.28;
    Cam.to({ eye: [0.2, 1.6, 10.2], tgt: [2, 1.8, 0], fov: 0.6 }, 0.7, "io");
    await G.wait(0.35);
    Snd.play("boing", 0.7, 1.1);
    await G.wait(0.32);
    Snd.play("boing", 0.4, 1.4);
    G.tween(0.5, (k) => {
      m.ry = lerp(-0.4, -0.72, k);
    });
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_pud"));
    await G.wait(0.7);
    m.play((t) => {
      const q = Math.sin(t * 13);
      return { idle: 0.4, shR: [-1.6, 0, -0.3 + q * 0.35], haR: [0, 0, q * 0.5], body: [0, 0, q * 0.05], top: [0, 0, -q * 0.16] };
    }, { dur: 1.1 });
    for (let i = 0; i < 3; i++) {
      Snd.play("swish", 0.5, 1.4 + i * 0.1);
      m.bump(2.2);
      await G.wait(0.34);
    }
    m.say("laugh", 0.8);
    m.play(MA.jump, { at: [[0.62, () => {
      thump(1, MX);
      drops([MX, 0.4, 0.8], 10, 3);
    }]] });
    await v;
  },
  async ali(m) {
    const y0 = 3.2;
    m.pos = [-9, 7.6, -17];
    m.ry = -0.2;
    m.stop();
    m.js = { head: 1e-3, shL: 1e-3, shR: 1e-3 };
    m.lt = 1;
    m.lid = 1;
    Cam.to({ eye: [-0.6, 1.3, 10.8], tgt: [0.2, 3.4, -4], fov: 0.66, shift: 0 }, 0);
    Snd.play("beam", 0.7, 0.6);
    const P = [[-9, 7.6, -17], [6.5, 6.2, -12], [-4.2, 4.6, -7], [MX, y0, 0]];
    let z = 0;
    const off = G.on(() => {
      if (Math.random() < 0.8) E.spawn({ p: [m.pos[0] + rand(-0.5, 0.5), m.pos[1] + 0.8, m.pos[2]], v: [0, 0, -0.4], img: 1, s: rand(0.1, 0.22), life: 0.6, c: pick([[0.6, 1, 0.5], [0.7, 0.6, 1], [1, 0.8, 0.4]]), vr: 5 });
    });
    for (let i = 0; i < 3; i++) {
      const a = P[i], b2 = P[i + 1];
      Snd.play("swish", 0.8, 0.7 + i * 0.15);
      await G.tween([0.62, 0.55, 0.6][i], (k) => {
        for (let j = 0; j < 3; j++) m.pos[j] = lerp(a[j], b2[j], k);
        m.r.rz = -Math.sign(b2[0] - a[0]) * Math.sin(k * Math.PI) * 0.42;
      }, "io");
    }
    off();
    m.r.rz = 0;
    Cam.to({ eye: [0.4, 1.5, 10.4], tgt: [2, 2.1, 0], fov: 0.62 }, 0.8, "io");
    const b = ufoRay(MX, 0.1, 1.3);
    Snd.play("magic", 0.6, 0.7);
    await G.tween(0.9, (k) => {
      m.pos[1] = lerp(y0, 0, k);
      m.ry = lerp(-0.2, -0.72, k);
    }, "io");
    m.pos = [MX, 0, 0];
    b.off();
    FX.puff([MX, 0.05, 0.3], 14, { v: 3.6 });
    await G.wait(0.2);
    for (let i = 0; i < 3; i++) {
      Snd.play("tick", 0.8, 1.6 + i * 0.3);
      await G.wait(0.12);
    }
    Snd.play("pop", 1, 0.8);
    await G.tween(0.34, (k) => {
      const s = Math.max(1e-3, k);
      m.js.head = m.js.shL = m.js.shR = s;
    }, "back");
    m.js = null;
    FX.stars(m.sp.top(m), 12, { v: 3 });
    m.lt = 0.28;
    m.say("call", 1.1);
    const v = G.wait(1.25).then(() => say("i_ali"));
    m.play((t) => {
      const q = Math.sin(t * 9);
      return { idle: 0.8, shL: [-1.5 + q * 0.3, 0, 0.9], shR: [-1.5 - q * 0.3, 0, -0.9], head: [0, q * 0.18, 0] };
    }, { dur: 1.2 });
    await G.wait(1.2);
    z = 1;
    await G.tween(0.9, (k) => {
      m.r.ry = k * 6.283 * z;
      m.pos[1] = Math.sin(k * Math.PI) * 0.9;
    }, "io");
    m.r.ry = 0;
    m.pos[1] = 0;
    Snd.play("swish", 0.7, 1.1);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  }
});
Object.assign(SORRY, {
  async pot(m) {
    const h = G.hero;
    m.play([[0, {}], [0.35, { idle: 0.4, n0: [0, 0, 0.06], n1: [0, 0, 0.06], head: [0.1, -0.5, 0], shL: [-0.9, 0, 0.5], shR: [-0.9, 0, -0.5] }, "out"], [9, { idle: 0.4, n0: [0, 0, 0.06], n1: [0, 0, 0.06], head: [0.1, -0.5, 0], shL: [-0.9, 0, 0.5], shR: [-0.9, 0, -0.5] }]], { hold: true });
    Snd.play("engine", 0.45, 1.9);
    let v = 0, on = 1;
    const off = G.on((dt) => {
      v = on ? Math.min(17, v + dt * 26) : Math.max(0, v - dt * 14);
      m.sp_ = (m.sp_ || 0) + v * dt;
      if (on && v > 9 && Math.random() < 0.9) {
        const p = m.at("head", rand(-0.7, 0.7), rand(0.2, 1.4), 0.5);
        E.spawn({ p, v: [rand(-9, -6), rand(-0.5, 0.5), rand(0, 1.2)], dir: true, dl: 0.5, img: 5, s: 0.07, life: 0.55, c: [0.85, 0.97, 1], a: 0.7 });
        if (Math.random() < 0.25) petalsAt([p[0] - 0.6, p[1], p[2]], 1, 0);
      }
    });
    await G.wait(0.55);
    Snd.play("wind", 0.8, 1.3);
    h.wind = 3;
    h.play([[0, {}], [0.3, { chest: [-0.1, 0, 0], shL: [-0.5, 0, 1.2], shR: [-0.5, 0, -1.2], head: [-0.18, 0, 0] }, "out"], [1.5, { chest: [-0.1, 0, 0], shL: [-0.5, 0, 1.3], shR: [-0.5, 0, -1.3], head: [-0.2, 0, 0.05] }], [1.8, {}]]);
    await G.wait(1.6);
    on = 0;
    h.wind = 1;
    await G.wait(0.7);
    m.stop();
    off();
    m.sp_ = 0;
  },
  async pud(m) {
    const t = await Pic.tex("d_pudding"), q = [];
    m.play((t_) => {
      const s = Math.sin(t_ * 12);
      return { idle: 0.4, shR: [-1.5, 0, -0.2 + s * 0.3], haR: [0, 0, s * 0.4], body: [0.08, 0, s * 0.04], top: [0, 0, -s * 0.14] };
    }, { dur: 1.2 });
    if (t) for (let i = 0; i < 3; i++) {
      const s = Stk.add(t, { p: [m.pos[0] - 0.6, 1.5, 1.2], s: 0.01 }), x = [-1.75, -0.55, 0.65][i], z = [1.5, 1.9, 1.6][i];
      q.push(s);
      Snd.play("pop", 0.8, 1 + i * 0.15);
      G.tween(0.3, (k) => {
        s.s = 0.46 * k;
      }, "back");
      moveTo(s, [x, 0.46, z], 0.5, { h: 1.5 }).then(() => {
        Snd.play("boing", 0.4, 1.5 + i * 0.12);
        s.sq = -0.3;
        G.tween(0.3, (k) => {
          s.sq = -0.3 * (1 - k);
        }, "back");
      });
      await G.wait(0.24);
    }
    await G.wait(0.5);
    G.hero.play(HA.cheer);
    FX.stars([-0.5, 1.1, 1.6], 12, { v: 2.6 });
  },
  async ali(m) {
    const h = G.hero, x0 = m.pos[0], hx = h.pos[0], y = h.pos[1], c0 = { eye: Cam.eye.slice(), tgt: Cam.tgt.slice(), fov: Cam.fov, shift: Cam.shift };
    Cam.to({ eye: [(x0 + hx) / 2 - 0.4, 2.2, 14.2], tgt: [(x0 + hx) / 2 - 0.4, 2.75, 0], fov: 0.6, shift: 0 }, 0.8, "io");
    Snd.play("swish", 0.7, 0.9);
    await G.tween(0.9, (k) => {
      m.pos[0] = lerp(x0, hx + 0.1, k);
      m.pos[1] = 4.1 * k;
      m.pos[2] = -0.4 * k;
      m.r.rz = Math.sin(k * Math.PI) * 0.25;
    }, "io");
    const b = ufoRay(hx, 0, 1);
    Snd.play("magic", 0.8, 0.9);
    h.play(HA.cheer, { hold: true });
    await G.tween(0.9, (k) => {
      h.pos[1] = y + 0.85 * k;
      h.r.ry = k * 6.283;
    }, "io");
    h.r.ry = 0;
    FX.stars([hx, 2.4, 0.8], 14, { v: 2.6 });
    await G.wait(0.15);
    await G.tween(0.6, (k) => {
      h.pos[1] = y + 0.85 * (1 - k);
    }, "io");
    h.pos[1] = y;
    b.off();
    Cam.to(c0, 0.9, "io");
    await G.tween(0.7, (k) => {
      m.pos[0] = lerp(hx + 0.1, x0, k);
      m.pos[1] = 4.1 * (1 - k);
      m.pos[2] = -0.4 * (1 - k);
    }, "io");
    m.pos = [x0, 0, 0];
    m.r.rz = 0;
  }
});
const MATE3 = {
  // 花心里的种子，嗒嗒嗒嗒打出去
  async pot(q, m, o) {
    const n = 6 + o.lv * 2;
    q.mt = 1;
    q.play((t) => ({ idle: 0.4, n0: [0.1, 0, 0], n1: [0.12, 0, 0], head: [0.06 + Math.sin(t * 40) * 0.05, 0, 0], shL: [-0.9, 0, 0.6], shR: [-0.9, 0, -0.6], sx: 1 + Math.sin(t * 40) * 0.015 }), { loop: true, dur: 9 });
    Snd.play("up", 0.5, 1.2);
    await G.wait(0.25);
    await Promise.all(Array.from({ length: n }, async (_, i) => {
      await G.wait(i * 0.11);
      const b = belly(), last = i === n - 1;
      Snd.play("pop", 0.5, 1.2 + i % 3 * 0.15);
      await bolt(q.sp.mouth(q), [b[0] + rand(-0.3, 0.3), b[1] + rand(-0.6, 0.6), b[2]], 0.28, { arc: 0.25, s: 0.26, c: [1, 0.8, 0.25] });
      popNum(i + 1, [m.pos[0] - 0.6, 3.3 + i % 2 * 0.5, 1]);
      hurt({ soft: !last, big: last, v: 0.5, quiet: i % 2 && !last, clip: last ? CL.flip : CL.poke, c: [1, 0.7, 0.85] });
    }));
    q.mt = 0.1;
    q.stop();
    petalsAt(belly(), 22);
    await G.wait(0.7);
  },
  // 跳得高高的，一屁股坐上去，再弹回来
  async pud(q, m) {
    const x = q.pos[0], z = q.pos[2];
    q.play([[0, {}], [0.22, { sy: 0.6, sx: 1.25 }, "out"], [0.34, { sy: 1.25, sx: 0.86 }, "out"]], { hold: true });
    await G.wait(0.24);
    Snd.play("boing", 1, 0.7);
    await G.tween(0.62, (k) => {
      q.pos[0] = lerp(x, m.pos[0] - 0.1, k);
      q.pos[1] = Math.sin(k * Math.PI * 0.72) * 4.6;
      q.pos[2] = lerp(z, 0.5, k);
    }, "lin");
    q.stop();
    Snd.play("splat", 1, 0.6);
    hurt({ big: 1 });
    m.play([[0, { sy: 0.3, sx: 1.4 }], [0.5, { sy: 0.34, sx: 1.36 }], [0.7, { sy: 1.2, sx: 0.9 }, "out"], [0.9, {}]]);
    q.pos[1] = 1.3;
    q.bump(-8);
    drops([m.pos[0], 1.2, 0.8], 26, 5);
    thump(1.5, m.pos[0]);
    await G.wait(0.5);
    Snd.play("boing", 1, 1.1);
    await G.tween(0.6, (k) => {
      q.pos[0] = lerp(m.pos[0] - 0.1, x, k);
      q.pos[1] = 1.3 * (1 - k) + Math.sin(k * Math.PI) * 1.9;
      q.pos[2] = lerp(0.5, z, k);
    }, "lin");
    q.pos[1] = 0;
    thump(0.6, x, z);
    m.play(MA.dizzy, { loop: true, dur: 100 });
    await G.wait(0.4);
    m.stop();
  },
  // 缩小光线：大怪兽变成一点点大，再弹一个脑崩
  async ali(q, m) {
    const s0 = m.scale;
    q.play((t) => ({ idle: 0.5, shL: [-1.6, 0, 0.3], shR: [-1.6, 0, -0.3], head: [0, 0, Math.sin(t * 20) * 0.05] }), { loop: true, dur: 9 });
    Snd.play("charge", 0.7, 1.3);
    await G.wait(0.3);
    Snd.play("beam", 1, 1.2);
    const off = G.on(() => {
      const a2 = q.at("head", 0, 1, 0.6), b = belly();
      for (let i = 0; i < 3; i++) {
        const k = Math.random();
        E.spawn({ p: a2.map((v, j) => lerp(v, b[j], k)), v: [0, 0, 0], img: 3, s: 0.1 + k * 0.3, life: 0.22, c: [0.6, 1, 0.5], a: 0.8 });
      }
    });
    m.lt = 1;
    m.say("hurt");
    Snd.play("shrinkS", 1);
    await G.tween(0.9, (k) => {
      m.scale = s0 * lerp(1, 0.38, k);
      m.r.rz = Math.sin(k * 20) * 0.12 * (1 - k);
    }, "io");
    off();
    m.r.rz = 0;
    q.stop();
    await G.wait(0.25);
    const a = q.pos.slice();
    await G.tween(0.35, (k) => {
      q.pos[0] = lerp(a[0], m.pos[0] - 1.5, k);
    }, "in");
    Snd.play("pop", 1, 0.7);
    hurt({ big: 1, clip: CL.toss, c: [0.7, 1, 0.5] });
    FX.stars(belly(), 16);
    G.tween(0.5, (k) => {
      q.pos[0] = lerp(m.pos[0] - 1.5, a[0], k);
    });
    await G.wait(0.45);
    Snd.play("grow", 0.8, 1.2);
    await G.tween(0.4, (k) => {
      m.scale = lerp(s0 * 0.38, s0, k);
    }, "back");
    m.scale = s0;
    await G.wait(0.3);
  }
};
Object.assign(CARDTX, { pot: "脖子会弯，花瓣会转。以前见谁都喷种子，现在给大家当电风扇。", pud: "全身软软的，一碰就晃。以前把路弄得黏黏的，现在请大家吃布丁。", ali: "有三只眼睛，坐着飞碟来的。以前爱把东西吸走，现在带大家坐飞碟。" });
Object.assign(MUS, { pot: "jungle", pud: "candy", ali: "space" });
Object.assign(LINES, { i_pot: "小心它的种子！花盆怪来啦！准备战斗！", i_pud: "晃呀晃！布丁怪来啦！准备战斗！", i_ali: "飞碟来啦！是外星怪！准备战斗！", g_pot: "花盆小弟跳过来啦！", g_pud: "布丁小弟跳过来啦！", g_ali: "外星小弟飞过来啦！", e_pot: "它说对不起，要给大家当电风扇！", e_pud: "它说对不起，要请大家吃布丁！", e_ali: "它说对不起，要带大家坐飞碟！" });
Object.assign(LINES_E, { i_pot: "Watch out for the seeds! It's the Flower Monster! Get ready!", i_pud: "Wobble, wobble! It's the Pudding Monster! Get ready!", i_ali: "Look! A flying ship! It's the Space Monster! Get ready!", g_pot: "A little Flower Monster hops in!", g_pud: "A little Pudding Monster hops in!", g_ali: "A little Space Monster flies in!", e_pot: "It says sorry! It will be our fan! Whoosh!", e_pud: "It says sorry! Pudding for everyone!", e_ali: "It says sorry! We can ride in its ship!" });
