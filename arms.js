"use strict";
const rgb01 = (h) => hexc(h).map((v) => v / 255), hashT = (t) => [...String(t)].reduce((a, c) => a * 31 + c.codePointAt(0) >>> 0, 7);
const CNT = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 两: 2, 双: 2, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const HUES = { 红: "#ff2f3a", 黄: "#ffd21f", 蓝: "#2f8dff", 绿: "#3ec23e", 白: "#ffffff", 黑: "#2a2440", 紫: "#9b5cff", 橙: "#ff8a1f", 粉: "#ff8fc8", 灰: "#9aa3b2", 棕: "#9b5a32", red: "#ff2f3a", yellow: "#ffd21f", blue: "#2f8dff", green: "#3ec23e", white: "#ffffff", black: "#2a2440", purple: "#9b5cff", orange: "#ff8a1f", pink: "#ff8fc8", gray: "#9aa3b2", brown: "#9b5a32", golden: "#ffc52b" };
const DIRS = { 左: [-1, 0, 0], 右: [1, 0, 0], 来: [-1, 0, 0], 去: [1, 0, 0], 前: [-0.5, 0, 1.2], 后: [0.6, 0, -1.4], 外: [0.4, 0, 1.4], 进: [0.2, 0, -1.6], 出: [-0.2, 0, 1.5], 东: [1, 0, 0], 西: [-1, 0, 0], 南: [0, 0, 1.4], 北: [0, 1.1, 0], 拉: [-1.2, 0, 0], 推: [1.2, 0, 0], 拿: [0, 1.1, 0], 升: [0, 1.3, 0], 近: [-1, 0, 0.6], 远: [0.8, 0, -1.8], 昨: [-1, 0, 0], 再: [0, 1, 0], 从: [1, 0, 0], 开: [0.9, 0, 0], 关: [-0.7, 0, 0], 这: [0, 0, 1.2], 那: [-1, 0, 0], up: [0, 1.3, 0], down: [0, -0.6, 0.2], out: [0.3, 0, 1.4], open: [0.9, 0, 0], close: [-0.7, 0, 0], push: [1.2, 0, 0], pull: [-1.2, 0, 0], hold: [0, 1, 0], there: [1, 0, 0], begin: [1, 0, 0] };
const SHAPE = { 高: [0.66, 1.7], tall: [0.66, 1.7], 矮: [1.4, 0.46], short: [1.4, 0.46], 长: [2, 0.56], long: [2, 0.56], 短: [0.62, 0.62], big: [1.55, 1.55], small: [0.42, 0.42], 平: [1.7, 0.28], 空: [1.3, 1.3], 影: [0.5, 1.5], 路: [1.9, 0.35], road: [1.9, 0.35], 躲: [0.4, 0.4], 藏: [0.35, 0.35], hide: [0.35, 0.35], in: [0.4, 0.4], under: [1.5, 0.35], 里: [0.4, 0.4], 秤: [1.4, 0.5], 边: [0.6, 1.4] };
const MOODS = { sleep: "累睡梦晚夜安静暗 night tired sleepy dream dark quiet".split(/ /).flatMap((s) => /[a-z]/.test(s) ? [s] : [...s]), cry: [..."病输", "sad", "sick", "lost"], hot: [..."酸", "angry", "sour", "spicy"], scare: [..."怕吓", "scared", "ghost"] };
const mood = (t) => {
  for (const k in MOODS) if (MOODS[k].includes(t)) return k;
  return "think";
};
const Arm = {
  col: (w, t) => HUES[t] || tagCol(w, t),
  gl: (t) => ZH[t] && CAST[t] ? null : Stk.add(Pic.art("g:" + t, () => glyphArt(t, inkCol(ZH[t] ? "zh" : "en", t))), { p: G.hero.at("chest", 0.4, 1.4, 0.8), s: 0.01 }),
  async mk(w, t, o = {}) {
    const n = picOf(w, t), g = () => Pic.art("g:" + t, () => glyphArt(t, Arm.col(w, t) === "#ffffff" ? "#8fb4ff" : inkCol(w, t))), tx = n === "say" ? null : await Pic.tex(n), q = Stk.add(tx || g(), Object.assign({ s: 0.01, p: [G.hero.pos[0] + 1.3, 2.3, 1.7] }, o));
    if (!tx) q.w = q.tex.asp * 0.86;
    q.t_ = t;
    return q;
  },
  // 大字飞出来，一闪变成图
  async show(w, t, hold = 0.35) {
    const h = G.hero, col = inkCol(w, t), c = rgb01(col), a = [h.pos[0] + (w === "en" && t.length > 4 ? 1.75 : 1.4), 2.35, 1.9], q2 = Arm.mk(w, t, { p: a });
    Cam.to({ eye: [-0.9, 2, 10.6], tgt: [-0.75, 2.05, 0], fov: 0.58, shift: 0 }, 0.45, "out");
    h.play(HA.cast);
    h.charge = 0;
    G.tween(0.4, (k) => {
      h.charge = k;
    });
    Snd.play("magic", 0.9);
    const g = Stk.add(Pic.art("g:" + t, () => glyphArt(t, col)), { p: a, s: 0.01, nosh: 1 }), S = w === "zh" ? 1.12 : Math.min(0.86, 2.5 / (g.w || 1));
    g.fn = (q3) => {
      E.immediate.push({ p: [q3.p[0], q3.p[1], q3.p[2] - 0.5], s: 1.5 * q3.s, c: [0.1, 0.05, 0.3], a: 0.5, add: 0 });
      if (Math.random() < 0.5) E.spawn({ p: q3.p.map((v) => v + rand(-0.7, 0.7) * q3.s), v: [rand(-0.6, 0.6), rand(0.2, 1.2), 0], img: pick([1, 2]), s: rand(0.05, 0.12), life: 0.6, c: c.map((v) => v * 0.5 + 0.5), vr: 5 });
    };
    await G.tween(0.42, (k) => {
      g.s = S * k;
      g.p[1] = a[1] + 0.12 * k;
      g.r[1] = (1 - k) * -4;
    }, "back");
    FX.stars(g.p, 8, { v: 4 });
    await G.wait(hold);
    h.charge = 0;
    const q = await q2;
    if (picOf(w, t) === "say") {
      g.dead = 1;
      q.s = S * 0.9;
      q.p = [...g.p];
    } else {
      await G.tween(0.14, (k) => {
        g.s = S * (1 - k);
        g.r[1] = 1.5 * k;
      }, "in");
      g.dead = 1;
      FX.flash(g.p, 2.6, c.map((v) => v * 0.6 + 0.4));
      FX.ring(g.p, 2.6, c);
      Snd.play("pop", 1, 0.9);
      q.p = [...g.p];
      await pop(q, 1.12, 0.26);
    }
    if (CRY[t]) await cry(t, () => [G.hero.pos[0] + 1.8, 3.9, 0.8]);
    Cam.to(ACT, 0.5);
    return q;
  },
  async hit(w, t, q) {
    const m = G.mon, k = STY[t] || "t", v = hashT(t), c = rgb01(Arm.col(w, t)), o = { w, t, v, c, col: Arm.col(w, t), tag: tagOf(w, t) };
    q.fn = null;
    m.lt = 0;
    await (Arm.S[k] || Arm.S.t)(q, m, o);
    m.stop();
    m.pos[1] = 0;
    m.r.x = m.r.rz = 0;
    if (G.mon === m) m.scale = m.sp.scale;
    if (!q.dead) {
      if ("cyk".includes(k) && w === "en" || "cy".includes(k)) Arm.pal(q, t);
      else shrink(q, 0.25);
    }
    await G.wait(0.35);
  },
  // 打完的小伙伴站到英雄身后
  pal(q, t) {
    const L = Props.list.filter((x2) => x2.pal && x2 !== q);
    if (L.length >= FR.length) shrink(L[0], 0.3);
    const i = G.pals.length % FR.length, [x, z] = FR[i];
    G.pals.push(t);
    q.r = [0, 0, 0];
    q.a = 1;
    const s = q.s;
    moveTo(q, [x, 0.84, z], 0.7, { h: 1.4, fn: (k) => {
      q.s = lerp(s, 0.84, k);
    } }).then(() => {
      q.idle = 1;
      q.ph = i;
      q.pal = 1;
    });
  },
  bob: (q, y, n = 20, a = 0.26) => (k) => {
    q.p[1] = y + Math.abs(Math.sin(k * n)) * a;
    q.r[2] = Math.sin(k * n) * 0.1;
    if (Math.random() < 0.5) FX.puff([q.p[0] - 0.7, 0.05, 0.9], 1, { s: 0.7 });
  },
  copy: (q, o) => Stk.add(q.tex, Object.assign({ w: q.w, p: [...q.p], s: q.s }, o)),
  S: {
    // 数字：几就打几下
    async n(q, m, o) {
      const N = CNT[o.t] || 3, d = N > 6 ? 0.15 : 0.22;
      for (let i = 1; i <= N; i++) {
        const b = belly(), s = i % 2 ? -1 : 1, e = [b[0] - 0.5, b[1] + rand(-0.5, 0.8), 0.9];
        await moveTo(q, e, d * 0.6, { ez: "in" });
        popNum(i, [e[0] + 0.6, e[1] + 1.1, 1.2], "#ffe27a");
        Snd.play("tick", 0.9, note(i - 1));
        hurt({ p: e, soft: i < N, big: i === N, v: 0.55, quiet: i % 2 && i < N, clip: i === N ? CL.flip : s > 0 ? CL.poke : CL.pat });
        if (i < N) await moveTo(q, [e[0] - 1.4, clamp(e[1] + s * 0.8, 1, 3.6), 1.2], d * 0.5, { ez: "out" });
      }
      await G.wait(0.5);
    },
    // 冲：跑过去撞
    async c(q, m, o) {
      const y = 1, k = o.v % 4, x = mx();
      if (k === 0) {
        await moveTo(q, [-3.6, y, 0.9], 0.28);
        q.jv = -4;
        await G.wait(0.12);
        Snd.play("rumble", 0.5, 1.4);
        await moveTo(q, [x - 1.5, y, 0.8], 0.5, { ez: "in", fn: Arm.bob(q, y) });
        q.r[2] = 0;
        q.jv = -6;
        hurt({ big: 1, clip: CL.toss });
        await moveTo(q, [x - 2.6, y, 1], 0.35, { h: 0.7 });
        await G.wait(0.75);
        thump(1, mx());
      } else if (k === 1) {
        const p = topOf();
        await hop(q, [-0.7, y, 1], 1, 0.34);
        for (let i = 0; i < 3; i++) {
          await moveTo(q, [p[0], topOf()[1] + 0.72, 0.4], 0.34, { h: 1.6 });
          q.jv = -6;
          Snd.play("bounce", 1, 1 + i * 0.12);
          popNum(i + 1, [p[0] - 0.9, p[1] + 1, 1]);
          hurt({ soft: i < 2, v: 0.6, quiet: i === 1, clip: i < 2 ? CL.pat : CL.squash });
        }
        await hop(q, [x - 2.4, y, 1], 1.5, 0.45);
      } else if (k === 2) {
        const L = [q, ...[1, 2, 3].map((i) => Arm.copy(q, { p: [q.p[0] - 1.4 * i, y, 0.9], s: 0.8 }))];
        Snd.play("rumble", 0.7, 1.3);
        await Promise.all(L.map(async (z, i) => {
          await G.wait(i * 0.2);
          await moveTo(z, [x - 1, y, 0.7 + i * 0.12], 0.5, { ez: "in", fn: Arm.bob(z, y * 0.9, 22) });
          hurt({ soft: i < 3, big: i === 3, v: 0.6, quiet: i % 2, clip: i < 3 ? CL.poke : CL.flip });
          popNum(i + 1, [x - 0.8, 3.3 + i % 2 * 0.5, 1]);
          if (i) await moveTo(z, [x + 7, 1.4, -1], 0.6, { h: 1.6 }).then(() => {
            z.dead = 1;
          });
          else await moveTo(z, [x - 2.5, y, 1], 0.4, { h: 0.9 });
        }));
      } else {
        Snd.play("swish", 0.9, 1.3);
        m.lt = 0;
        const s = q.s;
        await G.tween(1.35, (z) => {
          const a = Math.PI + z * 6.283 * 3;
          q.p = [x + Math.cos(a) * 1.95, y + Math.abs(Math.sin(z * 34)) * 0.16, 0.2 + Math.sin(a) * 1.5];
          q.fx = Math.sin(a) > 0 ? 1 : -1;
          q.s = s;
          m.r.ry = z * 9;
          if (Math.random() < 0.5) FX.puff([q.p[0], 0.05, q.p[2]], 1, { s: 0.7 });
        }, "in");
        q.fx = 1;
        m.r.ry = 0;
        m.dizzy = 1;
        await moveTo(q, [x - 1.2, 1.3, 0.9], 0.16);
        hurt({ big: 1, clip: CL.flip });
        await moveTo(q, [x - 2.5, y, 1], 0.4, { h: 0.9 });
        await G.wait(0.4);
        m.dizzy = 0;
      }
    },
    // 逗：挠痒痒，笑得直打滚
    async k(q, m, o) {
      const x = mx();
      await hop(q, [x - 1.75, 1.15, 0.95], 1.2, 0.4);
      m.mt = 0.8;
      m.say("laugh", 1);
      m.play(CL.roll, { loop: true, dur: 9 });
      await G.tween(1.25, (k) => {
        q.r[2] = Math.sin(k * 30) * 0.3;
        q.p[0] = x - 1.7 + Math.sin(k * 30) * 0.2;
        if (Math.random() < 0.4) E.spawn({ p: [x + rand(-1, 0.6), rand(1, 3), 1.1], v: [rand(-1, 1), rand(0.8, 1.8), 0], img: pick([7, 2]), s: rand(0.1, 0.2), life: 0.8, c: pick([[1, 0.5, 0.7], [1, 0.85, 0.35], o.c.map((v) => v * 0.6 + 0.4)]), add: 0, vr: 3 });
      }, "lin");
      m.stop();
      m.mt = 0;
      q.r[2] = 0;
      await moveTo(q, [x - 1.1, 1.5, 1], 0.14);
      hurt({ big: 1, clip: CL.flip, c: [1, 0.6, 0.8] });
      await moveTo(q, [x - 2.5, 1.1, 1], 0.34, { h: 0.7 });
      await G.wait(0.3);
    },
    // 砸：变成巨大的，从天上掉下来
    async d(q, m, o) {
      const p = topOf(), k = o.v % 3, s = 2;
      await moveTo(q, [p[0] - 0.4, 8.8, 0.6], 0.42, { ez: "in", fn: (z) => {
        q.s = lerp(1.12, s, z);
      } });
      E.spawn({ p: [mx(), 0.05, 0.3], img: 0, s: 0.4, s2: 1.9, life: 0.7, c: [0.1, 0.05, 0.2], add: 0, a: 0.75, fade: () => 1 });
      m.gt = [0, 0.7];
      await G.wait(0.24);
      const n = k === 2 ? 3 : 1;
      for (let i = 0; i < n; i++) {
        const H = m.sp.h * 0.52 + s * 0.72;
        Snd.play("swish", 0.8, 0.6);
        if (i) {
          await moveTo(q, [mx(), H, 0.6], 0.42, { h: 2 });
        } else {
          q.p[0] = mx();
          await moveTo(q, [mx(), H, 0.6], 0.26, { ez: "in", spin: k === 1 ? 6.283 : 0 });
        }
        q.r[2] = 0;
        q.jv = -7;
        thump(1.6, mx());
        FX.ground(mx(), 0, o.c, 7, 0.8, 2);
        hurt({ big: i === n - 1, soft: i < n - 1, clip: CL.squash });
        if (n > 1) popNum(i + 1, [mx() - 1.3, 3.6, 1]);
      }
      await G.wait(0.55);
    },
    // 扔：转着飞出去，再转回来打第二下
    async t(q, m, o) {
      const h = G.hero;
      h.play(HA.push);
      Snd.play("swish", 0.9);
      await moveTo(q, belly().map((v, i) => i === 2 ? 0.9 : v), 0.32, { h: 0.9, spin: 9 });
      hurt({ clip: CL.poke });
      Snd.play("bounce", 0.8, 1.3);
      await moveTo(q, [mx() + 2.6, 3.6, -0.8], 0.34, { h: 0.5, spin: 9 });
      Snd.play("swish", 0.8, 1.3);
      const p = topOf();
      await moveTo(q, [p[0] + 0.2, p[1] + 0.3, 0.5], 0.3, { spin: 9, ez: "in" });
      hurt({ big: 1, clip: CL.squash });
      FX.stars(p, 14, { v: 6 });
      await moveTo(q, [-0.6, 1, 1.4], 0.42, { h: 1.6, spin: 9 });
      q.r[2] = 0;
      q.jv = -4;
    },
    // 照：发出一道光
    async b(q, m, o) {
      const c = o.c.map((v) => v * 0.75 + 0.25);
      await moveTo(q, [-1.5, 3.7, 0.7], 0.4, { h: 0.5 });
      const rays = W.beam([-1.5, 3.7, 0.2], 4.4, 1, c, 1, { a: 0 });
      G.tween(0.25, (k) => {
        rays.a = k * 0.75;
        q.s = 1.12 + 0.3 * k;
      });
      q.fn = (z) => {
        E.immediate.push({ p: [z.p[0], z.p[1], z.p[2] - 0.1], s: 2.1, c, a: 0.4 });
      };
      Snd.play("charge", 0.6, 1.3);
      await G.wait(0.3);
      Snd.play("beam", 1, 0.8);
      m.lt = 0.9;
      let n = 0;
      await G.tween(0.9, () => {
        const a = q.p, b = belly(), d = [0, 1, 2].map((i) => b[i] - a[i]);
        for (let i = 0; i < 4; i++) {
          const z = Math.random() * 0.4;
          E.spawn({ p: a.map((v, j) => v + d[j] * z), v: d.map((v) => v / 0.3), img: pick([0, 0, 1]), s: rand(0.16, 0.4), s2: 0.1, life: 0.3 * (1 - z), c: pick([c, [1, 1, 0.9]]), a: 0.9, fade: () => 1, vr: 5 });
        }
        if (++n % 10 === 0) {
          hurt({ soft: 1, v: 0.3, quiet: n % 20, clip: CL.poke, c, f: c });
        }
        E.env.pl = [...b, 0.1];
        E.env.plc = c.map((v) => v * 1.8);
      }, "lin");
      E.env.plc = [0, 0, 0];
      hurt({ big: 1, clip: CL.flip, c, f: c });
      G.tween(0.3, (k) => {
        rays.a = 0.75 * (1 - k);
      }).then(() => {
        rays.dead = 1;
      });
      q.fn = null;
      await G.wait(0.45);
    },
    // 雨：一下子掉下来好多个
    async r(q, m, o) {
      const N = 9;
      q.dead = 0;
      await moveTo(q, [mx(), 8.6, 0.4], 0.4, { ez: "in" });
      const L = Array.from({ length: N }, (_, i) => i === 0 ? q : Arm.copy(q, {}));
      await Promise.all(L.map(async (z, i) => {
        const last = i === N - 1, x = last ? mx() : mx() + rand(-1.5, 1.4), Z = rand(0.2, 1.3);
        z.p = [x + rand(-1, 1), 8.6, Z];
        z.s = last ? 1.25 : rand(0.52, 0.78);
        await G.wait(i * 0.105);
        const y = Math.abs(x - mx()) < 0.9 ? m.sp.h * 0.7 : 0.6;
        await moveTo(z, [x, y, Z], 0.3, { ez: "in", spin: rand(-4, 4) });
        Snd.play("bounce", 0.5, 1 + i * 0.06);
        hurt({ p: [x, y, 1], soft: !last, big: last, v: 0.4, quiet: i % 3, clip: last ? CL.squash : i % 2 ? CL.pat : CL.poke });
        await moveTo(z, [x + rand(-2, 2), 0.55, Z + 0.5], 0.34, { h: 1.1, spin: rand(-5, 5) });
        shrink(z, 0.25);
      }));
    },
    // 长：从地里冒出来，把怪兽顶上天
    async g(q, m, o) {
      const x = mx();
      await moveTo(q, [x, -1.6, 1], 0.34, { h: 1.4, ez: "in" });
      Snd.play("grow", 1);
      FX.ground(x, 0, [0.5, 1, 0.5], 5, 0.9, 2);
      Cam.shake(0.6);
      const L = [-1.5, 1.45, -0.8, 0.85].map((d, i) => {
        const z = Arm.copy(q, { p: [x + d, -0.9, i < 2 ? 0.9 : 1.5], s: i < 2 ? 0.8 : 0.6 });
        G.wait(0.05 * i).then(() => moveTo(z, [x + d, z.s * 0.92, z.p[2]], 0.3, { ez: "back" }));
        leaves([x + d, 0.6, 1.4], 4);
        return z;
      });
      q.s = 1.5;
      moveTo(q, [x, 1.3, 1.1], 0.34, { ez: "back" });
      m.mt = 0.9;
      m.say("hurt", 0.8);
      await lift(2.7, 0.36);
      m.play((t) => ({ idle: 0.4, rz: Math.sin(t * 12) * 0.14 }), { dur: 0.7 });
      await G.wait(0.55);
      shrink(q, 0.2);
      await fall(0.3);
      L.forEach((z) => shrink(z, 0.25));
      m.mt = 0;
      await G.wait(0.4);
    },
    // 浪：一大排冲过去
    async v(q, m, o) {
      const T = { w: [[10, 8], [[0.3, 0.66, 1], [0.55, 0.85, 1], [0.92, 0.98, 1]], "water"], h: [[9], [[1, 0.5, 0.1], [1, 0.75, 0.3]], "flame"], k: [[8, 6], [[0.75, 0.62, 0.45], [0.55, 0.45, 0.4]], "rumble"], a: [[4, 15], [[0.9, 0.97, 1], [0.6, 0.85, 0.5]], "wind"], f: [[2, 7], [[1, 0.85, 0.35], [1, 0.55, 0.75]], "swish"] }[o.tag], L = Array.from({ length: 6 }, (_, i) => i ? Arm.copy(q, {}) : q);
      Snd.play(T[2], 1, 0.9);
      let hit = 0;
      await G.tween(0.2, (k) => {
        q.s = 1.12 * (1 - k);
      });
      await G.tween(1.5, (k) => {
        L.forEach((z, i) => {
          const x = lerp(-9, 10, k) - i * 1.15;
          z.s = 0.82;
          z.p = [x, 1.1 + Math.sin(k * 15 - i * 0.9) * 0.45, 0.9 + i % 2 * 0.5];
          z.r[2] = Math.sin(k * 15 - i * 0.9) * 0.3;
        });
        const X = L[0].p[0];
        for (let i = 0; i < 6; i++) E.spawn({ p: [X - rand(-0.3, 5), rand(0.05, 1.3), rand(-0.4, 1.9)], v: [rand(4, 8), rand(0.6, 3.2), 0], g: o.tag === "a" ? 0 : 6, img: pick(T[0]), s: rand(0.1, 0.28), life: rand(0.35, 0.7), c: pick(T[1]), add: o.tag === "h" ? 0.7 : 0.1, rot: rand(6), vr: rand(-4, 4) });
        if (!hit && X > mx() - 1.5) {
          hit = 1;
          hurt({ big: 1, clip: CL.toss, c: T[1][0], f: T[1][0] });
          m.tween(T[1][0], 0.2).then(() => G.tween(1.1, (z) => {
            m.tn = [...T[1][0], 1 - z];
          }));
        }
      }, "lin");
      L.forEach((z) => {
        z.dead = 1;
      });
      await G.wait(0.45);
      thump(1, mx());
    },
    // 泼颜色：把怪兽染成这个颜色
    async p(q, m, o) {
      const c = o.c, rain = !HUES[o.t] && /[彩]/.test(o.t);
      await moveTo(q, belly().map((v, i) => i === 2 ? 1 : v + (i === 1 ? 0.4 : 0)), 0.36, { h: 1.2, spin: 6.283, ez: "in" });
      q.s = 0.01;
      q.dead = 1;
      Snd.play("splat", 1);
      Snd.play("water", 0.5, 1.4);
      const b = belly();
      for (let i = 0; i < 60; i++) {
        const a = rand(6.28), v = rand(1.5, 6), k = rain ? pick([[1, 0.2, 0.25], [1, 0.6, 0.1], [1, 0.85, 0.2], [0.3, 0.8, 0.35], [0.2, 0.55, 1], [0.65, 0.4, 1]]) : c;
        E.spawn({ p: [b[0], b[1] + 0.3, 1.1], v: [Math.cos(a) * v, Math.sin(a) * v + 1.4, rand(-0.5, 2)], g: 8, img: 8, s: rand(0.05, 0.26), life: rand(0.5, 1.1), c: k.map((z) => z * rand(0.85, 1)), add: 0 });
      }
      hurt({ big: 1, clip: CL.flip, c, f: c });
      await m.tween(c, 0.15);
      m.lt = 0;
      if (rain) await G.tween(1.4, (k) => {
        const a = k * 12;
        m.tn = [0.5 + 0.5 * Math.sin(a), 0.5 + 0.5 * Math.sin(a + 2.1), 0.5 + 0.5 * Math.sin(a + 4.2), 0.8];
      }, "lin");
      else await G.wait(1);
      m.say("hurt", 0.6);
      m.play(MA.shakeOff);
      await G.wait(0.3);
      G.tween(0.6, (k) => {
        m.tn = [...m.tn.slice(0, 3), 1 - k];
      });
      await G.wait(0.3);
    },
    // 绕：围着转，越转越快，一起撞上去
    async o(q, m, o) {
      const N = 5, L = Array.from({ length: N }, (_, i) => i ? Arm.copy(q, {}) : q), x = mx();
      m.lt = 0;
      Snd.play("swish", 0.7, 1.2);
      let a = Math.PI;
      await G.tween(1.5, ((k) => {
        a += 0.05 + k * 0.32;
        L.forEach((z, i) => {
          const b = a + i * 6.283 / N, R = lerp(2.6, 1.9, k) * Math.min(1, 0.3 + k * 3);
          z.s = 0.66;
          z.p = [x + Math.cos(b) * R, 1.75 + Math.sin(b * 2) * 0.25, 0.2 + Math.sin(b) * 1.5];
        });
        if (Math.random() < 0.3) FX.stars([x, 1.8, 0.6], 1);
      }), "lin");
      m.dizzy = 1;
      await Promise.all(L.map(async (z, i) => {
        await G.wait(i * 0.07);
        await moveTo(z, belly(), 0.16, { ez: "in" });
        hurt({ soft: i < N - 1, big: i === N - 1, v: 0.5, quiet: i % 2, clip: i < N - 1 ? CL.poke : CL.flip });
        if (i) z.dead = 1;
      }));
      await moveTo(q, [x - 2.5, 1, 1], 0.4, { h: 1.4 });
      m.dizzy = 0;
      await G.wait(0.3);
    },
    // 推：怪兽往字说的那个方向飞
    async x(q, m, o) {
      const d = DIRS[o.t] || [1, 0, 0], x = mx();
      await moveTo(q, [x - d[0] * 1.7 + (d[0] ? 0 : -1.5), 1.8 + (d[1] > 0 ? -0.8 : 0), 1.1], 0.36, { h: 0.8 });
      q.r[2] = 0;
      await G.wait(0.1);
      Snd.play("swish", 1, 0.8);
      m.say("hurt", 0.9);
      m.mt = 0.8;
      const D = 2.1;
      G.tween(0.4, (k) => {
        q.p[0] += d[0] * 0.09;
        q.p[1] += Math.max(0, d[1]) * 0.05;
      });
      await G.tween(0.42, (k) => {
        m.r.x = d[0] * D * k;
        m.pos[1] = Math.max(0, d[1]) * 2.4 * k;
        m.pos[2] = d[2] * k * 0.9;
        m.r.rz = -d[0] * k * 0.5;
      }, "out");
      thump(1, mx() + d[0] * D);
      hurt({ soft: 1, clip: null });
      await G.wait(0.18);
      await G.tween(0.3, (k) => {
        m.r.x = d[0] * D * (1 - k);
        m.pos[1] = Math.max(0, d[1]) * 2.4 * (1 - k);
        m.pos[2] = d[2] * (1 - k) * 0.9;
        m.r.rz = -d[0] * (1 - k) * 0.5;
      }, "in");
      m.r.x = m.r.rz = 0;
      m.pos[1] = m.pos[2] = 0;
      m.mt = 0;
      thump(1.3, x);
      hurt({ big: 1, clip: CL.squash });
      await G.wait(0.5);
    },
    // 变：把怪兽变高、变矮、变长
    async z(q, m, o) {
      const [sx, sy] = SHAPE[o.t] || [1.5, 0.45];
      await moveTo(q, [mx(), m.sp.h + 0.8, 0.5], 0.36, { h: 0.8 });
      FX.ring(belly(), 3.4, o.c);
      Snd.play(sy > 1 ? "grow" : "shrinkS", 0.9);
      m.say("laugh", 0.5);
      m.play([[0, {}], [0.3, { sx, sy }, "back"], [0.95, { sx: sx * 1.03, sy: sy * 0.97 }]], { hold: true });
      await G.tween(1, (k) => {
        q.p[1] = m.sp.h * Math.max(0.5, lerp(1, sy, Math.min(1, k * 3))) + 0.8;
        q.r[2] = Math.sin(k * 14) * 0.12;
      }, "lin");
      Snd.play("swish", 1, 1.2);
      await moveTo(q, belly().map((v, i) => i === 2 ? 1 : v * (i === 1 ? Math.min(1, sy + 0.2) : 1)), 0.15, { ez: "in" });
      Snd.play("boing", 1);
      m.stop();
      hurt({ big: 1, clip: [[0, { sx, sy }], [0.12, { sx: 2 - Math.min(1.6, sx), sy: 2 - Math.min(1.6, sy) }, "out"], [0.26, { sx: 1.15, sy: 0.88, rz: -0.2 }], [0.42, { sx: 0.94, sy: 1.06 }], [0.7, {}]] });
      await moveTo(q, [mx() - 2.4, 1, 1.2], 0.4, { h: 1.2 });
      await G.wait(0.4);
    },
    // 砍：刷刷刷三下
    async s(q, m, o) {
      const b = belly(), P = [[[-1.5, 1.2], [1.2, -0.9]], [[1.4, 1.1], [-1.3, -0.8]], [[-1.7, 0], [1.6, 0.1]]];
      for (let i = 0; i < 3; i++) {
        const [u, v] = P[i];
        await moveTo(q, [b[0] + u[0], b[1] + u[1], 1.3], 0.14, { fn: () => {
          q.r[2] = 0;
        } });
        Snd.play("swish", 1, 1.1 + i * 0.15);
        await moveTo(q, [b[0] + v[0], b[1] + v[1], 1.3], 0.11, { fn: (k) => {
          for (let j = 0; j < 2; j++) E.spawn({ p: [...q.p], v: [0, 0, 0], img: 0, s: 0.34, s2: 0.05, life: 0.3, c: o.c.map((z) => z * 0.5 + 0.5), a: 0.9 });
        } });
        claws(b);
        popNum(i + 1, [b[0] - 0.8, b[1] + 1.3, 1.2]);
        hurt({ soft: i < 2, big: i === 2, v: 0.7, quiet: i === 1, clip: i < 2 ? CL.poke : CL.flip });
        await G.wait(0.1);
      }
      await moveTo(q, [b[0] - 2.5, 1.1, 1.2], 0.34, { h: 0.7 });
      await G.wait(0.3);
    },
    // 飞：从天上俯冲
    async y(q, m, o) {
      const x = mx();
      if (o.v % 2) {
        const p = topOf();
        await moveTo(q, [p[0], p[1] + 0.75, 0.3], 0.5, { h: 1.4 });
        m.mt = 1;
        m.say("hurt", 0.7);
        m.play((t) => ({ idle: 0.3, rz: Math.sin(t * 7) * 0.2 }), { dur: 1.4 });
        const off = G.on(() => {
          q.p = [mx(), topOf()[1] + 0.72, 0.3];
          q.r[2] = Math.sin(G.time * 18) * 0.16;
        });
        await lift(3, 0.85);
        await G.wait(0.2);
        off();
        m.stop();
        moveTo(q, [x - 2.4, 3.2, 0.8], 0.5);
        await fall(0.34);
        m.mt = 0;
      } else for (let i = 0; i < 2; i++) {
        await moveTo(q, [i ? 7 : -5, 5.4, -0.4], 0.45, { h: 0.6, fn: () => {
          q.r[2] = i ? -0.3 : 0.3;
        } });
        q.fx = i ? -1 : 1;
        Snd.play("swish", 1, 1.3);
        await moveTo(q, [x, 2, 0.9], 0.36, { ez: "in", fn: () => {
          if (Math.random() < 0.7) streaks(q.p[0] - 1, q.p[0] + 2, q.p[1] - 0.3, q.p[1] + 0.3, 1);
        } });
        hurt({ big: i, soft: !i, clip: i ? CL.flip : CL.pokeR });
      }
      q.fx = 1;
      q.r[2] = 0;
      await moveTo(q, [x - 2.6, 1.4, 1], 0.4, { h: 1.2 });
      await G.wait(0.3);
    },
    // 电
    async l(q, m, o) {
      await moveTo(q, [mx() - 0.4, 5, 0.2], 0.4, { h: 0.6 });
      q.fn = (z) => {
        E.immediate.push({ p: [z.p[0], z.p[1], z.p[2] - 0.1], s: 2 + Math.random() * 0.5, c: [1, 0.9, 0.45], a: 0.5 });
      };
      Snd.play("charge", 0.6, 1.6);
      await G.wait(0.25);
      for (let i = 0; i < 3; i++) {
        q.jv = -4;
        await zapLine();
        hurt({ soft: i < 2, big: i === 2, v: 0.7, clip: i < 2 ? CL.pat : CL.flip });
        await G.wait(0.24);
      }
      q.fn = null;
      await G.wait(0.4);
    },
    // 音乐：怪兽忍不住跳起舞来
    async m(q, m, o) {
      await moveTo(q, [-0.6, 1.5, 1.1], 0.36, { h: 0.8 });
      m.play(MA.dance, { loop: true, dur: 9 });
      m.say("joy", 0.7);
      for (let i = 0; i < 5; i++) {
        q.jv = -4;
        Snd.play("tick", 1, note([0, 2, 4, 2, 7][i]));
        Snd.play("bounce", 0.3, 1 + i * 0.1);
        FX.ring([q.p[0], q.p[1], 1.2], 2.6, o.c.map((v) => v * 0.6 + 0.4), 0.5);
        for (let j = 0; j < 3; j++) E.spawn({ p: [q.p[0] + 0.4, q.p[1] + rand(-0.3, 0.5), 1.2], v: [rand(4.5, 6.5), rand(-0.4, 1), 0], img: 12, s: rand(0.16, 0.28), life: 0.62, c: pick([o.c.map((v) => v * 0.5 + 0.5), [1, 0.9, 0.5], [0.7, 0.95, 1]]), add: 0, vr: rand(-2, 2) });
        await G.wait(0.24);
      }
      m.stop();
      m.dizzy = 1;
      Snd.play("drums", 0.8, 1.3);
      hurt({ big: 1, clip: CL.slip });
      await G.wait(1.1);
      m.dizzy = 0;
    },
    // 心情：怪兽跟着睡着、大哭、冒火、发抖
    async e(q, m, o) {
      const k = mood(o.t), h = G.hero;
      await moveTo(q, [mx() - 0.1, m.sp.h + 1.15, 0.4], 0.42, { h: 0.7 });
      FX.ring(q.p, 2.2, o.c);
      const off = G.on(() => {
        q.r[2] = Math.sin(G.time * 3) * 0.1;
      });
      if (k === "sleep") {
        m.sleep = 1;
        m.at_ = -0.1;
        Snd.play("snore", 0.8);
        await G.wait(1.4);
        await new Promise((ok) => h.play(HA.dash, { at: [[0.28, ok]] }));
        m.sleep = 0;
      } else if (k === "cry") {
        m.lt = 0.7;
        m.say("sad", 1);
        await G.tween(1.3, () => {
          for (const s of [-1, 1]) E.spawn({ p: [mx() + s * 0.4, m.sp.h * 0.72, 1.1], v: [s * rand(0.6, 1.6), rand(0.8, 2), rand(0, 0.6)], g: 7, img: 10, s: rand(0.06, 0.13), life: 0.8, c: [0.5, 0.8, 1], add: 0.1 });
        }, "lin");
      } else if (k === "hot") {
        m.at_ = 0.6;
        m.say("mad", 1);
        m.tween([1, 0.12, 0.06], 0.5);
        Snd.play("sizzle", 0.8);
        await G.tween(1.2, () => {
          const p = topOf();
          if (Math.random() < 0.5) steam(p, 1, 1);
          E.spawn({ p: [p[0] + rand(-0.3, 0.3), p[1], 0.3], v: [rand(-1, 1), rand(2, 4), 0], img: 9, s: rand(0.12, 0.28), life: 0.5, c: [1, 0.5, 0.12], add: 0.8 });
        }, "lin");
        G.tween(0.5, (z) => {
          m.tn = [1, 0.12, 0.06, 1 - z];
        });
      } else if (k === "scare") {
        m.lt = 0;
        m.lot = 0;
        m.mt = 0.7;
        m.say("hurt", 1);
        m.play((t) => ({ x: Math.sin(t * 60) * 0.07, sy: 0.94, sx: 1.04 }), { loop: true, dur: 9 });
        await G.wait(1.1);
        m.stop();
        m.mt = 0;
      } else {
        m.play(MA.think);
        await G.tween(1.1, () => {
          if (Math.random() < 0.12) E.spawn({ p: [mx() + rand(-0.8, 0.8), m.sp.h + 0.2, 0.8], v: [rand(-0.3, 0.3), 0.9, 0], img: 3, s: rand(0.1, 0.24), life: 1, c: o.c.map((v) => v * 0.5 + 0.5), a: 0.9 });
        }, "lin");
      }
      off();
      q.r[2] = 0;
      h.act = null;
      await moveTo(q, [mx(), topOf()[1] + 0.3, 0.5], 0.18, { ez: "in" });
      hurt({ big: 1, clip: CL.squash });
      await G.wait(0.6);
    }
  }
};
