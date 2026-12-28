"use strict";
Object.assign(LINES, {
  u_1: "星星城的灯亮起来啦，天上的星星，都低下头来看。",
  u_2: "看着看着，扑通，扑通！星星全都掉下来啦！",
  u_3: "怪兽们说：哇，亮晶晶的，真好玩！就把星星捡回家啦。",
  u_4: "天上没有了星星，黑黑的。星甲侠，又要出发啦！",
  u_5: "打败捣蛋的怪兽，把星星一颗一颗，送回天上去！",
  u_give: "它把星星还给我们啦！",
  u_up: "星星回家啦！",
  u_zh: "哇，熊猫星座亮起来啦！",
  u_ma: "哇，火箭星座亮起来啦！",
  u_all: "天上的星星，全都回家啦！谢谢你，小英雄！",
  u_all2: "从今天起，星星和灯，每天晚上一起亮晶晶！"
});
Object.assign(LINES_E, {
  u_1: "The city lights are on. The stars look down. So pretty!",
  u_2: "They look, and look, and... oh no! All the stars fall down!",
  u_3: "The monsters say: Wow! So shiny! And they take the stars home.",
  u_4: "Now the sky is dark. Time to go, little hero!",
  u_5: "Win the battles, and put the stars back in the sky!",
  u_give: "Look! It gives the star back!",
  u_up: "The star is home again!",
  u_en: "Wow! It is a whale! A whale made of stars!",
  u_all: "All the stars are home! Thank you, little hero!",
  u_all2: "Now the stars and the lights shine together, every night!"
});
for (let n = 1; n < 27; n++) {
  LINES["u_left" + n] = n === 1 ? "还有最后一颗星星，等着我们去找！" : "还有".concat(n === 2 ? "两" : zhNum(n), "颗星星，等着我们去找！");
  LINES_E["u_left" + n] = n === 1 ? "Only one more star to find!" : "".concat(n, " more stars to find!");
}
Rec.groups.push(["小故事（星星）", ["u_1", "u_2", "u_3", "u_4", "u_5", "u_give", "u_up", "u_zh", "u_ma", "u_all", "u_all2"]]);
const Sky9 = {
  on: false,
  S: {},
  t: 0,
  lean: 0,
  line: 1,
  low: 0,
  C: { zh: "255,206,116", en: "150,216,255", ma: "172,255,200" },
  PIC: { zh: "d_panda", en: "d_whale", ma: "d_rocket" },
  // 九颗星在画里的位置，正好在边上
  P: {
    zh: [[0.12, 0.15], [0.37, 0.07], [0.63, 0.07], [0.88, 0.15], [0.92, 0.56], [0.75, 0.85], [0.5, 0.95], [0.25, 0.85], [0.08, 0.56]],
    en: [[0.27, 0.15], [0.12, 0.47], [0.09, 0.88], [0.42, 0.94], [0.77, 0.79], [0.93, 0.23], [0.67, 0.28], [0.64, 0.55], [0.36, 0.41]],
    ma: [[0.93, 0.07], [0.79, 0.44], [0.53, 0.9], [0.42, 0.73], [0.1, 0.9], [0.27, 0.6], [0.1, 0.48], [0.3, 0.31], [0.58, 0.18]]
  },
  chap: (w) => Math.max(0, Math.min(9, City.chap(w) - TCP)),
  count: () => SUBS.reduce((n, w) => n + Sky9.chap(w), 0),
  fill(f) {
    for (const w of SUBS) Sky9.S[w] = Array.from({ length: 9 }, (_, k) => f(w, k) ? 1 : 0);
  },
  build() {
    if (Sky9.el) return;
    const add = (t, c) => {
      const e = document.createElement(t);
      e.className = c;
      Tale.w.insertBefore(e, Tale.st);
      return e;
    };
    Sky9.el = add("i", "ts9");
    Sky9.cv = add("canvas", "");
    Sky9.im = {};
    for (const w of SUBS) {
      const i = Sky9.im[w] = add("img", "ts9i");
      i.alt = "";
      i.src = "pic/".concat(Sky9.PIC[w], ".webp");
    }
  },
  // 星座在城的上面，屏幕外头，镜头抬起来才看得见；最后落到城的上空（low）
  BX(w) {
    const W_ = Tale.W, H = Tale.H, P = Tale.P, a = (P ? { zh: [0.27, -0.6, 0.4], en: [0.73, -0.6, 0.4], ma: [0.5, -0.27, 0.4] } : { zh: [0.2, -0.33, 0.27], en: [0.5, -0.36, 0.27], ma: [0.8, -0.33, 0.27] })[w], b = (P ? { zh: [0.52, 0.19, 0.24], en: [0.81, 0.19, 0.24], ma: [0.66, 0.33, 0.22] } : { zh: [0.4, 0.25, 0.15], en: [0.61, 0.21, 0.15], ma: [0.82, 0.25, 0.15] })[w], k = Sky9.low, q = (i) => lerp(a[i], b[i], k), s = P ? q(2) * W_ : Math.min(q(2) * W_, lerp(0.5, 0.27, k) * H);
    return [q(0) * W_ - s / 2, q(1) * H - s / 2, s];
  },
  scr(w, k) {
    const b = Sky9.BX(w), p = Sky9.P[w][k], T = Tale.T;
    return [T[0] + (b[0] + p[0] * b[2]) * T[2], T[1] + (b[1] + p[1] * b[2]) * T[2]];
  },
  pics() {
    for (const w of SUBS) {
      const [x, y, s] = Sky9.BX(w), c = Sky9.im[w].style;
      c.left = x + "px";
      c.top = y + "px";
      c.width = c.height = s + "px";
    }
  },
  dim(k) {
    Tale.st.style.opacity = Sky9.cv.style.opacity = k;
  },
  size() {
    Sky9.build();
    const W_ = Tale.W, H = Tale.H, h = Math.round(H * 1.12), b = Sky9.el.style, c = Sky9.cv, q = Math.min(2, window.devicePixelRatio || 1);
    b.left = "-160px";
    b.width = W_ + 320 + "px";
    b.top = -h + "px";
    b.height = h + 2 + "px";
    c.style.left = 0;
    c.style.top = -h + "px";
    c.style.width = W_ + "px";
    c.style.height = h + "px";
    c.width = W_ * q;
    c.height = h * q;
    const g = c.getContext("2d"), r = rng(23), n = Math.round(W_ * h / 2300);
    g.scale(q, q);
    for (let i = 0; i < n; i++) {
      const x = r() * W_, y = r() * h, z = r(), R = z > 0.985 ? 1.7 : z > 0.88 ? 1 : 0.6;
      g.globalAlpha = 0.3 + 0.7 * r();
      g.fillStyle = r() < 0.3 ? "#ffe3b8" : r() < 0.5 ? "#bcd0ff" : "#ffffff";
      g.beginPath();
      g.arc(x, y, R, 0, 7);
      g.fill();
      if (z > 0.985) {
        g.globalAlpha *= 0.15;
        g.beginPath();
        g.arc(x, y, 6, 0, 7);
        g.fill();
      }
    }
    Sky9.pics();
  },
  show(on) {
    Sky9.on = on;
    if (Sky9.el) for (const e of [Sky9.el, Sky9.cv, ...SUBS.map((w) => Sky9.im[w])]) e.style.display = on ? "block" : "none";
    if (!on && Tale.st) Tale.st.style.opacity = "";
  },
  // 每一帧画在最上面那层：连线、星星，还没回来的留一个小小的暗点
  draw(g, dt) {
    Sky9.t += dt;
    const H = Tale.H, t = Sky9.t, R = H * (Tale.P ? 0.024 : 0.036) * lerp(1, 0.62, Sky9.low), sp = Title.spark();
    if (!Sky9.low && !(Tale.up > 0.02)) return;
    g.lineCap = "round";
    for (const w of SUBS) {
      const S = Sky9.S[w], c = Sky9.C[w], gl = Title.glow(c), p = Sky9.P[w].map((_, k) => {
        const a = Sky9.scr(w, k), z = Sky9.lean;
        return [a[0] + Math.sin(t * 5 + k * 2.1) * z * R * 0.5, a[1] + z * R * (1.1 + 0.5 * Math.sin(t * 4 + k))];
      }), full = S.every(Boolean);
      if (Sky9.line > 0) {
        g.globalAlpha = Sky9.line * (full ? 0.85 : 0.6);
        g.strokeStyle = "rgb(".concat(c, ")");
        g.lineWidth = Math.max(1.5, R * 0.13);
        g.beginPath();
        for (let k = 0; k < 9; k++) {
          const j = (k + 1) % 9;
          if (S[k] && S[j] && (k < 8 || full)) {
            g.moveTo(...p[k]);
            g.lineTo(...p[j]);
          }
        }
        g.stroke();
      }
      p.forEach(([x, y], k) => {
        if (S[k]) {
          const a = 0.82 + 0.18 * Math.sin(t * 2.4 + k * 1.9), s = R * (1 + 0.1 * Math.sin(t * 3.1 + k * 1.3));
          g.globalAlpha = a;
          g.drawImage(gl, x - s * 1.5, y - s * 1.5, s * 3, s * 3);
          g.globalAlpha = 1;
          g.drawImage(sp, x - s, y - s, s * 2, s * 2);
        } else if (Sky9.line > 0) {
          g.globalAlpha = 0.3;
          g.drawImage(gl, x - R * 0.45, y - R * 0.45, R * 0.9, R * 0.9);
        }
      });
    }
    g.globalAlpha = 1;
  },
  up(a, b, d, f) {
    return G.tween(d, (k) => {
      Tale.up = lerp(a, b, k);
      if (f) f(k);
      Tale.look();
    }, "io");
  },
  star(m) {
    const s = el("div", "tst"), z = m.h * 0.34;
    s.append(starSvg());
    s.style.width = s.style.height = z + "px";
    s.style.left = (m.w - z) / 2 + "px";
    s.style.top = -z * 0.62 + "px";
    m.el.append(s);
    return s;
  },
  /* ---------- 开头：第一次走进第 2 期的时候讲 ---------- */
  async intro() {
    const P = E.asp < 1, en = G.sub === "en", L = P ? [["ali", 0.78, 0.54, 0.18, 1], ["pot", 0.26, 0.8, 0.23, 2], ["pud", 0.73, 0.87, 0.23, 3]] : [["ali", 0.9, 0.56, 0.33, 1], ["pot", 0.57, 0.95, 0.46, 2], ["pud", 0.8, 0.98, 0.46, 3]];
    Sky9.on = true;
    Sky9.fill(() => 1);
    Sky9.line = 0;
    Sky9.lean = 0;
    Sky9.low = 0;
    $("busy").textContent = "";
    $("busy").hidden = false;
    const in_ = await Tale.enter(City.lit(), [Suit.file(), ...L.map((x) => x[0] + ".webp")]);
    $("busy").hidden = true;
    if (!in_) return Tale.leave();
    Sky9.show(true);
    Save.each((d) => {
      d.tale = 2;
    });
    Save.put();
    UI.skip(true);
    Snd.music("night");
    await G.wait(0.5);
    const t1 = say("u_1");
    await G.wait(1.3);
    Snd.play("magic", 0.5, 0.9);
    await Sky9.up(0, 1, 2.4, (k) => {
      Sky9.lean = k * 0.6;
    });
    G.tween(1.2, (k) => {
      Sky9.lean = 0.6 + k * 0.8;
    });
    await t1;
    await G.wait(0.3);
    const t2 = say("u_2"), W_ = Tale.W, H = Tale.H, R = shuffle(SUBS.flatMap((w) => Sky9.S[w].map((_, k) => [w, k]))), J = R.map(([w, k], i) => G.wait(0.5 + i * 0.085).then(() => {
      const [x, y] = Sky9.scr(w, k);
      Sky9.S[w][k] = 0;
      if (i % 3 === 0) Snd.play("tick", 0.8, 1.6 - i * 0.035);
      return Tale.orb([x, y], [x + rand(-0.06, 0.06) * W_, H * 1.12], 0.85, { s: 1.35, arc: -0.02, c: Sky9.C[w] });
    }));
    G.tween(3.4, (k) => {
      Sky9.dim(1 - 0.88 * k);
    });
    await G.wait(1.7);
    const dn = Sky9.up(1, 0, 1.7);
    for (let i = 0; i < 16; i++) J.push(G.wait(0.5 + i * 0.13).then(async () => {
      const x = rand(0.06, 0.94) * W_, y = rand(0.5, 0.8) * H;
      await Tale.orb([x + rand(-0.1, 0.1) * W_, -0.06 * H], [x, y], 0.62, { s: 1.5, arc: 0, c: Sky9.C[SUBS[i % 3]] });
      Snd.play("bounce", 0.45, 1.1 + i % 5 * 0.12);
      Tale.spark(x, y, 5, 22);
    }));
    await dn;
    await Promise.all(J);
    await t2;
    const M = L.map(([n, x, y, h2, z]) => Tale.who(n, { x, y, h: h2, z }));
    M.forEach((m, i) => G.wait(i * 0.3).then(() => {
      Snd.play(m.n.slice(0, 2) + "_laugh", 0.8, 1);
      Snd.play("bounce", 0.7, 0.8 + i * 0.1);
      G.tween(0.45, (k) => {
        m.up = k;
      }, "back");
    }));
    await G.wait(0.6);
    const t3 = say("u_3");
    for (let i = 0; i < 12; i++) G.wait(0.3 + i * 0.15).then(() => {
      const m = M[i % 3];
      Tale.orb([rand(0.1, 0.5) * W_, rand(0.62, 0.84) * H], () => [m.x * Tale.W, m.y * Tale.H - m.h * 0.5], 0.6, { s: 1.1 }).then(() => {
        m.t += 0.6;
        Snd.play("steal", 0.4, rand(0.9, 1.3));
      });
    });
    await t3;
    await G.wait(0.2);
    const h = Tale.who("hero", { x: P ? 0.3 : 0.22, y: P ? 0.56 : 0.82, h: P ? 0.32 : 0.62, z: 6 }), hx = h.x, hy = h.y;
    h.up = 1;
    h.x = -0.45;
    Snd.play("trans", 0.8, 1.2);
    Snd.play("h_yaa", 0.9, 1, 0.35);
    G.tween(0.75, (k) => {
      h.x = lerp(-0.45, hx, k);
      h.y = hy + 0.16 * (1 - k);
      h.r = -0.25 * (1 - k);
    }, "out");
    await say("u_4");
    say("u_5");
    await Tale.next(en ? "Go!" : "出发！", 8);
    UI.skip(false);
    Tale.leave();
  },
  /* ---------- 打完一章，还回来一颗 ---------- */
  async back(w, a, b, key) {
    Sky9.on = true;
    Sky9.line = 1;
    Sky9.lean = 0;
    Sky9.low = 0;
    Sky9.fill((s, k2) => k2 < (s === w ? a : Sky9.chap(s)));
    if (!await Tale.enter(City.lit(), ["fn_" + key + ".webp"])) return Tale.leave();
    Sky9.show(true);
    const n = Sky9.count(), P = E.asp < 1, k = b - 1;
    for (const s of SUBS) Sky9.im[s].classList.toggle("on", Sky9.S[s].every(Boolean));
    Sky9.dim(0.12 + 0.88 * (n - 1) / City.N);
    UI.skip(true);
    Snd.stopMusic(0.6);
    Snd.want = null;
    Tale.pill(n - b + a);
    await G.wait(0.4);
    const m = Tale.who(key, { f: 2, x: P ? 0.5 : 0.72, y: P ? 0.9 : 0.95, h: P ? 0.28 : 0.5, z: 3 }), y0 = m.y, st = Sky9.star(m);
    Snd.play(key.slice(0, 2) + "_joy", 0.9);
    await G.tween(0.5, (z) => {
      m.up = z;
    }, "back");
    const talk = say("u_give");
    await G.wait(1.1);
    await talk;
    st.style.visibility = "hidden";
    Snd.play("swish", 0.9, 0.8);
    Snd.play("magic", 0.8, 0.8);
    const c = Sky9.C[w], cam = Sky9.up(0, 1, 1.9, (z) => {
      m.y = y0 + z * 0.9;
    });
    for (let j = a; j < k; j++) Sky9.S[w][j] = 1;
    await Promise.all([cam, Tale.orb(() => [m.x * Tale.W, m.y * Tale.H - m.h * 1.02], () => Sky9.scr(w, k), 2.1, { s: 2.1, arc: 0.05, c })]);
    Sky9.S[w][k] = 1;
    Tale.burst(...Sky9.scr(w, k), c);
    Snd.play("lamps", 1);
    Tale.pill(n, 1);
    Sky9.dim(0.12 + 0.88 * n / City.N);
    await say("u_up");
    if (b >= 9) {
      await G.wait(0.2);
      Sky9.im[w].classList.add("on");
      Snd.play("magic", 1, 0.9);
      Snd.play("cheer", 0.8);
      for (let j = 0; j < 9; j++) Tale.spark(...Sky9.scr(w, j), 6, 26);
      await G.wait(0.5);
      await say("u_" + w);
      await G.wait(0.6);
    }
    if (n >= City.N) await Sky9.finale(m);
    else {
      await say("u_left" + (City.N - n));
      await G.wait(0.4);
    }
    UI.skip(false);
    Tale.leave();
  },
  // 二十七颗都回来了：星座落到城的上空，大家一起看
  async finale(m0) {
    const P = E.asp < 1, L = P ? [["pot", 0.18, 0.92, 0.2], ["pud", 0.5, 0.93, 0.19], ["ali", 0.82, 0.84, 0.16], ["wala", 0.34, 0.78, 0.14], ["bao", 0.66, 0.78, 0.13]] : [["ka", 0.07, 0.93, 0.32], ["bao", 0.2, 0.93, 0.32], ["pot", 0.35, 0.94, 0.38], ["wala", 0.52, 0.94, 0.4], ["pud", 0.69, 0.94, 0.37], ["ali", 0.85, 0.8, 0.3], ["dong", 0.95, 0.94, 0.3]];
    Tale.pl.classList.remove("on");
    await Promise.race([Promise.all(L.map((x) => City.img("fn_".concat(x[0], ".webp")).catch(() => 0))), G.wait(4)]);
    if (m0) m0.up = 0;
    await Sky9.up(1, 0, 2.4, (k) => {
      Sky9.low = k;
      Sky9.pics();
    });
    Snd.play("lamps", 1);
    Snd.play("cheer", 1);
    Snd.once("win", 2.2);
    const C = Object.values(Sky9.C).concat("255,130,170", "225,150,255");
    let t = 0;
    const off = G.on((dt) => {
      t -= dt;
      if (t <= 0) {
        t = rand(0.25, 0.55);
        Tale.burst(rand(0.06, 0.94) * Tale.W, rand(0.12, 0.44) * Tale.H, pick(C));
        Snd.play("pop", 0.4, rand(0.5, 0.8));
      }
    });
    L.forEach(([n, x, y, h], i) => {
      const m = Tale.who(n, { f: 2, x, y, h, z: 3, bob: 2.4 });
      G.wait(0.4 + i * 0.14).then(() => {
        Snd.play(n.slice(0, 2) + "_joy", 0.6);
        G.tween(0.5, (k) => {
          m.up = k;
        }, "back");
      });
    });
    await say("u_all");
    await say("u_all2");
    await G.wait(2.4);
    off();
  }
};
