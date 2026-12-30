"use strict";
Object.assign(LINES, {
  t_1: "星星城里，有好多好多漂亮的灯，一到晚上就亮晶晶的。",
  t_2: "可是有一天晚上，怪兽们来了，把灯全都偷走啦！",
  t_3: "原来呀，怪兽们怕黑，想把灯都搬回自己家。",
  t_4: "别担心！星甲侠来啦！",
  t_5: "打败捣蛋的怪兽，灯就会一片一片亮起来！",
  t_6: "看，你已经找回来好多灯啦！",
  t_7: "小英雄，我们一起去把灯找回来吧！",
  t_give: "它把灯还给我们啦！",
  t_lit: "灯亮啦！好漂亮呀！",
  t_all: "星星城的灯，全都亮啦！谢谢你，小英雄！",
  t_all2: "怪兽们再也不怕黑啦，大家一起看灯吧！",
  t_who: "咦？月亮下面，是谁的影子呀？明天来看一看吧！",
  t_go: "昨天的影子是谁呢？快去看一看！",
  t_it: "原来，昨天的影子就是它呀！"
});
for (let n = 1; n < 27; n++) {
  LINES["t_left" + n] = n === 1 ? "还有最后一片灯，等着我们去找！" : "还有".concat(n === 2 ? "两" : zhNum(n), "片灯，等着我们去找！");
}
Rec.groups.push(["小故事", ["t_1", "t_2", "t_3", "t_4", "t_5", "t_6", "t_7", "t_give", "t_lit", "t_all", "t_all2", "t_who", "t_go", "t_it"]]);
const Tale = {
  O: [],
  S: [],
  Q: {},
  lit: /* @__PURE__ */ new Set(),
  up: 0,
  cam: { x: 0.5, y: 0.5, s: 1 },
  AF: { wala: 0.9964, dong: 1.0875, hong: 1.3732, bobo: 0.8071, bao: 0.6107, gun: 1.1357, jia: 1.7643, ka: 0.9321, pot: 0.6643, pud: 0.8768, ali: 0.9946, xue: 1.0063, tuo: 1.234, lei: 0.9814, ling: 1.1533, fang: 0.8052, dang: 1.1062 },
  // 画面：天、星星、月亮、城、水，前面是怪兽和星甲侠，最上面一层飘着灯
  build() {
    if (Tale.el) return;
    const v = Tale.el = $("tale"), add = (t, c, p) => {
      const e = document.createElement(t);
      if (c) e.className = c;
      p.appendChild(e);
      return e;
    }, w = Tale.w = add("div", "tlw", v);
    Tale.sk = add("i", "tsky", w);
    Tale.st = add("canvas", "", w);
    Tale.mn = add("img", "", w);
    Tale.mn.src = "t/moon.webp";
    Tale.mn.alt = "";
    Tale.wa = add("i", "twa", w);
    Tale.ct = add("canvas", "tct", w);
    Tale.lm = add("i", "tlg", w);
    Tale.fr = add("div", "tlf", v);
    Tale.fx = add("canvas", "tlx", v);
    Tale.pl = add("div", "tlp", v);
    Tale.pl.append(starSvg(), el("b", "", ""));
    Tale.hs = new Float32Array(City.CW * City.CH);
    for (let i = 0; i < Tale.hs.length; i++) {
      const x = i % City.CW >> 1, y = (i / City.CW | 0) >> 1, s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      Tale.hs[i] = (s - Math.floor(s)) * 3.2;
    }
  },
  size() {
    const W_ = Tale.el.clientWidth, H = Tale.el.clientHeight;
    if (!W_ || !H) return;
    const P = W_ < H;
    Tale.W = W_;
    Tale.H = H;
    Tale.P = P;
    const hz = H * (P ? 0.62 : 0.72), cw = P ? Math.max(W_ * 1.9, H * 1.05) : Math.max(W_ * 1.04, H * 1.6), ch = cw * City.H / City.W, cx = (W_ - cw) / 2, cy = hz - ch * City.WL, put = (e, x, y, w, h) => {
      e.style.left = x + "px";
      e.style.top = y + "px";
      e.style.width = w + "px";
      e.style.height = h + "px";
    };
    Tale.box = [cx, cy, cw, ch];
    const m = 160, cr = Math.min(City.W, Math.max(1440, Math.round(cw * Math.min(2, window.devicePixelRatio || 1) * 1.5)));
    put(Tale.sk, -m, -m, W_ + 2 * m, hz + m);
    put(Tale.st, 0, 0, W_, hz);
    City.stars(Tale.st, W_, hz, hz);
    const q = H * (P ? 0.17 : 0.25);
    put(Tale.mn, P ? W_ * 0.12 : W_ * 0.1, H * (P ? 0.13 : 0.13), q, q);
    if (Tale.ct.width !== cr) {
      Tale.ct.width = cr;
      Tale.ct.height = Math.round(cr * City.H / City.W);
    }
    put(Tale.ct, cx, cy, cw, ch);
    put(Tale.wa, -m, cy + ch * 0.8, W_ + 2 * m, Math.max(10, H - cy - ch * 0.8 + m));
    Tale.fx.width = W_;
    Tale.fx.height = H;
    City.paint(Tale.ct, Tale.al);
    if (Sky9.on) Sky9.size();
    if (Arc.on) Arc.size();
    Tale.look();
    for (const s of Tale.S) {
      s.h = H * s.h0;
      s.w = s.h * s.as;
      s.el.style.width = s.w + "px";
      s.el.style.height = s.h + "px";
    }
  },
  // 镜头：看着城里的哪一点（0 到 1），放大几倍
  look() {
    const c = Tale.cam, [cx, cy, cw, ch] = Tale.box, x = cx + c.x * cw, y = cy + c.y * ch, s = c.s, W_ = Tale.W, H = Tale.H, tx = clamp(W_ * 0.5 - x * s, W_ - (cx + cw) * s, -cx * s), ty = s <= 1.001 ? 0 : Math.min(0, Math.max(H - (cy + ch * 1.15) * s, H * 0.46 - y * s));
    Tale.T = [tx, ty + Tale.up * H * (Tale.P ? 0.93 : 0.81), s];
    Tale.w.style.transform = "translate(".concat(tx, "px,").concat(Tale.T[1], "px) scale(").concat(s, ")");
  },
  go(x, y, s, d, ez = "io") {
    const a = Object.assign({}, Tale.cam);
    return G.tween(d, (k) => {
      Tale.cam.x = lerp(a.x, x, k);
      Tale.cam.y = lerp(a.y, y, k);
      Tale.cam.s = lerp(a.s, s, k);
      Tale.look();
    }, ez);
  },
  // 城里的一片，现在在屏幕上的哪儿
  at(r) {
    const [u, v] = City.mid(r), [cx, cy, cw, ch] = Tale.box, [tx, ty, s] = Tale.T;
    return [tx + (cx + u * cw) * s, ty + (cy + v * ch) * s];
  },
  // 一片灯亮起来（或者灭掉）：一扇窗一扇窗地来
  al(id, i) {
    const q = Tale.Q[id];
    return q === void 0 ? Tale.lit.has(id) ? 1 : 0 : clamp(q * 4.2 - Tale.hs[i]);
  },
  async turn(r, on, d = 1.6) {
    const b = City.box[r];
    let n = r;
    await G.tween(d, (k) => {
      Tale.Q[r] = on ? k : 1 - k;
      if (k < 1 && n++ % 3) return;
      City.paint(Tale.ct, Tale.al, b);
    }, "lin");
    delete Tale.Q[r];
    if (on) Tale.lit.add(r);
    else Tale.lit.delete(r);
    City.paint(Tale.ct, Tale.al, b);
  },
  // 大魔王用的是卡片上那张图，先取好；别的怪兽在 t/ 里
  pics(k, ...p) {
    if (SPEC[k].king) {
      new Image().src = Pet.face(k);
      return [];
    }
    return p.filter((x) => x !== "fr_" || !Tale.NOL.has(k)).map((x) => x + k + ".webp");
  },
  NOL: /* @__PURE__ */ new Set(["xue", "tuo", "lei"]),
  // 这三只没有抱着灯的图，用平时那一张
  who(n, o) {
    var _a;
    const d = el("div", "tlm"), im = el("img"), hu = o.f && G.L && G.L.mon === n ? G.L.hue : 0, as = SPEC[n] && SPEC[n].king ? 1 : o.f ? Tale.AF[n] : Title.AS[n], h = Tale.H * o.h, w = h * as;
    if (n === "hero") Suit.big(im);
    else Tint.put(im, SPEC[n].king ? Pet.face(n) : "t/".concat(o.f ? o.f > 1 || Tale.NOL.has(n) ? "fn_" : "fr_" : "").concat(n, ".webp"), hu);
    im.alt = "";
    d.style.width = w + "px";
    d.style.height = h + "px";
    d.style.zIndex = o.z || 1;
    d.append(im);
    if (o.f === 1 && !SPEC[n].king && !Tale.NOL.has(n)) {
      const b = el("img", "tl0");
      Tint.put(b, "t/fn_".concat(n, ".webp"), hu);
      b.alt = "";
      d.append(b);
    }
    Tale.fr.append(d);
    const m = { el: d, n, x: o.x, y: o.y, h, w, h0: o.h, as, up: 0, r: 0, t: rand(6), bob: (_a = o.bob) != null ? _a : 1, sx: o.flip ? -1 : 1 };
    Tale.S.push(m);
    Tale.put(m);
    return m;
  },
  put(m) {
    const W_ = Tale.W, H = Tale.H;
    m.el.style.transform = "translate(".concat(m.x * W_ - m.w / 2, "px,").concat(m.y * H - m.h + (1 - m.up) * m.h * 1.25 + Math.sin(m.t * 2.6) * H * 6e-3 * m.bob, "px) rotate(").concat(m.r + Math.sin(m.t * 1.9) * 0.012 * m.bob, "rad) scale(").concat(m.sx, ",1)");
  },
  // 一盏灯飞过去
  orb(a, b, d = 0.7, o = {}) {
    return new Promise((ok) => {
      var _a;
      Tale.O.push({ a, b, t: -(o.wait || 0), d, s: o.s || 1, arc: (_a = o.arc) != null ? _a : 0.18, c: o.c || "255,206,120", ok, P: [] });
    });
  },
  spark(x, y, n, r = 60) {
    for (let i = 0; i < n; i++) Tale.O.push({ k: 1, x: x + rand(-r, r), y: y + rand(-r, r) * 0.7, vx: rand(-14, 14), vy: -rand(8, 46), t: -rand(0.5), d: rand(0.6, 1.5), s: rand(3, 9) });
  },
  burst(x, y, c) {
    for (let i = 0; i < 46; i++) {
      const a = rand(6.283), v = rand(90, 400) * Tale.H / 800;
      Tale.O.push({ k: 2, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, d: rand(0.8, 1.7), s: rand(3, 7) * Tale.H / 700, c });
    }
  },
  step(dt) {
    for (const m of Tale.S) {
      m.t += dt;
      Tale.put(m);
    }
    const g = Tale.fx.getContext("2d"), k0 = Tale.H / 800, L = Tale.O;
    Tale.O = [];
    g.clearRect(0, 0, Tale.W, Tale.H);
    g.globalCompositeOperation = "lighter";
    if (Sky9.on) Sky9.draw(g, dt);
    if (Arc.on) Arc.draw(dt);
    const keep = [];
    for (const o of L) {
      o.t += dt;
      const k = o.t / o.d;
      if (k >= 1) {
        if (o.ok) o.ok();
        continue;
      }
      keep.push(o);
      if (o.t < 0) continue;
      if (o.k) {
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        if (o.k === 2) {
          o.vx *= Math.exp(-1.8 * dt);
          o.vy = o.vy * Math.exp(-1.8 * dt) + 70 * dt;
        }
        const a = o.k === 2 ? 1 - k * k : Math.sin(k * Math.PI), s2 = o.s * (o.k === 2 ? 2.4 : 1);
        g.globalAlpha = a * (E.soft ? 0.75 : 1);
        g.drawImage(o.k === 2 ? Title.glow(o.c) : Title.spark(), o.x - s2, o.y - s2, s2 * 2, s2 * 2);
        continue;
      }
      const z = ease.io(k), A = typeof o.a === "function" ? o.a() : o.a, B = typeof o.b === "function" ? o.b() : o.b, x = lerp(A[0], B[0], z), y = lerp(A[1], B[1], z) - Math.sin(z * Math.PI) * o.arc * Tale.H;
      o.P.push([x, y]);
      if (o.P.length > 12) o.P.shift();
      const G_ = Title.glow(o.c);
      o.P.forEach(([u, v], i) => {
        const q = (i + 1) / o.P.length, s2 = 26 * o.s * k0 * q;
        g.globalAlpha = 0.28 * q;
        g.drawImage(G_, u - s2, v - s2, s2 * 2, s2 * 2);
      });
      g.globalAlpha = 1;
      const s = 34 * o.s * k0;
      g.drawImage(G_, x - s, y - s, s * 2, s * 2);
      g.drawImage(Title.glow("255,250,225"), x - s * 0.42, y - s * 0.42, s * 0.84, s * 0.84);
    }
    Tale.O = keep.concat(Tale.O);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
  },
  // 图没有到齐就不演，直接往下走
  async enter(lit, pics) {
    const r = G.run;
    G.phase = "tale";
    const ok = await Promise.race([Promise.all([City.load(), City.img("moon.webp"), ...pics.map(City.img)]).then((a) => a[0], () => false), new Promise((f) => setTimeout(() => f(false), 9e3))]);
    if (G.run !== r) return new Promise(() => {
    });
    if (!ok) return false;
    Tale.build();
    Tale.fr.innerHTML = "";
    Tale.S = [];
    Tale.O = [];
    Tale.Q = {};
    Tale.lit = new Set(lit);
    Tale.up = 0;
    Tale.cam = { x: 0.5, y: 0.5, s: 1 };
    Tale.pl.className = "tlp";
    Tale.lm.style.opacity = 0;
    page("tale");
    document.body.classList.add("bars", "tl");
    Tale.size();
    if (Tale.off) Tale.off();
    Tale.off = G.on(Tale.step);
    return true;
  },
  leave() {
    Sky9.show(false);
    Arc.show(false);
    Tale.up = 0;
    if (Tale.off) {
      Tale.off();
      Tale.off = null;
    }
    if (!Tale.el) return;
    document.body.classList.remove("bars", "tl");
    Tale.fr.innerHTML = "";
    Tale.S = [];
    Tale.O = [];
    Tale.el.hidden = true;
  },
  pill(n, pop) {
    Tale.pl.querySelector("b").textContent = "".concat(n, " / ").concat(City.N);
    Tale.pl.classList.add("on");
    if (pop) {
      Tale.pl.classList.remove("pop");
      void Tale.pl.offsetWidth;
      Tale.pl.classList.add("pop");
    }
  },
  // 等一个大按钮；不点的话，过一会儿自己往下走
  async next(txt, wait = 9) {
    const b = el("button", "fire ok again"), r = G.run;
    b.append(el("b", "", txt));
    document.body.classList.add("tnb");
    Tray.set(b);
    await Promise.race([Tray.choose([b], () => {
      Hand.at(b);
    }, 4), G.wait(wait)]);
    document.body.classList.remove("tnb");
    Tray.off();
    if (G.run !== r) return new Promise(() => {
    });
    Snd.play("ok", 0.8);
  },
  /* ---------- 开头的故事 ---------- */
  async intro() {
    const all = new Set(Array.from({ length: 28 }, (_, i) => i + 1)), have = City.lit(), P = E.asp < 1, L = P ? [["bobo", 0.8, 0.44, 0.17, 1], ["hong", 0.2, 0.8, 0.16, 1], ["bao", 0.84, 0.86, 0.2, 3], ["dong", 0.5, 0.82, 0.16, 2], ["wala", 0.26, 0.98, 0.27, 4]] : [["bobo", 0.83, 0.42, 0.28, 1], ["hong", 0.62, 0.8, 0.3, 1], ["dong", 0.16, 0.9, 0.3, 2], ["bao", 0.9, 0.97, 0.36, 3], ["wala", 0.38, 1, 0.46, 4]];
    if (!await Tale.enter(all, [Suit.file(), ...L.map((x) => x[0] + ".webp")])) return Tale.leave();
    Save.each((d) => {
      d.tale = 1;
    });
    Save.put();
    UI.skip(true);
    Snd.music("night");
    Tale.cam = { x: 0.3, y: 0.45, s: 1.32 };
    Tale.look();
    Tale.go(0.62, 0.45, 1.22, 7.5, "lin");
    await G.wait(0.6);
    await say("t_1");
    const M = L.map(([n, x, y, h2, z]) => Tale.who(n, { x, y, h: h2, z }));
    await Tale.go(0.5, 0.5, 1, 1.1);
    M.forEach((m, i) => G.wait(i * 0.26).then(() => {
      Snd.play(m.n.slice(0, 2) + "_laugh", 0.8, 1);
      Snd.play("bounce", 0.7, 0.8 + i * 0.1);
      G.tween(0.45, (k) => {
        m.up = k;
      }, "back");
    }));
    const talk = say("t_2");
    await G.wait(1.5);
    const R = shuffle([...all].filter((x) => x < 28)), J = [];
    Snd.play("dark", 0.9);
    R.forEach((r, i) => {
      J.push(G.wait(i * 0.1).then(() => {
        const m = M[i % M.length];
        if (i % 3 === 0) Snd.play("steal", 0.55, rand(0.9, 1.3));
        Tale.orb(Tale.at(r), () => [m.x * Tale.W, m.y * Tale.H - m.h * 0.55], 0.62, { s: 1.7 }).then(() => {
          m.t += 0.6;
        });
        if (i % 2) Tale.orb(Tale.at(r), () => [m.x * Tale.W, m.y * Tale.H - m.h * 0.55], 0.62, { s: 1.1, wait: 0.14, arc: 0.26 });
        return Tale.turn(r, false, 0.5);
      }));
    });
    J.push(G.wait(2.7).then(() => Tale.turn(28, false, 0.5)));
    await Promise.all(J);
    await talk;
    await G.wait(0.25);
    await say("t_3");
    await G.wait(0.2);
    const h = Tale.who("hero", { x: P ? 0.3 : 0.24, y: P ? 0.6 : 0.82, h: P ? 0.34 : 0.62, z: 6 }), hx = h.x, hy = h.y;
    h.up = 1;
    h.x = -0.45;
    Snd.play("trans", 0.8, 1.2);
    Snd.play("h_yaa", 0.9, 1, 0.35);
    G.tween(0.75, (k) => {
      h.x = lerp(-0.45, hx, k);
      h.y = hy + 0.16 * (1 - k);
      h.r = -0.25 * (1 - k);
    }, "out");
    M.forEach((m, i) => {
      if (m.x < 0.5) G.tween(0.7, (k) => {
        m.x = lerp(L[i][1], P ? 0.62 + i * 0.05 : 0.56 + i * 0.04, k);
      }, "io");
    });
    await say("t_4");
    await say("t_5");
    if (have.size) {
      const R1 = [...have].filter((r) => r < 28);
      if (P) Tale.go(R1.reduce((a, r) => a + City.mid(r)[0], 0) / R1.length, 0.5, 1, 1.2);
      R1.forEach((r, i) => G.wait(i * 0.12).then(() => {
        if (i % 2 === 0) Snd.play("lamp", 0.5, 1 + i % 5 * 0.06);
        Tale.turn(r, true, 0.7);
        Tale.spark(...Tale.at(r), 8, 40);
      }));
      Tale.pill(City.count(), 1);
      await say("t_6");
    }
    say("t_7");
    await Tale.next("出发！", 8);
    UI.skip(false);
    Tale.leave();
  },
  /* ---------- 打完一章，亮一片 ---------- */
  // 这座岛原来亮了 a 片，现在亮了 b 片
  async back(w, a, b, key) {
    const reg = City.reg(w, b - 1), was = City.lit();
    for (let c = a; c < b; c++) was.delete(City.reg(w, c));
    was.delete(28);
    if (!await Tale.enter(was, Tale.pics(key, "fr_", "fn_"))) return Tale.leave();
    const n = City.count(), P = E.asp < 1, [u, v] = City.mid(reg), left = u > 0.5;
    UI.skip(true);
    Snd.stopMusic(0.6);
    Snd.want = null;
    Tale.pill(n - b + a);
    await G.wait(0.5);
    const m = Tale.who(key, { f: 1, x: P ? 0.5 : left ? 0.2 : 0.8, y: P ? 0.9 : 0.94, h: P ? 0.3 : 0.52, z: 3 });
    Snd.play(SPEC[key].voice + "_joy", 0.9);
    await G.tween(0.5, (k) => {
      m.up = k;
    }, "back");
    const talk = say("t_give"), bx = City.box[reg], cw = Tale.box[2], z = clamp(0.52 * Tale.W / ((bx[2] - bx[0]) / City.CW * cw), 1.15, 2.1);
    Tale.go(u, v, z, 1.5);
    const T = [];
    for (let i = 0; i < 7; i++) T.push(Tale.orb(() => [m.x * Tale.W, m.y * Tale.H - m.h * 0.6], () => {
      const p = Tale.at(reg);
      return [p[0] + Math.sin(i * 2.4) * Tale.W * 0.07, p[1] + Math.cos(i * 1.7) * Tale.H * 0.04];
    }, 1, { wait: 0.35 + i * 0.16, s: 1.25, arc: 0.26 }).then(() => {
      Snd.play("lamp", 0.55, 1 + i * 0.07);
      const p = Tale.at(reg);
      Tale.spark(p[0], p[1], 5, Tale.W * 0.06);
    }));
    G.wait(0.5).then(() => m.el.classList.add("off"));
    await T[0];
    Snd.play("lamps", 1);
    const g = Tale.lm;
    g.style.left = Tale.box[0] + u * cw + "px";
    g.style.top = Tale.box[1] + v * Tale.box[3] + "px";
    const gw = (bx[2] - bx[0]) / City.CW * cw * 1.7;
    g.style.width = gw + "px";
    g.style.height = gw * 0.8 + "px";
    G.tween(1.2, (k) => {
      g.style.opacity = k;
    }).then(() => G.wait(1.4)).then(() => G.tween(1.2, (k) => {
      g.style.opacity = 1 - k * 0.75;
    }));
    let q = 0;
    const off = G.on(() => {
      if (++q % 4 === 0) {
        const p = Tale.at(reg);
        Tale.spark(p[0], p[1], 1, Tale.W * 0.15);
      }
    });
    for (let c = a; c < b - 1; c++) Tale.turn(City.reg(w, c), true, 2);
    await Tale.turn(reg, true, 2.3);
    Tale.pill(n, 1);
    Snd.play("up", 0.7);
    await talk;
    await say("t_lit");
    off();
    await Tale.go(0.5, 0.5, 1, 1.3);
    if (n >= City.N) await Tale.finale();
    else {
      await say("t_left" + (City.N - n));
      await G.wait(0.3);
    }
    UI.skip(false);
    Tale.leave();
  },
  // 二十七片都亮了
  async finale() {
    const P = E.asp < 1, [u, v] = City.mid(28), L = P ? [["wala", 0.22, 0.9, 0.22], ["bao", 0.52, 0.91, 0.19], ["ka", 0.82, 0.9, 0.2], ["dong", 0.36, 0.78, 0.13], ["jia", 0.68, 0.78, 0.11]] : [["ka", 0.08, 0.93, 0.36], ["dong", 0.22, 0.93, 0.32], ["bao", 0.36, 0.93, 0.34], ["jia", 0.52, 0.93, 0.26], ["gun", 0.66, 0.93, 0.3], ["wala", 0.81, 0.93, 0.42], ["bobo", 0.94, 0.42, 0.26], ["hong", 0.95, 0.93, 0.3]];
    await Promise.race([Promise.all(L.map((x) => City.img("fn_".concat(x[0], ".webp")).catch(() => 0))), G.wait(4)]);
    Tale.S.forEach((m) => {
      G.tween(0.4, (k) => {
        m.up = 1 - k;
      });
    });
    await Tale.go(u, v, 1.9, 1.3);
    Snd.play("lamps", 1);
    await Tale.turn(28, true, 1.4);
    Snd.play("cheer", 1);
    Snd.once("win", 2.2);
    const C = ["255,120,110", "255,210,90", "120,210,255", "170,255,140", "225,150,255"];
    Tale.go(0.5, 0.5, 1, 1.6);
    let t = 0;
    const off = G.on((dt) => {
      t -= dt;
      if (t <= 0) {
        t = rand(0.22, 0.5);
        Tale.burst(rand(0.1, 0.9) * Tale.W, rand(0.14, 0.42) * Tale.H, pick(C));
        Snd.play("pop", 0.4, rand(0.5, 0.8));
      }
    });
    L.forEach(([n, x, y, h], i) => {
      const m = Tale.who(n, { f: 1, x, y, h, z: 3, bob: 2.4 });
      m.el.classList.add("off");
      G.wait(0.5 + i * 0.14).then(() => {
        Snd.play(n.slice(0, 2) + "_joy", 0.6);
        G.tween(0.5, (k) => {
          m.up = k;
        }, "back");
      });
    });
    await say("t_all");
    await say("t_all2");
    await G.wait(2.4);
    off();
  }
};
addEventListener("resize", () => {
  if (G.phase === "tale" && Tale.off) Tale.size();
});
const Tmr = {
  w: null,
  new_: false,
  key: (i) => SPECS[i] || KINGK[i - SPECS.length],
  due() {
    const t = Save.d.tmr;
    return t && !t.u && t.d < Day.now() ? Tmr.key(t.i) || null : null;
  },
  // 收工时定下明天是谁：最近在玩的那座岛，下一关的怪兽；和刚打完的那只不一样
  set() {
    const n = Day.now(), t = Save.d.tmr;
    if (t && t.d === n && !Tmr.new_ && Tmr.key(t.i)) return Tmr.key(t.i);
    const now = G.L && G.L.mon, S = SUBS.slice().sort((a, b) => (Tmr.w === b) - (Tmr.w === a)), A = S.filter((w) => Save.d.prog[w] < NLV).map((w) => level(w, Save.d.prog[w]).mon), k = A.find((x) => x !== now) || pick(SPECS.slice(0, 4).filter((x) => x !== now));
    Tmr.new_ = false;
    const i = SPEC[k].id;
    Save.each((d) => {
      d.tmr = { i, d: n, u: 0 };
    });
    Save.put();
    return k;
  },
  use() {
    const n = Day.now();
    Save.each((d) => {
      if (d.tmr) d.tmr.u = n;
    });
    Save.put();
  },
  // 今天的第一关，换成昨天露过影子的那只。大王关在地图上画着是谁，只有地图也换了才换
  // 大魔王关一定是大魔王自己：昨天的影子就是他，才算数
  swap(L, map) {
    const k = Tmr.due();
    if (!k || L.tmr) return L;
    if (Fight.big(L) || SPEC[k].king) {
      if (L.mon === k) L.tmr = 1;
    } else if (map || !L.rev) {
      L.mon = k;
      L.tmr = 1;
      L.hue = 0;
      L.gang = null;
    }
    return L;
  },
  SW: { wala: [406, 408], dong: [449, 350], hong: [419, 257], bobo: [375, 400], bao: [248, 371], gun: [405, 346], jia: [459, 277], ka: [378, 405], pot: [241, 362], pud: [289, 329], ali: [283, 285], xue: [368, 311], tuo: [394, 299], lei: [337, 317], ling: [378, 320], fang: [307, 347], dang: [354, 308] },
  // 地图上，今天第一关那座小岛后面藏着的影子
  // 影子和一眨一眨的眼睛。大魔王的影子就是他自己涂黑，眼睛另外有一张
  put(d, k) {
    const [a, b, c] = d.children, K = SPEC[k].king;
    d.classList.toggle("ksh", !!K);
    a.src = K ? Pet.fierce(k) : "t/sh_".concat(k, ".webp");
    a.alt = b.alt = "";
    b.hidden = !!K;
    c.hidden = !K;
    if (K) sheet(c, "keye.webp", 3, 3, KINGK.indexOf(k));
    else b.src = "t/ey_".concat(k, ".webp");
  },
  sw: (k) => Tmr.SW[k] || [440, 440],
  pic(W_, H) {
    const k = Tmr.due(), [w, h] = Tmr.sw(k), d = el("span", "nsh");
    d.append(el("img"), el("img"), el("i"));
    Tmr.put(d, k);
    d.style.width = Math.min(W_, H * w / h) + "em";
    return d;
  },
  // 窗外：大月亮、小山坡，山坡后面慢慢冒出一个影子，一眨一眨地看过来
  draw() {
    const k = Tmr.set(), b = $("eysh");
    b.className = "eysh " + k;
    Tmr.put(b, k);
    b.style.width = Tmr.sw(k)[0] / 20 + "em";
    return k;
  },
  up(on) {
    $("eysh").classList.toggle("up", on);
  }
};
