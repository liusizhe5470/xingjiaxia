"use strict";
const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== void 0) e.textContent = txt;
  return e;
};
const SVG = "http://www.w3.org/2000/svg";
const icon = (id, cls, vb) => {
  const s = document.createElementNS(SVG, "svg");
  if (cls) s.setAttribute("class", cls);
  s.setAttribute("viewBox", vb || (id === "i-hand" ? "0 0 90 110" : id === "i-star" ? "0 0 100 100" : "0 0 64 64"));
  const u = document.createElementNS(SVG, "use");
  u.setAttribute("href", "#" + id);
  s.append(u);
  return s;
};
const starSvg = () => {
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", "0 0 100 100");
  const p = document.createElementNS(SVG, "path");
  p.setAttribute("d", "M50 9 62 36 92 39 69 59 76 89 50 73 24 89 31 59 8 39 38 36Z");
  s.append(p);
  return s;
};
const picEl = (n, cls) => {
  const i = el("img", cls);
  Pic.set(i, n);
  i.alt = "";
  i.draggable = false;
  return i;
};
const ctr = (e) => {
  const r = e.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
const tap = (b, fn) => {
  b.addEventListener("pointerdown", (v) => {
    v.preventDefault();
    Snd.init();
    fn(v);
  });
  b.addEventListener("click", (v) => {
    if (v.detail === 0) fn(v);
  });
  b.addEventListener("contextmenu", (v) => v.preventDefault());
};
const say = async (ids, o) => {
  const r = G.run;
  await Voice.say(ids, o);
  if (G.run !== r) await new Promise(() => {
  });
};
const heard = async (max) => {
  const r = G.run;
  await Voice.heard(max);
  if (G.run !== r) await new Promise(() => {
  });
};
const hush = async (max = 1.6) => {
  let t = 0;
  while (Voice.on && t < max) {
    await G.wait(0.08);
    t += 0.08;
  }
};
const countUp = async (n, fn, gap = 0.42) => {
  const r = G.run;
  await Voice.row(Array.from({ length: n }, (_, i) => "n" + (i + 1)), fn, gap);
  if (G.run !== r) await new Promise(() => {
  });
};
const note = (n) => Math.pow(2, [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][Math.min(n, 11)] / 12);
const BAT = { eye: [0, 2.3, 13.6], tgt: [0, 1.85, 0], fov: 0.56, shift: 0.2 }, WIDE = { eye: [-0.3, 1.9, 11.8], tgt: [0, 2, 0], fov: 0.58, shift: 0.04 };
const SIGNC = { en: ["#ff8fb4", "#6b1540"], zh: ["#ffd34d", "#6a3208"], ma: ["#5fe0ff", "#0d3a72"] };
const CCOL = { 水: ["#2aa5ff", "#1361b8"], 火: ["#ff5a2b", "#b32a08"], 山: ["#19b68a", "#0a7256"], 木: ["#44b83c", "#217520"], 石: ["#8a90ac", "#525878"], 日: ["#ffa51f", "#bb6500"], 月: ["#eeb52a", "#9d6b00"], 大: ["#ff4d5e", "#ac1a2b"], 小: ["#e765c9", "#992680"], 人: ["#ff8a2a", "#b24e00"], 风: ["#30c3dd", "#0c7a90"], 雨: ["#4f7bff", "#2443b8"] };
const Fl = {
  L: [],
  add(e, o = {}) {
    const f = Object.assign({ el: e, x: 0.5, y: 0.5, t: rand(6), bx: 6e-3, by: 0.012, s: 1, r: 0 }, o);
    $("play").append(e);
    Fl.L.push(f);
    Fl.put(f);
    return f;
  },
  put(f) {
    f.el.style.transform = "translate(".concat((f.x + Math.sin(f.t * 1.1) * f.bx) * E.w, "px,").concat((f.y + Math.sin(f.t * 1.7 + 1) * f.by) * E.h, "px) translate(-50%,-50%) rotate(").concat(f.r, "rad) scale(").concat(Math.max(0, f.s), ")");
  },
  step(dt) {
    let n = 0;
    for (const f of Fl.L) {
      if (f.dead) {
        f.el.remove();
        continue;
      }
      f.t += dt;
      if (f.fn) f.fn(f, dt);
      Fl.put(f);
      Fl.L[n++] = f;
    }
    Fl.L.length = n;
  },
  clear() {
    Fl.L.forEach((f) => f.el.remove());
    Fl.L = [];
    $("play").innerHTML = "";
  },
  // fly to a point in px that may move
  to(f, fn, d = 0.35, s1 = 0.5, arc = 0.1) {
    const x = f.x, y = f.y, s = f.s, bx = f.bx, by = f.by;
    f.fly = 1;
    return G.tween(d, (k) => {
      const [a, b] = fn();
      f.x = lerp(x, a / E.w, k);
      f.y = lerp(y, b / E.h, k) - Math.sin(k * Math.PI) * arc;
      f.s = lerp(s, s1, k);
      f.bx = bx * (1 - k);
      f.by = by * (1 - k);
    }, "in");
  }
};
const Hand = { fn: null, at(fn, big) {
  Hand.fn = typeof fn === "function" ? fn : () => ctr(fn);
  $("hand").hidden = false;
  $("hand").classList.toggle("big", !!big);
  Hand.step();
}, off() {
  Hand.fn = null;
  $("hand").hidden = true;
}, step() {
  if (!Hand.fn) return;
  const p = Hand.fn();
  if (!p) return;
  $("hand").style.transform = "translate(".concat(p[0], "px,").concat(p[1], "px)");
} };
const Tray = {
  set(...L) {
    const t = $("tray");
    t.innerHTML = "";
    t.append(...L);
    t.classList.add("off");
    void t.offsetWidth;
    Tray.on();
  },
  on() {
    $("tray").classList.remove("off");
  },
  off() {
    $("tray").classList.add("off");
    Hand.off();
  },
  // wait for one of the buttons; idle(n) is called when the child does nothing for a while
  choose(L, idle, wait = 7) {
    return new Promise((ok) => {
      let t = 0, n = 0, done = false;
      const off = G.on((dt) => {
        t += dt;
        if (t > wait) {
          t = -4;
          idle && idle(++n);
        }
      });
      L.forEach((b) => b.onclick = () => {
        if (done) return;
        done = true;
        off();
        Hand.off();
        Snd.init();
        ok(b);
      });
    });
  }
};
const orbFly = (from, to, dur = 0.4) => new Promise((res) => {
  const [x0, y0] = ctr(from), o = el("div", "orb"), i = from.querySelector("b,img");
  if (i) {
    const c = i.cloneNode(true), n = c.textContent.length;
    c.removeAttribute("class");
    if (n > 4) c.style.fontSize = 4 / n + "em";
    o.append(c);
  }
  o.style.transform = "translate(".concat(x0, "px,").concat(y0, "px) scale(1.2)");
  $("play").append(o);
  G.tween(dur, (k) => {
    const [x1, y1] = to();
    o.style.transform = "translate(".concat(lerp(x0, x1, k), "px,").concat(lerp(y0, y1, k) - Math.sin(k * Math.PI) * E.h * 0.1, "px) scale(").concat(lerp(1.2, 0.5, k), ") rotate(").concat(k * 200, "deg)");
  }, "in").then(() => {
    o.remove();
    res();
  });
});
const line3 = (a, b, w, c) => {
  const V = E.V, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], x = V[0] * d[0] + V[4] * d[1] + V[8] * d[2], y = V[1] * d[0] + V[5] * d[1] + V[9] * d[2];
  E.immediate.push({ p: [0, 1, 2].map((i) => (a[i] + b[i]) / 2), s: w, st: Math.hypot(x, y) / 2 / w, rot: Math.atan2(y, x) - Math.PI / 2, img: 8, c, a: 1, add: 0 });
};
const handPt = () => {
  const p = E.project(G.hero.at("wrR", 0, -0.2, 0));
  return [p[0], p[1]];
}, mouthPt = () => {
  const p = E.project(G.mon.sp.mouth(G.mon));
  return [p[0], p[1]];
};
const numTiles = (n, lo, hi, dots) => {
  const S = /* @__PURE__ */ new Set([n]);
  let g = 0;
  while (S.size < 3 && g++ < 60) {
    const v = n + pick([-2, -1, 1, 2, 1, -1]);
    if (v >= lo && v <= hi) S.add(v);
  }
  for (let v = 1; S.size < 3; v++) S.add(v);
  return [...S].sort((a, b) => a - b).map((v, i) => {
    const b = el("button", "num");
    b._v = v;
    shades(b, "--c", ["#7a5cf0", "#2aa5ff", "#17bfa6"][i]);
    b.style.setProperty("--d", ["#4e35b8", "#1569c4", "#0b8172"][i]);
    b.append(el("b", "", String(v)));
    if (dots) {
      const d = el("span", "dots");
      for (let k = 0; k < v; k++) d.append(el("i"));
      b.append(d);
    }
    return b;
  });
};
const settle = () => {
  const m = G.mon;
  if (m.good) return;
  m.mt = 0;
  m.lt = 0.28;
  m.at_ = 0.34;
  m.lot = 0;
  m.gt = [-0.25, -0.03];
  G.hero.ft.angry = 0.2;
  G.hero.ft.open = 1;
};
const Beat = {
  /* 汉字魔法：选对的字，字就变成真的 */
  async spell(o) {
    const h = G.hero, ch = o.t, K = (CH2T[ch] || []).filter((k) => TROUBLE[k].who.includes(G.mon.key) && (k !== "fire" || !THEMES[W.th].land)), kind2 = K.length ? pick(K) : "need", T = TROUBLE[kind2], s = G.tr = { k: kind2, ch };
    await Gear.cheer();
    await Gear.teach("zh", ch);
    let miss = 0, aid = false, ev = -1;
    const gi = Gear.item("zh", ch), others = Gear.sort("zh", ch, [...new Set(gi > 0 ? [...o.it, ...learned("zh")] : o.it)].filter((c) => c !== ch && !(T.ok || []).includes(c))).slice(0, Gear.many("zh", ch, o.few ? 2 : 3, 2, 4) - 1), cards = shuffle([ch, ...others]).map(runeEl);
    await T.start(s);
    if (kind2 !== "big") Cam.to(BAT, 0.7);
    settleHero(kind2);
    const right = cards.find((b) => b._v === ch), ask = () => say(kind2 === "need" ? "u" + ch : "s_".concat(kind2, "_").concat(ch));
    Tray.set(...cards);
    Snd.play("card", 0.35, 1.6);
    ask();
    for (; ; ) {
      const c = await Tray.choose(cards, (n) => {
        if (n > 1 || miss) {
          Hand.at(right);
          aid = true;
        }
        if (n < 4) ask();
      });
      if (ev < 0) ev = aid ? 0 : 1;
      Voice.stop();
      Snd.play("tap", 0.8);
      c.classList.add("gone");
      await orbFly(c, () => E.project(h.at("chest", 0, 2, 0.6)), 0.34);
      Tray.off();
      if (c._v === ch) {
        Learn.mark("zh", ch, ch, miss, ev);
        Snd.play("ok", 0.6);
        say("c" + ch);
        await glyph(ch, T.at(s)());
        await T.win(s, ch);
        break;
      }
      miss++;
      const r = await T.lose(s, c._v);
      await say(r);
      cards.splice(cards.indexOf(c), 1);
      c.remove();
      if (kind2 !== "big") Cam.to(BAT, 0.5);
      Tray.on();
      if (cards.length === 1 || miss > 1) Hand.at(right);
      ask();
    }
    G.tr = null;
    h.frozen = false;
    return { t: ch, sub: "zh" };
  },
  /* 字母召唤：拼出单词，伙伴就跳出来 */
  async spellWord(w, L = 1, line = "p_") {
    await Gear.cheer();
    {
      const g = Gear.item("en", w), m = Learn.mem[w];
      L = clamp(L + (g > 0 && m && m.n > 1 ? 1 : g < 0 ? -1 : 0), 1, 3);
    }
    const Q = GR[w] || [...w].map((l) => ({ l, s: "-" })), C = Q.map((q) => q.l);
    let miss = 0, left = C.length, landed = 0;
    const plq = el("div", "plq"), sl = C.map((c, i) => {
      const d = el("span", "sl" + (c.length > 1 ? " w2" : "")), g = el("i", "", c);
      if (L === 3 && i) g.style.visibility = "hidden";
      d.append(g);
      return d;
    });
    plq.append(picEl(picOf("en", w), "pp"), ...sl);
    Cam.to(BAT, 0.6);
    Tray.set(plq);
    Snd.play("card", 0.35, 1.6);
    const ask = () => say(line + w);
    ask();
    const ex = L === 1 ? [] : [...new Set(shuffle(Q.filter((q) => q.s !== "-")).flatMap((q) => Phon.letters(q.l, q.s, 1)))].filter((c) => !C.some((x) => x === c || Phon.alike(x, c))).slice(0, 2), bag = shuffle([...C, ...ex]), N = bag.length;
    await new Promise((done) => {
      const free = (c) => C.findIndex((v, i) => !sl[i]._on && v === c), next = () => C.findIndex((v, i) => !sl[i]._on);
      const F = bag.map((c, i) => {
        const b = el("button", "bub");
        b.append(el("b", c.length > 1 ? "dd" : "", c));
        const f = Fl.add(b, { x: 0.5 + (i - (N - 1) / 2) * Math.min(0.135, 0.66 / N), y: 0.33 + (i % 2 ? 0.085 : -0.03), s: 0, c, by: 0.018 });
        G.wait(0.15 + i * 0.1).then(() => {
          Snd.play("pop", 0.5, note(i));
          G.tween(0.4, (k) => {
            f.s = k;
          }, "back");
        });
        tap(b, () => hit(f));
        return f;
      });
      let idle = 0, rep = 0;
      const off = G.on((dt) => {
        idle += dt;
        if (idle > 5 && !Hand.fn) {
          const c = C[next()], f = F.find((q) => !q.used && q.c === c);
          if (f) Hand.at(() => [f.x * E.w, f.y * E.h]);
        }
        if (idle > 11) {
          idle = 0;
          if (rep++ < 2) ask();
        }
      });
      const hit = (f) => {
        if (f.used) return;
        idle = 0;
        Hand.off();
        let i = L === 3 ? next() : free(f.c);
        if (i >= 0 && C[i] !== f.c) i = -1;
        if (i < 0) {
          miss++;
          Snd.play("bounce", 0.8, 0.8);
          f.el.classList.remove("no");
          void f.el.offsetWidth;
          f.el.classList.add("no");
          if (!C.includes(f.c)) {
            f.used = 1;
            const y = f.y;
            G.tween(0.8, (k) => {
              f.y = y - k * 0.4;
              f.s = 1 - k * 0.6;
              f.r = k * 3;
            }, "in").then(() => {
              f.dead = 1;
            });
          }
          return;
        }
        f.used = 1;
        sl[i]._on = 1;
        left--;
        Snd.play("pop", 0.8, 1.2);
        Snd.play("tick", 1, note((C.length - left - 1) * 2));
        Fl.to(f, () => ctr(sl[i]), 0.28, 0.85, 0.05).then(() => {
          f.dead = 1;
          sl[i].firstChild.style.visibility = "";
          sl[i].classList.add("on");
          if (Q[i].s === "-") {
            sl[i].classList.add("shh");
            Snd.play("bounce", 0.5, 1.5);
          } else {
            Snd.play("bounce", 0.25, 1.5);
            Phon.snd(Q[i].s);
            sl[i].classList.add("say");
          }
          if (++landed === C.length) {
            off();
            Hand.off();
            F.forEach((q) => {
              if (!q.used) {
                q.used = 1;
                G.tween(0.25, (k) => {
                  q.s = 1 - k;
                }).then(() => {
                  q.dead = 1;
                });
              }
            });
            done();
          }
        });
      };
    });
    Learn.mark("en", w, w, miss > 1 ? 2 : miss, 0);
    await G.wait(0.42);
    sl.forEach((d) => d.classList.remove("say"));
    if (GR[w]) await Phon.sweep(w, sl);
    say("c_" + w);
    Snd.play("ok", 0.6);
    plq.classList.add("done");
    await G.wait(0.6);
    Tray.off();
    return miss;
  },
  async call(o) {
    await Beat.spellWord(o.t, o.lv);
    await summon(o.t);
    return { t: o.t, sub: "en", latin: 1 };
  },
  /* 星星大炮：盾牌上写几，就装几颗星星 */
  async cannon(o) {
    const m = G.mon, h = G.hero, N = o.x ? val(o.x) : pick(o.n), L = o.x ? 3 : N > 5 ? 2 : 1;
    let left = N, load = 0, miss = 0, txt = o.x ? showT(o.x) : null;
    m.play(MA.roar, { at: [[0.35, () => m.say("roar", 0.8)]] });
    const sp = () => [m.pos[0] - 1.75, 1.75, 1], q = W.plate(shieldArt(m.key, left, txt, L === 1), { p: sp(), ry: -0.32, w: 1.25, h: 1.42, s: 0.01 });
    G.sh = q;
    Snd.play("clank", 0.9, 0.8);
    FX.ring(sp(), 3, [0.7, 0.9, 1]);
    G.tween(0.45, (k) => {
      q.s = k;
    }, "back");
    Cam.to(BAT, 0.7);
    await G.wait(0.6);
    const cn = Props.add("cannon", { p: [-1.55, 6, 1.2], s: 1, r: [0, 0.28, 0] });
    await moveTo(cn, [-1.55, 0.78, 1.2], 0.35, { ez: "in" });
    cn.jv = -7;
    thump(0.7, -1.55, 1.2);
    const mouth = () => [cn.p[0] + 0.75, cn.p[1] + 0.42, cn.p[2] + 0.1];
    const fr = el("div", "frame"), cells = Array.from({ length: L === 1 ? 5 : 10 }, () => {
      const c = el("span", "ce");
      c.append(starSvg());
      return c;
    }), cnt = el("b", "cnt", "0"), go = el("button", "fire");
    const g5 = el("div", "cells" + (L === 1 ? " one" : ""));
    g5.append(...cells);
    if (L === 1) cells.forEach((c, i) => c.classList.toggle("want", i < N));
    fr.append(g5, cnt);
    go.append(el("b", "", "发射"));
    go.disabled = true;
    Tray.set(fr, go);
    const ask = () => say(o.x ? ["y" + o.x, "m_load"] : "k" + N);
    ask();
    const mk = (n) => {
      const P = shuffle([[0.07, 0.27], [0.07, 0.47], [0.15, 0.2], [0.26, 0.22], [0.36, 0.21], [0.45, 0.27], [0.14, 0.63], [0.28, 0.65], [0.8, 0.21], [0.92, 0.32], [0.93, 0.53], [0.79, 0.63]]);
      const T_ = [];
      for (let i = 0; i < n; i++) {
        const b = el("button", "sta");
        b.append(starSvg());
        b.setAttribute("aria-label", "星星");
        const [x, y] = P[i % 12];
        const f = Fl.add(b, { x, y, s: 0, by: 0.014 });
        G.wait(i * 0.05).then(() => G.tween(0.35, (k) => {
          f.s = k;
        }, "back"));
        tap(b, () => take(f));
        T_.push(f);
      }
      return T_;
    };
    let S = [], idle = 0, busy = false, rep = 0;
    const show = () => {
      cells.forEach((c, i) => c.classList.toggle("on", i < load));
      cnt.textContent = load;
      go.disabled = !load;
      go.classList.toggle("hot", load === left);
    };
    const take = (f) => {
      if (f.used || busy || load >= cells.length) return;
      f.used = 1;
      idle = 0;
      Hand.off();
      load++;
      const n = load;
      Snd.play("tick", 1, note(n - 1));
      Voice.quick("n" + n);
      Fl.to(f, () => {
        const p = E.project(mouth());
        return p;
      }, 0.24, 0.35).then(() => {
        f.dead = 1;
        cn.jv = 4;
        Snd.play("clank", 0.35, 1.5);
        popNum(n, [mouth()[0], mouth()[1] + 0.9, 1.6]);
      });
      show();
      cnt.classList.remove("hop");
      void cnt.offsetWidth;
      cnt.classList.add("hop");
    };
    S = mk(Math.min(12, N + 2));
    show();
    const off = G.on((dt) => {
      if (busy) return;
      idle += dt;
      if (idle > 4.5 && !Hand.fn) {
        if (load === left || load && !S.some((f) => !f.used)) Hand.at(go);
        else if (load < left) {
          const f = S.find((x) => !x.used);
          if (f) Hand.at(() => [f.x * E.w, f.y * E.h]);
        }
      }
      if (idle > 11) {
        idle = 0;
        if (rep++ < 3) ask();
      }
    });
    for (; ; ) {
      await new Promise((ok) => {
        go.onclick = () => {
          if (!load || busy) return;
          busy = true;
          Hand.off();
          ok();
        };
      });
      const k = load;
      if (k !== left && left === N) miss++;
      Voice.stop();
      Tray.off();
      S.forEach((f) => {
        f.el.style.pointerEvents = "none";
        f.el.style.opacity = 0.25;
      });
      say("m_fire", { soft: 1, extra: 1 });
      Cam.to(WIDE, 0.5);
      await G.wait(0.35);
      for (let i = 0; i < k; i++) {
        const a = mouth(), t2 = sp();
        cn.jv = 8;
        cn.p[0] -= 0.12;
        G.tween(0.15, (z) => {
          cn.p[0] = -1.67 + 0.12 * z;
        });
        FX.flash(a, 1.5);
        FX.puff(a, 3, { s: 0.5 });
        Snd.play("fire", 0.45, 1.3 + i * 0.05);
        const extra = left <= 0;
        bolt(a, extra ? m.sp.belly(m) : [t2[0] + rand(-0.3, 0.3), t2[1] + rand(-0.3, 0.3), t2[2]], 0.26, { arc: 0.5 }).then(() => {
          if (extra) {
            m.bump(2);
            Snd.play("bounce", 0.9, 1.2);
            FX.stars(m.sp.belly(m), 5);
            return;
          }
          FX.flash(t2, 1.8, [0.7, 0.9, 1]);
          shards(t2, 8, shc(m.key));
          q.s = 1.08;
          G.tween(0.15, (z) => {
            q.s = 1.08 - 0.08 * z;
          });
        });
        await G.wait(0.27);
        if (!extra) {
          left--;
          Snd.play("crack", 0.5, 1 + i * 0.06);
          Snd.play("tick", 0.9, note(i));
          W.setPlate(q, shieldArt(m.key, left, null, L === 1, N));
        }
        await G.wait(L === 1 ? 0.2 : 0.12);
      }
      load = 0;
      if (left <= 0) break;
      cells.forEach((c, i) => c.classList.toggle("want", L === 1 && i < left));
      show();
      m.say("laugh", 0.8);
      m.play(MA.taunt);
      await say("m_more");
      Cam.to(BAT, 0.5);
      S = S.filter((f) => {
        if (f.dead) return false;
        f.el.style.pointerEvents = "";
        f.el.style.opacity = 1;
        return !f.used;
      });
      if (S.length < left) S.push(...mk(left - S.length + 1));
      Tray.on();
      busy = false;
      idle = 2;
    }
    off();
    S.forEach((f) => {
      f.dead = 1;
    });
    const t = sp();
    q.dead = 1;
    G.sh = null;
    shards(t, 50, shc(m.key));
    FX.flash(t, 4, [0.8, 0.95, 1]);
    Snd.play("crack", 1, 0.8);
    Snd.play("big", 0.5);
    Cam.shake(1);
    hurt({ big: 1 });
    popNum(N, [t[0], t[1] + 1, 1.5], "#ffe27a");
    say(o.x ? "x" + o.x : "n" + N);
    await G.wait(0.7);
    shrink(cn);
    Learn.mark("ma", o.x || String(N), o.x ? showT(o.x) : String(N), miss);
    await G.wait(0.3);
    return { t: String(N), sub: "ma", latin: 1 };
  },
  /* 喂大嘴怪：它想吃几个，就喂几个 */
  async feed(o) {
    const m = G.mon, h = G.hero, N = o.x ? val(o.x) : pick(o.n), L = o.x ? 3 : N > 5 ? 2 : 1;
    let n = 0, miss = 0;
    Cam.to(BAT, 0.6);
    m.mt = 0.9;
    m.lt = 0;
    m.say("roar", 0.7);
    m.play(MA.jump);
    const free = L > 1;
    const th = el("div", "think"), num = el("b", o.x ? "ex" : "", o.x ? showT(o.x) : String(N)), row = el("div", "ta");
    const ap = Array.from({ length: N }, () => {
      const i = picEl("apple");
      row.append(i);
      return i;
    });
    th.append(num);
    if (L < 3) th.append(row);
    if (N > 5) row.classList.add("two");
    const tf = Fl.add(th, { s: 0, bx: 3e-3, by: 6e-3 });
    tf.fn = (f) => {
      const p = E.project([m.pos[0] - 2.15, m.sp.h + 0.15, 0.6]);
      f.x = p[0] / E.w;
      f.y = Math.max(0.3, p[1] / E.h);
    };
    G.tween(0.4, (k) => {
      tf.s = k;
    }, "back");
    const bk = el("div", "bask"), all = Array.from({ length: Math.max(6, N + 2) }, () => {
      const b = el("button", "app");
      b.append(picEl("apple"));
      b.setAttribute("aria-label", "苹果");
      return b;
    });
    bk.append(...all);
    const ok = el("button", "fire ok");
    ok.append(el("b", "", "够了"));
    ok.disabled = true;
    Tray.set(bk, ...free ? [ok] : []);
    const ask = () => say("a" + (o.x || N));
    ask();
    let idle = 0, rep = 0, full = false, fly = 0;
    let hint = false;
    const help = () => {
      hint = true;
      if (o.x) {
        const p = numPic(o.x, "tiny");
        th.append(p);
      }
    };
    const off = G.on((dt) => {
      m.mt = full ? 0 : 0.75 + 0.2 * Math.sin(G.time * 6);
      idle += dt;
      if (idle > (o.x ? 9 : 4.5) && !Hand.fn && !full) {
        const a = all.find((b) => !b._u);
        if (o.x && !hint) help();
        Hand.at(n >= N && free ? ok : a);
      }
      if (idle > 11) {
        idle = 0;
        if (rep++ < 3) ask();
      }
    });
    await new Promise((done) => {
      const eat = (b) => {
        if (b._u || full || !free && n >= N) return;
        b._u = 1;
        idle = 0;
        Hand.off();
        n++;
        const k = n;
        ok.disabled = false;
        ok.classList.toggle("hot", n === N);
        const f = Fl.add(picEl("apple", "flyap"), { x: ctr(b)[0] / E.w, y: ctr(b)[1] / E.h, bx: 0, by: 0 });
        b.classList.add("gone");
        fly++;
        Snd.play("swish", 0.5, 1.3);
        Voice.quick("n" + k);
        Fl.to(f, mouthPt, 0.3, 0.45, 0.16).then(() => {
          f.dead = 1;
          fly--;
          Snd.play("chomp", 1, rand(0.9, 1.15));
          Snd.play("tick", 0.8, note(k - 1));
          m.bump(3.4);
          m.scale = m.sp.scale * (1 + 0.035 * k);
          popNum(k, m.sp.mouth(m).map((v, i) => v + (i === 1 ? 0.9 : 0)), k > N ? "#ff8f8f" : "#ffe27a");
          if (ap[k - 1]) ap[k - 1].classList.add("on");
          for (let i = 0; i < 6; i++) E.spawn({ p: m.sp.mouth(m), v: FX.dir(rand(1, 2.5), 1), g: 7, img: 8, s: rand(0.03, 0.07), life: 0.6, c: pick([[1, 0.3, 0.25], [1, 0.95, 0.8]]), add: 0 });
          if (!free && k === N) done();
        });
      };
      all.forEach((b) => tap(b, () => eat(b)));
      ok.onclick = async () => {
        if (full || fly) return;
        if (n < N) {
          miss++;
          m.say("laugh", 0.8);
          m.play(MA.taunt);
          idle = 0;
          if (!hint) help();
          say("m_less");
          return;
        }
        full = true;
        if (n > N) {
          miss++;
          for (let i = N; i < n; i++) {
            const q = Props.add("apple", { p: m.sp.mouth(m), s: 0.42 });
            Snd.play("pop", 0.9, 0.8);
            moveTo(q, [h.pos[0] + 0.4, 2.4, 0.7], 0.5, { h: 1.2, spin: 9 }).then(() => {
              Snd.play("bounce", 0.9, 1.2);
              FX.stars(q.p, 4);
              h.play(HA.think);
              return moveTo(q, [h.pos[0] - 1.2, 0.35, 1.4], 0.5, { h: 0.8, spin: 6 });
            }).then(() => shrink(q));
            await G.wait(0.25);
          }
          await say("m_over");
        }
        done();
      };
    });
    full = true;
    off();
    Hand.off();
    Learn.mark("ma", o.x || String(N), o.x ? showT(o.x) : String(N), miss, hint && !miss ? 0 : 1);
    if (o.x) {
      num.textContent = "".concat(showT(o.x), "=").concat(N);
      await say("x" + o.x, { min: 0.9 });
    }
    tf.dead = 1;
    Tray.off();
    Cam.to(WIDE, 0.5);
    m.mt = 0;
    m.lt = 0.55;
    say("m_full", { extra: 1 });
    m.play([[0, {}], [0.7, { sx: 1.28, sy: 1.02 }, "back"], [1.1, { sx: 1.32, sy: 1, rz: 0.05 }], [1.4, { sx: 1.3, rz: -0.05 }]]);
    await G.wait(1.3);
    m.mt = 1;
    m.lt = 0;
    Snd.play("burp", 1);
    FX.ring(m.sp.mouth(m), 3, [0.8, 1, 0.5]);
    for (let i = 0; i < 12; i++) E.spawn({ p: m.sp.mouth(m), v: [rand(-5, -2), rand(-0.4, 1.4), rand(-0.5, 0.8)], img: 4, s: 0.2, s2: rand(0.5, 1), life: rand(0.6, 1.1), c: [0.75, 1, 0.55], a: 0.7, add: 0, drag: 2 });
    h.play([[0, {}], [0.12, { h: [0, -0.05, -0.2], chest: [-0.25, 0, 0], shL: [-1.8, 0, 0.2], shR: [-1.8, 0, -0.2], elL: [-1.6, 0, 0], elR: [-1.6, 0, 0] }, "out"], [0.8, { h: [0, -0.05, -0.2], chest: [-0.2, 0, 0], shL: [-1.8, 0, 0.2], shR: [-1.8, 0, -0.2], elL: [-1.6, 0, 0], elR: [-1.6, 0, 0] }], [1.1, { idle: 1 }]]);
    await G.wait(0.25);
    Snd.play("deflate", 1);
    const s0 = m.scale;
    let t = 0;
    await G.tween(1.7, (k) => {
      t++;
      m.scale = lerp(s0, m.sp.scale * 0.82, k);
      const a = k * 13;
      m.pos = [MX - Math.sin(a) * 2.6 * Math.sin(k * 3.14), Math.abs(Math.sin(a * 0.8)) * 3 * Math.sin(k * 3.14), Math.cos(a) * 0.6 * Math.sin(k * 3.14)];
      m.r.rz = a;
      if (t % 2) FX.puff(m.sp.belly(m), 1, { s: 0.6 });
    }, "lin");
    m.r.rz = 0;
    m.pos = [MX, 0, 0];
    m.mt = 0;
    thump(1.3, MX);
    hurt({ quiet: 1 });
    m.dizzy = 1;
    m.bump(-5);
    G.tween(0.6, (k) => {
      m.scale = m.sp.scale * (0.82 + 0.18 * k);
    }, "back");
    await G.wait(1);
    m.dizzy = 0;
    return { t: String(N), sub: "ma", latin: 1 };
  },
  /* 小捣蛋排队：两队合起来是几个 */
  async imps(o) {
    const m = G.mon, h = G.hero, a = o.a, b = o.b, n = a + b, max = n > 5 ? 10 : 5, L = n > 5 ? 2 : 1, key = "".concat(a, "+").concat(b);
    let miss = 0;
    const view = Object.assign({}, BAT, { shift: 0.27 });
    Cam.to(view, 0.6);
    m.play(MA.roar, { at: [[0.35, () => {
      m.mt = 1;
      m.say("laugh", 0.9);
    }], [1.5, () => {
      m.mt = 0;
    }]] });
    await G.wait(0.4);
    const s = 0.58, dx = 1.02;
    const spot = (k, tot, side) => {
      const bot = Math.min(tot, 3), top = k >= bot, i = top ? k - bot : k, c = top ? tot - bot : bot;
      return [side * (tot > 2 || n > 5 ? 1.85 : 1.4) + (i - (c - 1) / 2) * dx, top ? s * 2.62 : s * 0.86, 2.7];
    };
    const I = [];
    for (let g = 0; g < 2; g++) for (let k = 0; k < (g ? b : a); k++) {
      const q = Props.add("imp", { p: m.sp.mouth(m), s, r: [0, -0.15, 0], tint: g ? [1, 0.48, 0.06, 0.8] : [0.42, 0.88, 0.16, 0.8] });
      I.push(q);
      Snd.play("bounce", 0.5, 1 + I.length * 0.07);
      moveTo(q, spot(k, g ? b : a, g ? 1 : -1), 0.55, { h: 1.7, spin: -6.283 }).then(() => {
        q.y0 = q.p[1];
        q.jv = -3;
        q.r[2] = 0;
      });
      await G.wait(0.11);
    }
    const st = G.tr = { tick: () => I.forEach((q, i) => {
      if (q.y0 && !q.off) {
        q.r[2] = Math.sin(G.time * 4 + i) * 0.1;
        q.sq = Math.sin(G.time * 6 + i * 1.7) * 0.06;
      }
    }) };
    await G.wait(0.6);
    const eq = el("div", "eqn");
    eq.append(el("b", "e1", String(a)), el("i", "", "+"), el("b", "e2", String(b)), el("i", "", "="), el("b", "q", "?"));
    const ef = Fl.add(eq, { y: 0.225, s: 0, bx: 0, by: 4e-3 });
    G.tween(0.35, (k) => {
      ef.s = k;
    }, "back");
    const T = numTiles(n, 1, Math.max(5, max), L < 3), right = T.find((t) => t._v === n);
    Tray.set(...T);
    const ask = () => say("y" + key in LINES ? "y" + key : "m_add");
    ask();
    const count = () => countUp(n, (i) => {
      I[i].jv = 4;
      popNum(i + 1, [I[i].p[0], I[i].p[1] + 0.55, 2]);
      Snd.play("tick", 0.9, note(i));
    });
    for (; ; ) {
      const t = await Tray.choose(T, async (k) => {
        await count();
        if (k > 1) Hand.at(right);
      });
      Voice.stop();
      Snd.play("tap");
      const v = t._v;
      t.classList.add("gone");
      await orbFly(t, handPt, 0.35);
      Tray.off();
      Cam.to(WIDE, 0.45);
      const ok = v === n;
      if (ok) {
        eq.querySelector(".q").textContent = n;
        eq.classList.add("ok");
        Snd.play("ok", 0.6);
      }
      h.play(HA.spin);
      await G.wait(0.55);
      for (let i = 0; i < v; i++) {
        const q = I[i], from = h.at("wrL", 0, -0.2, 0);
        Snd.play("beam", 0.35, 1.4);
        if (q) {
          bolt(from, [...q.p], 0.24, { s: 0.26, arc: 0.4 }).then(() => {
            popNum(i + 1, [q.p[0], q.p[1] + 0.5, 2]);
            Snd.play("tick", 0.9, note(i));
            FX.stars(q.p, 5, { s: 0.7 });
            if (ok) {
              q.off = 1;
              moveTo(q, [q.p[0] + rand(1, 5), 7, q.p[2] - 4], 0.7, { spin: 12, ez: "out" }).then(() => {
                q.dead = 1;
              });
              Snd.play("bounce", 0.7, 1.2 + i * 0.06);
            } else {
              q.off = 1;
              q.jv = -6;
            }
          });
        } else {
          const e = [1.4 + rand(-0.3, 0.3), 1.4, 1.5];
          bolt(from, e, 0.22, { s: 0.26 }).then(() => bolt(e, h.at("head", 0, 0.9, 0.3), 0.35, { s: 0.26, arc: 1 })).then(() => {
            Snd.play("bounce", 0.9, 1.3);
            FX.stars(h.at("head", 0, 0.9, 0.3), 4);
            h.bump(-3);
          });
        }
        await G.wait(0.22);
      }
      await G.wait(0.4);
      if (ok) {
        say("x" + key in LINES ? "x" + key : "n" + n);
        await heard(1.1);
        break;
      }
      await G.wait(0.1);
      miss++;
      if (v < n) {
        I.slice(v).forEach((q) => {
          q.jv = 5;
        });
        m.say("laugh", 0.8);
        await say("m_less");
      } else {
        h.play(HA.think);
        await say("m_over");
      }
      I.forEach((q) => {
        q.off = 0;
        q.jv = 3;
      });
      T.splice(T.indexOf(t), 1);
      t.remove();
      Cam.to(view, 0.5);
      await count();
      Tray.on();
      if (T.length === 1 || miss > 1) Hand.at(right);
      ask();
    }
    G.tr = null;
    Learn.mark("ma", key, "".concat(a, "+").concat(b, "=").concat(n), miss);
    await G.wait(0.25);
    ef.dead = 1;
    await bolts(3);
    return { t: String(n), sub: "ma", latin: 1 };
  },
  /* 戳气球：戳破几个，还剩几个 */
  async balloons(o) {
    const m = G.mon, h = G.hero, N = o.a, k = o.b, R = N - k, L = N > 5 ? 2 : 1, max = N, key = "".concat(N, "-").concat(k);
    let miss = 0;
    m.hov = 1;
    Cam.to({ eye: [0.1, 2.4, 15.4], tgt: [0.2, 2.75, 0], fov: 0.58, shift: 0.05 }, 0.8);
    m.say("laugh", 0.9);
    m.play(MA.jump);
    const COL = [[1, 0.22, 0.28], [1, 0.66, 0.08], [0.18, 0.72, 0.42], [0.18, 0.55, 1], [0.72, 0.36, 0.96]];
    const P = [];
    for (let i2 = 0; i2 < N; i2++) {
      const row = N <= 5 ? 0 : i2 % 2, c = N <= 5 ? N : Math.ceil(N / 2), j = N <= 5 ? i2 : i2 >> 1;
      const q = Props.add("balloon", { p: [m.pos[0], 2, 0], s: 0.01, tint: [...COL[i2 % 5], 0.92], ph: rand(6) });
      q.to = [(j - (c - 1) / 2) * 1.32 + (N > 5 ? 0.1 : 0), 4.9 + row * -1.45 + Math.sin(j) * 0.12, 0.7];
      P.push(q);
      Snd.play("pop", 0.5, note(i2));
      G.tween(0.6, (z) => {
        q.s = 0.66 * z;
        q.p = [0, 1, 2].map((c2) => lerp([m.pos[0], 2, 0.4][c2], q.to[c2], z));
      }, "back");
      await G.wait(0.1);
    }
    let lift = 0;
    const st = G.tr = { tick: (dt) => {
      lift = damp(lift, 0.25, 2, dt);
      if (!st.fall) m.pos[1] = lift;
      P.forEach((q, i2) => {
        if (q.dead) return;
        if (q.set2) {
          q.p[0] = q.to[0] + Math.sin(G.time * 1.3 + q.ph) * 0.08;
          q.p[1] = q.to[1] + Math.sin(G.time * 1.9 + q.ph) * 0.1;
        }
        line3([q.p[0] - 0.03, q.p[1] - 0.56, q.p[2] - 0.02], m.at("body", -0.35, 3, 0.7), 0.016, [1, 1, 1]);
      });
    } };
    await G.wait(0.6);
    P.forEach((q) => {
      q.set2 = 1;
    });
    const eq = el("div", "eqn");
    eq.append(el("b", "e1", String(N)), el("i", "", "-"), el("b", "e2", String(k)), el("i", "", "="), el("b", "q", "?"));
    const ef = Fl.add(eq, { x: E.asp < 1 ? 0.5 : 0.17, y: E.asp < 1 ? 0.205 : 0.19, s: 0, bx: 0, by: 4e-3 });
    G.tween(0.35, (z) => {
      ef.s = z * 0.86;
    }, "back");
    const tgt = el("div", "goal");
    tgt.append(picEl("balloon"), el("b", "", "× ".concat(k)));
    const pips = Array.from({ length: k }, () => {
      const i2 = el("i");
      tgt.append(i2);
      return i2;
    });
    Tray.set(tgt);
    const ask = () => say("b" + k);
    ask();
    let n = 0;
    await new Promise((done) => {
      let idle = 0, rep = 0;
      const Z = P.map((q) => {
        const b = el("button", "hit");
        b.setAttribute("aria-label", "气球");
        const f = Fl.add(b, { bx: 0, by: 0 });
        f.fn = (g) => {
          const p = E.project(q.p);
          g.x = p[0] / E.w;
          g.y = p[1] / E.h;
        };
        tap(b, () => {
          if (n >= k || q.dead) return;
          idle = 0;
          Hand.off();
          n++;
          q.dead = 1;
          f.dead = 1;
          pips[n - 1].classList.add("on");
          Snd.play("pop", 1.2);
          Snd.play("tick", 0.9, note(n - 1));
          Voice.quick("n" + n);
          popNum(n, q.p);
          shards(q.p, 14, [q.tint.slice(0, 3), [1, 1, 1]]);
          FX.ring(q.p, 1.4, q.tint.slice(0, 3), 0.3);
          m.bump(2);
          m.lt = 0;
          if (n === k) {
            off();
            Z.forEach((z) => {
              z.dead = 1;
            });
            done();
          }
        });
        return f;
      });
      const off = G.on((dt) => {
        idle += dt;
        if (idle > 4 && !Hand.fn) {
          const i2 = P.findIndex((q) => !q.dead);
          if (i2 >= 0) Hand.at(() => {
            const p = E.project(P[i2].p);
            return p;
          });
        }
        if (idle > 10) {
          idle = 0;
          if (rep++ < 3) ask();
        }
      });
    });
    await G.wait(0.5);
    const T = numTiles(R, 0, Math.max(4, max - 1), L < 3), right = T.find((t) => t._v === R);
    Tray.set(...T);
    const ask2 = () => say("m_left");
    ask2();
    const count = () => {
      const Q = P.filter((q) => !q.dead);
      return countUp(Q.length, (i2) => {
        Q[i2].jv = 3;
        popNum(i2 + 1, Q[i2].p);
        Snd.play("tick", 0.9, note(i2));
      });
    };
    for (; ; ) {
      const t = await Tray.choose(T, async (z) => {
        await count();
        if (z > 1) Hand.at(right);
      });
      Voice.stop();
      if (t._v === R) {
        eq.querySelector(".q").textContent = R;
        eq.classList.add("ok");
        Snd.play("ok", 0.8);
        say("x" + key in LINES ? "x" + key : "n" + R);
        t.classList.add("win");
        break;
      }
      miss++;
      Snd.play("no", 0.7);
      m.say("laugh", 0.7);
      t.classList.add("gone");
      T.splice(T.indexOf(t), 1);
      await G.wait(0.3);
      t.remove();
      await count();
      if (T.length === 1 || miss > 1) Hand.at(right);
      ask2();
    }
    Learn.mark("ma", key, "".concat(N, "-").concat(k, "=").concat(R), miss);
    await G.wait(0.4);
    Tray.off();
    ef.dead = 1;
    h.play(HA.cast);
    await G.wait(0.5);
    let i = 0;
    for (const q of P) {
      if (q.dead) continue;
      const c = q;
      bolt(h.at("wrR", 0, -0.3, 0), c.p, 0.25, { s: 0.3 }).then(() => {
        c.dead = 1;
        Snd.play("pop", 1.1, 1 + i++ * 0.1);
        shards(c.p, 12, [c.tint.slice(0, 3), [1, 1, 1]]);
      });
      await G.wait(0.12);
    }
    await G.wait(0.35);
    st.fall = 1;
    const y = m.pos[1];
    m.lt = 0;
    Snd.play("swish", 1, 0.6);
    m.hov = 0;
    await G.tween(0.35, (z) => {
      m.pos[1] = lerp(y + 0.3, 0, z);
    }, "in");
    G.tr = null;
    m.pos[1] = 0;
    hurt({ big: 1 });
    thump(1.3, m.pos[0]);
    await G.wait(0.8);
    G.tween(0.6, (z) => {
      m.hov = z;
    });
    return { t: String(R), sub: "ma", latin: 1 };
  },
  /* 拦截：怪兽乱扔东西，把目标打回去 */
  async zap(o) {
    await Gear.cheer();
    await Gear.teach(o.w, o.w === "ma" ? String(o.t) : o.t);
    const m = G.mon, h = G.hero, sub = o.w, L = 1, Q = o.t, T = sub === "ma" ? ansId(Q) : Q, sp = Gear.speed(sub, Q), sl = Gear.slow(sub, Q), O = sub === "ma" ? rivals(Q) : Gear.sort(sub, Q, o.it.filter((x) => x !== o.t)), id = sub === "zh" ? "h" + T : sub === "en" ? "h_" + T : "y" + Q;
    const NEED = o.need || 5;
    let got = 0, miss = 0, idle = 0, rep = 0, over = false, aid = false;
    const gl = el("div", "goal");
    const gb = sub === "ma" ? qEl(Q, "gb lt gq") : el("b", "gb" + (sub === "zh" ? "" : " lt"), String(T));
    if (sub === "ma" && kind(Q) === "num") gl.append(numPic(Q));
    else gl.append(gb);
    gl._t = T;
    if (sub !== "ma" && o.hint) gl.append(picEl(picOf(sub, T)));
    const pips = Array.from({ length: NEED }, () => {
      const i = el("i");
      gl.append(i);
      return i;
    });
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    Tray.set(gl);
    const ask = () => say(id);
    ask();
    await G.wait(0.8);
    const COL = ["#ff7fa8", "#ffb224", "#28c3a0", "#3d9bff", "#b566ff"];
    let seq = [], tm = 0, k = 0;
    const deal = () => {
      seq = shuffle([T, T, ...shuffle([...O, ...O]).slice(0, 2)]);
      if (!k && sub !== "ma") seq.sort((a, b) => (b === T) - (a === T));
    };
    await new Promise((done) => {
      const shoot = () => {
        if (!seq.length) deal();
        const v = seq.shift(), i = k++, b = el("button", "bub hard");
        shades(b, "--b", COL[i % 5]);
        b.append(face(sub, v));
        const p = mouthPt(), x0 = p[0] / E.w, y0 = p[1] / E.h, y1 = [0.3, 0.46, 0.2, 0.38][i % 4];
        const f = Fl.add(b, { x: x0, y: y0, s: 0.2, v, q: 0, by: 0.01 });
        const D = (L === 1 ? 5.4 : 4.6) / sp;
        m.play(MA.nudge);
        m.mt = 1;
        Snd.play("blub", 0.5, rand(1, 1.4));
        G.wait(0.25).then(() => {
          m.mt = 0;
        });
        f.fn = (g, dt) => {
          if (g.used) return;
          g.q += dt / D;
          const z = g.q;
          g.s = Math.min(1, 0.2 + z * 8);
          g.x = lerp(x0, 0.2, z);
          g.y = lerp(y0, y1, Math.min(1, z * 2.4)) + Math.sin(z * 9 + i) * 0.03;
          g.r = Math.sin(z * 11) * 0.12;
          if (z >= 1) {
            g.used = 1;
            Snd.play("pop", 0.5, 0.7);
            FX.puff(h.at("chest", 0, 0.3, 0.8), 5, { s: 0.6 });
            h.bump(-1.2);
            g.dead = 1;
          }
        };
        tap(b, () => {
          if (f.used || over) return;
          idle = 0;
          Hand.off();
          f.used = 1;
          const w = E.unproject(f.x * E.w, f.y * E.h, 1);
          if (f.v === T) {
            f.dead = 1;
            pips[got].classList.add("on");
            got++;
            const n = got;
            Snd.play("pop", 1);
            Snd.play("tick", 1, note(n * 2 - 2));
            FX.flash(w, 1.8, [0.6, 0.95, 1]);
            FX.stars(w, 6, { s: 0.8 });
            if (n % 2) h.play(HA.jabR);
            else h.play(HA.jabL);
            bolt(w, m.sp.belly(m), 0.3, { arc: 0.2 }).then(() => {
              hurt({ soft: n < NEED, big: n >= NEED, v: 0.7, quiet: n % 2 && n < NEED });
              popNum(sub === "ma" && isN(Q) ? T : n, m.sp.top(m));
              if (n >= NEED) done();
            });
            if (n >= NEED) over = true;
          } else {
            miss++;
            f.el.classList.add("no");
            Snd.play("bounce", 0.9, 0.7);
            const y = f.y;
            G.tween(0.5, (z) => {
              f.y = y - z * 0.5;
              f.r = z * 8;
              f.s = 1 - z * 0.5;
            }, "in").then(() => {
              f.dead = 1;
            });
          }
        });
      };
      const off = G.on((dt) => {
        if (over) {
          off();
          return;
        }
        tm -= dt;
        idle += dt;
        if (tm <= 0) {
          tm = (L === 1 ? 1.45 : 1.15) / sp;
          shoot();
        }
        if (idle > (sub === "ma" ? 9 : 6) * sl && !Hand.fn) {
          const f = Fl.L.find((q) => q.v === T && !q.used && q.q > 0.12 && q.q < 0.7);
          if (f) aid = true;
          if (f) Hand.at(() => f.used || f.dead ? (Hand.off(), null) : [f.x * E.w, f.y * E.h]);
        }
        if (idle > 13) {
          idle = 4;
          if (rep++ < 3) ask();
        }
      });
    });
    Hand.off();
    Fl.L.forEach((f) => {
      if (f.v !== void 0) {
        f.used = 1;
        G.tween(0.25, (z) => {
          f.s = 1 - z;
        }).then(() => {
          f.dead = 1;
        });
      }
    });
    Learn.mark(sub, String(Q), sub === "ma" ? showT(Q) : String(Q), miss > 2 ? 2 : miss ? 1 : 0, sub === "ma" && !aid ? 1 : 0);
    await G.wait(0.7);
    Tray.off();
    return { t: textT(sub, Q), sub, latin: sub !== "zh" };
  },
  /* 连击：怪兽晕了，快点！ */
  async combo() {
    const m = G.mon, h = G.hero;
    G.rush = 1;
    m.dizzy = 1;
    m.lt = 0.5;
    m.say("hurt", 0.8);
    m.play(MA.shakeOff);
    await h.play([[0, {}], [0.3, { y: 0.7, x: 1.9, fL: [0.05, 0.2, 0.3], fR: [-0.05, 0.1, -0.3] }, "out"], [0.55, { x: 3.7, y: 0 }, "in"]], { hold: true });
    h.act = null;
    h.pos[0] = HX + 3.7;
    h.r.x = 0;
    FX.puff([h.pos[0], 0.05, 0.3], 8);
    Snd.play("step", 1);
    Cam.to({ eye: [0.8, 2, 11], tgt: [1.35, 1.85, 0], fov: 0.56, shift: 0.12 }, 0.5);
    const b = el("button", "smash");
    b.append(icon("i-fist"));
    b.setAttribute("aria-label", "快速点击");
    const bar = el("div", "tbar"), fi = el("i");
    bar.append(fi);
    const w = el("div", "sw");
    w.append(b, bar);
    Tray.set(w);
    Hand.at(b, 1);
    say("combo");
    let n = 0, t = 0, T = 4.5, last = 9;
    const cn = el("div", "combo"), cb = el("b", "", "0");
    cn.append(cb, el("span", "", G.sub === "en" ? "hits" : "连击"));
    const cf = Fl.add(cn, { x: 0.26, y: 0.34, s: 0, bx: 0, by: 0 });
    const J = [HA.jabR, HA.jabL, HA.jabR, HA.jabK];
    await new Promise((done) => {
      const area = $("play");
      const hit = (v) => {
        if (t >= T || G.phase !== "battle") return;
        Snd.init();
        if (!n) Hand.off();
        n++;
        last = 0;
        cb.textContent = n;
        cf.s = 1.25;
        G.tween(0.12, (k) => {
          cf.s = 1.25 - 0.25 * k;
        });
        h.play(J[n % 4]);
        const p = m.sp.belly(m).map((x, i) => x + rand(-0.4, 0.4) + (i === 1 ? 0.1 : 0));
        FX.flash(p, 1.3);
        FX.sparks(p, 7);
        if (n % 3 === 0) FX.stars(p, 4);
        Snd.play("hit", 0.5, 1.1 + Math.min(n, 24) * 0.025);
        m.play(MA.nudge);
        m.bump(1.6);
        Cam.shake(0.28);
        m.flash = [1, 0.85, 0.6, 0.5];
        G.tween(0.12, (k) => {
          m.flash = [1, 0.85, 0.6, 0.5 * (1 - k)];
        });
        if (n % 10 === 0) {
          UI.banner(n + (G.sub === "en" ? " hits!" : " 连击！"), 0.5);
          Snd.play("up", 0.8);
          FX.stars(p, 14);
        }
      };
      const dn = (v) => {
        v.preventDefault();
        hit(v);
      };
      area.classList.add("live");
      area.addEventListener("pointerdown", dn);
      b.addEventListener("pointerdown", dn);
      b.addEventListener("click", (v) => {
        if (v.detail === 0) hit(v);
      });
      let wait = 0;
      const off = G.on((dt) => {
        last += dt;
        if (!n) {
          wait += dt;
          if (wait < 12) return;
        }
        t += dt;
        fi.style.transform = "scaleX(".concat(Math.max(0, 1 - t / T), ")");
        if (n && last > 1.6 && !Hand.fn) Hand.at(b, 1);
        if (t >= T) {
          off();
          Hand.off();
          area.classList.remove("live");
          area.removeEventListener("pointerdown", dn);
          done();
        }
      });
    });
    Tray.off();
    await G.wait(0.15);
    Snd.play("charge", 0.6, 1.6);
    await new Promise((ok) => h.play(HA.upper, { at: [[0.36, () => {
      hurt({ big: 1, clip: [[0, {}], [0.45, { y: 2.6, rz: -3.4, x: 0.4 }, "out"], [0.9, { y: 0, rz: -6.283, x: 0.2 }, "in"], [1.05, { rz: -6.283, sx: 1.25, sy: 0.75 }], [1.35, { rz: -6.283 }]] });
      FX.stars(m.sp.belly(m), 22, { v: 7 });
      ok();
    }]] }));
    cf.dead = 1;
    G.rush = 0;
    Snd.play("cheer2", 0.7);
    if (n) UI.banner(n + (G.sub === "en" ? " hits!" : " 连击！"), 1.1);
    await G.wait(1);
    m.dizzy = 0;
    await h.play([[0, {}], [0.3, { y: 0.8, x: -1.9 }, "out"], [0.6, { y: 0, x: -3.7 }, "in"]], { hold: true });
    h.act = null;
    h.pos[0] = HX;
    h.r.x = 0;
    FX.puff([HX, 0.05, 0.2], 6);
    return null;
  }
};
const CH2T = { 水: ["fire", "lava"], 雨: ["fire", "lava"], 火: ["ice"], 日: ["ice", "dark"], 大: ["big", "rock"], 小: ["big"], 山: ["rock", "rush"], 月: ["dark", "mad"], 风: ["imps"], 人: ["imps"], 木: ["rush"], 石: ["rush"] };
const WHUE = { 红: "#e8222a", red: "#e8222a", 黄: "#ffbe10", yellow: "#ffbe10", 蓝: "#1c68ee", blue: "#1c68ee", 绿: "#2cac3e", green: "#2cac3e", 黑: "#2b2b38", black: "#2b2b38" }, inkCol = (w, id) => WHUE[id] || tagCol(w, id);
const tagCol = (w, id) => (TAG[tagOf(w, id)] || ["", "#4fb8ff"])[1], dark = (c) => cmix(c, 0.62, "#1c1050");
const runeEl = (c) => {
  const b = el("button", "rune"), k = tagCol("zh", c);
  shades(b, "--c", k);
  b.style.setProperty("--d", dark(k));
  b.append(el("b", "", c));
  b._v = c;
  return b;
};
TROUBLE.need = { ok: [], async start(s) {
  const m = G.mon;
  await pick([Strike.stomp, Strike.throw_, Strike.gust])();
  const w = el("div", "fear");
  w.append(picEl(ZH[s.ch][0]));
  const f = s.f = Fl.add(w, { s: 0, bx: 2e-3, by: 6e-3 });
  f.fn = (q) => {
    const p = E.project([m.pos[0] - 1.9, m.sp.h + 0.5, 0.5]);
    q.x = p[0] / E.w;
    q.y = Math.max(0.24, p[1] / E.h);
  };
  G.tween(0.35, (k) => {
    f.s = k;
  }, "back");
  m.lt = 0.1;
}, at: () => () => G.mon.sp.belly(G.mon), async win(s, ch) {
  s.f.dead = 1;
  await castZ(ch);
}, async lose(s, ch) {
  await (DUD[ch] || dud)(() => G.mon.sp.belly(G.mon), ch);
  G.mon.say("laugh", 0.8);
  await G.mon.play(MA.taunt);
  return "x_no";
} };
const dud = async (at, ch) => {
  const g = Arm.gl(ch) || Props.add(ch, { set: "glyph", p: G.hero.at("chest", 0.4, 1.4, 0.8), s: 0.01, tint: [...TINT[ch] || [1, 0.8, 0.3], 1], mat: 0 });
  await pop(g, 1.1, 0.25);
  await moveTo(g, at(), 0.3, { h: 0.7 });
  Snd.play("bounce", 1, 0.7);
  await moveTo(g, [0, 0.4, 1.8], 0.5, { h: 1.4, spin: 9 });
  await shrink(g, 0.3);
};
for (const c in ZH) if (!DUD[c]) DUD[c] = (at) => dud(at, c);
const oof = async (p = 1) => {
  const h = G.hero;
  Snd.play("h_ow", 0.7, rand(0.95, 1.08));
  h.play([[0, {}], [0.1, { h: [0, -0.05, -0.25], chest: [-0.35, 0, 0], shL: [-1.2, 0, 1.1], shR: [-1.2, 0, -1.1], head: [-0.3, 0, 0], x: -0.35 * p, sx: 0.92 }, "out"], [0.45, { h: [0, -0.05, -0.2], chest: [-0.25, 0, 0], shL: [-1, 0, 0.9], shR: [-1, 0, -0.9], x: -0.3 * p }], [0.8, { idle: 1 }]]);
  h.ft.open = 0.3;
  FX.stars(h.at("head", 0, 0.9, 0.3), 6);
  Snd.play("bounce", 1, 0.8);
  Cam.shake(0.5);
  G.wait(0.7).then(() => {
    h.ft.open = 1;
  });
};
const Strike = {
  async stomp() {
    const m = G.mon;
    m.at_ = 0.5;
    await new Promise((ok) => m.play([[0, {}], [0.4, { y: 1.8, sy: 1.12 }, "out"], [0.62, { y: 0, sy: 0.7, sx: 1.25 }, "in"], [0.9, {}]], { at: [[0.62, ok]] }));
    thump(1.4, m.pos[0]);
    FX.ground(m.pos[0], 0, [1, 0.6, 0.4], 8, 0.7, 1.8);
    m.say("roar", 0.7);
    await G.wait(0.28);
    oof(0.8);
    G.hero.play([[0, {}], [0.2, { y: 0.8 }, "out"], [0.42, { y: 0, sy: 0.8 }, "in"], [0.7, { idle: 1 }]]);
    await G.wait(0.55);
    m.at_ = 0.34;
  },
  async throw_() {
    const m = G.mon, [k, tn] = SPEC[m.key].thr || { wala: ["boulder"], dong: ["snowball"], hong: ["boulder"], bobo: ["balloon", [0.35, 0.2, 0.6, 0.9]] }[m.key], q = Props.add(k, { p: m.sp.top(m).map((v, i) => v + (i === 1 ? 0.9 : 0)), s: 0.01, tint: tn });
    m.play(MA.lift);
    await pop(q, 0.62, 0.3);
    m.say("laugh", 0.7);
    m.play(MA.throw_);
    Snd.play("swish", 0.9, 0.7);
    await moveTo(q, G.hero.at("head", 0, 0.4, 0.4), 0.42, { h: 1.1, spin: 8 });
    shards(q.p, 14, shc(m.key));
    q.dead = 1;
    oof();
    await G.wait(0.55);
  },
  async gust() {
    const m = G.mon, [gi, gc] = SPEC[m.key].gst || { wala: [4, [0.9, 0.9, 1]], dong: [11, [0.85, 0.95, 1]], hong: [9, [1, 0.55, 0.12]], bobo: [3, [0.8, 0.95, 1]] }[m.key];
    m.play(MA.blow, { at: [[0.28, () => {
      m.mt = 1;
      m.say("roar", 0.9);
    }], [1.1, () => {
      m.mt = 0;
    }]] });
    await G.wait(0.32);
    oof(1.4);
    await G.tween(0.7, () => {
      const a = m.sp.mouth(m);
      for (let i = 0; i < 3; i++) E.spawn({ p: a.map((v) => v + rand(-0.1, 0.1)), v: [rand(-13, -9), rand(-0.8, 1.2), rand(-0.6, 0.8)], img: gi, s: rand(0.08, 0.16), s2: rand(0.2, 0.5), life: 0.5, c: gc, a: 0.8, add: 0.25, vr: 4 });
    }, "lin");
    await G.wait(0.2);
  }
};
const settleHero = (k) => {
  if (k !== "ice" && k !== "rock" && k !== "rush") G.hero.stop();
};
const SHC = { wala: [[0.55, 0.85, 0.75], [1, 1, 1], [0.4, 0.3, 0.8]], dong: [[0.75, 0.92, 1], [1, 1, 1], [0.45, 0.75, 1]], hong: [[0.45, 0.3, 0.45], [1, 0.55, 0.15], [0.3, 0.2, 0.3]], bobo: [[0.85, 0.5, 1], [1, 0.8, 1], [0.4, 0.3, 0.9]] };
const SHS = { wala: ["#8ff0d8", "#1fa58f", "#0b6156", "#eafff8"], dong: ["#e9fbff", "#7fcaff", "#2f7fd6", "#ffffff"], hong: ["#a07a9c", "#5b3a63", "#2c1734", "#ffb14a"], bobo: ["#f3c6ff", "#a45cf0", "#5a27b0", "#fff0ff"] };
const shs = (k) => SHS[k] || SPEC[k].shs, shc = (k) => SHC[k] || SPEC[k].shc;
const shieldArt = (key, n, txt, dots, tot) => {
  const c = document.createElement("canvas");
  c.width = 460;
  c.height = 522;
  const x = c.getContext("2d"), [a, b, d, rim] = shs(key);
  const path = (k) => {
    x.beginPath();
    x.moveTo(230, 30 + k);
    x.quadraticCurveTo(330 - k * 0.4, 74 + k * 0.4, 430 - k, 66 + k);
    x.quadraticCurveTo(446 - k * 1.2, 330 - k * 0.4, 230, 496 - k * 1.3);
    x.quadraticCurveTo(14 + k * 1.2, 330 - k * 0.4, 30 + k, 66 + k);
    x.quadraticCurveTo(130 + k * 0.4, 74 + k * 0.4, 230, 30 + k);
    x.closePath();
  };
  x.lineJoin = "round";
  path(0);
  x.fillStyle = d;
  x.fill();
  x.strokeStyle = "#1c1452";
  x.lineWidth = 14;
  x.stroke();
  path(16);
  let g = x.createLinearGradient(0, 40, 0, 480);
  g.addColorStop(0, rim);
  g.addColorStop(1, b);
  x.fillStyle = g;
  x.fill();
  path(44);
  g = x.createLinearGradient(80, 60, 380, 470);
  g.addColorStop(0, a);
  g.addColorStop(0.55, b);
  g.addColorStop(1, d);
  x.fillStyle = g;
  x.fill();
  x.save();
  x.clip();
  x.fillStyle = "rgba(255,255,255,.22)";
  x.beginPath();
  x.moveTo(40, 40);
  x.lineTo(210, 40);
  x.lineTo(60, 420);
  x.lineTo(20, 420);
  x.fill();
  if (key === "hong") {
    x.strokeStyle = "#ff9a2e";
    x.lineWidth = 9;
    x.beginPath();
    x.moveTo(70, 380);
    x.lineTo(130, 330);
    x.lineTo(120, 280);
    x.moveTo(390, 110);
    x.lineTo(340, 170);
    x.lineTo(380, 230);
    x.stroke();
  }
  if (tot && n < tot) {
    const r = rng(tot * 7 + 3);
    x.strokeStyle = "rgba(20,10,60,.55)";
    x.lineWidth = 7;
    for (let i = 0; i < tot - n; i++) {
      let px = 80 + r() * 300, py = 90 + r() * 300;
      x.beginPath();
      x.moveTo(px, py);
      for (let k = 0; k < 4; k++) {
        px += (r() - 0.5) * 120;
        py += (r() - 0.5) * 120;
        x.lineTo(px, py);
      }
      x.stroke();
    }
  }
  x.restore();
  const s = txt || String(Math.max(0, n)), y = dots ? 205 : 236;
  let fs = s.length > 2 ? 150 : s.length > 1 ? 210 : 250;
  x.font = "900 ".concat(fs, 'px "GameLatin","GameHan",sans-serif');
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineWidth = 40;
  x.strokeStyle = "#1c1452";
  x.strokeText(s, 230, y);
  x.fillStyle = "#fff";
  x.fillText(s, 230, y);
  if (dots) {
    const k = tot || n;
    for (let i = 0; i < k; i++) {
      const px = 230 + (i - (k - 1) / 2) * 52;
      x.beginPath();
      x.arc(px, 362 - Math.abs(i - (k - 1) / 2) * 6, 20, 0, 7);
      x.fillStyle = i < n ? "#ffe27a" : "rgba(20,10,60,.35)";
      x.fill();
      x.lineWidth = 6;
      x.strokeStyle = "#1c1452";
      x.stroke();
    }
  }
  return c;
};
