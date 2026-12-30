"use strict";
const SPOT = { x: 0.72, z: 1.25, s: 1.9, end: -1.35 };
const heroAt_ = (x = 0, y = 0, z = 0.5) => G.hero.at("chest", x, y, z);
const red = (a = 0.55, c = [1, 0.25, 0.2]) => {
  const h = G.hero;
  h.flash = [...c, a];
  G.tween(0.45, (k) => {
    h.flash = [...c, a * (1 - k)];
  });
};
const Army = {
  job: null,
  ok: false,
  load() {
    return Army.job || (Army.job = Ahead.take("mini.bin").then((b) => E.unpack(b)).then((b) => {
      E.loadModels(b);
      return Army.ok = true;
    }).catch((x) => {
      console.error(x);
      Army.job = null;
      return false;
    }));
  },
  add(k, o) {
    const q = new Mini(k, o);
    G.cast.push(q);
    return q;
  },
  gone(q) {
    q.dead = true;
    q.vis = false;
    G.cast = G.cast.filter((x) => x !== q);
  },
  clear() {
    for (const q of G.cast) if (q instanceof Mini) Army.gone(q);
  },
  // 几个小兵站在哪里：[横, 前, 大小]
  spots(n, cx = SPOT.x) {
    if (n === 1) return [[cx, SPOT.z, SPOT.s]];
    const s = n < 4 ? 1.28 : n < 7 ? 1 : 0.82, w = s * 1.16, R = n < 4 ? 1 : 2, a = Math.ceil(n / R);
    return Array.from({ length: n }, (_, i) => {
      const r = i / a | 0, c = r ? n - a : a;
      return [cx + (i % a - (c - 1) / 2) * w, 0.45 + r * s * 1.05 + (R === 1 ? 0.7 : 0), s];
    });
  },
  // 从大怪兽身边跳出来，落在前面
  async hop(q, x, z, s, o = {}) {
    var _a;
    const m = G.mon, a = o.from || [m.pos[0] - 0.3, m.sp.h * 0.55, 0.5];
    q.pos = [...a];
    q.s = 0.01;
    q.walk = 0;
    const H = (_a = o.h) != null ? _a : 1.9, d = o.d || 0.55;
    if (!o.quiet) Snd.play("swish", 0.6, 1.3);
    await G.tween(d, (k) => {
      q.s = Math.max(0.01, s * Math.min(1, k * 2.2));
      q.pos = [lerp(a[0], x, k), lerp(a[1], 0, k) + Math.sin(k * Math.PI) * H, lerp(a[2], z, k)];
      q.rz = (1 - k) * -6.283;
    }, "lin");
    q.rz = 0;
    q.pos = [x, 0, z];
    q.s = s;
    q.bump(-5);
    FX.puff([x, 0.05, z + 0.2], 5, { s: 0.6 });
    Snd.play("bounce", 0.55, rand(1, 1.3));
    if (!o.quiet) Snd.play(VO[q.k][0], 0.55, VO[q.k][1]);
  },
  // 大怪兽喊一声，派兵出来
  async call(k, n = 1) {
    const m = G.mon;
    m.at_ = 0.5;
    m.play(MA.lift);
    m.mt = 0.8;
    m.say("call", 0.9);
    await G.wait(0.28);
    const P = Army.spots(n), L = P.map(() => Army.add(k, { s: 0.01, pos: [0, -5, 0] }));
    await Promise.all(L.map(async (q, i) => {
      await G.wait(i * 0.09);
      await Army.hop(q, ...P[i], { quiet: i % 3 });
    }));
    m.mt = 0;
    m.play(MA.throw_);
    return L;
  },
  /* 一边想，它一边往前走；走到跟前就动手。没有念完题，它不走 */
  creep(L, T, fn) {
    let t = 0, done = false;
    const X = L.map((q) => q.pos[0]), D = SPOT.x - SPOT.end;
    if (!(T < 1e3)) return { stop() {
      L.forEach((q) => {
        q.walk = 0;
      });
    }, k: () => 0 };
    const off = G.on((dt) => {
      if (Voice.on || done) {
        L.forEach((q) => {
          q.walk = 0;
        });
        return;
      }
      t += dt;
      const k = Math.min(1, t / T);
      L.forEach((q, i) => {
        q.walk = 7 + 6 * k;
        q.pos[0] = X[i] - D * k;
        q.ang = 0.34 + 0.3 * k;
      });
      if (k >= 1) {
        done = true;
        off();
        L.forEach((q) => {
          q.walk = 0;
        });
        fn();
      }
    });
    return { stop() {
      done = true;
      off();
      L.forEach((q) => {
        q.walk = 0;
      });
    }, k: () => t / T };
  },
  async back(L, P) {
    await Promise.all(L.map(async (q, i) => {
      q.walk = 14;
      q.ry = 1;
      const x = q.pos[0];
      await G.tween(0.45, (k) => {
        q.pos[0] = lerp(x, P[i][0], k);
      });
      q.walk = 0;
      q.ry = -1;
    }));
  },
  /* 撞到大怪兽身上 */
  async fling(q, o = {}) {
    const m = G.mon, a = [...q.pos], b = m.sp.belly(m), y0 = q.y;
    q.walk = 0;
    Snd.play("swish", 0.9, 1.1);
    await G.tween(o.d || 0.34, (k) => {
      var _a, _b;
      q.pos = [lerp(a[0], b[0] - 0.35, k), lerp(a[1], b[1] - 0.5, k) + Math.sin(k * Math.PI) * ((_a = o.h) != null ? _a : 0.9), lerp(a[2], 0.9, k)];
      q.rz = -k * ((_b = o.spin) != null ? _b : 9);
      q.y = y0 * (1 - k);
    }, "in");
    FX.stars(q.at(0, 0, 0), 8, { s: 0.7 });
    Army.gone(q);
  }
};
const VO = { huo: ["flame", 1.5], bing: ["freeze", 1.5], feng: ["wind", 1.4], hei: ["haha", 0.7], chan: ["chomp", 1], shu: ["squeak", 1.3], wen: ["buzz", 1.4], ni: ["splat", 1], shi: ["step", 0.8], ku: ["aww", 1.4], nao: ["horn", 1.2], ke: ["snore", 1.3], hui: ["deflate", 1.3], qiu: ["boing", 1.3], tou: ["hehe", 1.1], cao: ["grow", 1.3], xiang: ["clank", 0.9], meng: ["hehe", 1.4] };
const flat = async (d = 0.5) => {
  const h = G.hero;
  Snd.play("bounce", 1, 0.6);
  await h.play([[0, {}], [0.06, { sy: 0.3, sx: 1.5 }, "in"], [d, { sy: 0.3, sx: 1.5 }], [d + 0.2, { sy: 1.18, sx: 0.92 }, "out"], [d + 0.35, { idle: 1 }]]);
};
const HIT = {
  async huo(q) {
    await near_(q);
    const h = G.hero;
    Snd.play("flame", 0.9, 1.2);
    oof(1.2);
    red(0.7, [1, 0.5, 0.1]);
    await G.tween(0.8, () => {
      const p = heroAt_(rand(-0.5, 0.5), rand(-1.4, 0.2), 0.2);
      for (let i = 0; i < 2; i++) E.spawn({ p, v: [rand(-0.3, 0.3), rand(1, 2.4), 0], img: 9, s: rand(0.14, 0.28), s2: 0.04, life: rand(0.3, 0.6), c: pick([[1, 0.5, 0.1], [1, 0.75, 0.2]]), add: 0.5 });
    }, "lin");
    steam(h.at("head", 0, 0.4, 0.3), 8, 0.8);
  },
  async bing(q) {
    await near_(q);
    const h = G.hero;
    Snd.play("freeze", 1, 1.2);
    const b = Props.add("ice", { p: [h.pos[0], 1.72, 0.05], s: 0.01, r: [0, 0.2, 0], glass: [0.62, 0.86, 1, 0.58], sx: 0.92, sy: 1.1, sz: 0.92 });
    await pop(b, 1.55, 0.22);
    h.frozen = true;
    h.ft.open = 1;
    h.ft.angry = -0.6;
    await G.tween(0.7, (k) => {
      b.r[2] = Math.sin(k * 40) * 0.02;
    }, "lin");
    h.frozen = false;
    h.act = null;
    b.dead = 1;
    shards([h.pos[0], 1.8, 0.6], 30);
    Snd.play("crack", 0.9);
    oof();
  },
  async feng(q) {
    const h = G.hero;
    q.bump(3);
    Snd.play("wind", 1, 1.2);
    h.play((t) => ({ idle: 0.2, x: -0.5 * Math.min(1, t * 2) + Math.sin(t * 46) * 0.02, h: [0, -0.12, 0], chest: [0.25, 0, 0], shL: [-1, 0, -0.5], shR: [-1, 0, 0.5], elL: [-1.7, 0, 0], elR: [-1.7, 0, 0], head: [0.15, 0.2, Math.sin(t * 40) * 0.04] }), { dur: 1 });
    red(0.4, [0.6, 0.85, 1]);
    await G.tween(1, () => {
      const a = q.at(0, 0, 0.8);
      for (let i = 0; i < 2; i++) E.spawn({ p: a.map((v) => v + rand(-0.15, 0.15)), v: [rand(-11, -8), rand(-0.6, 1.2), rand(-1.2, -0.2)], img: pick([4, 11, 5]), s: rand(0.06, 0.14), s2: rand(0.2, 0.4), life: 0.42, c: [0.88, 0.96, 1], a: 0.8, add: 0.2, vr: 4 });
    }, "lin");
  },
  async hei(q) {
    const s = q.s;
    Snd.play("haha", 0.9, 0.6);
    G.dim = 0.35;
    await G.tween(0.45, (k) => {
      q.s = s * (1 + 1 * k);
    }, "back");
    oof();
    red(0.5, [0.3, 0.2, 0.7]);
    G.hero.play(HA.shiver, { dur: 0.7 });
    await G.wait(0.7);
    G.dim = 1;
    await G.tween(0.3, (k) => {
      q.s = s * (2 - k);
    });
  },
  async chan(q) {
    await near_(q, 1);
    for (let i = 0; i < 2; i++) {
      q.bump(6);
      Snd.play("chomp", 1, 1 + i * 0.1);
      await G.wait(0.18);
    }
    red();
    await oof();
    await G.wait(0.35);
  },
  async shu(q) {
    const h = G.hero, a = [...q.pos];
    q.walk = 22;
    Snd.play("squeak", 1, 1.2);
    await G.tween(0.9, (k) => {
      const t = k * 6.283;
      q.pos = [h.pos[0] + Math.cos(t) * 1.3 * (1 - k * 0.3) + (a[0] - h.pos[0] - 1.3) * (1 - Math.min(1, k * 4)), 0, 0.3 + Math.sin(t) * 1 + (a[2] - 0.3) * (1 - Math.min(1, k * 4))];
      q.ry = -t - 1.57;
    }, "lin");
    q.walk = 0;
    q.ry = -1;
    Snd.play("chomp", 0.8, 1.4);
    red();
    h.play([[0, {}], [0.15, { y: 0.7, fL: [0.05, 0.2, 0], fR: [-0.05, 0.2, 0] }, "out"], [0.35, { y: 0 }, "in"], [0.5, { y: 0.4 }, "out"], [0.7, { idle: 1 }]]);
    Snd.play("h_ow", 0.8);
    await G.wait(0.6);
  },
  async wen(q) {
    const h = G.hero, a = [...q.pos];
    Snd.play("buzz", 0.9, 1.2);
    await G.tween(0.5, (k) => {
      q.pos = [lerp(a[0], h.pos[0] + 0.9, k), Math.sin(k * 9) * 0.5 + k * 1.1, lerp(a[2], 0.7, k)];
    }, "io");
    red();
    oof();
    Snd.play("squeak", 0.8, 1.5);
    await G.wait(0.5);
  },
  async ni(q) {
    const b = Props.add("snowball", { p: q.at(0, 1, 0.4), s: 0.01, tint: [0.42, 0.25, 0.11, 1] });
    q.bump(4);
    await pop(b, 0.42, 0.15);
    await moveTo(b, G.hero.at("head", 0, 0.4, 0.5), 0.32, { h: 0.8, spin: 5 });
    b.dead = 1;
    Snd.play("splat", 1);
    splatHero([[0.42, 0.25, 0.11], [0.6, 0.38, 0.18]]);
    oof();
    red(0.35, [0.6, 0.4, 0.2]);
    mud();
    await G.wait(0.8);
  },
  async shi(q) {
    const h = G.hero, x = q.pos[0];
    Snd.play("rumble", 0.9, 1.3);
    await G.tween(0.42, (k) => {
      q.pos[0] = lerp(x, h.pos[0] + 0.3, k);
      q.rz = k * 7;
      q.pos[2] = lerp(q.pos[2], 0.5, k);
    }, "in");
    red();
    Cam.shake(0.9);
    flat(0.5);
    await G.tween(0.3, (k) => {
      q.pos[0] = lerp(h.pos[0] + 0.3, h.pos[0] - 0.2, k);
      q.pos[1] = Math.sin(k * 3.14) * 0.9;
    }, "lin");
    await G.wait(0.4);
    q.rz = 0;
  },
  async ku(q) {
    Snd.play("water", 0.9, 1.2);
    Snd.play("aww", 0.7, 1.3);
    oof();
    red(0.4, [0.4, 0.7, 1]);
    await stream(() => q.at(0, 0.1, 0.6), () => heroAt_(0, 0.2), 0.75, "water");
    splash(heroAt_(0, 0.2), 16);
  },
  async nao(q) {
    Snd.play("horn", 1, 1.3);
    G.hero.play(HA.brace, { dur: 1 });
    red(0.4);
    for (let i = 0; i < 4; i++) {
      const a = q.at(0, -0.38, 1);
      E.spawn({ p: a, v: [-8.5, 0.8, -1.2], img: 3, s: 0.3, s2: 1.5, life: 0.5, c: [1, 0.8, 0.35], a: 0.95, add: 0.3 });
      q.bump(3);
      Cam.shake(0.35);
      await G.wait(0.13);
    }
    oof(1.2);
    await G.wait(0.5);
  },
  async ke(q) {
    const h = G.hero;
    for (let i = 0; i < 5; i++) E.spawn({ p: q.at(0, 0.8, 0.4), v: [-3.2, 0.8 + i * 0.1, -0.3], img: 13, s: 0.16, s2: 0.5, life: 1, t: -i * 0.1, c: [0.8, 0.9, 1], add: 0, fade: (k) => k < 0.2 ? k * 5 : 1 - k * k });
    Snd.play("snore", 1);
    await G.wait(0.55);
    h.ft.open = 0.05;
    h.play([[0, {}], [0.4, { h: [0, -0.44, 0.05], chest: [0.6, 0, 0], head: [0.45, 0.1, 0.2], shR: [-0.35, 0, 0.1], shL: [-0.35, 0, -0.1], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] }, "out"], [1, { h: [0, -0.45, 0.05], chest: [0.62, 0, 0], head: [0.5, 0.1, 0.25], shR: [-0.35, 0, 0.1], shL: [-0.35, 0, -0.1], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] }], [1.25, { idle: 1 }]]);
    red(0.35, [0.5, 0.6, 1]);
    await G.wait(1.1);
    h.ft.open = 1;
  },
  async hui(q) {
    const h = G.hero;
    Snd.play("deflate", 1, 0.8);
    await G.tween(0.7, () => {
      const a = heroAt_(rand(-0.6, 0.6), rand(-1.2, 0.8), 0.2), b = q.at(0.26, -0.18, 1.1);
      E.spawn({ p: a, v: b.map((v, i) => (v - a[i]) / 0.45), img: 8, s: rand(0.08, 0.18), s2: 0.04, life: 0.45, c: pick([[1, 0.3, 0.3], [1, 0.75, 0.2], [0.3, 0.6, 1], [0.4, 0.85, 0.4]]), add: 0 });
    }, "lin");
    h.flash = [0.62, 0.63, 0.68, 0.82];
    oof();
    await G.wait(0.9);
    G.tween(0.5, (k) => {
      h.flash = [0.62, 0.63, 0.68, 0.82 * (1 - k)];
    });
  },
  async qiu(q) {
    const h = G.hero;
    await near_(q, 0.5);
    Snd.play("boing", 1);
    red();
    const off = G.on(() => {
      q.pos = [h.pos[0] + h.r.x, h.r.y + 2.6, 0.1];
    });
    await h.play([[0, {}], [0.5, { y: 1.5, shL: [-2.6, 0, 0.3], shR: [-2.6, 0, -0.3], fL: [0.05, 0, 0.2], fR: [-0.05, 0, -0.2] }, "out"], [0.8, { y: 1.55, rz: 0.15, shL: [-2.6, 0, 0.3], shR: [-2.6, 0, -0.3], fL: [0.05, 0, -0.2], fR: [-0.05, 0, 0.2] }], [1, { y: 0, sy: 0.7, sx: 1.2 }, "in"], [1.2, { idle: 1 }]]);
    off();
    thump(0.6, h.pos[0]);
    q.pos = [h.pos[0] + 1.4, 0, SPOT.z];
  },
  async tou(q) {
    const h = G.hero;
    q.walk = 20;
    const x = q.pos[0];
    await G.tween(0.35, (k) => {
      q.pos[0] = lerp(x, h.pos[0] + 0.7, k);
    }, "in");
    Snd.play("hehe", 1, 1.1);
    red();
    oof();
    FX.stars(heroAt_(), 8);
    await G.wait(0.2);
    q.ry = 1;
    await G.tween(0.4, (k) => {
      q.pos[0] = lerp(h.pos[0] + 0.7, x, k);
    });
    q.walk = 0;
    q.ry = -1;
    Snd.play("hehe", 0.8, 1.3);
  },
  async cao(q) {
    const h = G.hero;
    q.bump(5);
    Snd.play("grow", 1, 1.1);
    const L = [-0.55, 0.5, 0].map((d, i) => {
      const g = Props.add("grass", { p: [h.pos[0] + d, 0.55, 0.45 + i * 0.2], s: 0.01 });
      pop(g, 0.75, 0.25);
      return g;
    });
    leaves([h.pos[0], 0.8, 0.5], 14);
    red(0.4, [0.4, 0.9, 0.4]);
    h.play((t) => ({ idle: 0.2, x: Math.sin(t * 22) * 0.12, rz: Math.sin(t * 22) * 0.08, shL: [-1.6, 0, 0.8], shR: [-1.6, 0, -0.8] }), { dur: 0.9 });
    Snd.play("h_ow", 0.7);
    await G.wait(0.95);
    L.forEach((g) => shrink(g, 0.2));
  },
  async xiang(q) {
    await near_(q, 0.9);
    for (let i = 0; i < 2; i++) {
      await G.tween(0.12, (k) => {
        q.open = 0.06 + 1 * k;
      });
      await G.tween(0.06, (k) => {
        q.open = 1.06 - 1 * k;
      }, "in");
      Snd.play("clank", 1, 0.9 + i * 0.2);
      q.bump(3);
    }
    red();
    oof();
    await G.wait(0.5);
  },
  async meng(q) {
    const h = G.hero;
    Snd.play("hehe", 1, 1.5);
    Snd.play("squeak", 0.5, 0.6);
    red(0.35, [0.7, 0.5, 1]);
    let t = 0;
    const off = G.on((dt) => {
      t += dt;
      for (let i = 0; i < 3; i++) {
        const a = t * 6 + i * 2.09, p = h.at("head", 0, 1, 0);
        E.immediate.push({ p: [p[0] + Math.cos(a) * 0.8, p[1] + Math.sin(a * 2) * 0.08, p[2] + Math.sin(a) * 0.8], s: 0.2, c: [1, 0.85, 0.3], a: 1, img: 2, add: 0, rot: a });
      }
    });
    await h.play((t2) => ({ idle: 0.3, rz: Math.sin(t2 * 7) * 0.14, x: Math.sin(t2 * 3.5) * 0.15, shL: [-0.6, 0, 0.9], shR: [-0.6, 0, -0.9] }), { dur: 1.1 });
    off();
  }
};
const near_ = async (q, gap = 0.8) => {
  const x = q.pos[0], z = q.pos[2], X = G.hero.pos[0] + gap;
  q.walk = 0;
  Snd.play("swish", 0.7, 1.2);
  await G.tween(0.3, (k) => {
    q.pos = [lerp(x, X, k), Math.sin(k * Math.PI) * 0.9, lerp(z, 0.55, k)];
  }, "lin");
};
const splatHero = (C) => {
  const p = G.hero.at("head", 0, 0.4, 0.6);
  for (let i = 0; i < 26; i++) E.spawn({ p: [...p], v: FX.dir(rand(1, 4), 1.5), g: 8, img: 8, s: rand(0.05, 0.16), life: rand(0.5, 1), c: pick(C), add: 0 });
};
const mudc = (c, k) => "#" + [1, 3, 5].map((i) => clamp(Math.round(parseInt(c.substr(i, 2), 16) * k + (k > 1 ? 22 : 0)), 0, 255).toString(16).padStart(2, "0")).join("");
const mud = (c = "#6b4020", n = 5) => {
  const b = el("div", "mud");
  for (let i = 0; i < n; i++) {
    const N = 11, P = [], r0 = rand(0, 6);
    for (let k = 0; k < N; k++) {
      const a = (k + rand(-0.25, 0.25)) / N * 6.283, r = 27 * (k % 2 ? rand(0.8, 0.98) : rand(1.05, 1.42));
      P.push([60 + Math.cos(a) * r, 52 + Math.sin(a) * r * 0.86]);
    }
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f = (v) => v.toFixed(1), M = P.map((p, k) => mid(p, P[(k + 1) % N])), d = "M".concat(f(M[N - 1][0]), " ").concat(f(M[N - 1][1])) + P.map((p, k) => "Q".concat(f(p[0]), " ").concat(f(p[1]), " ").concat(f(M[k][0]), " ").concat(f(M[k][1]))).join("") + "Z", D = [0, 1, 2].map((k) => {
      const x = 44 + k * 15 + rand(-4, 4), h = rand(16, 44), w = rand(3, 5);
      return '<path d="M'.concat(f(x - w), " 62V").concat(f(78 + h - w), "a").concat(f(w), " ").concat(f(w), " 0 0 0 ").concat(f(w * 2), ' 0V62z"/>');
    }).join(""), O = [0, 1, 2, 3].map(() => {
      const a = rand(0, 6.28), q = rand(42, 54);
      return '<circle cx="'.concat(f(60 + Math.cos(a) * q), '" cy="').concat(f(52 + Math.sin(a) * q * 0.8), '" r="').concat(f(rand(1.6, 4.2)), '"/>');
    }).join("");
    const e = el("i");
    e.style.cssText = "left:".concat(4 + (i * 37 + rand(0, 24)) % 84, "%;top:").concat(2 + rand(0, 44), "%;animation-delay:").concat(i * 0.04, "s");
    const z = rand(14, 25);
    e.innerHTML = '<svg viewBox="0 0 120 130" style="width:'.concat(f(z), "em;height:").concat(f(z * 1.08), 'em"><g fill="').concat(mudc(c, 0.62), '" transform="translate(1.5 3)"><path d="').concat(d, '"/>').concat(D, '</g><g fill="').concat(c, '"><path d="').concat(d, '"/>').concat(D).concat(O, '</g><path d="').concat(d, '" fill="none" stroke="').concat(mudc(c, 1.35), '" stroke-width="2.4" stroke-dasharray="26 200" stroke-dashoffset="').concat(f(-r0 * 4), '" stroke-linecap="round" transform="translate(4.2 4) scale(.93)"/><ellipse cx="48" cy="40" rx="8" ry="4.4" fill="').concat(mudc(c, 1.75), '" opacity=".75" transform="rotate(-28 48 40)"/></svg>');
    b.append(e);
  }
  $("play").append(b);
  G.wait(1.5).then(() => b.remove());
};
const OUT = {
  async huo(q) {
    Snd.play("sizzle", 1);
    steam(q.mid, 16, 1.1);
    q.lt = 0.1;
    q.at_ = -0.5;
    await G.tween(0.5, (k) => {
      q.s *= 1 - 0.03 * k;
      q.tn = [0.3, 0.34, 0.46, k * 0.85];
      q.emi = 1 - k * 0.9;
    });
  },
  async bing(q) {
    Snd.play("water", 0.7, 1.3);
    q.at_ = -0.5;
    await G.tween(0.55, (k) => {
      q.sy = 1 - 0.62 * k;
      q.sx = 1 + 0.38 * k;
      if (Math.random() < 0.7) E.spawn({ p: q.at(rand(-0.6, 0.6), rand(-0.5, 0.5), 0.6), v: [rand(-0.5, 0.5), rand(0, 1), 0.4], g: 7, img: 10, s: 0.08, life: 0.6, c: [0.6, 0.88, 1], add: 0 });
    });
    splash([q.pos[0], 0.2, q.pos[2]], 12);
  },
  async feng(q) {
    Snd.play("deflate", 1, 1.2);
    const x = q.pos[0];
    await G.tween(0.6, (k) => {
      q.pos[0] = x + Math.sin(k * 22) * 0.35;
      q.y = Math.sin(k * 15) * 0.5 + k * 0.5;
      q.rz = k * 9;
      q.sx = 1 - 0.35 * k;
      q.sy = 1 - 0.2 * k;
    }, "lin");
  },
  async hei(q) {
    Snd.play("magic", 0.9, 1.3);
    FX.flash(q.mid, 4, [1, 0.95, 0.6]);
    UI.white(0.3, 0.3);
    q.at_ = -0.6;
    q.lt = 0;
    await G.tween(0.5, (k) => {
      q.tn = [1, 0.95, 0.7, k * 0.8];
      q.sx = q.sy = 1 - 0.45 * k;
      q.x = Math.sin(k * 60) * 0.05;
    });
  },
  async chan(q) {
    for (let i = 0; i < 3; i++) {
      q.bump(7);
      Snd.play("chomp", 0.9, 1 + i * 0.08);
      await G.wait(0.15);
    }
    Snd.play("burp", 0.9, 1.1);
    q.lt = 0.55;
    q.at_ = -0.35;
    await G.tween(0.3, (k) => {
      q.sx = 1 + 0.32 * k;
    }, "back");
    q.love = 1;
    hearts(q);
    await G.wait(0.2);
  },
  async shu(q) {
    Snd.play("squeak", 1, 1.5);
    q.lt = 0;
    q.at_ = -0.7;
    q.bump(6);
    q.ry = 1;
    await G.tween(0.25, (k) => {
      q.y = Math.sin(k * 3.14) * 0.7;
    });
    q.walk = 30;
  },
  async wen(q) {
    Snd.play("hit", 0.8, 1.5);
    FX.flash(q.mid, 1.8);
    q.flap = 0.1;
    q.lt = 0.9;
    await G.tween(0.4, (k) => {
      q.rz = k * 7;
      q.y = -0.3 * k;
    });
  },
  async ni(q) {
    Snd.play("water", 0.7, 1.4);
    for (let i = 0; i < 12; i++) E.spawn({ p: q.at(rand(-0.8, 0.8), rand(-0.6, 0.7), 0.6), v: [rand(-0.4, 0.4), rand(0.6, 1.6), 0.2], img: 3, s: rand(0.06, 0.16), life: rand(0.6, 1.1), c: [0.9, 0.98, 1], a: 0.9, add: 0.2 });
    q.at_ = -0.4;
    await G.tween(0.5, (k) => {
      q.tn = [0.75, 0.92, 1, k * 0.75];
      q.sx = 1 - 0.15 * k;
    });
  },
  async shi(q) {
    Snd.play("clank", 0.9, 0.8);
    q.at_ = -0.5;
    q.lt = 0;
    q.bump(5);
    Snd.play("rumble", 0.8, 1.2);
    FX.puff([q.pos[0], 0.05, q.pos[2]], 6);
  },
  async ku(q) {
    Snd.play("magic", 0.7, 1.4);
    q.at_ = -0.5;
    q.lt = 0.1;
    q.love = 1;
    hearts(q);
    Snd.play("yay", 0.5, 1.4);
    for (let i = 0; i < 2; i++) await G.tween(0.2, (k) => {
      q.y = Math.sin(k * 3.14) * 0.5;
    });
  },
  async nao(q) {
    Snd.play("pop", 0.9, 0.8);
    q.at_ = -0.3;
    q.lt = 0.7;
    q.bump(-5);
    await G.wait(0.25);
    q.lt = 0.1;
  },
  async ke(q) {
    q.lt = 0;
    q.at_ = -0.7;
    Snd.play("squeak", 1, 1.1);
    q.bump(8);
    await G.tween(0.35, (k) => {
      q.y = Math.sin(k * 3.14) * 1.1;
    });
  },
  async hui(q) {
    Snd.play("splat", 1, 1.2);
    rainbow(q.mid, 40);
    q.at_ = -0.5;
    q.lt = 0;
    await G.tween(0.6, (k) => {
      const a = k * 10;
      q.tn = [0.5 + 0.5 * Math.sin(a), 0.5 + 0.5 * Math.sin(a + 2.1), 0.5 + 0.5 * Math.sin(a + 4.2), 0.7];
    }, "lin");
  },
  async qiu(q) {
    Snd.play("deflate", 1, 1.5);
    q.lt = 0;
    const x = q.pos[0];
    await G.tween(0.6, (k) => {
      q.pos[0] = x + Math.sin(k * 14) * 0.8;
      q.y = 1.2 * Math.abs(Math.sin(k * 11));
      q.rz = Math.sin(k * 18) * 1.2;
      q.sx = q.sy = 1 - 0.5 * k;
      if (Math.random() < 0.6) FX.puff(q.at(0, -0.7, 0), 1, { s: 0.4 });
    }, "lin");
  },
  async tou(q) {
    Snd.play("clank", 0.9, 1.2);
    q.lt = 0;
    q.at_ = -0.6;
    FX.stars(q.at(-0.3, 0.5, -0.4), 16);
    q.bump(5);
    await G.wait(0.3);
  },
  async cao(q) {
    Snd.play("grow", 0.8, 1.5);
    leaves(q.at(0, 0.5, 0.3), 18);
    q.lt = 0;
    q.at_ = -0.5;
    await G.tween(0.35, (k) => {
      q.sy = 1 + 0.5 * Math.sin(k * 3.14);
      q.y = 0.8 * k;
    }, "out");
  },
  async xiang(q) {
    Snd.play("clank", 1, 1.3);
    await G.tween(0.3, (k) => {
      q.open = 0.06 + 1.5 * k;
    }, "back");
    Snd.play("magic", 1);
    FX.flash(q.at(0, 0.3, 0.2), 3, [1, 0.85, 0.4]);
    q.lt = 0;
    const a = q.at(0, 0.4, 0.2), m = G.mon;
    for (let i = 0; i < 5; i++) {
      bolt(a, m.sp.belly(m).map((v, k) => v + rand(-0.4, 0.4)), 0.3, { arc: 0.6 + i * 0.12 });
      await G.wait(0.07);
    }
    await G.wait(0.2);
  },
  async meng(q) {
    Snd.play("ok", 0.9, 1.2);
    FX.flash(q.at(0, 0.9, 0), 2.4, [1, 0.9, 0.4]);
    FX.stars(q.at(0, 1, 0), 10);
    q.at_ = -0.4;
    q.lt = 0;
    q.love = 1;
    q.bump(5);
    await G.wait(0.35);
  }
};
const hearts = (q, n = 7) => {
  for (let i = 0; i < n; i++) E.spawn({ p: q.at(rand(-0.6, 0.6), rand(0.2, 0.9), 0.4), v: [rand(-0.6, 0.6), rand(0.8, 1.8), 0], img: 7, s: rand(0.09, 0.17), life: rand(0.7, 1.1), c: pick([[1, 0.45, 0.6], [1, 0.6, 0.75], [1, 0.85, 0.5]]), add: 0, vr: rand(-2, 2) });
};
const rainbow = (p, n = 36, v = 5) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [...p], v: FX.dir(rand(1.5, v), 1.6), g: 8, img: 8, s: rand(0.06, 0.2), life: rand(0.5, 1.1), c: pick([[1, 0.2, 0.25], [1, 0.6, 0.1], [1, 0.85, 0.2], [0.3, 0.8, 0.35], [0.2, 0.55, 1], [0.65, 0.4, 1]]), add: 0 });
};
const vx_ = (n, o) => {
  if (VX.ok) VX.add(n, o);
};
const spawnTo = (a, b, T, o) => E.spawn(Object.assign({ p: [...a], v: b.map((v, i) => (v - a[i]) / T), life: T, fade: () => 1 }, o));
const Fx = {
  // 大嘴炮：深深吸一口气，吐出一串发光的字母和数字
  async wala(A, B, d, hit) {
    for (let i = 0; i < 22; i++) {
      const b = A(), a = [b[0] + d * rand(1.5, 4.5), b[1] + rand(-1.6, 1.8), rand(-0.6, 1.4)];
      spawnTo(a, b, rand(0.3, 0.55), { img: pick([4, 5, 1]), s: rand(0.07, 0.16), s2: 0.03, c: [0.9, 0.95, 1], a: 0.8, add: 0.2, t: -rand(0, 0.3) });
    }
    Snd.play("wind", 0.8, 1.5);
    await G.wait(0.6);
    Snd.play("beam", 0.9, 0.8);
    for (let i = 0; i < 9; i++) {
      const a = A(), b = B();
      FX.glyphTo(a, b.map((v, j) => v + rand(-0.4, 0.4) * (j < 2)), 16 + (Math.random() * 26 | 0), 0.34, i === 2 ? hit : null, 0.42);
      Snd.play("pop", 0.5, 1 + i * 0.06);
      await G.wait(0.06);
    }
    await G.wait(0.4);
  },
  // 冰锥雨
  async dong(A, B, d, hit) {
    const b = B();
    Snd.play("freeze", 0.9, 0.9);
    for (let i = 0; i < 9; i++) {
      const x = b[0] + rand(-1.1, 1.1), z = rand(-0.3, 1), q = Props.add("ice", { p: [x - d * 1.4, 7.4, z], s: 0.75, r: [0, rand(3), d * 0.18], glass: [0.7, 0.9, 1, 0.75], sx: 0.24, sy: 0.85, sz: 0.24 });
      moveTo(q, [x, 0.55, z], 0.3, { ez: "in" }).then(() => {
        q.dead = 1;
        shards([x, 0.6, z], 9);
        Snd.play("crack", 0.35, 1.3 + i * 0.05);
      });
      if (i === 3) G.wait(0.28).then(hit);
      await G.wait(0.075);
    }
    await G.wait(0.45);
  },
  // 岩浆喷发：一团团岩浆飞上天，再砸下来
  async hong(A, B, d, hit) {
    const a = A(), b = B();
    Snd.play("flame", 1, 0.8);
    Snd.play("rumble", 0.8);
    Cam.shake(0.9);
    for (let i = 0; i < 7; i++) {
      const e = [b[0] + rand(-0.9, 0.9), 0.5 + rand(0, 1.4), rand(-0.2, 0.9)], q = Props.add("boulder", { p: [...a], s: 0.3, r: [rand(6), rand(6), 0], tint: [1, 0.34, 0.06, 0.9], emi: 1.6 });
      q.fn = (k) => {
        E.immediate.push({ p: [...k.p], s: 1.1, c: [1, 0.5, 0.12], a: 0.55 });
        if (Math.random() < 0.8) E.spawn({ p: [...k.p], v: [rand(-0.3, 0.3), 0.5, 0], img: 9, s: rand(0.12, 0.22), s2: 0.04, life: 0.4, c: pick([[1, 0.5, 0.1], [1, 0.75, 0.2]]), add: 0.5 });
      };
      moveTo(q, e, 0.62, { h: 2.6 + rand(0, 1.2), spin: 8 }).then(() => {
        q.dead = 1;
        FX.flash(e, 2, [1, 0.55, 0.15]);
        vx_("boom", { p: e, s: 0.9, s2: 1.4, life: 0.9, pal: "h" });
        Snd.play("hit", 0.6, 0.8);
      });
      if (i === 2) G.wait(0.6).then(hit);
      await G.wait(0.075);
    }
    await G.wait(0.62);
  },
  // 墨汁喷射
  async bobo(A, B, d, hit) {
    Snd.play("blub", 1, 0.8);
    Snd.play("splat", 0.8, 0.7);
    G.wait(0.34).then(() => {
      hit();
      if (d < 0) mud("#1a1236", 6);
    });
    await G.tween(0.75, () => {
      for (let i = 0; i < 4; i++) {
        const a = A().map((v) => v + rand(-0.1, 0.1)), b = B().map((v, j) => v + rand(-0.5, 0.5) * (j < 2));
        spawnTo(a, b, rand(0.28, 0.38), { img: pick([8, 4, 8]), s: rand(0.1, 0.22), s2: rand(0.2, 0.42), c: pick([[0.1, 0.06, 0.24], [0.2, 0.1, 0.38], [0.05, 0.03, 0.12]]), add: 0 });
      }
    }, "lin");
    await G.wait(0.3);
  },
  // 滚滚冲撞：自己缩成一个球滚过去（星甲侠用的时候，滚一个大球）
  async gun(A, B, d, hit, me) {
    const b = B();
    Snd.play("rumble", 1, 1.2);
    if (me) {
      const x = me.pos[0], X = b[0] + 1.25;
      await G.tween(0.5, (k) => {
        me.pos[0] = lerp(x, X, k);
        me.r.rz = k * 12.566;
        if (Math.random() < 0.7) FX.puff([me.pos[0] + 0.9, 0.05, 0.6], 1);
      }, "in");
      hit();
      Snd.play("bounce", 1, 0.6);
      await G.tween(0.55, (k) => {
        me.pos[0] = lerp(X, x, k);
        me.pos[1] = Math.sin(k * Math.PI) * 1.8;
        me.r.rz = 12.566 * (1 - k);
      }, "lin");
      me.pos = [x, 0, 0];
      me.r.rz = 0;
      thump(0.9, x);
    } else {
      const a = A(), q = Props.add("ball", { p: [a[0], 1.1, 0.6], s: 0.01 });
      await pop(q, 1.3, 0.25);
      await moveTo(q, [b[0] - d * 1.2, 1.1, 0.6], 0.5, { ez: "in", spin: -d * 14 });
      hit();
      await moveTo(q, [b[0] - d * 4, 1.1, 0.8], 0.5, { h: 1.6, spin: d * 9 });
      shrink(q);
    }
  },
  // 火焰吐息
  async bao(A, B, d, hit) {
    Snd.play("flame", 1, 0.9);
    G.wait(0.42).then(hit);
    await stream(A, B, 1, "fire");
    await G.wait(0.15);
  },
  // 泡泡大炮
  async jia(A, B, d, hit) {
    for (let i = 0; i < 7; i++) {
      const a = A(), b = B(), e = b.map((v, j) => v + rand(-0.6, 0.6) * (j < 2));
      Snd.play("blub", 0.8, 1 + i * 0.1);
      E.spawn({ p: [...a], life: 0.55, s: 0.12, s2: 0.55, img: 3, c: [0.75, 0.95, 1], a: 1, add: 0.35, fade: () => 1, fn: (q) => {
        const k = Math.min(1, q.t / 0.55);
        for (let j = 0; j < 3; j++) q.p[j] = lerp(a[j], e[j], k);
        q.p[1] += Math.sin(k * 9) * 0.16;
      }, end: (q) => {
        Snd.play("pop", 0.7, 0.9 + i * 0.08);
        FX.ring(q.p, 1.3, [0.75, 0.95, 1], 0.3);
        for (let n = 0; n < 6; n++) E.spawn({ p: [...q.p], v: FX.dir(rand(1, 3), 0.6), g: 6, img: 10, s: 0.06, life: 0.4, c: [0.7, 0.92, 1], add: 0.1 });
        if (i === 2) hit();
      } });
      await G.wait(0.1);
    }
    await G.wait(0.6);
  },
  // 激光射线
  async ka(A, B, d, hit) {
    Snd.play("charge", 0.7, 1.6);
    await G.wait(0.2);
    Snd.play("beam", 1, 1.3);
    G.wait(0.14).then(hit);
    let n = 0;
    const off = G.on(() => {
      const a = A(), b = B(), w = 0.5 + 0.5 * Math.sin(G.time * 60);
      for (const [s, c] of [[0.34, [1, 0.15, 0.2]], [0.16, [1, 0.7, 0.6]]]) line3(a, [b[0], b[1] + Math.sin(G.time * 14) * 0.35, b[2]], s * (0.8 + 0.3 * w), c);
      if (++n % 2) {
        FX.sparks([b[0], b[1] + Math.sin(G.time * 14) * 0.35, b[2] + 0.2], 3, { v1: 4 });
      }
      E.env.pl = [...b, 0.12];
      E.env.plc = [2, 0.4, 0.4];
    });
    await G.wait(0.75);
    off();
    E.env.plc = [0, 0, 0];
    await G.wait(0.15);
  },
  // 种子机关炮
  async pot(A, B, d, hit) {
    for (let i = 0; i < 14; i++) {
      const a = A(), b = B(), e = b.map((v, j) => v + rand(-0.6, 0.6) * (j < 2));
      Snd.play("pop", 0.7, 1.2 + i % 3 * 0.1);
      FX.flash(a, 0.8, [1, 0.9, 0.4], 0.1);
      const q = Props.add("egg", { p: [...a], s: 0.16, tint: [0.42, 0.22, 0.08, 0.95], r: [0, 0, 1.57] });
      moveTo(q, e, 0.22, { spin: 6 }).then(() => {
        q.dead = 1;
        FX.sparks(e, 4, { v1: 3 });
        Snd.play("tick", 0.5, 1.4);
      });
      if (i === 3) G.wait(0.2).then(hit);
      await G.wait(0.06);
    }
    await G.wait(0.3);
  },
  // 弹弹压顶：高高跳起来，压下去
  async pud(A, B, d, hit, me) {
    const b = B();
    if (me) {
      const x = me.pos[0];
      Snd.play("boing", 1, 0.8);
      await G.tween(0.5, (k) => {
        me.pos = [lerp(x, b[0] + 0.2, k), Math.sin(k * Math.PI * 0.5) * 5.2, lerp(0, 0.3, k)];
      }, "lin");
      await G.wait(0.14);
      await G.tween(0.16, (k) => {
        me.pos[1] = lerp(5.2, 1.2, k);
      }, "in");
      hit();
      flat(0.7);
      thump(1.4, b[0]);
      me.bump(-9);
      await G.wait(0.35);
      Snd.play("boing", 1, 1.1);
      await G.tween(0.5, (k) => {
        me.pos = [lerp(b[0] + 0.2, x, k), 1.2 * (1 - k) + Math.sin(k * Math.PI) * 2.4, lerp(0.3, 0, k)];
      }, "lin");
      me.pos = [x, 0, 0];
      thump(0.8, x);
    } else {
      const q = Props.add("snowball", { p: [b[0], 8.5, 0.2], s: 1.5, tint: [1, 0.75, 0.22, 0.95] });
      Snd.play("swish", 1, 0.6);
      await moveTo(q, [b[0], 2.4, 0.2], 0.34, { ez: "in" });
      hit();
      q.jv = -9;
      thump(1.5, b[0]);
      await G.wait(0.3);
      await moveTo(q, [b[0] - d * 3, 1.4, 0.6], 0.5, { h: 1.6 });
      shrink(q);
    }
  },
  // 飞碟光束
  async ali(A, B, d, hit) {
    const b = B(), T = await Pic.tex("d_ufo").catch(() => null), u = T ? Stk.add(T, { p: [b[0] - d * 7, 6.4, 0.1], s: 1.05 }) : null;
    Snd.play("beam", 0.7, 0.6);
    if (u) await moveTo(u, [b[0], 5, 0.1], 0.5, { ez: "out" });
    const r = W.beam([b[0], 0, 0.1], 1.05, 4.6, [0.55, 1, 0.45], 0, { a: 0 });
    Snd.play("magic", 0.9, 0.7);
    G.tween(0.2, (k) => {
      r.a = k * 0.9;
    });
    await G.wait(0.2);
    const p = hit();
    await G.tween(0.9, () => {
      if (Math.random() < 0.8) E.spawn({ p: [b[0] + rand(-0.8, 0.8), rand(0, 1), rand(-0.4, 0.8)], v: [0, rand(3, 5), 0], img: pick([1, 3]), s: rand(0.05, 0.14), life: 0.8, c: [0.7, 1, 0.5], add: 0.5 });
    }, "lin");
    await p;
    G.tween(0.25, (k) => {
      r.a = 0.9 * (1 - k);
    }).then(() => {
      r.dead = 1;
    });
    if (u) moveTo(u, [b[0] - d * 8, 7.5, -2], 0.6, { ez: "in" }).then(() => {
      u.dead = 1;
    });
    await G.wait(0.2);
  },
  // 暴风雪，还滚过来一个大雪球
  async xue(A, B, d, hit) {
    const b = B();
    Snd.play("wind", 1, 0.8);
    const off = G.on(() => {
      for (let i = 0; i < 4; i++) E.spawn({ p: [b[0] - d * rand(3, 8), rand(0.2, 4.6), rand(-1, 1.8)], v: [d * rand(10, 15), rand(-1.4, 0.2), 0], img: pick([11, 11, 4]), s: rand(0.06, 0.18), life: 0.75, c: [0.92, 0.97, 1], a: 0.9, add: 0.15, vr: 5 });
    });
    const a = A(), q = lumpy(Props.add("snowball", { p: [a[0], 0.5, 0.6], s: 0.3 }));
    await G.tween(0.6, (k) => {
      q.s = lerp(0.3, 1.15, k);
      q.p = [lerp(a[0], b[0] - d * 0.9, k), q.s * 0.96, 0.6];
      q.r[2] = -d * k * 9;
    }, "in");
    hit();
    q.dead = 1;
    snowAt([b[0], 1.4, 0.8], 40, 6, 2.5);
    Snd.play("splat", 1, 0.7);
    await G.wait(0.35);
    off();
  },
  // 旋风陀螺
  async tuo(A, B, d, hit, me) {
    const b = B();
    Snd.play("engine", 0.8, 1.8);
    if (me) {
      const x = me.pos[0];
      me.fast = 1;
      await G.tween(0.55, (k) => {
        me.pos = [lerp(x, b[0] + 1.1, k), 0, Math.sin(k * 6.28) * 0.9];
        me.r.ry = k * 25;
      }, "in");
      hit();
      FX.sparks([b[0] + 0.6, 1.6, 0.8], 30);
      Snd.play("clank", 1, 1.2);
      await G.tween(0.6, (k) => {
        me.pos = [lerp(b[0] + 1.1, x, k), 0, -Math.sin(k * 6.28) * 0.9];
        me.r.ry = 25 * (1 - k);
      }, "out");
      me.pos = [x, 0, 0];
      me.r.ry = 0;
      me.fast = 0;
    } else {
      const a = A(), t = { p: [a[0], 0, 0.3], r: 0.4, h: 3.6, a: 0, c: [1, 0.75, 0.4] };
      W.torn.push(t);
      await G.tween(0.7, (k) => {
        t.p[0] = lerp(a[0], b[0], k);
        t.a = Math.min(1, k * 3);
        t.r = 0.4 + 0.9 * k;
      }, "in");
      hit();
      await G.tween(0.6, (k) => {
        t.a = 1 - k;
      }, "in");
      t.dead = 1;
    }
  },
  // 雷霆闪电
  async lei(A, B, d, hit) {
    const b = B();
    G.dim = 0.5;
    Snd.play("rumble", 1, 0.8);
    await G.wait(0.35);
    for (let i = 0; i < 3; i++) {
      zapAt(b[0] + [-0.9, 0.8, 0][i], 0.5, i === 2 ? 1.2 : 0.85);
      if (i === 2) hit();
      await G.wait(0.24);
    }
    G.dim = 1;
    await G.wait(0.2);
  },
  // 铃声冲击波
  async ling(A, B, d, hit) {
    G.wait(0.5).then(hit);
    for (let i = 0; i < 6; i++) {
      const a = A(), b = B();
      Snd.play("bell2", 1, 1 + i % 2 * 0.06) || Snd.play("ok", 0.9, 1.7);
      Snd.play("tick", 1, 2);
      spawnTo(a, [b[0] + d * 0.8, b[1], b[2]], 0.5, { img: 3, s: 0.25, s2: 1.7, c: pick([[1, 0.85, 0.3], [1, 0.5, 0.35]]), a: 1, add: 0.35, fade: (k) => 1 - k * k });
      spawnTo(a, [b[0] + d * 0.8, b[1] + rand(-0.8, 0.8), b[2]], 0.6, { img: 12, s: 0.2, c: [1, 0.9, 0.5], add: 0, vr: 3 });
      Cam.shake(0.3);
      await G.wait(0.1);
    }
    await G.wait(0.45);
  },
  // 积木雨
  async fang(A, B, d, hit) {
    const b = B(), C = [[1, 0.22, 0.25], [0.2, 0.55, 1], [1, 0.78, 0.1], [0.25, 0.75, 0.3], [0.65, 0.35, 1]];
    Snd.play("swish", 0.9, 0.8);
    for (let i = 0; i < 9; i++) {
      const x = b[0] + rand(-1, 1), z = rand(-0.2, 1), q = Props.add("ice", { p: [x, 7.5, z], s: 0.34, r: [rand(3), rand(3), rand(3)], tint: [...C[i % 5], 1] });
      moveTo(q, [x, 0.3, z], 0.34, { ez: "in", spin: 3 }).then(() => {
        Snd.play("bounce", 0.6, 0.8 + i % 4 * 0.15);
        q.jv = -5;
        G.wait(0.35 + rand(0, 0.2)).then(() => shrink(q, 0.2));
      });
      if (i === 3) G.wait(0.3).then(hit);
      await G.wait(0.07);
    }
    await G.wait(0.6);
  },
  // 金币炮
  async dang(A, B, d, hit) {
    const T = await Pic.tex("d_coin").catch(() => null);
    for (let i = 0; i < 10; i++) {
      const a = A(), b = B(), e = b.map((v, j) => v + rand(-0.5, 0.5) * (j < 2));
      Snd.play("tick", 0.9, 1.2 + i % 4 * 0.15);
      Snd.play("clank", 0.3, 1.6);
      if (T) {
        const q = Stk.add(T, { p: [...a], s: 0.34 });
        moveTo(q, e, 0.28, { spin: 9 }).then(() => {
          FX.sparks(e, 5, { v1: 3.5 });
          moveTo(q, [e[0] + rand(-1, 1), 0.2, 1.6], 0.35, { h: 1.1, spin: 6 }).then(() => shrink(q, 0.2));
        });
      }
      if (i === 3) G.wait(0.27).then(hit);
      await G.wait(0.07);
    }
    await G.wait(0.4);
  }
};
const FROM = { hong: (m) => m.sp.top(m), ka: (m) => {
  const p = m.sp.top(m);
  return [p[0] - 0.5, p[1] - 0.75, 0.9];
}, pot: (m) => {
  const p = m.sp.top(m);
  return [p[0] - 0.5, p[1] - 0.4, 0.6];
}, xue: (m) => [m.pos[0] - 1.2, 0.8, 0.6], dang: (m) => m.sp.mouth(m), ling: (m) => m.sp.belly(m) };
const WIND = {
  async def(m) {
    m.at_ = 0.55;
    m.lt = 0.1;
    m.play(MA.roar, { at: [[0.3, () => {
      m.mt = 1;
      m.say("mad", 1.1);
      Cam.shake(0.6);
    }]] });
    await G.wait(0.75);
  },
  async gun(m) {
    m.at_ = 0.55;
    m.say("mad", 1.1);
    Snd.play("engine", 0.5, 1.6);
    await G.tween(0.6, (k) => {
      m.r.rz = Math.sin(k * 30) * 0.12;
      m.r.sy = 1 - 0.18 * k;
      m.r.sx = 1 + 0.1 * k;
    }, "lin");
    m.r.sy = m.r.sx = 1;
    m.r.rz = 0;
  },
  async pud(m) {
    m.at_ = 0.55;
    m.say("mad", 1.1);
    await G.tween(0.5, (k) => {
      m.r.sy = 1 - 0.42 * k;
      m.r.sx = 1 + 0.26 * k;
    }, "out");
    m.r.sy = m.r.sx = 1;
  },
  async tuo(m) {
    m.at_ = 0.55;
    m.say("mad", 1.1);
    m.fast = 1;
    Snd.play("engine", 0.6, 1.4);
    await G.tween(0.6, (k) => {
      m.r.ry = k * k * 9;
    }, "lin");
    m.r.ry = 0;
  },
  async lei(m) {
    m.at_ = 0.55;
    m.say("mad", 1.1);
    m.play(DRUM(2.2), { dur: 0.8 });
    for (let i = 0; i < 4; i++) {
      Snd.play("hit3", 0.7, 0.55);
      m.bump(1.4);
      await G.wait(0.17);
    }
  }
};
const Big = {
  /* 怪兽出大招。block 是 true 就被护盾挡住 */
  async run(m, block, o = {}) {
    const k = m.key, h = G.hero, A = () => (FROM[k] || ((q) => q.sp.mouth(q)))(m), B = () => block ? [h.pos[0] + 1.05, 2, 0.7] : h.at("chest", 0, 0.2, 0.3);
    let done = null, once = 0;
    Cam.to(WIDE, 0.4);
    if (!o.wound) await (WIND[k] || WIND.def)(m);
    const hit = () => {
      if (once++) return done;
      return done = (async () => {
        if (block) await Shield.clash();
        else {
          Cam.shake(1.1);
          red(0.7);
          await (OUCH[k] || oof)(1.3);
        }
      })();
    };
    m.ring = 1;
    await Fx[k](A, B, -1, hit, ["gun", "pud", "tuo", "niu"].includes(k) ? m : null);
    m.ring = 0;
    if (!once) hit();
    await done;
    m.mt = 0;
    m.stop();
    m.pos = m.sp.king ? kHome(m) : [MX, 0, 0];
    m.fast = 0;
    h.pos = [HX, 0, 0];
    h.vis = true;
    Cam.to(BAT, 0.5);
  }
};
const OUCH = {
  async dong() {
    const h = G.hero;
    await oof(1.2);
    h.play(HA.shiver, { dur: 0.6 });
    await G.wait(0.5);
  },
  async hong() {
    const h = G.hero;
    oof(1.4);
    await G.tween(0.7, () => {
      E.spawn({ p: heroAt_(rand(-0.5, 0.5), rand(-1.2, 0.3), 0.2), v: [0, rand(1, 2), 0], img: 9, s: 0.2, s2: 0.04, life: 0.45, c: [1, 0.55, 0.12], add: 0.5 });
    }, "lin");
    steam(h.at("head", 0, 0.4, 0.3), 8, 0.8);
  },
  async ali() {
    const h = G.hero;
    Snd.play("h_ow", 0.8);
    await h.play([[0, {}], [0.6, { y: 1.7, rz: 0.25, shL: [-2, 0, 0.8], shR: [-2, 0, -0.8], fL: [0.05, 0, 0.3], fR: [-0.05, 0, -0.3] }, "out"], [0.85, { y: 1.8, rz: -0.2, shL: [-2, 0, 0.8], shR: [-2, 0, -0.8], fL: [0.05, 0, -0.3], fR: [-0.05, 0, 0.3] }], [1.05, { y: 0, sy: 0.6, sx: 1.25 }, "in"], [1.3, { idle: 1 }]]);
    thump(0.7, h.pos[0]);
  },
  async pud() {
    Snd.play("h_ow", 0.8);
    await G.wait(0.7);
  },
  async lei() {
    const h = G.hero;
    Snd.play("h_ow", 0.8);
    h.flash = [1, 1, 0.6, 0.9];
    await G.tween(0.6, (k) => {
      h.flash = [1, 1, 0.6, 0.9 * (1 - k) * (Math.sin(k * 60) > 0 ? 1 : 0.3)];
      h.r.x = Math.sin(k * 80) * 0.05;
    }, "lin");
    h.flash = [1, 1, 1, 0];
    steam(h.at("head", 0, 0.4, 0.3), 8, 0.7);
  },
  async ling() {
    G.hero.play(HA.brace, { dur: 0.8 });
    Snd.play("h_ow", 0.7);
    await G.wait(0.8);
  }
};
const Shield = {
  q: null,
  k: 0,
  lit: 0,
  up() {
    Shield.k = 0;
    Shield.lit = 0;
    Shield.off && Shield.off();
    G.tween(0.35, (k) => {
      Shield.k = k;
    }, "back");
    Snd.play("magic", 0.6, 1.2);
    G.hero.play(HA.brace, { hold: true });
    Shield.off = G.on(() => {
      const h = G.hero, a = Shield.k, l = Shield.lit, p = [h.pos[0] + 1.15, 1.95, 0.55];
      if (a < 0.02) return;
      const c = l > 0.5 ? [1, 0.82, 0.3] : [0.35, 0.6, 1];
      E.immediate.push({ p, s: 1.75 * a, c, a: 0.2 + 0.35 * l, img: 0 });
      E.immediate.push({ p, s: (1.62 + 0.04 * Math.sin(G.time * 5)) * a, c: c.map((v) => v * 0.6 + 0.4), a: 0.75 + 0.25 * l, img: 3, add: 0.5 });
      if (l > 0.5) E.immediate.push({ p, s: 1.25 * a, c: [1, 0.95, 0.6], a: 0.5, img: 3, add: 0.6, rot: G.time });
    });
  },
  light() {
    Shield.lit = 1;
    const h = G.hero, p = [h.pos[0] + 1.15, 1.95, 0.6];
    Snd.play("power", 0.9, 1.2);
    FX.flash(p, 4, [1, 0.9, 0.5]);
    FX.ring(p, 4.5, [1, 0.85, 0.4], 0.5);
    vx_("hex", { p, s: 0.6, s2: 2.4, life: 0.6, pal: "s", z: 0.5 });
  },
  async clash() {
    const h = G.hero, p = [h.pos[0] + 1.2, 1.95, 0.7];
    Snd.play("clank", 1, 0.8);
    Snd.play("hit", 0.9, 0.7);
    Cam.shake(0.8);
    FX.sparks(p, 40, { v1: 8 });
    FX.ring(p, 3.4, [1, 0.9, 0.5], 0.4);
    FX.flash(p, 3);
    await G.tween(0.35, (k) => {
      Shield.k = 1 + 0.18 * Math.sin(k * 20) * (1 - k);
    }, "lin");
  },
  // 弹回去
  async back(n = 1) {
    const h = G.hero, m = G.mon, p = [h.pos[0] + 1.2, 1.95, 0.7];
    h.play(HA.push);
    Snd.play("beam", 1, 0.9);
    for (let i = 0; i < 2 + n; i++) bolt(p, m.sp.belly(m).map((v, j) => v + (j === 1 ? (i - 1) * 0.4 : 0)), 0.3, { arc: 0.15 + i * 0.2, s: 0.5 });
    await G.wait(0.32);
  },
  gone() {
    if (Shield.off) {
      Shield.off();
      Shield.off = null;
    }
    Shield.k = 0;
  },
  down() {
    const k0 = Shield.k;
    G.tween(0.25, (k) => {
      Shield.k = k0 * (1 - k);
    }).then(() => {
      if (Shield.off) {
        Shield.off();
        Shield.off = null;
      }
    });
    if (G.hero.act) G.hero.stop();
  }
};
