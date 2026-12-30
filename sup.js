"use strict";
const Sup = {
  el: (w, t) => w === "ma" ? "s" : tagOf(w, t) || "s",
  /* 一个有材质的大字：火是烧起来的，水有波纹，石头有裂缝 */
  art(t, e, H = 460) {
    const c = document.createElement("canvas"), x = c.getContext("2d"), zh = /[\u4e00-\u9fff]/.test(t), f = "900 ".concat(H * 0.7, "px ").concat(zh ? zhFont(t) : '"GameLatin","GameHan"', ",sans-serif"), V = VXC[e], S = VXS[e], rgb = (a) => "rgb(".concat(a.map((v) => Math.round(clamp(v) * 255)).join(","), ")"), mixa = (a, b, k2) => a.map((v, i) => lerp(v, b[i], k2));
    x.font = f;
    const w = x.measureText(t).width;
    c.width = Math.ceil(w + H * 0.42);
    c.height = H;
    const X = c.width / 2, Y = H / 2 - H * 0.01, set = () => {
      x.font = f;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineJoin = "round";
    };
    set();
    const deep = mixa(S[0], [0.04, 0.02, 0.16], 0.45);
    x.lineWidth = H * 0.15;
    for (let i = 12; i >= 0; i--) {
      x.strokeStyle = rgb(mixa(deep, S[1], 0.1 + 0.25 * (12 - i) / 12));
      x.strokeText(t, X, Y + i * H * 42e-4);
    }
    x.strokeStyle = "#fffaf0";
    x.lineWidth = H * 0.085;
    x.strokeText(t, X, Y);
    const k = document.createElement("canvas");
    k.width = c.width;
    k.height = H;
    const g = k.getContext("2d");
    g.font = f;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineJoin = "round";
    g.lineWidth = H * (thin(t) ? 3e-3 : zh ? 0.01 : 0.018);
    const q = g.createLinearGradient(0, Y - H * 0.33, 0, Y + H * 0.33), body = { h: [[1, 0.84, 0.26], [1, 0.5, 0.06], [0.86, 0.1, 0.04]], w: [[0.36, 0.84, 1], [0.1, 0.54, 1], [0.05, 0.2, 0.78]], k: [[1, 0.82, 0.5], [0.84, 0.54, 0.3], [0.46, 0.26, 0.2]], a: [[0.44, 0.95, 0.84], [0.12, 0.76, 0.73], [0.03, 0.46, 0.58]], f: [[1, 0.84, 0.3], [1, 0.43, 0.58], [0.86, 0.16, 0.56]], s: [[1, 0.88, 0.3], [1, 0.68, 0.08], [0.95, 0.42, 0.06]] }[e];
    body.forEach((b, i) => q.addColorStop(i / 2, rgb(b)));
    g.fillStyle = g.strokeStyle = q;
    g.fillText(t, X, Y);
    g.strokeText(t, X, Y);
    g.globalCompositeOperation = "source-atop";
    const r = rng(hashT(t) + 3), W_ = c.width;
    if (e === "h") for (let i = 0; i < 26; i++) {
      const a = r() * W_, b = Y + H * (0.4 - r() * 0.16), h = H * (0.2 + r() * 0.46), z = H * (0.03 + r() * 0.05);
      g.fillStyle = thin(t) ? i % 3 ? "rgba(255,214,70,.30)" : "rgba(255,240,150,.26)" : i % 3 ? "rgba(255,214,70,.50)" : "rgba(255,250,190,.60)";
      g.beginPath();
      g.moveTo(a - z, b);
      g.quadraticCurveTo(a - z * 1.3, b - h * 0.5, a + z * (r() - 0.5) * 2, b - h);
      g.quadraticCurveTo(a + z * 1.2, b - h * 0.45, a + z, b);
      g.fill();
    }
    if (e === "w") for (let i = 0; i < 9; i++) {
      const y = Y - H * 0.3 + i * H * 0.078, p = r() * 6;
      g.strokeStyle = i % 2 ? "rgba(255,255,255,.42)" : "rgba(190,240,255,.55)";
      g.lineWidth = H * (0.01 + r() * 0.012);
      g.beginPath();
      for (let u = 0; u <= W_; u += 8) g.lineTo(u, y + Math.sin(u / H * 13 + p) * H * 0.016);
      g.stroke();
    }
    if (e === "k") for (let i = 0; i < 9; i++) {
      let a = r() * W_, b = Y + (r() - 0.5) * H * 0.6, d = r() * 6.28;
      g.strokeStyle = "rgba(70,30,20,.55)";
      g.lineWidth = H * 0.012;
      g.beginPath();
      g.moveTo(a, b);
      for (let j = 0; j < 5; j++) {
        d += (r() - 0.5) * 1.5;
        a += Math.cos(d) * H * 0.06;
        b += Math.sin(d) * H * 0.06;
        g.lineTo(a, b);
      }
      g.stroke();
      g.strokeStyle = "rgba(255,245,215,.55)";
      g.lineWidth = H * 5e-3;
      g.translate(H * 8e-3, H * 8e-3);
      g.stroke();
      g.setTransform(1, 0, 0, 1, 0, 0);
    }
    if (e === "a") for (let i = 0; i < 12; i++) {
      const y = Y - H * 0.32 + r() * H * 0.64, a = r() * W_ - H * 0.2;
      g.strokeStyle = "rgba(255,255,255,.50)";
      g.lineWidth = H * (8e-3 + r() * 0.014);
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(a, y);
      g.quadraticCurveTo(a + H * 0.22, y - H * 0.05, a + H * (0.3 + r() * 0.3), y + H * 0.01);
      g.stroke();
    }
    if (e === "f" || e === "s") for (let i = 0; i < 26; i++) {
      const a = r() * W_, b = Y + (r() - 0.5) * H * 0.66, z = H * (0.012 + r() * 0.024);
      g.fillStyle = "rgba(255,255,255,.60)";
      g.beginPath();
      if (e === "f") g.arc(a, b, z, 0, 7);
      else for (let j = 0; j < 10; j++) {
        const v = -Math.PI / 2 + j * Math.PI / 5, u = j % 2 ? z * 0.62 : z * 1.45;
        g.lineTo(a + Math.cos(v) * u, b + Math.sin(v) * u);
      }
      g.fill();
    }
    const hl = g.createLinearGradient(0, Y - H * 0.36, 0, Y + H * 0.02);
    hl.addColorStop(0, "rgba(255,255,255,".concat(zh ? 0.22 : 0.62, ")"));
    hl.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = hl;
    g.fillRect(0, 0, W_, Y + H * 0.02);
    g.globalCompositeOperation = "source-over";
    x.drawImage(k, 0, 0);
    return c;
  },
  // 念的是什么，写的就是什么
  txt: (w, t) => w === "ma" ? isN(t) ? "×" + val(t) : kind(t) === "clk" ? clkT(t) : null : t,
  tex: (w, t, e) => Pic.art("S".concat(e, ":").concat(t), () => Sup.art(Sup.txt(w, t) || "", e, 340)),
  async item(w, t, e, p) {
    const n = Sup.txt(w, t), pic = w === "ma" ? isGear(t) ? await Pic.tex(ammoOf(t)[2]) : null : picOf(w, t) !== "say" ? await Pic.tex(picOf(w, t)) : null;
    const tex = pic || (n ? Sup.tex(w, t, e) : await maTex(t));
    const q = Stk.add(tex, { p, s: 0.01, nosh: 1 });
    if (!pic && n) q.w = tex.asp;
    q.tx = !pic;
    return q;
  },
  // tx：上面是字，转的时候不能转到背面（会变成反字）
  say: (w, t) => say(w === "zh" ? "c" + t : w === "en" ? "c_" + t : kind(t) === "num" ? "n" + t : "x" + t),
  env0: null,
  // 人物身上的光也跟着变色
  light(e, on) {
    const v = E.env;
    if (on) {
      if (!Sup.env0) Sup.env0 = { eh: v.eh, es: v.es, eg: v.eg, Bc: v.Bc, B: v.B };
      const S = VXS[e];
      v.eh = S[1].map((x) => x * 1.25 + 0.1);
      v.es = S[1].map((x, i) => x * 0.5 + S[0][i]);
      v.eg = S[1].map((x) => x * 0.75);
      v.Bc = S[2].map((x) => x * 3);
      v.B = norm3([0.42, 0.1, -0.86]);
    } else if (Sup.env0) {
      Object.assign(v, Sup.env0);
      Sup.env0 = null;
    }
  },
  // 大招中途离开时，把东西都收好
  clean() {
    VX.clear();
    Sup.light("s", false);
    document.querySelectorAll(".cut,.stamp").forEach((x) => x.remove());
    G.ts = 1;
    if (G.mon) {
      G.mon.dizzy = 0;
    }
  },
  /* ---------- 特写：斜着切开的一条，星甲侠和大字冲出来 ---------- */
  async cut(w, t, e) {
    const S = VXS[e], rgb = (a, k = 1) => "rgba(".concat(a.map((v) => Math.round(v * 255)).join(","), ",").concat(k, ")"), P = E.asp < 1, b = el("div", "cut" + (P ? " up" : "")), hero = el("img", "ch"), word = el("div", "cw"), up = el("i", "eg"), lo = el("i", "eg"), n = Sup.txt(w, t);
    b.style.background = "linear-gradient(100deg,".concat(rgb(S[0]), " 0%,").concat(rgb(S[1]), " 46%,").concat(rgb(S[2]), " 72%,").concat(rgb(S[1]), " 100%)");
    Suit.im(hero, "cut_" + e);
    if (Suit.k) hero.classList.add("su");
    hero.alt = "";
    for (let i = 0; i < 15; i++) {
      const l = el("i", "cl");
      l.style.top = (i * 6.9 + i * 37 % 5) % 100 + "%";
      l.style.height = 0.5 + i * 7 % 5 * 0.42 + "%";
      l.style.width = 26 + i * 13 % 40 + "%";
      l.style.background = "linear-gradient(90deg,".concat(rgb(S[2], 0), ",").concat(rgb(S[2], 0.9), ")");
      l.style.animationDuration = 0.34 + i * 11 % 7 * 0.06 + "s";
      l.style.animationDelay = -(i * 0.083) + "s";
      b.append(l);
    }
    if (n) {
      const c = Sup.art(n, e, 520);
      c.className = "cc";
      if (c.width > c.height * 1.25) word.classList.add("wd");
      word.append(c);
    } else word.append(aEl(t));
    const pn = w === "ma" ? isGear(t) ? ammoOf(t)[2] : null : picOf(w, t);
    if (pn && pn !== "say") word.append(picEl(pn, "cp"));
    if (pn && w === "ma") word.classList.add("gr");
    up.style.background = lo.style.background = "linear-gradient(90deg,#fff,".concat(rgb(S[2]), ",#fff)");
    b.append(word, hero, up, lo);
    document.body.append(b);
    const tilt = P ? 0.055 : 0.1, box = (k) => {
      const h = k < 1 ? 0.29 * k : lerp(0.29, 0.78, k - 1), m = P ? 0.42 : 0.47, a = m - h + tilt / 2, c = m - h - tilt / 2, d = m + h - tilt / 2, f = m + h + tilt / 2, z = (v) => (v * 100).toFixed(2) + "%";
      b.style.clipPath = b.style.webkitClipPath = "polygon(0 ".concat(z(a), ",100% ").concat(z(c), ",100% ").concat(z(d), ",0 ").concat(z(f), ")");
      const an = Math.atan2(-tilt * innerHeight, innerWidth);
      up.style.transform = "translate(-50%,-50%) translateY(".concat(((a + c) / 2 - 0.5) * innerHeight, "px) rotate(").concat(an, "rad)");
      lo.style.transform = "translate(-50%,-50%) translateY(".concat(((d + f) / 2 - 0.5) * innerHeight, "px) rotate(").concat(an, "rad)");
    };
    box(0);
    const put = (h, z, u, v) => {
      hero.style.transform = "translate(".concat(h, "%,").concat(v || 0, "%)");
      word.style.transform = "translate(-50%,-50%) translateX(".concat(u, "vw) scale(").concat(z, ")");
    };
    put(-70, 3, 0);
    word.style.opacity = 0;
    if (!Snd.play("cutin", 1)) {
      Snd.play("swish", 1, 0.7);
      Snd.play("big", 0.75, 1.25, 0.3);
    }
    await G.tween(0.17, (k) => {
      box(k);
      put(lerp(-70, 2, k), 3, 0);
    }, "out");
    Sup.say(w, t);
    Snd.play("h_yaa", 0.8, 1, 0.1);
    await G.tween(0.15, (k) => {
      word.style.opacity = Math.min(1, k * 3);
      put(lerp(2, 4, k), lerp(3, 0.94, k), 0);
    }, "in");
    b.classList.add("jolt");
    await G.tween(0.1, (k) => put(4 + k, lerp(0.94, 1.03, k), 0), "out");
    await G.tween(0.86, (k) => put(5 + 5 * k, lerp(1.03, 1.1, k), 1.6 * k), "lin");
    Snd.play("swish", 0.9, 1.1);
    await G.tween(0.13, (k) => box(1 + k), "in");
    return b;
  },
  // 打中时砸下来的大字
  stamp(e, big) {
    const en = G.sub === "en", b = el("div", "stamp" + (big ? "" : " s")), c = Sup.art("大招！", e, 400), u = el("span", "", "强化成功");
    b.append(c, u);
    const S = VXS[e];
    u.style.background = "rgb(".concat(S[0].map((v) => v * 255 | 0).join(","), ")");
    $("play").append(b);
    let r = -0.09;
    const put = (s, a, y = 0) => {
      b.style.transform = "translate(-50%,-50%) translateY(".concat(y, "vh) rotate(").concat(r, "rad) scale(").concat(s, ")");
      b.style.opacity = a;
    };
    put(3, 0);
    (async () => {
      await G.tween(0.13, (k) => put(lerp(3.2, 0.92, k), Math.min(1, k * 2)), "in");
      Cam.shake(big ? 1 : 0.6);
      await G.tween(0.09, (k) => put(lerp(0.92, 1.05, k), 1), "out");
      await G.tween(0.1, (k) => put(lerp(1.05, 1, k), 1));
      await G.wait(big ? 0.85 : 0.5);
      await G.tween(0.22, (k) => put(1 + k * 0.12, 1 - k, -3 * k), "in");
      b.remove();
    })();
  },
  /* ---------- 蓄力：脚下的圈、身上的火、吸进来的光 ---------- */
  aura(e, d, big = 1) {
    const h = G.hero, x = h.pos[0], z = h.pos[2];
    VX.add("circle", { flat: 1, p: [x, 0.04, z], s: 0.3, s2: 2.6 * big, life: d, pal: e, vr: 1.1, glow: 1.15, es: (k) => Math.min(1, k * 4), fade: (k) => Math.min(1, k * 10) * Math.min(1, (1 - k) * 6) });
    VX.add("glow", { flat: 1, p: [x, 0.035, z], s: 3.2 * big, life: d, pal: e, a: 0.75 });
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * 6.283, r = 1.05, back = Math.sin(a) < 0.1;
      VX.add("fire", { p: [x + Math.cos(a) * r, 0.02, z + Math.sin(a) * r * 0.8], s: 0.4, s2: rand(1, 1.5) * big, life: d, loop: 32, ph: i * 7.3, pal: e, an: 0.82, smoke: 0.35, glow: back ? 1 : 0.55, a: back ? 1 : 0.42, asp: i % 2 ? 1.1 : -1.1, z: back ? -0.4 : 0.2, t: -0.03 * i, es: (k) => Math.min(1, k * 5) });
    }
    for (let i = 0; i < 3; i++) VX.rib({ life: d, pal: e, wet: e === "w" ? 1 : 0, sd: i * 2.1, a: 1, k: 1, sp: 1.6, w: (u) => 0.24 * Math.sin(u * Math.PI) * big, f: (u, s) => {
      const y = u * 3.5, a = u * 5.2 + s * 5 + i * 2.094, r = 1.28 - 0.3 * u;
      return [x + Math.cos(a) * r, 0.12 + y, z + Math.sin(a) * r];
    } });
  },
  // 从四面八方吸进来
  suck(e, at, d, n = 26) {
    const c = VXC[e];
    for (let i = 0; i < n; i++) {
      const a = rand(6.283), r = rand(2.6, 5), p = at(), s = [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * 0.8, p[2] + rand(-1, 1.6)];
      E.spawn({ p: s, life: 0.42, t: -rand(d), img: pick([0, 1, 5]), s: rand(0.07, 0.16), c: pick([c[3], c[4], c[1]]), a: 0.95, fade: (k) => Math.min(1, k * 5), fn: (q, dt) => {
        const g = at(), k = 1 - Math.exp(-dt * (4 + q.t * 26));
        q.v = [0, 1, 2].map((j) => (g[j] - q.p[j]) * 3);
        for (let j = 0; j < 3; j++) q.p[j] = lerp(q.p[j], g[j], k);
      } });
    }
  },
  /* ---------- 炸开 ---------- */
  burst(p, e, B = 1) {
    const s = B, soft = E.soft;
    VX.add("glow", { p, s: 0.5 * s, s2: 5.2 * s, life: 0.42, pal: e, z: 0.5, a: soft ? 0.7 : 1 });
    VX.add("glint", { p, s: 1.2 * s, s2: 4.4 * s, life: 0.34, pal: e, z: 1.6, rot: 0.4 });
    VX.add("rays", { p, s: 1.3 * s, s2: 5.6 * s, life: 0.46, pal: e, z: 0.9, rot: rand(6), glow: 1.2 });
    VX.add("wave", { p, s: 0.3, s2: 6.2 * s, life: 0.55, pal: e, z: 0.6 });
    VX.add("wave", { p, s: 0.2, s2: 4.4 * s, life: 0.6, t: -0.1, pal: e, z: 0.6, a: 0.7 });
    const W_ = e === "w";
    if (!W_) VX.add("boom", { p: [p[0], p[1] + 0.15 * s, p[2]], s: 2.3 * s, s2: 3.1 * s, life: 1.55, pal: e, z: 0.35 });
    for (let i = 0; i < (W_ ? 4 : 6); i++) {
      const a = i / 6 * 6.283 + rand(-0.3, 0.3), r = rand(0.9, 1.5) * s;
      VX.add("boom", { p: [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * 0.75, p[2] + rand(-0.5, 0.7)], v: [Math.cos(a) * 1.7, Math.sin(a) * 1.2 + 0.3, 0], drag: 2.4, s: rand(0.75, 1.2) * s, s2: rand(1.25, 1.7) * s, life: rand(1, 1.5), t: -0.03 - i * 0.035, pal: e, rot: rand(-0.7, 0.7), asp: i % 2 ? 1 : -1, z: W_ ? -0.3 : i % 3 ? 0.3 : 1, a: W_ ? 0.7 : 1 });
    }
    VX.add("wave", { flat: 1, p: [p[0], 0.05, p[2]], s: 0.4, s2: 7.4 * s, life: 0.75, pal: e });
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * 6.283;
      VX.add("boom", { p: [p[0] + Math.cos(a) * 0.8, 0.28, p[2] + Math.sin(a) * 0.7], v: [Math.cos(a) * 5.2 * s, 0.25, Math.sin(a) * 4 * s], drag: 3, s: 0.5 * s, s2: 1.05 * s, life: rand(0.8, 1.15), t: -0.05, pal: e === "w" ? "w" : e === "s" ? "s" : "k", glow: 0.15, a: 0.8, rot: rand(6), fr: (k) => 0.3 + 0.7 * k });
    }
    const c = VXC[e];
    for (let i = 0; i < 44; i++) E.spawn({ p: [...p], v: FX.dir(rand(4, 12) * s, 2), dir: true, dl: 0.2, img: 5, s: rand(0.05, 0.11), life: rand(0.4, 0.95), c: pick([c[3], c[4], c[2]]), g: 7, drag: 1.7 });
    FX.light(p, c[3].map((v) => v * 3.2), 0.9, 0.05);
    Cam.shake(1.9 * s);
    if (!soft) UI.white(0.32 * s, 0.22);
  },
  boom(e, r) {
    if (!Snd.play("bang" + e, 1, r)) {
      Snd.play("ko", 1, r);
      Snd.play("big", 1, 0.8 * r);
    }
  },
  // 一下子停住，再放出来
  async stop(d = 0.13) {
    G.ts = 0.03;
    await G.wait(d * 0.03);
    G.ts = 1;
  },
  /* ---------- 飞过去：学的东西领头，后面拖着火、水、风 ---------- */
  async fly(q, e, path, dur, o = {}) {
    const N = 40, H = Array.from({ length: N }, () => [...q.p]), big = o.big ? 1 : 0.72, at = (u) => {
      const z = clamp(u, 0, 1) * (N - 1), i = Math.min(N - 2, z | 0), k = z - i, a = H[i], b = H[i + 1];
      return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    }, life = dur + 0.5, R = [], al = (u) => {
      const v = 1 - Math.min(1, n / (N - 1));
      return smooth(v, v + 0.06 + 0.34 * (1 - v), u);
    };
    let n = 0;
    const nr = e === "w" ? 3 : 4;
    for (let i = 0; i < nr; i++) R.push(VX.rib({ n: 34, al, life, pal: e === "s" && i === 1 ? "f" : e, wet: e === "w" ? 1 : 0, head: 1, sd: i * 1.7, k: 1.8, sp: 2.2, a: 1, w: (u) => (e === "w" ? 0.5 : 0.42) * big * Math.pow(u, 0.6) * (i ? 0.72 : 1.15), f: (u, s) => {
      const p = at(u), a = u * 11 - s * 17 + i * 6.283 / (nr - 1), r = i ? (0.16 + 0.42 * (1 - u)) * big * 1.4 : 0;
      return [p[0], p[1] + Math.cos(a) * r, p[2] + Math.sin(a) * r];
    }, fade: (k) => Math.min(1, k * 12) * Math.min(1, (1 - k) * 4.5) }));
    const T = [];
    if (e === "h" || e === "s" || e === "k") for (let i = 0; i < 3; i++) T.push(VX.add("fire", { p: q.p, s: (1.75 - i * 0.3) * big, life, loop: 34, ph: i * 11, pal: e, an: 0.72, asp: i % 2 ? 1.35 : -1.35, smoke: 0.4, z: 0.1 * i, fade: (k) => Math.min(1, k * 9) * Math.min(1, (1 - k) * 4) }));
    const halo = VX.add("glow", { p: q.p, s: 1.9 * big, life, pal: e, a: 0.85, z: -0.3 }), c = VXC[e];
    let last = [...q.p];
    await G.tween(dur, (k) => {
      const p = path(k);
      q.p = p;
      for (let i = 0; i < N - 1; i++) H[i] = H[i + 1];
      H[N - 1] = [...p];
      const d = [last[0] - p[0], last[1] - p[1], last[2] - p[2]];
      if (Math.hypot(...d) > 0.01) {
        T.forEach((z) => {
          z.dir = d;
        });
        last = [...p];
      }
      T.concat(halo).forEach((z) => {
        z.p = [...p];
      });
      q.r[2] = o.spin && !q.tx ? -k * o.spin : Math.sin(k * 20) * 0.12;
      if (o.s) q.s = o.s(k);
      E.env.pl = [...p, 0.1];
      E.env.plc = c[3].map((v) => v * 2.4);
      for (let i = 0; i < 2; i++) E.spawn({ p: p.map((v) => v + rand(-0.4, 0.4)), v: [d[0] * 8 + rand(-1, 1), d[1] * 8 + rand(-1, 1), rand(-1, 1)], img: e === "w" ? 10 : e === "a" ? pick([15, 1]) : e === "f" ? pick([7, 2]) : pick([1, 2, 0]), s: rand(0.07, 0.17), life: rand(0.35, 0.8), c: pick([c[3], c[4], c[1]]), g: e === "w" ? 8 : 1, add: e === "w" || e === "f" ? 0.1 : 0.5, vr: 5 });
      n++;
    }, o.ez || "in");
    E.env.plc = [0, 0, 0];
    return { H, R, T, end() {
      [...T, halo].forEach((z) => {
        z.life = z.t + 0.18;
      });
      R.forEach((r) => {
        const t0 = r.t, f = r.life;
        r.life = t0 + 0.2;
        r.fade = (k) => Math.min(1, (1 - k) * r.life / 0.2);
      });
    } };
  },
  // 几个点连成一条顺滑的路
  road(P) {
    const n = P.length - 1;
    return (k) => {
      const z = clamp(k) * n, i = Math.min(n - 1, z | 0), t = z - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)];
      return [0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t));
    };
  },
  /* ---------- 六种打法 ---------- */
  hit: {
    // 火：火龙绕一圈冲下来，炸成火球，四周升起火柱，怪兽被熏黑
    async h(q, m, o) {
      const x = mx(), T = topOf()[1], b = belly(), p = Sup.road(o.big ? [q.p, [-1.4, 5, 0.4], [1.4, 5.6, -0.8], [x + 2.3, 4.2, -0.4], [x + 1.2, 2.2, 1.6], [x - 1.9, 2.6, 1.6], b] : [q.p, [-0.3, 4.2, 0.4], [x + 0.4, T + 1.6, 0.3], b]);
      Snd.play("flame", 1, 0.8);
      Snd.play("beam", 0.9, 0.7);
      const f = await Sup.fly(q, "h", p, o.big ? 0.95 : 0.55, o);
      f.end();
      await o.land(b);
      Snd.play("flame", 1, 0.6);
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * 6.283 + 0.3;
        VX.add("fire", { p: [x + Math.cos(a) * 1.75, 0, 0.2 + Math.sin(a) * 1.3], s: 0.3, s2: rand(1.4, 2.1) * o.B, life: rand(1.1, 1.5), t: -0.05 * i, loop: 30, ph: i * 9, pal: "h", an: 0.86, asp: i % 2 ? 1.2 : -1.2, z: Math.sin(a) < 0 ? -0.5 : 0.4, es: (k) => Math.min(1, k * 4) });
      }
      VX.add("scorch", { flat: 1, p: [x, 0.045, 0.2], s: 2.6 * o.B, life: 3.4, pal: "h", rot: rand(6) });
      for (let i = 0; i < 30; i++) E.spawn({ p: [x + rand(-1.6, 1.6), rand(0.1, 1.5), rand(-0.6, 1.4)], v: [rand(-0.5, 0.5), rand(1.2, 3.4), 0], img: pick([0, 1]), s: rand(0.03, 0.08), life: rand(1, 2.2), t: -rand(0.7), c: pick([[1, 0.55, 0.12], [1, 0.8, 0.3]]), fn: (z, dt) => {
        z.p[0] += Math.sin(z.t * 5 + z.p[2] * 9) * dt * 0.5;
      } });
      m.tween([0.1, 0.06, 0.08], 0.16);
      m.mt = 0.8;
      await o.fall();
      let n = 0;
      const smoke = G.on(() => {
        if (++n % 9 === 0) {
          const a = topOf();
          VX.add("boom", { p: [a[0] + rand(-0.3, 0.3), a[1] + 0.1, 0.2], v: [rand(-0.2, 0.2), 0.9, 0], s: 0.35, s2: 0.85, life: 1.3, pal: "k", glow: 0, a: 0.62, rot: rand(6), fr: (k) => 0.45 + 0.55 * k });
        }
      });
      await G.wait(o.big ? 1.15 : 0.5);
      smoke();
      Snd.play("achoo", 0.7, 0.8);
      G.tween(0.8, (k) => {
        m.tn = [0.1, 0.06, 0.08, 1 - k];
      });
    },
    // 水：水龙从天上砸下来，炸开一圈水花，下雨，出彩虹
    async w(q, m, o) {
      const x = mx(), b = belly(), p = Sup.road(o.big ? [q.p, [-1.6, 3.2, 1.2], [0.2, 4.7, -0.4], [x + 0.9, 5, -0.2], [x + 0.3, 4.6, 0.5], [x, 1.2, 0.4]] : [q.p, [-0.4, 3.4, 0.8], [x - 0.2, 4.9, 0.4], [x, 1.2, 0.4]]);
      Snd.play("water", 1, 0.7);
      Snd.play("beam", 0.7, 0.8);
      const f = await Sup.fly(q, "w", p, o.big ? 0.95 : 0.58, o);
      f.end();
      await o.land([x, 1.5, 0.5]);
      Snd.play("splat", 1, 0.7);
      Snd.play("water", 1, 0.55);
      for (const [d, s, z, a, u] of [[0, 4.3, 0.9, 1, 0], [0.1, 3.2, 1.4, -1, 0.5], [0.24, 3.9, 0.7, -1, -0.4]]) VX.add("wash", { p: [x + u, 0.34 * s * o.B, 0.5], s: s * 0.8 * o.B, s2: s * o.B, life: 1.35, t: -d, pal: "w", asp: a * 1.08, z, glow: 1.25 });
      VX.add("pool", { flat: 1, p: [x, 0.045, 0.3], s: 0.6, s2: 3 * o.B, life: 3.6, pal: "w", rot: rand(6), es: (k) => Math.min(1, k * 7), fade: (k) => Math.min(1, k * 14) * Math.min(1, (1 - k) * 2.5) });
      for (let i = 0; i < 3; i++) VX.add("wave", { flat: 1, p: [x, 0.055, 0.3], s: 0.3, s2: 3.6, life: 1.1, t: -0.35 - i * 0.3, pal: "w", a: 0.6 });
      for (let i = 0; i < 46; i++) E.spawn({ p: [x + rand(-0.6, 0.6), rand(0.3, 1.6), rand(-0.2, 0.9)], v: FX.dir(rand(3, 8.5) * o.B, 5), g: 11, img: 10, s: rand(0.06, 0.19), life: rand(0.7, 1.3), c: pick([[0.3, 0.66, 1], [0.55, 0.85, 1], [0.92, 0.98, 1]]), add: 0.1, rot: rand(6) });
      m.tween([0.22, 0.48, 1], 0.15);
      await o.fall();
      let n = 0;
      const rain = G.on(() => {
        if (++n % 2 === 0) for (let i = 0; i < 2; i++) E.spawn({ p: [x + rand(-2.6, 2.2), 5.4, rand(-0.8, 1.4)], v: [-0.6, -10, 0], dir: true, dl: 0.1, img: 5, s: 0.06, life: 0.55, c: [0.65, 0.85, 1], a: 0.75, add: 0.3, fade: () => 1 });
      });
      if (o.big) Sup.rainbow(x);
      m.play(MA.shakeOff);
      await G.wait(o.big ? 1.25 : 0.5);
      rain();
      G.tween(0.9, (k) => {
        m.tn = [0.22, 0.48, 1, 1 - k];
      });
    },
    // 重：变得巨大，从天上掉下来，地面裂开，怪兽被压成一张饼
    async k(q, m, o) {
      const x = mx(), a = [...q.p], S = o.big ? 2.7 : 1.7;
      Snd.play("beam", 0.8, 0.6);
      const f1 = await Sup.fly(q, "k", Sup.road([a, [a[0] + 1.6, 5.4, 0.5], [x - 0.6, 9.4, 0.4]]), o.big ? 0.5 : 0.34, Object.assign({}, o, { ez: "in", s: null }));
      f1.end();
      VX.add("scorch", { flat: 1, p: [x, 0.05, 0.3], s: 0.4, s2: 2.7, life: 0.85, pal: "k", glow: 0, a: 0.8, fade: () => 1 });
      VX.add("circle", { flat: 1, p: [x, 0.05, 0.3], s: 3.4, s2: 1.7, life: 0.95, pal: "k", vr: 3, glow: 1.3, fade: (k) => Math.min(1, k * 6) });
      m.gt = [0, 0.75];
      m.lt = 1;
      Snd.play("meteor", 1, 0.6);
      if (o.big) {
        m.say("hurt", 0.8);
        await G.wait(0.42);
      } else await G.wait(0.16);
      q.p = [x, 10.5, 0.5];
      q.s = S;
      q.r[2] = 0;
      const H = m.sp.h * 0.3 + S * 0.8, f = await Sup.fly(q, "k", Sup.road([[x + 0.5, 10.5, 0.5], [x + 0.2, 7, 0.5], [x, H, 0.5]]), 0.3, Object.assign({}, o, { s: null }));
      f.end();
      m.play([[0, { sy: 0.16, sx: 1.8 }], [0.9, { sy: 0.16, sx: 1.8 }], [1.02, { sy: 1.5, sx: 0.78, y: 1 }, "out"], [1.22, { sy: 0.82, sx: 1.16 }, "in"], [1.45, {}]], { hold: false });
      await o.land([x, 0.9, 0.6]);
      q.jv = -6;
      Snd.play("rumble", 1, 0.7);
      Snd.play("crack", 1, 0.7);
      Cam.shake(2.6);
      VX.add("crack", { flat: 1, p: [x, 0.05, 0.4], s: 0.8, s2: 3.9 * o.B, life: 3.6, pal: "k", rot: rand(6), es: (k) => Math.min(1, k * 18), fade: (k) => Math.min(1, k * 20) * Math.min(1, (1 - k) * 2.2) });
      for (let i = 0; i < (o.big ? 9 : 5); i++) {
        const g = i / 9 * 6.283 + rand(-0.2, 0.2), r = Props.add("boulder", { p: [x + Math.cos(g) * 0.8, 0.3, 0.4 + Math.sin(g) * 0.6], s: rand(0.13, 0.3), r: [rand(6), rand(6), 0] }), v = [Math.cos(g) * rand(2.2, 4.2), rand(4, 7.4), Math.sin(g) * rand(1.6, 3)];
        r.fn = (z, dt) => {
          v[1] -= 13 * dt;
          for (let j = 0; j < 3; j++) z.p[j] += v[j] * dt;
          z.r[0] += dt * 7;
          z.r[1] += dt * 5;
          if (z.p[1] < z.s * 0.8 && v[1] < 0) {
            z.p[1] = z.s * 0.8;
            v[1] *= -0.35;
            v[0] *= 0.6;
            v[2] *= 0.6;
            if (Math.abs(v[1]) < 0.7) {
              z.fn = null;
            }
          }
        };
        G.wait(1.5).then(() => shrink(r, 0.4));
      }
      await G.wait(0.34);
      await moveTo(q, [x + 2.6, 1.5, 1.6], 0.45, { h: 1.9, spin: 5, fn: (k) => {
        q.s = lerp(S, 1, k);
      } });
      Snd.play("boing", 1, 0.8);
      shrink(q, 0.3);
      await G.wait(o.big ? 0.75 : 0.3);
    },
    // 风：五条风把怪兽卷上天，转着圈打，最后几道风刃劈开
    async a(q, m, o) {
      const x = mx(), D = o.big ? 1.5 : 0.8;
      Snd.play("wind", 1, 0.85);
      const f = await Sup.fly(q, "a", Sup.road([q.p, [-0.6, 3.8, 1.4], [x - 2.2, 1.6, 1.6]]), o.big ? 0.5 : 0.34, o);
      f.end();
      const t = { p: [x, 0, 0.1], r: 1.1, h: 4.6, a: 0, c: [0.42, 0.86, 0.92] };
      W.torn.push(t);
      for (let i = 0; i < 5; i++) {
        const an = [];
        VX.rib({ n: 44, life: D + 0.5, pal: "a", sd: i * 1.3, k: 2.6, sp: 2.2, a: 0.62, w: (u) => (0.1 + 0.26 * u) * Math.sin(Math.min(1, u * 1.1) * Math.PI) * (0.22 + 1.1 * Math.max(0, Math.sin(an[Math.round(u * 44)]))), f: (u, s) => {
          const y = u * 4.7, a = an[Math.round(u * 44)] = -s * 9 + u * 3.4 + i * 1.257, r = 0.75 + u * 1.7;
          return [t.p[0] + Math.cos(a) * r, 0.1 + y, 0.2 + Math.sin(a) * r];
        }, fade: (k) => Math.min(1, k * 5) * Math.min(1, (1 - k) * 4) });
      }
      m.mt = 1;
      m.lt = 0;
      m.say("hurt", 1);
      let n = 0, h0 = -1;
      if (o.big) Cam.to({ eye: [0.2, 1.3, 12.2], tgt: [1.8, 3.2, 0], fov: 0.64 }, 0.7, "out");
      await G.tween(D, (k) => {
        t.a = Math.min(1, k * 4);
        m.pos[1] = 2.4 * smooth(0, 0.6, k) * (o.big ? 1 : 0.6);
        m.r.ry = k * k * 38;
        m.r.rz = Math.sin(k * 22) * 0.3;
        const a = k * 6.283 * (o.big ? 4 : 2) + 2.6;
        q.p = [x + Math.cos(a) * 2, 1.5 + m.pos[1] * 0.7 + Math.sin(a * 2) * 0.4, 0.2 + Math.sin(a) * 1.6];
        q.r[2] = -a;
        const s = Math.floor(k * (o.big ? 5 : 2));
        if (s !== h0) {
          h0 = s;
          const c2 = [mx() - 0.3, m.pos[1] + 1.5, 1.1];
          VX.add("glint", { p: c2, s: 0.5, s2: 2, life: 0.22, pal: "a", rot: rand(3), z: 1 });
          VX.add("blade", { p: c2, s: 1.2, s2: 2.5, life: 0.28, pal: "a", rot: rand(6), z: 1.1 });
          Snd.play("hit2", 0.7, 1.1 + s * 0.08);
          m.flash = [0.8, 1, 1, 0.8];
          Cam.shake(0.5);
        }
        m.flash[3] *= 0.86;
        if (++n % 2) {
          const a2 = rand(6.28), y = rand(0.2, 4.6);
          E.spawn({ p: [x + Math.cos(a2) * 1.7, y, Math.sin(a2) * 1.5], v: [-Math.sin(a2) * 6, 1.8, Math.cos(a2) * 6], img: pick([15, 4, 1, 15]), s: rand(0.07, 0.18), life: 0.7, c: pick([[0.55, 0.9, 0.5], [0.92, 1, 1], [0.9, 0.85, 0.4]]), add: 0, vr: 7 });
        }
      }, "lin");
      G.tween(0.3, (k) => {
        t.a = 1 - k;
      }).then(() => {
        t.dead = 1;
      });
      m.r.ry = 0;
      m.r.rz = 0;
      const c = [mx(), m.pos[1] + 1.4, 0.7];
      for (let i = 0; i < 4; i++) VX.add("blade", { p: c, s: 1.6, s2: 4.6 * o.B, life: 0.36, t: -i * 0.045, pal: "a", rot: [0.6, 2.4, 3.9, 5.4][i], z: 1.2 });
      await o.land(c);
      const y0 = m.pos[1];
      await G.tween(0.34, (k) => {
        m.pos[1] = y0 * (1 - k);
        m.r.rz = -6.283 * k;
      }, "in");
      m.pos[1] = 0;
      m.r.rz = 0;
      thump(1.3, mx());
      m.dizzy = 1;
      m.play(CL.squash);
      await G.wait(o.big ? 1.2 : 0.45);
      m.dizzy = 0;
    },
    // 痒痒：羽毛飞过来挠，怪兽笑得越来越鼓，“嘭”，喷出彩带和爱心
    async f(q, m, o) {
      const x = mx(), D = o.big ? 1.45 : 0.7, F = Array.from({ length: o.big ? 11 : 7 }, (_, i) => VX.add("feather", { p: [...q.p], s: rand(0.55, 0.85), life: D + 1.2, pal: i % 3 ? "f" : i % 2 ? "a" : "s", z: i % 2 ? 0.8 : -0.2, t: -0.03 * i, fade: (k) => Math.min(1, k * 8) }));
      Snd.play("swish", 1, 1.3);
      const f = await Sup.fly(q, "f", Sup.road([q.p, [-0.6, 4.4, 0.8], [x - 2, 2.2, 1.4]]), o.big ? 0.5 : 0.34, o);
      f.end();
      m.mt = 1;
      m.say("laugh", 1.1);
      m.play(CL.roll, { loop: true, dur: 9 });
      const s0 = m.scale;
      let n = 0;
      await G.tween(D, (k) => {
        F.forEach((z, i) => {
          const a = i / F.length * 6.283 + k * 7, r = lerp(3.4, 1.55, Math.min(1, k * 3));
          z.p = [x + Math.cos(a) * r, 1.7 + Math.sin(a * 2 + i) * 0.8, 0.5 + Math.sin(a) * 1.1];
          z.rot = a + 1.6 + Math.sin(k * 60 + i) * 0.35;
        });
        q.p = [x - 1.9 + Math.sin(k * 36) * 0.22, 1.6 + Math.sin(k * 50) * 0.15, 1.5];
        q.r[2] = Math.sin(k * 40) * 0.35;
        m.scale = s0 * (1 + 0.42 * k * k);
        if (++n % 3 === 0) E.spawn({ p: [x + rand(-1.4, 1.4), rand(1, 3.4), 1.3], v: [rand(-1, 1), rand(1, 2.4), 0], img: pick([7, 2, 12]), s: rand(0.12, 0.24), life: 0.9, c: pick([[1, 0.5, 0.7], [1, 0.85, 0.35], [0.5, 0.9, 1]]), add: 0, vr: 3 });
        if (n % 16 === 0) {
          Snd.play("squeak", 0.6, 1 + k * 0.6);
        }
      }, "lin");
      F.forEach((z) => {
        z.v = FX.dir(rand(3, 6), 2);
        z.drag = 1.6;
        z.vr = rand(-5, 5);
        z.life = z.t + 1.1;
        z.fade = (k) => Math.min(1, (1 - k) * 5);
      });
      m.stop();
      Snd.play("deflate", 0.8, 1.4);
      await o.land(belly());
      m.scale = s0 * 0.82;
      G.tween(0.4, (k) => {
        m.scale = lerp(s0 * 0.82, s0, k);
      }, "back");
      for (let i = 0; i < 70; i++) E.spawn({ p: [x + rand(-0.5, 0.5), 2, 0.8], v: FX.dir(rand(3, 8), 4), img: pick([6, 6, 7, 2]), s: rand(0.07, 0.15), life: rand(1.4, 2.6), c: pick([[1, 0.35, 0.5], [1, 0.8, 0.25], [0.35, 0.8, 1], [0.5, 0.9, 0.5], [0.8, 0.5, 1]]), add: 0, g: 5, drag: 1.4, vr: rand(-8, 8) });
      await o.fall();
      m.play(CL.roll, { loop: true, dur: 9 });
      m.say("laugh", 1);
      await G.wait(o.big ? 1.1 : 0.4);
      m.stop();
      m.mt = 0;
    },
    // 数字岛：算出来几，就有几个水球、几把锤子连成一圈，一起射出去
    async s(q, m, o) {
      const x = mx(), h = G.hero, N = o.n ? Math.min(o.n, 24) : 8, c = [h.pos[0] + 2.2, 3.7, 0.4], R = 1.55, S = [], at = (i) => {
        const a = -i / N * 6.283 + Math.PI / 2;
        return [c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R * 0.92, c[2]];
      };
      moveTo(q, [...c], 0.35, { h: 0.3 });
      const d = Math.min(0.085, 0.8 / N);
      for (let i = 0; i < N; i++) {
        const p = at(i), z = o.tex ? Stk.add(o.tex, { p, s: 0.01, nosh: 1 }) : Props.add("star", { p, s: 0.01, emi: 1 });
        pop(z, (N > 12 ? 0.24 : 0.34) * (o.tex ? 1.15 : 1), 0.2);
        S.push(z);
        VX.add("glint", { p, s: 0.3, s2: 1, life: 0.3, pal: "s", z: 0.6 });
        Snd.play("tick", 0.8, note(Math.min(12, i)));
        await G.wait(d);
      }
      const ring = VX.rib({ n: 48, life: 1.6, pal: "s", a: 1, k: 2.2, sp: 1.4, w: () => 0.17, f: (u) => {
        const a = -u * 6.283 + Math.PI / 2;
        return [c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R * 0.92, c[2] - 0.05];
      }, head: 1, fade: (k) => Math.min(1, k * 7) * Math.min(1, (1 - k) * 5) });
      VX.add("circle", { p: [c[0], c[1], c[2] - 0.2], s: 1.2, s2: 2.3, life: 1.1, pal: "s", vr: 1.6, z: -0.1 });
      Snd.play("magic", 1, 1.1);
      await G.wait(o.big ? 0.42 : 0.2);
      const b = belly();
      Snd.play("beam", 1, 0.75);
      Snd.play("meteor", 0.9, 0.9);
      const beam = [];
      for (let i = 0; i < 4; i++) beam.push(VX.rib({ n: 26, life: 0.85, pal: i === 1 ? "f" : i === 2 ? "w" : "s", head: 1, sd: i, k: 2, sp: 5, a: 1, w: (u) => (i ? 0.3 : 0.75) * (0.55 + 0.45 * Math.sin(u * 3.1)) * o.B, f: (u, s) => {
        const r = i ? 0.42 : 0, a = u * 9 - s * 24 + i * 2.1;
        return [lerp(c[0], b[0], u), lerp(c[1], b[1], u) + Math.cos(a) * r, lerp(c[2], b[2], u) + Math.sin(a) * r];
      }, fade: (k) => Math.min(1, k * 9) * Math.min(1, (1 - k) * 3) }));
      const f = Sup.fly(q, "s", Sup.road([[...c], [lerp(c[0], b[0], 0.5), c[1] + 0.4, 0.8], b]), 0.4, o);
      S.forEach((z, i) => {
        G.wait(0.05 + i * 0.012).then(() => moveTo(z, [b[0] + rand(-0.6, 0.4), b[1] + rand(-0.8, 0.8), b[2]], 0.26, { ez: "in", spin: 9 })).then(() => {
          z.dead = 1;
        });
      });
      (await f).end();
      ring.life = ring.t + 0.22;
      ring.fade = (k) => Math.min(1, (1 - k) * 4);
      beam.forEach((z) => {
        z.life = z.t + 0.24;
        z.fade = (k) => Math.min(1, (1 - k) * 4);
      });
      await o.land(b);
      FX.stars(b, 34, { v: 8 });
      m.tween([1, 0.78, 0.3], 0.12).then(() => {
        m.tn = [1, 0.78, 0.3, 0.55];
      });
      await o.fall();
      m.dizzy = 1;
      await G.wait(o.big ? 1.1 : 0.45);
      m.dizzy = 0;
      G.tween(0.6, (k) => {
        m.tn = [1, 0.78, 0.3, 0.55 * (1 - k)];
      });
    }
  },
  rainbow(x) {
    const q = Stk.add(Pic.art("#rb", () => {
      const c = document.createElement("canvas"), g = (c.width = 640, c.height = 330, c.getContext("2d")), r = g.createRadialGradient(320, 322, 190, 320, 322, 312);
      [[0, "rgba(190,90,255,0)"], [0.08, "rgba(170,90,255,.75)"], [0.24, "rgba(70,130,255,.9)"], [0.4, "rgba(60,220,220,.9)"], [0.54, "rgba(110,235,110,.9)"], [0.68, "rgba(255,236,90,.95)"], [0.82, "rgba(255,160,60,.95)"], [0.94, "rgba(255,80,90,.8)"], [1, "rgba(255,80,90,0)"]].forEach(([a, b]) => r.addColorStop(a, b));
      g.fillStyle = r;
      g.beginPath();
      g.arc(320, 322, 312, Math.PI, 0);
      g.arc(320, 322, 190, 0, Math.PI, true);
      g.fill();
      g.globalCompositeOperation = "destination-in";
      const l = g.createLinearGradient(0, 330, 0, 210);
      l.addColorStop(0, "rgba(0,0,0,0)");
      l.addColorStop(1, "rgba(0,0,0,1)");
      g.fillStyle = l;
      g.fillRect(0, 0, 640, 330);
      return c;
    }), { p: [x - 0.3, 2.05, -1.4], s: 2.05, a: 0, nosh: 1, keep: 1 });
    G.tween(0.5, (k) => {
      q.a = 0.85 * k;
    }).then(() => G.wait(1.1)).then(() => G.tween(0.5, (k) => {
      q.a = 0.85 * (1 - k);
    })).then(() => {
      q.dead = 1;
    });
  },
  /* ---------- 从头到尾 ---------- */
  async run(w, t, big) {
    if (!await Promise.race([VX.load(), pause(1.2).then(() => VX.ok)])) return false;
    const e = Sup.el(w, t), h = G.hero, m = G.mon, C = VXC[e], hx = h.pos[0];
    let b = belly(), stage = null;
    m.lt = 1;
    m.gt = [-0.3, 0.1];
    m.play(HA.shiver && MA.think ? CL.pat : CL.pat);
    Snd.play("tick", 1, 2.2);
    Snd.play("up", 0.6, 1.4);
    VX.add("hex", { p: b, s: 3.4, s2: 1.15, life: 0.75, pal: e, z: 1.4, rot: 0.3, vr: 1.2, fade: (k) => Math.min(1, k * 6) * Math.min(1, (1 - k) * 6) });
    VX.add("hex", { p: b, s: 2.4, s2: 0.75, life: 0.75, pal: e, z: 1.5, rot: 0, vr: -2, fade: (k) => Math.min(1, k * 6) * Math.min(1, (1 - k) * 6) });
    await G.wait(big ? 0.32 : 0.2);
    const hand = () => [h.pos[0] + 0.15, h.pos[1] + 4.35, 0.5];
    let q = null;
    const qp = Sup.item(w, t, e, [hx + 0.9, 3.1, 1]);
    if (big) {
      UI.bars(true);
      G.cdim = 1;
      const c = await Sup.cut(w, t, e);
      Object.assign(VX.st, { on: true, k: 1, al: 1, pal: e, at: null, c: [-0.46, -0.02], t: 0, v: 1 });
      Sup.light(e, true);
      h.ry = 0.55;
      h.play(HA.power, { hold: true });
      Cam.to({ eye: [hx + 1.5, 0.85, 6.4], tgt: [hx + 0.55, 2.35, 0], fov: 0.74, shift: 0, roll: 0.06 }, 0);
      Sup.aura(e, 1.75, 1);
      G.tween(0.18, (k) => {
        c.style.opacity = 1 - k;
      }).then(() => c.remove());
      q = await qp;
      q.p = [hx + 0.55, 1.6, 0.9];
      if (!Snd.play("supch", 1)) {
        Snd.play("charge", 1, 0.8);
        Snd.play("power", 0.9, 0.9);
      }
      G.tween(0.5, (k) => {
        h.charge = k;
      });
      Sup.suck(e, () => q.p, 0.9, 44);
      const hl = VX.add("glow", { p: q.p, s: 0.6, s2: 2.7, life: 1.45, pal: e, z: -0.4, a: 0.9 }), cr = VX.add("circle", { p: q.p, s: 0.5, s2: 2.1, life: 1.45, pal: e, z: -0.3, vr: 2 });
      Cam.to({ eye: [hx + 1.2, 1.05, 7], tgt: [hx + 0.6, 2.95, 0], fov: 0.78, roll: -0.03 }, 1.15, "out");
      await G.tween(0.85, (k) => {
        q.p = [hx + 0.55, lerp(1.6, 4.05, ease.out(k)), 0.9];
        q.s = lerp(0.05, 1.35, Math.min(1, k * 1.25));
        q.r[1] = q.tx ? Math.sin(k * 9) * (1 - k) * 0.8 : (1 - k) * -7;
        hl.p = cr.p = [...q.p];
      }, "lin");
      q.r[1] = 0;
      q.jv = -4;
      VX.add("glint", { p: q.p, s: 0.8, s2: 3.6, life: 0.4, pal: e, z: 1 });
      VX.add("wave", { p: q.p, s: 0.3, s2: 3.8, life: 0.45, pal: e });
      await G.wait(0.18);
      h.play(HA.push);
      Snd.play("h_haa", 1);
      h.charge = 0;
      VX.st.at = [0.8, 2.6, 0];
      Cam.to({ eye: [-0.5, 1.7, 11.6], tgt: [0.5, 2.75, 0], fov: 0.66, roll: 0 }, 0.3, "in");
      await G.wait(0.12);
    } else {
      Object.assign(VX.st, { on: true, k: 1, al: 0, pal: e, at: [0.6, 2.4, 0], t: 0, v: 0.8 });
      G.tween(0.22, (k) => {
        if (VX.st.on) VX.st.al = 0.8 * k;
      });
      Sup.light(e, true);
      Sup.aura(e, 0.95, 0.72);
      h.play(HA.power, { hold: true });
      Snd.play("charge", 0.9, 1.2);
      Cam.to({ eye: [-0.7, 1.8, 10.8], tgt: [-0.2, 2.4, 0], fov: 0.6, shift: 0 }, 0.35, "out");
      q = await qp;
      Sup.say(w, t);
      Sup.suck(e, () => q.p, 0.35, 20);
      const g = w === "ma" ? null : Stk.add(Sup.tex(w, t, e), { p: [hx + 0.6, 4.45, 0.8], s: 0.01, nosh: 1 });
      if (g) {
        g.w = g.tex.asp;
        pop(g, w === "zh" ? 0.82 : Math.min(0.62, 2.2 / g.w), 0.22);
      }
      await G.tween(0.34, (k) => {
        q.s = 1.1 * k;
        q.p[1] = lerp(1.8, 2.9, k);
      }, "back");
      await G.wait(0.22);
      if (g) shrink(g, 0.2);
      h.play(HA.push);
      h.charge = 0;
      Snd.play("h_hei", 0.9);
    }
    const o = {
      big,
      B: big ? 1 : 0.66,
      n: w === "ma" && isN(t) ? val(t) : 0,
      tex: w === "ma" && isGear(t) ? await Pic.tex(ammoOf(t)[2]) : null,
      s: big ? (k) => lerp(1.35, 1.7, k) : null,
      spin: big ? 0 : 6.283,
      async land(p) {
        if (big) {
          VX.add("glint", { p, s: 2.2, s2: 3.2, life: 0.1, pal: e, z: 2 });
          m.flash = [...C[4], 0.95];
          VX.st.at = p;
          Sup.boom(e, 1);
          await Sup.stop(E.soft ? 0.09 : 0.15);
          Cam.to({ eye: [0.3, 1.5, 11.4], tgt: [1.15, 2.3, 0], fov: 0.64, roll: 0 }, 0.14, "out");
        } else {
          Sup.boom(e, 1.12);
          await Sup.stop(0.08);
        }
        VX.st.on = false;
        VX.st.k = 0;
        Sup.light(e, false);
        G.dim = 1;
        Sup.burst(p, e, o.B);
        Sup.stamp(e, big);
        m.flash = [...C[4], 0.9];
        G.tween(0.3, (k) => {
          m.flash = [...C[4], 0.9 * (1 - k)];
        });
        m.mt = 1;
        m.lt = 1;
        if (e !== "k") m.say("hurt", 1);
        if (!q.dead && e !== "k") {
          q.dead = 1;
        }
        if (e !== "a" && e !== "k") m.play(big ? [[0, { x: 0.2, sx: 1.25, sy: 0.75 }], [0.42, { y: 2.9, x: 0.5, rz: -5.2 }, "out"], [0.86, { y: 0, x: 0.35, rz: -12.566 }, "in"], [0.96, { rz: -12.566, x: 0.3, sy: 0.52, sx: 1.4 }], [1.25, { rz: -12.566, x: 0.1 }]] : CL.flip);
      },
      async fall() {
        await G.wait(big ? 0.84 : 0.42);
        thump(big ? 1.4 : 0.8, mx());
        VX.add("wave", { flat: 1, p: [mx(), 0.05, 0.2], s: 0.3, s2: 3.4, life: 0.5, pal: "k", a: 0.7 });
        await G.wait(0.2);
      }
    };
    await Sup.hit[e](q, m, o);
    if (!q.dead) shrink(q, 0.25);
    VX.st.on = false;
    VX.st.k = 0;
    Sup.light(e, false);
    UI.bars(false);
    m.flash = [1, 1, 1, 0];
    m.stop();
    m.pos[1] = 0;
    m.r.ry = m.r.rz = m.r.x = 0;
    m.scale = m.sp.scale;
    h.stop();
    h.ry = 0.86;
    G.dim = 1;
    return true;
  }
};
