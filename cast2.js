"use strict";
const CL = {
  squash: [[0, {}], [0.1, { sy: 0.34, sx: 1.5 }, "out"], [0.55, { sy: 0.38, sx: 1.46 }], [0.78, { sy: 1.2, sx: 0.9 }, "out"], [1, {}]],
  pat: [[0, {}], [0.07, { sy: 0.62, sx: 1.25 }, "out"], [0.26, {}]],
  poke: [[0, {}], [0.09, { x: 0.34, rz: -0.15 }, "out"], [0.27, {}]],
  pokeR: [[0, {}], [0.09, { x: -0.3, rz: 0.15 }, "out"], [0.27, {}]],
  flip: [[0, {}], [0.45, { y: 1.8, rz: -3.6, x: 0.7 }, "out"], [0.85, { y: 0, rz: -6.283, x: 0.5 }, "in"], [1, { rz: -6.283, x: 0.4, sy: 0.78, sx: 1.2 }], [1.3, { rz: -6.283 }]],
  toss: [[0, {}], [0.55, { y: 3.6, rz: -7 }, "out"], [1.05, { y: 0, rz: -12.566 }, "in"], [1.15, { rz: -12.566, sy: 0.6, sx: 1.35 }], [1.45, { rz: -12.566 }]],
  slip: [[0, {}], [0.22, { y: 0.9, rz: 1.1, x: -0.2 }, "out"], [0.45, { y: 0, rz: 1.5, x: -0.1 }, "in"], [1, { rz: 1.5, x: -0.1 }], [1.35, {}]],
  roll: (t) => ({ idle: 0.4, rz: Math.sin(t * 9) * 0.32, y: Math.abs(Math.sin(t * 9)) * 0.18, x: Math.sin(t * 4.5) * 0.3 })
};
const mx = () => G.mon.pos[0], topOf = () => G.mon.sp.top(G.mon), belly = () => G.mon.sp.belly(G.mon);
const away = async (q, to = [-7.5, 2.2, 0.6], d = 0.55, o = {}) => {
  await moveTo(q, to, d, Object.assign({ h: 0.8, ez: "in" }, o));
  q.dead = 1;
};
const lift = async (h, d = 0.5) => {
  const m = G.mon, y = m.pos[1];
  await G.tween(d, (k) => {
    m.pos[1] = lerp(y, h, k);
  }, "out");
}, fall = async (d = 0.32, big = 1) => {
  const m = G.mon, y = m.pos[1];
  await G.tween(d, (k) => {
    m.pos[1] = y * (1 - k);
  }, "in");
  m.pos[1] = 0;
  thump(1.1, mx());
  hurt({ big, clip: CL.squash });
};
const decal = (draw, w, h, dur, dy = 0) => {
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = Math.round(384 * h / w);
  draw(c.getContext("2d"), c.width, c.height);
  const q = W.plate(c, { p: [0, 0, 0], ry: 0, w, h, s: 0.01 });
  let t = 0;
  const off = G.on((dt) => {
    t += dt;
    const m = G.mon, p = m.sp.mouth(m);
    q.p = [p[0] - 0.12, p[1] + dy - (t > dur * 0.6 ? (t - dur * 0.6) * 0.7 : 0), p[2] + 0.5];
    q.ry = m.ry + m.r.ry;
    q.rz = -m.r.rz;
    q.s = Math.min(1, t * 9) * (t > dur - 0.25 ? Math.max(0, (dur - t) / 0.25) : 1);
    if (t > dur) {
      q.dead = 1;
      off();
    }
  });
};
const streaks = (x0, x1, y0, y1, n = 3, c = [0.9, 0.97, 1]) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [x0, rand(y0, y1), rand(-0.6, 1.4)], v: [rand(9, 13), rand(-0.3, 0.3), 0], dir: true, dl: 0.16, img: 5, s: rand(0.04, 0.08), life: (x1 - x0) / 11, c, a: 0.8, add: 0.4, fade: () => 1 });
};
const zapLine = async () => {
  const m = G.mon, x = mx(), b = W.beam([x, 0, 0.2], 0.55, 5.2, [1, 0.92, 0.45], 0, { a: 1.6 });
  FX.flash([x, 2.6, 1], 5, [1, 0.95, 0.6], 0.16);
  Snd.play("crack", 1, 0.7);
  Snd.play("hit", 0.6, 0.7);
  Cam.shake(0.9);
  m.flash = [1, 1, 0.7, 0.95];
  G.tween(0.2, (k) => {
    m.flash = [1, 1, 0.7, 0.95 * (1 - k)];
    b.a = 1.6 * (1 - k);
  }).then(() => {
    b.dead = 1;
  });
  m.tween([0.1, 0.08, 0.12], 0.1).then(() => G.tween(0.9, (k) => {
    m.tn = [0.1, 0.08, 0.12, 1 - k];
  }));
};
const MV = {
  async fish(t, m) {
    const x = mx() - 1.75;
    t.r = [0, 0, 0.5];
    await moveTo(t, [x, 2, 1], 0.4, { h: 1.2 });
    for (let i = 0; i < 4; i++) {
      await G.tween(0.11, (k) => {
        t.r[2] = lerp(i % 2 ? -1.1 : 1.1, i % 2 ? 1.1 : -1.1, k);
        t.p[0] = x + 0.7 * Math.sin(k * 3.14);
      });
      Snd.play("hit", 0.7, 1.5 + i * 0.1);
      splash([x + 0.9, 2, 1.1], 7);
      hurt({ clip: i % 2 ? CL.pokeR : CL.poke, soft: 1, v: 0.3, quiet: i % 2, c: [0.6, 0.85, 1] });
      await G.wait(0.13);
    }
    hurt({ clip: CL.flip });
    t.r[2] = 0;
  },
  async bird(t, m) {
    t.r = [0, 1.2, 0];
    const p = topOf();
    await moveTo(t, [p[0], p[1] + 0.8, p[2]], 0.5, { h: 1 });
    Snd.play("tweet", 0.7, 1.1, 0.2);
    let f = 0;
    const off = G.on((dt) => {
      f += dt;
      t.r[2] = Math.sin(f * 22) * 0.16;
      t.p = [mx(), topOf()[1] + 0.7, 0.2];
    });
    m.mt = 1;
    m.say("hurt", 0.7);
    m.play((t2) => ({ idle: 0.3, rz: Math.sin(t2 * 7) * 0.2, shL: [-1.4, 0, 0.5], shR: [-1.4, 0, -0.5] }), { dur: 1.3 });
    await lift(3.2, 1);
    await G.wait(0.25);
    off();
    t.r[2] = 0;
    m.stop();
    await fall(0.36);
  },
  async boat(t, m) {
    t.r = [0, 0, 0];
    t.p = [-8, 1.6, 0.9];
    Snd.play("water", 1, 0.8);
    let n = 0;
    const wave_ = (x) => {
      for (let i = 0; i < 7; i++) E.spawn({ p: [x + rand(-1.4, 0.4), rand(0.05, 1), rand(-0.8, 1.7)], v: [rand(3, 7), rand(1.5, 4), 0], g: 9, img: pick([10, 8, 8]), s: rand(0.1, 0.26), life: rand(0.4, 0.8), c: pick([[0.3, 0.66, 1], [0.55, 0.85, 1], [0.92, 0.98, 1]]), add: 0.1, rot: rand(6) });
    };
    let hit = 0;
    await moveTo(t, [mx() + 6, 1.6, 0.9], 1.25, { ez: "lin", fn: (k, q) => {
      q.r[2] = Math.sin(k * 16) * 0.14;
      q.p[1] = 1.4 + Math.sin(k * 16) * 0.3;
      wave_(q.p[0]);
      if (!hit && q.p[0] > mx() - 1.6) {
        hit = 1;
        hurt({ big: 1, clip: CL.toss, c: [0.5, 0.8, 1], f: [0.5, 0.8, 1] });
        splash([mx() - 0.6, 1.4, 1], 30);
        m.tween([0.25, 0.5, 1], 0.2).then(() => G.tween(1.2, (z) => {
          m.tn = [0.25, 0.5, 1, 1 - z];
        }));
      }
    } });
    await G.wait(0.4);
    t.p = [-8, 0.9, 0.3];
  },
  async star(t, m) {
    t.dead = 1;
    for (let i = 0; i < 7; i++) {
      const q = Props.add("star", { p: [mx() - 5 + rand(-1, 1), 7.5, rand(-0.4, 1)], s: rand(0.38, 0.6), emi: 1, r: [0, 0, rand(6)] }), e = [mx() + rand(-0.8, 0.8), rand(0.8, 2.8), 0.8];
      Snd.play("meteor", 0.35, 1.4 + i * 0.06);
      q.fn = (z) => {
        E.immediate.push({ p: [...z.p], s: 1.3 * z.s, c: [1, 0.8, 0.35], a: 0.6 });
        if (Math.random() < 0.8) E.spawn({ p: [...z.p], v: [-1, 1.4, 0], img: pick([0, 1]), s: 0.12, s2: 0.02, life: 0.4, c: [1, 0.85, 0.4] });
      };
      moveTo(q, e, 0.42, { ez: "in", spin: 8 }).then(() => {
        q.dead = 1;
        FX.stars(e, 6, { s: 0.8 });
        hurt({ soft: 1, v: 0.4, quiet: i % 3, clip: i % 2 ? CL.poke : CL.pat });
      });
      await G.wait(0.17);
    }
    await G.wait(0.45);
    hurt({ big: 1, clip: CL.flip });
    return "gone";
  },
  async cow(t, m) {
    t.r = [0, 1.25, 0];
    t.p = [-7, 1.05, 0.7];
    await moveTo(t, [mx() - 1.7, 1.05, 0.7], 0.75, { ez: "in", fn: (k, q) => {
      q.p[1] = 1.05 + Math.abs(Math.sin(k * 20)) * 0.28;
      q.r[0] = 0.25 * k;
      if (Math.random() < 0.6) FX.puff([q.p[0] - 0.7, 0.05, 0.8], 2, { s: 0.7 });
    } });
    t.jv = -5;
    hurt({ big: 1, clip: CL.toss });
    await G.tween(0.3, (k) => {
      t.r[0] = 0.25 - 0.7 * k;
    }, "out");
    await G.wait(0.95);
    thump(1.1, mx());
    t.r[0] = 0;
  },
  async car(t, m) {
    t.r = [0, 0, 0];
    t.p = [-8, 0.86, 0.9];
    Snd.play("honk", 0.9);
    Snd.play("engine", 1, 1.2);
    await moveTo(t, [mx() - 1.5, 0.86, 0.9], 0.7, { ez: "in" });
    hurt({ clip: null, big: 1 });
    m.play([[0, {}], [0.3, { x: -1.5, y: 3, rz: 3.2 }, "out"], [0.6, { x: -1.5, y: 1.45, rz: 6.283 }, "in"]], { hold: true });
    await G.wait(0.6);
    Snd.play("bounce", 1, 0.8);
    t.jv = -6;
    const x0 = t.p[0];
    await moveTo(t, [x0 - 2.4, 0.86, 1], 0.5, { fn: (k, q) => {
      m.r.x = q.p[0] - mx();
      m.act && (m.act.f = () => ({ x: q.p[0] - mx(), y: 1.45 + Math.sin(k * 20) * 0.06, rz: 0 }));
    } });
    Snd.play("skid", 0.6, 1.3);
    m.play([[0, { x: t.p[0] - mx(), y: 1.45 }], [0.35, { x: t.p[0] / 2 - mx() / 2, y: 3.4, rz: -3.1 }, "out"], [0.7, { x: 0, y: 0, rz: -6.283 }, "in"], [0.8, { rz: -6.283, sy: 0.6, sx: 1.35 }], [1.1, { rz: -6.283 }]]);
    await G.wait(0.72);
    thump(1.2, mx());
    Snd.play("hit", 0.8);
    await G.wait(0.4);
  }
};
const viaZh = (w, p, s = 1.5) => async () => {
  const t = Props.add(w, { p, s: 0.01 });
  await pop(t, s, 0.3);
  const r = await MV[w](t, G.mon);
  if (r !== "gone" && !t.dead) away(t);
  await G.wait(0.3);
};
Object.assign(TINT, { 口: [1, 0.28, 0.3], 手: [1, 0.62, 0.2], 足: [0.95, 0.55, 0.25], 牛: [0.42, 0.34, 0.62], 羊: [0.95, 0.55, 0.75], 马: [0.75, 0.42, 0.18], 鱼: [1, 0.5, 0.14], 鸟: [0.22, 0.62, 1], 虫: [0.34, 0.78, 0.24], 花: [1, 0.4, 0.62], 草: [0.22, 0.7, 0.3], 果: [0.95, 0.22, 0.24], 云: [0.4, 0.66, 1], 星: [1, 0.74, 0.12], 雪: [0.36, 0.74, 1], 车: [0.95, 0.26, 0.24], 船: [0.16, 0.5, 0.92], 门: [0.9, 0.34, 0.16], 上: [0.22, 0.74, 0.36], 下: [1, 0.58, 0.1], 飞: [0.24, 0.58, 1], 哭: [0.24, 0.52, 0.95], 笑: [1, 0.7, 0.08], 跳: [0.95, 0.4, 0.66] });
Object.assign(CAST, {
  async 口() {
    const m = G.mon, x = mx() - 2.2, q = Props.add("mouth", { p: [-6, 2.4, 1.1], s: 1.6, r: [0, 0.55, 0] });
    Snd.play("swish", 0.8, 0.7);
    await moveTo(q, [x, 2, 1.1], 0.45, { ez: "out" });
    for (let i = 0; i < 3; i++) {
      await G.tween(0.2, (k) => {
        q.sy = 1 + 0.7 * Math.sin(k * 3.14);
        q.p[0] = x + 0.9 * k;
      });
      Snd.play("chomp", 1, 1.15 - i * 0.1);
      hurt({ clip: CL.poke, soft: 1, v: 0.5, quiet: i });
      await G.tween(0.12, (k) => {
        q.p[0] = x + 0.9 * (1 - k);
      });
    }
    await G.tween(0.35, (k) => {
      q.s = 1.6 + 0.5 * k;
      q.sy = 1 + 0.5 * k;
    });
    Snd.play("burp", 0.9, 1.2);
    FX.ring([x + 0.6, 2, 1.2], 4, [1, 0.7, 0.7]);
    streaks(x, mx() + 1, 1, 3, 12);
    hurt({ big: 1, clip: CL.flip });
    await G.wait(0.6);
    away(q);
    await G.wait(0.4);
  },
  async 手() {
    const m = G.mon, y = topOf()[1], q = Props.add("hand", { p: [mx(), 9, 0.5], s: 1.75, r: [0, 0, Math.PI] });
    await moveTo(q, [mx(), y + 2, 0.5], 0.4, { ez: "out" });
    for (let i = 0; i < 3; i++) {
      await G.tween(0.1, (k) => {
        q.p[1] = y + 2 - 0.75 * k;
      }, "in");
      Snd.play("bounce", 1, 0.8 + i * 0.15);
      hurt({ clip: CL.pat, soft: 1, v: 0.5, quiet: i });
      await G.tween(0.14, (k) => {
        q.p[1] = y + 1.25 + 0.75 * k;
      });
    }
    await Promise.all([moveTo(q, [mx() - 3, 1.9, 0.9], 0.4), G.tween(0.4, (k) => {
      q.r[2] = Math.PI * (1 - k) - 1.35 * k;
    })]);
    await moveTo(q, [mx() - 1.4, 1.9, 0.9], 0.14, { ez: "in" });
    hurt({ big: 1, clip: CL.flip });
    await G.wait(0.55);
    away(q);
    await G.wait(0.35);
  },
  async 足() {
    const q = Props.add("foot", { p: [-6, 2, 0.9], s: 1.9, r: [0, 0, 0.5] });
    await moveTo(q, [mx() - 4.2, 2.1, 0.9], 0.4, { ez: "out" });
    await G.tween(0.35, (k) => {
      q.r[2] = 0.5 + 0.5 * k;
      q.p[0] -= 0.015;
    });
    Snd.play("swish", 1, 0.6);
    await Promise.all([moveTo(q, [mx() - 1.2, 1.9, 0.9], 0.15, { ez: "in" }), G.tween(0.15, (k) => {
      q.r[2] = 1 - 1.9 * k;
    })]);
    hurt({ big: 1, clip: null });
    G.mon.play([[0, {}], [0.45, { x: 5.5, y: 2.5, rz: -6 }, "lin"], [0.46, { x: 5.5, y: 9, rz: -6 }], [1, { x: 0, y: 6, rz: -12.566 }], [1.3, { y: 0, rz: -12.566 }, "in"], [1.42, { rz: -12.566, sy: 0.55, sx: 1.4 }], [1.75, { rz: -12.566 }]]);
    await G.wait(1.3);
    thump(1.4, mx());
    away(q);
    await G.wait(0.5);
  },
  牛: viaZh("cow", [-6.8, 1.05, 0.7], 1.35),
  鱼: viaZh("fish", [-3.4, 2.4, 1.2], 1.7),
  鸟: viaZh("bird", [-3.4, 3.4, 1], 1.15),
  船: viaZh("boat", [-7.5, 1.5, 0.9], 1.7),
  车: viaZh("car", [-7.5, 0.9, 0.9], 1.35),
  星: viaZh("star", [-3, 5, 0], 0.5),
  async 羊() {
    const m = G.mon, L = [];
    m.lt = 0.4;
    for (let i = 0; i < 3; i++) {
      const q = Props.add("sheep", { p: [-6.5, 0.95, 1.7], s: 1, r: [0, 1.2, 0] });
      L.push(q);
      (async () => {
        for (let j = 0; j < 4; j++) {
          await moveTo(q, [-6.5 + (j + 1) * 2, 0.95, 1.7], 0.3, { h: 1.1 });
          q.jv = -3;
          if (j === 2) {
            popNum(i + 1, [q.p[0], 2.6, 1.9]);
            Snd.play("tick", 0.9, note(i));
            Snd.play("baa", 0.6, 1 + i * 0.12);
            m.lt = 0.45 + i * 0.25;
          }
        }
        await moveTo(q, [mx() - 1.7, 0.95, 2 - i * 0.5], 0.3, { h: 0.5 });
      })();
      await G.wait(0.5);
    }
    await G.wait(0.8);
    m.sleep = 1;
    Snd.play("snore", 0.8);
    await G.wait(1.2);
    const p = topOf();
    await moveTo(L[2], [p[0], p[1] + 0.7, 0.3], 0.5, { h: 1.6 });
    m.sleep = 0;
    m.lt = 0;
    hurt({ big: 1, clip: CL.squash });
    L.forEach((q, i) => G.wait(i * 0.1).then(() => away(q, [-7, 1.6, 1.4], 0.7, { h: 1.5 })));
    await G.wait(0.8);
  },
  async 马() {
    const m = G.mon, q = Props.add("horse", { p: [-7, 1.1, 0.7], s: 1.35, r: [0, 1.25, 0] });
    await moveTo(q, [mx() - 2.2, 1.1, 0.7], 0.7, { ez: "out", fn: (k, z) => {
      z.p[1] = 1.1 + Math.abs(Math.sin(k * 16)) * 0.3;
      if (Math.random() < 0.5) {
        FX.puff([z.p[0] - 0.7, 0.05, 0.8], 2, { s: 0.7 });
      }
    } });
    for (let i = 0; i < 3; i++) Snd.play("step", 0.7, 1.5, i * 0.1);
    await G.tween(0.25, (k) => {
      q.r[1] = 1.25 + 3.14 * k;
    });
    await G.tween(0.18, (k) => {
      q.r[0] = 0.5 * k;
      q.p[1] = 1.1 + 0.4 * k;
    });
    Snd.play("hit", 1, 0.8);
    hurt({ big: 1, clip: CL.toss });
    await G.tween(0.2, (k) => {
      q.r[0] = 0.5 * (1 - k);
      q.p[1] = 1.5 - 0.4 * k;
    });
    await G.wait(0.8);
    thump(1.1, mx());
    away(q, [-7.5, 1.4, 0.7], 0.7, { h: 0 });
    await G.wait(0.3);
  },
  async 虫() {
    const m = G.mon, L = [];
    for (let i = 0; i < 4; i++) {
      const q = Props.add("bug", { p: [-6 - i * 1.3, 0.72, 1.3 + i % 2 * 0.5], s: 0.74 });
      L.push(q);
      moveTo(q, [mx() - 1.9 + i * 0.95, 0.72 + i % 2 * 0.9, 1.45], 1.1, { ez: "lin", fn: (k, z) => {
        z.sq = Math.sin(k * 40 + i) * 0.14;
        z.jv = 0;
      } });
    }
    Snd.play("squeak", 0.8);
    Snd.play("squeak", 0.7, 1.2, 0.4);
    await G.wait(1.1);
    m.lt = 0.75;
    m.mt = 0.9;
    m.play(CL.roll, { dur: 1.6 });
    for (let i = 0; i < 4; i++) {
      i % 2 || m.say("laugh", 0.8);
      L.forEach((q) => {
        q.jv = 4;
      });
      hurt({ soft: 1, clip: null, v: 0.2, quiet: 1 });
      await G.wait(0.4);
    }
    m.mt = 0;
    hurt({ clip: CL.slip });
    L.forEach((q, i) => away(q, [-7, 0.7, 1.4], 0.9 + i * 0.1, { h: 1.2 }));
    await G.wait(1);
  },
  async 花() {
    const m = G.mon, L = [];
    const P = [[-1.6, 1.3], [-0.7, 1.8], [0.4, 1.8], [1.3, 1.3], [-2, 0.3]];
    for (const [a, b] of P) {
      const q = Props.add("flower", { p: [mx() + a, 0.9, b], s: 0.01, r: [0, rand(-0.4, 0.4), 0] });
      q.fn = (z) => {
        z.p[1] = z.s * 0.92;
        z.r[2] = Math.sin(G.time * 3 + a) * 0.12;
      };
      L.push(q);
      pop(q, 1, 0.35);
      Snd.play("grow", 0.4, 1.4);
      await G.wait(0.1);
    }
    for (let i = 0; i < 30; i++) E.spawn({ p: [mx() + rand(-1.6, 0.6), rand(1, 2.4), rand(0.8, 1.8)], v: [rand(0.2, 0.8), rand(0.1, 0.6), 0], img: pick([15, 0, 1]), s: rand(0.05, 0.12), life: rand(1, 2), c: pick([[1, 0.9, 0.4], [1, 0.6, 0.8]]), add: 0.2, vr: 3 });
    for (let i = 0; i < 3; i++) {
      await G.tween(0.3, (k) => {
        m.mt = k * 0.7;
        m.lt = 0.4 + k * 0.5;
        m.r.sy = 1 + k * 0.12;
      });
      m.mt = 1;
      m.lt = 1;
      Snd.play("achoo", 1, 1 + i * 0.12);
      await G.wait(0.16);
      const p = m.sp.mouth(m);
      for (let j = 0; j < 10; j++) E.spawn({ p: [...p], v: [rand(-8, -3), rand(-1, 1.5), rand(-0.6, 1)], img: 4, s: 0.12, s2: 0.45, life: 0.6, c: [0.95, 1, 0.9], a: 0.7, add: 0 });
      hurt({ soft: 1, v: 0.3, clip: [[0, {}], [0.1, { x: 0.5 + i * 0.25, rz: -0.2 }, "out"], [0.35, {}]] });
      await G.wait(0.32);
      m.mt = 0;
    }
    hurt({ clip: CL.slip });
    L.forEach((q) => {
      leaves(q.p, 4);
      shrink(q, 0.4);
    });
    m.lt = 0.3;
    await G.wait(0.9);
  },
  async 草() {
    const m = G.mon, L = [];
    for (const [a, b, s] of [[-1.5, 1.2, 1.1], [0, 1.6, 1.3], [1.4, 1.2, 1.1], [-0.7, -0.4, 1.2]]) {
      const q = Props.add("grass", { p: [mx() + a, 0.9, b], s: 0.01, r: [0, rand(6), 0] });
      q.fn = (z) => {
        z.p[1] = z.s * 0.88;
        z.r[2] = Math.sin(G.time * 11 + a) * 0.12;
      };
      L.push(q);
      Snd.play("grow", 0.5, 1.2);
      pop(q, s, 0.4);
      leaves([mx() + a, 0.5, b], 5);
      await G.wait(0.12);
    }
    m.lt = 0.6;
    m.mt = 0.7;
    m.play(CL.roll, { dur: 1.2 });
    m.say("laugh", 0.9);
    await G.wait(0.6);
    m.say("laugh", 0.8);
    await G.wait(0.6);
    m.mt = 0;
    hurt({ big: 1, clip: CL.slip });
    await G.wait(0.45);
    thump(1, mx());
    L.forEach((q) => shrink(q, 0.5));
    await G.wait(0.7);
  },
  async 果() {
    const h = G.hero;
    for (let i = 0; i < 5; i++) {
      h.play(i % 2 ? HA.jabL : HA.jabR);
      const q = Props.add("apple", { p: h.at("wrR", 0, -0.2, 0.2), s: 0.55 }), e = belly().map((v, k) => v + (k === 1 ? (i - 2) * 0.32 : 0));
      Snd.play("swish", 0.6, 1.3);
      moveTo(q, e, 0.28, { h: 0.8, spin: -9 }).then(() => {
        popNum(i + 1, [e[0], e[1] + 0.8, 1.4]);
        Snd.play("tick", 0.9, note(i));
        hurt({ clip: i < 4 ? CL.poke : CL.flip, soft: i < 4, v: 0.5, quiet: i % 2 });
        hop(q, [e[0] - rand(1, 2.6), 0.35, rand(1.2, 2.2)], 1.2, 0.5).then(() => shrink(q, 0.5));
      });
      await G.wait(0.24);
    }
    await G.wait(1);
  },
  async 云() {
    const c = Props.add("cloud", { p: [-5, 5.2, 0.1], s: 1.7, tint: [0.3, 0.34, 0.48, 0.9] });
    Snd.play("wind", 0.5);
    await moveTo(c, [mx(), 5, 0.1], 0.7, { ez: "out" });
    for (let i = 0; i < 3; i++) {
      c.jv = -4;
      await zapLine();
      hurt({ clip: i < 2 ? CL.pat : CL.flip, soft: 1, v: 0.5, quiet: i });
      await G.wait(0.34);
    }
    await G.wait(0.3);
    away(c, [8, 6, 0.1], 0.6);
    await G.wait(0.3);
  },
  async 雪() {
    const m = G.mon;
    for (let i = 0; i < 3; i++) {
      const q = Props.add("snowball", { p: [-6, 5, 0.8], s: 0.5 });
      Snd.play("swish", 0.6, 0.9);
      moveTo(q, [mx() - 0.4, 1 + i * 0.7, 0.9], 0.45, { h: 1.2, spin: -7 }).then(() => {
        shards(q.p, 14);
        q.dead = 1;
        Snd.play("freeze", 0.5, 1.2 + i * 0.15);
        hurt({ clip: CL.poke, soft: 1, v: 0.3, quiet: i, c: [0.7, 0.9, 1], f: [0.8, 0.95, 1] });
        m.tn = [0.75, 0.9, 1, 0.3 + i * 0.25];
      });
      await G.wait(0.26);
    }
    await G.wait(0.35);
    steam([mx(), 1.5, 1], 14, 1.4);
    m.vis = false;
    m.tn = [0, 0, 0, 0];
    const s = Props.add("snowman", { p: [mx(), 1.75, 0], s: 1.85, r: [0, -0.4, 0] });
    Snd.play("freeze", 0.9);
    s.jv = -5;
    for (let i = 0; i < 4; i++) {
      await G.wait(0.3);
      s.jv = 4;
      s.r[2] = i % 2 ? 0.1 : -0.1;
      Snd.play("brr", 0.35, 1.5);
    }
    s.dead = 1;
    m.vis = true;
    shards([mx(), 1.8, 0.8], 44);
    Snd.play("crack", 1);
    hurt({ big: 1, clip: CL.toss, c: [0.7, 0.9, 1] });
    await G.wait(1.2);
  },
  async 门() {
    const m = G.mon, x = mx() - 1.9, d = Props.add("door", { p: [x, 9, 0.4], s: 1.75, r: [0, 0.5, 0] });
    await moveTo(d, [x, 1.72, 0.4], 0.4, { ez: "in" });
    d.jv = -6;
    thump(0.9, x, 0.6);
    await G.wait(0.25);
    Snd.play("wind", 0.9, 1.3);
    m.mt = 0.8;
    m.say("hurt", 0.7);
    await G.tween(0.6, (k) => {
      m.pos[0] = lerp(MX, x + 0.1, k);
      m.pos[1] = 1.2 * k;
      m.scale = m.sp.scale * (1 - 0.95 * k);
      m.r.rz = k * 9;
      streaks(x - 3, x, 0.8, 3, 1);
    }, "in");
    m.vis = false;
    Snd.play("bounce", 1, 0.7);
    d.jv = 6;
    await G.wait(0.3);
    for (let i = 0; i < 2; i++) {
      d.r[2] = i ? -0.12 : 0.12;
      d.jv = -3;
      Snd.play("tick", 0.8, 0.6);
      await G.wait(0.18);
    }
    d.r[2] = 0;
    m.vis = true;
    m.scale = m.sp.scale;
    m.pos[0] = MX;
    m.pos[1] = 9;
    m.r.rz = 0;
    m.mt = 0;
    Snd.play("meteor", 0.7, 1);
    await fall(0.55);
    shrink(d, 0.3);
    await G.wait(0.8);
  },
  async 上() {
    const m = G.mon, q = Props.add("up", { p: [mx(), 0.2, 1.2], s: 1.2, tint: void 0 });
    Snd.play("grow", 1);
    m.lt = 0;
    m.mt = 0.7;
    const y = topOf()[1];
    moveTo(q, [mx(), 6.5, 1.2], 0.8);
    await lift(4.6, 0.55);
    Snd.play("hit", 1, 1.1);
    FX.stars([mx(), 7.6, 0.5], 10);
    FX.ring([mx(), 7.4, 0.5], 3);
    m.play([[0, {}], [0.1, { sy: 0.5, sx: 1.4 }, "out"], [0.5, { sy: 0.55, sx: 1.35 }], [0.7, {}]]);
    await G.wait(0.5);
    q.dead = 1;
    m.mt = 0;
    Snd.play("swish", 1, 0.6);
    await fall(0.45);
    await G.wait(0.7);
  },
  async 下() {
    const m = G.mon, y = topOf()[1], q = Props.add("down", { p: [mx(), 9, 0.6], s: 1.5 });
    await moveTo(q, [mx(), y + 1.6, 0.6], 0.35, { ez: "out" });
    for (let i = 0; i < 3; i++) {
      await G.tween(0.12, (k) => {
        q.p[1] = y + 1.6 - i * 0.75 - 0.9 * k;
        m.pos[1] = -0.75 * (i + k);
      }, "in");
      thump(0.8, mx());
      Snd.play("hit", 0.8, 0.8 - i * 0.06);
      FX.puff([mx(), 0.05, 1], 9);
      await G.tween(0.14, (k) => {
        q.p[1] += 0.012;
      });
    }
    away(q, [mx(), 10, 0.6], 0.4, { h: 0 });
    m.lt = 0;
    m.gt = [0, 0.5];
    await G.wait(0.45);
    Snd.play("pop", 1.2, 0.6);
    const a = m.pos[1];
    await G.tween(0.4, (k) => {
      m.pos[1] = lerp(a, 2.8, k);
    }, "out");
    FX.puff([mx(), 0.1, 0.5], 14);
    m.gt = [-0.25, 0];
    await fall(0.34);
    await G.wait(0.6);
  },
  async 飞() {
    const m = G.mon, q = Props.add("jet", { p: [-9, 2.2, 0.9], s: 1.6 });
    Snd.play("engine", 1, 1.6);
    await moveTo(q, [mx() - 1.7, 1.6, 0.7], 0.5, { ez: "in" });
    hurt({ clip: null, v: 0.8 });
    m.mt = 1;
    const cx = mx() - 1.2, cy = 3.4;
    await G.tween(1.5, (k) => {
      const a = -1.2 + k * 6.283;
      q.p = [cx + Math.sin(a + 1.2) * 1.9, cy - Math.cos(a + 1.2) * 1.9, 0.7];
      q.r[2] = a + 1.2;
      m.pos[0] = q.p[0] + 0.1 - Math.sin(q.r[2]) * 0.9;
      m.pos[1] = q.p[1] - 1.2 + Math.cos(q.r[2]) * 0.9;
      m.r.rz = q.r[2];
      if (Math.random() < 0.7) E.spawn({ p: [...q.p], v: [0, 0, 0], img: 4, s: 0.2, s2: 0.6, life: 0.9, c: [1, 1, 1], a: 0.6, add: 0 });
    }, "lin");
    m.r.rz = 0;
    away(q, [9, 5, 0.7], 0.6, { h: 0 });
    m.pos[0] = MX;
    m.pos[1] = 2.6;
    m.mt = 0;
    await fall(0.35);
    m.dizzy = 1;
    await G.wait(0.9);
    m.dizzy = 0;
  },
  async 哭() {
    const m = G.mon, q = Props.add("cry", { p: [-3, 7, 0.6], s: 0.01 });
    await pop(q, 1.3, 0.25);
    await moveTo(q, [mx() - 0.2, 5, 0.7], 0.4);
    Snd.play("water", 1);
    m.lt = 0.7;
    await G.tween(1.4, (k) => {
      q.r[2] = Math.sin(k * 26) * 0.1;
      for (let i = 0; i < 4; i++) {
        const s = i % 2 ? 1 : -1;
        E.spawn({ p: [q.p[0] + s * 0.6, q.p[1] - 0.5, 1.2], v: [s * rand(0.2, 1.4), rand(-2, 0.5), rand(-0.3, 0.3)], g: 10, img: 10, s: rand(0.08, 0.18), life: 0.95, c: [0.35, 0.7, 1], add: 0.1, floor: 0.08 });
      }
      if (k > 0.3 && m.tn[3] < 0.01) m.tween([0.25, 0.5, 1], 0.5);
    }, "lin");
    hurt({ big: 1, clip: CL.slip, c: [0.5, 0.8, 1] });
    splash([mx(), 0.3, 1.2], 26);
    G.tween(1, (k) => {
      m.tn = [0.25, 0.5, 1, 1 - k];
    });
    away(q, [-7, 6, 0.6]);
    await G.wait(1.1);
    m.lt = 0.3;
  },
  async 笑() {
    const m = G.mon, q = Props.add("smile", { p: [-5, 1.2, 1.2], s: 1.15 });
    Snd.play("haha", 0.9, 1.2);
    await moveTo(q, [mx() - 2.3, 1.2, 1.2], 0.5, { h: 1.4, spin: -6.283 });
    m.lt = 0.8;
    m.mt = 1;
    m.play(CL.roll, { dur: 2 });
    for (let i = 0; i < 5; i++) {
      q.jv = 5;
      i % 2 ? m.say("laugh", 0.8) : Snd.play("haha", 0.7, 1.2 + i * 0.06);
      hurt({ soft: 1, clip: null, v: 0.15, quiet: 1 });
      await G.wait(0.38);
    }
    m.mt = 0.3;
    hurt({ big: 1, clip: [[0, {}], [0.3, { rz: 1.5, y: 0.3 }, "out"], [1.1, { rz: 1.55 }], [1.4, {}]] });
    away(q, [-7, 2, 1.2]);
    await G.wait(1.3);
    m.mt = 0;
    m.lt = 0.3;
  },
  async 跳() {
    const m = G.mon, q = Props.add("bunny", { p: [-5, 1, 1.4], s: 1.1, r: [0, 0.9, 0] });
    await hop(q, [mx() - 2.5, 1, 1.4], 1.4, 0.45);
    m.lt = 0;
    for (let i = 0; i < 4; i++) {
      const y = 0.9 + i * 0.75, d = 0.22 + i * 0.05;
      moveTo(q, [q.p[0], 1, 1.4], d * 2, { h: 1 });
      Snd.play("boing", 0.9, 1.25 - i * 0.1);
      await G.tween(d, (k) => {
        m.pos[1] = y * k;
        m.r.sy = 1 + 0.15 * k;
      }, "out");
      await G.tween(d, (k) => {
        m.pos[1] = y * (1 - k);
      }, "in");
      m.pos[1] = 0;
      popNum(i + 1, [mx() - 1.1, 3.4, 1]);
      thump(0.5 + i * 0.3, mx());
      m.bump(-4 - i);
      hurt({ soft: i < 3, clip: i < 3 ? null : CL.squash, v: 0.4, quiet: i % 2 });
      await G.wait(0.1);
    }
    m.dizzy = 1;
    away(q);
    await G.wait(0.8);
    m.dizzy = 0;
  }
});
const P2 = (s, act) => ({ s, act });
Object.assign(PAL, {
  box: P2(1.2, async (t, m) => {
    t.r = [0, 0.4, 0];
    await moveTo(t, [mx(), 6.5, 0.2], 0.45, { h: 1, fn: (k, q) => {
      q.s = 1.2 + 1 * k;
      q.r[2] = Math.PI * k;
    } });
    await moveTo(t, [mx(), 1.75, 0.2], 0.22, { ez: "in" });
    m.vis = false;
    thump(1, mx());
    t.jv = -6;
    hurt({ soft: 1, clip: null });
    for (const x of [-1.3, 0.7, 0]) {
      Snd.play("bounce", 0.9, 0.9);
      m.say("laugh", 0.3);
      await moveTo(t, [MX + x, 1.75, 0.2], 0.3, { h: 0.8 });
      t.jv = -4;
    }
    m.vis = true;
    Snd.play("pop", 1.2, 0.6);
    away(t, [-7, 5, 0.2], 0.6, { spin: -8 });
    m.bump(9);
    hurt({ big: 1, clip: CL.toss });
    await G.wait(1.2);
    return "gone";
  }),
  cup: P2(1.2, async (t, m) => {
    t.r = [0, 0, 0];
    await moveTo(t, [mx(), 6.4, 0.2], 0.4, { h: 1, fn: (k, q) => {
      q.s = 1.2 + 1.35 * k;
      q.r[2] = Math.PI * k;
    } });
    splash([mx(), 4.6, 0.6], 20);
    await moveTo(t, [mx(), 1.7, 0.2], 0.2, { ez: "in" });
    m.vis = false;
    thump(0.9, mx());
    for (const x of [-2.4, 0.9, -1.8, 0]) {
      Snd.play("swish", 0.8, 1.2);
      await moveTo(t, [MX + x, 1.7, 0.2], 0.22);
    }
    await moveTo(t, [mx(), 7.5, 0.2], 0.3);
    t.dead = 1;
    m.vis = true;
    m.dizzy = 1;
    m.play([[0, {}], [0.5, { ry: 9 }], [1, { ry: 12.566 }]]);
    hurt({ clip: null });
    await G.wait(1);
    hurt({ big: 1, clip: CL.slip });
    m.dizzy = 0;
    await G.wait(0.7);
    return "gone";
  }),
  bed: P2(1.3, async (t, m) => {
    t.r = [0, 0, 0];
    await moveTo(t, [mx() + 0.1, 0.9, 0.5], 0.45, { fn: (k, q) => {
      q.s = 1.3 + 0.7 * k;
    } });
    hurt({ soft: 1, clip: null, v: 0.4 });
    m.play([[0, {}], [0.3, { y: 2.4, rz: 0.8 }, "out"], [0.55, { y: 1.25, rz: 1.45 }, "in"]], { hold: true });
    await G.wait(0.6);
    t.jv = -6;
    m.sleep = 1;
    Snd.play("snore", 0.9);
    await G.wait(1.1);
    m.sleep = 0;
    for (let i = 0; i < 3; i++) {
      t.jv = -8;
      Snd.play("boing", 1, 0.9 + i * 0.15);
      m.act.f = () => ({ y: 1.25, rz: 1.45 });
      const y = 1.2 + i * 0.9;
      await G.tween(0.24, (k) => {
        m.pos[1] = y * k;
      }, "out");
      await G.tween(0.24, (k) => {
        m.pos[1] = y * (1 - k);
      }, "in");
    }
    m.pos[1] = 0;
    hurt({ big: 1, clip: CL.toss });
    shrink(t, 0.4);
    await G.wait(1.2);
    return "gone";
  }),
  bee: P2(0.8, async (t, m) => {
    const L = [t];
    for (let i = 1; i < 5; i++) L.push(Props.add("bee", { p: [t.p[0] - i * 0.7, 1.6 + rand(1), t.p[2]], s: 0.62 }));
    Snd.play("buzz", 1);
    let a = 0;
    const off = G.on((dt) => {
      a += dt * 6;
      L.forEach((q, i) => {
        const z = a + i * 1.257;
        q.p = q.p.map((v, j) => damp(v, [mx() + Math.cos(z) * 1.7, 2 + Math.sin(z * 1.7) * 0.8, 0.4 + Math.sin(z) * 1.3][j], 9, dt));
        q.r[1] = -z;
        q.r[2] = Math.sin(a * 8) * 0.1;
      });
    });
    m.gt = [0, 0];
    await G.wait(0.9);
    for (let i = 0; i < 3; i++) {
      Snd.play("buzz", 0.8, 1.4);
      hurt({ soft: 1, v: 0.3, clip: [[0, {}], [0.14, { y: 0.8, rz: i % 2 ? 0.3 : -0.3 }, "out"], [0.3, {}]] });
      FX.sparks(belly(), 6);
      await G.wait(0.36);
    }
    hurt({ clip: CL.flip });
    off();
    L.slice(1).forEach((q) => away(q, [-7, 5, 0], 0.7));
    await G.wait(0.6);
    t.r = [0, 0, 0];
  }),
  ant: P2(0.95, async (t, m) => {
    const L = [t];
    for (let i = 1; i < 5; i++) L.push(Props.add("ant", { p: [t.p[0] - i * 1.1, 0.7, 1], s: 0.7 }));
    L.forEach((q) => {
      q.r = [0, 1.1, 0];
    });
    await Promise.all(L.map((q, i) => moveTo(q, [mx() - 1.4 + i * 0.7, 0.66, i % 2 ? 0.3 : 1.3], 0.7, { fn: (k, z) => {
      z.p[1] = 0.66 + Math.abs(Math.sin(k * 24)) * 0.12;
      z.s = 0.7;
    } })));
    Snd.play("squeak", 1);
    Snd.play("squeak", 0.8, 0.9, 0.25);
    m.lt = 0;
    m.play((t2) => ({ rz: 1.35, y: 1.5 + Math.sin(t2 * 14) * 0.06, x: 0.2 }), { loop: true, dur: 99 });
    await G.wait(0.35);
    const g = L.map((q) => q.p[0]);
    let n = 0;
    await G.tween(1.1, (k) => {
      m.pos[0] = MX + 6 * k;
      L.forEach((q, i) => {
        q.p[0] = g[i] + 6 * k;
        q.p[1] = 0.66 + Math.abs(Math.sin(k * 30 + i)) * 0.12;
      });
      if (++n % 6 === 0) Snd.play("step", 0.4, 1.8);
    }, "in");
    m.stop();
    m.pos[0] = MX;
    m.pos[1] = 9;
    m.r.rz = 0;
    m.r.y = 0;
    L.slice(1).forEach((q) => {
      q.dead = 1;
    });
    t.p = [mx() - 2.4, 0.7, 1.4];
    await fall(0.5);
    await G.wait(0.6);
  }),
  fox: P2(1.1, async (t, m) => {
    Snd.play("swish", 0.9, 1.4);
    m.lt = 0;
    await G.tween(1.4, (k) => {
      const a = Math.PI + k * 6.283 * 3;
      t.p = [mx() + Math.cos(a) * 1.9, 1.05 + Math.abs(Math.sin(k * 40)) * 0.1, 0.3 + Math.sin(a) * 1.5];
      t.r[1] = -a;
      m.r.ry = k * 14;
      if (Math.random() < 0.8) FX.puff([t.p[0], 0.05, t.p[2]], 1, { s: 0.8 });
    }, "lin");
    m.r.ry = 0;
    m.dizzy = 1;
    t.r[1] = 1.1;
    await G.tween(0.18, (k) => {
      t.r[1] = 1.1 + 6.283 * k;
    });
    hurt({ big: 1, clip: CL.slip });
    await G.wait(0.9);
    m.dizzy = 0;
  }),
  jet: P2(1.2, async (t, m) => {
    Snd.play("engine", 1, 1.7);
    for (let j = 0; j < 2; j++) {
      t.p = [-8, 5 - j * 0.4, 0.6];
      t.r = [0, 0, 0];
      let n = 0;
      await moveTo(t, [9, 5.4, 0.6], 0.95, { ez: "lin", fn: (k, q) => {
        if (n < 3 && q.p[0] > mx() - 1.6 + n * 1.1) {
          n++;
          const b = Props.add("star", { p: [q.p[0], q.p[1] - 0.5, 0.8], s: 0.5, emi: 1 });
          moveTo(b, [mx() + (n - 2) * 0.7, 1.4, 0.9], 0.34, { ez: "in", spin: 9 }).then(() => {
            b.dead = 1;
            FX.flash(b.p, 2.4);
            FX.stars(b.p, 6);
            hurt({ soft: 1, v: 0.5, quiet: 1, clip: CL.pat });
          });
        }
        if (Math.random() < 0.8) E.spawn({ p: [q.p[0] - 1.4, q.p[1], 0.6], v: [0, 0, 0], img: 4, s: 0.18, s2: 0.5, life: 0.8, c: [1, 1, 1], a: 0.6, add: 0 });
      } });
    }
    hurt({ big: 1, clip: CL.flip });
    t.p = [-8, 2.4, 0.4];
    await G.wait(0.7);
  }),
  fan: P2(1.25, async (t, m) => {
    t.r = [0, 1.25, 0];
    await moveTo(t, [-0.9, 1.45, 0.8], 0.3, { fn: (k, q) => {
      q.s = 1.25 + 0.3 * k;
    } });
    Snd.play("wind", 1, 1.2);
    m.lt = 0.1;
    m.mt = 0.7;
    m.play((t2) => ({ idle: 0.2, rz: -0.38 + Math.sin(t2 * 30) * 0.03, shL: [-1.2, 0, 1.2], shR: [-1.2, 0, -0.2] }), { dur: 1.3 });
    await G.tween(1.3, (k) => {
      t.sq = Math.sin(G.time * 60) * 0.02;
      streaks(-0.4, 8, 0.5, 3.4, 2);
      m.pos[0] = MX + 1.5 * k * k;
    }, "lin");
    hurt({ clip: null, big: 1, soft: 1 });
    m.play([[0, {}], [0.5, { x: 6, y: 2.4, rz: -9 }]], { hold: true });
    await G.wait(0.55);
    m.act = null;
    m.mt = 0;
    m.pos[0] = MX;
    m.r.x = m.r.rz = 0;
    m.pos[1] = 9;
    await fall(0.45);
    shrink(t, 0.3);
    await G.wait(0.7);
    return "gone";
  }),
  key: P2(1.15, async (t, m) => {
    const b = () => m.at("body", 0.9, 1.7, -0.9);
    t.r = [0, 0, 0];
    await moveTo(t, b(), 0.5, { h: 1.4, fn: (k, q) => {
      q.s = 1.15 + 0.3 * k;
      q.r[1] = 2.2 * k;
    } });
    Snd.play("clank", 0.9);
    const off = G.on(() => {
      t.p = b();
    });
    for (let i = 0; i < 7; i++) {
      Snd.play("tick", 0.9, 0.7 + i * 0.07);
      await G.tween(0.13, (k) => {
        t.r[2] = (i + k) * 0.9;
      });
      m.bump(1.2);
    }
    Snd.play("engine", 0.5, 2);
    m.play(WALK[m.key], { loop: true, dur: wdur(m), speed: 2.6 });
    for (const x of [-2.4, 0.8, -1.4, 0]) {
      const a = m.pos[0];
      m.ry = x > a - MX ? 0.9 : -1.4;
      await G.tween(0.36, (k) => {
        m.pos[0] = lerp(a, MX + x, k);
        t.r[2] -= 0.25;
      }, "lin");
      Snd.play("step", 0.6, 1.4);
    }
    m.stop();
    m.ry = -0.72;
    m.pos[0] = MX;
    off();
    hurt({ big: 1, clip: CL.slip });
    away(t, [7, 5, -1], 0.5, { spin: 9 });
    await G.wait(1.1);
    return "gone";
  }),
  hen: P2(1.1, async (t, m) => {
    await moveTo(t, [-0.6, 1.05, 1.1], 0.3, { h: 0.6 });
    for (let i = 0; i < 4; i++) {
      t.jv = -5;
      Snd.play("cluck1", 0.9, 1 + i * 0.06);
      const q = Props.add("egg", { p: [t.p[0] + 0.5, 1, 1.1], s: 0.42 }), e = belly().map((v, k) => v + (k === 1 ? (i - 1.5) * 0.4 : 0));
      moveTo(q, e, 0.34, { h: 1.1, spin: -8 }).then(() => {
        q.dead = 1;
        popNum(i + 1, [e[0], e[1] + 0.8, 1.4]);
        Snd.play("splat", 0.9, 1.2);
        for (let j = 0; j < 12; j++) E.spawn({ p: [...e], v: FX.dir(rand(1, 3), 1.5), g: 8, img: 8, s: rand(0.05, 0.12), life: 0.8, c: pick([[1, 0.8, 0.15], [1, 0.98, 0.92]]), add: 0 });
        hurt({ soft: i < 3, clip: i < 3 ? CL.poke : CL.flip, v: 0.4, quiet: i % 2 });
      });
      await G.wait(0.34);
    }
    await G.wait(1);
  }),
  pen: P2(1.2, async (t, m) => {
    m.lt = 0.9;
    const f = () => m.sp.mouth(m);
    await moveTo(t, [f()[0] - 0.7, f()[1] + 0.8, 1.8], 0.4, { h: 0.8 });
    Snd.play("swish", 0.6, 1.6);
    decal((x, w, h) => {
      x.strokeStyle = x.fillStyle = "#2a1a4a";
      x.lineCap = "round";
      x.lineWidth = 16;
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(w / 2, h * 0.7);
        x.bezierCurveTo(w / 2 + s * 40, h * 0.52, w / 2 + s * 90, h * 0.6, w / 2 + s * 120, h * 0.8);
        x.bezierCurveTo(w / 2 + s * 132, h * 0.92, w / 2 + s * 168, h * 0.82, w / 2 + s * 160, h * 0.66);
        x.bezierCurveTo(w / 2 + s * 120, h * 0.96, w / 2 + s * 40, h * 0.96, w / 2, h * 0.8);
        x.fill();
        x.beginPath();
        x.ellipse(w / 2 + s * 74, h * 0.26, 58, 46, 0, 0, 7);
        x.stroke();
      }
      x.beginPath();
      x.moveTo(w / 2 - 18, h * 0.24);
      x.lineTo(w / 2 + 18, h * 0.24);
      x.stroke();
    }, 1, 0.82, 4.2, 0.52);
    await G.tween(1, (k) => {
      const p = f();
      t.p = [p[0] - 0.3 + Math.sin(k * 25) * 0.6, p[1] + 0.7 - k * 0.6 + Math.cos(k * 25) * 0.3, 1.8];
      t.r[2] = Math.sin(k * 25) * 0.3;
    }, "lin");
    m.lt = 0;
    m.play(MA.think || CL.poke);
    await G.wait(0.4);
    Snd.play("haha", 1, 1.3);
    G.hero.play(HA.cheer);
    await G.wait(0.6);
    hurt({ clip: CL.slip });
    away(t);
    await G.wait(0.8);
    return "gone";
  }),
  pie: P2(1.1, async (t, m) => {
    m.lt = 0;
    const e = m.sp.mouth(m);
    await G.tween(0.2, (k) => {
      t.p[0] -= 0.02;
      t.r[0] = 0.5 * k;
    });
    Snd.play("swish", 1, 0.8);
    await moveTo(t, [e[0] - 0.2, e[1] + 0.3, e[2] + 0.4], 0.35, { h: 0.9, fn: (k, q) => {
      q.r[2] = -1.5 * k;
      q.s = 1.1;
    } });
    t.dead = 1;
    Snd.play("splat", 1.2);
    for (let j = 0; j < 34; j++) E.spawn({ p: [e[0], e[1] + 0.3, e[2] + 0.4], v: FX.dir(rand(1.5, 5), 1.5), g: 9, img: 8, s: rand(0.06, 0.18), life: rand(0.5, 1), c: pick([[1, 0.98, 0.92], [1, 0.9, 0.7], [1, 0.3, 0.3]]), add: 0 });
    decal((x, w, h) => {
      x.fillStyle = "#fffaf0";
      x.beginPath();
      for (let i = 0; i <= 40; i++) {
        const a = i / 40 * 6.283, r = 1 + 0.16 * Math.sin(a * 5) + 0.1 * Math.sin(a * 9 + 1);
        x.lineTo(w / 2 + Math.cos(a) * w * 0.38 * r, h / 2 + Math.sin(a) * h * 0.36 * r);
      }
      x.fill();
      x.fillStyle = "#f0dcc0";
      for (const [a, b, r] of [[0.35, 0.4, 16], [0.6, 0.55, 22], [0.5, 0.3, 12]]) {
        x.beginPath();
        x.arc(w * a, h * b, r, 0, 7);
        x.fill();
      }
      x.fillStyle = "#f0323c";
      x.beginPath();
      x.arc(w * 0.52, h * 0.42, 26, 0, 7);
      x.fill();
    }, 1.05, 0.95, 2.4, 0.28);
    hurt({ big: 1, clip: [[0, {}], [0.12, { x: 0.6, rz: -0.35 }, "out"], [0.6, { x: 0.5, rz: -0.3 }], [0.9, {}]] });
    await G.wait(0.9);
    m.mt = 0.9;
    Snd.play("chomp", 0.8);
    await G.wait(0.4);
    m.mt = 0;
    Snd.play("haha", 0.7, 1.2);
    await G.wait(0.5);
    return "gone";
  }),
  bag: P2(1.2, async (t, m) => {
    t.r = [0, 0, 0];
    await moveTo(t, [mx() - 0.1, 1.6, 0.9], 0.4, { h: 1.6, fn: (k, q) => {
      q.s = 1.2 + 0.9 * k;
    } });
    Snd.play("chomp", 1, 0.7);
    await G.tween(0.22, (k) => {
      m.scale = m.sp.scale * (1 - 0.9 * k);
      m.pos[1] = 1.2 * k;
    });
    m.vis = false;
    t.jv = -6;
    hurt({ soft: 1, clip: null });
    for (let i = 0; i < 5; i++) {
      m.say(i % 2 ? "hurt" : "laugh", 0.35);
      Snd.play("bounce", 0.8, 1 + i * 0.05);
      await moveTo(t, [mx() + rand(-1.4, 0.5), 1.6, 0.9], 0.24, { h: 0.9 });
      t.r[2] = rand(-0.25, 0.25);
      t.jv = -5;
    }
    t.r[2] = 0;
    m.vis = true;
    Snd.play("pop", 1.2, 0.7);
    m.pos[1] = 0;
    G.tween(0.25, (k) => {
      m.scale = m.sp.scale * (0.1 + 0.9 * k);
    }, "back");
    hurt({ big: 1, clip: CL.toss });
    away(t);
    await G.wait(1.2);
    return "gone";
  }),
  top: P2(1.05, async (t, m) => {
    Snd.play("engine", 0.6, 2.2);
    let a = 0;
    const off = G.on((dt) => {
      a += dt;
      t.r[1] = a * 26;
      t.r[2] = 0.12 * Math.sin(a * 7);
    });
    const X = [mx() - 1.4, mx() - 3.2, mx() - 1.4, mx() - 3, mx() - 1.3];
    for (let i = 0; i < X.length; i++) {
      await moveTo(t, [X[i], 0.95, 0.8 + i % 2 * 0.8], 0.26, { ez: i % 2 ? "out" : "in" });
      if (i % 2 === 0) {
        FX.sparks([X[i] + 0.6, 1.2, 1], 14);
        Snd.play("clank", 0.8, 1.2);
        hurt({ soft: i < 4, clip: i < 4 ? CL.poke : CL.flip, v: 0.5, quiet: i });
      }
    }
    await G.wait(0.7);
    off();
    t.r = [0, 0, 0.5];
    Snd.play("tick", 0.8, 0.6);
    await G.wait(0.3);
  }),
  log: P2(1.15, async (t, m) => {
    t.r = [0, 1.57, 0];
    const Y = 1;
    await moveTo(t, [-2.6, Y, 0.7], 0.3, { fn: (k, q) => {
      q.s = 1.15 + 0.5 * k;
    } });
    Snd.play("rumble", 0.9, 1.2);
    let hit = 0;
    const roll = async (to, d) => {
      const s = t.p[0];
      hit = 0;
      await moveTo(t, [to, Y, 0.7], d, { ez: "lin", fn: (k, q) => {
        q.r[0] = q.p[0] / 0.8;
        const n = Math.max(0, 1 - Math.abs(q.p[0] - mx()) / 1.6);
        q.p[1] = Y + n * 0.45;
        if (Math.abs(q.p[0] - mx()) < 0.5 && !hit) {
          hit = 1;
          hurt({ clip: [[0, { sy: 0.2, sx: 1.55 }], [0.8, { sy: 0.2, sx: 1.55 }]], v: 0.8, soft: 1 });
          Cam.shake(0.7);
        }
        if (Math.random() < 0.4) FX.puff([q.p[0], 0.05, 1.4], 1);
      } });
    };
    await roll(mx() + 2.6, 0.75);
    await roll(-1.2, 0.75);
    m.play([[0, { sy: 0.2, sx: 1.55 }], [0.25, { sy: 1.5, sx: 0.75 }, "out"], [0.5, { sy: 0.85, sx: 1.1 }], [0.75, {}]]);
    Snd.play("bounce", 1, 0.8);
    FX.stars(topOf(), 8);
    shrink(t, 0.4);
    await G.wait(0.8);
    return "gone";
  }),
  fish: P2(1.25, MV.fish),
  bird: P2(1.05, MV.bird),
  boat: P2(1.4, MV.boat),
  star: P2(0.95, MV.star),
  cake: P2(1.15, async (t, m) => {
    const p = topOf();
    t.r = [0, 0, 0];
    await moveTo(t, [p[0], 9, p[2]], 0.35, { fn: (k, q) => {
      q.s = 1.15 + 0.5 * k;
    } });
    await moveTo(t, [p[0], p[1] + 0.9, p[2]], 0.32, { ez: "in" });
    t.jv = -7;
    Snd.play("splat", 1);
    hurt({ big: 1, clip: CL.squash });
    thump(1, mx());
    for (let j = 0; j < 26; j++) E.spawn({ p: [p[0], p[1] + 0.3, 0.8], v: FX.dir(rand(1, 4), 2), g: 9, img: 8, s: rand(0.05, 0.13), life: 0.9, c: pick([[1, 0.6, 0.8], [1, 0.98, 0.92], [1, 0.85, 0.5]]), add: 0 });
    const off = G.on(() => {
      const a = topOf();
      t.p = [a[0], a[1] + 0.7, a[2]];
    });
    await G.wait(0.7);
    m.mt = 0.9;
    Snd.play("chomp", 1);
    await G.wait(0.2);
    Snd.play("chomp", 1, 1.2);
    m.mt = 0;
    await G.wait(0.3);
    off();
    await hop(t, [mx() - 2.6, 0.95, 1.4], 1.4, 0.5);
  }),
  milk: P2(1.15, async (t, m) => {
    await moveTo(t, [mx() - 0.9, topOf()[1] + 1.7, 0.7], 0.45, { h: 0.6, fn: (k, q) => {
      q.s = 1.15 + 0.4 * k;
    } });
    await G.tween(0.25, (k) => {
      t.r[2] = -2.1 * k;
    });
    Snd.play("water", 1, 1.1);
    m.lt = 0.8;
    await G.tween(1.3, (k) => {
      const a = [t.p[0] + 0.75, t.p[1] - 0.35, 0.8];
      for (let i = 0; i < 4; i++) E.spawn({ p: a.map((v) => v + rand(-0.08, 0.08)), v: [rand(0.2, 1.2), rand(-3, -1), rand(-0.3, 0.3)], g: 10, img: 8, s: rand(0.08, 0.18), life: 0.75, c: [1, 1, 0.98], add: 0, a: 0.95 });
      if (k > 0.2 && m.tn[3] < 0.01) m.tween([1, 1, 1], 0.5);
    }, "lin");
    hurt({ big: 1, clip: CL.slip, c: [1, 1, 1] });
    G.tween(1.2, (k) => {
      m.tn = [1, 1, 1, 1 - k];
    });
    t.r[2] = 0;
    m.lt = 0.3;
    await hop(t, [mx() - 2.6, 1.05, 1.4], 0.6, 0.5);
    await G.wait(0.4);
  }),
  book: P2(1.2, async (t, m) => {
    t.r = [0, 0, 0];
    await moveTo(t, [mx() - 2.4, 2.1, 0.7], 0.4, { h: 1, fn: (k, q) => {
      q.s = 1.2 + 1 * k;
      q.r[1] = 1.2 * k;
    } });
    await G.wait(0.12);
    Snd.play("swish", 1, 0.7);
    await moveTo(t, [mx() - 0.3, 2, 0.7], 0.14, { ez: "in" });
    Snd.play("big", 0.7, 1.3);
    Cam.shake(1);
    FX.flash([mx(), 2, 1.2], 3.4);
    hurt({ clip: null, v: 0.8 });
    m.play((t2) => ({ sx: 0.14, sy: 1.1, y: Math.max(0, 1.6 - t2 * 1.2), rz: Math.sin(t2 * 6) * 0.5, x: Math.sin(t2 * 6) * 0.5 }), { dur: 1.5 });
    await moveTo(t, [mx() - 3.2, 1.2, 1.3], 0.4, { fn: (k, q) => {
      q.s = 2.2 - 1 * k;
      q.r[1] = 1.2 - 0.6 * k;
    } });
    await G.wait(1.05);
    Snd.play("pop", 1, 0.8);
    m.play([[0, { sx: 0.14 }], [0.15, { sx: 1.35, sy: 0.8 }, "out"], [0.4, {}]]);
    FX.stars(belly(), 8);
    await G.wait(0.5);
  }),
  moon: P2(1.1, async (t, m) => {
    t.r = [0, 0, 0];
    t.fn = (q) => {
      E.immediate.push({ p: [q.p[0], q.p[1], q.p[2] - 0.3], s: 2.6 * q.s, c: [0.8, 0.85, 1], a: 0.4 });
    };
    const n = G.night;
    G.night = 1;
    Snd.play("lull", 0.9);
    await moveTo(t, [mx() - 0.6, 5, -0.4], 0.8, { ez: "out" });
    m.lt = 0.6;
    await G.wait(0.4);
    m.sleep = 1;
    Snd.play("snore", 0.8);
    await G.wait(1.1);
    await moveTo(t, [topOf()[0], topOf()[1] + 0.7, 0.3], 0.3, { ez: "in" });
    m.sleep = 0;
    m.lt = 0;
    G.night = n;
    hurt({ big: 1, clip: CL.squash });
    t.fn = null;
    await G.wait(0.6);
    await hop(t, [mx() - 2.8, 1, 1.3], 1.4, 0.5);
  }),
  tree: P2(1.2, async (t, m) => {
    t.r = [0, 0, 0];
    await hop(t, [mx() - 1.7, 1.75, 0.8], 1.6, 0.5);
    G.tween(0.3, (k) => {
      t.s = 1.2 + 0.7 * k;
    }, "back");
    t.p[1] = 1.75;
    thump(0.8, t.p[0]);
    Snd.play("grow", 0.8);
    for (let i = 0; i < 5; i++) {
      t.r[2] = i % 2 ? 0.12 : -0.12;
      leaves([t.p[0], 3, 1.1], 7);
      const q = Props.add("apple", { p: [t.p[0] + rand(-0.4, 0.6), 3.2, 1.1], s: 0.46 }), e = [mx() + rand(-0.4, 0.4), topOf()[1] - 0.1, 0.8];
      Snd.play("swish", 0.5, 1.3);
      moveTo(q, e, 0.32, { h: 0.9, spin: -7 }).then(() => {
        popNum(i + 1, [e[0], e[1] + 0.9, 1.2]);
        hurt({ soft: i < 4, clip: i < 4 ? CL.pat : CL.flip, v: 0.45, quiet: i % 2 });
        hop(q, [e[0] - rand(0.6, 2.6), 0.3, rand(1.4, 2.2)], 1, 0.45).then(() => shrink(q, 0.5));
      });
      await G.wait(0.26);
    }
    t.r[2] = 0;
    await G.wait(0.8);
  })
});
