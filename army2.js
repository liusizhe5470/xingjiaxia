"use strict";
const CROWD = { x: 0.22, z: 1.3, w: 4.6, h: 2.3 };
const Crowd = {
  split: (n, loose) => loose || n < 10 ? [0, n] : [n / 10 | 0, n % 10],
  /* 几堆小兵怎么站：挑一个行数，让每一个都尽量大。L 是 [几个十，几个一] */
  place(L) {
    let B = null;
    for (let R2 = 1; R2 < 5; R2++) {
      const W_2 = L.map(([t, o]) => Math.ceil(t / R2) * 2.6 + (t && o ? 0.2 : 0) + Math.ceil(o / R2)), w2 = W_2.reduce((a, b) => a + b, 0) + 0.7 * (L.length - 1), h = Math.max(...L.map(([t, o]) => Math.max(Math.min(R2, t) * 1.42, Math.min(R2, o) * 1.04))), s2 = Math.min(1.45, CROWD.w / (1.14 * w2), CROWD.h / h), v = s2 * [1, 1.32, 0.92, 0.76][R2 - 1];
      if (!B || v > B.v) B = { R: R2, W_: W_2, w: w2, s: s2, v };
    }
    const { R, W_, w, s } = B, c = 1.14 * s, U = [];
    let x = CROWD.x - w * c / 2;
    L.forEach(([t, o], g) => {
      const T = Math.ceil(t / R) * 2.6 * c;
      for (let i = 0; i < t; i++) U.push({ g, ten: 1, n: 10, x: x + ((i / R | 0) + 0.5) * 2.6 * c, y: i % R * 1.42 * s, s });
      const r = Math.ceil(o / R), x1 = x + T + (t && o ? 0.2 * c : 0);
      for (let i = 0; i < o; i++) {
        const j = i / r | 0, m = Math.min(r, o - j * r);
        U.push({ g, n: 1, x: x1 + ((r - m) / 2 + i % r + 0.5) * c, y: j * 1.04 * s, s });
      }
      x += (W_[g] + 0.7) * c;
    });
    return U;
  },
  // 一个一个从大怪兽身边跳过来
  async enter(k, U, gap = 0.07) {
    const m = G.mon, T = U.some((u) => u.ten) ? await Pic.tex("t_" + k) : null, lite = U.filter((u) => !u.ten).length > 5;
    m.at_ = 0.5;
    m.play(MA.lift);
    m.mt = 0.8;
    m.say("call", 0.8);
    G.wait(0.5).then(() => {
      m.mt = 0;
    });
    await Promise.all(U.map(async (u, i) => {
      await G.wait(i * gap);
      if (u.ten) {
        const q = u.q = Stk.add(T, { p: [m.pos[0], 1.5, 0.5], s: 0.01, keep: 1, nosh: 1 });
        q.w = T.asp;
        const h = 2.6 * 1.14 * u.s / T.asp / 2;
        await G.tween(0.42, (z) => {
          q.s = h * Math.min(1, z * 1.6);
          q.p = [lerp(m.pos[0], u.x, z), lerp(1.5, u.y + h, z) + Math.sin(z * Math.PI) * 1.2, lerp(0.5, CROWD.z + u.y * 0.02, z)];
          q.r[2] = (1 - z) * -1.5;
        }, "lin");
        q.r[2] = 0;
        q.jv = -4;
        q.keep = 1;
        Snd.play("bounce", 0.5, 0.8 + i % 5 * 0.08);
        FX.puff([u.x, 0.05, CROWD.z + 0.2], 4, { s: 0.6 });
      } else {
        u.q = Army.add(k, { s: 0.01, lite });
        await Army.hop(u.q, u.x, CROWD.z + i % 2 * 0.06, u.s, { quiet: i % 3, d: 0.42, h: 1.2 });
        u.q.pos[1] = u.y;
      }
    }));
    m.play(MA.throw_);
  },
  at: (u) => u.ten ? [u.q.p[0], u.q.p[1] + 0.1, u.q.p[2] + 0.25] : u.q.front,
  // 跑掉的：转身就跑，留下一阵烟
  async flee(U) {
    Snd.play("squeak", 0.8, 1.3);
    await Promise.all(U.map(async (u, i) => {
      await G.wait(i * 0.06);
      u.gone = 1;
      const q = u.q;
      if (u.ten) {
        const x = q.p[0];
        await G.tween(0.5, (k) => {
          q.p[0] = x + k * k * 7;
          q.r[2] = Math.sin(k * 30) * 0.06;
        }, "lin");
        q.dead = 1;
      } else {
        q.ry = 1.1;
        q.walk = 26;
        const x = q.pos[0], y = q.pos[1];
        await G.tween(0.55, (k) => {
          q.pos[0] = x + k * k * 7;
          q.pos[1] = y * Math.max(0, 1 - k * 3);
          if (Math.random() < 0.4) FX.puff([q.pos[0], 0.05, 1.2], 1, { s: 0.6 });
        }, "lin");
        Army.gone(q);
      }
    }));
  },
  // 倒下、爬起来
  async down(U) {
    await Promise.all(U.map((u) => u.ten ? G.tween(0.2, (k) => {
      u.q.a = 1 - 0.65 * k;
    }) : G.tween(0.2, (k) => {
      u.q.sy = 1 - 0.62 * k;
      u.q.sx = 1 + 0.2 * k;
      u.q.lt = 1;
    })));
  },
  async up(U) {
    await Promise.all(U.map((u) => u.ten ? G.tween(0.25, (k) => {
      u.q.a = 0.35 + 0.65 * k;
    }) : G.tween(0.3, (k) => {
      u.q.sy = 0.38 + 0.62 * k;
      u.q.sx = 1.2 - 0.2 * k;
      u.q.lt = 0.2;
    }, "back")));
  },
  // 头上写号码，帮他数
  tags(U) {
    let n = 0;
    const L = U.map((u) => {
      n += u.n;
      const e = el("b", "cnt3", String(n)), f = Fl.add(e, { s: 0, bx: 0, by: 0 });
      f.fn = () => {
        const p = E.project(u.ten ? [u.q.p[0], u.q.p[1] + u.q.s * 0.4, u.q.p[2]] : u.q.at(0, 0.75, 0.4));
        f.x = p[0] / E.w;
        f.y = p[1] / E.h;
      };
      G.tween(0.25, (k) => {
        f.s = k;
      }, "back");
      return f;
    });
    return () => L.forEach((f) => {
      f.dead = 1;
    });
  },
  drop(U) {
    U.forEach((u) => {
      if (u.q) {
        if (u.ten) u.q.dead = 1;
        else Army.gone(u.q);
      }
    });
  }
};
Object.assign(Fight, {
  /* 牌子上写着算式 */
  sum(t) {
    const k = kind(t), b = el("div", k === "num" ? "fear n qm" : "chg eq qz sm3" + (k === "pat" ? " pat" : ""));
    if (k === "num") b.append(el("b", "", "?"));
    else b.append(qEq(t));
    const f = Fl.add(b, { x: 0.52, y: E.asp < 1 ? 0.28 : 0.235, s: 0, bx: 0, by: 4e-3 });
    G.tween(0.35, (z) => {
      f.s = z;
    }, "back");
    return f;
  },
  tiles(t, pic) {
    let T = optTiles(t);
    const k = Fight.mercy(), id = ansId(t), D = k ? shuffle(T.filter((b) => b._v !== id)).slice(k > 1 ? 1 : Math.max(1, T.length - 2)) : [];
    T = T.filter((b) => !D.includes(b));
    if (pic) T.forEach((b) => b.append(picEl(pic, "am")));
    return T;
  },
  fill(f, t) {
    const q = f.el.querySelector(".q");
    if (q) {
      q.textContent = val(t);
      f.el.classList.add("ok");
    }
  },
  async ma(t, sh) {
    const k = kind(t);
    if (sh) return Fight.guard(t);
    if (k === "clk") return Fight.lull(t);
    if (k === "shp") return Fight.hole(t);
    return Fight.squad(t);
  },
  /* 几个小兵，几样东西 */
  async squad(t) {
    const F = Fight, k = kind(t), M = nums(t), o = ops(t), R = WAR[t], N = val(t), A = ammoOf(t), pic = A[2], m = G.mon, h = G.hero, buy = k === "buy";
    settle();
    m.at_ = 0.5;
    await Gear.cheer();
    await Gear.teach("ma", t);
    Cam.to(BAT, 0.5);
    const nt = F.notes(), tex = Pic.tex(pic);
    let G0, run = 0;
    const loose = k === "sub" && M[0] < 20 && M[0] % 10 < M[1] || k === "tri" && M[0] < 20 && o[0] === "-" && M[0] % 10 < M[1] || (k === "ten" || k === "gap") && M[1] < 19;
    if (k === "num") G0 = [M[0]];
    else if (k === "add") G0 = M.slice(0, 2);
    else if (k === "sub") {
      G0 = [M[0]];
      run = M[1];
    } else if (k === "tri") {
      G0 = o[0] === "-" ? [M[0]] : o[1] === "-" ? [M[0], M[1]] : M.slice(0, 3);
      run = o[0] === "-" ? M[1] + M[2] : o[1] === "-" ? M[2] : 0;
    } else if (k === "ten" || k === "gap") G0 = [M[1]];
    else if (k === "mul") G0 = Array(M[0]).fill(M[1]);
    else if (k === "div") G0 = Array(M[1]).fill(N);
    else if (k === "pat") G0 = [1, 1, 1, 1];
    else G0 = [1];
    const U = Crowd.place(G0.map((n) => Crowd.split(n, loose)));
    if (buy) U[0].x = 1.25;
    const W0 = U.map((u) => ({ x: u.x }));
    let T = F.tiles(t, pic), cut = null;
    const f = F.sum(t), right0 = () => T.find((b) => b._v === ansId(t));
    say([...nt, "g_" + R.k]);
    const groups = G0.map((_, g) => U.filter((u) => u.g === g));
    for (const [g, L] of groups.entries()) {
      if (g) await G.wait(0.12);
      await Crowd.enter(R.k, L, Math.min(0.09, 0.7 / L.length));
    }
    await hush(1.6);
    const ask = (r) => say(r ? ["b_hardn", "y" + t] : R.line || "R" + t);
    let plates = null, bag = null, goods = null;
    if (k === "pat") plates = F.plates(U, M);
    if (k === "ten" || k === "gap") bag = await F.bag(M[0], await tex);
    if (buy) goods = await F.goods(t);
    ask();
    if (run) {
      await G.wait(1.5);
      const L = [];
      let left = run;
      for (const u of [...U].reverse()) if (left >= u.n && !u.gone) {
        L.push(u);
        left -= u.n;
      }
      if (o[0] === "-" && k === "tri") {
        const a = [];
        let z = M[1];
        for (const u of L) if (z >= u.n) {
          a.push(u);
          z -= u.n;
        }
        await Crowd.flee(a);
        await G.wait(0.7);
        await Crowd.flee(L.filter((u) => !a.includes(u)));
      } else await Crowd.flee(L);
    }
    const V = U.filter((u) => !u.gone);
    Tray.set(...T);
    Snd.play("card", 0.5, 1.4);
    let miss = 0, late = 0, aid = false, x0 = 0;
    const shift = (d) => V.forEach((u, i) => {
      const x = W0[U.indexOf(u)].x - d;
      if (u.ten) u.q.p[0] = x;
      else u.q.pos[0] = x;
    });
    for (; ; ) {
      const lim = F.time(t) * (1 + late);
      let p = 0, off = null;
      const go = lim > 1e3 ? null : new Promise((ok) => {
        off = G.on((dt) => {
          if (Voice.on) {
            V.forEach((u) => {
              if (!u.ten) u.q.walk = 0;
            });
            return;
          }
          p += dt / lim;
          x0 = 1.05 * Math.min(1, p);
          shift(x0);
          V.forEach((u) => {
            if (!u.ten) u.q.walk = 7 + 5 * p;
            else u.q.r[2] = Math.sin(G.time * 9) * 0.03;
          });
          if (p >= 1) {
            off();
            off = null;
            ok();
          }
        });
      });
      const { c, q, help } = await F.pick(T, { late: go, wait: 11 * Gear.slow("ma", t), idle: (n) => {
        aid = true;
        if (!cut && k !== "pat" && !buy) cut = Crowd.tags(k === "div" ? V.filter((u) => u.g === 0) : k === "ten" || k === "gap" ? V.slice(M[0]) : V);
        if (n > 1 || miss > 1) Hand.at(right0());
        ask(1);
      } });
      if (off) off();
      Voice.stop();
      Hand.off();
      V.forEach((u) => {
        if (!u.ten) u.q.walk = 0;
        else u.q.r[2] = 0;
      });
      if (c && c === right0()) {
        const cr = F.crit(q, miss + late, aid || help);
        if (!miss) Learn.mark("ma", t, showT(t), 0, aid || help ? 0 : 1);
        c.classList.add("win");
        F.fill(f, t);
        Snd.play("ok", 0.8);
        await G.wait(0.22);
        Tray.off();
        if (cut) cut();
        if (cr) {
          UI.banner("暴击！", 0.9);
          Snd.play("power", 0.9, 1.1);
        }
        say("x" + t in LINES && k !== "div" ? "x" + t : "n" + N);
        if (plates) plates(N);
        if (goods) await goods.pay();
        await F.pelt(V, R.k, await tex, { bag, from: M[0], n: N, goods, cr });
        f.dead = 1;
        if (cr) await F.giant(goods ? goods.L[0].tex : await tex);
        await F.good(cr ? 2 : 1);
        if (miss) F.again(t);
        await hush(2);
        await G.wait(0.2);
        tidy();
        return false;
      }
      Tray.off();
      if (c) {
        if (!miss++) Learn.mark("ma", t, showT(t), 1);
        F.miss++;
        c.classList.add("no");
        Snd.play("no", 0.7);
        if (!F.wrong.includes(t)) F.wrong.push(t);
        m.say("laugh", 0.8);
        const v = +c._v;
        if (buy || k === "pat" || k === "div") await F.dud2(await tex, V[0]);
        else if (v < N) {
          let z2 = v, D = [];
          for (const u of V) if (z2 >= u.n && D.length < 8) {
            D.push(u);
            z2 -= u.n;
          }
          if (D.length) {
            await F.toss(D.slice(0, 5), await tex);
            await Crowd.down(D);
          }
        } else await F.heap(Math.min(6, v - N + 1), await tex);
        T.splice(T.indexOf(c), 1);
        c.remove();
      } else {
        late++;
        Snd.play("horn", 0.4, 0.7);
      }
      Cam.to(WIDE, 0.3);
      const z = V.find((u) => !u.ten && u.q.sy > 0.8) || V.find((u) => !u.ten);
      if (z) {
        const q2 = z.q, a = [...q2.pos], s0 = q2.s;
        await HIT[R.k](q2);
        q2.pos = a;
        q2.s = s0;
        q2.ry = -1;
      } else {
        G.hero.play(HA.brace, { dur: 0.6 });
        const S_ = V[0].q, x = S_.p[0];
        await G.tween(0.25, (n) => {
          S_.p[0] = lerp(x, G.hero.pos[0] + 1.1, n);
        }, "in");
        oof(1.3);
        red();
        Snd.play("hit", 0.8, 0.8);
        await G.tween(0.35, (n) => {
          S_.p[0] = lerp(G.hero.pos[0] + 1.1, x, n);
        });
      }
      if (!F.once.has("ow")) {
        F.once.add("ow");
        say("ow");
      }
      const dead = await F.ouch(F.pain2(miss + late));
      if (dead) {
        f.dead = 1;
        if (cut) cut();
        if (plates) plates();
        if (goods) goods.off();
        Crowd.drop(V.filter((u) => u.ten));
        return true;
      }
      await Crowd.up(V.filter((u) => u.ten ? u.q.a < 1 : u.q.sy < 0.8));
      const d0 = x0;
      await G.tween(0.35, (n) => {
        x0 = d0 * (1 - n);
        shift(x0);
      });
      await hush(1.4);
      Cam.to(BAT, 0.5);
      if (!cut && k !== "pat" && !buy) {
        cut = Crowd.tags(k === "div" ? V.filter((u) => u.g === 0) : k === "ten" || k === "gap" ? V.slice(M[0]) : V);
        aid = true;
      }
      Tray.on();
      if (T.length === 1 || miss > 1 || late > 1) {
        Hand.at(right0());
        aid = true;
      }
      if (F.note.length) await say(F.note.splice(0));
      ask(1);
    }
  },
  // 扔过去：一个对一个，扔到第几个，头上就跳出几
  async pelt(V, k, tex, o) {
    const h = G.hero, m = G.mon;
    let n = o.bag ? o.from : 0;
    const own = o.bag ? o.bag.L : [], full = V.length < 5, d = clamp(1.5 / V.length, 0.08, 0.26);
    Cam.to(WIDE, 0.4);
    h.play(HA.power, { hold: true });
    let cnt = 0;
    const W_ = [];
    if (o.goods) {
      o.goods.off();
      const u = V[0], L = o.goods.L;
      for (const [i, q] of L.entries()) {
        q.keep = 0;
        h.play(i % 2 ? HA.jabL : HA.jabR);
        Snd.play("swish", 0.8, 1 + i * 0.1);
        await moveTo(q, Crowd.at(u), 0.28, { h: 0.9, spin: 9, ez: "in" });
        FX.flash(q.p, 2);
        FX.stars(q.p, 9);
        Snd.play("hit", 0.9, 1 + i * 0.1);
        u.q.bump(7);
        u.q.lt = 0.8;
        Cam.shake(0.5);
        shrink(q, 0.15);
        await G.wait(0.1);
      }
      u.gone = 1;
      await Army.fling(u.q);
      hurt({ big: 1, clip: pick([CL.flip, CL.toss]) });
      h.stop();
      await G.wait(0.3);
      return;
    }
    for (const [i, u] of V.entries()) {
      const src = own[i], a = src ? [...src.p] : h.at("wrR", 0, 0.2, 0.3), q = src || Stk.add(tex, { p: a, s: 0.3 * Math.max(0.7, u.s) * (u.ten ? 1.7 : 1), nosh: 1 });
      q.fn = null;
      if (!src && i % 3 === 0) h.play(i % 2 ? HA.jabL : HA.jabR);
      Snd.play("swish", 0.45, 1.1 + i % 5 * 0.06);
      cnt += u.n;
      const c = cnt;
      W_.push(moveTo(q, Crowd.at(u), 0.24, { h: 0.7, spin: 6.283, ez: "in" }).then(async () => {
        FX.flash(q.p, 1.3);
        FX.stars(q.p, 5, { s: 0.7 });
        popNum(c, [q.p[0], q.p[1] + 0.5, 1.8], "#ffe27a");
        Snd.play("tick", 0.9, note(Math.min(11, i)));
        shrink(q, 0.15);
        u.gone = 1;
        if (u.ten) {
          const s = u.q, b = m.sp.belly(m), p0 = [...s.p];
          s.keep = 0;
          s.jv = -5;
          await G.wait(0.2);
          await G.tween(0.34, (z) => {
            s.p = [lerp(p0[0], b[0], z), lerp(p0[1], b[1], z) + Math.sin(z * Math.PI) * 0.9, 1];
            s.r[2] = -z * 8;
          }, "in");
          s.dead = 1;
          FX.stars(b, 10);
        } else {
          if (full) await OUT[k](u.q);
          else {
            u.q.lt = 0.1;
            u.q.at_ = -0.5;
            u.q.bump(5);
            await G.wait(0.16);
          }
          await Army.fling(u.q, { d: 0.32 });
        }
        hurt({ soft: i < V.length - 1, big: i === V.length - 1, quiet: i % 2, v: 0.7, clip: i === V.length - 1 ? pick([CL.flip, CL.toss, CL.squash]) : i % 2 ? CL.poke : CL.pat });
      }));
      await G.wait(d);
    }
    await Promise.all(W_);
    own.slice(V.length).forEach((q) => shrink(q));
    h.stop();
    void n;
    await G.wait(0.3);
  },
  // 暴击：手里的东西合成一个巨大的，砸在大怪兽头上
  async giant(tex) {
    const m = G.mon, h = G.hero, q = Stk.add(tex, { p: [h.pos[0] + 1.4, 3.6, 0.9], s: 0.01, nosh: 1 });
    h.play(HA.cast);
    Snd.play("magic", 0.9, 0.9);
    FX.ring(q.p, 2.4, [1, 0.85, 0.4], 0.4);
    await pop(q, 1.15, 0.25);
    h.play(HA.push);
    await Arm.S.d(q, m, { t: "x", v: 0, c: [1, 0.8, 0.4] });
    m.stop();
    m.scale = m.sp.scale;
    if (!q.dead) shrink(q, 0.2);
    h.stop();
  },
  async toss(L, tex) {
    const h = G.hero;
    h.play(HA.push);
    await Promise.all(L.map(async (u, i) => {
      await G.wait(i * 0.07);
      const q = Stk.add(tex, { p: h.at("wrR", 0, 0.2, 0.3), s: 0.3, nosh: 1 });
      await moveTo(q, Crowd.at(u), 0.22, { h: 0.6, spin: 5 });
      Snd.play("hit", 0.4, 1.3);
      shrink(q, 0.15);
    }));
  },
  // 拿多了：一堆东西掉下来，砸在自己头上
  async heap(n, tex) {
    const h = G.hero;
    Snd.play("swish", 0.8, 0.7);
    await Promise.all(Array.from({ length: n }, async (_, i) => {
      await G.wait(i * 0.08);
      const q = Stk.add(tex, { p: [h.pos[0] + rand(-0.5, 0.5), 6.2, 0.6], s: 0.42, nosh: 1 });
      await moveTo(q, [q.p[0], 3.5, 0.6], 0.26, { ez: "in" });
      Snd.play("bounce", 0.8, 0.8 + i * 0.1);
      h.bump(-3);
      await moveTo(q, [q.p[0] + rand(-1.6, 1.6), 0.4, 1.4], 0.4, { h: 0.9, spin: rand(-6, 6) });
      shrink(q, 0.2);
    }));
  },
  async dud2(tex, u) {
    const h = G.hero, q = Stk.add(tex, { p: h.at("chest", 0.5, 0.9, 1), s: 0.01, nosh: 1 });
    h.play(HA.push);
    await pop(q, 0.6, 0.14);
    await moveTo(q, Crowd.at(u), 0.24, { h: 0.4, spin: 5 });
    Snd.play("boing", 1);
    if (!u.ten) u.q.bump(6);
    moveTo(q, [-0.6, 0.5, 1.9], 0.5, { h: 1.7, spin: -9 }).then(() => shrink(q, 0.25));
    await G.wait(0.2);
  },
  // 已经有几个了：先摆在星甲侠头顶
  async bag(n, tex) {
    const h = G.hero, L = [];
    for (let i = 0; i < n; i++) {
      const c = i % 5, r = i / 5 | 0, q = Stk.add(tex, { p: [h.pos[0] - 1.02 + c * 0.5, 0.34 + r * 0.5, 1.75], s: 0.01, nosh: 1, keep: 1 });
      pop(q, 0.26, 0.2);
      Snd.play("tick", 0.7, note(i));
      L.push(q);
      await G.wait(0.07);
    }
    return { L };
  },
  // 找规律：排头的举着牌子，写着这一排有几个，最后一排还不知道
  plates(U, M) {
    const L = U.map((u, i) => {
      const e = el("b", "cnt3 pl3" + (i > 2 ? " q3" : ""), i > 2 ? "?" : String(M[i])), f = Fl.add(e, { s: 0, bx: 0, by: 0 });
      f.fn = () => {
        if (!u.q) return;
        const p = E.project(u.q.vis === false ? [u.x, 1.6, 1.4] : u.q.at(0, 1.05, 0.3));
        f.x = p[0] / E.w;
        f.y = p[1] / E.h - 0.02;
      };
      if (i > 2) u.q.tn = [0.1, 0.06, 0.25, 0.9];
      G.wait(i * 0.16).then(() => {
        Snd.play("tick", 0.8, note(i * 2));
        G.tween(0.25, (k) => {
          f.s = k;
        }, "back");
      });
      return f;
    });
    return (v) => {
      if (v === void 0) {
        L.forEach((f) => {
          f.dead = 1;
        });
        return;
      }
      L[3].el.textContent = v;
      L[3].el.classList.remove("q3");
      U[3].q.tn = [0, 0, 0, 0];
      G.wait(0.6).then(() => L.forEach((f) => {
        f.dead = 1;
      }));
    };
  },
  // 买东西：两样武器挂着价钱；找零钱是一样武器、一个钱包
  async goods(t) {
    const M = nums(t), mi = t.includes("-"), P = shuffle(["a_hammer", "a_dart", "d_bomb", "d_sling", "d_swords"]).slice(0, mi ? 1 : 2), h = G.hero, L = [], F_ = [];
    for (const [i, n] of P.entries()) {
      const x = mi ? -1 : -1.55 + i * 1.3, q = Stk.add(await Pic.tex(n), { p: [x, 2.05, 1.5], s: 0.01, nosh: 1, keep: 1 });
      pop(q, 0.58, 0.25);
      Snd.play("pop", 0.8, 1 + i * 0.1);
      const e = el("b", "cnt3 yu3", (mi ? M[1] : M[i]) + "元"), f = Fl.add(e, { s: 0, bx: 0, by: 0 });
      f.fn = () => {
        const p = E.project([q.p[0], q.p[1] - 0.92, 1.6]);
        f.x = p[0] / E.w;
        f.y = p[1] / E.h;
      };
      G.tween(0.25, (k) => {
        f.s = k;
      }, "back");
      L.push(q);
      F_.push(f);
      await G.wait(0.15);
    }
    return { L, off() {
      F_.forEach((f) => {
        f.dead = 1;
      });
    }, async pay() {
      const c = await Pic.tex("d_coin");
      for (let i = 0; i < 4; i++) {
        const q = Stk.add(c, { p: h.at("wrR", 0, 0.2, 0.3), s: 0.22, nosh: 1 });
        moveTo(q, [...L[i % L.length].p], 0.26, { h: 0.5, spin: 8 }).then(() => {
          q.dead = 1;
          Snd.play("clank", 0.5, 1.6);
          FX.stars(q.p, 3, { s: 0.5 });
        });
        await G.wait(0.07);
      }
      await G.wait(0.24);
      L.forEach((q) => {
        q.jv = -4;
        FX.flash(q.p, 1.6, [1, 0.85, 0.4]);
      });
    } };
  },
  /* 一到几点，瞌睡虫就睡着了 */
  async lull(t) {
    const F = Fight, m = G.mon, h = G.hero, R = WAR[t];
    settle();
    m.at_ = 0.5;
    await Gear.cheer();
    await Gear.teach("ma", t);
    Cam.to(WIDE, 0.4);
    say([...F.notes(), "g_ke"]);
    const Q = await Army.call("ke", 1), z = Q[0];
    z.lt = 0.1;
    Cam.to(BAT, 0.6);
    return F.one(t, Q, Army.spots(1), async (cr) => {
      const q = Stk.add(await maTex(t), { p: h.at("chest", 0.5, 1, 1), s: 0.01, nosh: 1 });
      h.play(HA.cast);
      Snd.play("magic", 0.8, 1.2);
      await pop(q, 0.8, 0.24);
      await moveTo(q, [z.pos[0], 3.3, 1.3], 0.35, { h: 0.5 });
      q.jv = -4;
      const n = Math.min(3, Math.ceil(nums(t)[0] / 4) + 1);
      for (let i = 0; i < n; i++) {
        Snd.play("ok", 0.9, 0.62);
        Snd.play("tick", 0.8, 0.7);
        FX.ring([z.pos[0], 3.3, 1.4], 1.9, [1, 0.85, 0.4], 0.5);
        q.r[2] = 0.16 * (i % 2 ? -1 : 1);
        await G.wait(0.24);
      }
      q.r[2] = 0;
      z.lt = 1;
      z.at_ = -0.3;
      z.rz = 0;
      Snd.play("snore", 1);
      for (let i = 0; i < 4; i++) E.spawn({ p: z.at(0.2, 0.9, 0.4), v: [0.3, 0.8, 0], img: 13, s: 0.14, s2: 0.42, life: 1.2, t: -i * 0.16, c: [0.85, 0.92, 1], add: 0, fade: (k) => k < 0.2 ? k * 5 : 1 - k * k });
      await G.tween(0.5, (k) => {
        z.rz = -1.45 * k;
        z.y = -0.12 * k;
      }, "in");
      m.lt = 0.75;
      shrink(q, 0.25);
      await G.wait(0.4);
      await Army.fling(z, { d: 0.5, spin: 11, h: 0.3 });
      hurt({ big: 1, clip: pick([CL.flip, CL.toss]) });
      m.lt = 0.8;
      if (cr) await F.giant(await Pic.tex("a_bell"));
      await G.wait(0.3);
    });
  },
  /* 盾牌上有个洞，正好放进这个图形 */
  async hole(t) {
    const F = Fight, m = G.mon, h = G.hero, n = String(t).slice(1);
    settle();
    m.at_ = 0.5;
    await Gear.cheer();
    await Gear.teach("ma", t);
    Cam.to(WIDE, 0.4);
    say([...F.notes(), "g_xiang"]);
    const Q = await Army.call("xiang", 1), z = Q[0], HO = SPATH[n] ? '<path d="'.concat(SPATH[n], '" fill="#120a30" stroke="#5a2d10" stroke-width="7" stroke-linejoin="round"/><path d="').concat(SPATH[n], '" fill="none" stroke="#ffd98a" stroke-width="2.5" stroke-linejoin="round" transform="translate(0 3)" opacity=".7"/>') : '<g opacity=".92">'.concat(shapeIn(n, "#2a1c52").replace(/#fff/g, "#ffd98a"), "</g>"), key = "#hole" + t, S = Stk.add(await svgTex(key, "0 0 200 200", '<circle cx="100" cy="104" r="92" fill="#5a2d10"/><circle cx="100" cy="98" r="92" fill="#ffc53d"/><circle cx="100" cy="98" r="80" fill="#a8602a"/><path d="M100 18V178M60 28V168M140 28V168" stroke="#8a4a1c" stroke-width="4"/>'.concat([0, 1, 2, 3, 4, 5].map((i) => '<circle cx="'.concat(100 + 86 * Math.sin(i * 1.047), '" cy="').concat(98 - 86 * Math.cos(i * 1.047), '" r="5" fill="#fff2c4"/>')).join(""), '<g transform="translate(55 51) scale(.9)">').concat(HO, "</g>"), 512), { p: [z.pos[0] - 0.75, 1.25, 2.1], s: 0.01, nosh: 1, keep: 1 });
    S.fn = (q) => {
      q.p[0] = z.pos[0] - 0.75;
    };
    pop(S, 1.02, 0.3);
    Snd.play("clank", 0.8, 0.8);
    Cam.to(BAT, 0.6);
    return F.one(t, Q, Army.spots(1), async (cr) => {
      const q = Stk.add(await maTex(t), { p: h.at("chest", 0.5, 1, 1), s: 0.01, nosh: 1 });
      h.play(HA.push);
      Snd.play("magic", 0.8, 1.2);
      await pop(q, 0.7, 0.2);
      Snd.play("swish", 1, 1.1);
      S.fn = null;
      await moveTo(q, [S.p[0], S.p[1] + 0.02, S.p[2] + 0.1], 0.28, { ez: "in", fn: (k) => {
        q.s = lerp(0.7, 0.47, k);
      } });
      Snd.play("clank", 1, 1.2);
      FX.flash(q.p, 2.4);
      FX.ring(q.p, 2.4, [1, 0.85, 0.4], 0.4);
      S.jv = -4;
      await G.wait(0.18);
      shards(S.p, 26, [[0.66, 0.38, 0.16], [1, 0.77, 0.24], [0.45, 0.22, 0.08]]);
      Snd.play("crack", 1);
      S.dead = q.dead = 1;
      await OUT.xiang(z);
      await Army.fling(z);
      hurt({ big: 1, clip: pick([CL.flip, CL.toss]) });
      if (cr) await F.giant(await maTex(t));
      await G.wait(0.25);
    }, () => shrink(S, 0.2));
  },
  // 只来一个小兵的题（钟点、图形）：挑对了怎么赢，交给 win
  async one(t, Q, P, win, end) {
    const F = Fight, R = WAR[t], m = G.mon, z = Q[0];
    let T = F.tiles(t), miss = 0, late = 0, aid = false;
    const f = F.sum(t), right = T.find((b) => b._v === ansId(t));
    Tray.set(...T);
    Snd.play("card", 0.5, 1.4);
    await hush(2);
    const ask = (r) => say(r ? ["x_no", "y" + t] : "R" + t);
    ask();
    for (; ; ) {
      const { c, q, help } = await F.pick(T, { Q, T: F.time(t) * (1 + late), wait: 10 * Gear.slow("ma", t), idle: (n) => {
        if (n > 1 || miss > 1) {
          Hand.at(right);
          aid = true;
        }
        say("y" + t);
      } });
      Voice.stop();
      if (c === right) {
        const cr = F.crit(q, miss + late, aid || help);
        if (!miss) Learn.mark("ma", t, showT(t), 0, aid || help ? 0 : 1);
        c.classList.add("win");
        Snd.play("ok", 0.8);
        await G.wait(0.2);
        Tray.off();
        f.dead = 1;
        if (cr) {
          UI.banner("暴击！", 0.9);
          Snd.play("power", 0.9, 1.1);
        }
        say("x" + t);
        Cam.to(WIDE, 0.4);
        await win(cr);
        await F.good(cr ? 2 : 1);
        if (miss) F.again(t);
        await hush(2);
        tidy();
        return false;
      }
      Tray.off();
      if (c) {
        if (!miss++) Learn.mark("ma", t, showT(t), 1);
        F.miss++;
        c.classList.add("no");
        Snd.play("no", 0.7);
        if (!F.wrong.includes(t)) F.wrong.push(t);
        m.say("laugh", 0.8);
        const d = Stk.add(await maTex(c._v), { p: G.hero.at("chest", 0.5, 1, 1), s: 0.01, nosh: 1 });
        G.hero.play(HA.push);
        await pop(d, 0.6, 0.14);
        await moveTo(d, [z.pos[0] - 0.75, 1.3, 2.3], 0.24, { h: 0.4 });
        Snd.play("clank", 0.9, 0.7);
        Snd.play("boing", 0.9);
        z.bump(6);
        moveTo(d, [-0.6, 0.5, 1.9], 0.5, { h: 1.7, spin: -9 }).then(() => shrink(d, 0.25));
        T.splice(T.indexOf(c), 1);
        c.remove();
      } else {
        late++;
        Snd.play("horn", 0.4, 0.7);
      }
      Cam.to(WIDE, 0.3);
      await HIT[R.k](z);
      if (!F.once.has("ow")) {
        F.once.add("ow");
        say("ow");
      }
      if (await F.ouch(F.pain2(miss + late))) {
        f.dead = 1;
        end && end();
        return true;
      }
      await Army.back(Q, P);
      await hush(1.4);
      Cam.to(BAT, 0.5);
      Tray.on();
      if (T.length === 1 || miss > 1 || late > 1) {
        Hand.at(right);
        aid = true;
      }
      if (F.note.length) await say(F.note.splice(0));
      ask(1);
    }
  }
});
