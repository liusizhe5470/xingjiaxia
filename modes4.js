"use strict";
const bell = (f, v = 0.5, d = 0) => {
  const c = Snd.cx;
  if (G.ff || !c || !Snd.fx) return;
  const t = c.currentTime + d;
  for (const [k, a, l] of [[1, 1, 1.15], [2.756, 0.3, 0.45], [5.404, 0.13, 0.2]]) {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = f * k;
    g.gain.setValueAtTime(1e-4, t);
    g.gain.linearRampToValueAtTime(v * a * 0.55, t + 4e-3);
    g.gain.exponentialRampToValueAtTime(1e-4, t + l);
    o.connect(g);
    g.connect(Snd.fx);
    o.start(t);
    o.stop(t + l + 0.05);
  }
};
const TWK = [[0, 0, 7, 7, 9, 9, 7], [5, 5, 4, 4, 2, 2, 0], [7, 7, 5, 5, 4, 4, 2], [7, 7, 5, 5, 4, 4, 2]], HZ_ = (s) => 523.25 * Math.pow(2, s / 12);
const picked = (q, F, wrong) => {
  let win;
  const P = new Promise((r) => {
    win = r;
  });
  F.forEach((e) => tap(e, async () => {
    if (q.hold || e._u) return;
    q.idle = 0;
    Hand.off();
    if (q.same(e._v)) {
      q.hold = true;
      win(e);
      return;
    }
    e._u = 1;
    q.no();
    if (wrong) await wrong(e);
    else {
      e.classList.add("no");
      await G.wait(0.45);
      e.classList.remove("no");
    }
    e._u = 0;
  }));
  q.watch(() => {
    const e = F.find((z) => q.same(z._v));
    return e && ctr(e);
  });
  return P;
};
const HILL = (() => {
  const r = rng(5);
  let s = '<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd2ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bfe0fa"/></linearGradient></defs><path d="M0 0H900V360H0Z" fill="url(#hs)"/>';
  for (const [x, h, w] of [[90, 150, 190], [300, 190, 230], [560, 160, 220], [790, 200, 240]]) s += '<path d="M'.concat(x - w, " 300L").concat(x, " ").concat(270 - h, "L").concat(x + w, ' 300Z" fill="#a9d3f5"/><path d="M').concat(x, " ").concat(270 - h, "L").concat(x + w, " 300H").concat(x + w * 0.15, 'Z" fill="#8bbfe9"/><path d="M').concat(x, " ").concat(270 - h, "l").concat(w * 0.3, " ").concat(h * 0.36, "l").concat(-w * 0.12, " ").concat(-h * 0.05, "l").concat(-w * 0.1, " ").concat(h * 0.1, "l").concat(-w * 0.12, " ").concat(-h * 0.09, "l").concat(-w * 0.14, " ").concat(h * 0.06, "l").concat(-w * 0.12, " ").concat(-h * 0.02, 'Z" fill="#fff"/>');
  for (const [x, y, k] of [[40, 214, 0.8], [205, 200, 0.6], [430, 206, 0.7], [655, 200, 0.6], [868, 212, 0.85]]) s += '<g transform="translate('.concat(x, " ").concat(y, ") scale(").concat(k, ')"><path d="M-7 44h14v20h-14z" fill="#8a5a3a"/><path d="M0 -44 34 6H-34Z M0 -16 42 34H-42Z M0 10 48 52H-48Z" fill="#2f9a78"/><path d="M0 -44 17 -19Q8 -12 0 -20Q-8 -12 -17 -19Z M0 -4 25 20Q12 26 0 16Q-12 26 -25 20Z" fill="#fff"/></g>');
  s += '<path d="M0 252Q220 222 450 246T900 236V360H0Z" fill="url(#hg)"/><path d="M0 296Q260 276 480 296T900 286V360H0Z" fill="#fff" opacity=".75"/>';
  for (let i = 0; i < 46; i++) s += '<circle cx="'.concat((r() * 900).toFixed(0), '" cy="').concat((r() * 330).toFixed(0), '" r="').concat((1.6 + r() * 3.4).toFixed(1), '" fill="#fff" opacity="').concat((0.5 + r() * 0.5).toFixed(2), '"/>');
  return s;
})();
const LANE = (() => {
  let s = '<defs><linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9793a"/><stop offset="1" stop-color="#f7c987"/></linearGradient><radialGradient id="lb" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#5a3bd0"/><stop offset="1" stop-color="#1b1158"/></radialGradient></defs><path d="M0 0H800V400H0Z" fill="url(#lb)"/><path d="M150 0H650V74H150Z" fill="#140b46"/>';
  for (let i = 0; i < 9; i++) s += '<circle cx="'.concat(170 + i * 57.5, '" cy="14" r="7" fill="').concat(i % 2 ? "#ffe27a" : "#ff7fb0", '"/>');
  s += '<path d="M296 78H504L700 400H100Z" fill="#2a1a66"/><path d="M316 78H484L640 400H160Z" fill="url(#lw)"/>';
  for (let i = 1; i < 8; i++) {
    const a = 316 + 21 * i, b = 160 + 60 * i;
    s += '<path d="M'.concat(a, " 78L").concat(b, ' 400" stroke="#a5672a" stroke-width="1.6" opacity=".55"/>');
  }
  for (const [x, y] of [[400, 236], [352, 262], [448, 262], [308, 290], [492, 290]]) s += '<path d="M'.concat(x, " ").concat(y - 13, 'l9 26h-18z" fill="#c24a2a"/>');
  return s + '<path d="M316 78H484L490 90H310Z" fill="#fff" opacity=".28"/>';
})();
const PINS = [[400, 128], [378, 114], [422, 114], [357, 101], [400, 101], [443, 101], [337, 89], [379, 89], [421, 89], [463, 89]], pinIn = '<ellipse cx="0" cy="1" rx="11" ry="3.4" fill="#5a3212" opacity=".45"/><path d="M-6 0Q-13 -16 -8 -30Q-4 -40 -5.500 -47A6.200 6.600 0 1 1 5.500 -47Q4 -40 8 -30Q13 -16 6 0Z" fill="#fffdf6" stroke="#d9cfe8" stroke-width="1.2"/><path d="M-6.200 -37Q0 -34.500 6.200 -37L5.600 -40.500Q0 -38.500 -5.600 -40.500Z M-5.300 -43.200Q0 -41.200 5.300 -43.200L5.300 -46Q0 -44.200 -5.300 -46Z" fill="#ff3d52"/>';
Object.assign(SOUT, { cylinder: "M12 20C12 2 88 2 88 20V80C88 100 12 100 12 80Z", cone: "M50 4 90 80C90 100 10 100 10 80Z", box3: "M34 18 96 28V68L66 86 4 72V32ZM4 32 66 44 96 28M66 44V86", pyramid: "M50 6 96 72 58 94 4 74ZM50 6 58 94" });
const ROBOT3 = { cone: [[69, -16, 62, 62]], hexagon: [[54, 36, 92, 76]], cylinder: [[6, 112, 40, 72, 16], [154, 112, 40, 72, -16]], box3: [[47, 104, 108, 100]], trapezoid: [[48, 194, 50, 44], [102, 194, 50, 44]], pyramid: [[150, 56, 48, 52]] };
const starCell = (c) => {
  const e = el("i", "mtc");
  if (c) e.append(starOn(c));
  return e;
}, starOn = (c) => {
  const s = starSvg();
  s.setAttribute("class", c);
  return s;
};
const askTiles = async (t, help) => {
  const T = optTiles(t), right = T.find((x) => x._v === ansId(t));
  let miss = 0, aid = false;
  Tray.set(...T);
  T[0].parentNode._q = t;
  const ask = () => say("y" + t);
  ask();
  for (; ; ) {
    const c = await Tray.choose(T, (k) => {
      aid = true;
      if (help) help();
      if (k > 1) Hand.at(right);
      ask();
    }, 10 * Gear.slow("ma", t));
    Voice.stop();
    Hand.off();
    if (c === right) {
      c.classList.add("win");
      Snd.play("ok", 0.8);
      break;
    }
    miss++;
    if (help) help();
    c.classList.add("gone");
    Snd.play("no", 0.7);
    T.splice(T.indexOf(c), 1);
    await say("x_no", { min: 0.5 });
    c.remove();
    if (T.length === 1) Hand.at(right);
    ask();
  }
  Learn.mark("ma", t, showT(t), miss, aid && !miss ? 0 : 1);
  return miss;
};
const tapOut = (els, line, left, pickE, on) => new Promise((done) => {
  let idle = 0, rep = 0;
  const off = G.on((dt) => {
    idle += dt;
    if (idle > 6 && !Hand.fn) {
      const e = pickE();
      if (e) Hand.at(e);
    }
    if (idle > 13) {
      idle = 4;
      if (rep++ < 3) say(line);
    }
  }), end = () => {
    off();
    Hand.off();
    done();
  };
  els.forEach((e) => tap(e, () => {
    if (e._u || !left()) return;
    idle = 0;
    Hand.off();
    on(e);
    if (!left()) end();
  }));
  if (!left()) end();
});
Object.assign(Beat, {
  /* 滚雪球：找对一个，雪球就滚过去把它卷起来，越滚越大，最后撞飞怪兽 */
  async snow(o) {
    const q = Quest(o, o.need || 4), { w, m } = q;
    m.play(MA.think);
    const b = board("snob"), box = el("div", "sns"), ball = el("div", "sball"), bi = el("div", "sbi");
    ball.append(bi);
    {
      const h = svgEl("0 0 900 360", HILL, "snh");
      h.setAttribute("preserveAspectRatio", "xMidYMax slice");
      b.append(h, box, ball);
    }
    let R = 0, sz = 8.4, x = 13;
    const put = () => {
      const s2 = ball.style;
      s2.left = x + "%";
      s2.width = s2.height = sz + "em";
      s2.marginLeft = -sz / 2 + "em";
      bi.style.transform = "rotate(".concat(R, "deg)");
    };
    put();
    const roll = (to, d, ez) => {
      const a = x;
      Snd.play("rumble", 0.45, 1.5);
      return G.tween(d, (k) => {
        const n = lerp(a, to, k);
        R += (n - x) / 100 * b.offsetWidth / (ball.offsetWidth / 2) * 57.3;
        x = n;
        put();
      }, ez || "io");
    };
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const F = q.opts(3, 2, 4).map((v, i, A) => {
        const e2 = el("button", "snsg n" + A.length);
        shades(e2, "--b", BC5[(i + q.n) % 5]);
        e2.append(face(w, v));
        e2._v = v;
        e2._x = A.length > 1 ? lerp(A.length > 3 ? 36 : 42, 89, i / (A.length - 1)) : 66;
        e2.style.left = e2._x + "%";
        e2.style.animationDelay = i * 0.09 + "s";
        return e2;
      });
      box.replaceChildren(...F);
      Snd.play("pop", 0.5, 1.4);
      const e = await picked(q, F);
      q.ok();
      F.forEach((z) => {
        if (z !== e) z.classList.add("dim");
      });
      await roll(e._x, 0.5, "in");
      e.classList.add("eat");
      Snd.play("splat", 0.6, 1.5);
      const s0 = sz, a = 20 + q.n * 97, k_ = el("i", "stkk"), n = w === "ma" ? null : picOf(w, q.T);
      k_.append(!n || n === "say" ? starSvg() : picEl(n));
      k_.style.transform = "rotate(".concat(a - R, "deg) translateY(-30%) rotate(").concat(R - a, "deg)");
      bi.append(k_);
      q.shoot(e, false);
      G.tween(0.35, (k) => {
        sz = s0 + 2.7 * k;
        put();
      }, "back");
      say(named(w, q.T), { min: 0.4 });
      await heard(0.8);
      await roll(13 + q.n * 1.2, 0.6);
      await G.wait(0.15);
      box.replaceChildren();
    }
    Snd.play("yay", 0.7);
    await hush(1.4);
    await roll(118, 0.6, "in");
    b.classList.add("bye");
    G.dim = 1;
    Tray.off();
    Cam.to(ACT, 0.4);
    await G.wait(0.22);
    b.remove();
    const s = lumpy(Props.add("snowball", { p: [-7, 1.35, 1], s: 1.35 }));
    Snd.play("rumble", 0.9, 0.9);
    await G.tween(0.8, (k) => {
      s.p[0] = lerp(-7, mx() - 1.3, k);
      s.r[2] = -k * 6;
      snowAt([s.p[0] - 1, 0.2, 1.2], 1, 2, 1);
    }, "in");
    s.dead = 1;
    snowAt([mx() - 0.8, 1.5, 0.9], 70, 8, 3);
    Snd.play("splat", 1, 0.6);
    Snd.play("big", 0.7, 1.1);
    hurt({ big: 1, clip: CL.toss, c: [0.85, 0.95, 1] });
    await G.wait(0.9);
    return q.end();
  },
  /* 保龄球：球上写着字，点对的那个球才滚得到瓶子 */
  async bowl(o) {
    const q = Quest(o, o.need || 4), { w, m } = q, N = q.need;
    m.play(MA.think);
    const b = board("bowb"), sv = svgEl("0 0 800 400", LANE, "bln"), box = el("div", "brkk"), P = PINS.map(([x, y], i) => {
      const g = document.createElementNS(SVG, "g");
      g.innerHTML = pinIn;
      g._p = [x, y, 0.74 + (y - 89) / 39 * 0.22];
      g.setAttribute("transform", "translate(".concat(x, " ").concat(y, ") scale(").concat(g._p[2], ")"));
      g._i = i;
      return g;
    });
    [...P].sort((a, c2) => a._p[1] - c2._p[1]).forEach((g) => sv.append(g));
    b.append(sv, box);
    let up = P.slice(), k0 = Math.random() * 5 | 0;
    const at = (x, y) => {
      const r = sv.getBoundingClientRect();
      return [r.left + x / 800 * r.width, r.top + y / 400 * r.height];
    }, fallPin = (g, d) => {
      const [x, y, s] = g._p, vx = rand(-60, 60) + (x - 400) * 0.8, sp = rand(-260, 260);
      G.wait(d).then(() => G.tween(0.6, (k) => {
        g.setAttribute("transform", "translate(".concat(x + vx * k, " ").concat(y - Math.sin(k * Math.PI) * 46 + 6 * k, ") scale(").concat(s, ") rotate(").concat(sp * k, ")"));
        g.style.opacity = k > 0.6 ? (1 - k) * 2.5 : 1;
      }, "lin").then(() => {
        g.style.display = "none";
      }));
    }, send = async (e, good) => {
      const [x0, y0] = ctr(e), W_ = e.offsetWidth, side = x0 < at(400, 0)[0] ? -1 : 1, A = at(good ? 400 : 400 + side * 238, 372), Z = at(good ? 400 + rand(-10, 10) : 400 + side * 98, good ? 132 : 104), f = good ? 0.34 : 0.36;
      e.style.zIndex = 5;
      Snd.play("rumble", 0.5, 1.7);
      await G.tween(good ? 0.75 : 0.85, (k) => {
        const a = smooth(0, 0.34, k), z = Math.pow(clamp((k - 0.22) / 0.78), 0.72), x = lerp(lerp(x0, A[0], a), Z[0], z), y = lerp(lerp(y0, A[1] - W_ * 0.3, a), Z[1], z), s = lerp(1, f, z);
        e.style.transform = "translate(".concat(x - x0, "px,").concat(y - y0, "px) scale(").concat(s, ")");
        e.style.setProperty("--r", k * 900 + "deg");
        if (!good && k > 0.8) e.style.opacity = 1 - (k - 0.8) * 5;
      }, "lin");
    };
    while (q.n < N) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const F = q.opts(3, 2, 4).map((v, i, A) => {
        const e2 = el("button", "bwbl n" + A.length), s = el("span", "");
        shades(e2, "--b", BC5[(k0 + i) % 5]);
        s.append(face(w, v));
        e2.append(el("i", ""), s);
        e2._v = v;
        e2.style.animationDelay = i * 0.08 + "s";
        return e2;
      });
      k0++;
      box.replaceChildren(...F);
      Snd.play("bounce", 0.5, 0.9);
      const e = await picked(q, F, async (z) => {
        await send(z, false);
        Snd.play("clank", 0.5, 0.7);
        await G.wait(0.12);
        z.style.transition = "none";
        z.style.transform = z.style.opacity = z.style.zIndex = "";
        z.classList.remove("in_");
        void z.offsetWidth;
        z.classList.add("in_");
      });
      q.ok();
      F.forEach((z) => {
        if (z !== e) z.classList.add("dim");
      });
      say(named(w, q.T), { min: 0.4 });
      await send(e, true);
      e.style.visibility = "hidden";
      const last = q.n >= N, n = last ? up.length : Math.max(1, Math.round(10 / N)), D = up.slice(0, n);
      up = up.slice(n);
      Snd.play("clank", 1, 0.9);
      Snd.play("hit2", 0.7, 1.4);
      D.forEach((g, i) => {
        fallPin(g, i * 0.035);
        if (i % 2) G.wait(i * 0.05).then(() => Snd.play("clank", 0.5, 1.1 + i * 0.08));
      });
      up.forEach((g) => {
        const [x, y, s] = g._p;
        G.tween(0.5, (k) => g.setAttribute("transform", "translate(".concat(x, " ").concat(y, ") scale(").concat(s, ") rotate(").concat(Math.sin(k * 20) * 9 * (1 - k), ")")), "lin");
      });
      if (last) UI.banner(w === "en" ? "Strike!" : "全倒啦！", 1.3);
      q.shoot(e, false);
      await heard(1);
      await G.wait(0.5);
      box.replaceChildren();
    }
    Snd.play("cheer", 0.7);
    await hush(1.4);
    await G.wait(0.4);
    b.classList.add("bye");
    G.dim = 1;
    Tray.off();
    Cam.to(ACT, 0.4);
    await G.wait(0.22);
    b.remove();
    const c = pick(BC5), tx = await svgTex("bwl:" + c, "0 0 100 100", '<circle cx="50" cy="50" r="48" fill="'.concat(shade(c, -0.35), '"/><circle cx="46" cy="45" r="42" fill="').concat(c, '"/><ellipse cx="32" cy="25" rx="14" ry="9" fill="#fff" opacity=".7" transform="rotate(-34 32 25)"/><circle cx="58" cy="34" r="6" fill="#241c5e"/><circle cx="72" cy="42" r="6" fill="#241c5e"/><circle cx="58" cy="52" r="6" fill="#241c5e"/>'));
    if (tx) {
      const z = Stk.add(tx, { p: [-6.5, 1.15, 1.1], s: 1.15 });
      Snd.play("rumble", 0.9, 1);
      await G.tween(0.7, (k) => {
        z.p[0] = lerp(-6.5, mx() - 1.2, k);
        z.r[2] = -k * 9;
        if (Math.random() < 0.6) FX.puff([z.p[0] - 0.8, 0.05, 1.1], 1, { s: 0.8 });
      }, "in");
      shrink(z, 0.12);
    }
    Snd.play("ko", 0.7, 1.2);
    Snd.play("clank", 1, 0.8);
    hurt({ big: 1, clip: CL.flip });
    await G.wait(0.9);
    return q.end();
  },
  /* 敲琴：敲对了，就弹出一句《小星星》，怪兽跟着扭起来 */
  async xylo(o) {
    const q = Quest(o, o.need || 4), { w, m } = q;
    m.play(MA.think);
    const b = board("xylb"), rail = el("div", "xrl"), box = el("div", "xbs"), ml = el("i", "malt");
    b.append(rail, box, ml);
    let k0 = Math.random() * 5 | 0;
    const hitAt = (e) => {
      const r = b.getBoundingClientRect(), [x, y] = ctr(e);
      ml.style.left = x - r.left + "px";
      ml.style.top = y - r.top + e.offsetHeight * 0.22 + "px";
      ml.classList.remove("go");
      void ml.offsetWidth;
      ml.classList.add("go");
    };
    const tune = async (F, L, v = 0.5) => {
      const lo = Math.min(...L), hi = Math.max(...L);
      for (let i = 0; i < L.length; i++) {
        const e = F[Math.round((L[i] - lo) / Math.max(1, hi - lo) * (F.length - 1))];
        bell(HZ_(L[i]), v);
        e.classList.remove("pl");
        void e.offsetWidth;
        e.classList.add("pl");
        const n = el("i", "xnt", "♪"), r = b.getBoundingClientRect(), [x] = ctr(e);
        n.style.left = x - r.left + "px";
        n.style.color = BC5[(i + k0) % 5];
        b.append(n);
        G.wait(0.9).then(() => n.remove());
        await G.wait(i === L.length - 1 ? 0.4 : 0.2);
      }
    };
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const F = q.opts(4, 2, 5).map((v, i, A) => {
        const e2 = el("button", "xbar");
        shades(e2, "--b", BC5[(k0 + i) % 5]);
        e2.append(face(w, v));
        e2._v = v;
        e2._s = [0, 4, 7, 9, 12][i];
        e2.style.height = 25 - i * (A.length > 4 ? 1.5 : 1.9) + "em";
        e2.style.animationDelay = i * 0.07 + "s";
        return e2;
      });
      box.className = "xbs n" + F.length;
      box.replaceChildren(...F);
      F.forEach((e2, i) => bell(HZ_(e2._s), 0.14, 0.05 + i * 0.07));
      const e = await picked(q, F, async (z) => {
        hitAt(z);
        Snd.play("clank", 0.35, 0.7);
        z.classList.add("no");
        await G.wait(0.45);
        z.classList.remove("no");
      });
      q.ok();
      hitAt(e);
      bell(HZ_(e._s), 0.55);
      e.classList.add("hit_");
      F.forEach((z) => {
        if (z !== e) z.classList.add("soft");
      });
      say(named(w, q.T), { min: 0.5 });
      q.shoot(e, false);
      await heard(1.1);
      await hush(1.2);
      m.play(MA.dance, { loop: true, dur: 9 });
      await tune(F, TWK[(q.n - 1) % 4]);
      m.stop();
      await G.wait(0.12);
      if (q.n < q.need) box.replaceChildren();
      else {
        m.play(MA.dance, { loop: true, dur: 9, speed: 1.5 });
        await tune(F, TWK[0], 0.6);
        await tune(F, TWK[1], 0.65);
        m.stop();
      }
    }
    Snd.play("yay", 0.7);
    await G.wait(0.3);
    b.classList.add("bye");
    G.dim = 1;
    Tray.off();
    Cam.to(ACT, 0.4);
    await G.wait(0.25);
    b.remove();
    m.play(MA.dizzy, { loop: true, dur: 9 });
    G.tween(0.3, (k) => {
      m.dizzy = k;
    });
    for (let i = 0; i < 3; i++) {
      const p = [G.hero.pos[0] + 0.9, 2 + i * 0.3, 0.8];
      bell(HZ_([7, 12, 19][i]), 0.5);
      await bolt(p, belly(), 0.22, { arc: 0.5, s: 0.4, c: pick([[1, 0.8, 0.3], [1, 0.5, 0.7], [0.4, 0.8, 1]]) });
      hurt({ big: i === 2, soft: i < 2, v: 0.6, quiet: i < 2, clip: i === 2 ? CL.roll : CL.poke });
    }
    await G.wait(0.8);
    m.dizzy = 0;
    m.stop();
    return q.end();
  },
  /* 凑十搬一搬：9+4，先搬一颗过去凑成十；11-2，拿走两颗，看还剩几颗 */
  async maten(o) {
    const t = String(o.t), k = kind(t), [a, c] = nums(t), m = G.mon, plus = k === "add";
    await Gear.cheer();
    await Gear.teach("ma", t);
    m.play(MA.think);
    const b = board("matb"), eq = qEq(t), fr = el("div", "mtf"), pl = el("div", "mtp"), row = el("div", "mtr"), n0 = plus ? a : 10;
    const C = Array.from({ length: 10 }, (_, i) => starCell(i < n0 ? "on1" : "")), D = Array.from({ length: plus ? c : a - 10 }, () => {
      const e = starCell(plus ? "on2" : "on1");
      return e;
    });
    fr.append(...C);
    pl.append(...D);
    if (D.length > 5) pl.classList.add("six_");
    row.append(fr, pl);
    eq.classList.add("mteq");
    b.append(eq, row);
    let nx = n0, left = plus ? 10 - a : c;
    if (plus) {
      D.forEach((e) => e.classList.add("tp_"));
      C[nx].classList.add("nx");
      const line = "m_mk10";
      say(line);
      await tapOut(D, line, () => left, () => D.find((e) => !e._u), (e) => {
        e._u = 1;
        left--;
        const to = C[nx++];
        C.forEach((z) => z.classList.remove("nx"));
        if (left) C[nx].classList.add("nx");
        Snd.play("tick", 1, note(10 - left - 3));
        e.classList.remove("tp_");
        const [x, y] = ctr(to), [u, v2] = ctr(e);
        e.style.zIndex = 4;
        G.tween(0.32, (z) => {
          e.style.transform = "translate(".concat((x - u) * z, "px,").concat((y - v2) * z - Math.sin(z * Math.PI) * 26, "px)");
        }, "io").then(() => {
          to.append(starOn("on2"));
          to.classList.add("hop");
          e.replaceChildren();
          e.style.transform = "";
          e.classList.add("mt0");
          Snd.play("pop", 0.5, 1.3);
        });
      });
      await G.wait(0.42);
      D.forEach((e) => e.classList.remove("tp_"));
      fr.classList.add("ten_");
      Snd.play("power", 0.7);
      await say("n10", { min: 0.6 });
      const r = c - (10 - a);
      eq.append(el("small", "", "10+".concat(r)));
      pl.classList.add("rest");
    } else {
      const S = [...D, ...C.slice().reverse()], line = "m_tk" + c;
      let i = 0;
      S.forEach((e) => e.classList.add("tp_"));
      say(line);
      await tapOut(S, line, () => left, () => S.find((e) => !e._u), (e) => {
        e._u = 1;
        left--;
        i++;
        const s = e.firstChild, [x, y] = ctr(e);
        Snd.play("swish", 0.5, 1.3);
        e.classList.add("mt0");
        popNum(i, m.sp.top(m), "#ffe27a");
        const f = E.unproject(x, y, 1);
        s.remove();
        bolt(f, m.sp.belly(m), 0.28, { arc: 0.3 }).then(() => hurt({ soft: 1, v: 0.5, quiet: i % 2, clip: CL.poke }));
      });
      S.forEach((e) => e.classList.remove("tp_"));
      await G.wait(0.5);
    }
    const miss = await askTiles(t, () => b.classList.add("hp"));
    void miss;
    const Q = eq.querySelector(".q");
    if (Q) Q.textContent = val(t);
    eq.classList.add("ok");
    say("x" + t, { min: 0.9 });
    await heard(1.3);
    await hush(2.4);
    Tray.off();
    const L = [...b.querySelectorAll(".mtc svg")], v = val(t);
    G.dim = 1;
    Cam.to(BAT, 0.4);
    for (let i = 0; i < L.length; i++) {
      const p = ctr(L[i]), last = i === L.length - 1;
      L[i].style.visibility = "hidden";
      bolt(E.unproject(p[0], p[1], 1), m.sp.belly(m), 0.3, { arc: 0.3 }).then(() => {
        if (i % 3 === 0 || last) hurt({ big: last, soft: !last, v: 0.5, quiet: !last && i % 2, clip: last ? CL.flip : CL.poke });
        if (last) popNum(v, m.sp.top(m), "#ffe27a");
      });
      Snd.play("tick", 0.7, note(i));
      await G.wait(0.07);
    }
    b.classList.add("bye");
    await G.wait(0.9);
    b.remove();
    return { t: String(v), sub: "ma", latin: 1, q: [t] };
  },
  /* 分一分：6÷2，一个一个轮流分；3×2，每个盘子放一样多 */
  async share(o) {
    const t = String(o.t), k = kind(t), M = nums(t), m = G.mon, div = k === "div", g = div ? M[1] : M[0], n = div ? M[0] / M[1] : M[1], all = g * n;
    await Gear.cheer();
    await Gear.teach("ma", t);
    m.play(MA.think);
    const b = board("shrb n" + g + (div ? " dv_" : "")), eq = qEq(t), pile = el("div", "shap"), rw = el("div", "shps"), WHO = shuffle(["cat", "dog", "pig", "bunny", "chick", "cow", "sheep", "fox"]).slice(0, g), tot = el("b", "shtt", ""), P = WHO.map((x) => {
      const e = el(div ? "div" : "button", "shpl"), d = el("span", "shdi");
      e.append(picEl(x, "shgu"), d);
      e._d = d;
      return e;
    }), ap = () => picEl("apple", "sha_");
    eq.classList.add("mteq");
    rw.append(...P);
    b.append(eq, pile, rw);
    let done = 0;
    if (div) {
      const A = Array.from({ length: all }, () => {
        const e = el("button", "shab tp_");
        e.append(ap());
        return e;
      });
      pile.append(...A);
      const line = "m_shr";
      say(line);
      await tapOut(A, line, () => all - done, () => A.find((e) => !e._u), (e) => {
        e._u = 1;
        e.classList.remove("tp_");
        const p = P[done % g];
        done++;
        Snd.play("tick", 0.9, note(done - 1));
        const a = ap();
        a.style.visibility = "hidden";
        p._d.append(a);
        const [x, y] = ctr(a), [u, v] = ctr(e), h = E.h * 0.05;
        e.style.zIndex = 5;
        G.tween(0.34, (z) => {
          e.style.transform = "translate(".concat((x - u) * z, "px,").concat((y - v) * z - Math.sin(z * Math.PI) * h, "px)");
        }, "io").then(() => {
          a.style.visibility = "";
          e.style.visibility = "hidden";
          p.classList.remove("hop");
          void p.offsetWidth;
          p.classList.add("hop");
          Snd.play("pop", 0.5, 1.2);
        });
      });
      await G.wait(0.6);
      pile.style.display = "none";
      b.classList.add("asq_");
    } else {
      pile.append(tot);
      P.forEach((e) => e.classList.add("tp_"));
      const line = "m_grp" + n;
      say(line);
      await tapOut(P, line, () => g - done, () => P.find((e) => !e._u), (e) => {
        e._u = 1;
        e.classList.remove("tp_");
        done++;
        const s = done * n;
        for (let i = 0; i < n; i++) {
          const a = ap();
          a.style.animationDelay = i * 0.07 + "s";
          e._d.append(a);
          G.wait(i * 0.07).then(() => Snd.play("pop", 0.5, 1.1 + i * 0.1));
        }
        e.classList.add("hop");
        G.wait(0.12 + n * 0.06).then(() => {
          tot.textContent = s;
          tot.classList.remove("hop");
          void tot.offsetWidth;
          tot.classList.add("hop");
          say("n" + s);
        });
      });
      await heard(1.4);
      await hush(1.6);
      tot.style.visibility = "hidden";
    }
    P.forEach((p) => p.classList.add("ok"));
    Snd.play("up", 0.6);
    await askTiles(t, () => b.classList.add("hp"));
    const Q = eq.querySelector(".q");
    if (Q) Q.textContent = val(t);
    eq.classList.add("ok");
    say("x" + t, { min: 0.9 });
    await heard(1.3);
    await hush(2.4);
    Tray.off();
    G.dim = 1;
    Cam.to(BAT, 0.4);
    for (let i = 0; i < g; i++) {
      const L = [...P[i]._d.children], last = i === g - 1;
      await Promise.all(L.map(async (a, j) => {
        await G.wait(j * 0.05);
        const p = ctr(a);
        a.style.visibility = "hidden";
        await bolt(E.unproject(p[0], p[1], 1), m.sp.belly(m), 0.28, { arc: 0.3, c: [1, 0.3, 0.3] });
      }));
      popNum((i + 1) * n, [m.pos[0] - 0.5, 3.3 + i % 2 * 0.4, 1], "#ffe27a");
      hurt({ big: last, soft: !last, v: 0.6, quiet: i % 2 && !last, clip: last ? CL.flip : i % 2 ? CL.pat : CL.poke });
      await G.wait(0.06);
    }
    b.classList.add("bye");
    await G.wait(0.7);
    b.remove();
    return { t: String(val(t)), sub: "ma", latin: 1, q: [t] };
  }
});
Object.assign(LINES, { m_mk10: "先凑成十！点一点右边的星星，把空格填满！", m_shr: "一个一个，分给大家！点一点苹果！" });
for (let n = 2; n < 7; n++) {
  LINES["m_tk" + n] = "拿走".concat(zhCnt(n), "颗！点一点，拿走它！");
  LINES["m_grp" + n] = "每个盘子，放".concat(zhCnt(n), "个苹果！点一点盘子！");
}
Object.assign(NEWM, { 18: ["snow", "egg"], 19: ["snow", "gone"], 20: ["snow", "stars"], 21: ["bowl", "claw"], 22: ["bowl", "maze"], 23: ["xylo", "bowl"], 24: ["xylo", "fish"], 25: ["xylo", "cake"], 26: ["bowl", "xylo"] });
