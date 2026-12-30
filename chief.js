"use strict";
MAT.push([1, 0, 0, 0.06, 0], [1, 0, 0, 0.4, 0]);
const PI_ = Math.PI, CHF = {
  wala: { hide: ["horn"], crown: ["head", 0, 1.1, 0.62, -0.1, 0, 0, 0.6], horn: ["head", 0.84, 0.66, 0.62, 0, -0.25, 0, 0.92], pad: ["shL", 0.06, 0.16, -0.05, 0, 0, -0.15, 0.78], cloak: ["body", 0, 2.12, -0.92, 0.12, PI_, 0, [1.47, 1.1, 1.1]] },
  dong: { crown: ["body", 0, 3.02, 0.02, 0, 0, 0, [0.98, 0.8, 0.74]], horn: ["body", 0.92, 2.98, 0, 0, -0.1, 0, 0.85], pad: ["shL", 0.24, 0.16, 0, 0, 0, -0.15, 0.74], cloak: ["body", 0, 2.62, -0.66, 0.1, PI_, 0, [1.5, 1, 1]] },
  hong: { crown: ["body", 0, 2.92, 0, 0, 0, 0, 0.68], horn: ["body", 0.58, 2.82, 0, 0, -0.1, 0, 0.92], pad: ["shL", 0.08, 0.2, 0, 0, 0, -0.2, 0.84], cloak: ["body", 0, 2.46, -0.86, 0.3, PI_, 0, [1.47, 1.1, 1.1]] },
  bobo: { crown: ["body", 0, 3.4, -0.02, -0.12, 0, 0, 0.82], horn: ["body", 0.8, 3.36, -0.05, 0, 0, 0, 0.85], ring: ["body", 0, 1.78, 0, 0, 0, 0, [0.98, 1, 0.98]], cloak: ["body", 0, 3.02, -1.04, 0.1, PI_, 0, [1.31, 0.98, 0.98]] },
  gun: { crown: ["body", 0, 2.62, 0, 0, 0, 0, [1.02, 0.9, 1.02]], horn: ["body", 1.2, 2.3, 0.05, 0, -0.1, -0.1, 0.85], pad: ["shL", 0.1, 0.22, -0.05, 0, 0, -0.2, 0.74], cloak: ["body", 0, 2.42, -1.24, 0.2, PI_, 0, [1.45, 1.08, 1.08]] },
  bao: { hide: ["horn"], crown: ["head", 0, 1.04, -0.12, -0.1, 0, 0, 0.62], horn: ["head", 0.62, 0.84, -0.1, 0, 0, 0, 0.8], pad: ["shL", 0.1, 0.14, -0.1, 0, 0, -0.2, 0.68], cloak: ["body", 0, 2.12, -0.72, 0.22, PI_, 0, [1.31, 0.98, 0.98]] },
  jia: { crown: ["body", 0, 2.02, -0.3, -0.1, 0, 0, [0.84, 0.85, 0.72]], horn: ["body", 1.02, 1.8, -0.3, 0, 0, 0, 0.85], pad: ["shL", 0.02, 0.16, -0.05, 0, 0, -0.2, 0.68], cloak: ["body", 0, 1.86, -0.98, 0.34, PI_, 0, [1.41, 0.78, 1]] },
  ka: { crown: ["head", 0, 1.14, 0, 0, 0, 0, [0.96, 0.8, 0.74]], horn: ["head", 1.04, 0.78, 0, 0, -0.1, 0, 0.78], pad: ["shL", 0.1, 0.16, 0, 0, 0, -0.1, 0.8], cloak: ["body", 0, 1.98, -0.86, 0.1, PI_, 0, [1.37, 0.86, 1]] },
  pot: { crown: ["head", 0, 1.76, 0.1, 0, 0, 0, 0.56], horn: ["head", 0.86, 1.34, -0.05, 0, 0, 0, 0.8], ring: ["body", 0, 1.16, 0, 0, 0, 0, 1.12], cloak: ["body", 0, 2.1, -0.52, 0.12, PI_, 0, [1.31, 0.9, 1]] },
  pud: { crown: ["top", 0, -0.02, 0, 0, 0, 0, 0.86], horn: ["top", 0.74, -0.04, 0, 0, -0.1, 0, 0.82], pad: ["shL", 0.06, 0.2, -0.1, 0, 0, -0.2, 0.74], cloak: ["body", 0, 1.96, -0.84, 0.24, PI_, 0, [1.34, 0.88, 1]] },
  ali: { crown: ["head", 0, 1.34, -0.16, -0.24, 0, 0, 0.66], horn: ["head", 0.74, 1.06, -0.15, 0, 0, 0, 0.78], ring: ["body", 0, 1.42, 0, 0, 0, 0, 0.66], cloak: ["body", 0, 1.62, -0.5, 0.12, PI_, 0, [1.15, 0.58, 1]] },
  xue: { hide: ["horn"], crown: ["body", 0, 2.88, 0.04, 0, 0, 0, [0.88, 0.85, 0.8]], horn: ["body", 0.86, 2.7, 0, 0, -0.1, 0, 1], pad: ["shL", 0.12, 0.22, -0.05, 0, 0, -0.2, 0.84], cloak: ["body", 0, 2.4, -1, 0.16, PI_, 0, [1.47, 1.1, 1.1]] },
  tuo: { crown: ["body", 0, 2.8, 0, 0, 0, 0, 0.76], horn: ["body", 0.74, 2.7, 0, 0, 0, 0, 0.85], pad: ["shL", 0.06, 0.18, 0, 0, 0, -0.2, 0.7], cloak: ["body", 0, 2.46, -0.92, 0.16, PI_, 0, [1.34, 0.86, 1]] },
  lei: { hide: ["horn"], crown: ["body", 0, 3.06, 0.06, 0, 0, 0, 0.94], horn: ["body", 1, 2.92, 0, 0, 0, 0, 1], pad: ["shL", 0.1, 0.24, -0.05, 0, 0, -0.2, 0.8], cloak: ["body", 0, 2.62, -1.1, 0.16, PI_, 0, [1.5, 0.9, 1]] },
  ling: { crown: ["body", 0, 3.04, 0, 0, 0, 0, [0.52, 0.8, 0.52]], horn: ["body", 1.18, 2.72, 0, 0, 0, -0.1, 0.85], pad: ["shL", 0.04, 0.2, 0, 0, 0, -0.2, 0.74], cloak: ["body", 0, 2.3, -0.72, 0.1, PI_, 0, [1.45, 0.9, 1]] },
  fang: { hide: ["roof", "chim"], crown: ["hd", 0, 1.46, 0, 0, 0, 0, [1.02, 0.85, 0.86]], horn: ["hd", 1.04, 1.16, 0, 0, -0.1, 0, 0.85], pad: ["shL", 0.1, 0.18, 0, 0, 0, -0.15, 0.78], cloak: ["b2", 0, 0.8, -0.74, 0.1, PI_, 0, [1.41, 0.92, 1]] },
  dang: { crown: ["body", 0, 2.76, 0, 0, 0, 0, [1, 0.85, 1]], horn: ["body", 1.16, 2.44, 0.1, 0, -0.1, -0.05, 0.84], pad: ["shL", 0.08, 0.22, -0.05, 0, 0, -0.2, 0.76], cloak: ["body", 0, 2.3, -1.16, 0.18, PI_, 0, [1.42, 1.06, 1.06]] }
};
const sheet = (e, f, c, r, i, z = 1, x = 0, y = 0, more = "") => {
  const px = (i % c + x) * z / (c * z - 1) * 100, py = ((i / c | 0) + y) * z / (r * z - 1) * 100;
  e.style.background = "url(".concat(f, ") ").concat(px.toFixed(3), "% ").concat(py.toFixed(3), "%/").concat(c * z * 100, "% ").concat(r * z * 100, "% no-repeat").concat(more);
  return e;
};
const Tint = {
  C: /* @__PURE__ */ new Map(),
  A: null,
  B: null,
  f(x) {
    x *= 0.82;
    x = Math.pow(Math.min(1, x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14)), 0.4545);
    return x + (x * x * (3 - 2 * x) - x) * 0.3;
  },
  lut() {
    if (Tint.A) return;
    const N = 4096, B = new Float32Array(N + 1), A = new Float32Array(1025);
    for (let i = 0; i <= N; i++) B[i] = Tint.f(9 * (i / N) * (i / N));
    for (let i = 0, j = 0; i < 1025; i++) {
      while (j < N && B[j] < i / 1024) j++;
      const u = j ? j - (B[j] - i / 1024) / Math.max(1e-6, B[j] - B[j - 1]) : 0;
      A[i] = 9 * (u / N) * (u / N);
    }
    Tint.A = A;
    Tint.B = B;
  },
  px(d, h) {
    Tint.lut();
    const { A, B } = Tint, c = Math.cos(h), s = Math.sin(h) * 0.57735, k = (1 - c) / 3, g = (v) => B[v <= 0 ? 0 : Math.min(4096, Math.sqrt(v / 9) * 4096 + 0.5 | 0)], q = (v) => A[v <= 0 ? 0 : v >= 1 ? 1024 : v * 1024 + 0.5 | 0];
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      const r0 = d[i] / 255, g0 = d[i + 1] / 255, b0 = d[i + 2] / 255, l = r0 * 0.3 + g0 * 0.59 + b0 * 0.11, r = q(l + (r0 - l) / 1.13), n = q(l + (g0 - l) / 1.13), b = q(l + (b0 - l) / 1.13), t = (r + n + b) * k, x = g(r * c + (b - n) * s + t), y = g(n * c + (r - b) * s + t), z = g(b * c + (n - r) * s + t), m = x * 0.3 + y * 0.59 + z * 0.11;
      d[i] = (m + (x - m) * 1.13) * 255;
      d[i + 1] = (m + (y - m) * 1.13) * 255;
      d[i + 2] = (m + (z - m) * 1.13) * 255;
    }
  },
  async make(f, h, q, over) {
    const im = new Image(), up = over && new Image();
    im.src = f;
    if (up) up.src = over;
    await Promise.all([im.decode(), up && up.decode()]);
    const [c, r, i, z = 1, x = 0, y = 0] = q || [1, 1, 0], W = im.naturalWidth / c, H = im.naturalHeight / r, w = Math.round(W / z), n = Math.round(H / z), R = [(i % c + x) * W, ((i / c | 0) + y) * H, W / z, H / z, 0, 0, w, n];
    const v = el("canvas");
    v.width = w;
    v.height = n;
    const t = v.getContext("2d");
    t.drawImage(im, ...R);
    const D = t.getImageData(0, 0, w, n);
    Tint.px(D.data, h);
    t.putImageData(D, 0, 0);
    if (up) t.drawImage(up, ...R);
    return v.toDataURL();
  },
  // 把 f 染成 h，放进 im。h 是 0 就用原来的图
  async put(im, f, h, q, over) {
    const k = im._tk = h ? [f, h, q].join() : f;
    im.style.filter = "";
    if (!h) {
      im.src = f;
      return;
    }
    im.removeAttribute("src");
    let u = Tint.C.get(k);
    if (!u) {
      u = Tint.make(f, h, q, over);
      u.catch(() => Tint.C.delete(k));
      Tint.C.set(k, u);
      if (Tint.C.size > 24) Tint.C.delete(Tint.C.keys().next().value);
    }
    try {
      u = await u;
    } catch (x) {
      console.error(x);
      u = "";
    }
    if (im._tk !== k) return;
    if (u) im.src = u;
    else if (!q) {
      im.src = f;
      im.style.filter = "hue-rotate(".concat(Math.round(h * 57.3), "deg)");
    }
  }
};
const monPic = (L, cls) => {
  const k = L.mon || L.key, s = SPEC[k], h = L.hue || 0;
  if (L.chief && !s.king && !h) return sheet(el("span", cls + " mpi"), "chief.webp", 5, 4, s.id);
  const im = el("img", cls + " mpi");
  im.alt = "";
  if (L.chief && !s.king) {
    im.classList.add("mpc");
    Tint.put(im, "chief.webp", h, [5, 4, s.id], "chiefw.webp");
  } else Tint.put(im, "mon".concat(s.id + 1, ".webp"), h);
  return im;
};
const monFace = (L) => {
  const a = $("fmi"), b = $("fmc"), s = SPEC[L.mon], h = L.hue || 0, sp = s.king || L.chief;
  a.hidden = !!sp;
  b.hidden = !sp;
  b.replaceChildren();
  if (!sp) return Tint.put(a, "mon".concat(s.id + 1, ".webp"), h);
  const f = s.king ? "kface.webp" : "chief.webp", q = s.king ? [3, 3, s.id - 17] : [5, 4, s.id, 1.22, 0.1, 0.02];
  if (!h) {
    b.append(sheet(el("span", "mpl"), f, ...q));
    return;
  }
  const im = el("img", "mpl");
  im.alt = "";
  b.append(im);
  Tint.put(im, f, h, q, s.king ? "" : "chiefw.webp");
};
const Chief = {
  ok: false,
  job: null,
  K: 1.22,
  S: new Float32Array(16),
  F: new Float32Array(16),
  T: new Float32Array(16),
  W: new Float32Array(16),
  load() {
    return Chief.job || (Chief.job = Ahead.take("chief.bin").then((b) => E.unpack(b)).then((b) => {
      E.loadModels(b);
      return Chief.ok = true;
    }).catch((x) => {
      console.error(x);
      Chief.job = null;
      return false;
    }));
  },
  /* 出场以后亮个相：镜头凑近，一道闪电，头盔上的红宝石一亮，吼一声 */
  async intro(m) {
    const C = CHF[m.key], H = Math.max(m.sp.top(m)[1], m.at(C.crown[0], 0, C.crown[2], 0)[1] + 0.25);
    Snd.play("ksting", 0.8);
    Snd.play("drums", 0.8);
    zapAt(m.pos[0] + 2.6, -4.5, 1.1);
    UI.white(0.4, 0.4);
    G.storm = 0.62;
    const P = E.asp < 1, z = (H + 1.5) * (P ? 1.42 : 1.98), a = m.pos[0];
    Cam.to({ eye: [a - z * 0.26, H * 0.42, z], tgt: [a + 0.1, H * 0.6, 0], fov: 0.62, shift: 0, own: 1 }, 0.35, "out");
    G.wait(0.4).then(() => Cam.to({ eye: [a - z * 0.23, H * 0.4, z * 0.94], tgt: [a + 0.1, H * 0.62, 0], fov: 0.62, own: 1 }, 1.8, "lin"));
    m.play(MA.roar, { at: [[0.3, () => {
      m.mt = 1;
      m.say("mad", 1.2);
      Cam.shake(1.1);
      FX.ring(m.sp.mouth(m), 4.5, [1, 0.35, 0.2], 0.5);
    }], [1.3, () => {
      m.mt = 0;
    }]] });
    await G.wait(0.35);
    kBan(m.sp.short, 1.9, "小头目");
    const v = say("chief");
    await G.wait(1.5);
    await v;
    G.storm = 1;
    Cam.to(WIDE, 0.6, "io");
    m.stop();
    await G.wait(0.25);
  },
  /* 打输了：王冠、角、护肩、披风掉一地，弹两下，不见了。露出来的还是原来那只，个头也变回去 */
  async drop(m) {
    const C = CHF[m.key], L = [];
    if (!C || !Chief.ok) {
      m.chief = 0;
      return;
    }
    const P0 = [["crown", C.crown], ["horn", C.horn], ["horn", C.horn, 1], ["pad", C.pad], ["pad", C.pad, 1], ["ring", C.ring], ["cloak", C.cloak]].filter((x) => x[1]), k = m.scale;
    for (const [part, q, f] of P0) {
      const [j, x, y, z, a, b, c, s] = q, J = f && j === "shL" ? "shR" : j, p = m.at(J, f ? -x : x, y, z), A = Array.isArray(s) ? s : [s, s, s];
      L.push(Object.assign(Props.add(part, { set: "chief", p, r: [a, m.ry + (f ? -b : b), f ? -c : c], s: A[0] * k, mat: part === "cloak" ? 26 : void 0 }), { sy: A[1] / A[0], v: [rand(-3, 3) + (f ? -1.5 : 1.5), rand(3.5, 6.5), rand(1.5, 3.5)], w: [rand(-5, 5), rand(-3, 3), rand(-6, 6)], n: 0 }));
    }
    const s0 = m.scale;
    m.chief = 0;
    m.wear = 1;
    FX.flash(m.sp.belly(m), 4.5, [1, 0.85, 0.5]);
    FX.stars(m.sp.top(m), 16, { v: 5 });
    Snd.play("clank", 1.2, 0.7);
    Snd.play("crack", 0.7);
    Cam.shake(1);
    G.tween(0.5, (z) => {
      m.scale = lerp(s0, s0 / Chief.K, z);
    }, "back");
    for (const q of L) q.fn = (z, dt) => {
      z.v[1] -= 16 * dt;
      for (let i = 0; i < 3; i++) {
        z.p[i] += z.v[i] * dt;
        z.r[i] += z.w[i] * dt;
      }
      if (z.p[1] < 0.3 && z.v[1] < 0) {
        z.p[1] = 0.3;
        z.v[1] *= -0.42;
        z.v[0] *= 0.6;
        z.v[2] *= 0.6;
        z.w = z.w.map((v) => v * 0.5);
        if (z.n++ < 2) {
          Snd.play("clank", 0.7 / z.n, rand(0.8, 1.3));
          FX.puff([z.p[0], 0.05, z.p[2]], 3, { s: 0.6 });
        }
      }
    };
    await G.wait(1.15);
    for (const q of L) {
      FX.sparks(q.p, 5, { v1: 3 });
      shrink(q, 0.3);
    }
    Snd.play("pop", 0.7, 1.2);
    await G.wait(0.25);
  },
  // 什么时候穿着：小头目，还没变乖
  on: (m) => m.chief && !m.good && Chief.ok && E.models.chief && CHF[m.key],
  piece(u, m, part, q, o, flip) {
    var _a;
    const p = E.models.chief.part[part];
    if (!p) return;
    const [j, x, y, z, a, b, c, s] = q, J = flip && j === "shL" ? "shR" : j, w = m.w[m.m.ix[J]], { S, F, T, W } = Chief, A = Array.isArray(s) ? s : [s, s, s], k = (_a = m.wear) != null ? _a : 1;
    if (k < 0.01) return;
    W.set(w);
    if (flip) for (let i = 0; i < 4; i++) W[i] = -W[i];
    M4.trs(S, x, y, z, a, b, c, A[0] * k, A[1] * k, A[2] * k);
    M4.mul(F, W, S);
    T.set(F);
    E.drawPart(u, p, T, o);
  },
  draw(m, u) {
    const C = CHF[m.key], depth = u === E.depth, f = m.fl(), o = depth ? void 0 : { flash: f }, cl = depth ? void 0 : { flash: f, mat: 26, dt: [2.4, 2.4, 2.4, 0.12] }, fu = depth ? void 0 : { flash: f, mat: 27, dt: [5.2, 5.2, 5.2, 0.7] }, gm = depth ? void 0 : { flash: f, emi: 1.2 + 0.5 * Math.sin(m.t * 5) };
    if (C.crown) {
      Chief.piece(u, m, "crown", C.crown, o);
      if (!depth) Chief.piece(u, m, "gem", C.crown, gm);
    }
    if (C.horn) {
      Chief.piece(u, m, "horn", C.horn, o);
      Chief.piece(u, m, "horn", C.horn, o, 1);
    }
    if (C.pad) {
      Chief.piece(u, m, "pad", C.pad, o);
      Chief.piece(u, m, "pad", C.pad, o, 1);
    }
    if (C.ring) Chief.piece(u, m, "ring", C.ring, o);
    if (C.cloak) {
      const q = C.cloak.slice(), v = clamp(m.lagx || 0, -0.6, 0.6);
      q[4] += 0.05 * Math.sin(m.t * 1.7) + Math.abs(v) * 0.5;
      q[6] += 0.04 * Math.sin(m.t * 1.3 + 1) + v * 0.4;
      Chief.piece(u, m, "cloak", q, cl);
      if (!depth) Chief.piece(u, m, "fur", C.cloak, fu);
    }
  }
};
{
  const dr = Monster.prototype.draw || Actor.prototype.draw, up = Monster.prototype.update, op = Monster.prototype.opts, pm = Monster.prototype.partMat, rs = Monster.prototype.reset;
  Monster.prototype.draw = function(u) {
    dr.call(this, u);
    if (this.vis && Chief.on(this)) Chief.draw(this, u);
  };
  Monster.prototype.update = function(dt) {
    var _a;
    const bad = this.chief && !this.good && !this.sleep, a = this.at_, l = this.lt;
    if (bad) {
      this.at_ = Math.max(a, 0.85);
      this.lt = Math.max(l, 0.4);
    }
    up.call(this, dt);
    if (bad) {
      if (this.at_ === Math.max(a, 0.85)) this.at_ = a;
      if (this.lt === Math.max(l, 0.4)) this.lt = l;
    }
    if (this.chief) {
      const x = this.pos[0] + this.r.x;
      this.lagx = damp(this.lagx || 0, dt > 0 ? (x - ((_a = this.px) != null ? _a : x)) / dt * 0.1 : 0, 6, dt);
      this.px = x;
    }
  };
  Monster.prototype.partMat = function(p, m, S) {
    if (Chief.on(this) && (CHF[this.key].hide || []).includes(p.n)) return null;
    return pm.call(this, p, m, S);
  };
  Monster.prototype.opts = function(p) {
    const o = op.call(this, p);
    if (Chief.on(this)) {
      if (p.mat === 11) {
        o.ia = [1, 0.42, 0.06];
        o.ib = [0.8, 0, 0.03];
      } else if (!(o.flash[3] > 0.22)) o.flash = [0.05, 8e-3, 0.07, 0.22];
    }
    return o;
  };
  Monster.prototype.reset = function() {
    rs.call(this);
    if (this.chief) this.scale *= Chief.K;
    this.wear = 1;
  };
}
