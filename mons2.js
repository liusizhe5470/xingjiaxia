"use strict";
const growAt = (m, S, a) => m.grow(S, a[0], a[1], a[2]), isFl = (p) => p.n === "stem" || p.n === "petal" || p.n === "fcent";
const browAt = (m, S, y) => m.good || m.sleep ? M4.trs(S, 0, y * 2 + 0.12, 0, 0, 0, 0, 1, -1, 1) : M4.trs(S, 0, (0.34 - m.ang) * 0.28, 0, 0, 0, 0, 1, 1, 1);
Object.assign(SPEC, {
  gun: {
    id: 4,
    file: "m5.bin",
    dt: [3.4, 0.8, 3.4, 0.74],
    name: "毛球怪·滚滚",
    short: "滚滚",
    theme: "farm",
    scale: 1.04,
    voice: "gu",
    talk: "咕噜……咕噜噜……",
    h: 3.3,
    wd: 0.8378,
    lid: [0.8, 0.32, 0.03],
    ia: [1, 0.8, 0.3],
    ib: [0.62, 0.22, 0.03],
    shs: ["#ffd98a", "#f08a1c", "#8a3f06", "#fff3d6"],
    shc: [[1, 0.7, 0.2], [1, 0.95, 0.82], [0.85, 0.42, 0.1]],
    thr: ["ball"],
    gst: [4, [1, 0.86, 0.55]],
    idle(t, m) {
      const s = wave(t, 3.1), c = wave(t, 1.55), w = 1 - m.dizzy, b = Math.abs(wave(t, 3.1));
      return { body: [-m.mouth * 0.16 + s * 0.02, c * 0.09 * w, c * 0.06 * w], "body:p": [0, b * 0.06, 0], shL: [-0.25 + s * 0.25, 0, 0.15 + c * 0.18], shR: [-0.25 - s * 0.25, 0, -0.15 + c * 0.18], haL: [-0.2 + s * 0.2, 0, 0], haR: [-0.2 - s * 0.2, 0, 0], lgL: [-Math.max(0, s) * 0.25, 0, 0], lgR: [-Math.max(0, -s) * 0.25, 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("body", 0, 3, 0.15),
    belly: (m) => m.at("body", -0.1, 1.25, 1.35),
    dz: ["body", 3.25, 0, 1],
    tick(m, dt) {
      if (Math.random() < dt * (m.good ? 1 : 3)) E.spawn({ p: m.at("body", rand(-1.3, 1.3), rand(0.6, 2.7), rand(0.2, 1.2)), v: [rand(-0.5, 0.5), rand(-0.2, 0.4), rand(0, 0.4)], img: 4, s: rand(0.04, 0.08), life: rand(0.9, 1.7), c: pick([[1, 0.82, 0.45], [1, 0.95, 0.82]]), a: 0.9, add: 0, vr: rand(-2, 2) });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.2);
      if (isFl(p)) return growAt(m, S, [0.34, 2.66, 0.3]);
    }
  },
  bao: {
    id: 5,
    file: "m6.bin",
    dt: [1.3, 1.3, 1.3, 0.15],
    name: "恐龙怪·暴暴",
    short: "暴暴",
    theme: "farm",
    scale: 0.98,
    voice: "ba",
    talk: "嗷……暴……呜……",
    h: 3.6,
    wd: 1.2083,
    lid: [0.03, 0.3, 0.07],
    ia: [1, 0.92, 0.28],
    ib: [0.95, 0.42, 0.02],
    shs: ["#c8f08a", "#3db54a", "#125228", "#fff0b8"],
    shc: [[0.4, 0.85, 0.32], [1, 0.92, 0.55], [1, 0.45, 0.12]],
    thr: ["boulder"],
    gst: [9, [1, 0.55, 0.12]],
    idle(t, m) {
      const s = wave(t, 1.9), c = wave(t, 0.95), w = 1 - m.dizzy, o = { body: [s * 0.02, c * 0.06 * w, c * 0.025 * w], "body:p": [0, s * 0.03, 0], head: [-m.mouth * 0.26 + s * 0.02, c * 0.1, c * 0.03], jaw: [0.05 + m.mouth * 0.46, 0, 0], shL: [s * 0.12, 0, c * 0.06], shR: [-s * 0.12, 0, c * 0.06], haL: [s * 0.25, 0, 0], haR: [-s * 0.25, 0, 0] };
      for (let i = 0; i < 5; i++) o["t" + i] = [wave(t - i * 0.22, 1.9, 0.05), wave(t - i * 0.26, 1.5, 0.1 + i * 0.04), 0];
      return o;
    },
    mouth: (m) => m.at("jaw", 0, 0.1, 1.15),
    top: (m) => m.at("head", 0, 1.2, 0.1),
    belly: (m) => m.at("body", -0.1, 1.25, 1.05),
    dz: ["head", 1.62, 0, 0.85],
    tick(m, dt) {
      if (!m.good && Math.random() < dt * 2.4) for (const x of [-0.17, 0.17]) E.spawn({ p: m.at("head", x, 0.52, 1.24), v: [rand(-0.3, 0.1), rand(0.3, 0.7), rand(0.3, 0.6)], img: 4, s: 0.06, s2: rand(0.16, 0.3), life: rand(0.7, 1.2), c: [0.92, 0.92, 0.95], a: 0.5, add: 0, vr: rand(-1, 1) });
      if (m.erupt > 0.5 && Math.random() < dt * 60) E.spawn({ p: this.mouth(m), v: [rand(-5, -2), rand(-0.5, 1.4), rand(0, 1.4)], img: 9, s: rand(0.1, 0.2), s2: rand(0.3, 0.5), life: rand(0.35, 0.6), c: pick([[1, 0.55, 0.12], [1, 0.78, 0.25]]), add: 0.8 });
    },
    part(m, p, S) {
      if (p.n === "brow") return browAt(m, S, 0.98);
      if (isFl(p)) return growAt(m, S, [-0.2, 1.04, 0.1]);
    }
  },
  jia: {
    id: 6,
    file: "m7.bin",
    dt: [1.1, 1.1, 1.1, 0.14],
    name: "螃蟹怪·夹夹",
    short: "夹夹",
    theme: "sea",
    scale: 0.94,
    voice: "ji",
    talk: "夹……夹……夹……",
    h: 3.2,
    legs: false,
    wd: 0.8055,
    lid: [0.66, 0.03, 0.02],
    ia: [0.8, 1, 0.55],
    ib: [0.08, 0.46, 0.12],
    shs: ["#ffc4a4", "#f0452c", "#86130f", "#ffe2b8"],
    shc: [[1, 0.38, 0.22], [1, 0.88, 0.62], [0.72, 0.1, 0.08]],
    thr: ["snowball", [0.95, 0.78, 0.42, 0.85]],
    gst: [3, [0.82, 0.96, 1]],
    idle(t, m) {
      const s = wave(t, 2.3), c = wave(t, 1.15), w = 1 - m.dizzy, q = Math.max(0, wave(t, 1.7)) ** 6, o = { body: [s * 0.015 - m.mouth * 0.1, c * 0.06 * w, c * 0.04 * w], "body:p": [0, 0.04 + s * 0.04, 0], shL: [s * 0.1, 0, 0.12 + c * 0.1], shR: [s * 0.1, 0, -0.12 + c * 0.1], haL: [0, 0, s * 0.12], haR: [0, 0, -s * 0.12], clL: [0, 0, -0.3 - 0.3 * s + q * 0.7], clR: [0, 0, 0.3 - 0.3 * s - q * 0.7] };
      for (let i = 0; i < 6; i++) {
        const a = t * 2.3 + i * 1.7, k = i % 2 ? -1 : 1;
        o["g" + i] = [0, 0, k * (0.04 + 0.04 * Math.sin(a))];
      }
      return o;
    },
    mouth: (m) => m.at("mou", 0, 0, 0.32),
    top: (m) => m.at("body", 0, 2.95, 0.4),
    belly: (m) => m.at("body", -0.1, 1.15, 1.05),
    dz: ["body", 3.35, 0.4, 0.9],
    tick(m, dt) {
      if (Math.random() < dt * 2.6) E.spawn({ p: m.at("mou", rand(-0.3, 0.3), -0.02, 0.3), v: [rand(-0.25, 0.1), rand(0.25, 0.6), rand(0.1, 0.3)], img: 3, s: rand(0.04, 0.11), life: rand(1, 2), c: [0.9, 1, 1], a: 0.85, add: 0.25 });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.08, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.98);
      if (isFl(p)) return growAt(m, S, [0, 2.04, -0.1]);
    }
  },
  ka: {
    id: 7,
    file: "m8.bin",
    name: "机器人怪·咔咔",
    short: "咔咔",
    theme: "sea",
    scale: 0.92,
    voice: "ka",
    talk: "咔……咔……滴……",
    h: 3.7,
    wd: 0.96,
    lid: [0.14, 0.26, 0.5],
    ia: [0.6, 1, 1],
    ib: [0.02, 0.46, 0.92],
    shs: ["#e6eef9", "#4fa2f0", "#1b3a80", "#ffc928"],
    shc: [[0.62, 0.72, 0.88], [1, 0.82, 0.22], [0.3, 0.62, 1]],
    thr: ["boulder", [0.62, 0.68, 0.8, 0.92]],
    gst: [5, [0.55, 1, 1]],
    // everything it does goes in little steps, never smoothly
    idle(t, m) {
      const st = (n, k = 1) => Math.round(Math.sin(t * n) * 2) / 2 * k, w = 1 - m.dizzy;
      return { body: [0, st(1.3, 0.07) * w, 0], "body:p": [0, st(2.6, 0.02), 0], head: [st(1.7, 0.05), st(0.9, 0.2) * w, st(1.1, 0.05)], shL: [st(1.5, 0.16), 0, 0.05], shR: [-st(1.5, 0.16), 0, -0.05], haL: [st(2.1, 0.25), 0, 0], haR: [st(1.9, 0.25), 0, 0], kj: [0, 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.3),
    top: (m) => m.at("head", 0, 1.25, 0),
    belly: (m) => m.at("body", -0.1, 1.35, 0.95),
    dz: ["head", 1.75, 0, 0.85],
    tick(m, dt) {
      E.immediate.push({ p: m.at("head", 0, 1.48, 0), s: 0.34 + 0.1 * Math.sin(m.t * 6), c: [1, 0.25, 0.18], a: 0.3 + 0.2 * Math.sin(m.t * 6) });
      if (Math.random() < dt * (m.wet > 0.3 ? 26 : m.dizzy > 0.4 ? 8 : 0.7)) {
        const p = m.at(pick(["head", "body"]), rand(-0.9, 0.9), rand(0.3, 1), 0.5);
        Snd.play("tick", 0.12, 3);
        for (let i = 0; i < 5; i++) E.spawn({ p: [...p], v: FX.dir(rand(1, 3), 1), dir: true, dl: 0.2, img: 5, s: 0.05, life: 0.3, c: [0.6, 1, 1], g: 5 });
      }
    },
    part(m, p, S) {
      var _a;
      if (isFl(p)) return growAt(m, S, [-0.46, 0.98, 0.1]);
      if (p.n === "key") return M4.trs(S, 0, 0, 0, 0, 0, m.t * ((_a = m.key_) != null ? _a : 1.8), 1, 1, 1);
    },
    emi: (m, p) => p.mat === 15 ? 0.25 + m.mouth * 2 + 0.12 * Math.sin(m.t * 5) : 1
  }
});
SPECS.push("gun", "bao", "jia", "ka");
SPEC.dong.wd = 10;
const wdur = (m) => SPEC[m.key].wd || 1.0134;
Object.assign(WEAK, { gun: ["w", "a"], bao: ["f"], jia: ["h", "f"], ka: ["w", "k"] });
Object.assign(HARD, { gun: ["k"], bao: ["h"], jia: ["w"], ka: ["f"] });
Object.assign(WALK, {
  gun: (t, m = Mons.ok.gun) => {
    const a = t * 7.5, c = 1.46 * m.scale;
    return { idle: 0, rx: a, y: c * (1 - Math.cos(a)) - 0.16 * m.scale, x: -Math.sin(m.ry) * c * Math.sin(a), z: -Math.cos(m.ry) * c * Math.sin(a), "lgL:p": [-0.1, 0.85, -0.25], "lgR:p": [0.1, 0.85, -0.25], shL: [-1.2, 0, -0.5], shR: [-1.2, 0, 0.5] };
  },
  bao: (t) => {
    const a = t * 5.2, s = Math.sin(a), c = Math.abs(Math.cos(a));
    return { idle: 0.7, rz: s * 0.07, "body:p": [0, c * 0.1, 0], body: [0.1, s * 0.16, 0], head: [0.04 + c * 0.1, -s * 0.12, 0], "lgL:p": [0, Math.max(0, s) * 0.36, s * 0.18], "lgR:p": [0, Math.max(0, -s) * 0.36, -s * 0.18], lgL: [-Math.max(0, s) * 0.35, 0, 0], lgR: [-Math.max(0, -s) * 0.35, 0, 0], shL: [-0.2 + s * 0.35, 0, 0.1], shR: [-0.2 - s * 0.35, 0, -0.1] };
  },
  jia: (t) => {
    const a = t * 7.8, s = Math.sin(a), o = { idle: 0.4, y: Math.abs(s) * 0.07, rz: Math.sin(a) * 0.04, shL: [0, 0, 0.3 + s * 0.14], shR: [0, 0, -0.3 + s * 0.14], clL: [0, 0, -0.45 + s * 0.4], clR: [0, 0, 0.45 + s * 0.4] };
    for (let i = 0; i < 6; i++) {
      const f = a + (i >> 1) * 2.09 + i % 2 * 3.14, k = i % 2 ? -1 : 1;
      o["g" + i] = [0, Math.cos(f) * 0.22, k * Math.max(0, Math.sin(f)) * 0.5];
    }
    return o;
  },
  ka: (t) => {
    const q = clamp(Math.sin(t * 6.545) * 2.4, -1, 1);
    return { idle: 0.3, rz: q * 0.06, ry: q * 0.1, "body:p": [0, (1 - Math.abs(q)) * -0.04, 0], "lgL:p": [0, Math.max(0, q) * 0.28, q * 0.16], "lgR:p": [0, Math.max(0, -q) * 0.28, -q * 0.16], shL: [q * 0.75, 0, 0], shR: [-q * 0.75, 0, 0], haL: [-0.7, 0, 0], haR: [-0.7, 0, 0], head: [0, -q * 0.08, 0] };
  }
});
const fluff = (p, n = 16) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.9, 0.9), p[1] + rand(-0.7, 0.9), p[2] + rand(-0.2, 0.9)], v: FX.dir(rand(1, 3.4), 1), img: 4, s: rand(0.07, 0.16), life: rand(0.8, 1.7), c: pick([[1, 0.8, 0.4], [1, 0.95, 0.84], [0.95, 0.55, 0.15]]), a: 0.95, add: 0, g: 0.8, drag: 1.6, vr: rand(-4, 4) });
};
const sandy = (x, n = 10, v = 3) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [x + rand(-1.2, 1.2), 0.05, rand(-0.4, 0.9)], v: [rand(-1.4, 1.4), rand(0.6, v), rand(-0.3, 1)], g: 6, img: pick([4, 6, 0]), s: rand(0.05, 0.15), life: rand(0.5, 1.1), c: pick([[1, 0.87, 0.58], [0.93, 0.74, 0.42]]), a: 0.9, add: 0, vr: rand(-4, 4) });
};
Object.assign(ENTER, {
  async gun(m) {
    m.pos = [10.4, 0, 0.5];
    m.ry = -1.571;
    Cam.to({ eye: [0.2, 1.5, 11], tgt: [0.4, 1.8, 0], fov: 0.62, shift: 0 }, 0);
    m.play(WALK.gun, { loop: true, dur: wdur(m), speed: 1.5 });
    Snd.play("rumble", 0.9, 1.5);
    const off = G.on(() => {
      if (m.pos[1] < 0.15 && Math.random() < 0.5) FX.puff([m.pos[0] - Math.sin(m.ry) * 0.9, 0.05, m.pos[2] + 0.4], 1, { s: 0.9 });
      if (Math.random() < 0.3) fluff(m.at("body", 0, 1.4, 0), 1);
    });
    await G.tween(1.05, (k) => {
      m.pos[0] = lerp(10.4, -5.4, k);
    }, "lin");
    thump(1.3, -5.4);
    Snd.play("boing", 1, 0.8);
    fluff([-5.2, 1.4, 0.5], 14);
    m.ry = 1.571;
    await G.tween(1.25, (k) => {
      m.pos[0] = lerp(-5.4, MX, k);
      m.pos[1] = Math.abs(Math.sin(k * Math.PI * 2)) * 1.9 * (1 - k * 0.6);
      if (k > 0.49 && k < 0.52) Snd.play("bounce", 0.9, 0.8);
    }, "lin");
    off();
    m.pos = [MX, 0, 0];
    m.ry = -0.72;
    m.stop();
    m.bump(-6);
    thump(1.1, MX);
    Snd.play("bounce", 1, 0.7);
    Cam.to({ eye: [0.2, 1.6, 10.2], tgt: [2, 1.8, 0], fov: 0.6 }, 0.6);
    await G.wait(0.35);
    m.play(MA.shakeOff, { at: [[0.1, () => fluff(m.at("body", 0, 1.6, 0.4), 22)], [0.4, () => fluff(m.at("body", 0, 1.6, 0.4), 16)]] });
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_gun"));
    await G.wait(1.1);
    m.mt = 0.8;
    m.play(MA.jump);
    G.wait(0.6).then(() => {
      thump(0.9, MX);
      m.mt = 0;
    });
    await G.wait(0.7);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  },
  async bao(m) {
    m.pos = [6.6, 0, -6.4];
    m.ry = -0.55;
    Cam.to({ eye: [-0.6, 1, 10.6], tgt: [2.4, 1.9, -1], fov: 0.62, shift: 0 }, 0);
    Cam.to({ eye: [0.1, 1.5, 10.2], tgt: [2, 2, 0], fov: 0.6 }, 2.6, "io");
    m.play(WALK.bao, { loop: true, dur: wdur(m) });
    let st = 0;
    const off = G.on(() => {
      const p = Math.floor((m.act ? m.act.t : 0) * 5.2 / Math.PI + 0.5);
      if (p !== st) {
        st = p;
        Cam.shake(0.7 + p * 0.12);
        Snd.play("step", 1, 0.62);
        Snd.play("big", 0.16, 0.6);
        FX.puff([m.pos[0], 0.05, m.pos[2] + 0.5], 8, { v: 3, s: 1.1 });
      }
    });
    await G.tween(2.5, (k) => {
      m.pos[0] = lerp(6.6, MX, k);
      m.pos[2] = lerp(-6.4, 0, k);
      m.ry = lerp(-0.55, -0.72, k);
    }, "lin");
    off();
    m.stop();
    m.pos = [MX, 0, 0];
    m.say("call", 1.1);
    const v = G.wait(1.35).then(() => say("i_bao"));
    m.play(MA.roar, { at: [[0.32, () => {
      m.mt = 1;
      m.erupt = 1;
      Cam.shake(1.5);
      Snd.play("flame", 0.7, 0.9);
    }], [1.5, () => {
      m.mt = 0;
      m.erupt = 0;
    }]] });
    await G.wait(0.4);
    for (let i = 0; i < 3; i++) {
      FX.ring(m.sp.mouth(m), 4.6, [1, 0.8, 0.4], 0.6);
      Cam.shake(0.8);
      await G.wait(0.3);
    }
    await G.wait(0.4);
    m.play(MA.stomp, { at: [[0.3, () => {
      thump(1.5, MX);
      FX.ground(MX, 0, [0.7, 1, 0.4], 7, 0.9, 2);
    }]] });
    m.say("laugh", 0.8);
    await v;
  },
  async jia(m) {
    m.pos = [MX, -3.6, 0.2];
    m.ry = -0.25;
    m.stop();
    Cam.to({ eye: [1.4, 1, 8.4], tgt: [2.7, 0.95, 0], fov: 0.58, shift: 0 }, 0);
    Snd.play("rumble", 0.7, 1.6);
    const dig = G.on(() => {
      if (Math.random() < 0.6) sandy(MX, 2, 2.4);
    });
    await G.wait(0.55);
    Snd.play("up", 0.7, 0.8);
    await G.tween(0.5, (k) => {
      m.pos[1] = lerp(-3.6, -2.15, k);
    }, "back");
    dig();
    m.gt = [-0.85, 0];
    Snd.play("blub", 0.5, 1.5);
    await G.wait(0.55);
    m.gt = [0.85, 0];
    Snd.play("blub", 0.5, 1.8);
    await G.wait(0.55);
    m.gt = [0, 0];
    await G.wait(0.25);
    await G.tween(0.22, (k) => {
      m.pos[1] = lerp(-2.15, -2.8, k);
    }, "in");
    Snd.play("pop", 1, 0.7);
    Snd.play("fly", 0.7, 0.8);
    sandy(MX, 40, 6);
    Cam.to({ eye: [0.4, 1.6, 10.2], tgt: [2, 1.7, 0], fov: 0.6 }, 0.5, "out");
    m.mt = 1;
    await G.tween(0.4, (k) => {
      m.pos[1] = lerp(-2.8, 1.7, k);
      m.ry = lerp(-0.25, -0.72, k);
    }, "out");
    await G.tween(0.26, (k) => {
      m.pos[1] = lerp(1.7, 0, k);
    }, "in");
    m.pos = [MX, 0, 0];
    thump(1.4, MX);
    sandy(MX, 24, 4);
    m.bump(-6);
    m.mt = 0;
    await G.wait(0.3);
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_jia"));
    m.play((t) => {
      const q = Math.sin(t * 17);
      return { idle: 0.5, body: [-0.1, 0, 0], shL: [0, 0, 0.85], shR: [0, 0, -0.85], haL: [0, 0, 0.35], haR: [0, 0, -0.35], clL: [0, 0, -0.35 - q * 0.45], clR: [0, 0, 0.35 + q * 0.45] };
    }, { dur: 1.3 });
    for (let i = 0; i < 4; i++) {
      Snd.play("clank", 0.28, 2.1 + i % 2 * 0.3);
      await G.wait(0.3);
    }
    m.play(WALK.jia, { loop: true, dur: wdur(m) });
    await G.tween(0.5, (k) => {
      m.pos[0] = MX - 1.1 * Math.sin(k * Math.PI);
    }, "lin");
    m.stop();
    m.pos[0] = MX;
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  },
  async ka(m) {
    m.pos = [MX, 10, 0];
    m.ry = -0.45;
    m.lt = 1;
    m.lid = 1;
    m.key_ = 0;
    Cam.to({ eye: [0.6, 1, 10.6], tgt: [2.4, 3.6, 0], fov: 0.64, shift: 0 }, 0);
    Cam.to({ eye: [0.3, 1.5, 10.2], tgt: [2.1, 2, 0], fov: 0.6 }, 1.7, "io");
    Snd.play("flame", 0.9, 1.2);
    Snd.play("engine", 0.6, 1.4);
    const off = G.on(() => {
      for (const x of [-0.46, 0.46]) for (let i = 0; i < 2; i++) {
        const p = m.at("root", x, 0, 0.1);
        E.spawn({ p: [p[0] + rand(-0.1, 0.1), p[1], p[2] + rand(-0.1, 0.1)], v: [rand(-0.6, 0.6), rand(-5, -3), rand(-0.3, 0.6)], img: 9, s: rand(0.14, 0.28), s2: 0.05, life: rand(0.25, 0.5), c: pick([[1, 0.6, 0.15], [0.6, 0.85, 1], [1, 0.85, 0.4]]), add: 0.8 });
      }
      if (m.pos[1] < 2.5) FX.puff([MX, 0.05, 0.4], 1, { v: 4 });
    });
    await G.tween(1.7, (k) => {
      m.pos[1] = 10 * (1 - k);
      m.r.rz = Math.sin(k * 12) * 0.05 * (1 - k);
    }, "out");
    off();
    m.pos = [MX, 0, 0];
    m.r.rz = 0;
    thump(1.3, MX);
    Snd.play("clank", 1, 0.7);
    m.bump(-5);
    await G.wait(0.3);
    m.key_ = 11;
    for (let i = 0; i < 5; i++) {
      Snd.play("tick", 0.9, 1 + i * 0.12);
      Snd.play("clank", 0.16, 1.7 + i * 0.1);
      m.bump(0.9);
      await G.wait(0.15);
    }
    m.key_ = 1.8;
    m.lt = 0.28;
    Snd.play("ok", 0.5, 1.5);
    FX.flash(m.at("eyL", 0, 0, 0.4), 1.2, [0.5, 1, 1]);
    FX.flash(m.at("eyR", 0, 0, 0.4), 1.2, [0.5, 1, 1]);
    await G.wait(0.25);
    m.say("call", 1.1);
    const v = G.wait(1.45).then(() => say("i_ka"));
    m.play((t) => {
      const q = Math.round(Math.sin(t * 7) * 1.4);
      return { idle: 0.3, head: [0, q * 0.28, 0], shL: [-1.5 + q * 0.2, 0, 0.4], shR: [-1.5 - q * 0.2, 0, -0.4], haL: [-0.6, 0, 0], haR: [-0.6, 0, 0] };
    }, { dur: 1.5 });
    await G.wait(1.5);
    m.ry = -0.72;
    m.play(MA.jump, { at: [[0.62, () => thump(1.2, MX)]] });
    await G.wait(0.8);
    m.say("laugh", 0.8);
    await v;
  }
});
Object.assign(SORRY, {
  async gun(m) {
    const h = G.hero, y = 0.55, q = Props.add("ball", { p: m.at("body", 0.3, 3.2, 0.8), s: 0.01 });
    await pop(q, 0.62);
    const A = [h.pos[0] + 1, y, 1.1], B = [m.pos[0] - 1.35, y, 1.1];
    for (const [p, r] of [[A, -7], [B, 7], [[0, y, 1.5], -5]]) {
      Snd.play("bounce", 0.9, 1.1);
      await moveTo(q, p, 0.55, { h: 1.7, spin: r });
    }
    q.idle = 1;
    m.bump(3);
    Snd.play("hehe", 0.5, 1.2);
  },
  async bao(m) {
    const q = [];
    m.play(MA.stomp, { at: [[0.3, () => {
      Snd.play("step", 0.7, 1.2);
      Cam.shake(0.3);
    }]] });
    const t = await Pic.tex("flower");
    await G.wait(0.35);
    if (t) for (let i = 0; i < 5; i++) {
      const x = [-1.55, 0.55, -0.75, 1.35, -0.1][i], z = [1.35, 1.75, 1.95, 1.2, 2.2][i], s = Stk.add(t, { p: [m.pos[0] + x - 0.35, 0.02, z], s: 0.01 });
      q.push(s);
      Snd.play("grow", 0.5, 1 + i * 0.12);
      G.tween(0.45, (k) => {
        s.s = 0.46 * k;
        s.p[1] = 0.24 * k;
      }, "back");
      FX.puff([m.pos[0] + x - 0.35, 0.05, z], 4, { s: 0.4, v: 1 });
      await G.wait(0.16);
    }
  },
  async jia(m) {
    m.play((t) => {
      const s = Math.sin(t * 22);
      return { idle: 0.5, shL: [-0.5, 0, 0.7], shR: [-0.5, 0, -0.7], haL: [0, 0, 0.4], haR: [0, 0, -0.4], clL: [0, 0, -0.4 - s * 0.5], clR: [0, 0, 0.4 + s * 0.5] };
    }, { dur: 1.3 });
    for (let i = 0; i < 22; i++) {
      const p = m.at(i % 2 ? "haL" : "haR", 0, -0.9, 0.2);
      E.spawn({ p, v: [rand(-2, 1), rand(1.5, 4), rand(0.2, 1.8)], g: 3.4, img: pick([2, 1, 15, 2]), s: rand(0.08, 0.17), life: rand(1.2, 2.2), c: pick([[1, 0.3, 0.3], [1, 0.82, 0.25], [0.4, 0.8, 1], [1, 0.55, 0.8], [0.5, 0.95, 0.5]]), add: 0, vr: rand(-7, 7), drag: 0.6 });
      if (i % 4 === 0) Snd.play("clank", 0.22, 2.3 + i % 8 * 0.06);
      await G.wait(0.055);
    }
  },
  async ka(m) {
    const q = Props.add("car", { p: [m.pos[0] - 1.5, 0.52, 1.5], s: 0.01, r: [0, -1.2, 0] });
    await pop(q, 0.62);
    m.play((t) => ({ idle: 0.4, body: [0.22, 0, 0], shR: [-1.3 + Math.sin(t * 24) * 0.22, 0, 0.1], haR: [-0.5, 0, 0] }), { dur: 0.9 });
    for (let i = 0; i < 4; i++) {
      Snd.play("clank", 0.5, 1.5 + i * 0.1);
      FX.sparks([q.p[0] + 0.3, 0.8, q.p[2] + 0.3], 8, { c: [0.6, 1, 1] });
      q.jv = 3;
      await G.wait(0.2);
    }
    Snd.play("ok", 0.7, 1.2);
    FX.stars([q.p[0], 0.9, q.p[2]], 8, { v: 2.4 });
    Snd.play("honk", 0.7);
    await moveTo(q, [G.hero.pos[0] + 0.9, 0.52, 1.6], 0.7, { ez: "io" });
    q.idle = 1;
  }
});
Object.assign(CARDTX, { gun: "毛最多。以前到处乱滚，撞倒好多东西，现在陪大家玩皮球。", bao: "力气最大。以前走路乱踩，现在帮大家种花。", jia: "夹子最快。以前见到什么就夹什么，现在帮大家剪窗花。", ka: "铁做的，肚子里会放电影。以前爱捣乱，现在帮大家修玩具。" });
Object.assign(MUS, { gun: "farm", bao: "farm", jia: "sea", ka: "sea" });
Object.assign(LINES, { i_gun: "小心！毛球怪滚过来啦！准备战斗！", i_bao: "地在摇！恐龙怪来啦！准备战斗！", i_jia: "小心它的夹子！螃蟹怪来啦！准备战斗！", i_ka: "滴滴滴！机器人怪来啦！准备战斗！", g_gun: "毛球小弟滚过来啦！", g_bao: "恐龙小弟冲上来啦！", g_jia: "螃蟹小弟冲上来啦！", g_ka: "机器人小弟冲上来啦！", e_gun: "它说对不起，要陪大家玩皮球！", e_bao: "它说对不起，要帮大家种花！", e_jia: "它说对不起，要帮大家剪窗花！", e_ka: "它说对不起，要帮大家修玩具！" });
Object.assign(LINES_E, { i_gun: "Look out! It's the Fuzzy Monster! Get ready!", i_bao: "The ground is shaking! It's the Dino Monster! Get ready!", i_jia: "Watch the claws! It's the Snappy Monster! Get ready!", i_ka: "Beep beep! It's the Robot Monster! Get ready!", g_gun: "A little Fuzzy Monster rolls in!", g_bao: "A little Dino Monster jumps in!", g_jia: "A little Snappy Monster jumps in!", g_ka: "A little Robot Monster jumps in!", e_gun: "It says sorry! It wants to play with us!", e_bao: "It says sorry! It will grow flowers!", e_jia: "It says sorry! It will make pretty paper for us!", e_ka: "It says sorry! It will fix our toys!" });
