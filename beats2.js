"use strict";
const named = (w, t) => {
  if (w === "en") return Voice.engine() === "pack" ? ["sl_" + t, "c_" + t] : "c_" + t;
  const o = "o" + t, p = nm(w, t);
  return LINES[o] && !Clips.has.has(p) ? o : p;
};
const nm = (w, t) => w === "zh" ? "c" + t : w === "en" ? "c_" + t : kind(t) === "num" ? "n" + t : "x" + t, ln = (p, w, t) => p + (w === "en" ? "_" : "") + t;
const WC = { zh: "#e0561c", en: "#d63a86", ma: "#2a6be0" };
const meanEl = (w, t, cls) => w !== "ma" ? picEl(picOf(w, t), cls) : numPic(String(t), cls);
const waitTap = (L) => new Promise((ok) => L.forEach((b) => tap(b, () => ok(b))));
const volley = async (n) => {
  const h = G.hero, m = G.mon, S = [], tens = n > 10 ? n / 10 | 0 : 0, ones = n > 10 ? n % 10 : n, k = tens + ones;
  Cam.to(WIDE, 0.5);
  h.play(HA.power, { hold: true });
  G.tween(0.4, (z) => {
    h.charge = z;
  });
  const row = Math.min(5, ones);
  for (let i = 0; i < k; i++) {
    const big = i < tens, j = big ? i : i - tens, c = j % 5, r = big ? 0 : (tens ? 1 : 0) + (j / 5 | 0), w = big ? tens : row, q = Props.add("star", { p: [h.pos[0] + 1.35 + (c - (w - 1) / 2) * (big ? 0.95 : 0.72) + (w < 4 ? 0 : 0.55), 3.75 - r * 0.74, 0.9], s: 0.01, emi: 1 });
    q.big = big;
    S.push(q);
    pop(q, big ? 0.66 : 0.38, 0.25);
    Snd.play("tick", 0.9, note(Math.min(11, i)));
    popNum(big ? (i + 1) * 10 : tens * 10 + j + 1, [q.p[0], q.p[1] + 0.1, 1.2]);
    await G.wait(k > 6 ? 0.2 : 0.32);
  }
  await G.wait(0.3);
  h.charge = 0;
  h.play(HA.push);
  await G.wait(0.18);
  for (let i = 0; i < k; i++) {
    const q = S[i], b = m.sp.belly(m), e = [b[0] + rand(-0.3, 0.2), b[1] + rand(-0.7, 0.9), b[2]], last = i === k - 1;
    Snd.play("beam", q.big ? 0.7 : 0.35, q.big ? 0.8 : 1.2 + i * 0.05);
    moveTo(q, e, 0.26, { ez: "in", spin: 9, h: 0.3 }).then(() => {
      q.dead = 1;
      if (q.big) {
        FX.flash(e, 2.6, [1, 0.85, 0.5]);
        Cam.shake(0.5);
      }
      hurt({ p: e, soft: !last && !q.big, big: last || q.big, v: 0.55, quiet: !last && i % 2, clip: last ? CL.flip : i % 2 ? CL.poke : CL.pat });
    });
    await G.wait(k > 6 ? 0.11 : 0.17);
  }
  await G.wait(0.95);
};
const PCOL = ["#7a62f2", "#1fa9d8", "#f0609a"];
const PNT = { eye: [0, 2.3, 13.8], tgt: [0, 2, 0], fov: 0.56, shift: 0 };
const splitOp = (t) => {
  const m = String(t).match(/^(\d+)([+\-~>_])(\d+)$/);
  return m ? { a: +m[1], op: m[2], b: +m[3] } : { a: +t, op: "" };
};
Object.assign(Beat, {
  /* 涂一涂：把大大的字涂上颜色，它就活了 */
  async paint(o) {
    const w = o.w, t = String(o.t), n = w === "ma" && +t <= 10 ? +t : 0, m = G.mon;
    if (!o.quick) {
      Cam.to(PNT, 0.6);
      m.play(MA.taunt);
    }
    G.dim = 0.5;
    const box = el("div", "pnt " + w), cv = el("canvas"), sd = el("div", "psd"), stars = [];
    if (n) {
      sd.classList.add("mst", ...n > 5 ? ["two"] : []);
      for (let i = 0; i < n; i++) {
        const s = starSvg();
        s.setAttribute("class", "dimst");
        stars.push(s);
        sd.append(s);
      }
    } else sd.append(meanEl(w, t));
    const A = E.asp < 1 ? w === "zh" ? [44, 44] : w === "en" ? [49, 30] : [t.length > 1 ? 46 : 36, 44] : w === "zh" ? [46, 46] : w === "en" ? [t.length > 3 ? 76 : 66, 40] : [t.length > 1 ? 50 : 36, 46];
    cv.style.width = A[0] + "em";
    cv.style.height = A[1] + "em";
    box.append(sd, cv);
    $("play").append(box);
    Snd.play("card", 0.4, 1.5);
    const k = Math.min(devicePixelRatio || 1, 2), W_ = cv.width = Math.max(2, cv.clientWidth * k | 0), H_ = cv.height = Math.max(2, cv.clientHeight * k | 0), mk = (a = W_, b = H_) => {
      const c = document.createElement("canvas");
      c.width = a;
      c.height = b;
      return c;
    }, g = cv.getContext("2d"), ink = mk(), mask = mk(), tmp = mk(), fam = w === "zh" ? "GameZi,GameHan,sans-serif" : "GameLatin,GameHan,sans-serif";
    g.font = "900 100px ".concat(fam);
    const M = g.measureText(t), gw = M.actualBoundingBoxLeft + M.actualBoundingBoxRight, gh = M.actualBoundingBoxAscent + M.actualBoundingBoxDescent, fs = Math.min(W_ * 0.84 / gw, H_ * 0.8 / gh) * 100, f = fs / 100, tx = W_ / 2 - gw * f / 2 + M.actualBoundingBoxLeft * f, ty = H_ / 2 + gh * f / 2 - M.actualBoundingBoxDescent * f;
    const put = (c, s = 1) => {
      c.font = "900 ".concat(fs * s, "px ").concat(fam);
      c.lineJoin = "round";
      return [tx * s, ty * s];
    }, col = w === "zh" ? inkCol("zh", t) : w === "en" ? inkCol("en", t) : "#2a8bff";
    {
      const c = ink.getContext("2d");
      put(c);
      const q = c.createLinearGradient(0, H_ * 0.1, 0, H_ * 0.9);
      q.addColorStop(0, cmix(col, 0.55, "#ffffff"));
      q.addColorStop(0.5, col);
      q.addColorStop(1, cmix(col, 0.7, "#30106a"));
      try {
        c.fillStyle = q;
      } catch (x) {
        c.fillStyle = col;
      }
      c.fillText(t, tx, ty);
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = "rgba(255,255,255,.20)";
      for (let i = -6; i < 14; i++) {
        c.beginPath();
        const x = i * W_ * 0.11;
        c.moveTo(x, 0);
        c.lineTo(x + W_ * 0.045, 0);
        c.lineTo(x + W_ * 0.045 - H_ * 0.5, H_);
        c.lineTo(x - H_ * 0.5, H_);
        c.fill();
      }
    }
    const R = Math.min(W_, H_) * (w === "en" ? 0.13 : 0.115), S = [];
    {
      const s = Math.min(1, 150 / H_), c = mk(Math.ceil(W_ * s), Math.ceil(H_ * s)).getContext("2d", { willReadFrequently: true }), [x, y] = put(c, s);
      c.fillText(t, x, y);
      const D = c.getImageData(0, 0, c.canvas.width, c.canvas.height);
      for (let j = 0; j < D.height; j += 3) for (let i = 0; i < D.width; i += 3) if (D.data[(j * D.width + i) * 4 + 3] > 140) S.push([i / s, j / s, 0]);
    }
    const mc = mask.getContext("2d"), tc = tmp.getContext("2d");
    mc.lineCap = mc.lineJoin = "round";
    mc.lineWidth = R * 2;
    mc.strokeStyle = mc.fillStyle = "#000";
    let all = 0;
    const draw = () => {
      g.clearRect(0, 0, W_, H_);
      put(g);
      g.shadowColor = "rgba(20,8,70,.55)";
      g.shadowBlur = R * 0.5;
      g.shadowOffsetY = R * 0.22;
      g.strokeStyle = "#221a5c";
      g.lineWidth = R * 0.62;
      g.strokeText(t, tx, ty);
      g.shadowColor = "transparent";
      g.strokeStyle = "#fff4df";
      g.lineWidth = R * (w === "zh" ? 0.2 : 0.3);
      g.strokeText(t, tx, ty);
      g.fillStyle = "#d9d2f4";
      g.fillText(t, tx, ty);
      tc.globalCompositeOperation = "copy";
      tc.drawImage(mask, 0, 0);
      tc.globalCompositeOperation = "source-in";
      tc.drawImage(ink, 0, 0);
      g.drawImage(tmp, 0, 0);
      if (all) {
        g.globalAlpha = all;
        g.drawImage(ink, 0, 0);
        g.globalAlpha = 1;
      }
    };
    draw();
    const ask = () => say(o.line || ln("d", w, t));
    ask();
    let cov = 0, step = 0, idle = 0, rep = 0, over = false;
    const PQ = w === "en" && !o.quick && GR[t] ? (() => {
      let k2 = 0;
      return GR[t].map((q) => {
        const a = tx + g.measureText(t.slice(0, k2)).width * 1;
        k2 += q.l.length;
        return { q, a, b: tx + g.measureText(t.slice(0, k2)).width, n: 0, m: 0 };
      });
    })() : null, WQ = [];
    if (PQ) for (const p of S) {
      const z = PQ.find((q) => p[0] < q.b) || PQ[PQ.length - 1];
      p[3] = z;
      z.n++;
    }
    await new Promise((done) => {
      let down = false, last = null, dirty = false, gapT = 0;
      const pos = (v) => {
        const r = cv.getBoundingClientRect();
        return [(v.clientX - r.left) / r.width * W_, (v.clientY - r.top) / r.height * H_];
      };
      const rub = (a, b) => {
        mc.beginPath();
        mc.moveTo(...a);
        mc.lineTo(b[0] + 0.01, b[1]);
        mc.stroke();
        dirty = true;
        const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
        for (const p of S) if (!p[2]) {
          const z = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2), x = a[0] + dx * z - p[0], y = a[1] + dy * z - p[1];
          if (x * x + y * y < R * R) {
            p[2] = 1;
            cov++;
            if (p[3] && ++p[3].m > p[3].n * 0.55 && !p[3].ok) {
              p[3].ok = 1;
              if (p[3].q.s !== "-") WQ.push(p[3].q.s);
            }
          }
        }
        const c = cov / S.length, s = Math.floor(c * 10);
        while (step < s) {
          Snd.play("tick", 0.8, note(step));
          step++;
        }
        stars.forEach((e, i) => {
          if (c * 1.15 > (i + 0.6) / n) e.setAttribute("class", "");
        });
        if (c >= (o.quick ? 0.72 : 0.84) && !over) {
          over = true;
          done();
        }
      };
      const dn = (v) => {
        if (over) return;
        v.preventDefault();
        Snd.init();
        down = true;
        idle = 0;
        Hand.off();
        last = pos(v);
        rub(last, last);
      }, mv = (v) => {
        if (!down || over) return;
        const L = v.getCoalescedEvents ? v.getCoalescedEvents() : [];
        for (const e of L.length ? L : [v]) {
          const p = pos(e);
          if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 3) continue;
          rub(last, p);
          last = p;
        }
        idle = 0;
        Hand.off();
        const q = E.unproject(v.clientX, v.clientY, 1.2);
        for (let i = 0; i < 2; i++) E.spawn({ p: q, v: [rand(-1.5, 1.5), rand(-0.5, 2), 0], g: 3, img: pick([1, 2]), s: rand(0.05, 0.13), life: 0.6, c: pick([[1, 0.9, 0.5], [1, 0.6, 0.8], [0.6, 0.95, 1]]), vr: 5, add: 0.4 });
      }, up = () => {
        down = false;
      };
      const area = $("play");
      area.classList.add("live");
      area.addEventListener("pointerdown", dn);
      area.addEventListener("pointermove", mv);
      area.addEventListener("pointerup", up);
      area.addEventListener("pointercancel", up);
      box._off = () => {
        area.classList.remove("live");
        area.removeEventListener("pointerdown", dn);
        area.removeEventListener("pointermove", mv);
        area.removeEventListener("pointerup", up);
        area.removeEventListener("pointercancel", up);
      };
      const off = G.on((dt) => {
        if (dirty) {
          dirty = false;
          draw();
        }
        if (over) {
          off();
          return;
        }
        gapT -= dt;
        if (WQ.length && gapT <= 0 && !Voice.on) {
          Phon.snd(WQ.shift());
          gapT = 0.42;
        }
        idle += dt;
        if (idle > 2.6 && !Hand.fn) {
          const p = S.find((q) => !q[2]);
          if (p) Hand.at(() => {
            const r = cv.getBoundingClientRect(), z = Math.sin(G.time * 5) * r.height * 0.05;
            return [r.left + p[0] / W_ * r.width + z, r.top + p[1] / H_ * r.height + Math.abs(z)];
          });
        }
        if (idle > 11) {
          idle = 3;
          if (rep++ < 2) ask();
        }
      });
    });
    box._off();
    Hand.off();
    Snd.play("ok", 0.8);
    stars.forEach((e) => e.setAttribute("class", ""));
    await G.tween(0.25, (k2) => {
      all = k2;
      draw();
    });
    box.classList.add("done");
    FX.stars([0, 2.2, 1], 18, { v: 6 });
    G.dim = 1;
    if (o.quick) {
      await G.wait(0.35);
      box.remove();
      return 0;
    }
    say(named(w, t));
    if (w === "ma") {
      await heard(1.1);
      await hush(1.6);
    } else await G.wait(w === "en" ? 0.75 : 0.45);
    box.classList.add("bye");
    G.wait(0.35).then(() => box.remove());
    if (w === "zh") {
      await glyph(t, m.sp.belly(m), { hold: 0.35 });
      await castZ(t);
    } else if (w === "en") await summon(t);
    else await volley(+t);
    return { t, sub: w, latin: w !== "zh" };
  },
  /* 打地鼠：听声音找字，三个字轮流问 */
  async whack(o) {
    const w = o.w, m = G.mon, h = G.hero, IT = (w === "ma" ? unlike(o.it) : o.it).slice(0, 3).map(String), NEED = o.need || 6;
    let miss = 0;
    const P = [[-1.75, 1.9], [-0.15, 2.3], [1.45, 1.9], [-0.95, -0.1], [0.65, -0.1]];
    Cam.to({ eye: [-0.2, 3.6, 12.4], tgt: [-0.1, 1.55, 0], fov: 0.56, shift: 0.2 }, 0.7);
    m.pos[0] = MX;
    m.say("laugh", 0.9);
    m.play(MA.jump);
    const pots = P.map(([x, z], i) => {
      const q = Props.add("pot", { p: [x, 5, z], s: 0.74 });
      moveTo(q, [x, 0.62, z], 0.35 + i * 0.05, { ez: "in" }).then(() => {
        q.jv = -5;
        Snd.play("bounce", 0.6, 0.8 + i * 0.08);
        FX.puff([x, 0.05, z + 0.5], 4);
      });
      return q;
    });
    await G.wait(0.7);
    const I = [0, 1, 2].map((i) => {
      const q = Props.add("imp", { p: m.sp.mouth(m), s: 0.01, r: [0, -0.1, 0], tint: [[0.55, 0.95, 0.15, 0.8], [1, 0.55, 0.12, 0.82], [0.2, 0.8, 1, 0.8]][i], ph: i });
      q.up = 0;
      q.fn = (z) => {
        if (z.at === void 0 || z.go) return;
        const [x, y] = P[z.at];
        z.p = [x, lerp(0.55, z.at > 2 ? 2.55 : 1.42, z.up) + Math.abs(Math.sin(G.time * 4 + i)) * 0.1 * z.up, y];
        z.r[2] = Math.sin(G.time * 5 + i * 2) * 0.1;
        z.s = 0.52 * Math.min(1, z.up * 2.2 + 0.01);
      };
      return q;
    });
    const gl = el("button", "goal ask2"), pic = el("span", "gp");
    gl.append(icon("i-say", "gs"), pic);
    const pips = Array.from({ length: NEED }, () => {
      const i = el("i");
      gl.append(i);
      return i;
    });
    let T;
    const ask = () => say(w === "ma" ? "y" + T : ln("h", w, T));
    tap(gl, () => ask());
    Tray.set(gl);
    let prev = null, bag = [];
    for (let r = 0; r < NEED; r++) {
      if (!bag.length) {
        bag = shuffle(IT);
        if (bag[0] === prev) bag.push(bag.shift());
      }
      T = prev = bag.shift();
      await Gear.cheer();
      await Gear.teach(w, T);
      const sl = Gear.slow(w, T);
      ask();
      await heard(1.5);
      pic.innerHTML = "";
      pic.append(clue(w, T));
      gl._t = T;
      const at = shuffle([0, 1, 2, 3, 4]).slice(0, 3), tx = shuffle(IT), F = I.map((q, i) => {
        q.at = at[i];
        q.go = 0;
        const b = el("button", "sgn " + w);
        b._v = tx[i];
        b.append(face(w, tx[i]));
        const f = Fl.add(b, { s: 0, bx: 0, by: 0 });
        f.b = b;
        f.fn = (z) => {
          const p = E.project([q.p[0], q.p[1] + 0.98, q.p[2]]);
          z.x = p[0] / E.w;
          z.y = p[1] / E.h;
        };
        G.wait(i * 0.1).then(() => {
          Snd.play("pop", 0.7, 0.8 + i * 0.15);
          G.tween(0.35, (k) => {
            q.up = k;
            f.s = k;
          }, "back");
        });
        return f;
      });
      let idle = 0, bad = 0, rep = 0, aid = false, off;
      await new Promise((ok) => {
        off = G.on((dt) => {
          idle += dt;
          if (idle > (bad ? 2.5 : (w === "ma" ? 10 : 7) * sl) && !Hand.fn) {
            if (!bad) aid = true;
            const f = F.find((x) => x.b._v === T);
            Hand.at(() => [f.x * E.w, f.y * E.h]);
          }
          if (idle > 9) {
            idle = 2;
            if (rep++ < 3) ask();
          }
        });
        F.forEach((f, i) => tap(f.b, async () => {
          if (f.used) return;
          f.used = 1;
          idle = 0;
          Hand.off();
          const q = I[i];
          if (f.b._v === T) {
            Voice.stop();
            off();
            F.forEach((x) => {
              x.used = 1;
            });
            ok(i);
            return;
          }
          bad++;
          miss++;
          f.b.classList.add("no");
          Snd.play("hehe", 0.9, 1.4);
          say("x_no", { soft: 1 });
          q.jv = 5;
          await G.wait(0.4);
          G.tween(0.25, (k) => {
            q.up = 1 - k;
            f.s = 1 - k;
          }).then(() => {
            f.dead = 1;
          });
        }));
      }).then(async (i) => {
        const q = I[i], f = F[i], a = [...q.p];
        f.b.classList.add("yes");
        pips[r].classList.add("on");
        h.play(r % 2 ? HA.jabL : HA.jabR);
        await bolt(h.at("wrR", 0, -0.2, 0.2), a, 0.18, { s: 0.32, arc: 0.8 });
        Snd.play("bounce", 1, 1.2);
        Snd.play("tick", 1, note(r * 2));
        FX.stars(a, 9, { s: 0.9 });
        q.jv = -9;
        Learn.mark(w, T, w === "ma" ? showT(T) : T, bad, aid ? 0 : 1);
        pic.innerHTML = "";
        gl._t = null;
        await G.wait(0.45);
        I.forEach((z, j) => {
          const u = z.up;
          G.tween(0.22, (k) => {
            z.up = u * (1 - k);
            if (!F[j].dead) F[j].s = 1 - k;
          }).then(() => {
            F[j].dead = 1;
          });
        });
        await G.wait(0.32);
      });
    }
    Tray.off();
    Cam.to(WIDE, 0.5);
    m.say("laugh", 0.5);
    Snd.play("whistle", 0.5, 1.2);
    await Promise.all(I.map(async (q, i) => {
      await G.wait(i * 0.16);
      q.go = 1;
      q.s = 0.52;
      q.fn = null;
      const b = m.sp.belly(m);
      Snd.play("swish", 0.7, 1.2);
      await moveTo(q, [b[0] - 0.3, b[1] + (i - 1) * 0.6, b[2]], 0.42, { h: 1.7, spin: 12, ez: "in" });
      q.dead = 1;
      FX.stars(b, 6);
      hurt({ soft: i < 2, big: i === 2, v: 0.7, clip: i < 2 ? CL.poke : CL.flip });
    }));
    pots.forEach((q, i) => G.wait(i * 0.05).then(() => shrink(q, 0.25)));
    await G.wait(0.8);
    return { t: textT(w, T), sub: w, latin: w !== "zh" };
  },
  /* 飞起来：手指带着英雄飞，按顺序接住字母或数字 */
  async fly(o) {
    const w = o.w, t = String(o.t), m = G.mon, h = G.hero, op = splitOp(t), PH = w === "en" && !o.seq ? GR[t] : null, SEQ = o.seq ? o.seq.map(String) : PH ? PH.map((q2) => q2.l) : w === "en" ? [...t] : Array(5).fill(t), same = w === "zh", bad = w === "en" ? shuffle([..."abcdefghikmnoprstuvwxyz"].filter((c) => !t.includes(c))).slice(0, 3) : same ? o.it.filter((x) => x !== t).map(String) : null;
    let got = 0, miss = 0, over = false;
    const plq = el("div", "plq fl" + (SEQ.length > 6 ? " sm" : "")), sl = SEQ.map((c) => {
      const d = el("span", "sl" + (w === "zh" ? " z" : ""));
      if (PH && c.length > 1) d.classList.add("w2");
      const g = el("i", c.length > 1 && w === "ma" ? "dd" : "", c);
      if (o.seq && c !== SEQ[0]) g.style.visibility = "hidden";
      d.append(g);
      return d;
    }), bare = (i) => {
      if (sl[i]) sl[i].firstChild.style.visibility = "";
    };
    if (w !== "ma") plq.append(picEl(picOf(w, t), "pp"));
    plq.append(...sl);
    sl[0].classList.add("nx");
    Cam.to(Object.assign({}, BAT, { shift: 0.17 }), 0.6);
    Tray.set(plq);
    m.say("laugh", 0.7);
    const ask = () => say(w === "ma" ? LINES["F" + t] ? "F" + t : SEQ.map((v) => "n" + v) : w === "en" ? "p_" + t : ln("j", w, t));
    say("fly", { min: 0.8 }).then(() => {
      if (!over) ask();
    });
    h.play(HA.dive, { hold: true });
    h.ry = 1.15;
    Snd.play("beam", 0.7, 0.8);
    FX.puff([HX, 0.05, 0.3], 10);
    const aim = [HX + 0.2, 2.6], F = [];
    let q = 0, idle = 0, rep = 0, tm = 0.6, k = 0;
    await G.tween(0.4, (z) => {
      h.pos[1] = 1.5 * z;
    }, "out");
    const area = $("play");
    area.classList.add("live");
    let dn = false;
    const mv = (v) => {
      if (v.type === "pointerdown") {
        dn = true;
        Snd.init();
      }
      if (!dn) return;
      const p = E.unproject(v.clientX, v.clientY, 0.3);
      aim[0] = clamp(p[0], -4.4, 1);
      aim[1] = clamp(p[1], 0.9, 4.7);
      idle = 0;
      Hand.off();
    }, up = () => {
      dn = false;
    };
    area.addEventListener("pointerdown", mv);
    area.addEventListener("pointermove", mv);
    area.addEventListener("pointerup", up);
    area.addEventListener("pointercancel", up);
    const chest = () => {
      const p = E.project(h.at("chest", 0, 0.3, 0.5));
      return p;
    }, COL = ["#ff7fa8", "#ffb224", "#28c3a0", "#3d9bff", "#b566ff"];
    let since = 0;
    const shoot = () => {
      const need = SEQ[got], live = F.some((f2) => !f2.used && f2.v === need);
      let v;
      if (!live || since > 1) {
        v = need;
        since = 0;
      } else {
        since++;
        v = bad ? pick(bad) : SEQ[Math.min(SEQ.length - 1, got + 1 + (Math.random() * 2 | 0))];
      }
      const i = k++, b = el("div", "bub hard");
      shades(b, "--b", COL[i % 5]);
      b.append(el("b", w === "zh" ? "zh" : v.length > 1 ? "dd" : "", v));
      const p = mouthPt(), x0 = p[0] / E.w, y0 = p[1] / E.h, y1 = [0.3, 0.5, 0.2, 0.4, 0.56][i % 5];
      const f = Fl.add(b, { x: x0, y: y0, s: 0.2, v, q: 0, by: 8e-3 });
      F.push(f);
      m.play(MA.nudge);
      m.mt = 1;
      Snd.play("blub", 0.5, rand(1, 1.4));
      G.wait(0.25).then(() => {
        m.mt = 0;
      });
      f.fn = (g, dt) => {
        if (g.used) return;
        g.q += dt / 6.2;
        const z = g.q;
        g.s = Math.min(1, 0.2 + z * 7);
        g.x = lerp(x0, -0.08, z);
        g.y = lerp(y0, y1, Math.min(1, z * 2.6)) + Math.sin(z * 8 + i) * 0.02;
        if (z >= 1) {
          g.used = 1;
          g.dead = 1;
        }
      };
    };
    await new Promise((done) => {
      const off = G.on((dt) => {
        if (over) return;
        idle += dt;
        q += dt;
        const c0 = [h.pos[0], h.pos[1]];
        h.pos[0] = damp(h.pos[0], aim[0], 6, dt);
        h.pos[1] = damp(h.pos[1], aim[1] - 1.75, 7, dt) + Math.sin(q * 3) * 3e-3;
        h.r.rz = clamp((h.pos[1] - c0[1]) / dt * 0.06, -0.35, 0.35);
        if (Math.random() < 0.5) E.spawn({ p: h.at("anL", 0, 0, 0).map((z) => z + rand(-0.1, 0.1)), v: [rand(-4, -2), rand(-0.4, 0.4), 0], img: pick([0, 1]), s: rand(0.08, 0.2), s2: 0.02, life: 0.45, c: pick([[1, 0.8, 0.4], [1, 0.55, 0.2]]) });
        if (Math.random() < 0.3) streaks(6.5, -6.5, 0.4, 5, 1);
        tm -= dt;
        if (tm <= 0) {
          tm = 1.55;
          shoot();
        }
        const p = chest(), rr = E.h * 0.045 + parseFloat(getComputedStyle(document.documentElement).fontSize) * 0;
        for (const f of F) {
          if (f.used || f.q < 0.06) continue;
          const rad = f.el.offsetWidth * 0.5, d = Math.hypot(f.x * E.w - p[0], f.y * E.h - p[1]);
          if (d > rad * 1.25 + rr) continue;
          f.used = 1;
          const z = E.unproject(f.x * E.w, f.y * E.h, 1);
          if (f.v === SEQ[got]) {
            const i = got++;
            sl[i].classList.remove("nx");
            if (sl[got]) sl[got].classList.add("nx");
            Snd.play("pop", PH ? 0.6 : 1, 1.1);
            if (PH) Phon.snd(PH[i].s);
            else Snd.play("tick", 1, note(Math.min(11, i * (SEQ.length > 6 ? 1 : 2))));
            bare(i);
            FX.stars(z, 7, { s: 0.8 });
            h.bump(-1.5);
            Fl.to(f, () => ctr(sl[i]), 0.3, 0.8, 0.05).then(() => {
              f.dead = 1;
              sl[i].classList.add("on");
            });
            if (got === SEQ.length) {
              over = true;
              off();
              G.wait(0.45).then(done);
            }
          } else {
            miss++;
            if (miss > 1) bare(got);
            Snd.play("bounce", 0.9, 0.7);
            FX.stars(z, 3, { s: 0.6 });
            h.bump(3);
            f.el.classList.add("no");
            const y = f.y;
            G.tween(0.5, (u) => {
              f.y = y - u * 0.5;
              f.r = u * 8;
              f.s = 1 - u * 0.5;
            }, "in").then(() => {
              f.dead = 1;
            });
          }
        }
        if (idle > (o.seq ? 7 : 3) && !Hand.fn) {
          bare(got);
          const f = F.find((z) => !z.used && z.v === SEQ[got] && z.q > 0.1);
          if (f) Hand.at(() => f.used || f.dead ? (Hand.off(), null) : [f.x * E.w, f.y * E.h]);
        }
        if (idle > 12) {
          idle = 3;
          if (rep++ < 3) ask();
        }
      });
    });
    area.classList.remove("live");
    area.removeEventListener("pointerdown", mv);
    area.removeEventListener("pointermove", mv);
    area.removeEventListener("pointerup", up);
    area.removeEventListener("pointercancel", up);
    Hand.off();
    F.forEach((f) => {
      if (!f.used) {
        f.used = 1;
        G.tween(0.25, (z) => {
          f.s = 1 - z;
        }).then(() => {
          f.dead = 1;
        });
      }
    });
    if (!o.seq) Learn.mark(w, t, t, miss > 3 ? 2 : miss > 1 ? 1 : 0, 0);
    plq.classList.add("done");
    say(o.seq ? SEQ.map((v) => "n" + v) : named(w, t));
    h.r.rz = 0;
    const a = [...h.pos];
    h.play(HA.spin);
    await G.tween(0.6, (z) => {
      h.pos[0] = lerp(a[0], HX, z);
      h.pos[1] = lerp(a[1], 0, z * z);
      h.ry = lerp(1.15, 0.86, z);
    });
    h.pos = [HX, 0, 0];
    thump(0.5, HX);
    await G.wait(w === "en" ? 0.6 : 0.2);
    Tray.off();
    if (w === "zh") await castZ(t);
    else if (w === "en") await summon(t);
    else await bolts(3);
    return { t: o.seq ? SEQ[SEQ.length - 1] : t, sub: w, latin: w !== "zh" };
  },
  /* 翻卡片：一次只考一样。字一直亮在下面；翻开一张星星卡，看图、听音，再从字里把它找出来。
     翻开的不会盖回去，不用记哪张在哪里。容易还是难，只看“几个字里挑一个” */
  async pair(o) {
    const w = o.w, m = G.mon, g = Gear.of(w), K = (t) => w === "ma" ? ansId(t) : t, all = w === "ma" ? unlike(o.it).map(String) : apart(w, [...new Set(o.it.map(String))]), IT = all.slice(0, g < 0 ? 2 : 3);
    const more = g < 1 ? [] : (w === "ma" ? shuffle(IT.flatMap((t) => rivals(t))) : Gear.sort(w, pick(IT), [.../* @__PURE__ */ new Set([...all.slice(3), ...(o.more || []).map(String), ...learned(w)])])).map(K).filter((v) => !IT.some((t) => K(t) === v || clash(w, t, v))).slice(0, 1);
    Cam.to(PNT, 0.6);
    G.dim = 0.6;
    m.play(MA.think);
    const box = el("div", "prs"), C = shuffle(IT).map((t, i) => {
      const b = el("button", "pc"), a = el("span", "pa " + w), z = el("span", "pz");
      shades(z, "--p", PCOL[i % 3]);
      a.append(w !== "ma" || kind(t) === "num" ? meanEl(w, t) : kind(t) === "shp" ? aEl(t) : qEl(t, "ex"));
      z.append(starSvg());
      b.append(a, z);
      b._v = t;
      b.style.animationDelay = i * 0.1 + "s";
      b.setAttribute("aria-label", "星星卡");
      return b;
    }), bx = el("div", "gops rest"), F = shuffle([...IT.map(K), ...more]).map((v, i) => {
      const e = el("button", "gop " + w);
      shades(e, "--b", BC5[i % 5]);
      e.append(face(w, v));
      e._v = v;
      e.style.animationDelay = 0.3 + i * 0.09 + "s";
      return e;
    });
    bx.classList.add("n" + F.length);
    bx.append(...F);
    box.append(...C);
    $("play").append(box);
    Tray.set(bx);
    Snd.play("card", 0.5, 1.4);
    let cur = null, left = IT.length, bad = 0, aid = false, hold = false, idle = 0, rep = 0;
    const ask = () => say(cur ? findL(w, cur._v) : left < IT.length ? "pair2" : "pair"), right = () => F.find((e) => !e._ok && e._v === K(cur._v)), nudge = (e) => {
      e.classList.remove("no");
      void e.offsetWidth;
      e.classList.add("no");
    };
    ask();
    await new Promise((done) => {
      const off = G.on((dt) => {
        if (hold) return;
        idle += dt;
        if (!Hand.fn && idle > (cur ? bad ? 2.6 : (w === "ma" ? 10 : 7) * Gear.slow(w, cur._v) : left === IT.length ? 2.4 : 3.6)) {
          if (cur && !bad) aid = true;
          const e = cur ? right() : C.find((b) => !b._ok);
          if (e) Hand.at(e);
        }
        if (idle > 13) {
          idle = 5;
          if (rep++ < 3) ask();
        }
      });
      C.forEach((b) => tap(b, async () => {
        if (hold || b._ok) return;
        idle = 0;
        Hand.off();
        if (cur) {
          if (b !== cur) {
            nudge(b);
            Snd.play("tap", 0.6);
          }
          ask();
          return;
        }
        hold = true;
        cur = b;
        bad = rep = 0;
        aid = false;
        Voice.stop();
        box.classList.add("pon");
        b.classList.add("up", "on");
        Snd.play("swish", 0.7, 1.4);
        Snd.play("magic", 0.35, 1.6);
        await G.wait(0.3);
        FX.stars(E.unproject(...ctr(b), 1.5), 8, { s: 0.8 });
        await Gear.cheer();
        await Gear.teach(w, b._v);
        ask();
        await heard(1.5);
        bx.classList.remove("rest");
        idle = 0;
        hold = false;
      }));
      F.forEach((e) => tap(e, async () => {
        if (hold || e._ok) return;
        idle = 0;
        Hand.off();
        if (!cur) {
          Snd.play("tap", 0.6);
          C.forEach((b2) => {
            if (!b2._ok) nudge(b2);
          });
          idle = 9;
          return;
        }
        const t = cur._v;
        if (e._v !== K(t)) {
          const n2 = ++bad;
          nudge(e);
          Snd.play("no", 0.7);
          m.say("laugh", 0.5);
          await say("x_no", { min: 0.5 });
          if (cur && cur._v === t && bad === n2 && !hold) ask();
          return;
        }
        hold = true;
        const b = cur, n = F.filter((z) => !z._ok).length, p = el("span", "plb");
        e._ok = b._ok = 1;
        left--;
        Learn.mark(w, t, w === "ma" ? showT(t) : t, Math.min(2, bad), n < 2 || aid && !bad ? 0 : 1);
        Snd.play("ok", 0.8, 1 + (IT.length - left - 1) * 0.12);
        e.classList.add("win");
        await G.wait(0.14);
        p.append(e.firstChild.cloneNode(true));
        b.append(p);
        await orbFly2(e, ctr(p));
        p.classList.add("in");
        b.classList.add("ok");
        Snd.play("pop", 0.9, 1.2);
        FX.stars(E.unproject(...ctr(p), 1.5), 8);
        say(named(w, t), { min: 0.6 });
        await heard(1);
        await G.wait(0.7);
        await hush(1.8);
        orbFly(w === "ma" ? p : b, toMon, 0.35);
        b.classList.add("gone");
        await G.wait(0.36);
        hurt({ big: !left, soft: !!left, v: 0.8, clip: left ? CL.poke : CL.flip });
        cur = null;
        box.classList.remove("pon");
        bx.classList.add("rest");
        if (!left) {
          off();
          await G.wait(0.7);
          done();
          return;
        }
        await G.wait(0.25);
        idle = rep = 0;
        hold = false;
        ask();
      }));
    });
    box.remove();
    Hand.off();
    Tray.off();
    G.dim = 1;
    await bolts(3);
    return { t: textT(w, IT[0]), sub: w, latin: w !== "zh" && !(w === "ma" && kind(IT[0]) === "shp"), q: IT };
  }
});
const Charge = {
  async zh(t, L) {
    const m = Learn.mem[t];
    if (!m || m.n < 2 || LV.of(m) === 3 && Math.random() < 0.35) {
      await Beat.paint({ w: "zh", t, quick: 1, line: "q" + t });
      Learn.mark("zh", t, t, 0, 0);
      return 0;
    }
    return Charge.find("zh", t, L);
  },
  async en(t, L) {
    const m = Learn.mem[t];
    return !m || m.n < 2 || Math.random() < (LV.of(m) === 3 ? 0.5 : 0.25) ? Beat.spellWord(t, L.ch > 1 ? 2 : 1, "q_") : Charge.find("en", t, L);
  },
  async find(w, t, L) {
    const alt = [.../* @__PURE__ */ new Set([...L.it, ...L.pool.own, ...L.pool.old])].filter((c) => c !== t), gi = (await Gear.cheer(), await Gear.teach(w, t), Gear.item(w, t)), O = (gi ? Gear.sort(w, t, alt) : shuffle(alt).sort((a, b) => w === "en" ? (b[0] === t[0]) - (a[0] === t[0]) : 0)).slice(0, Gear.many(w, t, 3, 2, 4) - 1), cards = shuffle([t, ...O]).map((c) => w === "zh" ? runeEl(c) : wordEl(c)), right = cards.find((b) => b._v === t), chg = el("div", "chg"), line = (w === "en" ? "q_" : "q") + t;
    chg.append(picEl(picOf(w, t)));
    const f = Fl.add(chg, { x: 0.5, y: 0.36, s: 0, bx: 0, by: 6e-3 });
    G.tween(0.35, (k) => {
      f.s = k;
    }, "back");
    Tray.set(...cards);
    const ask = () => say(line);
    ask();
    let miss = 0, aid = false;
    for (; ; ) {
      const c = await Tray.choose(cards, (n) => {
        if (n > 1 || miss) {
          Hand.at(right);
          if (!miss) aid = true;
        }
        ask();
      }, 6 * Gear.slow(w, t));
      if (c === right) {
        c.classList.add("win");
        Snd.play("ok", 0.8);
        if (w === "en") say(named("en", t));
        break;
      }
      miss++;
      c.classList.add("gone");
      Snd.play("no", 0.7);
      cards.splice(cards.indexOf(c), 1);
      await say("x_no", { min: 0.5 });
      c.remove();
      if (cards.length === 1) Hand.at(right);
      ask();
    }
    Learn.mark(w, t, t, miss, aid ? 0 : 1);
    await G.wait(w === "en" ? 0.9 : 0.35);
    Tray.off();
    f.dead = 1;
    return miss;
  }
};
const fireW = async (w, t) => {
  if (w === "zh") {
    say("c" + t);
    await glyph(t, G.mon.sp.belly(G.mon), { hold: 0.2 });
    await castZ(t);
  } else if (w === "en") {
    say("c_" + t);
    await summon(t);
  } else if (isN(t)) await volley(val(t));
  else {
    const q = Stk.add(await maTex(t), { p: [G.hero.pos[0] + 1.4, 2.3, 1.7], s: 0.01 });
    G.hero.play(HA.cast);
    Snd.play("magic", 0.9);
    await pop(q, 1.2, 0.35);
    FX.stars(q.p, 10, { v: 4 });
    await G.wait(0.3);
    Cam.to(ACT, 0.4);
    await Arm.S[pick(kind(t) === "clk" ? ["o", "t", "d"] : ["d", "t", "o", "c", "r"])](q, G.mon, { t, v: Math.random() * 12 | 0, c: [1, 0.8, 0.35] });
    if (!q.dead) shrink(q, 0.25);
    await G.wait(0.3);
  }
};
const maTex = (t) => kind(t) === "clk" ? svgTex("m" + t, "0 0 100 102", clockIn(nums(t)[0]), 256) : svgTex("m" + t + Math.random(), "0 0 100 104", shapeIn(String(t).slice(1), pick(SPAL)), 256);
const wdW = (t) => {
  const x = wdW.x || (wdW.x = document.createElement("canvas").getContext("2d"));
  x.font = '900 100px "GameLatin","GameHan",sans-serif';
  return x.measureText(t).width / 100;
}, longW = (b, t) => {
  const m = wdW(t);
  if (m > 2.66) {
    b.classList.add("xl");
    b.style.setProperty("--k", Math.min(1, 3.36 / m).toFixed(3));
    b.style.setProperty("--kp", (2.66 / m).toFixed(3));
  }
  return b;
};
const wordEl = (t) => {
  const b = el("button", "rune en"), k = tagCol("en", t);
  shades(b, "--c", k);
  b.style.setProperty("--d", dark(k));
  b._v = t;
  const e = el("b", t.length > 3 ? "l4" : "", t);
  b.append(e);
  return t.length > 3 ? longW(b, t) : b;
};
const twoL = (t) => {
  const k = kind(t), m = nums(t);
  return k === "ten" || k === "gap" ? ["".concat(m[0], "+?"), "=".concat(m[1])] : k === "pat" ? ["".concat(m[0], " ").concat(m[1]), "".concat(m[2], " ?")] : null;
};
const weaponEl = (w, t, o = {}) => {
  const b = el("button", "wpn " + w + (o.own ? " own" : "")), g = w === "ma" ? null : TAG[tagOf(w, t)], c = g ? g[1] : "#4a86ff";
  b._v = t;
  shades(b, "--c", c);
  b.style.setProperty("--d", dark(c));
  if (w === "ma" && !isN(t)) {
    b.append(aEl(t));
    if (o.own) {
      const st = el("span", "mine");
      st.append(starSvg());
      b.append(st);
    }
    b.classList.add("pc_");
    return b;
  }
  const s = w === "ma" ? showT(t) : String(t), e = el("b", "", s), two = w === "ma" && twoL(t);
  if (two) {
    e.className = "l6";
    e.replaceChildren(...two.map((x) => el("span", "", x)));
  } else if (s.length > 2 && w === "ma") e.classList.add(s.length > 5 ? "l7" : s.length > 3 ? "l4" : "l3");
  else if (s.length > 3) {
    e.classList.add("l4");
    if (w === "en") longW(b, s);
  }
  b.append(e);
  if (o.pic) b.append(picEl(picOf(w, t), "wp"));
  if (o.own) {
    const st = el("span", "mine");
    st.append(starSvg());
    b.append(st);
  }
  return b;
};
const Weak = {
  // 汉字：头上是图，念出是哪个字，选写着这个字的卡片
  zh: (F) => ({ el: () => [picEl(ZH[F.t][0])], line: "b" + F.t, again: "e" + F.t, grade: (t) => t === F.t ? 2 : 0 }),
  // 英语：头上是哪样东西的图，就选写着哪个词的卡片
  en: (F) => ({ el: () => [picEl(picOf("en", F.t))], line: "v_" + F.t, again: "v2_" + F.t, grade: (t) => t === F.t ? 2 : 0 }),
  // 数学：头上是一个数，选算出来一样多的武器；两位数就给它看几捆加几颗
  ma: (F) => {
    const k = kind(F.t);
    if (k === "clk" || k === "shp") return { el: () => [k === "clk" ? el("b", "", clkT(F.t)) : shapeSvg(String(F.t).slice(1), "#8c84c8", "shp shd")], line: "K" + F.t, grade: (t) => ansId(t) === ansId(F.t) ? 2 : 0 };
    const num = k === "num";
    return { el: () => [num ? numPic(F.t) : el("b", "", String(F.n))], line: num ? "k_n" : "K" + F.n, grade: (t) => val(t) === F.n ? 2 : 0 };
  }
};
const lineUp = (L) => {
  const w = L.w, bad = (t) => (Learn.mem[t] || {}).bad || 0, own = L.pool.own, fears = (k, t) => WEAK[k].includes(tagOf(w, t));
  let base = L.it.slice(), hand, foes = [];
  if (base.length > 3) {
    base = shuffle(base).sort((a, b) => bad(b) - bad(a));
    const s = w !== "zh" ? null : base.find((t) => fears(L.mon, t));
    base = [.../* @__PURE__ */ new Set([...s ? [s] : [], ...base])].slice(0, 3);
  }
  if (w === "ma") {
    hand = unlike([...base, ...own]).slice(0, L.ch ? 5 : 4);
    const N = shuffle(unlike(base)), M = shuffle(hand.filter((t) => t !== N[0])), K = foesOf(L);
    for (let i = 0; i < K.length && i < M.length; i++) foes.push({ k: K[i], t: M[i], n: val(M[i]) });
    foes.push({ k: L.mon, t: N[0], n: val(N[0]), big: 1 });
  } else {
    const old = [...L.pool.old, ...L.it.filter((t) => !base.includes(t))], K = foesOf(L), likes = (k, Q) => w === "zh" && Q.find((t) => fears(k, t)) || Q[0];
    const top = likes(L.mon, shuffle(base));
    hand = [...base];
    const more = [...own, ...old], size = L.ch ? w === "zh" ? 5 : 4 : 3;
    for (const k of K) {
      const t = w === "zh" && !hand.some((x) => x !== top && fears(k, x)) && more.find((x) => !hand.includes(x) && fears(k, x));
      if (t && hand.length < size) hand.push(t);
    }
    for (const t of more) if (hand.length < size && !hand.includes(t)) hand.push(t);
    const left = shuffle(hand.filter((t) => t !== top));
    for (const k of K) {
      const t = likes(k, left);
      if (!t) break;
      left.splice(left.indexOf(t), 1);
      foes.push({ k, t });
    }
    foes.push({ k: L.mon, t: top, big: 1 });
  }
  return { hand: [...hand.slice(0, 3), ...hand.slice(3)], foes };
};
const smallSp = (k) => Object.assign(Object.create(SPEC[k]), { scale: SPEC[k].scale * 0.62, h: SPEC[k].h * 0.62, small: 1 });
const bounceOff = async (w, t) => {
  const h = G.hero, m = G.mon;
  if (w === "zh") return (DUD[t] || dud)(() => m.sp.belly(m), t);
  const q = w === "en" && !PAL[t] ? await Arm.mk(w, t, { p: h.at("chest", 0.4, 1.4, 0.8) }) : Props.add(w === "en" ? t : "star", { p: h.at("chest", 0.4, 1.4, 0.8), s: 0.01 });
  h.play(HA.push);
  await pop(q, w === "en" ? 0.7 : 0.6, 0.2);
  Snd.play("swish", 0.9);
  await moveTo(q, m.sp.belly(m), 0.26, { h: 0.6, spin: 6 });
  Snd.play("boing", 1);
  m.bump(4);
  await moveTo(q, [-0.6, 0.5, 1.9], 0.5, { h: 1.7, spin: -9 });
  shrink(q, 0.25);
};
const Foe = {
  // the big one steps back and a little one jumps in
  async away() {
    const m = G.mon;
    m.say("laugh", 1);
    m.play(MA.taunt);
    await G.wait(0.8);
    m.ry = 1.1;
    m.play(WALK[m.key], { loop: true, dur: wdur(m), speed: 2.2 });
    await G.tween(0.8, (k) => {
      m.pos[0] = lerp(MX, 9.5, k);
    }, "in");
    m.stop();
    m.vis = false;
  },
  async small(k) {
    const m = Mons.ok[k];
    m.sp = smallSp(k);
    m.reset();
    m.pos = [MX - 0.5, 8.5, 0.3];
    G.mon = m;
    UI.banner("小弟来啦！", 1);
    Snd.play("meteor", 0.8, 1.2);
    Cam.to(WIDE, 0.5);
    await G.tween(0.45, (z) => {
      m.pos[1] = 8.5 * (1 - z);
    }, "in");
    m.pos[1] = 0;
    thump(0.9, m.pos[0]);
    m.play(CL.squash);
    m.say("call", 1);
    await G.wait(0.75);
  },
  async big(m) {
    G.mon = m;
    m.sp = SPEC[m.key];
    m.reset();
    m.pos = [9.5, 0, 0];
    m.ry = -1.3;
    m.at_ = 0.55;
    Cam.to(WIDE, 0.5);
    m.play(WALK[m.key], { loop: true, dur: wdur(m), speed: 2.2 });
    Snd.play("drums", 0.9);
    await G.tween(0.8, (k) => {
      m.pos[0] = lerp(9.5, MX, k);
      m.ry = lerp(-1.3, -0.72, k);
    }, "out");
    m.stop();
    m.mt = 1;
    m.say("mad", 1.1);
    Cam.shake(1);
    m.play(MA.jump);
    await G.wait(0.6);
    thump(1.4, MX);
    m.mt = 0;
    await G.wait(0.3);
  },
  // blasted off into the sky
  async out() {
    const m = G.mon, a = [...m.pos], s = m.scale;
    m.lt = 0;
    m.mt = 1;
    Snd.play("fly", 0.8, 0.9);
    m.say("hurt", 1);
    m.play((t) => ({ rz: -t * 15 }), { loop: true, dur: 9 });
    await G.tween(0.8, (k) => {
      m.pos = [lerp(a[0], 6.5, k), lerp(a[1], 7.2, ease.out(k)), lerp(a[2], -9, k)];
      m.scale = s * (1 - 0.8 * k);
    }, "lin");
    FX.flash([...m.pos], 1.6, [1, 0.95, 0.7], 0.35);
    FX.stars([...m.pos], 5, { s: 0.6 });
    Snd.play("tick", 1, 2);
    m.vis = false;
    m.stop();
    m.r.rz = 0;
    await G.wait(0.25);
  }
};
Beat.boss = async (o) => {
  const L = o.L, w = L.w, boss = G.mon, h = G.hero, { hand, foes } = lineUp(L);
  let extra = 0, miss = 0, fi = 0;
  UI.hud(false);
  G.dim = 1;
  Cam.to(WIDE, 0.6);
  boss.at_ = 0.55;
  if (L.rev) {
    const c = Props.add("crown", { p: boss.sp.top(boss), s: 0.01, keep: 1 });
    c.fn = (q) => {
      const a = boss.sp.top(boss);
      q.p = [a[0], a[1] + 0.38, a[2]];
      q.r[2] = boss.r.rz;
      if (boss.good || !boss.vis || G.mon !== boss) q.s = 1e-3;
      else if (q.s < 0.55) q.s += 0.03;
    };
    Snd.play("up", 0.6);
  }
  VX.load();
  Snd.music("boss");
  G.minHot = 0.28;
  Snd.play("drums", 1);
  UI.banner("决战！", 1.4);
  h.play(HA.power);
  boss.play(MA.roar, { at: [[0.35, () => {
    boss.mt = 1;
    boss.say("mad", 1.1);
    Cam.shake(0.9);
  }], [1.4, () => {
    boss.mt = 0;
  }]] });
  await G.wait(1.7);
  h.stop();
  if (foes.length > 1) await Foe.away();
  for (; ; ) {
    const T0 = L.ch ? foes.length + 2 + extra + (Gear.of(w) < 0 ? 1 : 0) : 0;
    let en = T0, lost = false;
    for (; fi < foes.length; fi++) {
      const F = foes[fi], Wk = Weak[w](F, w, L.ch), used = /* @__PURE__ */ new Set();
      G.foe = F;
      let hp = 2, note_ = false;
      if (!F.big) {
        await Foe.small(F.k);
        say("g_" + F.k);
        await G.wait(0.4);
        await hush(3);
      } else if (foes.length > 1) {
        await Foe.big(boss);
        say("g_big");
        await G.wait(0.4);
        await hush(3);
      }
      const m2 = G.mon;
      UI.duel(1, { hp, en, T0, foes, fi });
      while (hp > 0) {
        if (T0 && en <= 0) {
          lost = true;
          break;
        }
        settle();
        m2.at_ = 0.5;
        const left = hand.filter((t2) => !used.has(t2)), fear = el("div", "fear" + (w === "ma" ? " n" : " v"));
        fear.append(...Wk.el());
        const ff = Fl.add(fear, { s: 0, bx: 2e-3, by: 6e-3 });
        ff.fn = (q) => {
          const p = E.project([m2.pos[0] - (F.big ? 2 : 1.6), m2.sp.h + 0.5, 0.5]);
          q.x = p[0] / E.w;
          q.y = Math.max(E.asp < 1 ? 0.27 : 0.25, p[1] / E.h);
        };
        G.tween(0.35, (k) => {
          ff.s = k;
        }, "back");
        const cards = left.map((t2) => weaponEl(w, t2, { own: !L.it.includes(t2) })), bx = el("div", "hnd n" + cards.length);
        bx.append(...cards);
        const best = cards.find((b2) => Wk.grade(b2._v) === 2);
        Cam.to(BAT, 0.6);
        m2.lt = 0.1;
        Tray.set(bx);
        Snd.play("card", 0.5, 1.4);
        const ask = () => {
          if (w === "ma") {
            say(note_ ? ["b_hardn", Wk.line] : Wk.line);
            note_ = false;
          } else say(note_ ? Wk.again : Wk.line);
        };
        ask();
        let led = false;
        const c = await Tray.choose(cards, (n) => {
          if (n > 1 || used.size > 1 || !Save.d.wins) {
            Hand.at(best);
            led = true;
          }
          ask();
        }, w === "ma" ? 11 : 7), t = c._v, g = Wk.grade(t);
        if (w !== "ma" && !used.size && !led) Learn.mark(w, F.t, F.t, g === 2 ? 0 : 1);
        used.add(t);
        Voice.stop();
        Snd.play("ok", 0.6);
        c.classList.add("win");
        await G.wait(0.3);
        Tray.off();
        ff.dead = 1;
        if (T0) UI.bolts(--en);
        if (g === 0) {
          await bounceOff(w, t);
          UI.banner("不是这个！", 0.9);
          m2.say("laugh", 1);
          await m2.play(MA.taunt);
          note_ = true;
          if (w === "ma") Learn.mark(w, t, t, 1);
          miss++;
          await pick([Strike.stomp, Strike.throw_, Strike.gust])();
          tidy();
          continue;
        }
        const sh = F.big && g === 2 && Shout.ok() ? await Shout.word(w, t) : 0, ms = sh ? 0 : await Charge[w](t, L);
        miss += ms;
        if (!ms) {
          if (!sh) UI.banner("强化成功！", 0.8);
          Snd.play("power", 0.9);
          FX.ground(h.pos[0], 0, [1, 0.8, 0.4], 4, 0.8, 2);
          if (T0 && en < T0) {
            en++;
            G.wait(0.3).then(() => {
              UI.bolts(en);
              Snd.play("up", 0.7);
            });
          }
        }
        G.tween(0.3, (k) => {
          h.charge = k;
        });
        await G.wait(0.45);
        h.charge = 0;
        const su = g === 2 && await Sup.run(w, t, !!F.big);
        if (!su) await fireW(w, t);
        Shout.calm();
        h.stop();
        if (!m2.vis) m2.vis = true;
        Cam.to(WIDE, 0.4);
        hp = Math.max(0, hp - g);
        if (g === 2) {
          if (!su) {
            Snd.play("ko", 0.9);
            UI.banner("一招打倒！", 1.1);
            hurt({ big: 1, clip: F.big ? CL.squash : CL.pat });
          }
          say(w === "ma" && isN(F.t) ? ["n" + F.n, "b_ko"] : "b_ko", { min: 0.7 });
        }
        UI.hurtBar(hp, g);
        await G.wait(g === 2 ? 0.7 : 0.45);
        if (g === 2 && F.big) await hush(2);
        tidy();
        if (hp > 0 && !(T0 && en <= 0)) await pick([Strike.stomp, Strike.throw_, Strike.gust])();
      }
      if (lost) break;
      if (!F.big) await Foe.out();
    }
    if (!lost) break;
    extra++;
    const m = G.mon;
    tidy();
    m.say("laugh", 1.1);
    m.play(MA.dance, { loop: true, dur: 1e4 });
    Snd.play("deflate", 0.7);
    h.ft.angry = -0.4;
    h.play([[0, {}], [0.5, { h: [0, -0.44, 0.05], chest: [0.6, 0, 0], head: [0.35, 0.1, 0], shR: [-0.35, 0, 0.1], shL: [-0.35, 0, -0.1], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] }], [9, { h: [0, -0.45, 0.05], chest: [0.64, 0, 0], head: [0.38, 0.1, 0], shR: [-0.35, 0, 0.1], shL: [-0.35, 0, -0.1], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] }]], { hold: true });
    UI.banner("没能量啦！", 1.6);
    Cam.to(BAT, 0.8);
    say("b_fail");
    await G.wait(1.2);
    const b = el("button", "fire ok again");
    b.append(el("b", "", w === "en" ? "Again!" : "再来！"));
    Tray.set(b);
    await Tray.choose([b], () => {
      Hand.at(b);
    });
    Tray.off();
    Snd.play("horn", 1);
    m.stop();
    settle();
    h.ft.angry = 0.5;
    h.play(HA.power);
    FX.ground(h.pos[0], 0, [1, 0.7, 0.3], 6, 0.9, 2.4);
    await G.wait(0.7);
    h.stop();
    if (!foes[fi].big) {
      m.vis = false;
    }
  }
  UI.duel(0);
  return miss;
};
Object.assign(UI, {
  duel(on, o) {
    const d = $("duel");
    d.classList.toggle("off", !on);
    document.body.classList.toggle("dl", !!on);
    if (!on) return;
    const F = o.foes[o.fi];
    d.classList.toggle("free", !o.T0);
    $("dmi").src = "mon".concat(SPEC[F.k].id + 1, ".webp");
    const a = $("dhp"), b = $("dbat"), q = $("dq");
    a.innerHTML = b.innerHTML = q.innerHTML = "";
    for (let i = 0; i < 2; i++) a.append(icon("i-heart"));
    for (let i = 0; i < o.T0; i++) b.append(icon("i-bolt"));
    b.classList.toggle("mny", o.T0 > 5);
    UI.bolts(o.en);
    for (const x of o.foes.slice(o.fi + 1)) {
      const e = el("img", x.big ? "bg" : "");
      e.src = "mon".concat(SPEC[x.k].id + 1, ".webp");
      e.alt = "";
      q.append(e);
    }
    d.setAttribute("aria-label", "还有 ".concat(o.foes.length - o.fi, " 只怪兽"));
  },
  async hurtBar(hp, d) {
    const L = [...$("dhp").children];
    for (let i = 0; i < d; i++) {
      const e = L[hp + d - 1 - i];
      if (!e || e.classList.contains("out")) continue;
      const [x, y] = ctr(e);
      e.classList.add("out");
      const p = E.unproject(x, y, 2);
      FX.stars(p, 6, { s: 0.7 });
      Snd.play("pop", 1, 0.9 + i * 0.12);
      Snd.play("tick", 0.8, note(i * 3));
      await G.wait(0.18);
    }
  },
  bolts(n) {
    [...$("dbat").children].forEach((e, i) => e.classList.toggle("out", i >= n));
  }
});
