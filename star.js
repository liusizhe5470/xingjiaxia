"use strict";
const City = {
  W: 2880,
  H: 1120,
  WL: 0.657,
  CW: 360,
  CH: 140,
  N: 27,
  im: {},
  id: null,
  ok: false,
  job: null,
  img: (n) => City.im[n] || (City.im[n] = new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => {
      City.im[n] = null;
      no(new Error(n));
    };
    i.src = "t/" + n;
  })),
  load() {
    return City.job || (City.job = Promise.all([City.img("city0.webp"), City.img("city1.webp"), City.img("id.png")]).then(([a, b, m]) => {
      const c = document.createElement("canvas"), g = (c.width = City.CW, c.height = City.CH, c.getContext("2d"));
      g.drawImage(m, 0, 0);
      const d = g.getImageData(0, 0, City.CW, City.CH).data;
      City.id = new Uint8Array(City.CW * City.CH);
      for (let i = 0; i < City.id.length; i++) City.id[i] = Math.round(d[i * 4] / 9);
      City.box = Array.from({ length: 29 }, () => [999, 999, -1, -1]);
      for (let y = 0; y < City.CH; y++) for (let x = 0; x < City.CW; x++) {
        const b2 = City.box[City.id[y * City.CW + x]];
        b2[0] = Math.min(b2[0], x);
        b2[1] = Math.min(b2[1], y);
        b2[2] = Math.max(b2[2], x);
        b2[3] = Math.max(b2[3], y);
      }
      City.dark = a;
      City.lite = b;
      City.ok = true;
      return true;
    }).catch((x) => {
      City.job = null;
      return false;
    }));
  },
  // 哪座岛的第几章，管哪一片
  reg: (w, c) => SUBS.indexOf(w) * 9 + c + 1,
  chap: (w) => Math.min(NCP, Math.floor(Save.d.prog[w] / 5)),
  done: (w) => Math.min(9, City.chap(w)),
  // chap 打完了几章，done 是第 1 期的（一章管一片灯）
  lit() {
    const s = /* @__PURE__ */ new Set();
    for (const w of SUBS) for (let c = 0; c < City.done(w); c++) s.add(City.reg(w, c));
    if (s.size >= City.N) s.add(28);
    return s;
  },
  count: () => SUBS.reduce((n, w) => n + City.done(w), 0),
  // 一片的正中间，在整张图里的位置（0 到 1）；水里的倒影不算
  mid(r) {
    let x = 0, y = 0, n = 0;
    for (let j = 0; j < 90; j++) for (let i = 0; i < City.CW; i++) if (City.id[j * City.CW + i] === r) {
      x += i;
      y += j;
      n++;
    }
    return n ? [x / n / City.CW, y / n / City.CH] : [0.5, 0.5];
  },
  /* 画。al(i) 说第 i 小格有多亮；b 是只重画的那一块 */
  mk: null,
  tm: null,
  paint(cv, al, b) {
    if (!City.ok) return;
    const g = cv.getContext("2d"), w = cv.width, h = cv.height, W = City.CW, H = City.CH, k = City.mk || (City.mk = document.createElement("canvas")), t = City.tm || (City.tm = document.createElement("canvas"));
    if (k.width !== W) {
      k.width = W;
      k.height = H;
    }
    const [x0, y0, x1, y1] = b ? [Math.max(0, b[0] - 32), Math.max(0, b[1] - 2), Math.min(W, b[2] + 33), Math.min(H, b[3] + 3)] : [0, 0, W, H], kg = k.getContext("2d"), d = kg.createImageData(W, H), D = d.data;
    let any = false;
    for (let i = 0; i < City.id.length; i++) {
      const a = al(City.id[i], i);
      if (a > 0) {
        D[i * 4 + 3] = a * 255;
        any = true;
      }
    }
    if (any) City.soft_(D);
    kg.putImageData(d, 0, 0);
    const X = x0 / W * w | 0, Y = y0 / H * h | 0, Z = Math.ceil(x1 / W * w) - X, Q = Math.ceil(y1 / H * h) - Y, sx = City.W / w, sy = City.H / h;
    g.save();
    g.beginPath();
    g.rect(X, Y, Z, Q);
    g.clip();
    g.clearRect(X, Y, Z, Q);
    g.drawImage(City.dark, X * sx, Y * sy, Z * sx, Q * sy, X, Y, Z, Q);
    if (any) {
      if (t.width < Z || t.height < Q) {
        t.width = Math.max(t.width, Z);
        t.height = Math.max(t.height, Q);
      }
      const q = t.getContext("2d");
      q.globalCompositeOperation = "source-over";
      q.clearRect(0, 0, Z, Q);
      q.drawImage(City.lite, X * sx, Y * sy, Z * sx, Q * sy, 0, 0, Z, Q);
      q.globalCompositeOperation = "destination-in";
      q.imageSmoothingEnabled = true;
      q.drawImage(k, X / w * W, Y / h * H, Z / w * W, Q / h * H, 0, 0, Z, Q);
      g.drawImage(t, 0, 0, Z, Q, X, Y, Z, Q);
    }
    g.restore();
  },
  // 水里的倒影左右化开，亮的和暗的中间没有一条直直的边
  soft_(D) {
    const W = City.CW, H = City.CH, a = new Float32Array(W), b = new Float32Array(W);
    for (let y = Math.round(H * City.WL) + 1, y0 = y; y < H; y++) {
      const R = Math.min(15, 2 + ((y - y0) * 0.9 | 0));
      for (let x = 0; x < W; x++) a[x] = D[(y * W + x) * 4 + 3];
      for (let n = 0; n < 2; n++) {
        let s = 0;
        for (let x = -R; x <= R; x++) s += a[clamp(x, 0, W - 1)];
        for (let x = 0; x < W; x++) {
          b[x] = s / (2 * R + 1);
          s += a[Math.min(W - 1, x + R + 1)] - a[Math.max(0, x - R)];
        }
        a.set(b);
      }
      for (let x = 0; x < W; x++) D[(y * W + x) * 4 + 3] = a[x];
    }
  },
  show(cv, set) {
    City.paint(cv, (r) => set.has(r) ? 1 : 0);
  },
  // 星星：画一次就行，按屏幕的清晰度画，不会糊
  stars(cv, w, h, horizon) {
    const q = Math.min(2, window.devicePixelRatio || 1);
    cv.width = w * q;
    cv.height = h * q;
    const g = cv.getContext("2d");
    let s = 7;
    const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    g.scale(q, q);
    const n = Math.round(w * horizon / 2600);
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = Math.pow(r(), 1.25) * horizon, b = r(), a = (0.25 + 0.75 * r()) * (1 - 0.8 * Math.pow(y / horizon, 3)), R = b > 0.985 ? 1.5 : b > 0.9 ? 0.95 : 0.55;
      g.globalAlpha = a;
      g.fillStyle = r() < 0.3 ? "#ffe3b8" : r() < 0.5 ? "#bcd0ff" : "#ffffff";
      g.beginPath();
      g.arc(x, y, R, 0, 7);
      g.fill();
      if (b > 0.985) {
        g.globalAlpha = a * 0.13;
        g.beginPath();
        g.arc(x, y, 5, 0, 7);
        g.fill();
      }
    }
  }
};
const Title = {
  on: false,
  ready: false,
  w: 0,
  h: 0,
  raf: 0,
  last: 0,
  t: 0,
  P: [],
  fr: 0,
  // 站在右边的怪兽：横屏的位置（左、底、高，都按屏幕算），竖屏的位置，前后
  GANG: [["bobo", 0.735, 0.43, 0.27, 0.8, 0.53, 0.15, 1], ["hong", 0.915, 0.585, 0.265, 0.97, 0.63, 0.12, 1], ["dong", 0.645, 0.69, 0.265, 0.6, 0.655, 0.125, 2], ["bao", 0.93, 0.8, 0.33, 0.93, 0.735, 0.15, 3], ["wala", 0.785, 0.835, 0.49, 0.775, 0.775, 0.235, 4]],
  AS: { wala: 921 / 925, dong: 800 / 621, hong: 744 / 453, bobo: 666 / 711, bao: 437 / 659, gun: 721 / 614, jia: 820 / 489, ka: 671 / 719, pot: 379 / 572, pud: 457 / 521, ali: 448 / 449, xue: 1.0854, tuo: 1.2368, lei: 1.0618, ling: 1.1815, fang: 0.8802, dang: 1.152, hero: 1272 / 1190 },
  build() {
    if (Title.el) return;
    const v = Title.el = $("tv"), add = (t, c, p = v) => {
      const e = document.createElement(t);
      if (c) e.className = c;
      p.appendChild(e);
      return e;
    };
    Title.sk = add("i", "tsky");
    Title.st = add("canvas");
    Title.tw = add("div", "ttw");
    for (let i = 0; i < 12; i++) {
      const s = add("i", "", Title.tw);
      s.style.left = 4 + i * 37 % 93 + "%";
      s.style.top = 3 + i * 23 % 40 + "%";
      s.style.animationDelay = -i * 0.7 + "s";
    }
    Title.mn = add("img", "tmn");
    Title.mn.src = "t/moon.webp";
    Title.hz = add("i", "thz");
    Title.wa = add("i", "twa");
    Title.ct = add("canvas", "tct");
    add("i", "tvg");
    Title.gg = Title.GANG.map((g, i) => {
      const d = add("div", "tm m" + i), l = add("i", "tgl", d), im = add("img", "", d);
      im.src = "t/".concat(g[0], ".webp");
      im.alt = "";
      im.draggable = false;
      d.g = g;
      d.style.zIndex = g[7];
      return d;
    });
    Title.hr = add("div", "thr");
    add("i", "tgl", Title.hr);
    const h = add("img", "", Title.hr);
    Suit.big(h, Suit.now());
    h.alt = "";
    h.draggable = false;
    Title.fx = add("canvas", "tfx");
  },
  // 图都到齐了才亮出来，不让孩子看见一块一块往外蹦
  async load() {
    const w = (n, a) => City.img(n).catch(() => null);
    const ok = await Promise.all([City.load(), ...["sky.webp", "moon.webp", Suit.file(Suit.now()), ...Title.GANG.map((g) => g[0] + ".webp")].map(w)]);
    const l = new Image();
    await new Promise((r) => {
      l.onload = l.onerror = r;
      l.src = "logo.webp";
    });
    return ok[0];
  },
  put(e, x, y, w, h) {
    e.style.left = x.toFixed(1) + "px";
    e.style.top = y.toFixed(1) + "px";
    e.style.width = w.toFixed(1) + "px";
    e.style.height = h.toFixed(1) + "px";
  },
  size() {
    const v = Title.el, W = v.clientWidth, H = v.clientHeight;
    if (!W || !H) return;
    const P = W < H, q = Math.min(2, window.devicePixelRatio || 1);
    Title.w = W;
    Title.h = H;
    Title.pt = P;
    const hz = H * (P ? 0.64 : 0.715), cw = P ? Math.max(W * 1.95, H * 1.1) : Math.max(W * 1.12, H * 1.62), ch = cw * City.H / City.W, cx = (W - cw) * 0.5, cy = hz - ch * City.WL;
    Title.box = [cx, cy, cw, ch];
    Title.sk.style.height = Math.ceil(hz * 1.02) + "px";
    City.stars(Title.st, W, H, hz);
    Title.put(Title.st, 0, 0, W, H);
    const c = Title.ct, pw = Math.min(City.W, Math.round(cw * q));
    if (c.width !== pw) {
      c.width = pw;
      c.height = Math.round(pw * City.H / City.W);
      Title.lit = null;
    }
    Title.put(c, cx, cy, cw, ch);
    Title.put(Title.wa, 0, cy + ch * 0.8, W, Math.max(0, H - cy - ch * 0.8 + 4));
    Title.put(Title.hz, 0, hz - H * 0.42, W, H * 0.44);
    const m = P ? H * 0.27 : H * 0.46;
    Title.put(Title.mn, P ? W * 0.3 - m / 2 : W * 0.185 - m / 2, P ? H * 0.335 - m * 0.3 : H * 0.085, m, m);
    for (const d of Title.gg) {
      const g = d.g, h = H * (P ? g[6] : g[3]) * (P ? 1 : Math.min(1, W / H / 1.5)), w = h * Title.AS[g[0]];
      Title.put(d, W * (P ? g[4] : g[1]) - w / 2, H * (P ? g[5] : g[2]) - h, w, h);
    }
    const hh = P ? H * 0.37 : Math.min(H * 0.6, W * 0.41), hw = hh * Title.AS.hero;
    Title.put(Title.hr, P ? W * 0.225 - hw * 0.5 : W * 0.15 - hw * 0.5, P ? H * 0.395 : H * 0.342, hw, hh);
    Title.fx.width = W;
    Title.fx.height = H;
    Title.put(Title.fx, 0, 0, W, H);
    Title.city();
  },
  // 亮了几片
  city() {
    const s = City.lit(), k = [...s].join();
    if (Title.lit !== k) {
      Title.lit = k;
      City.show(Title.ct, s);
    }
    const n = City.count();
    Title.hz.style.opacity = 0.25 + 0.75 * n / City.N;
    $("tct").textContent = Save.d.tale > 2 ? "灯 ".concat(n, " / ").concat(City.N, " · 星星 ").concat(Sky9.count(), " / ").concat(City.N, " · 彩虹 ").concat(Arc.count(), " / ").concat(City.N) : Save.d.tale > 1 ? "亮了 ".concat(n, " / ").concat(City.N, " 片灯 · 回来了 ").concat(Sky9.count(), " / ").concat(City.N, " 颗星星") : "星星城的灯，亮了 ".concat(n, " / ").concat(City.N, " 片");
  },
  // 标题上那圈小灯泡在图里的位置（画标题的时候一起算出来的）
  LP: [0.1326, 0.9667, 0.1903, 0.9508, 0.2479, 0.9374, 0.3056, 0.9264, 0.3632, 0.9179, 0.4208, 0.9118, 0.4784, 0.9081, 0.5361, 0.907, 0.5938, 0.9082, 0.6515, 0.912, 0.7092, 0.9181, 0.767, 0.9268, 0.8248, 0.9379, 0.8827, 0.9514, 0.9406, 0.9675, 0.1088, 0.7461, 0.1698, 0.7293, 0.2308, 0.715, 0.2918, 0.7034, 0.3528, 0.6943, 0.4139, 0.6879, 0.4749, 0.684, 0.5361, 0.6827, 0.5972, 0.684, 0.6583, 0.6879, 0.7195, 0.6944, 0.7807, 0.7035, 0.842, 0.7152, 0.9032, 0.7294, 0.9645, 0.7463],
  glow(c) {
    const k = "g" + c, G = Title;
    if (G[k]) return G[k];
    const e = document.createElement("canvas");
    e.width = e.height = 64;
    const g = e.getContext("2d"), a = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    a.addColorStop(0, "rgba(".concat(c, ",1)"));
    a.addColorStop(0.18, "rgba(".concat(c, ",.75)"));
    a.addColorStop(0.45, "rgba(".concat(c, ",.20)"));
    a.addColorStop(1, "rgba(".concat(c, ",0)"));
    g.fillStyle = a;
    g.fillRect(0, 0, 64, 64);
    return G[k] = e;
  },
  spark() {
    if (Title.sp) return Title.sp;
    const e = document.createElement("canvas");
    e.width = e.height = 48;
    const g = e.getContext("2d");
    g.translate(24, 24);
    g.fillStyle = "#fffbe0";
    for (let i = 0; i < 2; i++) {
      g.rotate(i * Math.PI / 2);
      g.beginPath();
      g.moveTo(0, -23);
      g.quadraticCurveTo(1.8, -1.8, 23, 0);
      g.quadraticCurveTo(1.8, 1.8, 0, 23);
      g.quadraticCurveTo(-1.8, 1.8, -23, 0);
      g.quadraticCurveTo(-1.8, -1.8, 0, -23);
      g.fill();
    }
    return Title.sp = e;
  },
  step(now) {
    Title.raf = 0;
    if (!Title.on) return;
    Title.raf = requestAnimationFrame(Title.step);
    if (document.hidden || now - Title.last < 30) return;
    const dt = Math.min(0.06, (now - Title.last) / 1e3);
    Title.last = now;
    const t = Title.t += dt, g = Title.fx.getContext("2d"), W = Title.w, H = Title.h, P = Title.pt;
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    const lg = document.querySelector("#title .logo").getBoundingClientRect(), wm = Title.glow("255,190,90"), R = lg.width * 0.017;
    for (let i = 0; i < 30; i++) {
      const x = Title.LP[i * 2], y = Title.LP[i * 2 + 1], a = 0.3 + 0.55 * Math.max(0, Math.sin(t * 2.6 + (i % 15 + (i > 14 ? 0 : 1)) * 1.5708));
      g.globalAlpha = a;
      g.drawImage(wm, lg.left + x * lg.width - R, lg.top + y * lg.height - R, R * 2, R * 2);
    }
    if (Title.P.length < 26 && Math.random() < dt * 9) {
      const k = Math.random(), h = Title.hr.getBoundingClientRect();
      if (k < 0.55) Title.P.push({ k: 1, x: h.left + h.width * rand(0.02, 0.4), y: h.top + h.height * rand(0.3, 0.62), vx: -rand(20, 60), vy: rand(6, 34), s: rand(5, 13) * H / 800, l: rand(0.8, 1.6), t: 0 });
      else {
        const d = pick(Title.gg).getBoundingClientRect();
        Title.P.push({ k: 0, x: d.left + d.width * rand(0.2, 0.9), y: d.top + d.height * rand(0.3, 0.9), vx: rand(-8, 8), vy: -rand(14, 34), s: rand(5, 11) * H / 800, l: rand(2, 4), t: 0 });
      }
    }
    const sp = Title.spark(), em = Title.glow("255,206,120");
    for (const p of Title.P) {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const u = p.t / p.l, a = Math.sin(Math.min(1, u) * Math.PI);
      g.globalAlpha = a * (p.k ? 0.95 : 0.55);
      const s = p.s * (p.k ? 0.6 + 0.4 * a : 1);
      g.drawImage(p.k ? sp : em, p.x - s, p.y - s, s * 2, s * 2);
    }
    Title.P = Title.P.filter((p) => p.t < p.l);
    const f = t % 9 / 1.1;
    if (f < 1) {
      const x = W * (0.42 + 0.3 * ((t / 9 | 0) * 0.37 % 1)) + f * W * 0.2, y = H * 0.05 + f * H * 0.13, a = Math.sin(f * Math.PI), q = g.createLinearGradient(x, y, x - W * 0.09, y - H * 0.06);
      q.addColorStop(0, "rgba(255,255,255,".concat(0.85 * a, ")"));
      q.addColorStop(1, "rgba(180,200,255,0)");
      g.globalAlpha = 1;
      g.strokeStyle = q;
      g.lineWidth = Math.max(1.4, H * 24e-4);
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - W * 0.09, y - H * 0.06);
      g.stroke();
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
  },
  show() {
    Title.build();
    Title.on = true;
    Title.el.hidden = false;
    Title.size();
    $("title").classList.add("go");
    if (!Title.raf) Title.raf = requestAnimationFrame(Title.step);
  },
  hide() {
    Title.on = false;
    if (Title.raf) cancelAnimationFrame(Title.raf);
    Title.raf = 0;
  }
};
addEventListener("resize", () => {
  if (Title.on) {
    Title.size();
    setTimeout(() => Title.on && Title.size(), 120);
  }
});
