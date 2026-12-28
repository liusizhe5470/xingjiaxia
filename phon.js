"use strict";
const GR = {};
for (const L of GRS.split("\n")) {
  const [w, ...P] = L.split(" ");
  GR[w] = P.map((p) => {
    const [l, s, t] = p.split(":");
    return { l, s, t: t === "" ? null : +t };
  });
}
const VOWS = new Set("AA AE AH AO AW AX AY EH ER EY IH IY OW OY UH UW AAR AOR EHR IYR AHL".split(" "));
const READ = { one: "cap net pan pin ten six tub bib bun fin jug leg rug mop ham mud sad mad dad mom nap sit hug run hop dig web wig zip".split(" "), two: "flag drum lamp tent nest ship sled swim".split(" ") }, READS = [...READ.one, ...READ.two];
const SAMEP = ["ship boat", "cap hat", "jug mug cup milk pot", "pan pot egg", "nap bed", "web bug ant bee", "fin fish shark whale", "tent hut", "nest egg bird hen chick", "bun cake pie", "hop frog", "mom dad", "sad mad", "tub duck", "run hop dig sit hug swim jump walk dance climb fly", "mud rug", "leg run foot", "wig mom", "mouth lip", "baby boy girl mom dad friend hug grandma", "bread bun cake pie", "soup pot", "juice milk cup mug jug", "meat ham", "cookie donut pie candy cake", "night moon star", "day sun sky", "rain wet", "lion tiger bear cat", "shirt dress coat pants", "sock shoe foot", "bike car bus van truck train", "plane jet fly", "gift box", "song sing", "happy party", "house hut tent school castle", "door window", "chair sofa bed desk", "lamp sun", "clock bell", "soap bath tub wet", "brush pen", "eat drink pie cake", "sleep nap bed tired sleepy", "read book", "write draw pen pencil crayon paper", "clap hand", "kick throw run ball", "push pull", "open door", "rabbit bunny", "mouse rat", "owl parrot bird hen chick duck", "penguin bird duck", "dolphin seal shark whale fish fin", "snail slow turtle", "spider web bug ant bee butterfly", "big small", "tall long", "fast slow run", "toy doll robot", "balloon ball", "teacher mom", "ruler pencil", "cloud sky rain storm", "sunny sun day", "cold snow ice", "warm hot sun fire", "sad mad angry cry", "scared cold", "brave hero", "king queen dad mom", "magic star", "dragon snake lizard"].map((s) => s.split(" "));
const SPIC = (w) => READS.includes(w) ? "k_" + w : picOf("en", w);
for (const w in GR) LINES["sl_" + w] = ["en", w[0].toUpperCase() + w.slice(1) + "…"];
for (const s of new Set(Object.values(GR).flat().map((q) => q.s))) if (s !== "-") LINES["ph@" + s] = ["en", "♪"];
for (const w of READS) LINES["c_" + w] = ["en", w[0].toUpperCase() + w.slice(1) + "!"];
Object.assign(LINES, {
  ph_tap: ["en", "Tap the letters. Listen to the sounds!"],
  ph_mix: ["en", "Now, put the sounds together!"],
  ph_find: ["en", "Can you read it? Find the picture!"],
  ph_you: ["en", "Wow! You read it all by yourself!"],
  ph_you2: ["en", "Yes! You can read!"],
  ph_hear: ["en", "Listen! Which letter makes this sound?"],
  ph_new: ["en", "Here is a new word. Sound it out!"],
  ph_try: ["en", "Listen to the sounds again."],
  ph_two: ["en", "These two letters make one sound!"],
  ph_shh: ["en", "Shh! This letter is quiet."],
  ph_slide: ["en", "Slide your finger under the word!"]
});
const Phon = {
  // 听音找字母、自己读词的记录
  rec: () => Save.d.ph,
  mark(k, id, ok) {
    const f = (d) => {
      const q = d.ph[k][id] || (d.ph[k][id] = [0, 0, 0]);
      q[0]++;
      if (ok) q[1]++;
      q[2] = Day.now();
    };
    Save.each(f);
    Save.put();
  },
  // 一个音，点了马上响
  snd(s) {
    if (s && s !== "-") Voice.quick("ph@" + s);
  },
  // 会发的音：到这一关为止，学过的单词里出现过的字母
  known(i) {
    const K = /* @__PURE__ */ new Set();
    WORLD.en.it.slice(0, i + 1).flat().forEach((w) => (GR[w] || []).forEach((q) => {
      if (q.s !== "-") K.add(q.l + ":" + q.s);
    }));
    if (i > 14) "w:W y:Y z:Z v:V".split(" ").forEach((x) => K.add(x));
    return K;
  },
  /* 慢慢连起来念一遍：念到哪个字母，哪个字母亮起来 */
  async sweep(w, E_, fn) {
    const G_ = GR[w];
    if (!G_) return;
    const s = { id: "sl_" + w };
    Voice.stop();
    const me = Voice.id, here = () => me === Voice.id, b = Voice.mode !== "off" && Snd.on && !G.ff && Voice.mine(s) ? await Voice.clip(s) : null;
    if (!here()) return;
    const T = G_.map((q) => q.t), n = T.length, off0 = b ? b._a || 0 : 0, all = b ? b._d || b.duration : (T.filter((t) => t !== null).pop() || 0) + 0.45;
    let i = -1, t0 = b ? Snd.cx.currentTime : 0, acc = 0;
    if (b) {
      Voice.on = true;
      Snd.duck(true);
      Voice.play(b);
    }
    await new Promise((done) => {
      const lim = performance.now() + 5e3, off = G.on((dt) => {
        acc += dt;
        const t = b ? Snd.cx.currentTime - t0 : acc;
        while (i + 1 < n && (T[i + 1] === null || t >= Math.max(0, T[i + 1] - off0 - 0.03))) {
          i++;
          const e = E_[i];
          if (e) {
            if (T[i] === null) e.classList.add("shh");
            else {
              e.classList.remove("say");
              void e.offsetWidth;
              e.classList.add("say");
            }
          }
          if (fn) fn(i, e);
        }
        if (t >= all || !here() || performance.now() > lim) {
          off();
          done();
        }
      });
    });
    if (here() && b) {
      Voice.on = false;
      Snd.duck(false);
    }
  },
  // 选一个他没读过的词：字母都见过，没读过的先来，读错过的隔一阵再来
  used: /* @__PURE__ */ new Set(),
  pick(L) {
    var _a;
    const i = (_a = L.i) != null ? _a : Save.d.prog.en, K = Phon.known(i), can = (w2) => GR[w2].every((q) => K.has(q.l + ":" + q.s)), hard = Gear.of("en") > 0 && i > 9, A = READS.filter((w2) => (hard || READ.one.includes(w2) || i > 24) && can(w2) && !Phon.used.has(w2)), r = (w2) => Save.d.ph.r[w2];
    if (!A.length) return pick(READ.one);
    const sc = (w2) => {
      const q = r(w2);
      return (!q ? 0 : q[1] ? 2 + q[1] : q[2] === Day.now() ? 1.2 : -0.4) + READS.indexOf(w2) * 0.035 + Math.random() * 0.5 - (hard && READ.two.includes(w2) ? 0.8 : 0);
    };
    const w = A.map((x) => [sc(x), x]).sort((a, b) => a[0] - b[0])[0][1];
    Phon.used.add(w);
    return w;
  },
  // 陪着选的图：难的时候读音像的，简单的时候差得远的；图看着像的不要
  foes(w, n) {
    const G0 = Gear.of("en"), no = new Set(SAMEP.filter((s) => s.includes(w)).flat()), A = [.../* @__PURE__ */ new Set([...READS, ...learned("en")])].filter((x) => x !== w && !no.has(x) && GR[x] && GR[x].length < 5);
    return shuffle(A).map((x) => [(G0 > 0 ? 1 : G0 < 0 ? -1 : 0.35) * Gear.near("en", w, x) + Math.random() * 0.8, x]).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
  },
  // 发音一样的字母不能当错的选项
  alike: (a, b) => {
    const S = (l) => /* @__PURE__ */ new Set([...Object.values(GR).flat().filter((q) => q.l === l).map((q) => q.s), ...{ c: ["K", "S"], k: ["K"], ck: ["K"], s: ["S"], z: ["Z", "S"], g: ["G", "JH"], j: ["JH"], y: ["Y", "IY"], i: ["IH", "AY"], e: ["EH", "IY"], a: ["AE", "EY"], o: ["AA", "AO", "OW"], u: ["AH", "UW"] }[l] || []]), x = S(a);
    for (const s of S(b)) if (x.has(s)) return true;
    return false;
  },
  near: { b: "dph", d: "btg", p: "bdt", t: "dfl", f: "vth", v: "fwb", m: "nwh", n: "mhr", g: "dbq", k: "tgx", c: "gte", s: "xfv", h: "nbf", l: "tif", r: "nvw", j: "gdi", w: "vmy", y: "wvj", z: "nvx", x: "kzs", a: "eou", e: "aiu", i: "eau", o: "aue", u: "oae" },
  letters(l, s, n) {
    const g = Gear.of("en"), B = "abcdefghijklmnoprstuvwyz".split("").filter((x) => x !== l && !Phon.alike(x, l)), A = (Phon.near[l[0]] || "").split("").filter((x) => B.includes(x)), R = shuffle(B.filter((x) => !A.includes(x)));
    return (g < 0 ? R : g > 0 ? [...shuffle(A), ...R] : shuffle([...shuffle(A).slice(0, 1), ...R.slice(0, 3)])).slice(0, n);
  }
};
const rdl = (q, cls = "") => {
  const e = el("button", "rdl " + (q.s === "-" ? "q" : VOWS.has(q.s) ? "v" : "c") + (q.l.length > 1 ? " w2" : "") + cls);
  e.append(el("b", "", q.l));
  e._q = q;
  return e;
};
Object.assign(Beat, {
  /* 自己读：一个没见过的词，点字母听发音，连起来，再找出它是什么 */
  async read(o) {
    await Gear.cheer();
    const t = o.t || Phon.pick(G.L || {}), Q = GR[t], g = Gear.of("en"), m = G.mon, h = G.hero;
    Pic.tex(SPIC(t));
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    const b = board("rdb"), row = el("div", "rdw"), L = Q.map((q) => rdl(q)), tr = el("div", "rdt"), kn = el("i", "rdk");
    kn.append(starSvg());
    tr.append(el("i", "rdf"), kn);
    row.append(...L);
    b.append(row, tr);
    L.forEach((e, i) => {
      e.style.animationDelay = i * 0.09 + "s";
    });
    Snd.play("card", 0.5, 1.5);
    let miss = 0, help = 0, idle = 0, rep = 0, st = "tap", line = "ph_new", win = null, at = -1;
    const heardL = /* @__PURE__ */ new Set(), ask = () => say(line);
    const X = (i) => {
      const r = L[i].getBoundingClientRect(), a = tr.getBoundingClientRect();
      return (r.left + r.width / 2 - a.left) / a.width;
    }, star = (k) => {
      kn.style.left = k * 100 + "%";
      tr.firstChild.style.width = k * 100 + "%";
    };
    ask();
    const hit = (i) => {
      if (at === i) return;
      at = i;
      idle = 0;
      Hand.off();
      const e = L[i];
      if (Voice.on && st !== "tap") Voice.stop();
      e.classList.remove("say");
      void e.offsetWidth;
      e.classList.add("say");
      if (e._q.s === "-") {
        e.classList.add("shh");
        Snd.play("tap", 0.3, 0.7);
      } else Phon.snd(e._q.s);
      heardL.add(i);
      star(X(i));
      if (heardL.size === L.length && st === "tap") {
        st = "mix";
        G.wait(0.75).then(() => {
          if (st === "mix" && win) {
            line = g > 0 ? "ph_mix" : "ph_slide";
            idle = 0;
            tr.classList.add("on");
            star(X(0));
            ask();
          }
        });
      }
    };
    let run = null;
    const which = (v) => L.findIndex((e) => {
      const r = e.getBoundingClientRect();
      return v.clientX > r.left - 6 && v.clientX < r.right + 6;
    }), dn = (v) => {
      v.preventDefault();
      Snd.init();
      idle = 0;
      Hand.off();
      const i = which(v);
      run = { from: i, max: i };
      at = -1;
      if (i >= 0) hit(i);
    }, mv = (v) => {
      if (!run) return;
      idle = 0;
      const i = which(v);
      if (i >= 0 && i !== at) {
        hit(i);
        run.max = Math.max(run.max, i);
      }
      const a = tr.getBoundingClientRect();
      star(clamp((v.clientX - a.left) / a.width));
    }, up = () => {
      if (!run) return;
      const r = run;
      run = null;
      if (st === "mix" && r.from <= 0 && r.max === L.length - 1 || st === "mix" && L.length > 0 && heardL.size === L.length && r.max === L.length - 1 && r.from <= 1) go();
    };
    b.addEventListener("pointerdown", dn);
    b.addEventListener("pointermove", mv);
    b.addEventListener("pointerup", up);
    b.addEventListener("pointercancel", up);
    b._L = L;
    const go = () => {
      if (st !== "mix" || !win) return;
      st = "join";
      Hand.off();
      win();
    };
    b._go = go;
    const off = G.on((dt) => {
      idle += dt;
      const sl = Gear.slow("en", t);
      if (idle > (st === "tap" ? 2.6 : 3) * sl && !Hand.fn) {
        if (st === "tap") {
          const i = L.findIndex((e, k) => !heardL.has(k));
          if (i >= 0) Hand.at(L[i]);
        } else if (st === "mix" && tr.classList.contains("on")) {
          const t0 = G.time;
          Hand.at(() => {
            const k = smooth(0.1, 0.8, (G.time - t0) * 0.45 % 1), r = tr.getBoundingClientRect();
            return [r.left + r.width * lerp(X(0), X(L.length - 1), k), r.top + r.height / 2];
          });
        }
      }
      if (st === "mix" && idle > 11) go();
      if (st === "tap" && idle > 12) {
        idle = 3;
        if (rep++ < 2) ask();
      }
    });
    const join = new Promise((r) => {
      win = r;
    });
    const n = clamp(3 + (g < 0 ? -1 : g > 0 ? 1 : 0), 2, 4), C = shuffle([t, ...Phon.foes(t, n - 1)]).map((w, i) => {
      const e = el("button", "rdo");
      e.append(picEl(SPIC(w)));
      e._v = w;
      e.style.animationDelay = i * 0.08 + "s";
      return e;
    }), right = C.find((e) => e._v === t);
    await join;
    win = null;
    row.classList.add("mix");
    tr.classList.remove("on");
    if (g <= 0) {
      await Phon.sweep(t, L, (i) => star(X(i)));
    } else {
      for (let i = 0; i < L.length; i++) {
        L[i].classList.remove("say");
        void L[i].offsetWidth;
        L[i].classList.add("say");
        star(X(i));
        Phon.snd(Q[i].s);
        await G.wait(0.34);
      }
    }
    await G.wait(0.2);
    st = "find";
    line = "ph_find";
    Tray.set(...C);
    ask();
    for (; ; ) {
      const c = await Tray.choose(C, (k) => {
        if (k > 1 || miss) Hand.at(right);
        help = 1;
        ask();
      }, 8 * Gear.slow("en", t));
      if (c === right) {
        c.classList.add("win");
        break;
      }
      miss++;
      c.classList.add("gone");
      Snd.play("no", 0.7);
      C.splice(C.indexOf(c), 1);
      await say("x_no", { min: 0.5 });
      c.remove();
      if (C.length === 1) Hand.at(right);
      await Phon.sweep(t, L, (i) => star(X(i)));
    }
    off();
    Hand.off();
    Snd.play("ok", 0.9);
    row.classList.add("done");
    const ok = !miss && !help;
    Phon.mark("r", t, ok);
    Gear.tell("en", miss, help ? 0 : 1);
    await say(["c_" + t, ok ? "ph_you" : "ph_you2"], { min: 1.1 });
    const fr = ctr(right), tx = await Pic.tex(SPIC(t));
    orbFly(right, () => ctr(row), 0.3);
    await G.wait(0.3);
    Tray.off();
    b.classList.add("bye");
    G.dim = 1;
    await G.wait(0.25);
    b.remove();
    void fr;
    Cam.to(ACT, 0.4);
    if (tx) {
      const z = Stk.add(tx, { p: [h.pos[0] + 1.4, 2, 1.6], s: 0.01, w: 1 });
      h.play(HA.cast);
      Snd.play("magic", 0.9);
      FX.stars(z.p, 16, { v: 5 });
      await pop(z, 1.3, 0.35);
      await G.wait(0.2);
      await Arm.S[pick(["d", "t", "o", "c", "r"])](z, m, { t, v: Math.random() * 12 | 0, c: [1, 0.85, 0.35] });
      if (!z.dead) shrink(z, 0.25);
      await G.wait(0.3);
    } else await bolts(3);
    return { t, sub: "en", latin: 1, q: [] };
  },
  /* 听音找字母：怪兽吐出三个字母泡泡，听到哪个音，就戳哪个 */
  async ear(o) {
    const m = G.mon, h = G.hero, NEED = o.need || 4;
    await Gear.cheer();
    const W_ = o.it.filter((w) => GR[w]), P = [...new Map(shuffle(W_.flatMap((w) => GR[w]).filter((q2) => q2.s !== "-" && q2.l.length < 3 && !(q2.l.length === 1 && VOWS.has(q2.s) && !"AE EH IH AA AH AO".includes(q2.s)))).map((q2) => [q2.l, q2])).values()], bad = (q2) => {
      const r = Save.d.ph.s[q2.l];
      return (r ? r[1] / r[0] : 0.4) + Math.random() * 0.5;
    }, L = P.sort((a, b) => bad(a) - bad(b)).slice(0, NEED);
    while (L.length < NEED && P.length) L.push(pick(P));
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.9);
    m.play(MA.jump);
    const gl = el("button", "goal ear"), ic = icon("i-say", "gs");
    gl.append(ic);
    const pips = L.map(() => {
      const i = el("i");
      gl.append(i);
      return i;
    });
    let q = null;
    const pl = () => {
      gl.classList.remove("ring");
      void gl.offsetWidth;
      gl.classList.add("ring");
      Phon.snd(q.s);
    };
    tap(gl, () => {
      if (q) pl();
    });
    Tray.set(gl);
    let miss0 = 0;
    for (let r = 0; r < L.length; r++) {
      q = L[r];
      gl._q = q;
      const g = Gear.of("en"), n = clamp(3 + (g < 0 ? -1 : g > 0 ? 1 : 0), 2, 4), V = shuffle([q.l, ...Phon.letters(q.l, q.s, n - 1)]), XS = [0, 0, [0.34, 0.66], [0.26, 0.5, 0.74], [0.18, 0.4, 0.62, 0.84]][n];
      if (!r) {
        await say("ph_hear", { min: 0.8 });
      }
      pl();
      let idle = 0, miss = 0, aid = false, win;
      const done = new Promise((k) => {
        win = k;
      }), F = V.map((l, i) => {
        const e = el("button", "bub hard ltr");
        shades(e, "--b", BC5[(i + r) % 5]);
        e.append(el("b", l.length > 1 ? "dd" : "", l));
        e._v = l;
        const p = mouthPt(), f2 = Fl.add(e, { x: p[0] / E.w, y: p[1] / E.h, s: 0.15, v: l, by: 0.016 }), x0 = f2.x, y0 = f2.y, y1 = E.asp < 1 ? 0.36 + i % 2 * 0.12 : 0.36 + i % 2 * 0.1;
        m.mt = 1;
        Snd.play("blub", 0.5, 1 + i * 0.15);
        G.wait(0.25).then(() => {
          m.mt = 0;
        });
        G.tween(0.45, (k) => {
          f2.x = lerp(x0, XS[i], k);
          f2.y = lerp(y0, y1, k);
          f2.s = lerp(0.15, 1, k);
        }, "back");
        tap(e, () => {
          if (f2.used) return;
          idle = 0;
          Hand.off();
          if (l === q.l) {
            f2.used = 1;
            win(f2);
          } else {
            f2.used = 1;
            miss++;
            Snd.play("bounce", 0.9, 0.7);
            e.classList.add("no");
            const y = f2.y;
            G.tween(0.5, (k) => {
              f2.y = y - k * 0.4;
              f2.r = k * 6;
              f2.s = 1 - k * 0.5;
            }, "in").then(() => {
              f2.dead = 1;
            });
            G.wait(0.35).then(pl);
          }
        });
        return f2;
      });
      const off = G.on((dt) => {
        idle += dt;
        if (idle > (miss ? 2.6 : 6 * Gear.slow("en", "")) && !Hand.fn) {
          aid = true;
          const f2 = F.find((z) => z.v === q.l);
          if (f2 && !f2.used) Hand.at(() => [f2.x * E.w, f2.y * E.h]);
        }
        if (idle > 4 && idle - dt <= 4 || idle > 9) {
          if (idle > 9) idle = 4.5;
          pl();
        }
      });
      const f = await done;
      off();
      f.el.classList.add("yes");
      pips[r].classList.add("on");
      miss0 += miss;
      Phon.mark("s", q.l, !miss && !aid);
      Gear.tell("en", miss, aid ? 0 : 1);
      Phon.snd(q.s);
      Snd.play("tick", 1, note(r * 2));
      FX.stars(E.unproject(f.x * E.w, f.y * E.h, 1), 9);
      F.forEach((z) => {
        if (z !== f && !z.dead) {
          z.used = 1;
          G.tween(0.2, (k) => {
            z.s = 1 - k;
          }).then(() => {
            z.dead = 1;
          });
        }
      });
      h.play(r % 2 ? HA.jabL : HA.jabR);
      const last = r === L.length - 1;
      await G.wait(0.22);
      await Fl.to(f, toMon, 0.32, 0.3, 0.12);
      f.dead = 1;
      hurt({ soft: !last, big: last, v: 0.8, clip: last ? CL.flip : CL.poke });
      await G.wait(last ? 0.7 : 0.45);
    }
    Tray.off();
    return { t: L[0].l, sub: "en", latin: 1, q: [] };
  }
});
