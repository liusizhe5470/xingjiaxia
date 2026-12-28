"use strict";
const ROBOT = {
  // 每个图形在机器人身上的位置：x y 宽 高
  star: [78, 0, 44, 44],
  square: [58, 42, 84, 84],
  rect: [50, 122, 100, 72],
  heart: [79, 137, 42, 40],
  circle: [4, 128, 44, 44],
  triangle: [62, 194, 76, 52]
};
const robotIn = (on, col) => {
  const P = (n, x, y, w, h, i) => on.includes(n) ? '<g transform="translate('.concat(x, " ").concat(y, ") scale(").concat(w / 100, " ").concat(h / 100, ')">').concat(shapeIn(n, col[n] || SPAL[i]), "</g>") : '<path d="'.concat(SPATH[n], '" transform="translate(').concat(x, " ").concat(y, ") scale(").concat(w / 100, " ").concat(h / 100, ')" fill="rgba(255,255,255,.12)" stroke="#fff4df" stroke-width="').concat(400 / Math.max(w, h), '" stroke-dasharray="14 10" stroke-linejoin="round"/>');
  let s = "";
  ["rect", "square", "triangle", "star", "heart", "circle"].forEach((n, i) => {
    const [x, y, w, h] = ROBOT[n];
    if (n === "rect") {
      s += '<g transform="translate('.concat(x - 4 * w / 92, " ").concat(y - 26 * h / 48, ") scale(").concat(w / 92, " ").concat(h / 48, ')">').concat(on.includes(n) ? shapeIn("rect", col[n] || SPAL[5]) : '<path d="'.concat(SPATH.rect, '" fill="rgba(255,255,255,.12)" stroke="#fff4df" stroke-width="3" stroke-dasharray="10 7"/>'), "</g>");
      return;
    }
    s += P(n, x, y, w, h, i + 1);
    if (n === "circle") s += P(n, 152, y, w, h, i + 1);
  });
  if (on.includes("square")) s += '<circle cx="84" cy="74" r="9" fill="#fff"/><circle cx="116" cy="74" r="9" fill="#fff"/><circle cx="86" cy="75" r="5" fill="#241c5e"/><circle cx="114" cy="75" r="5" fill="#241c5e"/><path d="M88 94q12 10 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>';
  return s;
};
const ROBOT2 = { moon: [[62, -8, 76, 76, -68]], cube: [[47, 98, 106, 106]], ball: [[58, 21, 84, 84]], cross: [[58, 141, 40, 40, 0, 27.6]], diamond: [[2, 112, 46, 60], [152, 112, 46, 60]], oval: [[34, 191, 64, 64], [102, 191, 64, 64]] }, SOUT = { ball: "M50 7a43 43 0 1 0 .01 0Z", cube: "M50 6 92 28V73L50 96 8 73V28ZM8 28 50 50 92 28M50 50V96" };
const robotIn2 = (on, col, R = ROBOT2) => {
  let s = "";
  Object.keys(R).forEach((n, i) => {
    for (const [x, y, w, h, r, k] of R[n]) s += '<g transform="translate('.concat(x, " ").concat(y, ") scale(").concat(w / 100, " ").concat(h / 100, ")").concat(r ? " rotate(".concat(r, " 50 50)") : "").concat(k ? " translate(50 50) skewY(".concat(k, ") translate(-50 -50)") : "", '">').concat(on.includes(n) ? shapeIn(n, col[n] || SPAL[i]) : '<path d="'.concat(SPATH[n] || SOUT[n], '" fill="rgba(255,255,255,.12)" stroke="#fff4df" stroke-width="').concat(400 / Math.max(w, h), '" stroke-dasharray="14 10" stroke-linejoin="round"/>'), "</g>");
    if ((n === "ball" || n === "hexagon") && on.includes(n)) s += (n === "ball" ? "<g>" : '<g transform="translate(0 10)">') + '<circle cx="84" cy="62" r="10" fill="#fff"/><circle cx="116" cy="62" r="10" fill="#fff"/><circle cx="86" cy="63" r="5.4" fill="#241c5e"/><circle cx="114" cy="63" r="5.4" fill="#241c5e"/><path d="M87 81q13 11 26 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
  });
  return s;
};
const svgTex = async (key, vb, html, S = 384) => {
  if (Pic.T.has(key)) return Pic.T.get(key);
  const [, , w, h] = vb.split(" ").map(Number), i = new Image();
  i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'.concat(vb, '" width="').concat(S, '" height="').concat(Math.round(S * h / w), '">').concat(html, "</svg>"));
  try {
    await i.decode();
  } catch (x) {
    return null;
  }
  return Pic.art(key, () => {
    const c = document.createElement("canvas");
    c.width = S;
    c.height = Math.round(S * h / w);
    c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    return c;
  });
};
Object.assign(Beat, {
  /* 句子火车：听一句话，按顺序请词上车，开过去撞怪兽 */
  async sent(o) {
    const w = o.w, m = G.mon, N = o.toks.length, ask = () => say(o.line);
    m.play(MA.think);
    const b = board("trn" + (N > 3 ? " n4" : ""), 0.7), cars = o.toks.map((t) => {
      const c = el("span", "car_");
      c.append(el("i", ""));
      return c;
    }), lo = picEl("d_loco", "loc");
    b.append(...cars, lo);
    if (o.pic) b.prepend(picEl(o.pic, "tpic"));
    const T = shuffle([...o.toks, ...o.ex || []]).map((t, i) => {
      const e = el("button", "tok " + w);
      e.append(el("b", [...t].length > 5 ? "w6" : [...t].length > 3 ? "w4" : "", t));
      e._v = t;
      shades(e, "--c", BC5[i % 5]);
      return e;
    }), bx = el("div", "toks");
    if (T.length > 1 && T.slice(0, N).every((e, i) => e._v === o.toks[i])) T.push(T.shift());
    bx.append(...T);
    Tray.set(bx);
    Snd.play("whistle", 0.5, 0.8);
    ask();
    let k = 0, miss = 0, idle = 0, rep = 0, aid = false;
    await new Promise((done) => {
      const off = G.on((dt) => {
        idle += dt;
        if (idle > (miss ? 3.5 : 7) && !Hand.fn) {
          aid = true;
          const e = T.find((z) => !z._u && z._v === o.toks[k]);
          if (e) Hand.at(e);
        }
        if (idle > 12) {
          idle = 3;
          if (rep++ < 4) ask();
        }
      });
      T.forEach((e) => tap(e, async () => {
        if (e._u || k >= N) return;
        idle = 0;
        Hand.off();
        if (e._v !== o.toks[k]) {
          miss++;
          Snd.play("no", 0.6);
          e.classList.remove("no");
          void e.offsetWidth;
          e.classList.add("no");
          return;
        }
        e._u = 1;
        const c = cars[k++], i = k;
        Snd.play("tick", 1, note(i * 2));
        await orbFly(e, () => ctr(c), 0.24);
        e.classList.add("gone");
        const g = c.firstChild;
        g.textContent = e._v;
        g.className = [...e._v].length > 5 ? "w6" : [...e._v].length > 3 ? "w4" : "";
        c.classList.add("on");
        Snd.play("clank", 0.5, 1.5);
        if (i === N) {
          off();
          G.wait(0.25).then(done);
        }
      }));
    });
    Hand.off();
    Tray.off();
    Snd.play("ok", 0.9);
    b.classList.add("full");
    for (const t of o.toks) if (ISLE[t] === w) Learn.mark(w, t, t, miss > 1 ? 1 : 0, 0);
    const sp = say(o.full || o.line, { min: 0.8 });
    await heard(1.2);
    for (const c of cars) {
      c.classList.add("hop");
      Snd.play("bounce", 0.3, 1.4);
      await G.wait(0.28);
    }
    await sp;
    await hush(3);
    G.dim = 1;
    Cam.to(BAT, 0.4);
    Snd.play("whistle", 1, 0.9);
    Snd.play("rumble", 0.8, 1.3);
    b.classList.add("go");
    await G.wait(0.62);
    hurt({ big: 1, clip: CL.toss });
    thump(1.2, MX);
    FX.stars(m.sp.belly(m), 20, { v: 6 });
    await G.wait(0.6);
    b.remove();
    await G.wait(0.3);
    void aid;
    return { t: o.toks.find((t) => ISLE[t] === w) || o.toks[0], sub: w, latin: w !== "zh", q: o.toks.filter((t) => ISLE[t] === w) };
  },
  /* 拼机器人：缺哪个图形，就找哪个图形 */
  async robot(o) {
    const n0 = String(o.it[0]).slice(1), two = !ROBOT[n0], RB = ROBOT2[n0] ? ROBOT2 : ROBOT3[n0] ? ROBOT3 : ROBOT, inn = two ? (a, c) => robotIn2(a, c, RB) : robotIn, IT = o.it.map(String).filter((t) => RB[t.slice(1)]), q = Quest(Object.assign({}, o, { it: IT }), IT.length), { m } = q, all = Object.keys(RB), want = IT.map((t) => t.slice(1)), on = all.filter((n) => !want.includes(n)), col = {};
    all.forEach((n, i) => {
      col[n] = SPAL[(i * 3 + 1) % 8];
    });
    m.play(MA.think);
    const b = board("bot"), sv = svgEl("0 0 200 250", "", "rbt"), box = el("div", "opts");
    const draw = () => {
      sv.innerHTML = inn(on, col);
    };
    draw();
    b.append(sv, box);
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const n = q.T.slice(1);
      const F = q.opts(3, 2, 4).map((v, i) => {
        const e2 = el("button", "opt"), c = v === q.T ? col[n] = pick(SPAL) : pick(SPAL);
        e2.append(shapeSvg(v.slice(1), c));
        e2._v = v;
        e2._c = c;
        e2.style.animationDelay = i * 0.08 + "s";
        return e2;
      });
      box.replaceChildren(...F);
      let win;
      const P = new Promise((r2) => {
        win = r2;
      });
      F.forEach((e2) => tap(e2, () => {
        if (q.hold || e2._u) return;
        q.idle = 0;
        if (!q.same(e2._v)) {
          e2._u = 1;
          q.no();
          e2.classList.add("no");
          G.wait(0.4).then(() => e2.classList.add("gone"));
          return;
        }
        q.hold = true;
        win(e2);
      }));
      q.watch(() => {
        const e2 = F.find((z) => q.same(z._v));
        return e2 && ctr(e2);
      });
      const e = await P;
      q.ok();
      const r = sv.getBoundingClientRect(), [x, y, W_, H_] = two ? RB[n][0] : RB[n], k = r.width / 200;
      await orbFly2(e, [r.left + (x + W_ / 2) * k, r.top + (y + H_ / 2) * k]);
      on.push(n);
      draw();
      sv.classList.remove("hop");
      void sv.getBoundingClientRect();
      sv.classList.add("hop");
      Snd.play("clank", 0.9, 1.2 + q.n * 0.06);
      say("x" + q.T, { min: 0.7 });
      await heard(1);
      await G.wait(0.45);
      box.replaceChildren();
    }
    Snd.play("power", 0.9);
    await hush(1.5);
    await G.wait(0.3);
    const tx = await svgTex("rob:" + Math.random(), "0 0 200 250", inn(all, col));
    b.classList.add("bye");
    G.dim = 1;
    await G.wait(0.25);
    b.remove();
    Tray.off();
    Cam.to(ACT, 0.4);
    if (tx) {
      const z = Stk.add(tx, { p: [-1.2, 1.25, 1.2], s: 0.01, w: 0.8 });
      await pop(z, 1.25, 0.3);
      Snd.play("horn", 0.8, 1.3);
      await Arm.S.c(z, m, { t: "robot", v: 1, c: [1, 0.8, 0.3] });
      z.r[2] = 0;
      if (!z.dead) shrink(z, 0.3);
    }
    return q.end();
  },
  /* 拨钟：把红色的短针拨到几点；几点半的时候，长针指着 6，短针拨到两个数中间 */
  async clock(o) {
    const t = String(o.t), H = nums(t)[0], half = H % 1 > 0, m = G.mon;
    m.play(MA.think);
    const b = board("clkb"), sv = svgEl("0 0 100 102", "", "bigc"), tg = el("b", "dig", clkT(t));
    b.append(tg, sv);
    let h = [12, 6, 9, 3].find((v) => v !== H), a = h * 30, miss = 0, idle = 0, rep = 0, aid = false, over = false;
    const draw = () => {
      sv.innerHTML = clockIn(half ? 12.5 : 12).replace(/<path d="M50 55V30"[^>]*>/, '<path d="M50 56V29" stroke="#ff3d4f" stroke-width="9" stroke-linecap="round" transform="rotate('.concat(a, ' 50 50)"/><circle cx="').concat(50 + Math.sin(a * Math.PI / 180) * 21, '" cy="').concat(50 - Math.cos(a * Math.PI / 180) * 21, '" r="7" fill="#fff" stroke="#ff3d4f" stroke-width="3"/>'));
    };
    draw();
    const line = "g" + t, ask = () => say(line);
    ask();
    await new Promise((done) => {
      const ang = (v) => {
        const r = sv.getBoundingClientRect(), x = v.clientX - r.left - r.width / 2, y = v.clientY - r.top - r.height * 0.49;
        return [Math.atan2(x, -y) * 180 / Math.PI, Math.hypot(x, y) / r.width];
      };
      let dn = false, lastH = h;
      const set = (v) => {
        const [g, d] = ang(v);
        if (d < 0.06) return;
        a = (g + 360) % 360;
        const k = (Math.round(a / 30) + 11) % 12 + 1;
        if (k !== lastH) {
          lastH = k;
          Snd.play("tick", 0.6, 1.2);
        }
        draw();
      };
      sv.addEventListener("pointerdown", (v) => {
        if (over) return;
        v.preventDefault();
        Snd.init();
        dn = true;
        idle = 0;
        Hand.off();
        try {
          sv.setPointerCapture(v.pointerId);
        } catch (x) {
        }
        set(v);
      });
      sv.addEventListener("pointermove", (v) => {
        if (dn && !over) {
          idle = 0;
          set(v);
        }
      });
      const up = () => {
        if (!dn || over) return;
        dn = false;
        const z = a / 30, f = z % 1;
        h = half && f > 0.14 && f < 0.86 ? ((z | 0) + 11) % 12 + 1.5 : (Math.round(z) + 11) % 12 + 1;
        a = h * 30;
        draw();
        if (h === H) {
          over = true;
          off();
          done();
        } else {
          miss++;
          Snd.play("no", 0.6);
          m.say("laugh", 0.5);
          if (miss > 1) idle = 5;
          if (half && miss < 3) G.wait(0.8).then(() => {
            if (!over) ask();
          });
        }
      };
      sv.addEventListener("pointerup", up);
      sv.addEventListener("pointercancel", up);
      sv._set = (k) => {
        a = k * 30;
        dn = true;
        up();
      };
      const off = G.on((dt) => {
        idle += dt;
        if (idle > (miss ? 4 : 7) && !Hand.fn) {
          aid = true;
          const t0 = G.time, a0 = a;
          Hand.at(() => {
            const r = sv.getBoundingClientRect(), k = smooth(0.15, 0.85, (G.time - t0) * 0.5 % 1);
            let d = H * 30 - a0;
            if (d > 180) d -= 360;
            if (d < -180) d += 360;
            const g = (a0 + d * k) * Math.PI / 180;
            return [r.left + r.width / 2 + Math.sin(g) * r.width * 0.3, r.top + r.height * 0.49 - Math.cos(g) * r.width * 0.3];
          });
        }
        if (idle > 13) {
          idle = 5;
          if (rep++ < 3) ask();
        }
      });
    });
    Hand.off();
    Learn.mark("ma", t, showT(t), miss > 2 ? 2 : miss ? 1 : 0, aid && !miss ? 0 : 1);
    Snd.play("ok", 0.9);
    sv.classList.add("ring_");
    say("x" + t, { min: 0.8 });
    await heard(1.1);
    await hush(1.6);
    b.classList.add("bye");
    G.dim = 1;
    Cam.to(WIDE, 0.4);
    await G.wait(0.25);
    b.remove();
    const n = Math.min(12, H | 0);
    for (let i = 1; i <= n; i++) {
      Snd.play("tick", 1, 1.5);
      Snd.play("clank", 0.5, 1.6);
      FX.ring([-1.2, 2.2, 1], 2.4, [1, 0.85, 0.4], 0.4);
      popNum(i, m.sp.top(m), "#ffe27a");
      hurt({ soft: i < n, big: i === n, v: 0.4, quiet: i % 3, clip: i === n ? CL.flip : i % 2 ? CL.poke : CL.pat });
      await G.wait(n > 6 ? 0.15 : 0.24);
    }
    await G.wait(0.7);
    return { t: clkT(t), sub: "ma", latin: 1, q: [t] };
  },
  /* 买东西：看价钱，付硬币 */
  async shop(o) {
    const t = String(o.t), N = val(t), P = nums(t), m = G.mon, mi = t.includes("-"), GD = shuffle(["apple", "cake", "milk", "ball", "book", "hat", "pie", "egg"]).slice(0, mi ? 1 : P.length);
    m.play(MA.think);
    const b = board("shp_"), row = el("div", "gds"), pay = el("div", "pay"), ar = el("span", "cns"), cnt = el("b", "cnt", "0"), big = N > 10 ? [10, 1] : N > 5 ? [5, 1] : [1];
    if (mi) {
      const e = el("span", "gd"), c = el("span", "coin c" + P[0]);
      c.append(el("em", "", String(P[0])), el("i", "", "元"));
      e.append(c);
      row.append(e, el("i", "", "−"));
      pay.append(el("i", "", "还剩"));
    }
    GD.forEach((g, i) => {
      const e = el("span", "gd");
      e.append(picEl(g), el("b", "", "".concat(P[mi ? 1 : i], "元")));
      row.append(e);
      if (i < GD.length - 1) row.append(el("i", "", "+"));
    });
    pay.append(ar, cnt, el("i", "", "元"));
    b.append(row, pay);
    const go = el("button", "fire"), w = el("div", "purse");
    go.append(el("b", "", mi ? "好了" : "付钱"));
    const coins = big.map((v) => {
      const e = el("button", "coin c" + v);
      e.append(el("b", "", String(v)), el("i", "", "元"));
      e._v = v;
      return e;
    });
    w.append(...coins, go);
    go.disabled = true;
    Tray.set(w);
    let L = [], miss = 0, idle = 0, rep = 0, aid = false, busy = false;
    const sum = () => L.reduce((p, c) => p + c, 0), ask = () => say("y" + t);
    ask();
    const show = () => {
      ar.replaceChildren(...L.map((v, i) => {
        const e = el("button", "coin sm c" + v);
        e.append(el("b", "", String(v)));
        tap(e, () => {
          if (busy) return;
          L.splice(i, 1);
          idle = 0;
          Snd.play("pop", 0.6, 0.9);
          show();
        });
        return e;
      }));
      const s = sum();
      cnt.textContent = s;
      cnt.classList.remove("hop");
      void cnt.offsetWidth;
      cnt.classList.add("hop");
      go.disabled = !s;
      go.classList.toggle("hot", s === N);
    };
    show();
    coins.forEach((e) => tap(e, () => {
      if (busy || L.length > 14) return;
      idle = 0;
      Hand.off();
      L.push(e._v);
      L.sort((p, c) => c - p);
      Snd.play("clank", 0.5, 1.7);
      Snd.play("tick", 1, note(Math.min(11, L.length)));
      show();
    }));
    const off = G.on((dt) => {
      idle += dt;
      if (idle > 9 && !Hand.fn) {
        aid = true;
        const s = sum();
        Hand.at(s === N ? go : s > N ? ar.lastChild : [...coins].find((e) => e._v <= N - s));
      }
      if (idle > 15) {
        idle = 2;
        if (rep++ < 3) ask();
      }
    });
    for (; ; ) {
      await new Promise((ok) => {
        go.onclick = () => {
          if (!busy && L.length) ok();
        };
      });
      Hand.off();
      idle = 0;
      const s = sum();
      if (s === N) break;
      miss++;
      Snd.play("no", 0.8);
      m.say("laugh", 0.6);
      say(s < N ? mi ? "m_less" : "m_less2" : mi ? "m_over2" : "m_over3");
    }
    busy = true;
    off();
    Voice.stop();
    Learn.mark("ma", t, showT(t), miss > 2 ? 2 : miss ? 1 : 0, aid && !miss ? 0 : 1);
    go.classList.add("win");
    Snd.play("up", 0.9);
    say("x" + t, { min: 0.8 });
    await heard(1.1);
    await hush(1.6);
    Tray.off();
    const E_ = [...row.querySelectorAll(".gd img")].map((i) => ctr(i));
    b.classList.add("bye");
    G.dim = 1;
    Cam.to(BAT, 0.3);
    await G.wait(0.2);
    b.remove();
    for (let i = 0; i < GD.length; i++) {
      const f = Fl.add(picEl(GD[i], "flyap"), { x: E_[i][0] / E.w, y: E_[i][1] / E.h, s: 1.6, bx: 0, by: 0 });
      Snd.play("swish", 0.8, 1 + i * 0.2);
      await Fl.to(f, toMon, 0.34, 1, 0.14);
      f.dead = 1;
      hurt({ big: i === GD.length - 1, soft: i < GD.length - 1, v: 0.8, clip: i === GD.length - 1 ? CL.flip : CL.poke });
    }
    popNum(N, m.sp.top(m), "#ffe27a");
    await G.wait(0.8);
    return { t: String(N), sub: "ma", latin: 1, q: [t] };
  }
});
const orbFly2 = (e, to) => {
  const [x0, y0] = ctr(e), c = e.firstChild.cloneNode(true), o = el("div", "orb2");
  o.append(c);
  o.style.transform = "translate(".concat(x0, "px,").concat(y0, "px) translate(-50%,-50%)");
  $("play").append(o);
  e.style.visibility = "hidden";
  Snd.play("swish", 0.6, 1.3);
  return G.tween(0.3, (k) => {
    o.style.transform = "translate(".concat(lerp(x0, to[0], k), "px,").concat(lerp(y0, to[1], k) - Math.sin(k * Math.PI) * E.h * 0.08, "px) translate(-50%,-50%) scale(").concat(lerp(1, 0.6, k), ")");
  }).then(() => o.remove());
};
const NEWM = { 3: ["slice", "claw"], 4: ["sling", "maze"], 5: ["bridge", "puzzle"], 6: ["fish", "torch"], 7: ["run", "slice"], 8: ["fish", "bridge"], 9: ["sling", "slice"], 10: ["maze", "claw"], 11: ["torch", "run"], 12: ["claw", "maze"], 13: ["fish", "sling"], 14: ["bridge", "run"], 15: ["slice", "torch"], 16: ["sling", "maze"], 17: ["fish", "claw"] };
const gamesTo = (cp) => [...new Set(Object.keys(NEWM).filter((c) => +c <= cp).flatMap((c) => NEWM[c]))].filter((k) => k !== "puzzle");
let lastM = [];
const mixer = (L, n) => {
  var _a;
  const cp = (_a = L.cp) != null ? _a : 0, own = (NEWM[cp] || []).filter((k) => k !== "puzzle"), all = shuffle([...gamesTo(cp), "whack", "zap", "pair", "fly"].filter((k) => k !== "fly" || L.w !== "ma")), R = [];
  for (const k of [...shuffle(own), ...all.filter((k2) => !lastM.includes(k2)), ...all]) if (R.length < n && !R.includes(k)) R.push(k);
  lastM = R.slice();
  return R;
};
const planNew = (L) => {
  const { w, it: A, tp } = L, P = L.pool || { own: [], old: [] }, due = (t) => {
    const m = Learn.mem[t];
    return (m ? m.bad * 2 - Math.min(6, m.streak) * 0.3 : 0.5) + Math.random() * 0.4;
  }, S = shuffle(A).sort((a, b) => due(b) - due(a)), more = [.../* @__PURE__ */ new Set([...P.old, ...P.own])].slice(0, 8), seq = [...S, ...more.slice(0, 2)];
  let i = 0;
  const three = (B = seq) => {
    const R = [];
    while (R.length < Math.min(3, B.length)) {
      const t = B[i++ % B.length];
      if (!R.includes(t)) R.push(t);
    }
    return R;
  };
  const mk = (k, it, x) => {
    const o = Object.assign({ k, w, it, more, ch: L.ch, lv: 2 }, x);
    if (k === "fly" && w !== "ma") o.t = it[0];
    if (k === "zap") {
      o.t = it[0];
      o.it = it.length > 2 ? it : A;
    }
    return o;
  }, sents = SENTS[w + L.cp] || [];
  if (w === "ma") {
    const one = maOne(L), M2 = mixer(L, 3), G3 = (x) => {
      const Q = unlike(x);
      return Q.length > 2 ? Q.slice(0, 3) : Q;
    };
    if (tp === "new") return [one(A[0]), one(A[1]), mk(M2[0], A), one(A[2]), mk(M2[1], A), one(S[0])];
    return [mk(M2[0], G3(three(S))), one(S[0]), one(S[1]), mk(M2[1], G3(three(S))), one(S[2]), mk(M2[2], G3(three(S)))];
  }
  const teach = (t, j) => w === "zh" ? { k: L.cp >= 5 && j % 2 && !NOPIC.has(t) ? "puzzle" : "paint", w, t, it: A } : j === 1 ? { k: "call", w, t, it: A, lv: 1 } : { k: L.cp >= 5 && j ? "puzzle" : "paint", w, t, it: A }, talk = (t) => w === "zh" ? { k: "spell", w, t, it: [t, ...A.filter((x) => x !== t).slice(0, 2)], ch: L.ch } : { k: "call", w, t, it: A, lv: 2 };
  const EAR = { k: "ear", w, it: A }, RD = { k: "read", w };
  if (tp === "new") {
    const M2 = mixer(L, 2);
    return [teach(A[0], 0), teach(A[1], 1), mk(M2[0], A), teach(A[2], 2), w === "en" ? L.i % 5 ? RD : EAR : mk(M2[1], A), talk(S[0])];
  }
  const words = (x) => ({ k: "sent", w, toks: [...x], line: "V" + x, full: "W" + x, ex: shuffle(A.filter((c) => ![...x].includes(c))).slice(0, 1) }), line = (j) => ({ k: "sent", w, toks: sents[j], line: "T".concat(w).concat(L.cp, "_").concat(j), full: "S".concat(w).concat(L.cp, "_").concat(j) });
  if (tp === "mix") {
    const M2 = mixer(L, 3), Q = w === "zh" ? shuffle(WORDS[L.cp]).slice(0, 2).map(words) : [talk(S[0]), talk(S[1])];
    return [mk(M2[0], three()), Q[0], mk(M2[1], three()), w === "en" ? RD : Q[1], talk(S[2]), mk(M2[2], three())];
  }
  if (tp === "sent") {
    const M2 = mixer(L, 3);
    return [line(0), mk(M2[0], three()), line(1), mk(M2[1], three()), line(2), mk(M2[2], three())];
  }
  const M = mixer(L, 4);
  if (w === "en") return [mk(M[0], three()), RD, mk(M[1], three()), talk(S[0]), mk(M[2], three()), RD];
  return [mk(M[0], three()), talk(S[0]), mk(M[1], three()), mk(M[2], three()), talk(S[1]), mk(M[3], three())];
};
