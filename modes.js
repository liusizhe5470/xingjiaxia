"use strict";
const face = (w, t) => w === "ma" ? aEl(t) : el("b", w === "zh" ? "zh" : "wd" + (t.length > 7 ? " w8" : t.length > 5 ? " w6" : t.length > 4 ? " w5" : t.length > 3 ? " w4" : ""), t);
const clue = (w, t) => w === "ma" ? kind(t) === "num" ? numPic(t) : qEl(t) : meanEl(w, t);
const findL = (w, t) => w === "ma" ? "y" + t : ln("h", w, t), textT = (w, t) => w === "ma" ? valT(t) : t, BC5 = ["#ff7fa8", "#ffb224", "#28c3a0", "#3d9bff", "#b566ff"];
const Quest = (o, need, opt = {}) => {
  const w = o.w, m = G.mon, h = G.hero, IT = (w === "ma" ? unlike(o.it) : [...new Set(o.it)]).map(String), more = (o.more || []).map(String).filter((t) => !IT.includes(t));
  const q = { w, m, h, IT, need, n: 0, miss: 0, bad: 0, aid: false, idle: 0, rep: 0, T: null, hold: false, used: [], L: "zma".includes(w) }, pic = el("span", "gp"), gl = q.bar = el("button", "goal ask2");
  let bag = [], prev = null, off = null;
  gl.append(icon("i-say", "gs"), pic);
  q.pips = Array.from({ length: need }, () => {
    const i = el("i");
    gl.append(i);
    return i;
  });
  if (!opt.bare) Tray.set(gl);
  q.ask = () => q.T && say(q.line || findL(w, q.T));
  tap(gl, () => {
    if (!q.hold) q.ask();
  });
  q.next = async () => {
    if (!bag.length) {
      bag = shuffle(IT);
      if (bag.length > 1 && bag[0] === prev) bag.push(bag.shift());
    }
    q.T = prev = o.t && !q.n ? (bag = bag.filter((t) => t !== o.t), String(o.t)) : bag.shift();
    if (!q.used.includes(q.T)) q.used.push(q.T);
    q.bad = q.idle = q.rep = 0;
    q.aid = false;
    pic.innerHTML = "";
    gl._t = null;
    q.ask();
    await heard(1.5);
    pic.append(clue(w, q.T));
    gl._t = q.T;
    return q.T;
  };
  q.same = (v) => w === "ma" ? ansId(v) === ansId(q.T) : v === q.T;
  q.id = (t) => w === "ma" ? ansId(t) : t;
  q.others = (k) => {
    const S = [], add = (v) => {
      v = q.id(v);
      if (!q.same(v) && !S.includes(v)) S.push(v);
    };
    if (w === "ma") {
      const K = isN(q.T) ? "num" : kind(q.T);
      shuffle([...IT.filter((t) => (isN(t) ? "num" : kind(t)) === K), ...rivals(q.T)]).forEach(add);
    } else {
      shuffle(IT).forEach(add);
      shuffle(more).forEach(add);
    }
    return S.slice(0, k);
  };
  q.opts = (k) => shuffle([q.id(q.T), ...q.others(k - 1)]);
  q.ok = () => {
    if (off) off();
    off = null;
    Hand.off();
    Learn.mark(w, q.T, w === "ma" ? showT(q.T) : q.T, Math.min(2, q.bad), q.aid && !q.bad ? 0 : 1);
    if (q.pips[q.n]) q.pips[q.n].classList.add("on");
    Snd.play("ok", 0.7, 1 + q.n * 0.04);
    Snd.play("tick", 1, note(q.n * 2));
    q.n++;
  };
  q.no = () => {
    q.bad++;
    q.miss++;
    q.idle = 0;
    Hand.off();
    Snd.play("no", 0.7);
    m.say("laugh", 0.5);
    say("x_no", { soft: 1 });
  };
  q.watch = (find, wait = 7) => {
    if (off) off();
    off = G.on((dt) => {
      if (q.hold) return;
      q.idle += dt;
      if (q.idle > (q.bad ? 2.6 : w === "ma" ? wait + 3 : wait) && !Hand.fn) {
        const p = find();
        if (p) {
          if (!q.bad) q.aid = true;
          Hand.at(() => q.hold ? null : find());
        }
      }
      if (q.idle > 13) {
        q.idle = 5;
        if (q.rep++ < 3) q.ask();
      }
    });
  };
  q.shoot = async (el_, last = q.n >= need, o2 = {}) => {
    h.play(q.n % 2 ? HA.jabR : HA.jabL);
    const p = ctr(el_), a = E.unproject(p[0], p[1], 1);
    await bolt(a, m.sp.belly(m), 0.28, { arc: 0.3 });
    popNum(w === "ma" && isN(q.T) ? val(q.T) : q.n, m.sp.top(m), "#ffe27a");
    hurt({ big: last, soft: !last, v: 0.75, clip: last ? CL.flip : q.n % 2 ? CL.poke : CL.pat, ...o2 });
  };
  q.end = async () => {
    if (off) off();
    Hand.off();
    Tray.off();
    G.dim = 1;
    await G.wait(0.45);
    return { t: textT(w, q.T), sub: w, latin: w !== "zh" && !(w === "ma" && kind(q.T) === "shp"), q: q.used };
  };
  return q;
};
const sect = (a, b, p) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], z = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1));
  return Math.hypot(a[0] + dx * z - p[0], a[1] + dy * z - p[1]);
};
const px = (f) => [f.x * E.w, f.y * E.h], gone_ = (f, d = 0.25) => {
  if (f.dead) return;
  f.used = 1;
  const s = f.s;
  G.tween(d, (z) => {
    f.s = s * (1 - z);
  }).then(() => {
    f.dead = 1;
  });
};
const drag = (area, dn, mv, up) => {
  const D = (v) => {
    v.preventDefault();
    Snd.init();
    dn(v);
  }, M = (v) => mv(v), U = (v) => up && up(v);
  area.classList.add("live");
  area.addEventListener("pointerdown", D);
  area.addEventListener("pointermove", M);
  area.addEventListener("pointerup", U);
  area.addEventListener("pointercancel", U);
  return () => {
    area.classList.remove("live");
    area.removeEventListener("pointerdown", D);
    area.removeEventListener("pointermove", M);
    area.removeEventListener("pointerup", U);
    area.removeEventListener("pointercancel", U);
  };
};
const board = (cls, dim = 0.55) => {
  const b = el("div", "brd " + cls);
  $("play").append(b);
  G.dim = dim;
  Cam.to(PNT, 0.6);
  Snd.play("card", 0.5, 1.4);
  return b;
};
const inB = (b, x, y) => {
  const r = b.getBoundingClientRect();
  return [(r.left + r.width * x) / E.w, (r.top + r.height * y) / E.h];
};
Object.assign(Beat, {
  /* 切切乐：手指一划，把要找的切开 */
  async slice(o) {
    const q = Quest(o, o.need || 5), { w, m, h } = q;
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    let F = [], last = null, win = null, k0 = 0;
    const halves = (f) => {
      [0, 1].forEach((i) => {
        const e = f.el.cloneNode(true);
        e.style.clipPath = i ? "polygon(-20% 58%,120% 42%,120% 130%,-20% 130%)" : "polygon(-20% -20%,120% -20%,120% 42%,-20% 58%)";
        const x = f.x, y = f.y, r = f.r, g = Fl.add(e, { x, y, r, s: 1, bx: 0, by: 0 });
        G.tween(0.7, (k) => {
          g.x = x + (i ? -0.1 : 0.1) * k;
          g.y = y + (i ? 0.5 : 0.42) * k * k - (i ? 0 : 0.12 * k);
          g.r = r + (i ? -1.5 : 1.5) * k;
        }, "lin").then(() => {
          g.dead = 1;
        });
      });
      f.dead = 1;
    };
    const cut = (f) => {
      if (f.used || q.hold || !win) return;
      f.used = 1;
      const p = E.unproject(...px(f), 1);
      Snd.play("swish", 0.9, 1.3);
      q.idle = 0;
      if (!q.same(f.v)) {
        q.no();
        f.el.classList.add("no");
        const y = f.y;
        G.tween(0.5, (z) => {
          f.y = y + z * 0.6;
          f.r = z * 6;
          f.s = 1 - z * 0.4;
        }, "in").then(() => {
          f.dead = 1;
        });
        return;
      }
      q.hold = true;
      for (let i = 0; i < 20; i++) E.spawn({ p: [...p], v: FX.dir(rand(1.5, 5), 2), g: 9, img: 10, s: rand(0.05, 0.14), life: 0.8, c: rgb01(f.c).map((v) => v * 0.7 + 0.3), add: 0 });
      FX.stars(p, 8);
      Snd.play("splat", 0.7, 1.4);
      win(f);
    };
    const wave = () => {
      const X = shuffle([0.24, 0.5, 0.76]);
      q.opts(3).forEach((v, i) => {
        const c = BC5[k0++ % 5], b = el("button", "bub hard"), T = 3.2, H = 0.74 + rand(0.08), spin = rand(-0.5, 0.5), vx = (0.5 - X[i]) * 0.05;
        shades(b, "--b", c);
        b.append(face(w, v));
        const f = Fl.add(b, { x: X[i], y: 1.12, v, c, bx: 0, by: 0 });
        let t = -i * 0.16;
        f.fn = (g, dt) => {
          if (g.used) return;
          t += dt;
          const k = t / T;
          g.y = 1.12 - H * 4 * k * (1 - k);
          g.x += vx * dt;
          g.r += spin * dt;
          if (k >= 1) {
            g.used = 1;
            g.dead = 1;
          }
        };
        tap(b, () => cut(f));
        F.push(f);
      });
      Snd.play("swish", 0.5, 0.9);
    };
    const off = drag($("play"), (v) => {
      last = [v.clientX, v.clientY];
    }, (v) => {
      if (!last) return;
      const p = [v.clientX, v.clientY];
      for (const f of F) if (!f.used && sect(last, p, px(f)) < f.el.offsetWidth * 0.5) cut(f);
      for (let i = 0; i < 3; i++) E.spawn({ p: E.unproject(lerp(last[0], p[0], i / 3), lerp(last[1], p[1], i / 3), 2), v: [0, 0, 0], img: 0, s: 0.22, s2: 0.02, life: 0.26, c: [0.7, 0.95, 1], fade: (z) => 1 - z });
      last = p;
    }, () => {
      last = null;
    }), again = G.on(() => {
      if (win && !q.hold && F.length && F.every((f) => f.used)) {
        F = [];
        wave();
      }
    });
    while (q.n < q.need) {
      q.hold = false;
      await q.next();
      F = [];
      const P = new Promise((r) => {
        win = r;
      });
      wave();
      q.watch(() => {
        const f2 = F.find((z) => !z.used && q.same(z.v) && z.y < 0.82);
        return f2 && px(f2);
      });
      const f = await P;
      win = null;
      halves(f);
      q.ok();
      F.forEach((z) => {
        if (!z.used) gone_(z);
      });
      await q.shoot(f.el);
      await G.wait(0.3);
    }
    again();
    off();
    return q.end();
  },
  /* 钓鱼：点哪条鱼，鱼钩就去钓哪条 */
  async fish(o) {
    const q = Quest(o, o.need || 4), { w, m, h } = q;
    m.play(MA.think);
    const b = board("tank"), hk = el("div", "hook"), hx = { x: 0.5, y: 0.06 };
    b.append(el("i", "surf"), hk);
    const line = () => {
      hk.style.left = hx.x * 100 + "%";
      hk.style.height = Math.max(2, hx.y * 100) + "%";
    };
    line();
    for (let i = 0; i < 7; i++) {
      const e = el("i", "bbl");
      e.style.cssText = "left:".concat(8 + i * 13, "%;animation-delay:").concat(-i * 0.9, "s");
      b.append(e);
    }
    const W_ = [picEl("d_weed", "wd1"), picEl("d_coral", "wd2")];
    b.append(...W_);
    const go = (x, y, d = 0.32) => {
      const a = hx.x, c = hx.y;
      return G.tween(d, (k) => {
        hx.x = lerp(a, x, k);
        hx.y = lerp(c, y, k);
        line();
      });
    };
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const V = q.opts(4), F = V.map((v, i) => {
        const e = el("button", "fsh"), im = picEl(["d_fish", "d_tropic", "d_puffer", "d_dolphin"][(i + q.n) % 4]), g = el("span", "lbl");
        g.append(face(w, v));
        e.append(im, g);
        e._v = v;
        b.append(e);
        const f2 = { e, im, v, x: rand(0.12, 0.88), y: 0.24 + i * 0.19, d: Math.random() < 0.5 ? -1 : 1, sp: rand(0.055, 0.09), t: rand(6) };
        e.style.animationDelay = i * 0.08 + "s";
        return f2;
      });
      Snd.play("blub", 0.6);
      let win;
      const P = new Promise((r) => {
        win = r;
      });
      const off = G.on((dt) => {
        for (const f2 of F) {
          if (f2.got) continue;
          f2.t += dt;
          f2.x += f2.d * f2.sp * dt * (f2.run ? 5 : 1);
          if (f2.x < 0.09) f2.d = 1;
          if (f2.x > 0.91) f2.d = -1;
          f2.run = Math.max(0, (f2.run || 0) - dt);
          f2.e.style.left = f2.x * 100 + "%";
          f2.e.style.top = (f2.y + Math.sin(f2.t * 1.6) * 0.018) * 100 + "%";
          f2.im.style.transform = "scaleX(".concat(f2.d > 0 ? -1 : 1, ")");
        }
      });
      F.forEach((f2) => tap(f2.e, async () => {
        if (q.hold || f2.got) return;
        q.hold = true;
        q.idle = 0;
        Hand.off();
        f2.got = 1;
        Snd.play("swish", 0.6, 0.8);
        await go(f2.x, f2.y - 0.05);
        if (q.same(f2.v)) return win(f2);
        q.no();
        f2.e.classList.add("no");
        await G.wait(0.35);
        f2.e.classList.remove("no");
        f2.got = 0;
        f2.run = 1;
        await go(0.5, 0.06, 0.3);
        q.hold = false;
      }));
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v));
        return f2 && ctr(f2.e);
      });
      const f = await P;
      q.ok();
      Snd.play("up", 0.6);
      const y0 = f.y;
      f.e.classList.add("up");
      await Promise.all([go(hx.x, 0.02, 0.4), G.tween(0.4, (k) => {
        f.e.style.top = lerp(y0, 0.02, k) * 100 + "%";
      })]);
      off();
      q.shoot(f.e);
      orbFly(f.e, toMon, 0.34);
      F.forEach((z) => z.e.remove());
      splash(m.sp.belly(m), 12);
      await G.wait(0.75);
    }
    b.classList.add("bye");
    await G.wait(0.3);
    b.remove();
    return q.end();
  },
  /* 抓娃娃：爪子去抓写着它的那个球 */
  async claw(o) {
    const q = Quest(o, o.need || 4), { w, m } = q;
    m.play(MA.think);
    const b = board("mach"), cl = picEl("d_claw", "claw"), rp = el("i", "rope");
    b.append(rp, cl);
    const c = { x: 0.5, y: 0.12 }, put = () => {
      cl.style.left = c.x * 100 + "%";
      cl.style.top = c.y * 100 + "%";
      rp.style.left = c.x * 100 + "%";
      rp.style.height = c.y * 100 + "%";
    };
    put();
    const go = (x, y, d) => {
      const a = c.x, e = c.y;
      return G.tween(d, (k) => {
        c.x = lerp(a, x, k);
        c.y = lerp(e, y, k);
        put();
      });
    };
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const F = q.opts(4).map((v, i, A) => {
        const e = el("button", "cpsl");
        shades(e, "--b", BC5[(i + q.n) % 5]);
        e.append(face(w, v));
        e._v = v;
        e.style.left = (i + 0.5) / A.length * 88 + 6 + "%";
        e.style.animationDelay = i * 0.07 + "s";
        b.append(e);
        return { e, v, x: ((i + 0.5) / A.length * 88 + 6) / 100 };
      });
      Snd.play("bounce", 0.5, 1.4);
      let win, t = 0;
      const P = new Promise((r) => {
        win = r;
      });
      const sway = G.on((dt) => {
        if (q.hold) return;
        t += dt;
        c.x = 0.5 + Math.sin(t * 0.8) * 0.38;
        put();
      });
      F.forEach((f2) => tap(f2.e, async () => {
        if (q.hold || f2.got) return;
        q.hold = true;
        q.idle = 0;
        Hand.off();
        Snd.play("engine", 0.3, 1.8);
        await go(f2.x, 0.12, 0.35);
        await go(f2.x, 0.56, 0.34);
        Snd.play("clank", 0.7, 1.4);
        if (q.same(f2.v)) return win(f2);
        q.no();
        f2.e.classList.add("no");
        await go(f2.x, 0.12, 0.34);
        f2.e.classList.remove("no");
        t = Math.asin(clamp((f2.x - 0.5) / 0.38, -1, 1)) / 0.8;
        q.hold = false;
      }));
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v));
        return f2 && ctr(f2.e);
      });
      const f = await P;
      q.ok();
      f.e.classList.add("held");
      G.tween(0.42, (k) => {
        f.e.style.transform = "translate(-50%,".concat(-k * 16, "em)");
      });
      await go(f.x, 0.12, 0.42);
      sway();
      Snd.play("pop", 1);
      FX.stars(E.unproject(...ctr(f.e), 1.5), 10);
      q.shoot(f.e);
      orbFly(f.e, toMon, 0.34);
      F.forEach((z) => z.e.remove());
      await G.wait(0.8);
    }
    b.classList.add("bye");
    await G.wait(0.3);
    b.remove();
    return q.end();
  },
  /* 过河：一排三块石头，踩对了才跳得过去 */
  async bridge(o) {
    const q = Quest(o, o.need || 4), { w, m, h } = q, X = (i) => -1.7 + i * (3.5 / (q.need - 1 || 1)), Z = [-2, 0.35, 2.7], WA = Pic.art("#river", () => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 512, 0);
      g.addColorStop(0, "rgba(40,130,240,0)");
      g.addColorStop(0.08, "#2f8df2");
      g.addColorStop(0.5, "#46b4ff");
      g.addColorStop(0.92, "#2f8df2");
      g.addColorStop(1, "rgba(40,130,240,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 512, 512);
      x.strokeStyle = "rgba(255,255,255,.35)";
      x.lineWidth = 7;
      x.lineCap = "round";
      const r = rng(4);
      for (let i = 0; i < 46; i++) {
        const a = 50 + r() * 400, b = r() * 500, l = 14 + r() * 30;
        x.beginPath();
        x.moveTo(a, b);
        x.quadraticCurveTo(a + l / 2, b - 9, a + l, b);
        x.stroke();
      }
      return c;
    });
    Cam.to({ eye: [0, 9.6, 12.2], tgt: [0, 0.75, 0.2], fov: E.asp < 1 ? 0.72 : 0.56, shift: 0.17 }, 0.7);
    const wa = Props.add("stk", { set: "stk", tex: WA, w: 0.56, a: 1, p: [0.1, 0.04, 0.4], s: 0.01, r: [-Math.PI / 2, 0, 0], nosh: 1, keep: 1 });
    Snd.play("water", 0.8, 0.8);
    G.tween(0.5, (k) => {
      wa.s = 4.9 * k;
    });
    const rip = G.on(() => {
      if (Math.random() < 0.14) E.spawn({ p: [rand(-2, 2), 0.1, rand(-1.5, 3)], v: [0, 0, 0], img: 3, s: 0.05, s2: 0.4, life: 1.1, c: [0.8, 0.95, 1], a: 0.5 });
    });
    const tx = await Pic.tex("d_stone");
    h.stop();
    await G.wait(0.3);
    while (q.n < q.need) {
      const i = q.n, last = i === q.need - 1;
      q.hold = true;
      await q.next();
      q.hold = false;
      const V = q.opts(3), F = V.map((v, j) => {
        const s = Props.add("stk", { set: "stk", tex: tx, w: 1, a: 1, p: [X(i), 0.12, Z[j]], s: 0.01, r: [-0.7, 0, 0], nosh: 1, keep: 1 }), b2 = el("button", "sgn " + w);
        b2.append(face(w, v));
        pop(s, 0.62, 0.3);
        const f2 = Fl.add(b2, { s: 0, bx: 0, by: 0, v, st: s });
        f2.fn = (g) => {
          const p = E.project([s.p[0], s.p[1] + 0.74, s.p[2] - 0.1]);
          g.x = p[0] / E.w;
          g.y = p[1] / E.h;
        };
        G.wait(j * 0.09).then(() => {
          Snd.play("blub", 0.4, 1 + j * 0.15);
          G.tween(0.3, (k) => {
            f2.s = k * (E.asp < 1 ? 0.7 : 0.74);
          }, "back");
        });
        return f2;
      });
      let win;
      const P = new Promise((r) => {
        win = r;
      });
      F.forEach((f2) => tap(f2.el, async () => {
        if (q.hold || f2.used) return;
        q.idle = 0;
        Hand.off();
        if (q.same(f2.v)) {
          q.hold = true;
          win(f2);
          return;
        }
        f2.used = 1;
        q.no();
        f2.el.classList.add("no");
        splash([...f2.st.p], 14);
        Snd.play("water", 0.5, 1.6);
        await G.wait(0.3);
        G.tween(0.35, (k) => {
          f2.st.p[1] = 0.12 - k * 0.9;
          f2.s *= 1 - k * 0.4;
        }).then(() => {
          f2.dead = 1;
          f2.st.dead = 1;
        });
      }));
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v) && !z.used);
        return f2 && px(f2);
      });
      const f = await P;
      q.ok();
      const a = [...h.pos], b = [X(i), 0.22, f.st.p[2]];
      f.el.classList.add("yes");
      Snd.play("swish", 0.7, 1.2);
      h.play([[0, {}], [0.16, { shL: [-2.4, 0, 0.5], shR: [-2.4, 0, -0.5], fL: [0.1, 0.3, 0.2], fR: [-0.1, 0.3, -0.2] }, "out"], [0.4, {}]]);
      await G.tween(0.42, (k) => {
        h.pos = [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * 1.1, lerp(a[2], b[2], k)];
      }, "lin");
      Snd.play("step", 0.9, 1.2);
      f.st.jv = -5;
      for (let k = 0; k < 8; k++) E.spawn({ p: [b[0] + rand(-0.5, 0.5), 0.2, f.st.p[2]], v: FX.dir(1.4, 1.6), g: 8, img: 10, s: rand(0.05, 0.1), life: 0.6, c: [0.7, 0.9, 1], add: 0.1 });
      F.forEach((z) => {
        if (!z.used) gone_(z, 0.2);
        if (z !== f) shrink(z.st, 0.3);
      });
      bolt(h.at("wrR", 0, -0.2, 0.2), m.sp.belly(m), 0.25, {}).then(() => hurt({ soft: !last, big: last, v: 0.6, clip: last ? CL.flip : CL.poke }));
      await G.wait(0.45);
    }
    rip();
    await new Promise((ok) => h.play(HA.dash, { hold: true, at: [[0.26, ok]] }));
    hurt({ big: 1, clip: CL.toss });
    Snd.play("ko", 0.7);
    h.act = null;
    h.r.x = 0;
    const p0 = [...h.pos];
    Props.list.forEach((z) => {
      if (z.set === "stk" && z.keep) shrink(z, 0.4);
    });
    await G.tween(0.55, (k) => {
      h.pos = [lerp(p0[0], HX, k), Math.sin(k * Math.PI) * 1.2 + p0[1] * (1 - k), p0[2] * (1 - k)];
    });
    h.pos = [HX, 0, 0];
    await G.wait(0.4);
    return q.end();
  },
  /* 手电筒：黑漆漆的，照一照，找到它 */
  async torch(o) {
    const q = Quest(o, o.need || 4), { w, m } = q;
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.7);
    const dk = el("div", "dark_"), L = { x: 0.5, y: 0.45, s: 0 };
    $("play").append(dk);
    const put = () => {
      dk.style.setProperty("--x", L.x * 100 + "%");
      dk.style.setProperty("--y", L.y * 100 + "%");
      dk.style.opacity = L.s;
    };
    put();
    Snd.play("wind", 0.4, 0.7);
    G.tween(0.5, (k) => {
      L.s = k;
      put();
    });
    const R = () => Math.min(E.w, E.h) * 0.19, S = E.asp < 1 ? [[0.2, 0.22], [0.74, 0.2], [0.5, 0.38], [0.2, 0.54], [0.78, 0.52], [0.46, 0.66]] : [[0.13, 0.27], [0.36, 0.24], [0.62, 0.27], [0.86, 0.3], [0.24, 0.56], [0.5, 0.54], [0.76, 0.58]];
    let F = [], d0 = null, t0 = 0, win = null;
    const lit = (f) => Math.hypot(f.x * E.w - L.x * E.w, f.y * E.h - L.y * E.h) < R() * 1.15;
    const hit = (f) => {
      if (q.hold || f.used || !win) return;
      q.idle = 0;
      Hand.off();
      if (q.same(f.v)) {
        q.hold = true;
        win(f);
        return;
      }
      f.used = 1;
      q.no();
      f.el.classList.add("no");
      G.wait(0.35).then(() => gone_(f));
    };
    const off = drag($("play"), (v) => {
      d0 = [v.clientX, v.clientY];
      t0 = performance.now();
      L.x = v.clientX / E.w;
      L.y = v.clientY / E.h;
      put();
      q.idle = Math.min(q.idle, 4);
    }, (v) => {
      if (!d0) return;
      L.x = v.clientX / E.w;
      L.y = v.clientY / E.h;
      put();
      Hand.off();
      q.idle = Math.min(q.idle, 4);
    }, (v) => {
      if (d0 && Math.hypot(v.clientX - d0[0], v.clientY - d0[1]) < 24 && performance.now() - t0 < 700) {
        const f = F.find((z) => !z.used && Math.hypot(z.x * E.w - v.clientX, z.y * E.h - v.clientY) < z.el.offsetWidth * 0.62);
        if (f) hit(f);
      }
      d0 = null;
    });
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const V = q.opts(5), P = shuffle(S).sort((a, b) => 0);
      F = V.map((v, i) => {
        const b = el("span", "bub hard");
        shades(b, "--b", BC5[(i + q.n) % 5]);
        b.append(face(w, v));
        const f2 = Fl.add(b, { x: P[i][0], y: P[i][1], s: 1, v, by: 6e-3 });
        dk.before(b);
        return f2;
      });
      let first = true;
      const A = new Promise((r) => {
        win = r;
      });
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v));
        if (first && !lit(f2)) {
          first = false;
          G.tween(0.8, (k) => {
            L.x = lerp(L.x, f2.x, k);
            L.y = lerp(L.y, f2.y, k);
            put();
          });
        }
        return px(f2);
      }, 9);
      const f = await A;
      win = null;
      q.ok();
      G.tween(0.2, (k) => {
        L.s = 1 - k * 0.6;
        put();
      });
      f.el.classList.add("yes");
      await q.shoot(f.el);
      F.forEach((z) => {
        if (!z.dead) gone_(z, 0.2);
      });
      await G.wait(0.35);
      G.tween(0.25, (k) => {
        L.s = 0.4 + k * 0.6;
        put();
      });
    }
    off();
    G.tween(0.3, (k) => {
      L.s = 1 - k;
      put();
    }).then(() => dk.remove());
    return q.end();
  },
  /* 弹弓：往后一拉，瞄准写着它的小捣蛋 */
  async sling(o) {
    const q = Quest(o, o.need || 5), { w, m, h } = q, P3 = E.asp < 1 ? [[-0.4, 3.7, 0.4], [0.9, 2.3, 1.2], [-0.6, 1, 1.8]] : [[-0.3, 3.05, 0.4], [1.05, 1.95, 1.2], [-0.35, 0.75, 1.9]];
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.9);
    m.play(MA.jump);
    const sl = el("div", "slg"), ba = el("i", "ball"), cv = $("trail"), x = cv.getContext("2d");
    ba.append(starSvg());
    sl.append(ba);
    const F0 = Fl.add(sl, { x: E.asp < 1 ? 0.2 : 0.17, y: E.asp < 1 ? 0.62 : 0.66, bx: 0, by: 0 });
    cv.hidden = false;
    const fit = () => {
      cv.width = innerWidth;
      cv.height = innerHeight;
    };
    fit();
    let F = [], pull = null, aim = null, win = null;
    const at = () => [F0.x * E.w, F0.y * E.h - E.h * 0.04];
    const I = P3.map((p, i) => {
      const z = Props.add("imp", { p: m.sp.mouth(m), s: 0.01, r: [0, -0.2, 0], tint: [[0.55, 0.95, 0.15, 0.8], [1, 0.55, 0.12, 0.82], [0.2, 0.8, 1, 0.8]][i], ph: i, keep: 1 });
      z.fn = (g) => {
        if (!g.go) {
          g.p = [p[0], p[1] + Math.sin(G.time * 2 + i * 2) * 0.1, p[2]];
          g.r[2] = Math.sin(G.time * 3 + i) * 0.1;
        }
      };
      return z;
    });
    const pick_ = (v) => {
      const a = at(), dx = a[0] - v[0], dy = a[1] - v[1], l = Math.hypot(dx, dy);
      if (l < E.h * 0.035) return null;
      const L = F.filter((f) => !f.used).map((f) => {
        const p = px(f), b = Math.atan2(p[1] - a[1], p[0] - a[0]) - Math.atan2(dy, dx);
        return [Math.abs(Math.atan2(Math.sin(b), Math.cos(b))), f];
      }).sort((p, r) => p[0] - r[0]);
      return L[0] && L[0][0] < 1.1 ? L[0][1] : null;
    };
    const draw = () => {
      if (cv.width !== innerWidth || cv.height !== innerHeight) fit();
      x.clearRect(0, 0, cv.width, cv.height);
      const a = at(), b = pull || a, U = Math.min(innerWidth, innerHeight), s = U * 0.045;
      x.lineCap = "round";
      x.lineWidth = U * 0.014;
      x.strokeStyle = "#7a3b12";
      for (const k of [-1, 1]) {
        x.beginPath();
        x.moveTo(a[0] + k * s, a[1] - s * 0.2);
        x.lineTo(b[0], b[1]);
        x.stroke();
      }
      ba.style.transform = "translate(".concat(b[0] - F0.x * E.w, "px,").concat(b[1] - F0.y * E.h, "px) translate(-50%,-50%)");
      if (aim) {
        const p = px(aim), mx_ = (a[0] + p[0]) / 2, my = Math.min(a[1], p[1]) - U * 0.14;
        x.fillStyle = "rgba(255,240,170,.95)";
        for (let i = 1; i < 12; i++) {
          const t = i / 12, u = 1 - t;
          x.beginPath();
          x.arc(u * u * a[0] + 2 * u * t * mx_ + t * t * p[0], u * u * a[1] + 2 * u * t * my + t * t * p[1], U * 8e-3 * (1.4 - t * 0.6), 0, 7);
          x.fill();
        }
      }
    };
    const fire = async (f) => {
      if (q.hold || !win || f.used) return;
      q.hold = true;
      q.idle = 0;
      Hand.off();
      F.forEach((z) => z.el.classList.remove("aim"));
      aim = null;
      pull = null;
      Snd.play("swish", 1, 1.2);
      h.play(HA.push);
      const a = at(), e = el("i", "ball fly_");
      e.append(starSvg());
      const g = Fl.add(e, { x: a[0] / E.w, y: a[1] / E.h, bx: 0, by: 0 }), x0 = g.x, y0 = g.y;
      await G.tween(0.36, (k) => {
        const p = px(f);
        g.x = lerp(x0, p[0] / E.w, k);
        g.y = lerp(y0, p[1] / E.h, k) - Math.sin(k * Math.PI) * 0.13;
        g.r = k * 9;
      }, "lin");
      g.dead = 1;
      if (q.same(f.v)) return win(f);
      f.used = 1;
      q.no();
      f.el.classList.add("no");
      f.i.jv = 6;
      await G.wait(0.4);
      gone_(f);
      G.tween(0.25, (k) => {
        f.i.s = 0.5 * (1 - k);
      });
      q.hold = false;
    };
    const off = drag($("play"), (v) => {
      const p = [v.clientX, v.clientY], a = at();
      if (!q.hold && Math.hypot(p[0] - a[0], p[1] - a[1]) < E.h * 0.24) {
        pull = p;
        q.idle = 0;
        Hand.off();
        Snd.play("tick", 0.5, 0.6);
      }
    }, (v) => {
      if (!pull) return;
      const a = at(), M_ = E.h * 0.22, dx = v.clientX - a[0], dy = v.clientY - a[1], l = Math.hypot(dx, dy), k = Math.min(1, M_ / l);
      pull = [a[0] + dx * k, a[1] + dy * k];
      const f = pick_(pull);
      if (f !== aim) {
        if (aim) aim.el.classList.remove("aim");
        aim = f;
        if (f) {
          f.el.classList.add("aim");
          Snd.play("tick", 0.5, 1.4);
        }
      }
    }, () => {
      if (!pull) return;
      const f = aim;
      pull = null;
      if (f) fire(f);
    }), tk = G.on(draw);
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const V = q.opts(3);
      F = I.map((z, i) => {
        z.go = 0;
        z.s = 0.01;
        G.tween(0.3, (k) => {
          z.s = 0.5 * k;
        }, "back");
        const b2 = el("button", "sgn " + w);
        b2.append(face(w, V[i]));
        const f2 = Fl.add(b2, { s: 0, bx: 0, by: 0, v: V[i], i: z });
        f2.fn = (g) => {
          const p = E.project([z.p[0], z.p[1] + 0.82, z.p[2]]);
          g.x = p[0] / E.w;
          g.y = p[1] / E.h;
        };
        G.wait(i * 0.08).then(() => {
          Snd.play("pop", 0.6, 0.9 + i * 0.15);
          G.tween(0.3, (k) => {
            f2.s = k * 0.88;
          }, "back");
        });
        tap(b2, () => fire(f2));
        return f2;
      });
      const A = new Promise((r) => {
        win = r;
      });
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v));
        return f2 && px(f2);
      });
      const f = await A;
      win = null;
      q.ok();
      f.el.classList.add("yes");
      f.i.go = 1;
      FX.stars([...f.i.p], 10);
      Snd.play("bounce", 1, 1.2);
      const b = m.sp.belly(m), last = q.n >= q.need;
      await moveTo(f.i, [b[0], b[1] + 0.4, b[2]], 0.32, { h: 1, spin: 9, ez: "in" });
      hurt({ soft: !last, big: last, v: 0.7, clip: last ? CL.flip : CL.poke });
      f.i.s = 0.01;
      F.forEach((z, i) => {
        if (!z.dead) gone_(z, 0.2);
        if (z !== f) G.tween(0.2, (k) => {
          z.i.s = Math.min(z.i.s, 0.5 * (1 - k) + 0.01);
        });
      });
      await G.wait(0.45);
    }
    tk();
    off();
    x.clearRect(0, 0, cv.width, cv.height);
    cv.hidden = true;
    F0.dead = 1;
    I.forEach((z) => {
      z.dead = 1;
    });
    return q.end();
  },
  /* 走迷宫：只踩写着它的格子，一路走到怪兽面前 */
  async maze(o) {
    const q = Quest(o, 2), { w, m } = q;
    m.play(MA.think);
    const V_ = E.asp < 1, C = V_ ? 4 : 6, R = V_ ? 5 : 3;
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      const b = board("maze");
      b.style.setProperty("--c", C);
      let r = Math.random() * R | 0, path = [[0, r]];
      for (let c = 0; c < C; ) {
        const k = Math.random(), last = path[path.length - 1], prev = path[path.length - 2], v = k < 0.34 ? -1 : k < 0.68 ? 1 : 0, vert = v && r + v >= 0 && r + v < R && !(prev && prev[0] === c && prev[1] === r + v) && path.filter((p) => p[0] === c).length < Math.min(3, R - 1);
        if (vert) {
          r += v;
          path.push([c, r]);
        } else {
          if (++c < C) path.push([c, r]);
        }
        void last;
      }
      const O = q.others(4), on = (c, z) => path.findIndex((p) => p[0] === c && p[1] === z), G_ = el("div", "grid");
      const cells = [];
      for (let z = 0; z < R; z++) for (let c = 0; c < C; c++) {
        const i = on(c, z), e = el("button", "cel");
        const v = i >= 0 ? q.id(q.T) : pick(O);
        e.append(face(w, v));
        e._i = i;
        e.style.animationDelay = (c + z) * 0.04 + "s";
        cells.push(e);
        G_.append(e);
      }
      const he = el("img", "mzh");
      he.src = "hface.webp";
      he.alt = "";
      const mo = el("img", "mzm");
      mo.src = "mon".concat(G.mon.sp.id + 1, ".webp");
      mo.alt = "";
      b.append(he, G_, mo);
      G_.append(el("i", "wlk"));
      const wk = G_.lastChild, wi = el("img");
      wi.src = "hface.webp";
      wi.alt = "";
      wk.append(wi);
      wk.hidden = true;
      q.hold = false;
      let at = -1, win;
      const P = new Promise((ok) => {
        win = ok;
      }), nx = () => cells.find((e) => e._i === at + 1);
      cells.forEach((e) => tap(e, () => {
        if (q.hold || e._i >= 0 && e._i <= at) return;
        q.idle = 0;
        Hand.off();
        if (e._i === at + 1) {
          at++;
          e.classList.add("on");
          he.style.opacity = 0;
          wk.hidden = false;
          wk.style.left = e.offsetLeft + e.offsetWidth / 2 + "px";
          wk.style.top = e.offsetTop + e.offsetHeight / 2 + "px";
          wk.classList.remove("hop");
          void wk.offsetWidth;
          wk.classList.add("hop");
          Snd.play("tick", 1, note(at));
          Snd.play("bounce", 0.4, 1.3);
          if (at === path.length - 1) {
            q.hold = true;
            win();
          }
        } else if (e._i > at) {
          Snd.play("tap", 0.7, 0.7);
          e.classList.remove("no");
          void e.offsetWidth;
          e.classList.add("no");
        } else {
          q.no();
          e.classList.remove("no");
          void e.offsetWidth;
          e.classList.add("no");
        }
      }));
      q.watch(() => {
        const e = nx();
        return e && ctr(e);
      }, 5);
      await P;
      q.ok();
      mo.classList.add("hit");
      Snd.play("hit", 1);
      await G.wait(0.4);
      b.classList.add("bye");
      G.dim = 1;
      Cam.to(BAT, 0.4);
      await G.wait(0.3);
      b.remove();
      await bolts(2);
    }
    return q.end();
  },
  /* 拼图：把碎片拖回原来的位置 */
  async puzzle(o) {
    const w = o.w, t = String(o.t), m = G.mon, S = 480, src = document.createElement("canvas"), nx = 2, ny = 2;
    src.width = src.height = S;
    const x = src.getContext("2d"), col = tagCol(w, t);
    x.fillStyle = "#fffaf0";
    x.fillRect(0, 0, S, S);
    if (w === "zh") {
      x.strokeStyle = "rgba(220,60,60,.38)";
      x.lineWidth = 4;
      x.setLineDash([16, 12]);
      x.beginPath();
      x.moveTo(S / 2, 0);
      x.lineTo(S / 2, S);
      x.moveTo(0, S / 2);
      x.lineTo(S, S / 2);
      x.stroke();
      x.setLineDash([]);
      x.font = "900 ".concat(S * 0.8, 'px "GameHan",sans-serif');
      x.textAlign = "center";
      x.textBaseline = "middle";
      const g = x.createLinearGradient(0, 40, 0, S - 40);
      g.addColorStop(0, cmix(col, 0.7, "#ffffff"));
      g.addColorStop(1, cmix(col, 0.75, "#30106a"));
      x.fillStyle = g;
      x.fillText(t, S / 2, S / 2 + 14);
    } else {
      const g = x.createRadialGradient(S / 2, S / 2, 30, S / 2, S / 2, S * 0.7);
      g.addColorStop(0, "#fff");
      g.addColorStop(1, mixc(hexc(col), [255, 255, 255], 0.45));
      x.fillStyle = g;
      x.fillRect(0, 0, S, S);
      const n = picOf(w, t), i = new Image();
      await Pic.need(w, [t]);
      i.src = Pic.url(n);
      try {
        await i.decode();
      } catch (e) {
      }
      const k = S * 0.8;
      x.drawImage(i, S / 2 - k / 2, S / 2 - k * 0.6, k, k);
      x.font = "900 ".concat(Math.min(96, 640 / t.length), 'px "GameLatin",sans-serif');
      x.textAlign = "center";
      x.lineWidth = 18;
      x.lineJoin = "round";
      x.strokeStyle = "#fff";
      x.strokeText(t, S / 2, S * 0.93);
      x.fillStyle = "#241c5e";
      x.fillText(t, S / 2, S * 0.93);
    }
    m.play(MA.think);
    const b = board("puz"), fr = el("div", "pzf"), gh = document.createElement("canvas");
    gh.width = gh.height = S;
    const y = gh.getContext("2d");
    y.globalAlpha = 0.22;
    y.drawImage(src, 0, 0);
    fr.append(gh);
    b.append(fr);
    const line = w === "zh" ? "".concat(t, "，").concat(ZH[t][2], "。拼一拼！") : "z_" + t, ask = () => say(w === "zh" ? ["c" + t, "puz"] : ["c_" + t, "puze"]);
    void line;
    ask();
    let left = nx * ny, idle = 0, rep = 0, done;
    const all = new Promise((r) => {
      done = r;
    }), PC = shuffle([0, 1, 2, 3]).map((i, j) => {
      const c = document.createElement("canvas"), W_ = S / nx;
      c.width = c.height = W_;
      c.getContext("2d").drawImage(src, i % nx * W_, (i / nx | 0) * W_, W_, W_, 0, 0, W_, W_);
      c.className = "pzp";
      b.append(c);
      const p = { c, i, x: 0, y: 0, home: j };
      return p;
    });
    const size = () => fr.offsetWidth / nx, slot = (p) => [fr.offsetLeft + (p.i % nx + 0.5) * size(), fr.offsetTop + ((p.i / nx | 0) + 0.5) * size()], rest = (p) => {
      const v = E.asp < 1, k = p.home;
      return v ? [b.offsetWidth * (0.14 + k * 0.24), fr.offsetTop + fr.offsetHeight + size() * 0.85] : [k % 2 ? fr.offsetLeft + fr.offsetWidth + size() * 0.95 : fr.offsetLeft - size() * 0.95, fr.offsetTop + size() * (0.5 + (k >> 1))];
    }, put = (p) => {
      p.c.style.left = p.x + "px";
      p.c.style.top = p.y + "px";
    };
    await G.wait(0.05);
    PC.forEach((p, j) => {
      [p.x, p.y] = rest(p);
      put(p);
      p.c.style.animationDelay = 0.2 + j * 0.08 + "s";
    });
    const back = (p) => {
      const a = p.x, e = p.y, r = rest(p);
      G.tween(0.25, (k) => {
        p.x = lerp(a, r[0], k);
        p.y = lerp(e, r[1], k);
        put(p);
      });
    }, fix = (p) => {
      p.ok = 1;
      const s = slot(p), a = p.x, e = p.y;
      p.c.classList.remove("drg");
      p.c.classList.add("fix");
      G.tween(0.14, (k) => {
        p.x = lerp(a, s[0], k);
        p.y = lerp(e, s[1], k);
        put(p);
      }).then(() => {
        Snd.play("clank", 0.5, 1.6);
        Snd.play("tick", 1, note((4 - left) * 2));
      });
      if (!--left) G.wait(0.3).then(done);
    };
    PC.forEach((p) => {
      let d = null, mv = 0;
      p.c.addEventListener("pointerdown", (v) => {
        if (p.ok) return;
        v.preventDefault();
        Snd.init();
        try {
          p.c.setPointerCapture(v.pointerId);
        } catch (e) {
        }
        d = [v.clientX - p.x, v.clientY - p.y];
        mv = 0;
        idle = 0;
        Hand.off();
        p.c.classList.add("drg");
        Snd.play("tap", 0.5, 1.4);
      });
      p.c.addEventListener("pointermove", (v) => {
        if (!d) return;
        mv += Math.abs(v.clientX - d[0] - p.x) + Math.abs(v.clientY - d[1] - p.y);
        p.x = v.clientX - d[0];
        p.y = v.clientY - d[1];
        put(p);
        idle = 0;
      });
      const up = () => {
        if (!d) return;
        d = null;
        p.c.classList.remove("drg");
        const s = slot(p);
        if (Math.hypot(p.x - s[0], p.y - s[1]) < size() * 0.62) fix(p);
        else {
          if (mv > size() * 0.5) Snd.play("bounce", 0.5, 0.8);
          back(p);
        }
      };
      p.c.addEventListener("pointerup", up);
      p.c.addEventListener("pointercancel", up);
      p.c._fix = () => {
        if (!p.ok) fix(p);
      };
    });
    const off = G.on((dt) => {
      idle += dt;
      if (idle > 3.5 && !Hand.fn) {
        const p = PC.find((z) => !z.ok);
        if (p) {
          const t0 = G.time;
          Hand.at(() => {
            const r = b.getBoundingClientRect(), s = slot(p), k = smooth(0.1, 0.8, (G.time - t0) * 0.6 % 1);
            return [r.left + lerp(p.x, s[0], k), r.top + lerp(p.y, s[1], k)];
          });
        }
      }
      if (idle > 12) {
        idle = 4;
        if (rep++ < 2) ask();
      }
    });
    await all;
    off();
    Hand.off();
    fr.classList.add("ok");
    Snd.play("ok", 0.9);
    Learn.mark(w, t, t, 0, 0);
    say(named(w, t));
    await heard(1.1);
    await hush(1.8);
    b.classList.add("bye");
    G.dim = 1;
    await G.wait(0.25);
    b.remove();
    if (w === "zh") await castZ(t);
    else await summon(t);
    return { t, sub: w, latin: w !== "zh", q: [t] };
  },
  /* 追怪兽：三条路，跑进写着它的那道门 */
  async run(o) {
    const q = Quest(o, o.need || 5), { w, m, h } = q, Y = E.asp < 1 ? [0.24, 0.42, 0.6] : [0.23, 0.43, 0.63], low = m.sp.hover ? -1.1 : 0;
    Cam.to(Object.assign({}, BAT, { shift: 0.18 }), 0.6);
    m.say("laugh", 0.9);
    m.ry = 1;
    m.play(WALK[m.key] || MA.walk, { loop: true, dur: wdur(m), speed: 1.7 });
    h.play(HA.dive, { hold: true });
    h.ry = 1.15;
    Snd.play("beam", 0.6, 0.8);
    let lane = 1, y = 0;
    const X0 = E.asp < 1 ? 0.2 : 0.25, wy = (l) => E.unproject(X0 * E.w, Y[l] * E.h, 0.3)[1] - 1.75;
    let F = [], win = null;
    const go = (l) => {
      if (l === lane) return;
      lane = l;
      Snd.play("swish", 0.5, 1.4);
    }, off = drag($("play"), (v) => {
      const k = v.clientY / E.h;
      go(k < (Y[0] + Y[1]) / 2 ? 0 : k < (Y[1] + Y[2]) / 2 ? 1 : 2);
      q.idle = 0;
      Hand.off();
    }, () => {
    }, null), tk = G.on((dt) => {
      y = damp(y, wy(lane), 7, dt);
      h.pos = [E.unproject(X0 * E.w, 0, 0.3)[0], y, 0];
      h.r.rz = clamp((wy(lane) - y) * 0.3, -0.4, 0.4);
      streaks(6.5, -6.5, 0.4, 5, Math.random() < 0.35 ? 1 : 0);
      if (Math.random() < 0.5) E.spawn({ p: h.at("anL", 0, 0, 0).map((z) => z + rand(-0.1, 0.1)), v: [rand(-6, -3), rand(-0.4, 0.4), 0], img: pick([0, 1]), s: rand(0.08, 0.2), s2: 0.02, life: 0.4, c: pick([[1, 0.8, 0.4], [1, 0.55, 0.2]]) });
      m.pos[0] = MX + Math.sin(G.time * 1.3) * 0.3;
      m.pos[1] = low;
    });
    const gates = () => {
      const V = q.opts(3);
      F = V.map((v, i) => {
        const b = el("button", "gat g_" + i);
        b.append(face(w, v));
        const f = Fl.add(b, { x: 1.12, y: Y[i], v, i, bx: 0, by: 0 });
        f.fn = (g, dt) => {
          if (g.used || q.hold) return;
          g.x -= dt * 0.165 * (E.asp < 1 ? 1.1 : 1);
          if (g.x < X0 + 0.03) {
            F.forEach((z) => {
              z.used = 1;
            });
            pass(F[lane]);
          }
        };
        tap(b, () => {
          go(i);
          q.idle = 0;
          Hand.off();
        });
        return f;
      });
    }, pass = (f) => {
      if (q.same(f.v)) {
        q.hold = true;
        win(f);
      } else {
        q.no();
        h.bump(3);
        f.el.classList.add("no");
        Snd.play("bounce", 1, 0.7);
        FX.stars(h.at("head", 0, 0.4, 0.4), 5);
        F.forEach((z) => gone_(z, 0.35));
        G.wait(0.8).then(() => {
          if (win) gates();
        });
      }
    };
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const A = new Promise((r) => {
        win = r;
      });
      gates();
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v) && !z.used);
        return f2 && lane !== f2.i ? px(f2) : null;
      }, 4.5);
      const f = await A;
      win = null;
      q.ok();
      f.el.classList.add("yes");
      FX.stars(h.at("chest", 0, 0.3, 0.8), 12, { v: 6 });
      FX.ring(h.at("chest", 0, 0.3, 0.6), 3, [1, 0.85, 0.4]);
      Snd.play("up", 0.6, 1.2);
      F.forEach((z) => {
        const x0 = z.x;
        G.tween(0.3, (k) => {
          z.x = x0 - k * 0.3;
          z.s = 1 - k;
        }).then(() => {
          z.dead = 1;
        });
      });
      bolt(h.at("wrR", 0, -0.2, 0.2), m.sp.belly(m), 0.25, {}).then(() => hurt({ soft: 1, v: 0.6, clip: null }));
      await G.wait(0.4);
    }
    tk();
    off();
    h.r.rz = 0;
    m.stop();
    m.ry = -0.72;
    m.pos[0] = MX;
    m.pos[1] = 0;
    const a = [...h.pos];
    Snd.play("meteor", 0.8, 0.9);
    await G.tween(0.4, (k) => {
      h.pos[0] = lerp(a[0], MX - 1.4, k);
      h.pos[1] = lerp(a[1], 0.7, k);
    }, "in");
    hurt({ big: 1, clip: CL.toss });
    Snd.play("ko", 0.7);
    h.play(HA.spin);
    await G.tween(0.6, (k) => {
      h.pos[0] = lerp(MX - 1.4, HX, k);
      h.pos[1] = 0.7 * (1 - k) + Math.sin(k * Math.PI) * 1.4;
      h.ry = lerp(1.15, 0.86, k);
    });
    h.pos = [HX, 0, 0];
    thump(0.5, HX);
    return q.end();
  }
});
