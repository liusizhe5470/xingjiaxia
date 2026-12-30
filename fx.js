"use strict";
const HX = -3, MX = 3;
const GOLD = [1, 0.78, 0.3];
const lin4 = (c) => {
  var _a;
  return [Math.pow(c[0], 2.2), Math.pow(c[1], 2.2), Math.pow(c[2], 2.2), (_a = c[3]) != null ? _a : 1];
};
const Props = {
  list: [],
  m: new Float32Array(16),
  z: (q) => q.pal || q.keep ? 1 : E.big,
  add(part, o = {}) {
    const q = Object.assign({ part, set: "toy", p: [0, 0, 0], r: [0, 0, 0], s: 1, sq: 0, jv: 0, t: 0 }, o);
    q.p = [...q.p];
    q.r = [...q.r];
    Props.list.push(q);
    return q;
  },
  step(dt) {
    let n = 0;
    for (const q of Props.list) {
      if (q.dead) continue;
      q.t += dt;
      if (q.idle) q.sq = Math.sin(q.t * 6 + (q.ph || 0)) * 0.05;
      else {
        q.jv += (-q.sq * 240 - q.jv * 10) * dt;
        q.sq += q.jv * dt;
      }
      if (q.fn) q.fn(q, dt);
      Props.list[n++] = q;
    }
    Props.list.length = n;
  },
  draw(u) {
    const depth = u === E.depth;
    for (const q of Props.list) {
      if (q.dead || q.s < 0.01 || q.glass || q.set === "stk" || depth && q.set === "glyph") continue;
      const p = E.models[q.set].part[q.part];
      if (!p) continue;
      const z = Props.z(q), k = clamp(q.sq, -0.4, 0.5), a = q.s * z * (1 - k * 0.5), b = q.s * z * (1 + k);
      M4.trs(Props.m, q.p[0], q.p[1] + (q.set === "toy" ? q.s * (z - 1) * 0.8 : 0), q.p[2], q.r[0], q.r[1], q.r[2], a * (q.sx || 1), b * (q.sy || 1), a * (q.sx || 1));
      E.drawPart(u, p, Props.m, depth ? void 0 : { tint: q.tint && lin4(q.tint), flash: q.flash, mat: q.mat, emi: q.emi });
    }
  },
  drawGlass() {
    var _a;
    const G_ = Props.list.filter((q) => q.glass && !q.dead && q.s > 0.01);
    if (!G_.length) return;
    const gl = E.gl, u = E.glass;
    E.useLight(u);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    for (const q of G_) {
      M4.trs(Props.m, q.p[0], q.p[1], q.p[2], q.r[0], q.r[1], q.r[2], q.s * (q.sx || 1), q.s * (q.sy || 1), q.s * (q.sz || 1));
      E.drawPart(u, E.models[q.set].part[q.part], Props.m, { a: (_a = q.a) != null ? _a : 1, gc: q.glass });
    }
    gl.depthMask(true);
    gl.disable(gl.BLEND);
  },
  clear() {
    Props.list.forEach((q) => q.dead = true);
    Props.list = [];
    W.torn = [];
    W.river = null;
    W.plates.forEach((q) => q.dead = true);
  }
};
const pop = (q, s, d = 0.35) => G.tween(d, (k) => {
  q.s = s * k;
}, "back");
const shrink = (q, d = 0.3) => {
  const s = q.s;
  return G.tween(d, (k) => {
    q.s = s * (1 - k);
  }, "in").then(() => {
    q.dead = true;
  });
};
const moveTo = (q, to, d, o = {}) => {
  const a = [...q.p], r = [...q.r];
  return G.tween(d, (k) => {
    var _a, _b;
    for (let i = 0; i < 3; i++) q.p[i] = lerp(a[i], to[i], k);
    q.p[1] += Math.sin(k * Math.PI) * (o.h || 0);
    if (o.spin) q.r[(_a = o.ax) != null ? _a : 2] = r[(_b = o.ax) != null ? _b : 2] + o.spin * k;
    if (o.fn) o.fn(k, q);
  }, o.ez || "lin");
};
const hop = async (q, to, h, d) => {
  q.jv = -3;
  await moveTo(q, to, d, { h });
  q.jv = -4.5;
  FX.puff([q.p[0], 0.05, q.p[2] + 0.3], 6, { s: 0.7 });
};
const near = (a, b, d) => Math.abs(a - b) < d;
const stream = (from, to, dur, kind) => {
  let t = 0;
  return G.tween(dur, () => {
    const a = from(), b = to(), d = [0, 1, 2].map((i) => b[i] - a[i]);
    for (let n = 0; n < 5; n++) {
      const sp = rand(0.85, 1.1), T = kind === "water" ? 0.46 : 0.42, g = kind === "water" ? 7 : 0;
      const v = d.map((x) => x / T * sp);
      v[1] += g * T * 0.5;
      for (let i = 0; i < 3; i++) v[i] += rand(-0.55, 0.55);
      if (kind === "water") E.spawn({ p: a.map((x) => x + rand(-0.1, 0.1)), v, g, img: Math.random() < 0.6 ? 10 : 8, s: rand(0.07, 0.15), s2: rand(0.12, 0.26), life: T * rand(0.9, 1.15), c: pick([[0.25, 0.62, 1], [0.45, 0.8, 1], [0.85, 0.96, 1]]), a: 0.9, add: 0.12, rot: Math.PI, fade: (k) => 1 - k * k * k });
      else E.spawn({ p: a.map((x) => x + rand(-0.08, 0.08)), v, img: 9, s: rand(0.1, 0.2), s2: rand(0.34, 0.62), life: T * rand(0.9, 1.25), c: pick([[1, 0.46, 0.06], [1, 0.7, 0.14], [1, 0.26, 0.04]]), a: 0.85, add: 0.3, rot: rand(-0.6, 0.6), vr: rand(-2, 2) });
    }
    t += 1;
    if (t % 4 === 0) {
      E.env.pl = [...b, 0.16];
      E.env.plc = kind === "water" ? [0.25, 0.5, 0.9] : [1.6, 0.8, 0.25];
    }
  }, "lin").then(() => {
    E.env.plc = [0, 0, 0];
  });
};
const splash = (p, n = 26) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [...p], v: FX.dir(rand(1.5, 4.5), 2.4), g: 9, img: 10, s: rand(0.06, 0.15), life: rand(0.5, 0.95), c: pick([[0.3, 0.66, 1], [0.55, 0.85, 1], [0.9, 0.98, 1]]), add: 0.12, rot: rand(6) });
  FX.ring(p, 2.4, [0.55, 0.85, 1], 0.5);
};
const steam = (p, n = 14, s = 1) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.4, 0.4) * s, p[1] + rand(-0.2, 0.3), p[2] + rand(-0.2, 0.4)], v: [rand(-0.4, 0.4), rand(0.8, 1.9), 0], img: 4, s: 0.22 * s, s2: rand(0.6, 1.1) * s, life: rand(0.8, 1.6), c: [0.95, 0.97, 1], a: 0.7, add: 0, vr: rand(-1, 1), rot: rand(6) });
};
const leaves = (p, n = 16) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1] + rand(-0.3, 0.5), p[2] + rand(-0.3, 0.3)], v: FX.dir(rand(0.8, 2.4), 1.6), g: 2.4, drag: 0.8, img: 15, s: rand(0.06, 0.12), life: rand(0.9, 1.8), c: pick([[0.35, 0.8, 0.35], [0.6, 0.92, 0.4], [0.18, 0.6, 0.35]]), add: 0, vr: rand(-6, 6) });
};
const shards = (p, n = 26, c = [[0.75, 0.92, 1], [1, 1, 1], [0.45, 0.75, 1]]) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.4, 0.4), p[1] + rand(-0.6, 0.6), p[2] + rand(-0.2, 0.3)], v: FX.dir(rand(2, 5.5), 2), g: 9, img: pick([6, 1, 15]), s: rand(0.05, 0.14), life: rand(0.6, 1.2), c: pick(c), add: 0, vr: rand(-10, 10) });
};
const claws = (p) => {
  for (let i = 0; i < 2; i++) E.spawn({ p: [p[0] + rand(-0.2, 0.2), p[1] + rand(-0.1, 0.2), p[2] + 0.3], img: 14, s: 0.75, s2: 0.95, life: 0.32, c: [1, 1, 0.9], add: 0.5, rot: i ? 1.4 : 0, t: -i * 0.1, fade: (k) => 1 - k * k });
};
const thump = (a, x, z = 0.3) => {
  Cam.shake(a);
  FX.puff([x, 0.05, z], 8 + a * 8 | 0, { v: 2 + a * 2, s: 0.8 + a * 0.4 });
  Snd.play("step", 1, rand(0.85, 1.05));
};
const hurt = (o = {}) => {
  var _a, _b;
  if (G.guard) {
    const f2 = G.guard;
    G.guard = null;
    f2();
  }
  const m = G.mon, p = o.p || m.sp.belly(m);
  Cam.shake(o.big ? 1.2 : 0.7);
  FX.flash(p, o.big ? 3.6 : 2.2, o.c || [1, 0.85, 0.5]);
  if (!o.soft) {
    FX.sparks(p, o.big ? 36 : 18);
    FX.stars(p, o.big ? 16 : 8);
  }
  FX.light(p, [1.8, 1.3, 0.7], 0.4);
  const f = o.f || [1, 0.82, 0.55];
  m.flash = [...f, 0.7];
  G.tween(0.22, (k) => {
    m.flash = [...f, 0.7 * (1 - k)];
  });
  m.lt = 1;
  m.mt = 0.6;
  m.bump((_a = o.bump) != null ? _a : 2.4);
  Snd.play(o.snd || "hit", (_b = o.v) != null ? _b : 0.9, o.rate || 1);
  if (!o.quiet) m.say("hurt", 0.8);
  G.wait(0.5).then(() => {
    if (G.mon === m && !m.good) {
      m.lt = m.lt === 1 ? 0.12 : m.lt;
      m.mt = 0;
    }
  });
  return o.clip === null ? Promise.resolve() : m.play(o.clip || MA.hit);
};
const banish = (q) => {
  q.dead = true;
};
const bolt = (from, to, dur, o = {}) => new Promise((res) => {
  const c = o.c || [1, 0.78, 0.3];
  E.spawn({ p: [...from], life: dur, s: o.s || 0.42, img: 2, add: 0, c: [1, 0.85, 0.35], vr: 16, fade: () => 1, fn: (q) => {
    var _a;
    const k = Math.min(1, q.t / dur);
    for (let i = 0; i < 3; i++) q.p[i] = lerp(from[i], to[i], k);
    q.p[1] += Math.sin(k * Math.PI) * ((_a = o.arc) != null ? _a : 0.35);
    E.env.pl = [q.p[0], q.p[1], q.p[2] + 0.3, 0.22];
    E.env.plc = [1.6 * c[0], 1.2 * c[1], 0.8 * c[2]];
    E.immediate.push({ p: [...q.p], s: (o.s || 0.42) * 2.4, c, a: 0.6 });
    for (let n = 0; n < 3; n++) E.spawn({ p: q.p.map((v) => v + rand(-0.12, 0.12)), v: [rand(-1.2, -0.2), rand(-0.4, 0.8), rand(-0.4, 0.4)], img: pick([0, 1, 1, 2]), s: rand(0.06, 0.2), s2: 0.02, life: rand(0.25, 0.55), c: pick([[1, 0.85, 0.4], [1, 0.6, 0.25], [0.6, 0.95, 1]]), vr: 5 });
  }, end: () => {
    E.env.plc = [0, 0, 0];
    res();
  } });
});
const TINT = { 火: [1, 0.36, 0.08], 水: [0.16, 0.56, 1], 山: [0.16, 0.68, 0.5], 木: [0.24, 0.74, 0.28], 石: [0.56, 0.58, 0.68], 日: [1, 0.66, 0.08], 月: [1, 0.86, 0.34], 大: [1, 0.3, 0.36], 小: [0.92, 0.42, 0.86], 人: [1, 0.5, 0.16], 风: [0.34, 0.82, 0.94], 雨: [0.32, 0.48, 1] };
const ACT = { eye: [0, 2, 12], tgt: [0, 2.12, 0], fov: 0.58, shift: 0 };
const glyph = async (ch, to, o = {}) => {
  var _a, _b;
  if (!CAST[ch]) {
    G.armq = [ch, await Arm.show("zh", ch, (_a = o.hold) != null ? _a : 0.5)];
    return;
  }
  const h = G.hero, c = TINT[ch], cc = c.map((v) => v * 0.5 + 0.5), a = [h.pos[0] + 1.25, 2.35, 1.9];
  Cam.to({ eye: [-0.9, 2, 10.6], tgt: [-0.75, 2.05, 0], fov: 0.58, shift: 0 }, 0.45, "out");
  const g = Props.add(ch, { set: "glyph", p: a, s: 0.01, tint: [...c, 1], mat: 0 });
  h.play(HA.cast);
  h.charge = 0;
  G.tween(0.4, (k) => {
    h.charge = k;
  });
  Snd.play("magic", 0.55);
  FX.flash(a, 2, cc);
  FX.ring(a, 2.6, cc, 0.5);
  g.fn = (q) => {
    const z = q.p[2] - 0.5;
    if (!q.fly) E.immediate.push({ p: [q.p[0], q.p[1], z - 0.1], s: 1.55 * q.s, c: [0.1, 0.05, 0.3], a: 0.62, add: 0 });
    E.immediate.push({ p: [q.p[0], q.p[1], z], s: 1.35 * q.s, c, a: 0.34, img: 3 });
    if (q.fly || Math.random() < 0.5) E.spawn({ p: q.p.map((v) => v + rand(-0.5, 0.5) * q.s), v: [rand(-0.6, 0.3), rand(-0.1, 0.8), rand(-0.2, 0.2)], img: pick([0, 1, 1]), s: rand(0.05, 0.15), s2: 0.02, life: rand(0.3, 0.7), c: cc });
  };
  await G.tween(0.45, (k) => {
    g.s = 2 * k;
    g.p[1] = a[1] + 0.15 * k;
    g.r[1] = (1 - k) * -5;
  }, "back");
  FX.stars(g.p, 8, { v: 4 });
  await G.wait((_b = o.hold) != null ? _b : 0.55);
  h.charge = 0;
  Cam.to(ACT, 0.5);
  if (to) {
    g.fly = 1;
    Snd.play("beam", 0.5, 1.2);
    const b = [...g.p];
    await G.tween(o.dur || 0.38, (k) => {
      for (let i = 0; i < 3; i++) g.p[i] = lerp(b[i], to[i], k);
      g.p[1] += Math.sin(k * Math.PI) * 0.7;
      g.r[1] = k * 6.3;
      g.s = lerp(2, 0.8, k);
    }, "in");
    FX.flash(to, 2.4, cc);
    FX.ring(to, 2.2, cc);
  } else {
    FX.flash(g.p, 2.6, cc);
    G.tween(0.2, (k) => {
      g.s = 2 * (1 + k * 0.5);
      g.flash = [1, 1, 1, k];
    });
    await G.wait(0.2);
  }
  g.dead = true;
};
const CAST = {
  async 火(at) {
    const h = G.hero, m = G.mon;
    Snd.play("flame", 0.9);
    h.play(HA.push);
    const to = at || (() => m.sp.belly(m));
    await stream(() => h.at("wrR", 0, -0.3, 0), to, 0.9, "fire");
    if (!at) {
      m.tween([0.1, 0.06, 0.08], 0.3);
      hurt({ snd: "hit", c: [1, 0.5, 0.15] });
      await G.wait(0.5);
      G.tween(1.2, (k) => {
        m.tn = [0.1, 0.06, 0.08, 1 - k];
      });
    }
  },
  async 水(at) {
    const h = G.hero, m = G.mon;
    Snd.play("water", 0.9);
    h.play(HA.push);
    const to = at || (() => m.sp.belly(m));
    await stream(() => h.at("wrR", 0, -0.3, 0), to, 0.9, "water");
    splash(to());
    if (!at) {
      hurt({ snd: "hit", c: [0.5, 0.8, 1], f: [0.5, 0.8, 1], soft: 1 });
      m.tween([0.25, 0.5, 1], 0.2).then(() => G.tween(1.4, (k) => {
        m.tn = [0.25, 0.5, 1, 1 - k];
      }));
      await G.wait(0.4);
    }
  },
  async 雨(at) {
    const m = G.mon, p = at ? at() : [m.pos[0], 0, 0];
    const c = Props.add("cloud", { p: [p[0], 4.75, p[2] + 0.1], s: 0.01, tint: [0.22, 0.28, 0.5, 0.88] });
    Snd.play("water", 0.7, 0.8);
    await pop(c, 1.55, 0.5);
    let t = 0;
    await G.tween(1.5, () => {
      t++;
      for (let i = 0; i < 4; i++) E.spawn({ p: [p[0] + rand(-1.4, 1.4), 4.2, p[2] + rand(-0.8, 1)], v: [0, rand(-9, -7), 0], dir: true, dl: 0.1, img: 5, s: 0.07, life: 0.55, c: [0.6, 0.82, 1], a: 0.9, add: 0.3, fade: () => 1 });
      if (t % 2 === 0) E.spawn({ p: [p[0] + rand(-1.4, 1.4), 0.06, p[2] + rand(-0.6, 1.2)], img: 3, s: 0.04, s2: 0.22, life: 0.35, c: [0.7, 0.88, 1], a: 0.7 });
      if (!at && t === 12) {
        hurt({ soft: 1, snd: "hit", v: 0.4, c: [0.5, 0.8, 1], bump: 1 });
        m.tween([0.25, 0.45, 0.95], 0.5);
      }
    }, "lin");
    if (!at) G.tween(1.4, (k) => {
      m.tn = [0.25, 0.45, 0.95, 1 - k];
    });
    shrink(c, 0.5);
  },
  async 木(at) {
    const m = G.mon, x = at ? at()[0] : m.pos[0], z = at ? at()[2] : 0;
    Snd.play("grow", 0.9);
    const L = [];
    const P = at ? [[0, 0]] : [[-1.25, 0.9], [1, 1.1], [-0.2, 1.5], [1.5, 0.1]];
    for (const [a, b] of P) {
      const q = Props.add("tree", { p: [x + a, 0.92, z + b], s: 0.01, r: [0, rand(6), 0] });
      q.fn = (q2) => {
        q2.p[1] = q2.s * 0.92;
      };
      L.push(q);
      pop(q, at ? 1 : rand(0.95, 1.25), 0.45);
      leaves([x + a, 0.6, z + b], 9);
      thump(0.35, x + a, z + b);
      await G.wait(0.12);
    }
    if (!at) {
      m.play(MA.squeeze);
      m.bump(3);
      hurt({ clip: null, soft: 1, c: [0.6, 1, 0.5] });
      await G.wait(1);
      L.forEach((q) => {
        leaves([q.p[0], 1.3, q.p[2]], 8);
        shrink(q, 0.3);
      });
    }
    return L;
  },
  async 山(at) {
    const m = G.mon, x = at ? at()[0] : m.pos[0], z = at ? at()[2] : 0.1;
    const q = Props.add("mountain", { p: [x, 0, z], s: 0.01, sy: 1.15 });
    q.fn = (k) => {
      k.p[1] = k.s * 0.82;
    };
    Snd.play("rumble", 0.9);
    FX.ground(x, z, [0.5, 1, 0.7], 3.4, 0.8, 1.6);
    let n = 0;
    const up = G.tween(0.45, (k) => {
      q.s = 1.75 * k;
      if (!at) {
        m.pos[1] = 2.7 * k;
        m.r.rz = k * 0.3;
      }
      if (++n % 4 === 0) {
        Cam.shake(0.4);
        FX.puff([x + rand(-1, 1), 0.05, z + 0.8], 4);
      }
    }, "back");
    await up;
    if (!at) {
      hurt({ clip: null, c: [0.6, 1, 0.7] });
      m.play([[0, {}], [0.4, { y: 1.6, rz: 1.2 }, "out"], [0.9, { y: 0, rz: 6.283, x: 0.5 }, "in"], [1.1, { rz: 6.283, x: 0.5, sx: 1.2, sy: 0.8 }], [1.5, { rz: 6.283, x: 0 }]]);
      G.tween(0.85, (k) => {
        m.pos[1] = 2.7 * (1 - k * k);
      }, "lin").then(() => {
        thump(1, m.pos[0]);
      });
      await G.wait(0.9);
      shrink(q, 0.4);
    }
    return q;
  },
  async 石(at) {
    const m = G.mon, x = at ? at()[0] : m.pos[0], z = at ? at()[2] : 0.1;
    const q = Props.add("boulder", { p: [x, 8, z], s: 1.25, r: [rand(6), rand(6), 0] });
    Snd.play("beam", 0.7, 0.6);
    const top = at ? 0.9 : m.sp.h + 0.7;
    await G.tween(0.42, (k) => {
      q.p[1] = lerp(8.4, top, k);
    }, "in");
    if (!at) {
      hurt({ big: 1, clip: [[0, {}], [0.1, { sy: 0.36, sx: 1.45 }, "out"], [0.55, { sy: 0.4, sx: 1.42 }], [0.75, { sy: 1.22, sx: 0.88 }, "out"], [0.95, { sy: 0.92, sx: 1.05 }], [1.15, {}]] });
      await moveTo(q, [x + 1.5, 0.9, z + 1.4], 0.6, { h: 1, spin: -4 });
      thump(0.6, x + 1.5, z + 1.4);
      await G.wait(0.3);
      await shrink(q, 0.3);
    } else thump(0.9, x, z);
    return q;
  },
  async 日() {
    const m = G.mon, q = Props.add("sun", { p: [0.2, 2.2, -4], s: 0.01, emi: 1, flash: [1, 0.8, 0.3, 0.15] });
    q.fn = (k, dt) => {
      k.r[2] += dt * 0.5;
      E.immediate.push({ p: [k.p[0], k.p[1], k.p[2] - 0.4], s: 3.4 * k.s, c: [1, 0.72, 0.3], a: 0.55 });
    };
    const rays = W.beam([0.2, 4.4, -4.6], 7, 1, [1, 0.72, 0.32], 1, { a: 0 });
    Snd.play("magic", 0.9, 0.8);
    G.dim = 1;
    G.night = 0;
    await G.tween(0.9, (k) => {
      q.s = 1.25 * Math.min(1, k * 1.4);
      q.p[1] = 2.2 + 2.3 * k;
      rays.p[1] = q.p[1];
      rays.a = k * 0.55;
    }, "out");
    m.lt = 1;
    m.tween([1, 0.52, 0.3], 0.5);
    for (let i = 0; i < 10; i++) E.spawn({ p: m.sp.top(m).map((v) => v + rand(-0.5, 0.5)), v: [rand(-1, 1), rand(0.5, 1.5), 0], g: 4, img: 10, s: 0.1, life: 1, c: [0.6, 0.88, 1], add: 0 });
    hurt({ soft: 1, c: [1, 0.8, 0.4], snd: "hit", v: 0.5 });
    await G.wait(0.7);
    G.tween(1.2, (k) => {
      m.tn = [1, 0.52, 0.3, 1 - k];
    });
    G.tween(0.8, (k) => {
      rays.a = 0.55 * (1 - k);
    }).then(() => {
      rays.dead = 1;
    });
    return q;
  },
  async 月(at) {
    const m = G.mon, q = Props.add("moon", { p: [0.3, 2.4, -4], s: 0.01, emi: 1, flash: [1, 0.92, 0.6, 0.25] });
    q.fn = (k) => {
      E.immediate.push({ p: [k.p[0], k.p[1], k.p[2] - 0.4], s: 3 * k.s, c: [0.8, 0.85, 1], a: 0.42 });
    };
    G.night = 1;
    Snd.play("lull", 0.9);
    await G.tween(1, (k) => {
      q.s = 1.35 * Math.min(1, k * 1.3);
      q.p[1] = 2.4 + 2.2 * k;
      q.r[2] = Math.sin(k * 6) * 0.15 * (1 - k);
    }, "out");
    for (let i = 0; i < 16; i++) E.spawn({ p: [rand(-5, 5), rand(3.5, 6), -3], v: [0, -0.2, 0], img: 1, s: rand(0.05, 0.16), life: rand(1.2, 2.4), c: [1, 0.96, 0.75], t: -rand(0.6) });
    return q;
  },
  async 大() {
    const h = G.hero, m = G.mon;
    Snd.play("trans", 0.6, 1.3);
    FX.ground(h.pos[0], 0, [1, 0.5, 0.4], 4, 0.9, 2.2);
    Cam.to({ eye: [-0.2, 1.6, 14.4], tgt: [0, 2.65, 0], fov: 0.58, shift: 0.02 }, 0.7);
    h.play(HA.grow);
    await G.tween(0.75, (k) => {
      h.scale = 1 + 0.62 * k;
    }, "back");
    thump(0.9, h.pos[0]);
    await G.wait(0.15);
    await new Promise((ok) => h.play(HA.shove, { at: [[0.42, () => {
      hurt({ big: 1 });
      ok();
    }]] }));
    await G.wait(0.75);
    G.tween(0.5, (k) => {
      h.scale = 1.62 - 0.62 * k;
    });
  },
  async 小() {
    const h = G.hero, m = G.mon, s0 = m.scale;
    Snd.play("shrinkS", 0.9);
    FX.ring(m.sp.belly(m), 3, [1, 0.5, 0.9]);
    await G.tween(0.6, (k) => {
      m.scale = lerp(s0, 0.34, k);
      m.r.rz = Math.sin(k * 20) * 0.15;
    });
    m.say("laugh", 0.7);
    m.bump(2);
    await G.wait(0.45);
    await new Promise((ok) => h.play(HA.dash, { at: [[0.3, () => {
      const p = [m.pos[0], 0.6, 0.4];
      FX.flash(p, 1.8);
      FX.stars(p, 10);
      Snd.play("bounce", 1, 1.3);
      Snd.play("hit", 0.5, 1.5);
      m.play([[0, {}], [0.5, { x: 0.9, y: 3.2, rz: -9 }, "out"], [1, { x: 0, y: 0, rz: -18.85 }, "in"], [1.1, { rz: -18.85, sx: 1.3, sy: 0.7 }], [1.3, { rz: -18.85 }]]);
      ok();
    }]] }));
    await G.wait(1.2);
    m.stop();
    await G.tween(0.5, (k) => {
      m.scale = lerp(0.34, m.sp.scale, k);
    }, "back");
  },
  async 人() {
    const h = G.hero, m = G.mon;
    G.clones = [{ x: 0, z: 0, a: 0 }, { x: 0, z: 0, a: 0 }];
    Snd.play("magic", 0.8, 1.2);
    FX.flash(h.at("chest", 0, 0.4, 0.4), 2.6);
    await G.tween(0.45, (k) => {
      G.clones[0].x = 0.95 * k;
      G.clones[0].z = -1.35 * k;
      G.clones[1].x = 0.75 * k;
      G.clones[1].z = 1.55 * k;
    }, "back");
    FX.puff([h.pos[0] + 0.9, 0.05, -1.2], 6);
    FX.puff([h.pos[0] + 0.7, 0.05, 1.6], 6);
    await G.wait(0.4);
    await new Promise((ok) => h.play(HA.punch, { at: [[0.29, async () => {
      const L = [[0, 0], [0.95, -1.35], [0.75, 1.55]].map(([x, z]) => {
        const a = h.at("wrR", 0, -0.3, 0);
        return [a[0] + x, a[1], a[2] + z];
      });
      Snd.play("beam", 0.8);
      await Promise.all(L.map((a, i) => bolt(a, m.sp.belly(m).map((v, k) => v + (k ? (i - 1) * 0.5 : 0)), 0.34, { arc: 0.2 + i * 0.3 })));
      hurt({ big: 1 });
      ok();
    }]] }));
    await G.wait(0.7);
    await G.tween(0.35, (k) => {
      for (const c of G.clones) {
        c.x *= 1 - k;
        c.z *= 1 - k;
      }
    });
    G.clones = null;
  },
  async 风(at) {
    const m = G.mon, p = at ? at() : [m.pos[0], 0, 0.2];
    const t = { p: [p[0] - 3, 0, p[2]], r: 0.7, h: 3.9, a: 0, c: [0.5, 0.78, 1] };
    W.torn.push(t);
    Snd.play("wind", 1);
    await G.tween(0.6, (k) => {
      t.p[0] = lerp(p[0] - 3, p[0], k);
      t.a = k;
      t.r = 0.7 + 0.75 * k;
    });
    if (!at) {
      m.lt = 0;
      m.mt = 0.8;
      m.say("hurt", 0.8);
      m.play([[0, {}], [0.4, { y: 0.9, ry: 5 }, "in"], [1.3, { y: 1.5, ry: 25 }, "lin"], [1.6, { y: 0, ry: 31.42 }, "in"], [1.75, { ry: 31.42, sx: 1.2, sy: 0.8 }], [2, { ry: 31.42 }]]);
    }
    let n = 0;
    await G.tween(1.15, () => {
      if (++n % 3 === 0) {
        const a = rand(6.28), y = rand(0.2, 3);
        E.spawn({ p: [t.p[0] + Math.cos(a) * t.r * (0.3 + y * 0.3), y, t.p[2] + Math.sin(a) * t.r], v: [-Math.sin(a) * 4, 1.5, Math.cos(a) * 4], img: pick([4, 15, 1]), s: rand(0.05, 0.14), life: 0.6, c: pick([[0.9, 0.97, 1], [0.6, 0.85, 0.5]]), add: 0, vr: 6 });
      }
    }, "lin");
    G.tween(0.5, (k) => {
      t.a = 1 - k;
      t.p[0] = p[0] + k * 2;
    }).then(() => {
      t.dead = 1;
    });
    if (!at) {
      await G.wait(0.5);
      hurt({ clip: null });
      thump(1, m.pos[0]);
    }
  }
};
const DUD = {
  async 火(at) {
    Snd.play("flame", 0.7);
    await stream(() => G.hero.at("wrR", 0, -0.3, 0), at, 0.6, "fire");
  },
  async 水(at) {
    Snd.play("water", 0.7);
    await stream(() => G.hero.at("wrR", 0, -0.3, 0), at, 0.6, "water");
    splash(at(), 14);
  },
  async 木(at) {
    const L = await CAST.木(at);
    return L[0];
  },
  async 山(at) {
    const p = at(), q = Props.add("mountain", { p: [p[0], 0.2, p[2] + 0.6], s: 0.01 });
    Snd.play("bounce", 0.8, 0.8);
    await pop(q, 0.42, 0.4);
    await G.wait(0.5);
    shrink(q);
  },
  async 石(at) {
    const p = at(), q = Props.add("boulder", { p: [p[0], 6, p[2] + 0.5], s: 0.34 });
    await moveTo(q, [p[0], 0.3, p[2] + 0.5], 0.45, { ez: "in" });
    Snd.play("tick", 0.9, 0.6);
    await moveTo(q, [p[0] - 0.8, 0.3, p[2] + 0.9], 0.5, { h: 0.5, spin: 4 });
    shrink(q);
  },
  async 日(at) {
    const p = at(), q = Props.add("sun", { p: [p[0], p[1] + 1.6, p[2]], s: 0.01, emi: 1 });
    await pop(q, 0.5);
    await G.wait(0.5);
    shrink(q);
  },
  async 月(at) {
    const p = at(), q = Props.add("moon", { p: [p[0], p[1] + 1.6, p[2]], s: 0.01, emi: 1 });
    await pop(q, 0.5);
    await G.wait(0.5);
    shrink(q);
  },
  async 雨(at) {
    await CAST.雨(at);
  },
  async 风(at) {
    await CAST.风(at);
  },
  async 大() {
    const h = G.hero;
    Snd.play("trans", 0.4, 1.5);
    await G.tween(0.4, (k) => {
      h.scale = 1 + 0.3 * k;
    }, "back");
    await G.wait(0.4);
    await G.tween(0.4, (k) => {
      h.scale = 1.3 - 0.3 * k;
    });
  },
  async 小() {
    const h = G.hero;
    Snd.play("shrinkS", 0.8);
    await G.tween(0.4, (k) => {
      h.scale = 1 - 0.62 * k;
    });
    h.play(HA.shiver);
    await G.wait(0.7);
    await G.tween(0.4, (k) => {
      h.scale = 0.38 + 0.62 * k;
    }, "back");
  },
  async 人() {
    const h = G.hero;
    G.clones = [{ x: 0, z: 0 }];
    await G.tween(0.35, (k) => {
      G.clones[0].x = -0.9 * k;
      G.clones[0].z = 0.8 * k;
    }, "back");
    h.play(HA.think);
    await G.wait(0.9);
    G.clones = null;
    FX.puff([h.pos[0] - 0.8, 0.5, 0.9], 6);
  }
};
const TROUBLE = {
  // 房子着火
  fire: {
    ok: ["水", "雨"],
    bad: ["火", "木", "日", "石"],
    who: ["hong", "wala"],
    async start(s) {
      Cam.to({ eye: [-0.5, 1.8, 10.6], tgt: [-0.3, 1.75, 0], fov: 0.58, shift: 0.02 }, 0.7);
      const f = W.foot.filter((b) => b[1] > -3.6 && b[1] < -2.4 && b[0] < -0.9 && b[0] > -2.6 && b[4] > 0.6)[0] || [-1.7, -3.1, 1, 1, 1.2];
      s.b = f;
      s.i = 0;
      const m = G.mon;
      m.play(MA.roar, { at: [[0.4, () => {
        m.mt = 1;
        m.erupt = 1;
        m.say("roar", 0.9);
      }], [1.5, () => {
        m.mt = 0;
        m.erupt = 0;
      }]] });
      await G.wait(0.45);
      const a = m.key === "hong" ? m.sp.top(m) : m.sp.mouth(m);
      const t = [f[0], f[4] + 0.1, f[1] + 0.3];
      for (let i = 0; i < 3; i++) {
        E.spawn({ p: [...a], life: 0.7, s: 0.3, img: 9, c: [1, 0.6, 0.2], add: 0.8, fade: () => 1, t: -i * 0.14, fn: (q) => {
          const k = Math.min(1, q.t / 0.7);
          for (let j = 0; j < 3; j++) q.p[j] = lerp(a[j], t[j] + (j === 0 ? (i - 1) * 0.3 : 0), k);
          q.p[1] += Math.sin(k * Math.PI) * 1.8;
          E.spawn({ p: [...q.p], v: [0, 0.3, 0], img: 0, s: 0.16, s2: 0.03, life: 0.4, c: [1, 0.55, 0.15] });
        }, end: () => {
          Snd.play("flame", 0.6);
          FX.flash(t, 1.4, [1, 0.5, 0.15]);
          s.i = Math.min(1, s.i + 0.34);
        } });
      }
      s.tick = (dt) => {
        if (s.i <= 0.01) return;
        const n = s.i * 34 * dt;
        for (let i = 0; i < 3; i++) if (Math.random() < n) {
          const roof = Math.random() < 0.6;
          E.spawn({ p: [f[0] + rand(-0.5, 0.5) * f[2], roof ? f[4] : rand(0.2, f[4]), f[1] + f[3] / 2 + (roof ? rand(-0.8, 0.1) : 0.06)], v: [rand(-0.1, 0.1), rand(0.9, 2.2), 0], img: 9, s: rand(0.24, 0.46) * (0.6 + s.i * 0.5), s2: 0.05, life: rand(0.5, 1), c: pick([[1, 0.42, 0.05], [1, 0.66, 0.12], [1, 0.24, 0.03]]), a: 0.9, add: 0.25, rot: rand(-0.3, 0.3) });
        }
        if (Math.random() < n * 0.25) E.spawn({ p: [f[0], f[4] + 0.5, f[1]], v: [rand(-0.1, 0.3), 1.1, 0], img: 4, s: 0.2, s2: 0.8, life: 1.8, c: [0.28, 0.24, 0.32], a: 0.5, add: 0 });
        E.env.pl = [f[0], f[4] + 0.6, f[1] + 1.2, 0.22];
        E.env.plc = [1.5 * s.i, 0.7 * s.i, 0.22 * s.i];
      };
      await G.wait(1);
    },
    at: (s) => () => [s.b[0], s.b[4] * 0.8, s.b[1] + s.b[3] / 2 + 0.1],
    async win(s, ch) {
      await (ch === "雨" ? CAST.雨(() => [s.b[0], 0, s.b[1] + 0.5]) : CAST.水(TROUBLE.fire.at(s)));
      await G.tween(0.4, (k) => {
        s.i *= 1 - k;
      });
      s.i = 0;
      E.env.plc = [0, 0, 0];
      steam([s.b[0], s.b[4], s.b[1] + 0.7], 20, 1.1);
      await G.wait(0.35);
      await CAST.水();
    },
    async lose(s, ch) {
      if (ch === "火" || ch === "日") {
        await DUD[ch](TROUBLE.fire.at(s));
        s.i = 1.8;
        Snd.play("flame", 1);
        Cam.shake(0.6);
        await G.wait(0.4);
        G.tween(1.2, (k) => {
          s.i = 1.8 - 0.8 * k;
        });
        return "x_fire";
      }
      if (ch === "木") {
        const q = await DUD.木(() => [s.b[0] + 0.1, 0, s.b[1] + 1.15]);
        await G.wait(0.2);
        Snd.play("flame", 0.8);
        await G.tween(0.9, (k) => {
          q.tint = [0.08, 0.05, 0.05, k];
          for (let i = 0; i < 2; i++) E.spawn({ p: [q.p[0] + rand(-0.4, 0.4), rand(0.3, 1.6), q.p[2] + 0.2], v: [0, 1, 0], img: 9, s: 0.22, s2: 0.04, life: 0.5, c: [1, 0.5, 0.15], add: 0.8 });
        });
        shrink(q, 0.4);
        return "x_wood";
      }
      await (DUD[ch] || DUD.石)(TROUBLE.fire.at(s));
      return "x_no";
    }
  },
  // 英雄被冻住
  ice: {
    ok: ["火", "日"],
    bad: ["水", "雨", "风", "月"],
    who: ["dong"],
    async start(s) {
      const m = G.mon, h = G.hero;
      m.play(MA.blow, { at: [[0.3, () => {
        m.mt = 1;
        m.say("roar", 1);
      }], [1.3, () => {
        m.mt = 0;
      }]] });
      await G.wait(0.35);
      G.tween(0.9, () => {
        const a = m.sp.mouth(m);
        for (let i = 0; i < 3; i++) E.spawn({ p: a.map((v) => v + rand(-0.1, 0.1)), v: [rand(-13, -10), rand(-1.4, 0.6), rand(-0.6, 0.6)], img: pick([11, 4, 1]), s: rand(0.06, 0.16), s2: rand(0.2, 0.4), life: 0.5, c: [0.85, 0.95, 1], a: 0.8, add: 0.3, vr: 5 });
      }, "lin");
      await G.wait(0.75);
      s.b = Props.add("ice", { p: [h.pos[0], 1.72, 0.05], s: 0.01, r: [0, 0.2, 0], glass: [0.62, 0.86, 1, 0.58], sx: 0.92, sy: 1.1, sz: 0.92 });
      Snd.play("freeze", 1);
      await pop(s.b, 1.6, 0.3);
      FX.flash([h.pos[0], 1.8, 0.8], 2.2, [0.7, 0.92, 1]);
      h.frozen = true;
      h.ft.open = 1;
      h.ft.angry = -0.6;
      let j = 0;
      s.tick = (dt) => {
        j += dt;
        s.b.r[2] = Math.sin(j * 38) * 0.01 * (Math.sin(j * 2) > 0.4 ? 1 : 0);
        if (Math.random() < dt * 5) E.spawn({ p: [h.pos[0] + rand(-0.9, 0.9), rand(0.4, 3.4), 1], v: [0, -0.1, 0], img: 1, s: rand(0.05, 0.14), life: 0.8, c: [0.85, 0.97, 1], vr: 2 });
      };
      await G.wait(0.4);
    },
    at: () => () => [G.hero.pos[0], 1.7, 0.9],
    async win(s, ch) {
      const h = G.hero;
      if (ch === "日") {
        s.q = await CAST.日();
      } else {
        Snd.play("flame", 1);
        const col = W.beam([h.pos[0], 0, 0], 1.3, 5, [1, 0.5, 0.15], 0, { a: 0 });
        await G.tween(0.8, (k) => {
          col.a = Math.sin(k * Math.PI) * 0.7;
          for (let i = 0; i < 4; i++) E.spawn({ p: [h.pos[0] + rand(-0.9, 0.9), rand(0, 0.6), rand(0.3, 1)], v: [0, rand(2, 5), 0], img: 9, s: rand(0.15, 0.34), s2: 0.05, life: rand(0.4, 0.8), c: pick([[1, 0.5, 0.12], [1, 0.75, 0.25]]), add: 0.85 });
        }, "lin");
        col.dead = 1;
      }
      s.tick = null;
      h.frozen = false;
      h.act = null;
      shards([h.pos[0], 1.8, 0.6], 44);
      steam([h.pos[0], 1.2, 0.6], 12);
      Snd.play("crack", 1);
      Cam.shake(0.8);
      s.b.dead = 1;
      h.ft.angry = 0.4;
      await G.wait(0.25);
      if (ch === "火") await CAST.火();
      else await G.wait(0.3);
      if (s.q) shrink(s.q, 0.4);
    },
    async lose(s, ch) {
      await DUD[ch](TROUBLE.ice.at(s));
      await G.tween(0.35, (k) => {
        s.b.sx = s.b.sz = 0.92 + ((s.g || 0) + k) * 0.08;
        s.b.sy = 1.1 + ((s.g || 0) + k) * 0.05;
      }, "back");
      s.g = (s.g || 0) + 1;
      Snd.play("freeze", 0.8, 0.85);
      return "x_ice";
    }
  },
  // 怪兽变大了
  big: {
    ok: ["大", "小"],
    bad: ["火", "木", "人", "雨"],
    who: ["wala", "hong", "dong"],
    async start(s) {
      const m = G.mon;
      m.mt = 0.8;
      Snd.play("trans", 0.6, 0.8);
      m.say("laugh", 0.8);
      Cam.to({ eye: [0, 1.6, 15.6], tgt: [0.1, 2.7, 0], fov: 0.58, shift: 0.26 }, 0.9);
      FX.ground(m.pos[0], 0, [1, 0.4, 0.6], 4, 0.9, 2);
      await G.tween(0.9, (k) => {
        m.scale = m.sp.scale * (1 + 0.52 * k);
      }, "back");
      m.mt = 0;
      m.play(MA.jump);
      await G.wait(0.6);
      thump(1.4, m.pos[0]);
      await G.wait(0.3);
    },
    at: () => () => G.mon.sp.belly(G.mon),
    async win(s, ch) {
      const m = G.mon;
      if (ch === "大") {
        await CAST.大();
        await G.tween(0.5, (k) => {
          m.scale = m.sp.scale * (1.52 - 0.52 * k);
        });
        m.bump(-3);
      } else await CAST.小();
      m.scale = m.sp.scale;
    },
    async lose(s, ch) {
      const m = G.mon;
      await DUD[ch](TROUBLE.big.at(s));
      m.play(MA.blow, { at: [[0.25, () => {
        m.mt = 1;
        Snd.play("wind", 0.6, 1.3);
        FX.puff(m.sp.mouth(m), 8);
      }], [0.9, () => {
        m.mt = 0;
      }]] });
      await G.wait(0.7);
      return "x_big";
    }
  },
  // 大石头（雪球）滚过来
  rock: {
    ok: ["山", "大"],
    bad: ["小", "水", "木", "月"],
    who: ["hong", "dong"],
    async start(s) {
      const m = G.mon, k0 = m.key === "dong" ? "snowball" : "boulder";
      const q = s.q = Props.add(k0, { p: [m.pos[0] - 0.4, 5.2, 0.5], s: 0.01 });
      m.play(MA.lift);
      await pop(q, 1.35, 0.4);
      await G.wait(0.25);
      m.play(MA.throw_);
      Snd.play("swish", 0.9, 0.7);
      await moveTo(q, [1.2, 1.12, 0.5], 0.45, { ez: "in", spin: 3 });
      thump(1.1, 1.2, 0.8);
      Snd.play("rumble", 0.7);
      await moveTo(q, [-0.35, 1.12, 0.5], 1, { ez: "out", spin: 3 });
      let t = 0;
      s.tick = (dt) => {
        if (s.done) return;
        t += dt;
        const w = Math.sin(t * 2.4);
        q.p[0] = -0.35 - 0.1 * Math.max(0, w);
        q.r[2] = 3 + w * 0.1;
        if (w > 0.97) FX.puff([q.p[0] - 0.6, 0.05, 1], 1, { s: 0.6 });
      };
      G.hero.play(HA.brace, { hold: true });
    },
    at: (s) => () => [s.q.p[0] - 0.2, 1, 0.9],
    async win(s, ch) {
      const m = G.mon, h = G.hero, q = s.q;
      s.done = 1;
      if (ch === "大") {
        h.play(HA.grow);
        Snd.play("trans", 0.6, 1.3);
        await G.tween(0.6, (k) => {
          h.scale = 1 + 0.55 * k;
        }, "back");
        await new Promise((ok) => h.play(HA.kick, { at: [[0.34, ok]] }));
        Snd.play("hit", 1);
      } else {
        const t = await CAST.山(() => [-1.35, 0, 0.3]);
        s.m = t;
        Snd.play("hit", 1, 0.8);
      }
      Cam.shake(1);
      FX.flash([q.p[0] - 0.8, 1.2, 1], 2.4);
      await moveTo(q, [m.pos[0] - 0.3, 1.8, 0.5], 0.42, { h: 0.6, spin: -8, ez: "in" });
      hurt({ big: 1 });
      shards(q.p, 26, [[0.6, 0.6, 0.7], [0.8, 0.8, 0.9], [1, 1, 1]]);
      q.dead = 1;
      await G.wait(0.6);
      if (s.m) shrink(s.m, 0.4);
      if (h.scale > 1) await G.tween(0.4, (k) => {
        h.scale = 1.55 - 0.55 * k;
      });
      h.stop();
    },
    async lose(s, ch) {
      const h = G.hero, q = s.q;
      if (ch === "小") {
        s.done = 1;
        Snd.play("shrinkS", 0.8);
        await G.tween(0.4, (k) => {
          h.scale = 1 - 0.62 * k;
        });
        const x = q.p[0];
        await moveTo(q, [h.pos[0] - 0.2, 1.12, 0.3], 0.5, { spin: 5, ez: "in" });
        Snd.play("bounce", 1, 0.7);
        Cam.shake(0.7);
        h.play([[0, { sy: 0.18, sx: 1.7 }], [0.9, { sy: 0.18, sx: 1.7 }], [1.15, { sy: 1.25, sx: 0.9 }, "back"], [1.4, { idle: 1 }]]);
        await moveTo(q, [x, 1.12, 0.5], 0.9, { spin: -5 });
        await G.tween(0.4, (k) => {
          h.scale = 0.38 + 0.62 * k;
        }, "back");
        s.done = 0;
        h.play(HA.brace, { hold: true });
        return "x_small";
      }
      await (DUD[ch] || DUD.石)(TROUBLE.rock.at(s));
      return "x_no";
    }
  },
  // 天黑了
  dark: {
    ok: ["日", "月"],
    bad: ["水", "石", "木", "雨"],
    who: ["bobo", "wala"],
    async start(s) {
      const m = G.mon;
      m.play(MA.blow, { at: [[0.3, () => {
        m.mt = 1;
        m.say("roar", 0.9);
      }], [1.2, () => {
        m.mt = 0;
      }]] });
      await G.wait(0.35);
      G.tween(1, () => {
        const a = m.sp.mouth(m);
        for (let i = 0; i < 3; i++) E.spawn({ p: a.map((v) => v + rand(-0.1, 0.1)), v: [rand(-7, 2), rand(1, 6), rand(-1, 2)], img: 4, s: 0.3, s2: rand(1.2, 2.4), life: rand(0.9, 1.6), c: [0.07, 0.05, 0.16], a: 0.95, add: 0, drag: 1.2, vr: rand(-1, 1) });
      }, "lin");
      G.dim = 0.1;
      G.night = 1;
      G.cdim = 0.22;
      await G.wait(1.1);
      m.say("laugh", 0.8);
      s.tick = () => {
        const e = m.key === "bobo" ? [m.at("eyC", 0, 0, 0.55)] : [m.at("eyL", 0, 0, 0.35), m.at("eyR", 0, 0, 0.35)];
        e.forEach((p) => E.immediate.push({ p, s: m.key === "bobo" ? 0.85 : 0.55, c: [1, 0.85, 0.3], a: 0.55 }));
      };
    },
    at: () => () => [0, 2, 0],
    async win(s, ch) {
      s.tick = null;
      G.cdim = 1;
      if (ch === "日") s.q = await CAST.日();
      else {
        s.q = await CAST.月();
        G.dim = 0.85;
        hurt({ soft: 1 });
        await G.wait(0.4);
      }
      G.dim = 1;
      G.night = W.baseNight;
      await G.wait(0.4);
      shrink(s.q, 0.5);
      await bolts(3);
    },
    async lose(s, ch) {
      await DUD[ch](TROUBLE.dark.at(s));
      return "x_dark";
    }
  },
  // 怪兽发脾气
  mad: {
    ok: ["月"],
    bad: ["日", "火", "石", "大"],
    who: ["bobo", "wala", "hong"],
    async start(s) {
      const m = G.mon;
      Cam.to({ eye: [1, 1.9, 11], tgt: [1.4, 1.95, 0], fov: 0.58, shift: 0.02 }, 0.6);
      m.at_ = 0.6;
      m.say("roar", 1);
      s.t = 0;
      s.tick = (dt) => {
        s.t += dt;
        if (s.done) return;
        m.tn = [1, 0.1, 0.08, 0.34 + 0.16 * Math.sin(G.time * 9)];
        if (s.t > 0.62) {
          s.t = 0;
          m.play(MA.stomp);
          G.wait(0.3).then(() => {
            if (!s.done) {
              thump(0.8, m.pos[0]);
              m.mt = m.mt > 0.4 ? 0.1 : 0.8;
            }
          });
          const p = m.sp.top(m);
          for (let i = 0; i < 3; i++) E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1], p[2]], v: [rand(-1.4, 1.4), rand(1, 2), 0], img: pick([4, 12]), s: 0.16, s2: 0.3, life: 0.8, c: [1, 0.4, 0.35], add: 0 });
        }
      };
      await G.wait(1.5);
    },
    at: () => () => G.mon.sp.belly(G.mon),
    async win(s) {
      const m = G.mon, h = G.hero;
      s.done = 1;
      m.stop();
      m.mt = 0;
      G.tween(0.8, (k) => {
        m.tn = [1, 0.1, 0.08, 0.4 * (1 - k)];
      });
      s.q = await CAST.月();
      m.sleep = 1;
      m.at_ = -0.1;
      Snd.play("snore", 0.8);
      await G.wait(1.5);
      await new Promise((ok) => h.play(HA.tiptoe, { at: [[1.05, () => {
        m.sleep = 0;
        m.lt = 0;
        Snd.play("bounce", 1, 0.8);
        hurt({ clip: MA.jump, snd: "hit", v: 0.7 });
        ok();
      }]] }));
      await G.wait(0.7);
      shrink(s.q, 0.4);
      G.night = W.baseNight;
    },
    async lose(s, ch) {
      await DUD[ch](TROUBLE.mad.at(s));
      G.mon.say("roar", 0.7);
      return "x_mad";
    }
  },
  // 一群小捣蛋
  imps: {
    ok: ["风", "人"],
    bad: ["小", "月", "木", "山"],
    who: ["wala", "bobo"],
    async start(s) {
      const m = G.mon;
      m.play(MA.roar, { at: [[0.4, () => {
        m.mt = 1;
        m.say("laugh", 0.9);
      }], [1.2, () => {
        m.mt = 0;
      }]] });
      s.L = [];
      const P = [[-1.75, 1.6], [-1.5, -0.6], [-0.75, 0.7], [0.05, 1.7], [0.35, -0.3]];
      await G.wait(0.4);
      for (let i = 0; i < 5; i++) {
        const a = m.sp.mouth(m), q = Props.add("imp", { p: a, s: 0.56, r: [0, -0.7, 0], ph: i, tint: [[0.55, 0.95, 0.15, 0.7], [1, 0.55, 0.12, 0.72], [0.2, 0.8, 1, 0.7]][i % 3] });
        s.L.push(q);
        Snd.play("bounce", 0.5, 1 + i * 0.1);
        moveTo(q, [P[i][0], 0.34, P[i][1]], 0.6, { h: 1.6, spin: -6.283 }).then(() => {
          q.y0 = 0.44;
          q.jv = -3;
        });
        await G.wait(0.13);
      }
      s.tick = () => {
        s.L.forEach((q, i) => {
          if (q.y0 && !q.gone) {
            const k = Math.abs(Math.sin(G.time * 5 + i * 1.3));
            q.p[1] = 0.44 + k * 0.36;
            q.r[2] = Math.sin(G.time * 5 + i) * 0.15;
          }
        });
      };
      await G.wait(0.7);
    },
    at: () => () => [-0.9, 0.6, 0.6],
    async win(s, ch) {
      const m = G.mon;
      if (ch === "人") {
        G.clones = [{ x: 0, z: 0 }, { x: 0, z: 0 }];
        const C = G.clones;
        FX.flash(G.hero.at("chest", 0, 0.4, 0.4), 2.4);
        Snd.play("magic", 0.8, 1.2);
        await G.tween(0.45, (k) => {
          C[0].x = 1 * k;
          C[0].z = -1.5 * k;
          C[1].x = 0.5 * k;
          C[1].z = 1.6 * k;
        }, "back");
        await G.wait(0.3);
        G.hero.play(HA.spin);
        await G.wait(0.6);
        Snd.play("hit", 0.9);
        Cam.shake(0.8);
      } else CAST.风(() => [-0.8, 0, 0.5]);
      await G.wait(ch === "人" ? 0.05 : 0.75);
      s.L.forEach((q, i) => {
        q.gone = 1;
        const a = rand(6), v = rand(6, 9);
        G.wait(i * 0.1).then(() => {
          Snd.play("bounce", 0.7, 1.2 + i * 0.12);
          FX.stars(q.p, 4, { s: 0.7 });
          moveTo(q, [q.p[0] + rand(3, 7), rand(5, 8), q.p[2] - rand(3, 7)], 0.8, { spin: 14, ez: "out" }).then(() => {
            FX.flash(q.p, 0.8);
            q.dead = 1;
          });
        });
      });
      await G.wait(1.1);
      G.clones = null;
      hurt({});
      await G.wait(0.6);
    },
    async lose(s, ch) {
      await DUD[ch](TROUBLE.imps.at(s));
      s.L.forEach((q) => {
        q.jv = -4;
      });
      Snd.play("hehe", 0.8, 1.4);
      return "x_no";
    }
  },
  // 头顶喷火
  lava: {
    ok: ["雨", "水"],
    bad: ["火", "日", "木", "风"],
    who: ["hong"],
    async start(s) {
      const m = G.mon;
      m.at_ = 0.5;
      m.say("roar", 1);
      await G.tween(0.8, (k) => {
        m.erupt = k;
        m.mt = k;
      });
      Cam.shake(0.9);
      s.tick = (dt) => {
        if (Math.random() < dt * 9) {
          const p = m.sp.top(m), a = rand(-1, 1);
          E.spawn({ p: [...p], v: [a * 2.4, rand(4.5, 7), rand(-0.5, 1.5)], g: 8, img: 9, s: rand(0.12, 0.26), life: 1.5, c: [1, 0.5, 0.12], add: 0.8, floor: 0.1, vr: rand(-4, 4) });
        }
        E.env.pl = [m.pos[0], 4, 1, 0.12];
        E.env.plc = [1.2, 0.5, 0.15];
      };
      await G.wait(0.7);
    },
    at: () => () => G.mon.sp.top(G.mon),
    async win(s, ch) {
      const m = G.mon;
      if (ch === "水") await stream(() => G.hero.at("wrR", 0, -0.3, 0), () => m.sp.top(m), 0.9, "water");
      const go = ch === "雨" ? CAST.雨(() => [m.pos[0], 0, 0]) : Promise.resolve();
      await G.wait(0.5);
      s.tick = null;
      E.env.plc = [0, 0, 0];
      Snd.play("sizzle", 1);
      G.tween(0.9, (k) => {
        m.wet = k;
        m.erupt = 1 - k;
      });
      for (let i = 0; i < 4; i++) {
        steam(m.sp.top(m), 9, 1.3);
        await G.wait(0.18);
      }
      await go;
      m.mt = 0;
      m.lt = 0.8;
      m.say("hurt", 0.8);
      m.play(MA.think);
      hurt({ clip: null, soft: 1, c: [0.6, 0.85, 1] });
      await G.wait(0.7);
      G.tween(5, (k) => {
        if (!m.good) m.wet = 1 - k;
      });
    },
    async lose(s, ch) {
      await DUD[ch](TROUBLE.lava.at(s));
      G.mon.erupt = 1.6;
      Cam.shake(0.8);
      Snd.play("flame", 1);
      G.tween(1, (k) => {
        G.mon.erupt = 1.6 - 0.6 * k;
      });
      return ch === "木" ? "x_wood" : "x_fire";
    }
  },
  // 怪兽冲过来
  rush: {
    ok: ["木", "山", "石"],
    bad: ["月", "小", "雨", "日"],
    who: ["wala", "dong"],
    async start(s) {
      const m = G.mon;
      m.play(WALK[m.key], { loop: true, dur: wdur(m), speed: 2 });
      let st = 0;
      s.x = MX;
      s.tick = (dt) => {
        if (s.done) return;
        s.x = Math.max(1, s.x - dt * 0.55);
        m.pos[0] = s.x + Math.sin(G.time * 2) * 0.05;
        st += dt;
        if (st > 0.26) {
          st = 0;
          FX.puff([m.pos[0] + 0.6, 0.05, 0.6], 3);
          Snd.play("step", 0.5, 1.3);
          Cam.shake(0.12);
        }
      };
      m.mt = 0.7;
      m.say("laugh", 0.8);
      G.hero.play(HA.brace, { hold: true });
      await G.wait(1.2);
    },
    at: () => () => [-0.9, 0, 0.7],
    async win(s, ch) {
      const m = G.mon;
      const L = ch === "木" ? await (async () => {
        const a = [];
        for (const z of [-0.5, 0.5, 1.4]) {
          const q = Props.add("tree", { p: [-0.55, 0.92, z], s: 0.01 });
          q.fn = (k) => {
            k.p[1] = k.s * 0.92;
          };
          pop(q, 1.25, 0.4);
          leaves([-0.55, 0.8, z], 8);
          a.push(q);
        }
        Snd.play("grow", 1);
        return a;
      })() : ch === "山" ? [await CAST.山(() => [-0.75, 0, 0.3])] : [await CAST.石(() => [-0.5, 0, 0.7])];
      s.done = 1;
      await G.tween(0.25, (k) => {
        m.pos[0] = lerp(s.x, 0.85, k);
      }, "in");
      L.forEach((q) => {
        q.jv = 4;
      });
      if (ch === "木") leaves([-0.3, 1.6, 0.5], 24);
      hurt({ big: 1, clip: null });
      m.dizzy = 1;
      m.play([[0, {}], [0.12, { rz: 0.25, sx: 0.8, sy: 1.15 }, "out"], [0.55, { rz: -0.6, x: 0.8, y: 0.7 }, "out"], [0.85, { rz: -1.5, x: 1.4, y: 0 }, "in"], [1.5, { rz: -1.45, x: 1.4 }], [1.9, { rz: 0, x: 1.4 }]]);
      await G.wait(1.95);
      m.dizzy = 0;
      m.mt = 0;
      m.pos[0] += 1.4;
      m.r.x = 0;
      L.forEach((q) => shrink(q, 0.3));
      G.hero.stop();
      await G.tween(0.6, (k) => {
        m.pos[0] = lerp(0.85 + 1.4, MX, k);
      });
    },
    async lose(s, ch) {
      await DUD[ch](TROUBLE.rush.at(s));
      return "x_no";
    }
  }
};
const bolts = async (n) => {
  const h = G.hero, m = G.mon;
  await new Promise((ok) => h.play(HA.punch, { at: [[0.29, async () => {
    Snd.play("beam", 0.8);
    for (let i = 0; i < n; i++) {
      bolt(h.at("wrR", 0, -0.3, 0), m.sp.belly(m).map((v, k) => v + (k === 1 ? (i - 1) * 0.4 : 0)), 0.32, { arc: 0.2 + i * 0.25 });
      await G.wait(0.07);
    }
    await G.wait(0.28);
    hurt({ big: n > 2 });
    ok();
  }]] }));
  await G.wait(0.6);
};
const FR = [[-5.1, -1.2], [-4.3, -1.9], [-5.6, 0.3], [-5, -2.6], [-3.4, -2.3]];
const PAL = {
  cat: { s: 1.05, async act(t, m) {
    const p = m.sp.top(m);
    await hop(t, [0.4, 1, 0.5], 0.9, 0.4);
    await hop(t, [p[0] - 0.2, p[1] + 0.7, p[2] + 0.2], 1.5, 0.45);
    m.mt = 0.8;
    for (let i = 0; i < 3; i++) {
      claws(m.sp.belly(m));
      t.jv = -4;
      Snd.play("swish", 0.7, 1.4);
      hurt({ soft: 1, clip: null, v: 0.5, quiet: i });
      await G.wait(0.26);
    }
    Snd.play("meow1", 0.8, 1.1);
    m.play(MA.hit);
    await hop(t, [-0.6, 1, 0.9], 2, 0.6);
  } },
  dog: { s: 1.05, async act(t, m) {
    await moveTo(t, [m.pos[0] - 1.7, 1, 0.9], 0.55, { h: 0.5 });
    for (let i = 0; i < 3; i++) {
      Snd.play("woof1", 1, 1 + i * 0.05);
      t.jv = 4;
      FX.ring([t.p[0] + 0.7, 1.3, 1.2], 1.6, [1, 0.9, 0.5], 0.35);
      m.play([[0, {}], [0.1, { x: 0.3, y: 0.5, rz: -0.15 }, "out"], [0.24, {}]]);
      m.bump(2);
      await G.wait(0.3);
    }
    t.r[1] = 1.2;
    await moveTo(t, [m.pos[0] - 0.5, 1, 1.3], 0.22);
    m.mt = 1;
    hurt({ clip: [[0, {}], [0.3, { y: 1.9, rz: -0.4, sy: 1.2 }, "out"], [0.65, { y: 0, sy: 0.7, sx: 1.25 }, "in"], [0.95, {}]] });
    await G.wait(0.8);
  } },
  pig: { s: 1.05, async act(t, m) {
    t.jv = -5;
    await G.wait(0.2);
    Snd.play("rumble", 0.7, 1.3);
    await moveTo(t, [m.pos[0] - 0.8, 1, 0.5], 0.75, { ax: 2, spin: -19, ez: "in", fn: (k, q) => {
      if (Math.random() < 0.5) FX.puff([q.p[0] - 0.7, 0.05, 0.9], 2, { s: 0.7 });
    } });
    t.r[2] = 0;
    hurt({ big: 1, clip: [[0, {}], [0.45, { y: 1.6, rz: -5, x: 0.8 }, "out"], [0.85, { y: 0, rz: -6.283, x: 0.8 }, "in"], [1, { rz: -6.283, x: 0.8, sy: 0.75, sx: 1.2 }], [1.4, { rz: -6.283 }]] });
    Snd.play("oink1", 0.8, 1.1);
    await hop(t, [-0.2, 1, 1.2], 1.6, 0.6);
  } },
  cow: { s: 1.25, async act(t, m) {
    t.p = [m.pos[0], 11, 0.1];
    Snd.play("swish", 0.7, 0.7);
    E.spawn({ p: [m.pos[0], 0.05, 0.3], img: 0, s: 0.3, s2: 1.3, life: 0.8, c: [0.1, 0.05, 0.2], add: 0, a: 0.7, fade: () => 1 });
    m.gt = [0, 0.7];
    m.lt = 0;
    await G.wait(0.45);
    await moveTo(t, [m.pos[0], m.sp.h * 0.62, 0.3], 0.42, { ez: "in" });
    t.jv = -7;
    hurt({ big: 1, clip: [[0, {}], [0.1, { sy: 0.3, sx: 1.5 }, "out"], [0.9, { sy: 0.33, sx: 1.48 }], [1.1, { sy: 1.2, sx: 0.9 }, "out"], [1.35, {}]] });
    thump(1.5, m.pos[0]);
    await G.wait(0.5);
    Snd.play("moo", 0.8, 1.15);
    await G.wait(0.4);
    m.gt = [-0.25, 0];
    await hop(t, [0, 1.15, 1.2], 1.8, 0.6);
  } },
  bus: { s: 1.55, async act(t, m) {
    t.p = [-9, 1.12, 0.9];
    t.r = [0, 0, 0];
    Snd.play("honk", 1);
    await G.wait(0.25);
    Snd.play("engine", 0.9);
    let hit = 0;
    await moveTo(t, [m.pos[0] + 5.5, 1.12, 0.9], 1.25, { ez: "lin", fn: (k, q) => {
      if (Math.random() < 0.7) FX.puff([q.p[0] - 1.4, 0.2, 1], 1, { s: 0.7 });
      q.sq = Math.sin(G.time * 40) * 0.02;
      if (!hit && q.p[0] > m.pos[0] - 1.9) {
        hit = 1;
        hurt({ big: 1, clip: null });
        m.play([[0, {}], [0.4, { x: 4.6, y: 1.2, rz: -3 }, "lin"], [0.41, { x: 4.6, y: 9, rz: -3 }], [1, { x: 0, y: 6, rz: -6.283 }], [1.35, { x: 0, y: 0, rz: -6.283 }, "in"], [1.5, { rz: -6.283, sy: 0.6, sx: 1.3 }], [1.8, { rz: -6.283 }]]);
      }
    } });
    await G.wait(1);
    thump(1.2, m.pos[0]);
    Snd.play("honk", 0.7, 1.1);
    t.p = [-9, 1.12, 0.3];
  } },
  car: { s: 1.2, async act(t, m) {
    t.r = [0, 0, 0];
    t.p = [-8, 0.86, 1];
    Snd.play("engine", 1, 1.3);
    await moveTo(t, [m.pos[0] - 2.2, 0.86, 1.2], 0.6, { ez: "out" });
    Snd.play("skid", 0.9);
    await G.tween(1.3, (k) => {
      const a = Math.PI + k * 6.283 * 2;
      t.p[0] = m.pos[0] + Math.cos(a) * 2.2;
      t.p[2] = 0.2 + Math.sin(a) * 1.7;
      t.r[1] = -a - Math.PI / 2;
      t.r[0] = 0.12;
      m.r.ry = k * 12.566;
      if (Math.random() < 0.8) FX.puff([t.p[0], 0.1, t.p[2]], 1, { s: 0.8 });
    }, "lin");
    m.r.ry = 0;
    m.dizzy = 1;
    hurt({ clip: MA.hit });
    await moveTo(t, [-0.4, 0.86, 1.5], 0.6, { ez: "out", fn: () => {
      t.r[1] = lerp(t.r[1], Math.PI, 0.1);
    } });
    G.wait(1.2).then(() => {
      m.dizzy = 0;
    });
    await G.wait(0.4);
  } },
  egg: { s: 1.1, async act(t, m) {
    m.gt = [0, 0.6];
    Snd.play("swish", 0.9);
    const p = m.sp.top(m);
    await moveTo(t, [p[0], p[1] + 0.5, p[2] + 0.1], 0.6, { h: 2.2, spin: -9 });
    t.dead = 1;
    Snd.play("crack", 1);
    const f = Props.add("fried", { p: [p[0], p[1] + 0.12, p[2] + 0.1], s: 0.01 });
    if (m.key === "hong") {
      Snd.play("sizzle", 1);
      steam(p, 14);
    }
    for (let i = 0; i < 24; i++) E.spawn({ p: [...p], v: FX.dir(rand(1, 4), 2), g: 9, img: 8, s: rand(0.05, 0.13), life: 0.9, c: pick([[1, 0.8, 0.15], [1, 0.98, 0.92], [1, 0.92, 0.75]]), add: 0 });
    await pop(f, 0.95, 0.25);
    m.lt = 0.9;
    hurt({ soft: 1, clip: MA.shakeOff, snd: "bounce", rate: 0.7 });
    f.fn = (q) => {
      const a = m.sp.top(m);
      q.p = [a[0], a[1] + 0.12, a[2] + 0.1];
      q.r[2] = Math.sin(G.time * 9) * 0.12;
    };
    await G.wait(1.5);
    m.lt = 0.15;
    f.fn = null;
    await moveTo(f, [m.pos[0] - 1.4, 0.12, 1.6], 0.5, { h: 0.8, spin: 6.283 });
    Snd.play("bounce", 0.8, 0.6);
    G.wait(1.5).then(() => shrink(f));
    m.gt = [-0.25, 0];
    return "gone";
  } },
  hat: { s: 1.5, async act(t, m) {
    const p = m.sp.top(m);
    t.p = [p[0], 9, p[2]];
    await moveTo(t, [p[0], p[1] - 0.05, p[2] + 0.05], 0.6, { spin: 12.566, ax: 1, ez: "in" });
    Snd.play("bounce", 1, 0.9);
    m.bump(-4);
    t.fn = (q) => {
      const a = m.sp.top(m);
      q.p = [a[0], a[1] - 0.15, a[2] + 0.12];
      q.r[2] = m.r.rz;
    };
    t.s = 1.75;
    m.say("hurt", 0.7);
    m.play((t2) => ({ idle: 0.4, x: Math.sin(t2 * 3.6) * 0.9, rz: Math.sin(t2 * 7.2) * 0.1, shL: [-1.4, 0, 0.1], shR: [-1.4, 0, -0.1] }), { dur: 1.75 });
    for (let i = 0; i < 6; i++) {
      await G.wait(0.28);
      Snd.play("step", 0.5, 1.4);
    }
    hurt({ clip: [[0, {}], [0.12, { rz: -0.3, sx: 0.8 }, "out"], [0.6, { rz: -1.5, x: 0.5 }, "in"], [1.1, { rz: -1.5, x: 0.5 }], [1.5, {}]] });
    FX.stars(m.sp.top(m), 12);
    t.fn = null;
    t.s = 1.5;
    await hop(t, [-0.2, 0.5, 1.3], 1.8, 0.7);
    await G.wait(0.6);
  } },
  sun: { s: 1.3, async act(t, m) {
    t.r = [0, 0, 0];
    t.fn = (q) => {
      E.immediate.push({ p: [q.p[0], q.p[1], q.p[2] - 0.3], s: 3.2, c: [1, 0.72, 0.3], a: 0.5 });
    };
    await moveTo(t, [m.pos[0] - 1.6, 4.5, -0.3], 0.8, { ez: "out", spin: 6.283 });
    Snd.play("flame", 0.7, 1.3);
    const y0 = m.key === "dong" ? 1 : 0;
    m.lt = 0.9;
    await G.tween(1.4, (k) => {
      t.r[2] += 0.03;
      const a = [...t.p], b = m.sp.top(m);
      for (let i = 0; i < 2; i++) E.spawn({ p: a.map((v) => v + rand(-0.2, 0.2)), v: b.map((v, j) => (v - a[j] + (j ? 0 : rand(-0.8, 0.8))) * 1.9), img: 0, s: 0.22, s2: 0.1, life: 0.5, c: [1, 0.75, 0.3], a: 0.8 });
      if (Math.random() < 0.5) E.spawn({ p: b.map((v) => v + rand(-0.5, 0.5)), v: [rand(-1, 1), rand(0.5, 1.5), 0], g: 5, img: 10, s: 0.09, life: 0.9, c: [0.6, 0.88, 1], add: 0 });
      m.melt = k;
      m.r.sy = 1 - k * (y0 ? 0.42 : 0.16);
      m.r.sx = 1 + k * (y0 ? 0.22 : 0.08);
      m.tn = [1, 0.45, 0.25, k * 0.45];
    }, "lin");
    hurt({ clip: [[0, { sy: y0 ? 0.58 : 0.84, sx: y0 ? 1.22 : 1.08 }], [0.5, { sy: y0 ? 0.58 : 0.84, sx: y0 ? 1.22 : 1.08 }], [0.8, { sy: 1.15, sx: 0.92 }, "out"], [1, {}]], soft: 1 });
    G.tween(1, (k) => {
      m.melt = 1 - k;
      m.tn = [1, 0.45, 0.25, 0.45 * (1 - k)];
    });
    t.fn = null;
    await moveTo(t, [-0.4, 1.3, 1], 0.7, { ez: "out" });
  } },
  duck: { s: 0.72, async act(t, m) {
    const L = [t];
    for (let i = 1; i < 5; i++) L.push(Props.add("duck", { p: [t.p[0] - i * 1.05, 0.66, t.p[2]], s: 0.72, r: [0, 1.35, 0] }));
    L.forEach((q, i) => {
      q.r = [0, 1.35, 0];
    });
    for (let i = 0; i < 5; i++) {
      const q = L[i];
      Snd.play("quack1", 1, 1 + i * 0.06);
      (async () => {
        await moveTo(q, [m.pos[0] - 1.6, 0.66, 0.9], 0.42, { h: 0.5 });
        await moveTo(q, [m.pos[0] - 0.8, 1.9, 0.9], 0.18, { ez: "out" });
        popNum(i + 1, [m.pos[0] - 0.8, 3.4, 1.2]);
        hurt({ soft: i < 4, clip: i < 4 ? [[0, {}], [0.1, { x: 0.25, rz: -0.12 }, "out"], [0.3, {}]] : MA.hit, v: 0.6, quiet: i % 2 });
        await moveTo(q, [m.pos[0] - 1.4 - i * 0.5, 0.66, 1.8 + i % 2 * 0.5], 0.4, { h: 1.2, spin: 6.283 });
      })();
      await G.wait(0.36);
    }
    await G.wait(1);
    for (let i = 1; i < 5; i++) shrink(L[i], 0.3);
  } },
  frog: { s: 1.05, async act(t, m) {
    const p = m.sp.top(m);
    for (const x of [-1.2, 0.5]) {
      Snd.play("ribbit1", 0.9);
      await hop(t, [x, 1, 0.7], 1.6, 0.45);
    }
    for (let i = 0; i < 2; i++) {
      Snd.play("ribbit1", 1, 1.05 + i * 0.08);
      await moveTo(t, [p[0], p[1] + 0.55, p[2] + 0.1], 0.5, { h: 2.4 - i * 0.4, ez: "lin" });
      t.jv = -6;
      Snd.play("bounce", 1, 0.8);
      hurt({ clip: [[0, {}], [0.09, { sy: 0.55, sx: 1.3 }, "out"], [0.35, { sy: 1.12, sx: 0.95 }, "out"], [0.5, {}]], v: 0.6, quiet: i });
    }
    await hop(t, [-0.3, 1, 1.2], 2.2, 0.65);
  } },
  ball: { s: 1, async act(t, m) {
    for (let i = 0; i < 3; i++) {
      const p = m.sp.top(m);
      await moveTo(t, [p[0], p[1] + 0.6, p[2]], i ? 0.52 : 0.5, { h: i ? 1.9 : 2, spin: -4 });
      t.jv = -7;
      Snd.play("bounce", 1, 1 + i * 0.12);
      popNum(i + 1, [p[0] - 0.8, p[1] + 1, 1]);
      hurt({ soft: 1, v: 0.5, quiet: i, clip: [[0, {}], [0.08, { sy: 0.6, sx: 1.25 }, "out"], [0.3, { sy: 1.1, sx: 0.95 }], [0.45, {}]] });
    }
    hurt({});
    await hop(t, [-0.3, 0.8, 1.3], 1.6, 0.6);
  } }
};
const CRY = {
  cat: ["meow", "Meow!", "Meow, meow!"],
  dog: ["woof", "Woof! Woof!", "Woof, woof!"],
  pig: ["oink", "Oink! Oink!", "Oink, oink!"],
  cow: ["moo", "Moo!", "Moo!"],
  hen: ["cluck", "Cluck! Cluck!", "Cluck, cluck!"],
  duck: ["quack", "Quack! Quack!", "Quack, quack!"],
  frog: ["ribbit", "Ribbit! Ribbit!", "Ribbit, ribbit!"],
  bird: ["tweet", "Tweet! Tweet!", "Tweet, tweet!"],
  bee: ["buzz", "Buzz! Buzz!", "Buzz, buzz!"],
  fox: ["yip", "Yip! Yip!"],
  ant: ["tiptoe", "Tap! Tap! Tap!"],
  fish: ["glub", "Blub! Blub!"],
  bus: ["honk", "Beep! Beep!"],
  goat: ["maa", "Maa! Maa!", "Maa, maa!"],
  sheep: ["baa", "Baa!", "Baa, baa!"],
  horse: ["neigh", "Neigh!", "Neigh!"],
  chick: ["cheep", "Cheep! Cheep!", "Cheep, cheep!"],
  rat: ["mouse", "Squeak! Squeak!", "Squeak, squeak!"],
  bug: ["cricket", "Chirp! Chirp!"],
  crab: ["snip", "Snap! Snap!", "Snap, snap!"],
  whale: ["whale", "Wooo!"],
  octopus: ["glub", "Blub! Blub!"],
  van: ["honk", "Beep! Beep!"],
  牛: ["moo", "哞！", "哞，哞！"],
  羊: ["baa", "咩！", "咩，咩！"],
  马: ["neigh", "咴咴！"],
  鸟: ["tweet", "叽叽喳喳！", "叽叽喳喳！"],
  虫: ["cricket", "唧唧！唧唧！", "唧唧唧！"],
  鱼: ["glub", "咕噜咕噜！", "咕噜咕噜！"],
  鸡: ["cluck", "咯咯哒！", "咯咯哒！"],
  鸭: ["quack", "嘎嘎嘎！", "嘎嘎嘎！"],
  鹅: ["goose", "昂！昂！", "昂，昂！"],
  猫: ["meow", "喵！", "喵，喵！"],
  狗: ["woof", "汪汪！", "汪，汪！"],
  兔: ["hops", "蹦！蹦！蹦！"],
  大: ["toot", "呜！"],
  小: ["cheep", "叽叽！"]
};
const cry = async (w, at, quiet) => {
  const c = CRY[w];
  if (!c) return false;
  await hush(3);
  if (!quiet) {
    const k = "a_" + w;
    if (Clips.has.has(k)) Clips.get(k).then((b) => b && Voice.play(b));
    else {
      Snd.play(c[0], 1);
      Snd.duck(true);
      setTimeout(() => {
        if (!Voice.on) Snd.duck(false);
      }, 1e3 * (ZOO[c[0]] || [0, 0.8])[1]);
    }
  }
  if (!G.ff) {
    const e = el("i", "cry" + (/[a-z]/i.test(c[1]) ? "" : " z"), c[1]), p = E.project(at());
    $("play").append(e);
    e.style.left = clamp(p[0] - e.offsetWidth / 2, 8, E.w - e.offsetWidth - 8) + "px";
    e.style.top = Math.max(E.h * 0.12, p[1] - e.offsetHeight) + "px";
    setTimeout(() => e.remove(), 1500);
  }
  return true;
};
const castZ = async (t) => {
  if (!CAST[t]) {
    const q = G.armq && G.armq[0] === t ? G.armq[1] : await Arm.show("zh", t, 0.3);
    G.armq = null;
    return Arm.hit("zh", t, q);
  }
  if (CRY[t] && t !== "大" && t !== "小") await cry(t, () => [G.hero.pos[0] + 2, 3.7, 0.8]);
  await CAST[t]();
};
const summon = async (w) => {
  if (!PAL[w]) return Arm.hit("en", w, await Arm.show("en", w, 0.35));
  const m = G.mon, P = PAL[w], x = -1.35, z = 1;
  FX.ground(x, z, [0.5, 0.95, 1], 2.6, 1, 2.6);
  const col = W.beam([x, 0, z], 1.4, 7, [0.5, 0.9, 1], 0, { a: 0 });
  G.tween(0.35, (k) => {
    col.a = k * 0.55;
  });
  Snd.play("magic", 0.9);
  Cam.to({ eye: [-0.3, 1.75, 11.6], tgt: [0, 2.05, 0], fov: 0.58, shift: 0.02 }, 0.6);
  const t = Props.add(w, { p: [x, P.s * 0.95 + 0.9, z], s: 0.01, r: [0, 0.75, 0] });
  await G.tween(0.5, (k) => {
    t.s = P.s * k;
    t.r[1] = 0.75 + (1 - k) * 9;
  }, "back");
  FX.stars([x, 1.4, z + 0.3], 14, { v: 4 });
  FX.flash([x, 1.3, z], 2.6, [0.6, 0.95, 1]);
  G.tween(0.5, (k) => {
    col.a = 0.55 * (1 - k);
  }).then(() => {
    col.dead = 1;
  });
  await moveTo(t, [x, P.s * 0.95, z], 0.16, { ez: "in" });
  t.jv = -4;
  await G.wait(0.25);
  t.r[1] = w === "bus" || w === "car" ? 0 : 0.55;
  if (w !== "bus" && await cry(w, () => [t.p[0], t.p[1] + P.s * 0.9, t.p[2]])) {
    const d = Math.min(1.25, (ZOO[CRY[w][0]] || [0, 0.8])[1]);
    for (let i2 = 0; i2 < 3; i2++) {
      t.jv = 3;
      await G.wait(d / 3);
    }
  }
  t.r[1] = w === "bus" || w === "car" ? 0 : 1.05;
  const r = await P.act(t, m);
  if (r === "gone" || t.dead) {
    return;
  }
  const i = G.pals.length % FR.length, [fx, fz] = FR[i];
  G.pals.push(w);
  t.r = [0, w === "bus" || w === "car" ? -0.35 : 0.75, 0];
  if (w === "bus") {
    t.p = [-9, 0.85, fz];
  }
  moveTo(t, [fx, 0.8 * 0.95, fz], 0.7, { h: w === "bus" || w === "car" ? 0 : 1.4, fn: (k) => {
    t.s = lerp(P.s, 0.8, k);
  } }).then(() => {
    t.idle = 1;
    t.ph = i;
    t.fn = null;
    t.pal = 1;
  });
};
const popNum = (n, p, c) => {
  const d = document.createElement("i");
  d.className = "pn3";
  d.textContent = n;
  if (c) d.style.color = c;
  $("play").append(d);
  const [x, y] = E.project(p);
  d.style.left = clamp(x, E.w * 0.06, E.w * 0.94) + "px";
  d.style.top = Math.max(y, E.h * (E.asp < 1 ? 0.2 : 0.27)) + "px";
  setTimeout(() => d.remove(), 900);
};
