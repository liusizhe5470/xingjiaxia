"use strict";
Object.assign(LINES, {
  br_1: "下过雨啦！天上架起了一座弯弯的彩虹桥！",
  br_2: "怪兽们跑上桥，蹦呀蹦，跳呀跳！",
  br_3: "哗啦！彩虹桥散啦！一块一块，全掉下来啦！",
  br_4: "哎呀，桥没有了，云朵上的小朋友，回不了家啦！",
  br_5: "别着急，星甲侠来啦！打败怪兽，把彩虹桥，一块一块拼回去！",
  br_give: "它把彩虹还给我们啦！",
  br_up: "咔嗒，又拼好一块！",
  br_zh: "哇，红红的这一道，全拼好啦！",
  br_ma: "哇，蓝蓝的这一道，全拼好啦！",
  br_all: "彩虹桥拼好啦！小朋友们，可以回家啦！谢谢你，小英雄！",
  br_all2: "以后每次下过雨，抬头看一看，彩虹会来跟你打招呼！"
});
Object.assign(LINES_E, {
  br_1: "The rain stops. Look! A rainbow bridge in the sky!",
  br_2: "The monsters run up the bridge. Jump, jump, jump!",
  br_3: "Crash! The rainbow bridge falls down, piece by piece!",
  br_4: "Oh no! Now the children on the cloud cannot go home!",
  br_5: "Don't worry! Win the battles, and build the rainbow again!",
  br_give: "Look! It gives the rainbow back!",
  br_up: "Click! One more piece!",
  br_en: "Wow! The yellow part is done!",
  br_all: "The rainbow bridge is done! Now they can go home! Thank you, little hero!",
  br_all2: "When the rain stops, look up! The rainbow will say hello!"
});
for (let n = 1; n < 27; n++) {
  LINES["br_left" + n] = n === 1 ? "还差最后一块，彩虹桥就拼好啦！" : "还有".concat(n === 2 ? "两" : zhNum(n), "块彩虹，等着我们去找！");
  LINES_E["br_left" + n] = n === 1 ? "Only one more piece to find!" : "".concat(n, " more pieces to find!");
}
Rec.groups.push(["小故事（彩虹）", ["br_1", "br_2", "br_3", "br_4", "br_5", "br_give", "br_up", "br_zh", "br_ma", "br_all", "br_all2"]]);
const Arc = {
  on: false,
  S: {},
  t: 0,
  fly: [],
  shake: 0,
  glow: 0,
  kid: 0,
  dirty: true,
  // 每座岛一道，一道两种颜色，从外往里
  BAND: { zh: [1, 0.86, ["#ff4d5e", "#ff9a2e"]], en: [0.86, 0.72, ["#ffd83a", "#4fd06a"]], ma: [0.72, 0.58, ["#3fa4ff", "#9a6bff"]] },
  chap: (w) => Math.max(0, Math.min(9, City.chap(w) - TCP * 2)),
  count: () => SUBS.reduce((n, w) => n + Arc.chap(w), 0),
  fill(f) {
    for (const w of SUBS) Arc.S[w] = Array.from({ length: 9 }, (_, k) => f(w, k) ? 1 : 0);
    Arc.dirty = true;
  },
  build() {
    if (Arc.el) return;
    const add = (t, c, p, b) => {
      const e = document.createElement(t);
      if (c) e.className = c;
      p.insertBefore(e, b || null);
      return e;
    };
    Arc.el = add("div", "arc", Tale.el, Tale.fr);
    Arc.bk = add("div", "arcb", Arc.el);
    for (let i = 0; i < 5; i++) {
      const c = add("img", "arcc c" + i, Arc.el);
      c.src = "pic/d_cloud.webp";
      c.alt = "";
    }
    Arc.cv = add("canvas", "", Arc.el);
    Arc.L = add("div", "arci l", Arc.el);
    Arc.R = add("div", "arci r", Arc.el);
    const pic = (p, n, c) => {
      const i = add("img", c, p);
      i.src = n;
      i.alt = "";
      return i;
    };
    pic(Arc.R, "pic/d_castle.webp", "a1");
    pic(Arc.R, "pic/house.webp", "a2");
    pic(Arc.R, "pic/d_cloud.webp", "a0");
    Arc.K = pic(Arc.L, "pic/d_kids.webp", "k1");
    pic(Arc.L, "pic/d_cloud.webp", "a0");
    Arc.fg = add("canvas", "arcf", Tale.el, Tale.fx);
  },
  show(on) {
    Arc.on = on;
    if (Arc.el) {
      Arc.el.style.display = on ? "block" : "none";
      Arc.fg.style.display = on ? "block" : "none";
    }
    if (!on) {
      Arc.fly = [];
      Arc.kid = 0;
      Arc.glow = 0;
      Arc.shake = 0;
    }
  },
  size() {
    Arc.build();
    const W_ = Tale.W, H = Tale.H, P = Tale.P, q = Math.min(2, window.devicePixelRatio || 1);
    for (const c of [Arc.cv, Arc.fg]) {
      c.width = W_ * q;
      c.height = H * q;
      c.style.width = W_ + "px";
      c.style.height = H + "px";
    }
    Arc.q = q;
    Arc.G = P ? { x: 0.5 * W_, y: 0.56 * H, rx: 0.41 * W_, ry: 0.32 * H } : { x: 0.5 * W_, y: 0.83 * H, rx: Math.min(0.4 * W_, 0.74 * H), ry: 0.62 * H };
    Arc.dirty = true;
    const s = P ? 0.34 * W_ : Math.min(0.25 * W_, 0.42 * H), g = Arc.G, put = (e, x) => {
      e.style.left = x - s / 2 + "px";
      e.style.top = g.y - s * 0.64 + "px";
      e.style.width = e.style.height = s + "px";
    };
    put(Arc.L, g.x - g.rx * 0.82);
    put(Arc.R, g.x + g.rx * 0.82);
  },
  // t 从左脚 0 到右脚 1，r 离圆心多远
  pt(t, r) {
    const g = Arc.G, a = Math.PI * t;
    return [g.x - Math.cos(a) * g.rx * r, g.y - Math.sin(a) * g.ry * r];
  },
  mid(w, k) {
    const b = Arc.BAND[w];
    return Arc.pt((k + 0.5) / 9, (b[0] + b[1]) / 2);
  },
  // 一块彩虹：以自己的中心为原点
  path(c, w, k, r0, r1, m) {
    const N = 7, a = k / 9, z = (k + 1) / 9;
    c.beginPath();
    for (let i = 0; i <= N; i++) {
      const p = Arc.pt(lerp(a, z, i / N), r0);
      c.lineTo(p[0] - m[0], p[1] - m[1]);
    }
    for (let i = N; i >= 0; i--) {
      const p = Arc.pt(lerp(a, z, i / N), r1);
      c.lineTo(p[0] - m[0], p[1] - m[1]);
    }
    c.closePath();
  },
  piece(c, w, k, o = {}) {
    var _a, _b, _c;
    const [r0, r1, C] = Arc.BAND[w], m = Arc.mid(w, k), h = (r0 + r1) / 2;
    c.save();
    c.translate((_a = o.x) != null ? _a : m[0], (_b = o.y) != null ? _b : m[1]);
    if (o.r) c.rotate(o.r);
    if (o.s) c.scale(o.s, o.s);
    c.globalAlpha = (_c = o.a) != null ? _c : 1;
    c.lineJoin = "round";
    Arc.path(c, w, k, r0, r1, m);
    c.lineWidth = Tale.H * 0.011;
    c.strokeStyle = "rgba(60,30,120,.35)";
    c.stroke();
    Arc.path(c, w, k, r0, h, m);
    c.fillStyle = C[0];
    c.fill();
    Arc.path(c, w, k, h, r1, m);
    c.fillStyle = C[1];
    c.fill();
    Arc.path(c, w, k, r0 - 6e-3, r0 - 0.03, m);
    c.fillStyle = "rgba(255,255,255,.55)";
    c.fill();
    Arc.path(c, w, k, r1 + 0.022, r1 + 4e-3, m);
    c.fillStyle = "rgba(40,10,110,.16)";
    c.fill();
    Arc.path(c, w, k, r0, r1, m);
    c.lineWidth = Tale.H * 52e-4;
    c.strokeStyle = "#fffaf0";
    c.stroke();
    c.restore();
  },
  // 不动的那些画一次就好
  paint() {
    const c = Arc.cv.getContext("2d");
    c.setTransform(Arc.q, 0, 0, Arc.q, 0, 0);
    c.clearRect(0, 0, Tale.W, Tale.H);
    for (const w of SUBS) for (let k = 0; k < 9; k++) {
      if (Arc.S[w][k]) continue;
      const [r0, r1] = Arc.BAND[w], m = Arc.mid(w, k);
      c.save();
      c.translate(...m);
      Arc.path(c, w, k, r0, r1, m);
      c.fillStyle = "rgba(255,255,255,.13)";
      c.fill();
      c.setLineDash([Tale.H * 0.012, Tale.H * 0.01]);
      c.lineWidth = Tale.H * 3e-3;
      c.strokeStyle = "rgba(255,255,255,.55)";
      c.stroke();
      c.restore();
    }
    for (const w of SUBS) for (let k = 0; k < 9; k++) if (Arc.S[w][k]) {
      const s = Arc.shake, a = s ? { x: Arc.mid(w, k)[0] + rand(-s, s), y: Arc.mid(w, k)[1] + rand(-s, s), r: rand(-4e-3, 4e-3) * s } : {};
      Arc.piece(c, w, k, a);
    }
    Arc.dirty = Arc.shake > 0;
  },
  draw(dt) {
    Arc.t += dt;
    if (Arc.dirty) Arc.paint();
    const c = Arc.fg.getContext("2d");
    c.setTransform(Arc.q, 0, 0, Arc.q, 0, 0);
    c.clearRect(0, 0, Tale.W, Tale.H);
    for (const f of Arc.fly) {
      f.t += dt;
      if (f.t < 0) {
        Arc.piece(c, f.w, f.k, {});
        continue;
      }
      if (f.fn) f.fn(f, dt);
      if (!f.dead) Arc.piece(c, f.w, f.k, f);
    }
    Arc.fly = Arc.fly.filter((f) => !f.dead);
    if (Arc.glow > 0) {
      const z = Arc.t * 0.42 % 1.3;
      c.save();
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 5; i++) {
        const t = z - i * 0.025;
        if (t < 0 || t > 1) continue;
        c.beginPath();
        const a = Arc.pt(t, 1), b = Arc.pt(t, 0.58);
        c.moveTo(...a);
        c.lineTo(...b);
        c.lineWidth = Tale.H * 0.05;
        c.strokeStyle = "rgba(255,255,255,".concat(0.16 * Arc.glow, ")");
        c.stroke();
      }
      c.restore();
    }
    if (Arc.kid > 0) {
      const t = Arc.kid, p = Arc.pt(clamp(0.02 + t * 0.96), 0.95), s = Tale.H * (Tale.P ? 0.085 : 0.118), j = Math.abs(Math.sin(t * 34)) * s * 0.22;
      if (Arc.K.complete) {
        c.save();
        c.translate(p[0], p[1] - s * 0.42 - j);
        c.rotate(Math.sin(t * 34) * 0.06 - Math.cos(Math.PI * t) * 0.3);
        c.drawImage(Arc.K, -s / 2, -s / 2, s, s);
        c.restore();
      }
    }
  },
  // 从 a 飞到自己的位置
  home(w, k, a, d = 1.1) {
    const b = Arc.mid(w, k), S0 = Tale.P ? 1.5 : 1.25;
    return new Promise((ok) => {
      Arc.fly.push({ w, k, t: 0, x: a[0], y: a[1], r: -0.6, s: S0, fn(f) {
        const q = clamp(f.t / d), z = ease.io(q);
        f.x = lerp(a[0], b[0], z);
        f.y = lerp(a[1], b[1], z) - Math.sin(z * Math.PI) * Tale.H * 0.1;
        f.r = lerp(-0.6, 6.2832, z);
        f.s = lerp(S0, 1, z);
        if (Math.random() < 0.5) Tale.spark(f.x, f.y, 1, 16);
        if (q >= 1) {
          f.dead = 1;
          Arc.S[w][k] = 1;
          Arc.dirty = true;
          ok();
        }
      } });
    });
  },
  async enter(pics) {
    Arc.on = false;
    if (!Arc.S.zh) Arc.fill(() => 0);
    if (!await Tale.enter(City.lit(), pics)) return false;
    Arc.on = true;
    Arc.fly = [];
    Arc.kid = 0;
    Arc.glow = 0;
    Arc.shake = 0;
    if (!Arc.S.zh) Arc.fill(() => 0);
    Arc.build();
    Arc.show(true);
    Arc.size();
    Arc.K.style.opacity = 1;
    Arc.paint();
    return true;
  },
  /* ---------- 开头：第一次走进第 3 期的时候讲 ---------- */
  async intro() {
    const P = E.asp < 1, en = G.sub === "en", L = P ? [["xue", 0.27, 0.19, 1], ["lei", 0.5, 0.17, 2], ["tuo", 0.74, 0.18, 3]] : [["xue", 0.27, 0.27, 1], ["lei", 0.5, 0.25, 2], ["tuo", 0.73, 0.26, 3]];
    $("busy").textContent = "";
    $("busy").hidden = false;
    const in_ = await Arc.enter([Suit.file(), ...L.map((x) => x[0] + ".webp")]);
    $("busy").hidden = true;
    if (!in_) return Tale.leave();
    Save.each((d) => {
      d.tale = 3;
    });
    Save.put();
    Arc.fill(() => 0);
    UI.skip(true);
    Snd.music("title");
    await G.wait(0.4);
    const t1 = say("br_1");
    Snd.play("magic", 0.8, 1.1);
    for (let k = 0; k < 9; k++) {
      for (const w of SUBS) {
        Arc.S[w][k] = 1;
        const p = Arc.mid(w, k);
        Tale.spark(p[0], p[1], 3, 26);
      }
      Arc.dirty = true;
      Snd.play("tick", 0.8, note(k));
      await G.wait(0.14);
    }
    Arc.glow = 1;
    await t1;
    await G.wait(0.2);
    Arc.glow = 0;
    const t2 = say("br_2"), g = () => Arc.G, M = L.map(([n, x, h2, z]) => {
      const tt = (x - 0.5) * 0.92 + 0.5, p = Arc.pt(tt, P ? 0.99 : 0.8), m = Tale.who(n, { x: p[0] / Tale.W, y: p[1] / Tale.H, h: h2, z, bob: 0.2 });
      m.p0 = m.y;
      m.tt = tt;
      return m;
    });
    void g;
    M.forEach((m, i) => G.wait(i * 0.25).then(() => {
      Snd.play(SPEC[m.n].voice + "_laugh", 0.8);
      const y = m.p0;
      m.up = 1;
      G.tween(0.45, (k) => {
        m.y = lerp(-0.25, y, k);
      }, "in").then(() => {
        Snd.play("bounce", 0.9, 0.8 + i * 0.1);
        Arc.shake = 3;
        Arc.dirty = true;
      });
    }));
    await G.wait(1.2);
    for (let j2 = 0; j2 < 4; j2++) {
      Arc.shake = 2 + j2 * 1.6;
      Arc.dirty = true;
      Snd.play("bounce", 0.8, 0.9 + j2 * 0.06);
      Snd.play("step", 0.5, 1);
      await Promise.all(M.map((m, i) => G.wait(i * 0.08).then(() => G.tween(0.36, (k) => {
        m.y = m.p0 - Math.sin(k * Math.PI) * (P ? 0.07 + j2 * 0.012 : 0.045 + j2 * 8e-3);
      }, "lin"))));
    }
    await t2;
    Snd.play("crack", 1, 0.7);
    Snd.play("big", 0.8, 0.9);
    Snd.play("dark", 0.5, 1.3);
    const t3 = say("br_3"), R = shuffle(SUBS.flatMap((w) => Arc.S[w].map((_, k) => [w, k])));
    Arc.shake = 0;
    R.forEach(([w, k], i) => {
      const a = Arc.mid(w, k), vx = rand(-90, 90) + (k - 4) * 12, vr = rand(-4, 4);
      Arc.S[w][k] = 0;
      Arc.fly.push({ w, k, t: -i * 0.045, x: a[0], y: a[1], r: 0, s: 1, vy: -rand(20, 120), fn(f, dt) {
        if (!f.u) {
          f.u = 1;
          if (i % 4 === 0) Snd.play("clank", 0.5, rand(1.1, 1.7));
        }
        f.vy += 820 * dt * Tale.H / 800;
        f.x += vx * dt;
        f.y += f.vy * dt;
        f.r += vr * dt;
        if (f.y > Tale.H * 1.2) f.dead = 1;
      } });
    });
    Arc.dirty = true;
    M.forEach((m, i) => G.tween(0.9 + i * 0.1, (k) => {
      m.y = m.p0 + k * k * 1.4;
      m.r = (i % 2 ? 1 : -1) * k * 1.2;
    }, "lin").then(() => {
      m.r = 0;
      m.up = 0;
    }));
    await G.wait(1.5);
    const X = P ? [0.22, 0.52, 0.82] : [0.24, 0.52, 0.8];
    M.forEach((m, i) => {
      m.x = X[i];
      m.y = P ? 0.97 : 1;
      m.h0 = P ? 0.21 : 0.36;
      m.h = Tale.H * m.h0;
      m.w = m.h * m.as;
      m.el.style.width = m.w + "px";
      m.el.style.height = m.h + "px";
      m.bob = 1;
      const w = SUBS[i], k = 3 + i;
      Arc.fly.push({ w, k, t: 0, s: P ? 1.25 : 1, r: 0, fn(f) {
        f.x = m.x * Tale.W;
        f.y = m.y * Tale.H - m.h * 1.02 + (1 - m.up) * m.h * 1.25 + Math.sin(m.t * 5) * 6;
        f.r = Math.sin(m.t * 3) * 0.12;
      } });
      G.wait(i * 0.22).then(() => {
        Snd.play(SPEC[m.n].voice + "_joy", 0.8);
        Snd.play("bounce", 0.7, 1 + i * 0.1);
        G.tween(0.45, (z) => {
          m.up = z;
        }, "back");
      });
    });
    await t3;
    await G.wait(0.3);
    let j = 0;
    const off = G.on((dt) => {
      j += dt;
      Arc.K.style.transform = "translateY(".concat(-Math.abs(Math.sin(j * 6)) * 14, "%)");
    });
    await say("br_4");
    M.forEach((m, i) => G.tween(0.5, (k) => {
      m.up = 1 - k;
    }, "in").then(() => {
      m.el.style.display = "none";
      void i;
    }));
    await G.wait(0.4);
    Arc.fly = [];
    const h = Tale.who("hero", { x: P ? 0.3 : 0.3, y: P ? 0.93 : 1, h: P ? 0.34 : 0.6, z: 6 }), hx = h.x, hy = h.y;
    h.up = 1;
    h.x = -0.45;
    Snd.play("trans", 0.8, 1.2);
    Snd.play("h_yaa", 0.9, 1, 0.35);
    G.tween(0.75, (k) => {
      h.x = lerp(-0.45, hx, k);
      h.y = hy + 0.16 * (1 - k);
      h.r = -0.25 * (1 - k);
    }, "out");
    say("br_5");
    await Tale.next(en ? "Go!" : "出发！", 9);
    off();
    Arc.K.style.transform = "";
    UI.skip(false);
    Tale.leave();
  },
  /* ---------- 打完一章，拼回一块 ---------- */
  async back(w, a, b, key) {
    if (!await Arc.enter(["fn_" + key + ".webp"])) return Tale.leave();
    Arc.fill((s, k2) => k2 < (s === w ? a : Arc.chap(s)));
    const n = Arc.count(), P = E.asp < 1, k = b - 1;
    UI.skip(true);
    Snd.stopMusic(0.6);
    Snd.want = null;
    Tale.pill(n - b + a);
    await G.wait(0.4);
    const m = Tale.who(key, { f: 2, x: 0.5, y: P ? 0.98 : 1, h: P ? 0.28 : 0.44, z: 3 }), hold = { w, k, t: 0, s: P ? 1.5 : 1.25, r: 0, fn(f) {
      f.x = m.x * Tale.W;
      f.y = m.y * Tale.H - m.h * 1.1 + (1 - m.up) * m.h * 1.3 + Math.sin(m.t * 4) * 5;
      f.r = -0.6 + Math.sin(m.t * 2.6) * 0.1;
    } };
    Arc.fly.push(hold);
    Snd.play(SPEC[key].voice + "_joy", 0.9);
    await G.tween(0.5, (q) => {
      m.up = q;
    }, "back");
    await say("br_give");
    hold.dead = 1;
    Snd.play("swish", 0.9, 1.2);
    Snd.play("magic", 0.6, 1.4);
    for (let c = a; c < k; c++) {
      Arc.S[w][c] = 1;
      Arc.dirty = true;
    }
    await Arc.home(w, k, [hold.x, hold.y]);
    const p = Arc.mid(w, k);
    Snd.play("clank", 0.8, 1.5);
    Snd.play("lamps", 0.8);
    Tale.burst(p[0], p[1], { zh: "255,170,110", en: "255,236,120", ma: "150,190,255" }[w]);
    Tale.pill(n, 1);
    m.t += 1;
    await say("br_up");
    if (b >= 9) {
      await G.wait(0.2);
      Snd.play("magic", 1, 0.9);
      Snd.play("cheer", 0.8);
      for (let j = 0; j < 9; j++) Tale.spark(...Arc.mid(w, j), 7, 30);
      await say("br_" + w);
      await G.wait(0.3);
    }
    if (n >= City.N) await Arc.finale(m);
    else {
      await say("br_left" + (City.N - n));
      await G.wait(0.4);
    }
    UI.skip(false);
    Tale.leave();
  },
  // 桥拼好了，小朋友们走过去回家
  async finale(m0) {
    const P = E.asp < 1, L = P ? [["xue", 0.2, 0.99, 0.22], ["tuo", 0.5, 0.99, 0.21], ["lei", 0.8, 0.99, 0.21]] : [["pud", 0.07, 1, 0.28], ["xue", 0.24, 1, 0.36], ["wala", 0.41, 1, 0.33], ["tuo", 0.58, 1, 0.35], ["ali", 0.75, 1, 0.3], ["lei", 0.91, 1, 0.33]];
    Tale.pl.classList.remove("on");
    await Promise.race([Promise.all(L.map((x) => City.img("fn_".concat(x[0], ".webp")).catch(() => 0))), G.wait(4)]);
    if (m0) m0.up = 0;
    Arc.glow = 1;
    Snd.play("lamps", 1);
    Snd.play("cheer", 1);
    Snd.once("win", 2.2);
    const C = ["255,120,130", "255,220,110", "120,190,255", "190,150,255", "130,240,170"];
    let t = 0;
    const off = G.on((dt) => {
      t -= dt;
      if (t <= 0) {
        t = rand(0.25, 0.55);
        Tale.burst(rand(0.06, 0.94) * Tale.W, rand(0.08, 0.4) * Tale.H, pick(C));
        Snd.play("pop", 0.4, rand(0.5, 0.8));
      }
    });
    L.forEach(([n, x, y, h], i) => {
      const m = Tale.who(n, { f: 2, x, y, h, z: 3, bob: 2.4 });
      G.wait(0.4 + i * 0.14).then(() => {
        Snd.play(SPEC[n].voice + "_joy", 0.6);
        G.tween(0.5, (k) => {
          m.up = k;
        }, "back");
      });
    });
    Arc.K.style.opacity = 0;
    const w = G.tween(6.5, (k) => {
      Arc.kid = 1e-3 + k * 0.999;
      if (Math.random() < 0.1) Snd.play("tick", 0.4, 1.4);
    }, "lin");
    await say("br_all");
    await w;
    await say("br_all2");
    await G.wait(1.6);
    off();
  }
};
