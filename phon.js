"use strict";
const GR = {};
for (const L of GRS.split("\n")) {
  const [w, ...P] = L.split(" ");
  GR[w] = P.map((p) => {
    const [l, s] = p.split(":");
    return { l, s, t: null };
  });
}
const VOWS = new Set("AA AE AH AO AW AX AY EH ER EY IH IY OW OY UH UW AAR AOR EHR IYR AHL".split(" "));
const READ = { one: "cap net pan pin ten six tub bib bun fin jug leg rug mop ham mud sad mad dad mom nap sit hug run hop dig web wig zip".split(" "), two: "flag drum lamp tent nest ship sled swim".split(" ") }, READS = [...READ.one, ...READ.two];
const SAMEP = ["ship boat", "cap hat", "jug mug cup milk pot", "pan pot egg", "nap bed", "web bug ant bee", "fin fish shark whale", "tent hut", "nest egg bird hen chick", "bun cake pie", "hop frog", "mom dad", "sad mad", "tub duck", "run hop dig sit hug swim jump walk dance climb fly", "mud rug", "leg run foot", "wig mom", "mouth lip", "baby boy girl mom dad friend hug grandma", "bread bun cake pie", "soup pot", "juice milk cup mug jug", "meat ham", "cookie donut pie candy cake", "night moon star", "day sun sky", "rain wet", "lion tiger bear cat", "shirt dress coat pants", "sock shoe foot", "bike car bus van truck train", "plane jet fly", "gift box", "song sing", "happy party", "house hut tent school castle", "door window", "chair sofa bed desk", "lamp sun", "clock bell", "soap bath tub wet", "brush pen", "eat drink pie cake", "sleep nap bed tired sleepy", "read book", "write draw pen pencil crayon paper", "clap hand", "kick throw run ball", "push pull", "open door", "rabbit bunny", "mouse rat", "owl parrot bird hen chick duck", "penguin bird duck", "dolphin seal shark whale fish fin", "snail slow turtle", "spider web bug ant bee butterfly", "big small", "tall long", "fast slow run", "toy doll robot", "balloon ball", "teacher mom", "ruler pencil", "cloud sky rain storm", "sunny sun day", "cold snow ice", "warm hot sun fire", "sad mad angry cry", "scared cold", "brave hero", "king queen dad mom", "magic star", "dragon snake lizard"].map((s) => s.split(" "));
const CAN = {};
for (const x of "a:AE b:B c:K d:D e:EH f:F g:G h:HH i:IH j:JH k:K l:L m:M n:N o:AA p:P r:R s:S t:T u:AH v:V w:W x:KS y:Y z:Z sh:SH ch:CH th:TH ck:K ng:NG ee:IY oo:UW ai:EY ay:EY oa:OW oy:OY ar:AAR or:AOR er:ER".split(" ")) {
  const [l, z] = x.split(":");
  CAN[l] = z;
}
const KIN = {};
["B D G P T K", "M N NG", "S Z SH CH JH TH F V HH KS", "L R W Y"].forEach((x, i) => x.split(" ").forEach((z) => {
  KIN[z] = i + 1;
}));
const SPIC = (w) => READS.includes(w) ? "k_" + w : picOf("en", w);
for (const s of new Set(Object.values(GR).flat().map((q) => q.s))) if (s !== "-") LINES["ph@" + s] = ["en", "♪"];
for (const w of READS) LINES["c_" + w] = ["en", w[0].toUpperCase() + w.slice(1) + "!"];
Object.assign(LINES, { ph_hear: "听一听，这是哪个字母的声音？", ph_new: "来认一个单词！点一点每个字母，听听它怎么读！", ph_mix: "连起来听一听！", ph_find: "是哪一个？点一点图！", ph_self: "自己读一读，它是哪一个？", ph_you: "哇，你自己读出来啦！", ph_you2: "读对啦！", ph_two: "两个字母手拉手，念一个音！", ph_three: "三个字母手拉手，念一个音！" });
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
  snd(s, n = 1) {
    if (s && s !== "-") Voice.quick("ph@" + s, n);
  },
  /* 一个词，一个字母一个字母地念出来：用的是老师单独录的每个音，接在一起，不再把整个词拉长 */
  row: /* @__PURE__ */ new Map(),
  has: (w) => !!GR[w] && GR[w].every((q) => q.s === "-" || Pack.has("ph@" + q.s)),
  async spell(w) {
    let b = Phon.row.get(w);
    if (b) return b;
    const Q = GR[w], P = Q.filter((q) => q.s !== "-"), B = await Promise.all(P.map((q) => Pack.get("ph@" + q.s)));
    if (!Snd.cx || B.some((x) => !x)) return null;
    const n = P.length, gap = n < 4 ? 0.2 : n < 6 ? 0.13 : 0.08, top = n < 5 ? 0.56 : 0.38, r = Snd.cx.sampleRate;
    let t = 0;
    const at = P.map((q, i) => {
      const a = t, d = Math.min(top, B[i]._d);
      q.t = a;
      t += d + gap;
      return [a, d];
    }), len = t - gap + 0.05;
    b = Snd.cx.createBuffer(1, Math.ceil(len * r), r);
    const o = b.getChannelData(0);
    B.forEach((x, i) => {
      const c = x.getChannelData(0), f = Math.round(x._a * r), z = Math.min(c.length - f, Math.round(at[i][1] * r)), g = Math.round(at[i][0] * r), e = Math.min(z, Math.round(0.045 * r));
      for (let k = 0; k < z && g + k < o.length; k++) o[g + k] += c[f + k] * Math.min(1, (z - k) / e);
    });
    b._a = 0;
    b._d = len;
    b._g = 1;
    Phon.row.set(w, b);
    for (const k of Phon.row.keys()) {
      if (Phon.row.size <= 8) break;
      Phon.row.delete(k);
    }
    return b;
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
    const T = b ? G_.map((q) => q.t) : G_.map((q, k) => q.s === "-" ? null : k * 0.5), n = T.length, off0 = 0, all = b ? b._d : n * 0.5;
    let i = -1, t0 = b ? Snd.cx.currentTime : 0, acc = 0;
    if (b) {
      Voice.on = true;
      Snd.duck(true);
      Voice.play(b);
    }
    await new Promise((done) => {
      const lim = performance.now() + 7e3, off = G.on((dt) => {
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
  // 选一个词来拼：平时只用学过的、字母都按常规发音的，没拼过的先来，拼错过的隔一阵再来。只有最难那一档，才偶尔来一个没教过的
  used: /* @__PURE__ */ new Set(),
  reg: (w) => !!GR[w] && GR[w].length > 1 && GR[w].length < 5 && GR[w].every((q) => CAN[q.l] === q.s),
  seen: (i) => WORLD.en.it.slice(0, i + 1).flat(),
  pick(L) {
    var _a;
    const i = (_a = L.i) != null ? _a : Save.d.prog.en, K = Phon.known(i), hard = Gear.of("en") > 0 && i > 14, own = Phon.seen(i).filter(Phon.reg), news = hard && Math.random() < 0.4 ? READS.filter((w2) => GR[w2].every((q) => K.has(q.l + ":" + q.s))) : [], rec = (w2) => Save.d.ph.r[w2];
    let A = (news.length ? news : own).filter((w2) => !Phon.used.has(w2));
    if (!A.length) A = own.length ? own : ["cat", "dog", "pig"];
    const sc = (w2) => {
      const q = rec(w2);
      return (!q ? 0 : q[1] ? 2 + q[1] : q[2] === Day.now() ? 1.2 : -0.4) - ((L.it || []).includes(w2) ? 0.7 : 0) + Math.random() * 0.5;
    };
    const w = A.map((x) => [sc(x), x]).sort((a, b) => a[0] - b[0])[0][1];
    Phon.used.add(w);
    return w;
  },
  // 陪着选的图：平时用学过的词，差得远的；难的时候读音像的；图看着像的不要
  foes(w, n, i) {
    const G0 = Gear.of("en"), no = new Set(SAMEP.filter((s) => s.includes(w)).flat()), ok = (x) => x !== w && !no.has(x) && GR[x] && GR[x].length < 5, own = [...new Set(Phon.seen(i))].filter(ok), A = G0 > 0 || own.length < n ? [.../* @__PURE__ */ new Set([...own, ...READS.filter(ok)])] : own;
    return shuffle(A).map((x) => [(G0 > 0 ? 1 : -1) * Gear.near("en", w, x) + Math.random() * 0.8, x]).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
  },
  // 发音一样的字母不能当错的选项
  alike: (a, b) => {
    const S = (l) => /* @__PURE__ */ new Set([...Object.values(GR).flat().filter((q) => q.l === l).map((q) => q.s), ...{ c: ["K", "S"], k: ["K"], ck: ["K"], s: ["S"], z: ["Z", "S"], g: ["G", "JH"], j: ["JH"], y: ["Y", "IY"], i: ["IH", "AY"], e: ["EH", "IY"], a: ["AE", "EY"], o: ["AA", "AO", "OW"], u: ["AH", "UW"] }[l] || []]), x = S(a);
    for (const s of S(b)) if (x.has(s)) return true;
    return false;
  },
  near: { b: "dph", d: "btg", p: "bdt", t: "dfl", f: "vth", v: "fwb", m: "nwh", n: "mhr", g: "dbq", k: "tgx", c: "gte", s: "xfv", h: "nbf", l: "tif", r: "nvw", j: "gdi", w: "vmy", y: "wvj", z: "nvx", x: "kzs", a: "eou", e: "aiu", i: "eau", o: "aue", u: "oae" },
  // 平时陪着的字母，声音要差得远，一听就能分开；最难那一档才放容易听混的
  letters(l, s, n) {
    var _a;
    let B = "abcdefghijklmnoprstuvwyz".split("").filter((x) => x !== l && !Phon.alike(x, l));
    if (l.length > 1) {
      const D = [...Phon.known((_a = (G.L || {}).i) != null ? _a : Save.d.prog.en)].map((x) => x.split(":")).filter(([a, z]) => a.length === 2 && a !== l && CAN[a] === z && !Phon.alike(a, l)).map((x) => x[0]);
      if (D.length >= n) B = D;
    }
    if (Gear.of("en") > 0) {
      const A = (Phon.near[l[0]] || "").split("").filter((x) => B.includes(x));
      return [...shuffle(A), ...shuffle(B.filter((x) => !A.includes(x)))].slice(0, n);
    }
    const k = KIN[s] || 0, far = shuffle(B.filter((x) => (KIN[CAN[x]] || 0) !== k)), R = [];
    for (const x of far) if (R.length < n && !R.some((y) => KIN[CAN[y]] && KIN[CAN[y]] === KIN[CAN[x]])) R.push(x);
    for (const x of far) if (R.length < n && !R.includes(x)) R.push(x);
    return R;
  }
};
const rdl = (q, cls = "") => {
  const e = el("button", "rdl " + (q.s === "-" ? "q" : VOWS.has(q.s) ? "v" : "c") + (q.l.length > 1 ? " w2" : "") + cls);
  e.append(el("b", "", q.l));
  e._q = q;
  return e;
};
Object.assign(Phon, {
  /* ar、sh 这样几个字母念一个音的：头一回点到，念完音再说一句“两个字母手拉手，念一个音”，两个字母下面连着一道弯弯的线 */
  told: /* @__PURE__ */ new Set(),
  two(l, e) {
    if (l.length < 2 || Phon.told.has(l)) return;
    Phon.told.add(l);
    Phon.tell = G.wait(1.15).then(() => {
      if (!e.isConnected) return;
      e.classList.remove("hand");
      void e.offsetWidth;
      e.classList.add("hand");
      return say(l.length > 2 ? "ph_three" : "ph_two", { min: 1 });
    });
  }
});
Object.assign(Beat, {
  /* 拼一个单词，分三步：点字母听发音；字母一个一个亮起来，连成整个词念出来；再点对应的图。
     最难那一档，而且这个词以前拼对过，才跳过第二步，让他自己读（solo） */
  async read(o) {
    var _a;
    await Gear.cheer();
    const lv = G.L || {}, i0 = (_a = lv.i) != null ? _a : Save.d.prog.en, t = o.t || Phon.pick(lv), Q = GR[t], g = Gear.of("en"), solo = g > 0 && (Save.d.ph.r[t] || [])[1] > 0, m = G.mon, h = G.hero;
    Pic.tex(SPIC(t));
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    const b = board("rdb" + (Q.reduce((a, q) => a + (q.l.length > 1 ? 1.4 : 1), 0) > 3.5 ? " rdlong" : "")), hd = el("p", "rdh"), row = el("div", "rdw"), L = Q.map((q) => rdl(q));
    row.append(...L);
    b.append(hd, row);
    L.forEach((e, i) => {
      e.style.animationDelay = i * 0.09 + "s";
    });
    Snd.play("card", 0.5, 1.5);
    let miss = 0, help = 0, idle = 0, rep = 0, st = "tap", line = "", win = null, busy = false;
    const heardL = /* @__PURE__ */ new Set(), ask = () => say(line, Array.isArray(line) ? { cap: LINES[line[0]] } : void 0), step = (k, tx2, id) => {
      hd.replaceChildren(el("i", "", String(k)), tx2);
      line = id;
      idle = 0;
      return ask();
    };
    const lit = (e) => {
      e.classList.remove("say");
      void e.offsetWidth;
      e.classList.add("say");
    };
    L.forEach((e, i) => tap(e, () => {
      if (busy) return;
      idle = 0;
      Hand.off();
      lit(e);
      if (e._q.s === "-") {
        e.classList.add("shh");
        Snd.play("tap", 0.3, 0.7);
      } else {
        Phon.snd(e._q.s);
        if (st === "tap") Phon.two(e._q.l, e);
      }
      if (st !== "tap" || heardL.has(i)) return;
      heardL.add(i);
      e.classList.add("ok");
      if (heardL.size === L.length) {
        st = "mix";
        G.wait(1).then(win);
      }
    }));
    b._L = L;
    const off = G.on((dt) => {
      if (st !== "tap") return;
      idle += dt;
      if (idle > 2.6 * Gear.slow("en", t) && !Hand.fn) {
        const i = L.findIndex((e, k) => !heardL.has(k));
        if (i >= 0) Hand.at(L[i]);
      }
      if (idle > 12) {
        idle = 3;
        if (rep++ < 2) ask();
      }
    });
    const all = new Promise((r) => {
      win = r;
    });
    step(1, "点字母，听发音", "ph_new");
    await all;
    off();
    Hand.off();
    if (Phon.tell) {
      const p = Phon.tell;
      Phon.tell = null;
      await p;
      await hush(2.4);
    }
    const join = async () => {
      busy = true;
      row.classList.add("mix");
      await Phon.sweep(t, L);
      await G.wait(0.12);
      L.forEach(lit);
      await say("c_" + t, { min: 0.7 });
      row.classList.remove("mix");
      busy = false;
    };
    if (!solo) {
      await step(2, "连起来，听整个词", "ph_mix");
      await join();
      await G.wait(0.25);
    }
    const n = clamp(3 + (g < 0 ? -1 : g > 0 ? 1 : 0), 2, 4), C = shuffle([t, ...Phon.foes(t, n - 1, i0)]).map((w, i) => {
      const e = el("button", "rdo");
      e.append(picEl(SPIC(w)));
      e._v = w;
      e.style.animationDelay = i * 0.08 + "s";
      return e;
    }), right = C.find((e) => e._v === t);
    st = "find";
    Tray.set(...C);
    step(solo ? 2 : 3, solo ? "自己读一读，点对应的图" : "点一点对应的图", solo ? "ph_self" : ["ph_find", "c_" + t]);
    for (; ; ) {
      const c = await Tray.choose(C, (k) => {
        if (k > 1 || miss) Hand.at(right);
        help = 1;
        if (miss || !solo) line = ["ph_find", "c_" + t];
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
      await join();
    }
    Hand.off();
    Snd.play("ok", 0.9);
    row.classList.add("done");
    const ok = !miss && !help;
    Phon.mark("r", t, ok);
    Gear.tell("en", miss, help ? 0 : 1);
    await say(["c_" + t, ok && solo ? "ph_you" : "ph_you2"], { min: 1.1 });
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
  /* 听音找字母：怪兽吐出几个字母泡泡，老师念两遍，听到哪个音，就戳哪个 */
  async ear(o) {
    var _a;
    const m = G.mon, h = G.hero, NEED = o.need || 4;
    await Gear.cheer();
    const fit = (q2) => CAN[q2.l] === q2.s, uniq = (A) => [...new Map(shuffle(A).map((q2) => [q2.l, q2])).values()], bad = (q2) => {
      const r = Save.d.ph.s[q2.l];
      return (r ? r[1] / r[0] : 0.4) + Math.random() * 0.5;
    }, of = (W) => uniq(W.filter((w) => GR[w]).flatMap((w) => GR[w]).filter(fit)).sort((a, b) => bad(a) - bad(b)), L = of(o.it).slice(0, NEED);
    for (const q2 of of(Phon.seen((_a = (G.L || {}).i) != null ? _a : Save.d.prog.en))) if (L.length < NEED && !L.some((x) => x.l === q2.l)) L.push(q2);
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.9);
    m.play(MA.jump);
    const gl = el("button", "goal ear"), ic = icon("i-say", "gs");
    gl.append(ic, el("b", "", "听声音，点字母"));
    const pips = L.map(() => {
      const i = el("i");
      gl.append(i);
      return i;
    });
    let q = null;
    const pl = (n = 2) => {
      gl.classList.remove("ring");
      void gl.offsetWidth;
      gl.classList.add("ring");
      Phon.snd(q.s, n);
    };
    tap(gl, () => {
      if (q) pl(1);
    });
    Tray.set(gl);
    await say("ph_hear", { min: 0.8 });
    for (let r = 0; r < L.length; r++) {
      q = L[r];
      gl._q = q;
      const g = Gear.of("en"), n = clamp(3 + (g < 0 ? -1 : g > 0 ? 1 : 0), 2, 4), V = shuffle([q.l, ...Phon.letters(q.l, q.s, n - 1)]), XS = [0, 0, [0.34, 0.66], [0.26, 0.5, 0.74], [0.18, 0.4, 0.62, 0.84]][n], first = g <= 0 && !Save.d.ph.s[q.l], t1 = first ? 1.75 : 0;
      let idle = -1.2 - t1, miss = 0, aid = false, over = false, win;
      const done = new Promise((k) => {
        win = k;
      }), F = V.map((l, i) => {
        const e = el("button", "bub hard ltr");
        shades(e, "--b", BC5[(i + r) % 5]);
        e.append(el("b", l.length > 1 ? "dd" : "", l));
        e._v = l;
        const p = mouthPt(), f2 = Fl.add(e, { x: p[0] / E.w, y: p[1] / E.h, s: 0, v: l, by: 0.016 }), y1 = 0.36 + i % 2 * (E.asp < 1 ? 0.12 : 0.1), to = (x, y, z, d) => {
          const a = f2.x, b = f2.y, c = f2.s;
          return G.tween(d, (k) => {
            if (f2.used) return;
            f2.x = lerp(a, x, k);
            f2.y = lerp(b, y, k);
            f2.s = lerp(c, z, k);
          }, "back");
        }, out = () => {
          m.mt = 1;
          Snd.play("blub", 0.5, 1 + i * 0.15);
          G.wait(0.25).then(() => {
            m.mt = 0;
          });
        };
        if (first && l === q.l) {
          out();
          to(0.5, 0.36, 1.35, 0.45);
          G.wait(0.6).then(() => {
            if (!over) {
              e.classList.add("teach");
              Phon.snd(q.s);
            }
          });
          G.wait(t1).then(() => {
            e.classList.remove("teach");
            if (!over) to(XS[i], y1, 1, 0.35);
          });
        } else G.wait(t1).then(() => {
          if (!over) {
            out();
            to(XS[i], y1, 1, 0.45);
          }
        });
        tap(e, () => {
          if (f2.used || over) return;
          idle = 0;
          Hand.off();
          f2.used = 1;
          if (l === q.l) {
            over = true;
            win(f2);
          } else {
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
            G.wait(0.6).then(() => {
              if (!over) pl();
            });
          }
        });
        return f2;
      });
      G.wait(t1 + 0.75).then(() => {
        if (!over) pl();
      });
      const off = G.on((dt) => {
        const a = idle;
        idle += dt;
        if (idle > (miss ? 3.4 : 6 * Gear.slow("en", "")) && !Hand.fn) {
          aid = true;
          const f2 = F.find((z) => z.v === q.l);
          if (f2 && !f2.used) Hand.at(() => [f2.x * E.w, f2.y * E.h]);
        }
        if (idle > 4.5 && a <= 4.5) pl();
        if (idle > 9.5) {
          idle = 4.4;
        }
      });
      const f = await done;
      off();
      f.el.classList.add("yes");
      pips[r].classList.add("on");
      Phon.mark("s", q.l, !miss && !aid);
      Gear.tell("en", miss, aid ? 0 : 1);
      Snd.play("tick", 0.5, note(r * 2));
      FX.stars(E.unproject(f.x * E.w, f.y * E.h, 1), 9);
      F.forEach((z) => {
        if (z !== f && !z.dead) {
          const c = z.s;
          z.used = 1;
          G.tween(0.2, (k) => {
            z.s = c * (1 - k);
          }).then(() => {
            z.dead = 1;
          });
        }
      });
      await G.wait(0.15);
      Phon.snd(q.s);
      await G.wait(0.65);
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
