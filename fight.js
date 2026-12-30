"use strict";
const Fight = {
  L: null,
  w: "zh",
  rg: 0,
  floor: 0,
  hp: 10,
  max: 10,
  mh: 0,
  mx: 0,
  mad: 0,
  st: "",
  wrong: [],
  run3: 0,
  lost: 0,
  note: [],
  once: /* @__PURE__ */ new Set(),
  miss: 0,
  // 打败过几个大魔王（每座岛每十五关一个）。一个大魔王奖励一颗心，最多十颗
  kings: () => ["zh", "en", "ma"].reduce((n, w) => n + (Math.min(WORLD[w].it.length, Save.d.prog[w]) / 15 | 0), 0),
  cap: () => window.__cap || Math.min(10, 5 + Fight.kings()),
  big: (L) => !!L.rev && !L.daily && L.cp % 3 === 2,
  // 每个地方的最后一关
  /* 决战要打几下。前面几章少，后面越来越多 */
  need(L) {
    if (Fight.big(L)) return 14;
    const c = L.cp || 0, g = Gear.of(L.w);
    return clamp((c === 0 ? 4 : c < 6 ? 5 : 5 + ((L.rg || 0) + 1 >> 1)) + (L.rev ? 1 : 0) + (g < 0 ? -1 : 0), 4, 11);
  },
  // 答错一次掉多少（半颗心算 1）。第一个地方只掉半颗，越往后怪兽打得越疼，最后一个地方一次三颗。大魔王要考的多，每次少掉一点；题目降了一档也轻一点。连着输了两次、三次，就一次比一次好打
  pain(k = 0) {
    const F = Fight, r = F.rg, g = Gear.of(F.w), p = [1, 2, 3, 3, 4, 4, 5, 5, 6][Math.min(8, r)];
    return F.mercy() > 1 ? 1 : Math.max(1, Math.ceil(((F.L && F.big(F.L) ? Math.ceil(p * 0.6) : p) + k - (g < 0 ? 1 : 0)) / (1 + F.mercy())));
  },
  // 同一题错第二次、第三次，少掉一半：一个字不认识，不会一下子就输光
  pain2: (n) => n > 1 ? Math.ceil(Fight.pain() / 2) : Fight.pain(),
  // 同一场连着输：第三次少一个选项、打得轻一半，第四次起只剩两个选项、一次只掉半颗
  mercy: () => clamp(Fight.lost - 1, 0, 2),
  // 想多久，小兵就走到跟前了。最前面的地方不催
  time(t) {
    const w = Fight.w;
    if (Fight.rg === 0 || Gear.of(w) < 0 || Fight.lost > 1) return 1e4;
    return lerp(17, 9, (Fight.rg - 1) / 7) * (w === "ma" ? 1.9 : 1) * Math.max(0.75, Gear.slow(w, t)) * (1 + 0.4 * Fight.lost);
  },
  fast(t) {
    return 3.2 * (Fight.w === "ma" ? 2.1 : 1) * Math.max(0.8, Gear.slow(Fight.w, t));
  },
  /* 一关先玩几个小游戏，再决战。教新东西的不能少，练习的轮着来；头目关决战就是考试，前面少玩两个 */
  trim(L, P) {
    if (Fight.big(L)) return [];
    if (P.length < 6) return P;
    const free = P.map((p, i) => i).filter((i) => !["read", "ear", "sent"].includes(P[i].k) && !(!L.rev && !L.daily && (L.tp === void 0 || L.tp === "new") && [0, 1, 3].includes(i))), n = L.rev && !L.daily ? 3 : 5, R = shuffle(free).concat(shuffle(P.map((p, i) => i).filter((i) => !free.includes(i)))).slice(0, P.length - n);
    return P.filter((p, i) => !R.includes(i));
  },
  /* ---------- 上面那一条：左边是星甲侠的心，右边是怪兽的血 ---------- */
  open(L, n) {
    const F = Fight, k = Fight.need(L);
    Object.assign(F, { L, w: L.w, rg: L.rg || 0, max: F.cap() * 2, mh: n + k, mx: n + k, fin: k, mad: 0, st: "", wrong: [], run3: 0, lost: 0, note: [], miss: 0, floor: 0 });
    F.once.clear();
    F.hp = F.max;
    const a = $("fhp"), b = $("fbar");
    a.innerHTML = b.innerHTML = "";
    for (let i = 0; i < F.max / 2; i++) {
      const e = el("i", "ht");
      e.append(icon("i-heart", "h0"), icon("i-heart", "h1"));
      a.append(e);
    }
    a.classList.toggle("h10", F.max > 12);
    for (let i = 0; i < F.mx; i++) b.append(el("i"));
    $("fmi").src = "mon".concat(SPEC[L.mon].id + 1, ".webp");
    $("fh").classList.toggle("kg", F.big(L));
    $("fbar").classList.toggle("mny", F.mx > 11);
    $("frg").hidden = n === 0;
    F.draw();
    F.flames();
  },
  draw() {
    const F = Fight;
    [...$("fhp").children].forEach((e, i) => {
      const v = clamp(F.hp - i * 2, 0, 2);
      e.classList.toggle("no", v < 1);
      e.classList.toggle("hf2", v === 1);
    });
    $("fhp").classList.toggle("lo", F.hp <= 2 && F.hp > 0);
    [...$("fbar").children].forEach((e, i) => e.classList.toggle("no", i >= F.mh));
    $("fbar").classList.toggle("lo", F.mh <= 2);
    $("fh").setAttribute("aria-label", "星甲侠还有 ".concat(F.hp / 2, " 颗心，怪兽还有 ").concat(F.mh, " 格血"));
  },
  flames() {
    const b = $("frg"), n = Fight.mad;
    while (b.children.length < 3) b.append(icon("i-flame"));
    [...b.children].forEach((e, i) => e.classList.toggle("on", i < n));
    $("fmi").parentNode.classList.toggle("mad", n > 1);
  },
  // 怪兽掉血：一格一格碎掉
  async hit(n = 1, o = {}) {
    const F = Fight, L = [...$("fbar").children];
    n = Math.min(n, Math.max(0, F.mh - F.floor));
    for (let i = 0; i < n; i++) {
      const e = L[--F.mh];
      F.draw();
      if (e) {
        const p = E.unproject(...ctr(e), 2);
        FX.stars(p, 5, { s: 0.55 });
        FX.sparks(p, 6, { v1: 3 });
      }
      Snd.play("pop", 1, 0.9 + i * 0.14);
      Snd.play("tick", 0.8, note(i * 3 + 2));
      if (i < n - 1) await G.wait(0.16);
    }
    if (n > 1 && !o.quiet) popNum("×2", G.mon.sp.top(G.mon).map((v, i) => v + (i === 1 ? 0.5 : 0)), "#ffe27a");
  },
  // 星甲侠掉心。返回是不是没心了。小游戏里最少留一颗
  async ouch(n, o = {}) {
    const F = Fight, L = [...$("fhp").children], min = o.min || 0;
    n = Math.min(n, Math.max(0, F.hp - min));
    $("fhp").parentNode.classList.remove("jt");
    void $("fhp").offsetWidth;
    $("fhp").parentNode.classList.add("jt");
    F.run3 = 0;
    for (let i = 0; i < n; i++) {
      const e = L[F.hp - 1 >> 1];
      F.hp--;
      F.draw();
      if (e) {
        e.classList.remove("cr");
        void e.offsetWidth;
        e.classList.add("cr");
        const p = E.unproject(...ctr(e), 2);
        for (let j = 0; j < 5; j++) E.spawn({ p: [...p], v: FX.dir(rand(1, 2.4), 0.5), g: 6, img: 7, s: rand(0.05, 0.1), life: 0.6, c: [1, 0.3, 0.38], add: 0, vr: rand(-6, 6) });
      }
      Snd.play("crack", 0.7, 1.3);
      await G.wait(0.13);
    }
    if (F.hp > 0 && F.hp <= 2 && !F.once.has("low")) {
      F.once.add("low");
      F.note.push("low");
    }
    return F.hp <= 0;
  },
  async heal(n = 1) {
    const F = Fight, L = [...$("fhp").children];
    for (; n > 0 && F.hp < F.max; n--) {
      F.hp++;
      F.draw();
      const e = L[F.hp - 1 >> 1];
      e.classList.remove("up");
      void e.offsetWidth;
      e.classList.add("up");
      Snd.play("up", 0.6, 1.2 + F.hp * 0.03);
      await G.wait(0.12);
    }
  },
  /* ---------- 小游戏里答错：火气往上冒一格。每错一题只算一次 ---------- */
  q0: 0,
  t0: -9,
  oops() {
    const F = Fight;
    if (F.st !== "play" || G.time - F.t0 < 0.7) return;
    F.t0 = G.time;
    F.q0++;
    F.fire();
  },
  fire() {
    const F = Fight;
    if (F.mad > 2) return;
    const i = F.mad++, to = $("frg").children[i], w = el("div", "emb"), p = E.project(G.mon.sp.belly(G.mon));
    w.append(icon("i-flame"));
    const f = Fl.add(w, { x: p[0] / E.w, y: p[1] / E.h, s: 0.4, bx: 0, by: 0 });
    Snd.play("flame", 0.4, 1.6);
    G.tween(0.18, (k) => {
      f.s = 0.4 + 0.8 * k;
    }, "back").then(() => Fl.to(f, () => ctr(to), 0.34, 0.5, 0.05)).then(() => {
      f.dead = 1;
      F.flames();
      Snd.play("clank", 0.3, 1.6);
    });
  },
  mark(miss) {
    const F = Fight;
    if (F.st !== "play") return;
    if (miss && !F.q0) F.fire();
    F.q0 = 0;
  },
  /* 一个小游戏玩完了：错过就挨打；一次没错，它打不着，还补半颗心 */
  async reply(i) {
    const F = Fight, m = G.mon, h = G.hero, f = F.mad;
    F.st = "";
    F.q0 = 0;
    settle();
    if (f) {
      m.say("mad", 0.9);
      if (!F.once.has("back")) {
        F.once.add("back");
        say("back");
      }
      if (f > 1) await Big.run(m, false);
      else await pick([Strike.stomp, Strike.throw_, Strike.gust])();
      red(0.5);
      await F.ouch(f - 1 + [1, 2, 2, 2, 3, 3, 3, 4, 4][Math.min(8, F.rg)] - (Gear.of(F.w) < 0 ? 1 : 0), { min: 2 });
      F.mad = 0;
      F.flames();
      await hush(1.6);
      if (F.note.length) await say(F.note.splice(0));
    } else {
      await F.heal(1);
      if (i % 2 === 0) {
        Shield.up();
        await G.wait(0.2);
        Shield.light();
        await Big.run(m, true);
        if (!F.once.has("back2")) {
          F.once.add("back2");
          say("back2");
        }
        Shield.down();
        await G.wait(0.3);
        await hush(1.6);
      }
    }
    h.stop();
    settle();
  },
  /* ---------- 决战 ---------- */
  // 一题一题排好队：这一关的先考，答错的过一题再来，旧的穿插着来
  ask0: [],
  last: null,
  line() {
    const { L, w } = Fight, bad = (t) => (Learn.mem[t] || {}).bad || 0, ok = (t) => Pack.all(Pack.of(w, [t])) && WAR[t], A = shuffle(L.it).sort((a, b) => bad(b) - bad(a)), old = [...L.pool.own, ...L.pool.old].filter(ok), R = [...A.slice(0, 3)];
    A.slice(3).forEach((t) => R.push(t));
    old.slice(0, 6).forEach((t, i) => R.splice(Math.min(R.length, 3 + i * 2), 0, t));
    return R;
  },
  next() {
    const F = Fight;
    if (!F.ask0.length) F.ask0 = F.line();
    let i = F.ask0.findIndex((t) => t !== F.last && !(F.w !== "ma" && F.last && clash(F.w, F.last, t)));
    if (i < 0) i = 0;
    return F.last = F.ask0.splice(i, 1)[0];
  },
  again(t) {
    Fight.ask0.splice(Math.min(1, Fight.ask0.length), 0, t);
    if (!Fight.wrong.includes(t)) Fight.wrong.push(t);
  },
  // 选项：和它像的、这一关的、学过的。念的那句话里提到过的不放
  opts(t, n) {
    const { L, w } = Fight, B = [.../* @__PURE__ */ new Set([...L.it, ...L.pool.own, ...L.pool.old])].filter((x) => x !== t && !clash(w, t, x) && !saidIn(w, t, x));
    return shuffle([t, ...apart(w, Gear.sort(w, t, B), [t]).slice(0, n - 1)]);
  },
  many(t) {
    const r = Fight.rg, k = Fight.mercy();
    return k > 1 ? 2 : Math.max(2, Gear.many(Fight.w, t, r < 1 ? 3 : r < 5 ? 4 : 5, 2, 5) - k);
  },
  /* 等他点。c 是点的那张卡，空的是小兵走到跟前了；q 是念完题以后想了几秒 */
  pick(C, o) {
    return new Promise((ok) => {
      let t = 0, n = 0, q = 0, done = false, cr = null;
      const fin = (c) => {
        if (done) return;
        done = true;
        off();
        if (cr) cr.stop();
        Hand.off();
        ok({ c, q, help: n > 1 });
      }, off = G.on((dt) => {
        t += dt;
        if (!Voice.on) q += dt;
        if (t > o.wait) {
          t = -4;
          o.idle(++n);
        }
      });
      if (o.Q) cr = Army.creep(o.Q, o.T, () => fin(null));
      if (o.late) o.late.then(() => fin(null));
      C.forEach((b) => {
        b.onclick = () => {
          Snd.init();
          fin(b);
        };
      });
    });
  },
  bubble(e, at, cls = "v") {
    const b = el("div", "fear " + cls);
    b.append(...[].concat(e));
    const f = Fl.add(b, { s: 0, bx: 2e-3, by: 6e-3 });
    f.fn = (q) => {
      const p = E.project(at());
      q.x = clamp(p[0] / E.w, 0.1, 0.9);
      q.y = Math.max(0.275, p[1] / E.h);
    };
    G.tween(0.35, (k) => {
      f.s = 0.86 * k;
    }, "back");
    return f;
  },
  say1(id) {
    if (Fight.once.has(id)) return [];
    Fight.once.add(id);
    return [id];
  },
  notes: () => Fight.note.splice(0, 1),
  // 又快又准
  crit(q, miss, help) {
    return !miss && !help && q < Fight.fast(Fight.last);
  },
  // 后面街上还黑着的招牌：答对一题，亮起一块
  sign(t) {
    const { w } = Fight, i = t ? W.signs.findIndex((s2) => !s2.target) : -1;
    if (i < 0) return;
    const s = W.signs[i];
    W.setSign(i, w === "ma" ? showT(t) : t, SIGNC[w], w !== "zh");
    FX.flash([s.p[0], s.p[1], s.p[2] + 0.2], 2.6, [1, 0.8, 0.5]);
    Snd.play("sign", 0.5);
  },
  async good(n, c) {
    const F = Fight;
    F.sign(F.last);
    await F.hit(n);
    F.run3++;
    if (F.run3 === 3 || F.run3 === 6) {
      UI.banner(F.run3 === 3 ? "连对三题！" : "连对六题！", 1.1);
      Snd.play("yay", 0.7);
      await F.heal(1);
      if (F.run3 === 3) F.note = ["str3"];
    }
  },
  /* 一回合：派小兵来，用它怕的东西打回去 */
  async mini(t) {
    const F = Fight, { w } = F, R = WAR[t], m = G.mon, h = G.hero, n = F.many(t);
    settle();
    m.at_ = 0.5;
    await Gear.cheer();
    await Gear.teach(w, t);
    Cam.to(WIDE, 0.4);
    const nt = F.notes();
    say([...nt, "g_" + R.k]);
    let Q = await Army.call(R.k, R.n);
    const P = Army.spots(R.n), S = P.map((p) => [...p]);
    const top = Q[Q.length >> 1], ff = F.bubble(clue(w, t), () => {
      const p = top.head;
      return [p[0] - 0.35, p[1] + 1.15, p[2]];
    });
    let C = F.opts(t, n).map((x) => weaponEl(w, x)), miss = 0, late = 0, aid = false, dead = false;
    const bx = el("div", "hnd n" + C.length);
    bx.append(...C);
    const right = C.find((b) => b._v === t);
    Cam.to(BAT, 0.6);
    m.lt = 0.1;
    Tray.set(bx);
    Snd.play("card", 0.5, 1.4);
    await hush(2.2);
    const ask = (r) => say((r ? w === "zh" ? "e" : "v2_" : w === "zh" ? "R" : "R_") + t);
    ask();
    for (; ; ) {
      const { c, q, help } = await F.pick(C, { Q, T: F.time(t) * (1 + late), wait: 7 * Gear.slow(w, t), idle: (k) => {
        if (k > 1 || miss > 1 || !Save.d.wins) {
          Hand.at(right);
          aid = true;
        }
        ask();
      } });
      Voice.stop();
      if (c === right) {
        const cr = F.crit(q, miss + late, aid || help);
        if (!miss) Learn.mark(w, t, t, 0, aid || help ? 0 : 1);
        c.classList.add("win");
        Snd.play("ok", 0.8);
        Snd.play("tick", 1, note(4));
        await G.wait(0.16);
        Tray.off();
        ff.dead = 1;
        if (cr) {
          UI.banner("暴击！", 0.9);
          Snd.play("power", 0.9, 1.1);
        }
        await (cr ? F.full(t, Q) : F.quick(t, Q));
        await F.good(cr ? 2 : 1);
        if (miss) F.again(t);
        await G.wait(0.3);
        tidy();
        return false;
      }
      Tray.off();
      if (c) {
        if (!miss++) Learn.mark(w, t, t, 1);
        F.miss++;
        c.classList.add("no");
        Snd.play("no", 0.7);
        if (!F.wrong.includes(t)) F.wrong.push(t);
        m.say("laugh", 0.8);
        await F.dud(c._v, Q[0]);
        C.splice(C.indexOf(c), 1);
        c.remove();
        bx.className = "hnd n" + C.length;
      } else {
        late++;
        Snd.play("horn", 0.4, 0.7);
      }
      Cam.to(WIDE, 0.3);
      await HIT[R.k](Q[0]);
      if (!F.once.has("ow")) {
        F.once.add("ow");
        say("ow");
      }
      dead = await F.ouch(F.pain2(miss + late));
      if (dead) {
        ff.dead = 1;
        Q.forEach((q2) => {
          q2.lt = 0;
          q2.at_ = 0.5;
        });
        return true;
      }
      await Army.back(Q, P);
      await hush(1.4);
      Cam.to(BAT, 0.5);
      Tray.on();
      if (C.length === 1 || miss > 1 || late > 1) {
        Hand.at(right);
        aid = true;
      }
      if (F.note.length) await say(F.note.splice(0));
      ask(1);
    }
  },
  // 普通的一下：字飞过去，变成真的，小兵碰上它怕的东西，撞回大怪兽身上
  async quick(t, Q) {
    const { w } = Fight, h = G.hero, m = G.mon, a = h.at("chest", 0.5, 0.9, 1), q2 = Arm.mk(w, t, { p: a, nosh: 1 }), g = Stk.add(Pic.art("g:" + t, () => glyphArt(t, inkCol(w, t))), { p: [...a], s: 0.01, nosh: 1 }), c = rgb01(Arm.col(w, t));
    g.w = g.tex.asp;
    say(named(w, t));
    h.play(HA.cast);
    Snd.play("magic", 0.8, 1.2);
    await pop(g, w === "zh" ? 0.95 : Math.min(0.72, 2 / g.w), 0.24);
    FX.stars(g.p, 6, { v: 4 });
    await G.wait(0.18);
    const q = await q2;
    g.dead = 1;
    q.p = [...g.p];
    FX.flash(g.p, 2.2, c.map((v) => v * 0.6 + 0.4));
    Snd.play("pop", 1, 0.9);
    await pop(q, 1, 0.16);
    h.play(HA.push);
    Snd.play("swish", 1, 1.1);
    await Fight.chain(Q, async (z) => {
      await moveTo(q, z.front, 0.24, { h: 0.5, ez: "in", spin: q.tx ? 0 : 6.283 });
      FX.flash(z.mid, 2.2, c);
      FX.stars(z.mid, 7);
      q.jv = -5;
    });
    shrink(q, 0.22);
  },
  // 一个接一个打；全都飞回去，砸在大怪兽身上
  async chain(Q, go) {
    const W_ = [];
    for (const [i, z] of Q.entries()) {
      await go(z, i);
      const last = i === Q.length - 1;
      W_.push(OUT[z.k](z).then(() => Army.fling(z)).then(() => hurt({ big: last, soft: !last, quiet: !last && i % 2, v: 0.8, clip: last ? pick([CL.flip, CL.toss, CL.squash]) : pick([CL.poke, CL.pat]) })));
    }
    await Promise.all(W_);
    await G.wait(0.25);
  },
  /* 暴击：把这个字、这个单词的全套招式使出来，小兵先中，大怪兽也跑不掉 */
  async full(t, Q) {
    const { w } = Fight;
    let ok = 0;
    const out = () => {
      if (ok++) return;
      G.guard = null;
      Q.forEach((z, i) => G.wait(i * 0.08).then(() => OUT[z.k](z)).then(() => Army.fling(z, { d: 0.26 })).then(() => {
        FX.stars(G.mon.sp.belly(G.mon), 8);
      }));
    };
    G.guard = out;
    await fireW(w, t);
    out();
    Shout.calm();
    G.hero.stop();
    if (!G.mon.vis) G.mon.vis = true;
    Cam.to(WIDE, 0.4);
    await G.wait(0.25);
  },
  // 不对的：弹开
  async dud(x, z) {
    const { w } = Fight, h = G.hero, q = await Arm.mk(w, x, { p: h.at("chest", 0.5, 0.9, 1) });
    h.play(HA.push);
    await pop(q, 0.85, 0.16);
    Snd.play("swish", 0.9);
    await moveTo(q, z.front, 0.24, { h: 0.4, spin: q.tx ? 0 : 5 });
    Snd.play("boing", 1);
    z.bump(6);
    moveTo(q, [-0.6, 0.5, 1.9], 0.5, { h: 1.7, spin: -9 }).then(() => shrink(q, 0.25));
    await G.wait(0.22);
  },
  /* 一回合：大怪兽放自己的大招，点亮护盾挡回去。数字岛是算一算，算对了才亮 */
  async guard(t) {
    const F = Fight, { w } = F, m = G.mon, h = G.hero, k = m.key, ma = w === "ma", id = ma ? ansId(t) : t;
    F.last = t;
    settle();
    await Gear.cheer();
    await Gear.teach(w, t);
    m.at_ = 0.55;
    Cam.to(BAT, 0.5);
    UI.banner(MOVE[k][0] + "！", 1.2);
    m.play(MA.roar, { at: [[0.35, () => {
      m.mt = 1;
      m.say("mad", 1.1);
      Cam.shake(0.7);
    }], [1.3, () => {
      m.mt = 0;
    }]] });
    Shield.up();
    say([...F.notes(), "mv_" + k]);
    const at = [h.pos[0] + 1.15, 1.95, 0.75], pic = ma ? null : await Arm.mk(w, t, { p: at, nosh: 1, flash: [0.25, 0.35, 0.9, 0.45] }), f = ma ? F.sum(t) : null;
    if (pic) pop(pic, 0.78, 0.3);
    const C = ma ? F.tiles(t) : F.opts(t, F.many(t)).map((x) => weaponEl(w, x)), right = C.find((b) => b._v === id);
    if (ma) Tray.set(...C);
    else {
      const bx = el("div", "hnd n" + C.length);
      bx.append(...C);
      Tray.set(bx);
    }
    Snd.play("card", 0.5, 1.4);
    await hush(3);
    const ask = () => say([...F.say1(ma ? "sd_ma" : "sd_go"), findL(w, t)].flat());
    ask();
    let aid = false;
    const wait = (ma ? 10 : 7) * Gear.slow(w, t), mark = (n, ev) => Learn.mark(w, t, ma ? showT(t) : t, n, ev);
    const T = F.time(t) * 1.1;
    let ch = 0;
    const off = G.on((dt) => {
      if (Voice.on || T > 1e3) return;
      ch = Math.min(1, ch + dt / T);
      const p = m.sp.mouth(m);
      if (Math.random() < 0.3 + ch) E.spawn({ p: p.map((v) => v + rand(-1.4, 1.4)), v: [0, 0, 0], fn: (q2, d) => {
        for (let i = 0; i < 3; i++) q2.p[i] = damp(q2.p[i], p[i], 6, d);
      }, img: pick([0, 1]), s: rand(0.06, 0.16), life: 0.45, c: [1, 0.5, 0.3] });
      E.immediate.push({ p, s: 0.4 + 1.6 * ch, c: [1, 0.45, 0.25], a: 0.35 + 0.4 * ch });
    });
    const { c, q, help } = await F.pick(C, { wait, late: T > 1e3 ? null : new Promise((ok) => {
      const lim = G.on(() => {
        if (ch >= 1) {
          lim();
          ok();
        }
      });
    }), idle: (i) => {
      if (i > 1 || !Save.d.wins) {
        Hand.at(right);
        aid = true;
      }
      ask();
    } });
    off();
    Voice.stop();
    Hand.off();
    if (c === right) {
      const cr = F.crit(q, 0, aid || help);
      mark(0, aid || help ? 0 : 1);
      c.classList.add("win");
      if (f) F.fill(f, t);
      Snd.play("ok", 0.8);
      await orbFly(c, () => E.project(at), 0.22);
      Tray.off();
      if (pic) {
        pic.flash = [1, 1, 1, 0];
        pic.jv = -4;
      }
      Shield.light();
      say(ma ? ["x" + t in LINES ? "x" + t : "n" + valT(t), "sd_ok"] : "sd_ok");
      if (cr) UI.banner("完美格挡！", 0.9);
      await Big.run(m, true);
      if (pic) shrink(pic, 0.2);
      if (f) f.dead = 1;
      await Shield.back(cr ? 3 : 1);
      hurt({ big: 1, clip: pick([CL.flip, CL.toss]) });
      Shield.down();
      await F.good(cr ? 2 : 1);
      await G.wait(0.4);
      await hush(2);
      h.stop();
      return false;
    }
    if (c) {
      mark(1);
      c.classList.add("no");
      Snd.play("no", 0.7);
      m.say("laugh", 0.8);
      await G.wait(0.25);
    }
    F.miss++;
    Tray.off();
    if (pic) shrink(pic, 0.15);
    Shield.down();
    Snd.play("crack", 1, 0.8);
    shards([at[0], at[1], 0.7], 22, [[0.5, 0.75, 1], [0.8, 0.9, 1]]);
    await Big.run(m, false);
    const dead = await F.ouch(F.pain());
    if (dead) {
      if (f) f.dead = 1;
      F.again(t);
      return true;
    }
    C.forEach((b) => {
      if (b !== right) b.classList.add("gone");
    });
    Tray.on();
    right.classList.add("win");
    if (f) F.fill(f, t);
    await say(ma ? "x" + t in LINES ? "x" + t : "n" + valT(t) : named(w, t), { min: 0.8 });
    await G.wait(0.2);
    Tray.off();
    if (f) f.dead = 1;
    F.again(t);
    h.stop();
    return false;
  },
  /* 从头到尾 */
  async final(L) {
    const F = Fight, m = G.mon, h = G.hero;
    if (F.big(L)) return F.king(L);
    F.st = "fin";
    G.dim = 1;
    Cam.to(WIDE, 0.6);
    m.at_ = 0.55;
    F.crown(L);
    VX.load();
    Snd.music("boss");
    G.minHot = 0.28;
    Snd.play("drums", 1);
    UI.banner("决战！", 1.4);
    h.play(HA.power);
    m.play(MA.roar, { at: [[0.35, () => {
      m.mt = 1;
      m.say("mad", 1.1);
      Cam.shake(0.9);
    }], [1.4, () => {
      m.mt = 0;
    }]] });
    if (L.rev) say("chief");
    await G.wait(1.7);
    h.stop();
    await hush(2.4);
    await Army.load();
    F.mh = Math.min(F.mh, F.fin);
    F.draw();
    let r = 0;
    F.ask0 = F.line();
    F.last = null;
    if (L.rev && !L.daily) for (; ; ) {
      const g = F.parts(L.w, shuffle(L.it), 4).filter((x) => x.length > 2)[0];
      if (!g || !await F.wave(g)) {
        if (g) F.ask0 = F.ask0.filter((t) => !g.includes(t));
        break;
      }
      await F.fail();
    }
    for (; ; ) {
      const t = F.next(), sh = r % 3 === 2 && (L.cp > 0 || L.i > 1);
      r++;
      const dead = await (L.w === "ma" ? F.ma(t, sh) : sh ? F.guard(t) : F.mini(t));
      if (dead) {
        await F.fail();
        r = 0;
        F.ask0 = [...F.wrong.slice(-3), ...F.line().filter((x) => !F.wrong.includes(x))];
        F.last = null;
        continue;
      }
      if (F.mh <= 2) break;
    }
    await F.super(L);
    return F.miss;
  },
  // 头上戴着王冠的是头目
  crown(L) {
    if (!L.rev || L.daily) return;
    const m = G.mon, c = Props.add("crown", { p: m.sp.top(m), s: 0.01, keep: 1 });
    c.fn = (q) => {
      const a = m.sp.top(m);
      q.p = [a[0], a[1] + 0.38, a[2]];
      q.r[2] = m.r.rz;
      if (m.good || !m.vis || G.mon !== m) q.s = 1e-3;
      else {
        const z = m.sp.king ? 0.82 : 0.55;
        if (q.s < z) q.s = Math.min(z, q.s + 0.03);
      }
    };
    Snd.play("up", 0.6);
  },
  /* 它快没力气了：强化一样武器，喊出来，放大招 */
  async super(L) {
    const F = Fight, { w } = F, m = G.mon, h = G.hero, t = F.last = F.pet(L);
    settle();
    m.lt = 0.6;
    m.dizzy = 1;
    await say("finb", { min: 1 });
    m.dizzy = 0;
    await Charge[w](t, L).then((n) => {
      F.miss += n;
    });
    UI.banner("强化成功！", 0.8);
    Snd.play("power", 0.9);
    FX.ground(h.pos[0], 0, [1, 0.8, 0.4], 4, 0.8, 2);
    const sh = Shout.ok() ? await Shout.word(w, t) : 0;
    void sh;
    G.tween(0.3, (k) => {
      h.charge = k;
    });
    await G.wait(0.4);
    h.charge = 0;
    if (!await Sup.run(w, t, true)) await fireW(w, t);
    Shout.calm();
    h.stop();
    if (!m.vis) m.vis = true;
    Cam.to(WIDE, 0.4);
    await F.hit(Math.max(1, F.mh - 1), { quiet: 1 });
    await G.wait(0.5);
    await hush(2);
    tidy();
  },
  // 强化哪一样：汉字岛先挑这只怪兽真的怕的
  pet(L) {
    const { w } = Fight, own = L.it.filter((t) => !(w === "ma" && kind(t) === "clk")), B = own.length ? own : L.it;
    if (w === "zh") {
      const f = B.filter((t) => WEAK[L.mon].includes(tagOf(w, t)));
      if (f.length) return pick(f);
    }
    return pick(B);
  },
  /* ---------- 输了：怪兽跳舞，练一练，充满电，从头再打 ---------- */
  async fail(p) {
    const F = Fight, { w, L } = F, m = G.mon, h = G.hero, A = G.cast.filter((q) => q instanceof Mini);
    F.lost++;
    Tray.off();
    UI.banner("没电啦！", 1.6);
    Snd.play("deflate", 1, 0.8);
    Snd.duck(false);
    h.frozen = false;
    h.ft.angry = -0.4;
    const K = { h: [0, -0.44, 0.05], chest: [0.6, 0, 0], head: [0.38, 0.1, 0], shR: [-0.35, 0, 0.1], shL: [-0.35, 0, -0.1], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] };
    h.play([[0, {}], [0.5, K, "out"], [99, K]], { hold: true });
    G.tween(0.5, (k) => {
      h.dim = k;
    });
    m.say("laugh", 1.1);
    m.mt = 0.5;
    m.play(MA.dance, { loop: true, dur: 1e4 });
    const off = G.on(() => {
      A.forEach((q, i) => {
        q.y = Math.abs(Math.sin(G.time * 6 + i)) * 0.4;
        q.lt = 0.2;
        q.at_ = -0.2;
      });
    });
    Cam.to(WIDE, 0.8);
    await say("fail", { min: 2 });
    await G.wait(0.2);
    Cam.to(PNT, 0.6);
    G.dim = 0.55;
    await say("fail2", { min: 1.2 });
    const T = F.wrong.length ? F.wrong.slice(-3) : shuffle(L.it).slice(0, 2);
    for (const t of T) {
      await F.drill(t);
      await F.heal(Math.ceil(F.max / T.length));
    }
    await F.heal(F.max);
    G.dim = 1;
    off();
    A.forEach(Army.gone);
    m.stop();
    m.mt = 0;
    settle();
    h.ft.angry = 0.5;
    h.dim = 0;
    Snd.play("horn", 1);
    Snd.play("drums", 0.8);
    h.play(HA.power);
    FX.ground(h.pos[0], 0, [1, 0.7, 0.3], 6, 0.9, 2.4);
    FX.stars(h.at("chest", 0, 0.4, 0.5), 20, { v: 6 });
    UI.banner("再打一次！", 1.3);
    Cam.to(WIDE, 0.5);
    F.floor = 0;
    F.mh = p === void 0 ? F.fin : F.at3[p];
    F.draw();
    F.wrong = [];
    F.run3 = 0;
    F.once.delete("low");
    F.note = [];
    await say("again", { min: 1.2 });
    h.stop();
  },
  async drill(t) {
    const { w } = Fight, b = el("button", "gteach dr " + w), pic = w === "ma" ? donePic(t) : picEl(picOf(w, t));
    if (w === "ma") {
      const k = kind(t), v = valT(t);
      if (k !== "pat") b.append(el("b", k === "num" ? "n" : "n s", k === "num" || !isN(t) ? showT(t) : showT(t).includes("?") ? showT(t).replace("?", v) : k === "buy" ? showT(t).replace("元", "=".concat(v, "元")) : "".concat(showT(t), "=").concat(v)));
      b.append(pic);
    } else if (picOf(w, t) === "say") b.append(el("b", w === "zh" ? "z" : "e", t));
    else b.append(pic, el("b", w === "zh" ? "z" : "e", t));
    $("play").append(b);
    const put = (k, y = 0) => {
      b.style.transform = "translate(-50%,-50%) translateY(".concat(y, "px) scale(").concat(k, ")");
    };
    put(0);
    Snd.play("card", 0.5, 1.4);
    await G.tween(0.3, (k) => put(k), "back");
    const A = w === "zh" ? NOPIC.has(t) ? "c" + t : "r" + t : w === "en" ? named("en", t) : "x" + t in LINES ? "x" + t : "n" + valT(t);
    await say(A, { min: 0.9 });
    let n = 0;
    await new Promise((ok) => {
      const off = G.on((dt) => {
        n += dt;
        if (n > 1.6 && !Hand.fn) Hand.at(b);
        if (n > 7) {
          off();
          ok();
        }
      });
      tap(b, () => {
        if (n < 0) return;
        n = -1e9;
        off();
        ok();
      });
    });
    Hand.off();
    Snd.play("ok", 0.8);
    Snd.play("charge", 0.6, 1.3);
    const to = E.project(G.hero.at("chest", 0, 0.3, 0.4)), [x0, y0] = ctr(b);
    await G.tween(0.34, (k) => {
      b.style.transform = "translate(-50%,-50%) translate(".concat((to[0] - x0) * k, "px,").concat((to[1] - y0) * k, "px) scale(").concat(1 - 0.85 * k, ")");
    }, "in");
    b.remove();
    FX.flash(G.hero.at("chest", 0, 0.3, 0.5), 2.4, [1, 0.85, 0.4]);
    FX.stars(G.hero.at("chest", 0, 0.3, 0.5), 10);
  }
};
Beat.boss = (o) => Fight.final(o.L);
{
  const p = Snd.play, s = Voice.say, k = Learn.mark;
  Snd.play = function(id, ...a) {
    if (id === "no") Fight.oops();
    return p.call(Snd, id, ...a);
  };
  Voice.say = function(ids, o) {
    if (ids === "x_no" || Array.isArray(ids) && ids[0] === "x_no") Fight.oops();
    return s.call(Voice, ids, o);
  };
  Learn.mark = function(w, key, show, miss, ev) {
    Fight.mark(miss);
    return k.call(Learn, w, key, show, miss, ev);
  };
}
