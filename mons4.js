"use strict";
const snowAt = (p, n = 14, v = 3, up = 2) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1] + rand(-0.3, 0.4), p[2] + rand(-0.1, 0.5)], v: FX.dir(rand(1, v), up), g: 5, img: pick([11, 4, 0]), s: rand(0.06, 0.15), life: rand(0.5, 1.1), c: pick([[1, 1, 1], [0.82, 0.92, 1], [0.95, 0.98, 1]]), a: 0.95, add: 0, vr: rand(-4, 4), floor: 0.04 });
};
const zapAt = (x, z = 0.3, big = 1) => {
  const y = 2.6 * big;
  UI.white(0.35 * big, 0.22);
  Snd.play("rumble", 0.55 * big, 1.5);
  Snd.play("hit", 0.7 * big, 1.5);
  Cam.shake(0.55 * big);
  if (VX.ok) {
    VX.add(pick(["bolt0", "bolt1", "bolt2"]), { p: [x, y, z], s: y * 1.05, life: 0.3, pal: "s", a: 1, glow: 1.5, rot: rand(-0.12, 0.12) });
    VX.add("scorch", { flat: 1, p: [x, 0.04, z], s: 0.5, s2: 1.2, life: 0.8, pal: "s", a: 0.6 });
  }
  const b = W.beam([x, 0, z], 0.34 * big, 9, [1, 0.92, 0.45], 0, { a: 0.95 });
  G.tween(0.26, (k) => {
    b.a = 0.95 * (1 - k);
  }).then(() => {
    b.dead = 1;
  });
  FX.flash([x, 0.4, z], 2.2 * big, [1, 0.92, 0.5]);
  FX.sparks([x, 0.15, z], 16, { up: 3 });
};
const spinSparks = (m) => {
  const c = Math.cos(m.t * 23), s = Math.sin(m.t * 23);
  E.spawn({ p: [m.pos[0], 0.06, m.pos[2]], v: [c * rand(2, 4), rand(0.6, 2), s * rand(2, 4)], g: 7, dir: true, dl: 0.22, img: 5, s: 0.05, life: rand(0.25, 0.5), c: pick([[1, 0.85, 0.35], [1, 0.6, 0.2], [1, 1, 0.8]]) });
};
Object.assign(SPEC, {
  xue: {
    id: 11,
    file: "m12.bin",
    dt: [2, 2, 2, 0.1],
    name: "雪怪·呼噜",
    short: "呼噜",
    theme: "ice",
    scale: 0.98,
    voice: "hu",
    talk: "呼噜……呼噜……",
    h: 3.4,
    wd: 1.3659,
    lid: [0.05, 0.27, 0.745],
    ia: [1, 0.8, 0.35],
    ib: [0.62, 0.24, 0.03],
    shs: ["#ffffff", "#bcd9f8", "#4a9cf4", "#e8273f"],
    shc: [[1, 1, 1], [0.72, 0.88, 1], [0.3, 0.62, 1]],
    thr: ["snowball"],
    gst: [11, [0.88, 0.95, 1]],
    idle(t, m) {
      const s = wave(t, 1.7), c = wave(t, 0.85), w = 1 - m.dizzy;
      return { body: [-m.mouth * 0.12 + s * 0.022, c * 0.08 * w, c * 0.045 * w], shL: [s * 0.1 - 0.04, 0, 0.05 + c * 0.07], shR: [-s * 0.1 - 0.04, 0, -0.05 + c * 0.07], haL: [wave(t - 0.4, 1.7, 0.14), 0, 0], haR: [-wave(t - 0.4, 1.7, 0.14), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("body", 0, 3.02, 0),
    belly: (m) => m.at("body", -0.1, 1.1, 1.15),
    dz: ["body", 3.45, 0, 1],
    tick(m, dt) {
      if (Math.random() < dt * (m.good ? 2 : 4)) E.spawn({ p: m.at("body", rand(-1.4, 1.4), rand(1.4, 3.4), rand(0.2, 1.3)), v: [rand(-0.3, 0.3), rand(-0.8, -0.3), 0], img: 11, s: rand(0.04, 0.09), life: rand(1, 1.8), c: [0.92, 0.97, 1], a: 0.9, add: 0.2, vr: rand(-3, 3) });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.68);
      if (isFl(p)) return growAt(m, S, [0.04, 2.9, 0.24]);
    }
  },
  tuo: {
    id: 12,
    file: "m13.bin",
    dt: [1.2, 1.2, 1.2, 0.05],
    name: "陀螺怪·转转",
    short: "转转",
    theme: "toy",
    scale: 0.97,
    voice: "zu",
    talk: "转……转转……转……",
    h: 3.5,
    legs: false,
    wd: 0.8976,
    lid: [0.87, 0.43, 0.05],
    ia: [0.62, 1, 0.55],
    ib: [0.05, 0.48, 0.2],
    shs: ["#ffe08a", "#ff3d52", "#2f7bff", "#fff4dc"],
    shc: [[1, 0.3, 0.36], [0.25, 0.55, 1], [1, 0.82, 0.25]],
    thr: ["ball"],
    gst: [5, [1, 0.8, 0.35]],
    idle(t, m) {
      const w = 1 - m.dizzy, k = m.sleep ? 0.15 : 1;
      return { spin: [0, t * 1.5 * k, 0], key: [0, 0, t * 1.1 * k], body: [wave(t, 1.6, 0.065) * w - m.mouth * 0.06, 0, Math.cos(t * 1.6) * 0.065 * w], shL: [wave(t, 3.2, 0.16), 0, wave(t, 1.6, 0.12)], shR: [-wave(t, 3.2, 0.16), 0, wave(t, 1.6, 0.12)], haL: [wave(t - 0.25, 3.2, 0.2), 0, 0], haR: [-wave(t - 0.25, 3.2, 0.2), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("body", 0, 3.3, 0),
    belly: (m) => m.at("body", -0.1, 1.5, 1.2),
    dz: ["body", 3.72, 0, 1],
    tick(m, dt) {
      if (Math.random() < dt * (m.fast ? 60 : m.good ? 2 : 5)) spinSparks(m);
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.66);
      if (isFl(p)) return growAt(m, S, [0.44, 2.64, 0.26]);
    }
  },
  lei: {
    id: 13,
    file: "m14.bin",
    dt: [1.3, 1.3, 1.3, 0.06],
    name: "雷云怪·闪闪",
    short: "闪闪",
    theme: "cloud",
    scale: 0.9,
    voice: "lo",
    talk: "轰隆……轰隆隆……",
    h: 3.7,
    hover: 0.46,
    legs: false,
    wd: 3.1416,
    lid: [0.144, 0.117, 0.578],
    ia: [1, 0.95, 0.4],
    ib: [0.8, 0.46, 0.02],
    shs: ["#dfe4ff", "#8f8fe0", "#3a2f8c", "#ffc81e"],
    shc: [[0.7, 0.72, 1], [1, 0.85, 0.25], [0.42, 0.36, 0.85]],
    thr: ["boulder", [0.42, 0.38, 0.85, 0.85]],
    gst: [10, [0.45, 0.75, 1]],
    idle(t, m) {
      const s = wave(t, 1.9), c = wave(t, 0.95), w = 1 - m.dizzy;
      return { body: [s * 0.03 - m.mouth * 0.06, c * 0.09 * w, c * 0.055 * w], "body:p": [0, s * 0.1, 0], drm: [wave(t - 0.3, 1.9, 0.06), 0, wave(t, 0.95, 0.07)], shL: [wave(t, 3.8, 0.14), 0, 0.06 + c * 0.07], shR: [-wave(t, 3.8, 0.14), 0, -0.06 + c * 0.07], haL: [wave(t - 0.2, 3.8, 0.22), 0, 0], haR: [-wave(t - 0.2, 3.8, 0.22), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("body", 0, 3.35, 0),
    belly: (m) => m.at("body", -0.1, 1.45, 1.1),
    dz: ["body", 3.75, 0, 1.05],
    tick(m, dt) {
      E.immediate.push({ p: m.at("body", 0, 0.45, 0), s: 1.1 + 0.15 * Math.sin(m.t * 5), c: [0.55, 0.5, 1], a: m.good ? 0.1 : 0.22 });
      if (Math.random() < dt * (m.good ? 3 : 6)) E.spawn({ p: m.at("body", rand(-1.1, 1.1), rand(0.6, 0.9), rand(-0.4, 0.5)), v: [0, rand(-2, -1), 0], g: 6, img: 10, s: rand(0.04, 0.07), life: 0.6, c: [0.45, 0.75, 1], add: 0, fade: () => 1 });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.5);
      if (isFl(p)) return growAt(m, S, [0.04, 3.3, 0.06]);
    },
    emi: (m, p) => p.mat === 15 ? 0.62 + m.mouth * 0.7 + (m.zap || 0) * 1.6 + 0.3 * Math.max(0, Math.sin(m.t * 11) * Math.sin(m.t * 1.7)) : 1
  }
});
SPECS.push("xue", "tuo", "lei");
const lumpy = (q, n = 9) => {
  q.tint = [0.66, 0.8, 1, 0.34];
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.4, d = [Math.cos(a) * r, y, Math.sin(a) * r];
    Props.add("snowball", { p: [0, -9, 0], s: 0.01, tint: i % 3 ? [0.74, 0.86, 1, 0.26] : [0.55, 0.74, 1, 0.4], fn: (k, dt) => {
      if (q.dead) {
        k.v = k.v || [d[0] * 5 + rand(-1, 1), d[1] * 4 + rand(2, 5), 2 + d[2] * 4];
        k.p = k.p.map((u, j) => u + k.v[j] * dt);
        k.v[1] -= 15 * dt;
        k.s *= Math.max(0, 1 - 2.4 * dt);
        if (k.s < 0.06 || k.p[1] < 0) k.dead = true;
        return;
      }
      const c = Math.cos(q.r[2]), s = Math.sin(q.r[2]), x = d[0] * c - d[1] * s, z = d[0] * s + d[1] * c, e = q.s * (0.7 + i % 3 * 0.05);
      k.p = [q.p[0] + x * e, q.p[1] + z * e, q.p[2] + d[2] * e];
      k.s = q.s * (0.36 + i % 2 * 0.07);
    } });
  }
  return q;
};
Object.assign(WEAK, { xue: ["h", "f"], tuo: ["k", "w"], lei: ["a", "h"] });
Object.assign(HARD, { xue: ["w"], tuo: ["a"], lei: ["w"] });
const DRUM = (n = 1) => (t) => {
  const q = Math.sin(t * 6.283 * n), l = Math.max(0, q), r = Math.max(0, -q);
  return { idle: 0.4, shL: [-0.55 + l * 0.75, 0, -0.25], shR: [-0.55 + r * 0.75, 0, 0.25], haL: [-0.75 + l * 1.1, 0, -0.35], haR: [-0.75 + r * 1.1, 0, 0.35], drm: [Math.abs(q) * 0.1, 0, 0] };
};
Object.assign(WALK, {
  xue: (t) => {
    const a = t * 4.6, s = Math.sin(a), c = Math.abs(Math.cos(a));
    return { idle: 0.3, y: c * 0.1, rz: s * 0.1, sy: 1 + (c - 0.5) * 0.05, body: [0.06, s * 0.12, 0], "lgL:p": [0, Math.max(0, s) * 0.26, s * 0.22], "lgR:p": [0, Math.max(0, -s) * 0.26, -s * 0.22], shL: [-0.2 + s * 0.55, 0, 0.1], shR: [-0.2 - s * 0.55, 0, -0.1], haL: [-0.2, 0, 0], haR: [-0.2, 0, 0] };
  },
  tuo: (t) => {
    const a = t * 7;
    return { idle: 0.2, spin: [0, t * 14, 0], key: [0, 0, a], body: [Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12], y: Math.abs(Math.sin(a)) * 0.06, shL: [-0.3, 0, 0.55], shR: [-0.3, 0, -0.55] };
  },
  lei: (t) => ({ idle: 1.1, y: 0.3 + Math.sin(t * 2) * 0.2, rz: Math.sin(t * 2) * 0.1, rx: 0.1 })
});
Object.assign(ENTER, {
  async xue(m) {
    m.pos = [MX, 0, 0];
    m.ry = -0.45;
    m.stop();
    m.vis = false;
    Cam.to({ eye: [1.6, 1.1, 10.2], tgt: [5, 1.3, 0], fov: 0.62, shift: 0 }, 0);
    const q = lumpy(Props.add("snowball", { p: [11.5, 0.6, 0], s: 0.6 }));
    Snd.play("rumble", 0.8, 0.8);
    Cam.to({ eye: [0.6, 1.7, 11], tgt: [2.2, 1.9, 0], fov: 0.62 }, 1.7, "io");
    let x0 = 11.5, on = 1;
    G.wait(0.6).then(() => {
      if (on) Snd.play("rumble", 0.8, 0.65);
    });
    await G.tween(1.7, (k) => {
      const s = lerp(0.6, 1.72, k), x = lerp(11.5, MX, k);
      q.s = s;
      q.p = [x, s * 0.98, 0];
      q.r[2] += (x0 - x) / s;
      x0 = x;
      if (Math.random() < 0.9) snowAt([x + s * 0.7, 0.2, 0.5], 2, 2, 1);
    }, "out");
    on = 0;
    thump(1.2, MX);
    await G.wait(0.25);
    for (let i = 0; i < 3; i++) {
      Snd.play("crack", 0.5, 1.1 + i * 0.2);
      const r = q.r[2];
      await G.tween(0.2, (k) => {
        q.r[2] = r + Math.sin(k * 18) * 0.1 * (1 - k);
        q.s = 1.72 + 0.08 * Math.sin(k * Math.PI);
      }, "lin");
    }
    q.dead = 1;
    m.vis = true;
    Snd.play("splat", 1, 0.6);
    Snd.play("big", 0.8, 1.1);
    Cam.shake(1.4);
    FX.flash([MX, 1.8, 0.8], 4, [0.85, 0.95, 1]);
    snowAt([MX, 1.8, 0.6], 70, 8, 2.5);
    FX.puff([MX, 0.1, 0.4], 20, { c: [0.95, 0.98, 1], v: 4.5 });
    m.lt = 0.28;
    m.mt = 1;
    m.say("call", 1.1);
    const v = G.wait(1.2).then(() => say("i_xue"));
    m.play([[0, { sy: 0.7, sx: 1.2, shL: [-2.2, 0, 0.9], shR: [-2.2, 0, -0.9] }], [0.2, { sy: 1.12, sx: 0.94, y: 0.35, shL: [-2.7, 0, 0.7], shR: [-2.7, 0, -0.7] }, "out"], [0.45, { shL: [-2.7, 0, 0.7], shR: [-2.7, 0, -0.7] }, "in"], [1, { shL: [-2.7, 0, 0.7], shR: [-2.7, 0, -0.7] }], [1.2, {}]]);
    G.tween(0.5, (k) => {
      m.ry = lerp(-0.45, -0.72, k);
    });
    await G.wait(1.15);
    m.mt = 0;
    m.play((t) => {
      const s = Math.sin(t * 15), l = Math.max(0, s), r = Math.max(0, -s);
      return { idle: 0.3, body: [-0.1, 0, s * 0.05], shL: [-1.05 + l * 0.35, 0, -0.35], shR: [-1.05 + r * 0.35, 0, 0.35], haL: [-1.2, 0, -0.3], haR: [-1.2, 0, 0.3] };
    }, { dur: 1.25 });
    for (let i = 0; i < 6; i++) {
      Snd.play("step", 0.8, 0.8 + i % 2 * 0.1);
      m.bump(1);
      if (i % 2) snowAt(m.sp.belly(m), 3, 2);
      await G.wait(0.21);
    }
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  },
  async tuo(m) {
    m.pos = [9, 0, -4];
    m.ry = -0.72;
    m.stop();
    m.lt = 1;
    m.lid = 1;
    m.fast = 1;
    Cam.to({ eye: [-0.4, 2.2, 12.2], tgt: [1.4, 1.6, -1], fov: 0.64, shift: 0 }, 0);
    Snd.play("engine", 0.6, 1.7);
    let z = 0;
    const off = G.on(() => {
      if (++z % 14 === 0) Snd.play("swish", 0.5, 1.2);
      if (Math.random() < 0.5) FX.puff([m.pos[0], 0.05, m.pos[2]], 1, { s: 0.7, v: 2 });
    });
    await G.tween(2, (k) => {
      const a = -k * 2.25 * 6.283 - 0.5, r = 7 * Math.pow(1 - k, 1.15);
      m.pos = [MX + Math.cos(a) * r, 0, Math.min(1.2, Math.sin(a) * r * 0.55 - r * 0.1)];
      m.r.ry = a * 5;
      m.r.rz = -0.14;
    }, "out");
    off();
    m.pos = [MX, 0, 0];
    const y0 = m.r.ry % 6.2832;
    Cam.to({ eye: [0.2, 1.7, 10.4], tgt: [2, 1.8, 0], fov: 0.6 }, 0.9, "io");
    Snd.play("deflate", 0.5, 1.4);
    await G.tween(1.15, (k) => {
      m.r.ry = y0 * (1 - k) - 9 * (1 - k) * (1 - k);
      const w = 0.06 + 0.34 * k * k, a = k * 17;
      m.r.rz = Math.sin(a) * w;
      m.r.rx = Math.cos(a) * w * 0.8;
    }, "lin");
    m.r.ry = 0;
    m.fast = 0;
    m.dizzy = 0.9;
    const rz = m.r.rz, rx = m.r.rx;
    await G.tween(0.3, (k) => {
      m.r.rz = lerp(rz, 0.52, k);
      m.r.rx = lerp(rx, 0, k);
    }, "in");
    m.lt = 0;
    m.mt = 0.9;
    Snd.play("squeak", 0.8, 0.8);
    await G.wait(0.32);
    Snd.play("boing", 1, 1);
    await G.tween(0.5, (k) => {
      m.r.rz = 0.52 * (1 - k) + Math.sin(k * 14) * 0.16 * (1 - k);
    }, "out");
    m.r.rz = 0;
    G.tween(0.5, (k) => {
      m.dizzy = 0.9 * (1 - k);
    });
    m.lt = 0.28;
    m.mt = 0.4;
    m.say("call", 1.1);
    const v = G.wait(1.05).then(() => say("i_tuo"));
    await G.wait(0.35);
    m.mt = 0;
    m.play((t) => {
      const s = Math.sin(t * 17), l = Math.max(0, s), r = Math.max(0, -s);
      return { idle: 0.4, spin: [0, t * 5, 0], shL: [-1.35 - l * 0.35, 0, -0.45], shR: [-1.35 - r * 0.35, 0, 0.45], haL: [-0.3, 0, 0], haR: [-0.3, 0, 0], "haL:p": [0, -0.32 * l, 0.1 * l], "haR:p": [0, -0.32 * r, 0.1 * r], body: [0.05, s * 0.1, 0] };
    }, { dur: 1.1 });
    for (let i = 0; i < 5; i++) {
      Snd.play("swish", 0.45, 1.4 + i % 2 * 0.2);
      await G.wait(0.2);
    }
    m.say("laugh", 0.8);
    m.play(MA.jump, { at: [[0.62, () => thump(0.9, MX)]] });
    await v;
  },
  async lei(m) {
    const S0 = m.sp.scale;
    m.pos = [MX, 0, 0];
    m.ry = -0.5;
    m.stop();
    m.scale = 0.01;
    m.lt = 1;
    m.lid = 1;
    Cam.to({ eye: [0.2, 1.5, 11], tgt: [2.2, 2.4, 0], fov: 0.62, shift: 0 }, 0);
    Snd.play("wind", 0.9, 0.7);
    G.tween(0.8, (k) => {
      G.dim = lerp(1, 0.55, k);
    });
    const C = [MX, 2.4, 0], off = G.on(() => {
      for (let i = 0; i < 3; i++) {
        const a = rand(6.283), r = rand(3, 7), p = [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r * 0.5 + rand(-0.5, 0.8), rand(-2, 1)];
        E.spawn({ p, v: p.map((v2, j) => (C[j] - v2) / 0.75), img: 4, s: rand(1.1, 1.9), s2: 0.5, life: 0.72, c: pick([[0.42, 0.38, 0.72], [0.55, 0.52, 0.86], [0.32, 0.28, 0.6]]), a: 1, add: 0, fade: (k) => k < 0.15 ? k / 0.15 : 1 - k * k, vr: rand(-1, 1) });
      }
    });
    await G.wait(0.5);
    await G.tween(1.15, (k) => {
      m.scale = Math.max(0.01, S0 * k);
      m.r.ry = (1 - k) * 4;
    }, "io");
    off();
    m.scale = S0;
    m.r.ry = 0;
    m.bump(-4);
    m.lt = 0.28;
    FX.puff([MX, 1.6, 0.5], 16, { c: [0.55, 0.52, 0.85], v: 3.4 });
    m.say("mad", 0.9);
    await G.wait(0.25);
    m.play(DRUM(1.35), { loop: true, dur: 9 });
    for (let i = 0; i < 3; i++) {
      m.zap = 1;
      G.tween(0.3, (k) => {
        m.zap = 1 - k;
      });
      m.bump(1.6);
      Snd.play("hit3", 0.8, 0.5);
      Snd.play("big", 0.35, 0.8 + i * 0.12);
      zapAt([-0.6, 5, -2.6][i], [-1.4, -1.8, 0.6][i], [0.9, 0.9, 1.1][i]);
      await G.wait(0.37);
    }
    m.stop();
    G.tween(0.6, (k) => {
      G.dim = lerp(0.55, 1, k);
    });
    m.mt = 1;
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_lei"));
    G.tween(0.4, (k) => {
      m.ry = lerp(-0.5, -0.72, k);
    });
    await G.wait(0.6);
    m.mt = 0;
    m.play(DRUM(2.2), { dur: 1.1 });
    for (let i = 0; i < 5; i++) {
      Snd.play("hit3", 0.5, 0.7 + i * 0.05);
      m.bump(1);
      await G.wait(0.22);
    }
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
    G.dim = 1;
  }
});
Object.assign(SORRY, {
  async xue(m) {
    const x = -0.15, z = 1.7, A = Props.add("snowball", { p: [m.pos[0] - 0.7, 0.3, 1.3], s: 0.1 });
    m.play((t2) => ({ idle: 0.3, body: [0.22, 0, Math.sin(t2 * 8) * 0.05], shL: [-1 + Math.sin(t2 * 8) * 0.2, 0, 0.1], shR: [-1 - Math.sin(t2 * 8) * 0.2, 0, -0.1] }), { dur: 1.7 });
    Snd.play("rumble", 0.35, 1.6);
    await G.tween(0.6, (k) => {
      A.s = lerp(0.1, 0.46, k);
      A.p = [lerp(m.pos[0] - 0.7, x, k), A.s * 0.95, lerp(1.3, z, k)];
      A.r[2] = k * 7;
      if (Math.random() < 0.5) snowAt([A.p[0], 0.1, z], 1, 1.5);
    }, "io");
    const B = Props.add("snowball", { p: [m.pos[0] - 0.5, 1.4, 1.2], s: 0.1 });
    pop(B, 0.32, 0.2);
    Snd.play("pop", 0.8, 1.2);
    await moveTo(B, [x, 1.12, z], 0.4, { h: 0.8, spin: 6 });
    Snd.play("bounce", 0.7, 1.2);
    A.jv = B.jv = -4;
    const t = await Pic.tex("snowman");
    if (t) {
      FX.puff([x, 0.9, z], 10, { c: [1, 1, 1], v: 2 });
      A.dead = B.dead = 1;
      const s = Stk.add(t, { p: [x, 0.86, z], s: 0.01 });
      Snd.play("magic", 0.7, 1.2);
      await pop(s, 0.92, 0.3);
    }
    snowAt([x, 1.6, z], 20, 3);
    G.hero.play(HA.cheer);
    await G.wait(0.3);
  },
  async tuo(m) {
    const h = G.hero, x0 = m.pos[0], hx = h.pos[0], hr = h.ry;
    m.fast = 1;
    Snd.play("engine", 0.35, 2);
    h.play(HA.cheer, { hold: true });
    await G.tween(0.45, (k) => {
      m.pos[0] = lerp(x0, x0 - 0.35, k);
      h.pos[0] = lerp(hx, hx + 0.3, k);
    }, "io");
    const cx = (m.pos[0] + h.pos[0]) / 2, r = (m.pos[0] - h.pos[0]) / 2;
    Snd.play("magic", 0.6, 1.3);
    await G.tween(1.7, (k) => {
      const a = k * 6.2832 * 2;
      m.pos = [cx + Math.cos(a) * r, 0, Math.sin(a) * r * 0.8];
      h.pos = [cx - Math.cos(a) * r, Math.abs(Math.sin(k * 25)) * 0.16, 0.1 - Math.sin(a) * r * 0.8];
      m.r.ry = a;
      h.ry = hr + a;
      if (Math.random() < 0.7) E.spawn({ p: [cx + rand(-1.6, 1.6), rand(0.2, 2.6), rand(-1, 1.4)], v: [0, rand(0.6, 1.6), 0], img: pick([2, 1, 7]), s: rand(0.08, 0.17), life: 0.8, c: pick([[1, 0.85, 0.35], [1, 0.5, 0.6], [0.45, 0.7, 1]]), add: 0, vr: 3 });
    }, "io");
    m.fast = 0;
    m.r.ry = 0;
    h.ry = hr;
    h.pos[1] = 0;
    h.pos[2] = 0.1;
    await G.tween(0.35, (k) => {
      m.pos[0] = lerp(x0 - 0.35, x0, k);
      h.pos[0] = lerp(hx + 0.3, hx, k);
    }, "io");
    m.pos[2] = 0;
    FX.stars([cx, 2.2, 0.8], 12, { v: 2.6 });
  },
  async lei(m) {
    const X = [-2.7, -1.6, -0.5, 0.5], T = await Pic.tex("flower"), R = await Pic.tex("d_rainbow").catch(() => null), x0 = m.pos[0];
    m.play(DRUM(0.9), { loop: true, dur: 9 });
    Snd.play("water", 0.4, 1.5);
    G.tween(1.5, (k) => {
      m.pos[0] = lerp(x0, x0 - 1, Math.sin(k * Math.PI));
    }, "lin");
    const off = G.on(() => {
      for (let i = 0; i < 2; i++) E.spawn({ p: [rand(-3.4, 1.4), 4.4, rand(0.6, 2)], v: [0, -5, 0], g: 6, img: 10, s: rand(0.04, 0.08), life: 0.7, c: [0.55, 0.82, 1], add: 0, fade: () => 1 });
    });
    for (let i = 0; i < 4; i++) {
      if (T) {
        const f = Stk.add(T, { p: [X[i], 0.02, 1.7 + i % 2 * 0.3], s: 0.01 });
        Snd.play("pop", 0.6, 1 + i * 0.15);
        G.tween(0.45, (k) => {
          f.s = 0.44 * k;
          f.p[1] = 0.42 * k;
        }, "back");
      }
      await G.wait(0.3);
    }
    off();
    m.stop();
    if (R) {
      const r = Stk.add(R, { p: [-1.1, 2.9, -1], s: 0.01, a: 0.95 });
      Snd.play("magic", 0.8, 1.3);
      await pop(r, 1.35, 0.45);
      FX.stars([-1.1, 3.4, 0.4], 14, { v: 2.6 });
    }
    await G.wait(0.3);
  }
});
const MATE4 = {
  // 滚一个雪球，越滚越大，把怪兽撞飞
  async xue(q, m, o) {
    const s1 = 1 + 0.22 * o.lv, b = lumpy(Props.add("snowball", { p: [q.pos[0] + 0.9, 0.3, 0.9], s: 0.1 }));
    q.play((t) => ({ idle: 0.3, body: [0.2, 0, 0], shL: [-1.2 + Math.sin(t * 9) * 0.3, 0, 0], shR: [-1.2 - Math.sin(t * 9) * 0.3, 0, 0] }), { dur: 1.1 });
    Snd.play("rumble", 0.8, 1.2);
    const x = q.pos[0] + 0.9, X = m.pos[0] - 1.1;
    await G.tween(1.05, (k) => {
      b.s = lerp(0.15, s1, k);
      b.p = [lerp(x, X, k), b.s * 0.97, 0.7];
      b.r[2] = -k * 9;
      snowAt([b.p[0] - b.s * 0.7, 0.15, 0.9], 1, 2);
    }, "in");
    b.dead = 1;
    Snd.play("splat", 1, 0.7);
    snowAt([X + 0.6, 1.4, 0.8], 60, 8, 3);
    hurt({ big: 1, clip: CL.toss, c: [0.85, 0.95, 1] });
    await G.wait(0.8);
  },
  // 变成一阵旋风，叮叮当当撞好几下
  async tuo(q, m, o) {
    const a = q.pos.slice(), n = 3 + o.lv, r0 = q.r.ry;
    q.fast = 1;
    Snd.play("engine", 0.7, 1.9);
    await G.tween(0.35, (k) => {
      q.r.ry = r0 + k * 9;
    }, "in");
    for (let i = 0; i < n; i++) {
      const last = i === n - 1, s = i % 2 ? 1 : -1, p = q.pos.slice(), t = [m.pos[0] + s * 1.35, 0, 0.55];
      await G.tween(i ? 0.26 : 0.34, (k) => {
        for (let j = 0; j < 3; j += 2) q.pos[j] = lerp(p[j], t[j], k);
        q.pos[2] += Math.sin(k * Math.PI) * 1.1;
        q.r.ry += 0.9;
        q.r.rz = 0.2 * s;
      }, "io");
      Snd.play("clank", 0.8, 1.1 + i * 0.12);
      FX.sparks([m.pos[0] + s * 0.7, 1.6, 0.9], 14);
      popNum(i + 1, [m.pos[0] + s * 0.6, 3.3, 1]);
      hurt({ soft: !last, big: last, v: 0.55, quiet: i % 2 && !last, clip: last ? CL.flip : s > 0 ? CL.pat : CL.poke, c: [1, 0.85, 0.4] });
    }
    await G.tween(0.5, (k) => {
      for (let j = 0; j < 3; j++) q.pos[j] = lerp(q.pos[j], a[j], k);
      q.r.ry *= 0.9;
      q.r.rz *= 0.9;
    }, "io");
    q.pos = a;
    q.r.ry = r0;
    q.r.rz = 0;
    q.fast = 0;
    await G.wait(0.3);
  },
  // 飘到怪兽头顶，敲鼓，一道一道雷劈下来
  async lei(q, m, o) {
    const a = q.pos.slice(), n = 2 + o.lv;
    Snd.play("wind", 0.6, 1.2);
    await G.tween(0.7, (k) => {
      q.pos[0] = lerp(a[0], m.pos[0] - 0.2, k);
      q.pos[1] = lerp(a[1], 3.3, k);
      q.pos[2] = lerp(a[2], -0.3, k);
    }, "io");
    q.play(DRUM(1.5), { loop: true, dur: 9 });
    G.tween(0.3, (k) => {
      G.dim = 1 - 0.35 * k;
    });
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      q.zap = 1;
      G.tween(0.3, (k) => {
        q.zap = 1 - k;
      });
      Snd.play("hit3", 0.8, 0.6);
      zapAt(m.pos[0] + rand(-0.4, 0.4), 0.5, last ? 1.15 : 0.85);
      popNum(i + 1, [m.pos[0] - 0.7, 3 + i % 2 * 0.4, 1.2]);
      hurt({ soft: !last, big: last, v: 0.6, clip: last ? CL.squash : CL.poke, c: [1, 0.92, 0.5] });
      await G.wait(0.34);
    }
    q.stop();
    G.tween(0.4, (k) => {
      G.dim = 0.65 + 0.35 * k;
    });
    await G.tween(0.7, (k) => {
      q.pos[0] = lerp(m.pos[0] - 0.2, a[0], k);
      q.pos[1] = lerp(3.3, a[1], k);
      q.pos[2] = lerp(-0.3, a[2], k);
    }, "io");
    q.pos = a;
    G.dim = 1;
  }
};
Object.assign(CARDTX, { xue: "一身白毛，冷得直打呼噜。以前爱滚大雪球吓人，现在教大家堆雪人。", tuo: "上好发条就转个不停。以前到处乱撞，现在带大家转圈圈。", lei: "肚子前面挂着一面鼓，一敲就打雷。以前爱吓唬人，现在给小花浇水。" });
Object.assign(MUS, { xue: "ice", tuo: "toy", lei: "cloud" });
Object.assign(LINES, { i_xue: "好大的雪球！雪怪来啦！准备战斗！", i_tuo: "转呀转！陀螺怪来啦！准备战斗！", i_lei: "轰隆隆！雷云怪来啦！准备战斗！", g_xue: "雪怪小弟滚过来啦！", g_tuo: "陀螺小弟转过来啦！", g_lei: "雷云小弟飘过来啦！", e_xue: "它说对不起，要给大家堆雪人！", e_tuo: "它说对不起，要带大家转圈圈！", e_lei: "它说对不起，要给小花浇浇水！" });
Object.assign(LINES_E, { i_xue: "What a big snowball! It's the Snow Monster! Get ready!", i_tuo: "Round and round! It's the Spinning Monster! Get ready!", i_lei: "Boom! Boom! It's the Thunder Monster! Get ready!", g_xue: "A little Snow Monster rolls in!", g_tuo: "A little Spinning Monster spins in!", g_lei: "A little Thunder Monster floats in!", e_xue: "It says sorry! It will make a snowman for us!", e_tuo: "It says sorry! We can spin round and round!", e_lei: "It says sorry! It will water the flowers!" });
