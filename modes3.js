"use strict";
const nestSvg = (f) => {
  const r = rng(f ? 7 : 11), C = ["#6b3d17", "#8a5423", "#a86c30", "#c48a45", "#e0ad63", "#f0c987"];
  let s = "";
  const FR = (t, d) => {
    const u = Math.abs(t), q = 1 - u * u * 0.62 - u ** 6 * 0.38;
    return [300 + t * (284 - d * 26), 84 + (44 + d * 44) * q];
  }, BK = (t, d) => [300 + Math.cos(t) * (246 + d * 36), 82 - Math.sin(t) * (32 + d * 24)];
  const st = (P, a, b, c, w) => {
    const [x1, y1] = P(a), [x2, y2] = P(b), [xm, ym] = P((a + b) / 2), j = () => (r() - 0.5) * 7;
    s += '<path d="M'.concat((x1 + j()).toFixed(1), " ").concat((y1 + j()).toFixed(1), "Q").concat((2 * xm - (x1 + x2) / 2).toFixed(1), " ").concat((2 * ym - (y1 + y2) / 2 + j()).toFixed(1), " ").concat((x2 + j()).toFixed(1), " ").concat((y2 + j()).toFixed(1), '" stroke="').concat(c, '" stroke-width="').concat(w.toFixed(1), '" fill="none" stroke-linecap="round"/>');
  };
  if (!f) {
    s += '<ellipse cx="300" cy="86" rx="280" ry="52" fill="#5a3212"/><ellipse cx="300" cy="90" rx="240" ry="36" fill="#7a4a1e"/>';
    for (let i = 0; i < 60; i++) {
      const x = 90 + r() * 420, y = 66 + r() * 50, l = 24 + r() * 40, k = (r() - 0.5) * 0.6;
      s += '<path d="M'.concat(x.toFixed(0), " ").concat(y.toFixed(0), "l").concat((l * Math.cos(k)).toFixed(1), " ").concat((l * Math.sin(k) * 0.5).toFixed(1), '" stroke="').concat(["#8a5423", "#a06a2e", "#b98246"][r() * 3 | 0], '" stroke-width="').concat((2.5 + r() * 2.5).toFixed(1), '" stroke-linecap="round"/>');
    }
    for (let i = 0; i < 70; i++) {
      const a = r() * 3.3 - 0.08, d = r();
      st((t) => BK(t, d), a, a + 0.16 + r() * 0.3, C[Math.min(5, r() * 3 + d * 3 | 0)], 4 + r() * 4);
    }
  } else {
    let d = "M";
    for (let i = 0; i <= 24; i++) {
      const p = FR(i / 12 - 1, 0);
      d += "".concat(p[0].toFixed(1), " ").concat(p[1].toFixed(1), "L");
    }
    for (let i = 24; i >= 0; i--) {
      const p = FR(i / 12 - 1, 1);
      d += "".concat(p[0].toFixed(1), " ").concat(p[1].toFixed(1)).concat(i ? "L" : "Z");
    }
    s += '<path d="'.concat(d, '" fill="#5a3212" stroke="#5a3212" stroke-width="7" stroke-linejoin="round"/>');
    for (let i = 0; i < 150; i++) {
      const z = 1 - i / 150, a = r() * 2.1 - 1.1, b = a + 0.1 + r() * 0.22;
      if (b > 1.02 || a < -1.02) continue;
      const D = clamp(z + (r() - 0.5) * 0.2, 0, 1);
      st((t) => FR(t, D), a, b, C[Math.max(0, Math.min(5, (1 - D) * 4.2 + r() * 2 - 0.4 | 0))], 4.5 + r() * 4.5);
    }
    for (let i = 0; i < 12; i++) {
      const a = r() * 1.7 - 0.85, [x, y] = FR(a, r() * 0.7), k = r() * 6.28;
      s += '<path d="M'.concat(x.toFixed(0), " ").concat(y.toFixed(0), "l").concat((Math.cos(k) * 26).toFixed(0), " ").concat((-Math.abs(Math.sin(k)) * 13).toFixed(0), '" stroke="').concat(C[3 + (r() * 3 | 0)], '" stroke-width="3.4" stroke-linecap="round"/>');
    }
  }
  return svgEl("0 0 600 176", s, "nst_" + (f ? " f" : ""));
};
const layerIn = (c, x, y, w, h) => {
  const d = cmix(c, 0.74, "#3a1060"), l = cmix(c, 0.55, "#ffffff");
  let p = "M".concat(x, " ").concat(y + 7, "Q").concat(x, " ").concat(y, " ").concat(x + 7, " ").concat(y, "H").concat(x + w - 7, "Q").concat(x + w, " ").concat(y, " ").concat(x + w, " ").concat(y + 7, "V").concat(y + h * 0.3);
  const n = Math.max(3, Math.round(w / 22)), st = w / n;
  for (let i = 0; i < n; i++) {
    const X = x + w - st * i, q = h * [0.34, 0.2, 0.42, 0.26][i % 4];
    p += "q0 ".concat(q, " ").concat(-st / 2, " ").concat(q, "q").concat(-st / 2, " 0 ").concat(-st / 2, " ").concat(-q);
    void X;
  }
  p += "Z";
  return '<rect x="'.concat(x, '" y="').concat(y, '" width="').concat(w, '" height="').concat(h, '" rx="7" fill="').concat(c, '"/><rect x="').concat(x, '" y="').concat(y + h * 0.62, '" width="').concat(w, '" height="').concat(h * 0.38, '" rx="7" fill="').concat(d, '" opacity=".35"/><path d="').concat(p, '" fill="').concat(l, '"/><path d="M').concat(x + 9, " ").concat(y + 5, "H").concat(x + w * 0.5, '" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>');
};
const cakeIn = (L, top) => {
  let s = '<ellipse cx="100" cy="212" rx="96" ry="15" fill="#cfe6ff"/><ellipse cx="100" cy="207" rx="96" ry="15" fill="#fff"/>', y = 204;
  L.forEach((c, i) => {
    const w = 156 - i * 22, h = 34;
    y -= h;
    s += layerIn(c, 100 - w / 2, y, w, h);
  });
  if (top) s += '<path d="M100 '.concat(y - 4, "V").concat(y - 30, '" stroke="#7fd6ff" stroke-width="9" stroke-linecap="round"/><path d="M100 ').concat(y - 8, "V").concat(y - 28, '" stroke="#fff" stroke-width="3" stroke-dasharray="4 6"/><path d="M100 ').concat(y - 56, 'q14 16 0 26q-14 -10 0 -26Z" fill="#ffb21c"/><path d="M100 ').concat(y - 46, 'q6 8 0 14q-6 -6 0 -14Z" fill="#fff3b0"/><circle cx="').concat(100 - 22, '" cy="').concat(y - 7, '" r="8" fill="#ff3b52"/><circle cx="').concat(100 + 22, '" cy="').concat(y - 7, '" r="8" fill="#ff3b52"/>');
  return s;
};
const STARP = [["d_rocket", [[0.5, 0.1], [0.68, 0.44], [0.64, 0.84], [0.36, 0.84], [0.32, 0.44]]], ["house", [[0.3, 0.84], [0.28, 0.44], [0.5, 0.11], [0.72, 0.44], [0.7, 0.84]]], ["boat", [[0.24, 0.56], [0.36, 0.84], [0.64, 0.84], [0.76, 0.56], [0.5, 0.11]]], ["d_crown", [[0.29, 0.82], [0.24, 0.24], [0.5, 0.48], [0.76, 0.24], [0.71, 0.82]]], ["d_gem", [[0.36, 0.14], [0.64, 0.14], [0.76, 0.46], [0.5, 0.86], [0.24, 0.46]]], ["fish", [[0.22, 0.5], [0.43, 0.19], [0.74, 0.2], [0.74, 0.8], [0.43, 0.81]]]];
let lastSt = -1;
const nmv = (w, t) => w === "ma" ? isN(t) ? "n" + val(t) : "x" + t : named(w, t);
Object.assign(Beat, {
  /* 孵蛋：听一听，是哪个蛋，点一点，小家伙就出来啦 */
  async egg(o) {
    const q = Quest(o, o.need || 4), { w, m } = q;
    m.play(MA.think);
    const b = board("nest");
    b.append(nestSvg(0), nestSvg(1));
    const BABY = shuffle(["d_chick", "d_sauro", "d_turtle", "d_parrot", "d_owl", "d_frog", "d_snake"]);
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const V = q.opts(4, 2, 5), F = V.map((v, i, A) => {
        const e = el("button", "eggb n" + A.length);
        shades(e, "--b", BC5[(i + q.n) % 5]);
        const s = el("span", "eg1");
        s.append(face(w, v));
        e.append(s);
        e._v = v;
        const x = (A.length > 1 ? i / (A.length - 1) - 0.5 : 0) * [0, 0, 34, 52, 66, 76][A.length];
        e.style.left = 50 + x + "%";
        e.style.bottom = 2.6 + x * x * 17e-4 + "em";
        e.style.animationDelay = i * 0.08 + "s";
        b.append(e);
        return { e, v };
      });
      Snd.play("bounce", 0.5, 1.6);
      let win;
      const P = new Promise((r) => {
        win = r;
      });
      F.forEach((f2) => tap(f2.e, async () => {
        if (q.hold || f2.got) return;
        q.idle = 0;
        Hand.off();
        if (q.same(f2.v)) {
          q.hold = true;
          f2.got = 1;
          win(f2);
          return;
        }
        f2.got = 1;
        q.no();
        f2.e.classList.add("no");
        Snd.play("snore", 0.25, 1.6);
        await G.wait(0.5);
        f2.e.classList.remove("no");
        f2.got = 0;
      }));
      q.watch(() => {
        const f2 = F.find((z2) => q.same(z2.v));
        return f2 && ctr(f2.e);
      });
      const f = await P;
      q.ok();
      F.forEach((z2) => {
        if (z2 !== f) z2.e.classList.add("dim");
      });
      f.e.classList.add("hat");
      for (let i = 0; i < 2; i++) {
        Snd.play("tick", 0.9, 0.8 + i * 0.2);
        await G.wait(0.18);
      }
      Snd.play("crack", 0.7, 1.5);
      const p = ctr(f.e);
      f.e.classList.add("opn");
      const z = picEl(BABY[q.n % BABY.length], "baby"), hold_ = el("span", "babw");
      hold_.style.left = f.e.style.left;
      hold_.style.bottom = f.e.style.bottom;
      hold_.append(z);
      b.append(hold_);
      FX.stars(E.unproject(p[0], p[1], 1.5), 12);
      Snd.play("tweet", 0.6, rand(0.8, 1.2));
      say(named(w, q.T), { soft: 1 });
      await G.wait(0.75);
      hold_.style.visibility = "hidden";
      await orbFly(hold_, toMon, 0.34);
      q.shoot(hold_);
      F.forEach((k) => k.e.remove());
      await G.wait(0.65);
      hold_.remove();
    }
    b.classList.add("bye");
    await G.wait(0.3);
    b.remove();
    return q.end();
  },
  /* 叠蛋糕：找对一层，叠上去一层，最后插上蜡烛 */
  async cake(o) {
    const q = Quest(o, o.need || 4), { w, m } = q;
    m.play(MA.think);
    const b = board("cakb"), sv = svgEl("0 0 200 226", "", "cks"), box = el("div", "lays"), on = [], draw = (top) => {
      sv.innerHTML = cakeIn(on, top);
    };
    draw();
    b.append(sv, box);
    let c0 = Math.random() * 5 | 0;
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const F = q.opts(3, 2, 4).map((v, i) => {
        const e2 = el("button", "lay"), c = BC5[c0++ % 5];
        shades(e2, "--b", c);
        e2.append(face(w, v));
        e2._v = v;
        e2._c = c;
        e2.style.animationDelay = i * 0.08 + "s";
        return e2;
      });
      box.replaceChildren(...F);
      Snd.play("card", 0.4, 1.3);
      let win;
      const P = new Promise((r2) => {
        win = r2;
      });
      F.forEach((e2) => tap(e2, () => {
        if (q.hold || e2._u) return;
        q.idle = 0;
        Hand.off();
        if (!q.same(e2._v)) {
          e2._u = 1;
          q.no();
          e2.classList.add("no");
          G.wait(0.45).then(() => {
            e2._u = 0;
            e2.classList.remove("no");
          });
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
      const r = sv.getBoundingClientRect(), k = r.width / 200;
      F.forEach((z) => {
        if (z !== e) z.classList.add("dim");
      });
      await orbFly2(e, [r.left + 100 * k, r.top + (204 - 34 * (on.length + 0.5)) * k]);
      on.push(e._c);
      draw(on.length >= q.need);
      sv.classList.remove("hop");
      void sv.getBoundingClientRect();
      sv.classList.add("hop");
      Snd.play("splat", 0.5, 1.5);
      Snd.play("bounce", 0.5, 1 + on.length * 0.1);
      say(named(w, q.T), { min: 0.5 });
      await heard(1);
      await G.wait(0.4);
      box.replaceChildren();
    }
    Snd.play("yay", 0.7);
    await hush(1.5);
    await G.wait(0.35);
    const tx = await svgTex("cake:" + Math.random(), "0 0 200 226", cakeIn(on, 1));
    b.classList.add("bye");
    G.dim = 1;
    await G.wait(0.25);
    b.remove();
    Tray.off();
    Cam.to(ACT, 0.4);
    if (tx) {
      const z = Stk.add(tx, { p: [-1.2, 1.35, 1.2], s: 0.01, w: 0.88 });
      await pop(z, 1.3, 0.3);
      Snd.play("swish", 0.9, 0.8);
      const t = m.sp.belly(m);
      await moveTo(z, [t[0] - 0.1, t[1] + 0.2, t[2] + 0.3], 0.42, { h: 1.6, ez: "in" });
      Snd.play("splat", 1, 0.8);
      for (let i = 0; i < 40; i++) E.spawn({ p: [t[0] + rand(-0.4, 0.4), t[1] + rand(-0.3, 0.5), t[2] + 0.4], v: FX.dir(rand(2, 6), 2), g: 9, img: pick([10, 4, 6]), s: rand(0.06, 0.17), life: rand(0.6, 1.1), c: pick([...on.map(rgb01), [1, 1, 1]]), add: 0, vr: rand(-6, 6) });
      shrink(z, 0.12);
      hurt({ big: 1, clip: CL.flip });
      await G.wait(0.8);
    }
    return q.end();
  },
  /* 连星星：找对一颗，就拉一条光过去，五颗连成一幅画 */
  async stars(o) {
    const N = 5, q = Quest(o, N), { w, m } = q;
    m.play(MA.think);
    let s = Math.random() * STARP.length | 0;
    if (s === lastSt) s = (s + 1) % STARP.length;
    lastSt = s;
    const [pic, PT] = STARP[s], V_ = E.asp < 1, X = (x) => V_ ? 0.5 + (x - 0.5) * 1.18 : 0.5 + (x - 0.5) * 0.92, Y = (y) => V_ ? 0.1 + y * 0.8 : 0.17 + y * 0.66, b = board("skyb", 0.7), sv = svgEl("0 0 1000 " + (V_ ? 1e3 : 560), "", "lnk"), im = picEl(pic, "cons"), H_ = V_ ? 1e3 : 560;
    sv.setAttribute("preserveAspectRatio", "none");
    for (let i = 0; i < 26; i++) {
      const e = el("i", "twk");
      e.style.cssText = "left:".concat(rand(2, 98), "%;top:").concat(rand(3, 97), "%;animation-delay:").concat(-rand(3), "s;opacity:").concat(rand(0.3, 0.9));
      b.append(e);
    }
    b.append(im, sv);
    const at = (i) => [X(PT[i][0]), Y(PT[i][1])], SIDE = V_ ? [[0.14, 0.12], [0.86, 0.12], [0.13, 0.9], [0.87, 0.9], [0.5, 0.5]] : [[0.09, 0.24], [0.09, 0.74], [0.91, 0.24], [0.91, 0.74], [0.5, 0.5]], line = (a, c) => {
      const p2 = document.createElementNS(SVG, "path");
      p2.setAttribute("d", "M".concat(a[0] * 1e3, " ").concat(a[1] * H_, "L").concat(c[0] * 1e3, " ").concat(c[1] * H_));
      p2.setAttribute("vector-effect", "non-scaling-stroke");
      sv.append(p2);
      return p2;
    };
    while (q.n < q.need) {
      q.hold = true;
      await q.next();
      q.hold = false;
      const V = q.opts(4, 2, 4).filter((v) => !q.same(v)), k = q.n, spots = shuffle([...SIDE, ...PT.map((_, i) => i).filter((i) => i > k).map(at)]), used = [at(k), ...PT.map((_, i) => i).filter((i) => i < k).map(at)], mk = (v, p2, i) => {
        const e = el("button", "stb");
        e.append(starSvg(), face(w, v));
        e._v = v;
        e.style.left = p2[0] * 100 + "%";
        e.style.top = p2[1] * 100 + "%";
        e.style.animationDelay = i * 0.09 + "s";
        b.append(e);
        return { e, v, p: p2 };
      }, far = (p2) => used.every((u) => Math.hypot((u[0] - p2[0]) * (V_ ? 1 : 1.75), u[1] - p2[1]) > (V_ ? 0.25 : 0.33)), F = [];
      const vs = shuffle([q.id(q.T), ...V]);
      vs.forEach((v, i) => {
        let p2;
        if (q.same(v)) p2 = at(k);
        else {
          p2 = spots.find(far);
          if (!p2) return;
          used.push(p2);
        }
        F.push(mk(v, p2, i));
      });
      Snd.play("magic", 0.35, 1.5);
      let win;
      const P = new Promise((r) => {
        win = r;
      });
      F.forEach((f2) => tap(f2.e, () => {
        if (q.hold || f2.u) return;
        q.idle = 0;
        Hand.off();
        if (q.same(f2.v)) {
          q.hold = true;
          win(f2);
          return;
        }
        f2.u = 1;
        q.no();
        f2.e.classList.add("no");
        G.wait(0.45).then(() => {
          f2.u = 0;
          f2.e.classList.remove("no");
        });
      }));
      q.watch(() => {
        const f2 = F.find((z) => q.same(z.v));
        return f2 && ctr(f2.e);
      });
      const f = await P;
      q.ok();
      f.e.classList.add("got");
      if (k) line(at(k - 1), at(k)).setAttribute("class", "ln");
      const d = el("i", "dot_");
      d.style.left = f.p[0] * 100 + "%";
      d.style.top = f.p[1] * 100 + "%";
      b.append(d);
      Snd.play("ok", 0.5, 1.2 + k * 0.08);
      FX.stars(E.unproject(...ctr(f.e), 1.5), 8);
      F.forEach((z) => {
        if (z !== f) z.e.classList.add("dim");
      });
      say(named(w, q.T), { min: 0.4 });
      q.shoot(f.e);
      await G.wait(0.75);
      F.forEach((z) => z.e.remove());
    }
    line(at(N - 1), at(0)).setAttribute("class", "ln");
    Snd.play("magic", 0.9, 1.1);
    await G.wait(0.3);
    b.classList.add("done");
    await hush(1.5);
    await G.wait(1);
    const p = ctr(im);
    b.classList.add("bye");
    G.dim = 1;
    Cam.to(BAT, 0.4);
    await G.wait(0.22);
    b.remove();
    Tray.off();
    const t = await Pic.tex(pic);
    if (t) {
      const a = E.unproject(p[0], p[1], 1.4), z = Stk.add(t, { p: a, s: 0.01 });
      await pop(z, 1, 0.22);
      Snd.play("meteor", 0.9, 1);
      const c = m.sp.belly(m);
      await moveTo(z, [c[0], c[1], c[2] + 0.3], 0.36, { h: 0.9, ez: "in", spin: 6.283 });
      shrink(z, 0.12);
      FX.stars(c, 26, { v: 6 });
      FX.flash(c, 4, [1, 0.9, 0.5]);
    }
    hurt({ big: 1, clip: CL.toss });
    await G.wait(0.7);
    return q.end();
  },
  /* 谁不见了：看一看，记一记，帘子拉上再打开，少了谁？ */
  async gone(o) {
    const q = Quest(o, o.need || 3, { bare: 1 }), { w, m } = q, show = (t) => {
      const e = el("span", "gcd"), p = el("span", "gpc");
      if (w === "ma") p.append(aEl(t));
      else if (!(w === "zh" && NOPIC.has(t))) p.append(meanEl(w, t));
      else e.classList.add("np");
      e.append(p);
      if (w !== "ma") e.append(face(w, t));
      e._v = t;
      return e;
    };
    m.play(MA.think);
    const b = board("gonb"), st = el("div", "gst"), c1 = el("i", "cur l"), c2 = el("i", "cur r");
    b.append(st, c1, c2, el("i", "rod"));
    let last = null;
    while (q.n < q.need) {
      const L = Gear.lv ? Gear.lv(w) : 0, n = Math.max(2, Math.min(4, 3 + (q.n > 1 && L >= 0 ? 1 : 0) + (L < 0 ? -1 : 0))), pool = [...q.IT, ...shuffle((o.more || []).map(String).filter((t) => !q.IT.includes(t) && !(w === "ma" && !["num", "shp", "clk"].includes(kind(t)))))], S = [];
      for (const t of [...shuffle(q.IT), ...pool]) if (S.length < n && !S.some((x) => w === "ma" ? ansId(x) === ansId(t) : x === t || clash(w, x, t))) S.push(t);
      if (S.length < 2) break;
      const T = shuffle(S.filter((t) => t !== last && q.IT.includes(t)))[0] || S[0];
      last = T;
      q.T = T;
      if (!q.used.includes(T)) q.used.push(T);
      q.bad = q.idle = q.rep = 0;
      q.aid = false;
      q.hold = true;
      await Gear.cheer();
      const C = shuffle(S).map(show);
      st.className = "gst n" + C.length;
      st.replaceChildren(...C);
      C.forEach((e2, i) => {
        e2.style.animationDelay = i * 0.12 + "s";
      });
      say("m_look");
      await G.wait(0.35);
      for (const e2 of C) {
        await heard(1.2);
        e2.classList.add("lit");
        await say(nmv(w, e2._v), { min: 0.55 });
        await G.wait(0.18);
        e2.classList.remove("lit");
      }
      await G.wait(0.5);
      b.classList.add("shut");
      Snd.play("swish", 0.8, 0.8);
      await G.wait(0.75);
      const g = C.find((e2) => e2._v === T);
      g.classList.add("away");
      Snd.play("wind", 0.3, 1.6);
      m.say("laugh", 0.5);
      await G.wait(0.45);
      b.classList.remove("shut");
      Snd.play("swish", 0.8, 1.1);
      await G.wait(0.6);
      q.line = "m_gone";
      q.ask();
      const O = shuffle([q.id(T), ...q.others(Math.max(1, Gear.many(w, T, 3, 2, 4) - 1)).filter((v) => !S.some((x) => x !== T && (w === "ma" ? ansId(x) === v : x === v))).slice(0, 3)]);
      if (O.length < 2) {
        const v = [...ITEMS[w]].filter((x) => {
          var _a;
          return !S.includes(x) && cpOf[x] <= ((_a = o.cp) != null ? _a : 99) && !clash(w, x, T);
        })[Math.random() * 6 | 0];
        if (v) O.push(q.id(v));
      }
      const F = O.map((v, i) => {
        const e2 = el("button", "gop " + w);
        shades(e2, "--b", BC5[(i + q.n) % 5]);
        e2.append(face(w, v));
        e2._v = v;
        e2.style.animationDelay = i * 0.09 + "s";
        return e2;
      }), bx = el("div", "gops n" + O.length);
      bx.append(...F);
      Tray.set(bx);
      q.hold = false;
      let win;
      const P = new Promise((r) => {
        win = r;
      });
      F.forEach((e2) => tap(e2, () => {
        if (q.hold || e2._u) return;
        q.idle = 0;
        Hand.off();
        if (!q.same(e2._v)) {
          e2._u = 1;
          q.no();
          e2.classList.add("no");
          G.wait(0.45).then(() => {
            e2._u = 0;
            e2.classList.remove("no");
          });
          return;
        }
        q.hold = true;
        win(e2);
      }));
      q.watch(() => {
        const e2 = F.find((z) => q.same(z._v));
        return e2 && ctr(e2);
      }, 8);
      const e = await P;
      q.ok();
      e.classList.add("win");
      F.forEach((z) => {
        if (z !== e) z.classList.add("dim");
      });
      await orbFly(e, () => ctr(g), 0.3);
      g.classList.remove("away");
      g.classList.add("back");
      Snd.play("pop", 1, 1.2);
      FX.stars(E.unproject(...ctr(g), 1.5), 12);
      say(nmv(w, T), { min: 0.7 });
      await heard(1.1);
      bolt(E.unproject(...ctr(g), 1), m.sp.belly(m), 0.28, { arc: 0.3 }).then(() => {
        popNum(q.n, m.sp.top(m), "#ffe27a");
        hurt({ big: q.n >= q.need, soft: q.n < q.need, v: 0.75, clip: q.n >= q.need ? CL.flip : CL.poke });
      });
      await hush(1.4);
      await G.wait(0.6);
      Tray.off();
      st.replaceChildren();
    }
    b.classList.add("bye");
    G.dim = 1;
    await G.wait(0.3);
    b.remove();
    return q.end();
  }
});
Object.assign(LINES, { m_look: "看一看，记住它们！", m_gone: "少了谁？找出来！" });
Object.assign(LINES_E, { m_look: "Look! Remember them all!", m_gone: "One is gone! Which one?" });
Object.assign(NEWM, { 9: ["egg", "slice"], 10: ["gone", "maze"], 11: ["egg", "torch"], 12: ["cake", "claw"], 13: ["cake", "fish"], 14: ["gone", "run"], 15: ["stars", "slice"], 16: ["stars", "sling"], 17: ["cake", "stars"] });
