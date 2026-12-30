"use strict";
const kingIt = (L) => [0, 1, 2].map((j) => chIt(L.w, L.cp - 2 + j));
Object.assign(Fight, {
  /* 分成几组：一组里没有两个答案一样、意思一样的 */
  parts(w, T, n) {
    const G_ = [];
    for (const t of T) {
      const g = G_.find((g2) => g2.length < n && !g2.some((x) => w === "ma" ? ansId(x) === ansId(t) : clash(w, x, t)));
      if (g) g.push(t);
      else G_.push([t]);
    }
    const z = G_[G_.length - 1];
    if (z && z.length < 3 && G_.length > 1) for (const g of G_.slice(0, -1).reverse()) {
      while (z.length < 3 && g.length > 3) {
        const i = g.findIndex((t) => !z.some((x) => w === "ma" ? ansId(x) === ansId(t) : clash(w, x, t)));
        if (i < 0) break;
        z.push(g.splice(i, 1)[0]);
      }
      if (z.length > 2) break;
    }
    return G_.filter((g) => g.length > 1);
  },
  // 下面的牌子：喇叭、图（数字岛是算式）。点一下再听一遍
  goal() {
    const g = el("button", "goal ask2"), p = el("span", "gp");
    g.append(icon("i-say", "gs"), p);
    tap(g, () => g._say && g._say());
    Tray.set(g);
    return { g, async ask(t) {
      const { w } = Fight;
      p.innerHTML = "";
      g._t = null;
      g._say = () => say(findL(w, t));
      Fight.last = t;
      say(findL(w, t));
      await heard(1.5);
      p.append(clue(w, t));
      g._t = t;
    }, off() {
      Tray.off();
    } };
  },
  /* 等他点哪一块。L 是 [{b, t}]，点对了返回它；点错了交给 bad，bad 说输了就停 */
  async hunt(L, t, ask, bad) {
    const F = Fight, { w } = F, key = (x) => w === "ma" ? ansId(x) : x;
    let miss = 0, aid = false, t0 = 0;
    for (; ; ) {
      const c = await new Promise((ok) => {
        let idle = 0, rep = 0, done = false;
        const off = G.on((dt) => {
          if (!Voice.on) t0 += dt;
          idle += dt;
          if (idle > (miss ? 3 : (w === "ma" ? 10 : 6) * Gear.slow(w, t)) && !Hand.fn) {
            const x = L.find((q) => !q.off && key(q.t) === key(t));
            if (x) {
              if (!miss) aid = true;
              Hand.at(() => ctr(x.b));
            }
          }
          if (idle > 10) {
            idle = 4;
            if (rep++ < 3) ask();
          }
        });
        L.forEach((q) => {
          q.b._go = () => {
            if (done || q.off) return;
            done = true;
            off();
            Hand.off();
            ok(q);
          };
        });
      });
      if (key(c.t) === key(t)) {
        F.sign(t);
        Learn.mark(w, t, w === "ma" ? showT(t) : t, miss, aid ? 0 : 1);
        return { c, miss, quick: !miss && !aid && t0 < F.fast(t) };
      }
      miss++;
      F.miss++;
      if (!F.wrong.includes(t)) F.wrong.push(t);
      c.b.classList.remove("no");
      void c.b.offsetWidth;
      c.b.classList.add("no");
      Snd.play("no", 0.7);
      Voice.stop();
      G.mon.say("laugh", 0.8);
      if (await bad(c)) return { dead: true };
      c.b.classList.remove("no");
      ask();
    }
  },
  /* ---------- 小兵排队：每个小兵举着一块牌子，写着它怕的东西；数字岛写着答案 ---------- */
  async wave(T, o = {}) {
    const F = Fight, { w } = F, m = G.mon, h = G.hero, ma = w === "ma";
    settle();
    m.at_ = 0.5;
    Cam.to(BAT, 0.5);
    say([...F.notes(), F.once.has("wave") ? "wave2" : ma ? "wave_m" : "wave"]);
    F.once.add("wave");
    const S = shuffle(T), n = S.length, s = n > 4 ? 1.1 : n > 3 ? 1.34 : 1.5, dx = n > 4 ? 1.12 : n > 3 ? 1.36 : 1.7;
    m.play(MA.lift);
    m.say("call", 0.9);
    const L = await Promise.all(S.map(async (t, i) => {
      await G.wait(i * 0.13);
      const q = Army.add(WAR[t].k, { s: 0.01 }), b = el("button", "sgn " + w);
      b.append(face(w, t));
      const x = SPOT.x - 0.35 + (i - (n - 1) / 2) * dx;
      await Army.hop(q, x, 1.35 - i % 2 * 0.25, s, { quiet: i % 2 });
      const f = Fl.add(b, { s: 0, bx: 0, by: 0 });
      f.fn = () => {
        const p = E.project(q.at(0, 1.05, 0.2));
        f.x = p[0] / E.w;
        f.y = p[1] / E.h - (E.asp < 1 ? 0.035 : 0.07);
      };
      Snd.play("pop", 0.7, 0.9 + i * 0.1);
      G.tween(0.25, (k2) => {
        f.s = 0.8 * k2;
      }, "back");
      const e = { t, q, b, f, x };
      tap(b, () => e.b._go && e.b._go());
      return e;
    }));
    m.play(MA.throw_);
    const gl = F.goal();
    await hush(3);
    const Q = shuffle(T);
    let k = 0, all = 0;
    for (; Q.length; ) {
      const t = Q.shift();
      await gl.ask(t);
      const r = await F.hunt(L, t, () => say(findL(w, t)), async (e2) => {
        const a = [...e2.q.pos];
        await HIT[e2.q.k](e2.q);
        e2.q.pos = a;
        e2.q.ry = -1;
        if (!F.once.has("ow")) {
          F.once.add("ow");
          say("ow");
        }
        const d = await F.ouch(F.pain());
        if (!d) {
          all++;
          await hush(1.2);
          if (F.note.length) await say(F.note.splice(0));
        }
        return d;
      });
      if (r.dead) {
        gl.off();
        L.forEach((e2) => {
          if (!e2.off) e2.f.dead = 1;
        });
        return [t, ...Q];
      }
      const e = r.c;
      e.off = 1;
      e.b.classList.add("yes");
      Snd.play("ok", 0.8, 1 + k * 0.1);
      if (!ma) say(named(w, t));
      else say("x" + t in LINES && kind(t) !== "div" ? "x" + t : "n" + valT(t));
      G.wait(0.2).then(() => G.tween(0.2, (z) => {
        e.f.s = 0.8 * (1 - z);
      })).then(() => {
        e.f.dead = 1;
      });
      await F.zap(t, e.q);
      k++;
      if (k === Math.ceil(T.length / 2)) await F.hit(1);
      if (Q.length) await hush(ma ? 1.8 : 1);
    }
    gl.off();
    if (!all) {
      UI.banner("全打中！", 1.1);
      Snd.play("yay", 0.8);
      await F.heal(1);
    }
    await F.hit(1);
    await G.wait(0.3);
    tidy();
    return null;
  },
  // 上面亮出要找的图
  goalUp(t) {
    const b = el("div", "fear v noq");
    b.append(clue(Fight.w, t));
    const f = Fl.add(b, { x: E.asp < 1 ? 0.27 : 0.3, y: E.asp < 1 ? 0.3 : 0.275, s: 0, bx: 2e-3, by: 6e-3 });
    G.tween(0.3, (k) => {
      f.s = 0.92 * k;
    }, "back");
    return f;
  },
  // 快快的一下：东西飞过去，小兵弹回大怪兽身上
  async zap(t, z) {
    const { w } = Fight, h = G.hero, a = h.at("wrR", 0, 0.2, 0.3), q = w === "ma" ? Stk.add(isN(t) && kind(t) !== "buy" ? await Pic.tex(ammoOf(t)[2]) : await maTex(isN(t) ? "@star" : t), { p: a, s: 0.5, nosh: 1 }) : await Arm.mk(w, t, { p: a, s: 0.5, nosh: 1 });
    h.play(Math.random() < 0.5 ? HA.jabL : HA.jabR);
    Snd.play("swish", 0.9, 1.2);
    await moveTo(q, z.front, 0.22, { h: 0.6, ez: "in", spin: q.tx ? 0 : 6.283 });
    FX.flash(z.front, 2);
    FX.stars(z.front, 8);
    shrink(q, 0.15);
    await OUT[z.k](z);
    await Army.fling(z, { d: 0.28 });
    hurt({ soft: 1, v: 0.8, clip: pick([CL.poke, CL.pat]) });
  },
  /* ---------- 盔甲：身上一块一块的铁板，写着字；听到哪个，打掉哪一块 ---------- */
  async armor(T) {
    const F = Fight, { w } = F, m = G.mon, h = G.hero, ma = w === "ma", n = T.length;
    settle();
    m.at_ = 0.6;
    Cam.to(BAT, 0.5);
    m.play(MA.roar, { at: [[0.3, () => {
      m.mt = 1;
      m.say("mad", 1.1);
      Cam.shake(0.8);
    }], [1.2, () => {
      m.mt = 0;
    }]] });
    say([...F.notes(), ma ? "armor_m" : "armor"]);
    const wd = w === "en" && T.some((t) => t.length > 4), X = wd ? 2.75 : 1.95, col = n > 4 ? 3 : 2, row = Math.ceil(n / col), at_ = (i) => {
      const r = i / col | 0, c = i % col, m_ = r === row - 1 ? n - r * col : col;
      return [(c - (m_ - 1) / 2) * X, ((row - 1) / 2 - r) * 1.66];
    }, L = [], [X0, Y0] = m.sp.plate;
    let shx = 0;
    const fit = () => {
      const y = m.pos[1] + Y0, x = m.pos[0] + X0 + (Math.min(col, n) - 1) / 2 * X, a = E.project([x, y, 0.2]), b = E.project([x + 1, y, 0.2]), hw = Math.max(...L.map((e) => e.b.offsetWidth)) * 0.48, o = a[0] + hw - E.w * 0.985;
      shx = o > 0 ? o / Math.max(1, b[0] - a[0]) : 0;
    };
    for (const [i, t] of shuffle(T).entries()) {
      const [dx, dy] = at_(i), b = el("button", "sgn plt9 " + w);
      b.append(face(w, t));
      const f = Fl.add(b, { s: 0, bx: 0, by: 0 }), e = { t, b, f };
      e.at = () => [m.pos[0] + m.r.x + X0 + dx - shx, m.pos[1] + m.r.y + Y0 + dy, 0.2];
      f.fn = () => {
        if (e.fly) return;
        if (!i) fit();
        const p = E.project(e.at());
        f.x = p[0] / E.w;
        f.y = p[1] / E.h;
        f.r = m.r.rz;
      };
      tap(b, () => e.b._go && e.b._go());
      L.push(e);
      Snd.play("clank", 0.8, 0.8 + i * 0.08);
      FX.sparks(e.at(), 8);
      G.tween(0.22, (z) => {
        f.s = 1.8 - 0.85 * z;
        f.el.style.opacity = z;
      }, "in");
      m.bump(2);
      Cam.shake(0.35);
      await G.wait(0.14);
    }
    const gl = F.goal();
    await hush(3);
    const Q = shuffle(T);
    let k = 0, all = 0;
    for (; Q.length; ) {
      const t = Q.shift();
      await gl.ask(t);
      const r = await F.hunt(L, t, () => say(findL(w, t)), async (e2) => {
        const p2 = e2.at(), q = await bolt(h.at("wrR", 0, -0.2, 0.2), p2, 0.2, { s: 0.3 });
        void q;
        Snd.play("clank", 1, 0.7);
        FX.sparks(p2, 12);
        L.forEach((z) => {
          if (!z.off) z.b.style.visibility = "hidden";
        });
        await kStrike();
        if (!F.once.has("ow")) {
          F.once.add("ow");
          say("ow");
        }
        const d = await F.ouch(F.pain());
        L.forEach((z) => {
          if (!z.off) z.b.style.visibility = "";
        });
        if (!d) {
          all++;
          await hush(1.2);
          if (F.note.length) await say(F.note.splice(0));
        }
        return d;
      });
      if (r.dead) {
        gl.off();
        L.forEach((e2) => {
          if (!e2.off) G.tween(0.3, (z) => {
            e2.f.s = 0.95 * (1 - z);
          }).then(() => {
            e2.f.dead = 1;
          });
        });
        return [t, ...Q];
      }
      const e = r.c, p = e.at();
      e.off = 1;
      e.b.classList.add("yes");
      Snd.play("ok", 0.8, 1 + k * 0.08);
      if (!ma) say(named(w, t));
      else say("x" + t in LINES && kind(t) !== "div" ? "x" + t : "n" + valT(t));
      h.play(k % 2 ? HA.jabL : HA.jabR);
      await bolt(h.at("wrR", 0, -0.2, 0.2), p, 0.2, { s: 0.45, arc: 0.5 });
      FX.flash(p, 2.4);
      shards(p, 18, [[0.75, 0.8, 0.92], [1, 0.85, 0.4], [0.5, 0.55, 0.7]]);
      Snd.play("clank", 1, 1.1);
      Snd.play("crack", 0.8, 1.1);
      hurt({ p, soft: 1, v: 0.7, clip: k % 2 ? CL.poke : CL.pat });
      e.fly = 1;
      const y = e.f.y, x = e.f.x, s = k % 2 ? 1 : -1;
      G.tween(0.55, (z) => {
        e.f.x = x + s * z * 0.16;
        e.f.y = y - Math.sin(z * 2.4) * 0.18 + z * z * 0.5;
        e.f.r = s * z * 5;
        e.f.s = 0.95 - z * 0.5;
      }, "lin").then(() => {
        e.f.dead = 1;
      });
      k++;
      if (k === Math.ceil(n / 2)) await F.hit(1);
      await G.wait(0.25);
      if (Q.length) await hush(ma ? 1.8 : 1);
    }
    gl.off();
    if (!all) {
      UI.banner("盔甲全碎啦！", 1.1);
      Snd.play("yay", 0.8);
      await F.heal(1);
    }
    hurt({ big: 1, clip: CL.flip });
    await F.hit(1);
    await G.wait(0.6);
    tidy();
    return null;
  },
  /* ---------- 光线对决：两道光顶在一起。答对，把光推过去；答错，被顶回来 ---------- */
  async beam(T) {
    const F = Fight, { w } = F, m = G.mon, h = G.hero, ma = w === "ma", n = T.length;
    settle();
    m.at_ = 0.6;
    Cam.to(BAT, 0.5);
    say([...F.notes(), "beam"]);
    UI.banner("光线对决！", 1.4);
    h.play(HA.power, { hold: true });
    G.tween(0.5, (k2) => {
      h.charge = k2;
    });
    m.play(MA.roar, { hold: true, at: [[0.3, () => {
      m.mt = 1;
      m.say("mad", 1.1);
    }]] });
    Snd.play("charge", 1, 0.8);
    await G.wait(0.7);
    G.dim = 0.55;
    let k = 0.42, to = 0.42, hot = 0, t1 = 0, mid = null;
    const RB = [];
    const step = 0.6 / n;
    h.play(HA.push, { hold: true });
    Snd.play("beam", 1, 0.8);
    Snd.play("big", 0.7, 1.2);
    const A = () => [h.pos[0] + 1.1, 2.15, 0.7], B = () => {
      const p = m.sp.mouth(m);
      return m.sp.king ? [p[0] - 0.2, Math.min(5.4, p[1]), Math.min(0.6, p[2] + 0.3)] : [p[0] - 0.3, Math.max(1.6, Math.min(3.2, p[1])), 0.9];
    }, off = G.on((dt) => {
      t1 += dt;
      k = damp(k, to, 5, dt);
      hot = Math.max(0, hot - dt);
      const a = A(), b = B(), c = [0, 1, 2].map((i) => lerp(a[i], b[i], k)), z = 0.5 + 0.5 * Math.sin(t1 * 50), j = Math.sin(t1 * 33) * 0.05;
      m.mt = 1;
      mid = c;
      for (const [p0, C, hh] of [[a, [0.25, 0.65, 1], hot], [b, [1, 0.28, 0.16], 0]]) {
        const N = 16;
        for (let i = 0; i < N; i++) {
          const u = (i + t1 * 9 % 1) / N, q = [0, 1, 2].map((x) => lerp(p0[x], c[x], u));
          q[1] += j;
          E.immediate.push({ p: q, s: (0.74 + 0.12 * z + hh * 0.5) * (0.85 + 0.3 * u), c: C, a: 0.75 });
          E.immediate.push({ p: q, s: 0.3 + 0.05 * z + hh * 0.25, c: C.map((v) => v * 0.35 + 0.65), a: 0.95 });
        }
      }
      E.immediate.push({ p: c, s: 1.5 + 0.35 * z + hot, c: [1, 0.95, 0.8], a: 0.95 });
      E.immediate.push({ p: c, s: 2.6 + 0.5 * z, c: [1, 0.7, 0.35], a: 0.4 });
      for (let i = 0; i < 2; i++) E.spawn({ p: [...c], v: [rand(-4, 4), rand(-3, 4.5), rand(0, 3)], g: 5, img: pick([0, 1, 5]), s: rand(0.05, 0.15), life: rand(0.25, 0.5), c: pick([[1, 0.9, 0.5], [0.6, 0.9, 1], [1, 0.5, 0.3]]) });
      E.env.pl = [...c, 0.1];
      E.env.plc = [2.2, 1.6, 1];
      if (Math.random() < 0.2) Cam.shake(0.12);
    });
    if (VX.ok) for (const [pal, src] of [["w", A], ["h", B]]) for (let i = 0; i < 3; i++) RB.push(VX.rib({ n: 26, life: 1e4, pal, wet: pal === "w" ? 1 : 0, sd: i * 2.1, k: 2, sp: 4, a: 1, w: (u) => (i ? 0.22 : 0.55) * (0.7 + 0.3 * Math.sin(u * 3.1)), f: (u, s) => {
      const p = src(), c = mid || p, r = i ? 0.34 : 0, a = u * 10 - s * 16 + i * 3.1;
      return [lerp(p[0], c[0], u), lerp(p[1], c[1], u) + Math.cos(a) * r, lerp(p[2], c[2], u) + Math.sin(a) * r];
    }, fade: (k2) => Math.min(1, k2 * 4e4) }));
    const end = () => {
      off();
      RB.forEach((z) => {
        z.life = z.t + 0.2;
        z.fade = (k2) => Math.min(1, (1 - k2) * 4);
      });
      E.env.plc = [0, 0, 0];
      h.charge = 0;
      h.stop();
      m.stop();
      m.mt = 0;
      G.dim = 1;
    };
    await hush(2.4);
    const Q = shuffle(T);
    let done = 0, dead = false, left = null;
    const lim = F.time(T[0]);
    for (; Q.length; ) {
      const t = F.last = Q.shift(), id = ma ? ansId(t) : t, C = ma ? F.tiles(t) : F.opts(t, Math.min(4, F.many(t))).map((x) => weaponEl(w, x)), right = C.find((b) => b._v === id), f = ma ? F.sum(t) : F.goalUp(t);
      if (ma && E.asp >= 1) {
        f.x = 0.29;
        f.y = 0.255;
      }
      if (ma) Tray.set(...C);
      else {
        const bx = el("div", "hnd n" + C.length);
        bx.append(...C);
        Tray.set(bx);
      }
      const ask = () => say(findL(w, t));
      ask();
      let miss = 0;
      for (; ; ) {
        const push = G.on((dt) => {
          if (!Voice.on && lim < 1e3) to = Math.max(0.12, to - dt * 0.3 / lim);
        }), { c, q, help } = await F.pick(C, { wait: (ma ? 10 : 7) * Gear.slow(w, t), idle: (z) => {
          if (z > 1 || miss > 1) Hand.at(right);
          ask();
        } });
        push();
        Voice.stop();
        if (c === right) {
          F.sign(t);
          if (!miss) Learn.mark(w, t, ma ? showT(t) : t, 0, help ? 0 : 1);
          c.classList.add("win");
          if (ma) F.fill(f, t);
          Snd.play("ok", 0.8, 1 + done * 0.05);
          Snd.play("power", 0.7, 1 + done * 0.05);
          if (!ma) say(named(w, t));
          hot = 1;
          done++;
          to = Math.min(0.42 + step * done + (F.crit(q, miss, help) ? 0.04 : 0), 0.98);
          h.bump(-2);
          Cam.shake(0.5);
          await G.wait(0.35);
          if (done % Math.max(1, Math.round(n / 3)) === 0) await F.hit(1, { quiet: 1 });
          Tray.off();
          f.dead = 1;
          if (miss) F.again(t);
          await G.wait(0.2);
          await hush(0.9);
          break;
        }
        if (!miss++) Learn.mark(w, t, ma ? showT(t) : t, 1);
        F.miss++;
        if (!F.wrong.includes(t)) F.wrong.push(t);
        c.classList.add("no");
        Snd.play("no", 0.7);
        m.say("laugh", 0.8);
        to = Math.max(0.1, to - 0.22);
        Cam.shake(0.8);
        C.splice(C.indexOf(c), 1);
        G.wait(0.3).then(() => c.remove());
        await G.wait(0.45);
        red(0.6);
        oof(0.6);
        G.wait(0.5).then(() => {
          if (G.phase === "battle" && !dead) h.play(HA.push, { hold: true });
        });
        dead = await F.ouch(F.pain2(miss));
        if (dead) break;
        if (C.length === 1 || miss > 1) Hand.at(right);
        await say([...F.note.splice(0), "x_no"], { min: 0.5 });
        ask();
      }
      if (dead) {
        Tray.off();
        f.dead = 1;
        left = [t, ...Q];
        break;
      }
    }
    if (dead) {
      to = 0;
      await G.wait(0.4);
      end();
      red(0.9);
      Cam.shake(1.4);
      FX.flash(h.at("chest", 0, 0.2, 0.5), 3);
      return left;
    }
    to = 1.05;
    await G.wait(0.45);
    end();
    UI.white(0.6, 0.5);
    hurt({ big: 1, clip: MA.blown });
    Snd.play("ko", 1);
    for (let i = 0; i < 3; i++) FX.ring(m.sp.belly(m), 3 + i, [0.6, 0.9, 1], 0.4 + i * 0.1);
    await F.hit(1, { quiet: 1 });
    await G.wait(1.1);
    m.stop();
    m.r.x = 0;
    tidy();
    return null;
  },
  /* ---------- 大魔王 ---------- */
  // 大魔王站好：天一直是黑的，时不时打个闪
  stage(m) {
    m.small = 0;
    m.dark = 0;
    m.pos = kHome(m);
    m.ry = -0.72;
    G.storm = 0.56;
    G.night = 0.8;
    G.pow = 0.35;
    kVeil(2);
    Fight.aura();
    Snd.music("king");
  },
  async rise() {
    const m = G.mon, h = G.hero;
    Cam.to(WIDE, 0.6);
    m.at_ = 0.9;
    h.play(HA.brace);
    m.play(MA.roar, { at: [[0.42, () => {
      m.mt = 1;
      m.say("mad", 1.2);
      Cam.shake(1.5);
      FX.ring(m.sp.mouth(m), 6, m.sp.shc[0], 0.6);
    }], [1.6, () => {
      m.mt = 0;
    }]] });
    UI.banner("大魔王关！", 1.6);
    await G.wait(1.5);
    await say("king2", { min: 1.4 });
    m.at_ = 0.7;
    h.stop();
  },
  // 大魔王脚下一直烧着一圈黑红的火
  fury: 0,
  aura() {
    if (Fight.fo) Fight.fo();
    let t = 0, z = 4, g = 6;
    Fight.fury = 1;
    Fight.fo = G.on((dt) => {
      const m = G.mon;
      if (!m.sp.king || m.good || m.small || !m.vis) return;
      t += dt;
      const f = Fight.fury, c = m.sp.shc[0], q = m.pos;
      if (t > 0.05) {
        t = 0;
        for (let i = 0; i <= f; i++) {
          const a = rand(6.283), r = 2.5;
          E.spawn({ p: [q[0] + Math.cos(a) * r, 0.05, q[2] + Math.sin(a) * r * 0.7], v: [rand(-0.2, 0.2), rand(1.6, 3.4), 0], img: pick([9, 0]), s: rand(0.16, 0.38), s2: 0.04, life: rand(0.5, 1), c: pick([c, [1, 0.22, 0.12], [0.9, 0.12, 0.35]]), add: 0.4, a: 0.75 });
        }
      }
      E.immediate.push({ p: [q[0], 3.4, q[2] - 2.2], s: 9.5, c: c.map((v, i) => v * [0.55, 0.16, 0.2][i] + [0.25, 0.02, 0.03][i]), a: 0.24 + 0.05 * f + 0.05 * Math.sin(G.time * 2.4) });
      z -= dt;
      if (z < 0) {
        z = rand(5, 9);
        if (G.phase === "battle") {
          const x = pick([-7, -4.5, 6.5]);
          zapAt(x, -5.5, 1);
          E.env.dim = Math.min(1, E.env.dim + 0.35);
          if (!Voice.on) Snd.play("rumble", 0.35, 0.7);
        }
      }
      g -= dt;
      if (g < 0) {
        g = rand(8, 12);
        if (!Voice.on && !m.act && Fight.st === "fin") m.say("call", 0.35);
      }
    });
  },
  async rage() {
    const m = G.mon;
    Fight.fury++;
    m.at_ = 1;
    KFX[m.key](m);
    say("rage");
    Snd.play("drums", 0.9);
    m.play(MA.roar, { at: [[0.3, () => {
      m.mt = 1;
      m.say("mad", 1.2);
      Cam.shake(1.2);
      FX.ring(m.sp.belly(m), 5, [1, 0.3, 0.2], 0.5);
    }], [1.3, () => {
      m.mt = 0;
    }]] });
    m.tween([1, 0.25, 0.15], 0.4).then(() => G.tween(0.8, (k) => {
      m.tn = [1, 0.25, 0.15, 1 - k];
    }));
    await G.wait(1.5);
    await hush(2.4);
  },
  async king(L) {
    const F = Fight, { w } = F, K = kingIt(L).map((A) => shuffle(A.slice()));
    await Army.load();
    F.st = "fin";
    VX.load();
    G.minHot = 0.28;
    await F.rise();
    let p = 0, rest = K[0];
    F.at3 = [F.mx, F.mx - 5, F.mx - 9, 2];
    for (; p < 3; ) {
      const n = p === 0 ? w === "en" ? 4 : 4 : p === 1 ? w === "en" ? 4 : 6 : 99, fn = [F.wave, F.armor, F.beam][p];
      let dead = false;
      const A = n > 90 ? [rest] : F.parts(w, rest, n), alone = n > 90 ? [] : rest.filter((t) => !A.some((g) => g.includes(t)));
      for (let i = 0; i < A.length; i++) {
        const low = Math.max(F.at3[p + 1], F.at3[p] - Math.round((i + 1) * (F.at3[p] - F.at3[p + 1]) / A.length));
        F.floor = low;
        const left = await fn.call(F, A[i]);
        if (left) {
          dead = true;
          rest = [...left, ...A.slice(i + 1).flat(), ...alone];
          break;
        }
        if (F.mh > low) await F.hit(F.mh - low, { quiet: 1 });
        rest = A.slice(i + 1).flat().concat(alone);
      }
      F.floor = 0;
      if (dead) {
        await F.fail(p);
        continue;
      }
      p++;
      rest = K[p];
      if (p < 3) {
        await F.rage();
        const t = F.wrong.length ? pick(F.wrong) : pick(K[p - 1]);
        F.last = t;
        if (await F.guard(t)) await F.fail(p);
      }
    }
    await F.super(L);
    return F.miss;
  },
  // 被打败了：“噗”地一下缩回原来那么大
  async fallen() {
    const m = G.mon, F = Fight;
    if (!m.sp.king) return;
    if (F.fo) {
      F.fo();
      F.fo = null;
    }
    Snd.stopMusic(0.8);
    G.storm = 1;
    kVeil(0);
    G.night = Math.max(W.baseNight, 0.3);
    G.pow = 1;
    say("kingw");
    const s = m.scale, a = [...m.pos], e = m.sp.scale * 0.44;
    m.stop();
    m.dizzy = 0;
    m.lt = 0;
    Cam.to({ eye: [0, 2, 12.4], tgt: [0.6, 2.4, 0], fov: 0.6, shift: 0, own: 1 }, 0.6);
    Snd.play("deflate", 1, 0.55);
    await G.tween(1.5, (k) => {
      m.scale = lerp(s, e, k) * (1 + Math.sin(k * 46) * 0.07 * (1 - k));
      m.pos = [lerp(a[0], MX, k), Math.abs(Math.sin(k * 14)) * 0.7 * (1 - k), lerp(a[2], 0, k)];
      m.r.rz = Math.sin(k * 21) * 0.22 * (1 - k);
      const p = m.at("body", 0, 0.8, -0.6);
      for (let i = 0; i < 2; i++) FX.puff([p[0] + rand(-1, 1), p[1], p[2]], 1, { s: 1.1 });
    }, "lin");
    m.small = 1;
    m.r.rz = 0;
    m.pos = [MX, 0, 0];
    m.scale = e;
    Snd.play("pop", 1.1, 0.6);
    FX.stars([MX, 1.6, 0.8], 20, { v: 5 });
    Snd.play("squeak", 0.8, 0.8);
    await hush(2.6);
  }
});
