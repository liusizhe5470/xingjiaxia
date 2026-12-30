"use strict";
const ease = {
  lin: (t) => t,
  io: (t) => t * t * (3 - 2 * t),
  in: (t) => t * t * t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  out5: (t) => 1 - Math.pow(1 - t, 5),
  back: (t) => {
    const c = 1.9;
    return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
  },
  inback: (t) => t * t * (2.7 * t - 1.7),
  bounce: (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  }
};
function keys(K, t) {
  let i = 0;
  while (i < K.length - 1 && K[i + 1][0] <= t) i++;
  const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const d = b[0] - a[0];
  let k = d > 0 ? clamp((t - a[0]) / d) : 1;
  k = ease[b[2] || "io"](k);
  const o = {};
  for (const c in a[1]) if (!(c in o)) o[c] = 1;
  for (const c in b[1]) o[c] = 1;
  for (const c in o) {
    const p = a[1][c], q = b[1][c];
    const v = p != null ? p : q;
    if (typeof v === "number") {
      const z = c === "sx" || c === "sy" ? 1 : 0;
      o[c] = lerp(p != null ? p : z, q != null ? q : z, k);
    } else o[c] = [0, 1, 2].map((n) => lerp(p ? p[n] : 0, q ? q[n] : 0, k));
  }
  return o;
}
const ROOT = { x: 1, y: 1, z: 1, ry: 1, rx: 1, rz: 1, sx: 1, sy: 1 };
class Actor {
  constructor(name) {
    this.m = E.models[name];
    const J = this.m.joints;
    this.w = J.map(() => M4.id());
    this.l = new Float32Array(16);
    this.mm = new Float32Array(16);
    this.root = M4.id();
    this.cur = {};
    this.pos = [0, 0, 0];
    this.ry = 0;
    this.scale = 1;
    this.r = { x: 0, y: 0, z: 0, ry: 0, rx: 0, rz: 0, sx: 1, sy: 1 };
    this.k = 22;
    this.t = 0;
    this.jig = 0;
    this.jv = 0;
    this.flash = [1, 1, 1, 0];
    this.vis = true;
    this.fx = {};
    this.hide = /* @__PURE__ */ new Set();
    this.act = null;
    this.emi = 1;
    this.good = 0;
    this.lag = [0, 0, 0];
    this.lv = [0, 0, 0];
    this.prev = null;
  }
  // play a clip once (promise) or loop it
  play(clip, o = {}) {
    if (this.act && this.act.done) this.act.done();
    return new Promise((res) => {
      var _a;
      this.act = { f: typeof clip === "function" ? clip : (t) => keys(clip, t), t: 0, dur: (_a = o.dur) != null ? _a : Array.isArray(clip) ? clip[clip.length - 1][0] : 1, loop: !!o.loop, hold: !!o.hold, sp: o.speed || 1, ev: (o.at || []).slice(), done: res };
    });
  }
  stop() {
    if (this.act && this.act.done) this.act.done();
    this.act = null;
  }
  bump(v) {
    this.jv += v;
  }
  update(dt) {
    var _a, _b;
    this.t += dt;
    let P = this.idle(this.t);
    let R = {};
    if (this.act) {
      const a = this.act;
      a.t += dt * a.sp;
      while (a.ev.length && a.t >= a.ev[0][0]) a.ev.shift()[1]();
      let t = a.t;
      if (a.loop) t %= a.dur;
      else if (t > a.dur) t = a.dur;
      const Q = a.f(t);
      const keep = (_a = Q.idle) != null ? _a : 0;
      for (const c in P) if (c !== "face") P[c] = Array.isArray(P[c]) ? P[c].map((v) => v * keep) : P[c];
      for (const c in Q) {
        if (ROOT[c]) R[c] = Q[c];
        else if (c !== "idle") {
          const b = P[c];
          P[c] = Array.isArray(Q[c]) ? b ? Q[c].map((v, i) => v + b[i]) : Q[c] : Q[c];
        }
      }
      if (!a.loop && a.t >= a.dur && !a.hold) {
        const d = a.done;
        this.act = null;
        d && d();
      } else if (a.hold && a.t >= a.dur && a.done) {
        const d = a.done;
        a.done = null;
        d();
      }
    }
    const k = 1 - Math.exp(-this.k * dt);
    for (const c in P) if (Array.isArray(P[c])) {
      const u = this.cur[c] || (this.cur[c] = [0, 0, 0]);
      for (let i = 0; i < 3; i++) u[i] += (P[c][i] - u[i]) * k;
    }
    for (const c in this.cur) if (!(c in P)) {
      const u = this.cur[c];
      for (let i = 0; i < 3; i++) u[i] -= u[i] * k;
    }
    this.jv += (-this.jig * 260 - this.jv * 11) * dt;
    this.jig += this.jv * dt;
    for (const c in this.r) {
      const z = c === "sx" || c === "sy" ? 1 : 0;
      if (R[c] === void 0 && c.length === 2 && c[0] === "r" && Math.abs(this.r[c]) > 3.2) this.r[c] -= Math.round(this.r[c] / 6.28319) * 6.28319;
      this.r[c] = (_b = R[c]) != null ? _b : Math.abs(this.r[c] - z) > 1e-3 ? lerp(this.r[c], z, k) : z;
    }
    this.solve();
  }
  solve() {
    const r = this.r, s = this.scale, j = clamp(this.jig, -0.35, 0.35);
    M4.trs(this.root, this.pos[0] + r.x, this.pos[1] + r.y, this.pos[2] + r.z, r.rx, this.ry + r.ry, r.rz, s * r.sx * (1 - j * 0.5), s * r.sy * (1 + j), s * r.sx * (1 - j * 0.5));
    this.ik && this.ik();
    const J = this.m.joints;
    for (let i = 0; i < J.length; i++) {
      const q = J[i], c = this.cur[q.n], o = this.cur[q.n + ":p"];
      M4.trs(this.l, q.pos[0] + (o ? o[0] : 0), q.pos[1] + (o ? o[1] : 0), q.pos[2] + (o ? o[2] : 0), q.rot[0] + (c ? c[0] : 0), q.rot[1] + (c ? c[1] : 0), q.rot[2] + (c ? c[2] : 0), ...this.js && this.js[q.n] !== void 0 ? [this.js[q.n], this.js[q.n], this.js[q.n]] : []);
      M4.mul(this.w[i], q.p < 0 ? this.root : this.w[q.p], this.l);
    }
  }
  at(joint, x = 0, y = 0, z = 0) {
    return M4.pt(this.w[this.m.ix[joint]], x, y, z);
  }
  draw(u) {
    if (!this.vis) return;
    const depth = u === E.depth;
    const T = this.mm, S = this.S || (this.S = new Float32Array(16)), F = this.F || (this.F = new Float32Array(16));
    for (const p of this.m.parts) {
      if (this.hide.has(p.n) || p.mat === 13) continue;
      if (depth && (p.sm || p.mat === 6)) continue;
      const fx = this.fx[p.n];
      if (fx && fx.s === 0) continue;
      const o = depth ? null : this.opts(p);
      for (let m = 0; m < (p.jm >= 0 ? 2 : 1); m++) {
        let w = this.w[m ? p.jm : p.j];
        if (this.partMat) {
          const q = this.partMat(p, m, S);
          if (q === null) continue;
          if (q) {
            M4.mul(F, w, q);
            w = F;
          }
        }
        if (fx) {
          M4.trs(S, (m ? -1 : 1) * fx.x, fx.y, fx.z, fx.rx || 0, (m ? -1 : 1) * (fx.ry || 0), 0, fx.s, fx.s, fx.s);
          M4.mul(F, w, S);
          w = F;
        }
        if (m) {
          for (let i = 0; i < 16; i++) T[i] = i < 4 ? -w[i] : w[i];
        } else T.set(w);
        if (o) o.m = m;
        E.drawPart(u, p, T, o || void 0);
      }
    }
  }
  fl() {
    const f = this.flash;
    return E.soft && f[3] ? [f[0], f[1], f[2], f[3] * 0.4] : f;
  }
  opts(p) {
    const fx = this.fx[p.n], f = this.fl();
    return { flash: fx && fx.f ? [1, 0.52, 0.13, Math.max(fx.f, f[3])] : f, emi: this.emi, good: this.good };
  }
}
class Hero extends Actor {
  constructor() {
    super("hero");
    this.face = { open: 1, smile: 0, angry: 0.25, look: 0 };
    this.ft = Object.assign({}, this.face);
    this.blink = 2;
    this.ready = 1;
    this.charge = 0;
    this.rib = [-1, 1].map((s) => ({ s, p: Array.from({ length: 10 }, (_, i) => [0, 2, -i * 0.14]), q: Array.from({ length: 10 }, (_, i) => [0, 2, -i * 0.14]) }));
    this.scarfOn = true;
    this.wind = 1;
    const gl = E.gl;
    this.rv = gl.createVertexArray();
    gl.bindVertexArray(this.rv);
    this.rb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.rb);
    this.rd = new Float32Array(2 * 10 * 3 * 11);
    gl.bufferData(gl.ARRAY_BUFFER, this.rd.byteLength, gl.DYNAMIC_DRAW);
    [[0, 3, 0], [1, 2, 12], [2, 2, 20], [3, 4, 28]].forEach(([l, n, o]) => {
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, n, gl.FLOAT, false, 44, o);
    });
    const I = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) for (let c = 0; c < 2; c++) {
      const a = r * 30 + i * 3 + c;
      I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
    }
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
    this.rn = I.length;
    gl.bindVertexArray(null);
  }
  idle(t) {
    const b = Math.sin(t * 2.5), c = Math.sin(t * 1.25), k = this.ready;
    return {
      h: [c * 0.02 * k, -0.045 * k + b * 0.016 - 0.02, 0],
      hips: [0, -0.06 * k, c * 0.015],
      chest: [0.05 * k + b * 0.02, -0.16 * k + c * 0.03, -c * 0.015],
      head: [-0.04 * k - b * 0.015, 0.2 * k, 0],
      shL: [-0.62 * k + b * 0.035, 0, 0.06 * k + b * 0.02],
      elL: [-1.05 * k + b * 0.04, 0, -0.28 * k],
      shR: [-0.4 * k + b * 0.035, 0, -0.12 * k - b * 0.02],
      elR: [-1.3 * k - b * 0.04, 0, 0.3 * k],
      fL: [0.12 * k, 0, 0.16 * k],
      fR: [-0.1 * k, 0, -0.16 * k],
      anL: [0, 0.1 * k, 0],
      anR: [0, -0.35 * k, 0]
    };
  }
  ik() {
    const C = this.cur, h = C.h || [0, 0, 0], J = this.m.joints;
    C["hips:p"] = h;
    const hp = C.hips || [0, 0, 0];
    const A = 0.4, B = 0.44;
    for (const s of [1, -1]) {
      const n = s > 0 ? "L" : "R", f = C["f" + n] || [0, 0, 0], hj = J[this.m.ix["hp" + n]].pos;
      let x = s * 0.245 + f[0], y = 0.262 + f[1], z = f[2];
      let dx = x - h[0], dy = y - (J[1].pos[1] + h[1]), dz = z - h[2];
      const cy = Math.cos(hp[1]), sy = Math.sin(hp[1]);
      let ex = cy * dx - sy * dz, ez = sy * dx + cy * dz;
      ex -= hj[0];
      dy -= hj[1];
      ez -= hj[2];
      const d = clamp(Math.hypot(ex, dy, ez), 0.2, A + B - 3e-3);
      const l = Math.hypot(ex, dy, ez) || 1;
      const vx = ex / l, vy = dy / l, vz = ez / l;
      const rz = Math.asin(clamp(vx, -1, 1)), rx = Math.atan2(-vz, -vy);
      const a1 = Math.acos(clamp((A * A + d * d - B * B) / (2 * A * d), -1, 1)), k = Math.PI - Math.acos(clamp((A * A + B * B - d * d) / (2 * A * B), -1, 1));
      const rj = J[this.m.ix["hp" + n]].rot, aj = J[this.m.ix["an" + n]].rot;
      C["hp" + n] = [rx - a1 - rj[0], 0, rz - rj[2]];
      C["kn" + n] = [k, 0, 0];
      const at = C["a" + n] || [0, 0, 0];
      const yaw = C["y" + n] || [0, s * 0.1, 0];
      C["an" + n] = [-(rx - a1 + k) + at[0], -hp[1] + yaw[1], -rz - aj[2]];
    }
  }
  update(dt) {
    super.update(dt);
    this.blink -= dt;
    const f = this.face, g = this.ft;
    for (const c in f) f[c] = damp(f[c], g[c], 14, dt);
    this.bl = this.blink < 0.12 ? 0.06 : 1;
    if (this.blink < 0) this.blink = rand(1.8, 4.5);
    if (this.scarfOn && dt > 0) this.scarf(Math.min(dt, 0.033));
    if (this.charge > 0.01) {
      for (const s of ["L", "R"]) {
        const p = this.at("wr" + s, 0, -0.2, 0);
        E.immediate.push({ p, s: 0.55 * this.charge * (1 + 0.12 * Math.sin(this.t * 31)), c: [1, 0.75, 0.3], a: 0.75 * this.charge });
      }
    }
  }
  scarf(dt) {
    const n = 2, h = dt / n, sc = this.scale;
    for (let q = 0; q < n; q++) for (const R of this.rib) {
      const a = this.at("chest", 0.1 * R.s + 0.1, 0.74, -0.36);
      const back = this.w[2], bx = -back[8], bz = -back[10], sx = back[0], sz = back[2];
      const L = 0.132 * sc;
      R.p[0] = a;
      R.p[1] = [a[0] + bx * L, a[1] - 0.02 + 0.02 * R.s, a[2] + bz * L];
      const t = this.t;
      for (let i = 2; i < 10; i++) {
        const p = R.p[i], o = R.q[i], v = [0, 1, 2].map((c) => (p[c] - o[c]) * 0.965);
        R.q[i] = p.slice();
        const g = Math.sin(t * 5.2 - i * 0.75 + R.s * 1.3), g2 = Math.sin(t * 3.1 - i * 0.5 + R.s);
        const w = this.wind;
        p[0] += v[0] + (bx * (6 + 1.5 * g2) + sx * (R.s * 1.1 + g * 2.6)) * w * h * h;
        p[1] += v[1] + (-4.2 + 2.6 * w + g * 3.4 * w) * h * h;
        p[2] += v[2] + (bz * (6 + 1.5 * g2) + sz * (R.s * 1.1 + g * 2.6)) * w * h * h;
        if (p[1] < 0.05) p[1] = 0.05;
      }
      for (let it = 0; it < 5; it++) for (let i = 1; i < 10; i++) {
        const p = R.p[i - 1], o = R.p[i];
        const d = [o[0] - p[0], o[1] - p[1], o[2] - p[2]], l = Math.hypot(...d) || 1e-5, k = (l - L) / l;
        if (i > 2) for (let c = 0; c < 3; c++) {
          p[c] += d[c] * k * 0.5;
          o[c] -= d[c] * k * 0.5;
        }
        else for (let c = 0; c < 3; c++) if (i > 1) o[c] -= d[c] * k;
      }
    }
  }
  drawScarf(u) {
    if (!this.scarfOn || !this.vis || this.fx.scarf && this.fx.scarf.s < 0.5) return;
    const gl = E.gl, D = this.rd, back = this.w[2];
    const sx = norm3([back[0], back[1], back[2]]);
    let o = 0;
    for (const R of this.rib) for (let i = 0; i < 10; i++) {
      const p = R.p[i], a = R.p[Math.max(0, i - 1)], b = R.p[Math.min(9, i + 1)], tg = norm3([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      const tw = Math.sin(this.t * 2.2 - i * 0.4 + R.s) * 0.5;
      const sd = norm3([sx[0] * Math.cos(tw), sx[1] * Math.cos(tw) + Math.sin(tw), sx[2] * Math.cos(tw)]);
      let nn = norm3([tg[1] * sd[2] - tg[2] * sd[1], tg[2] * sd[0] - tg[0] * sd[2], tg[0] * sd[1] - tg[1] * sd[0]]);
      const wd = (0.085 + 0.075 * Math.sin(Math.min(1, i / 6) * 1.57)) * this.scale;
      const sc = Rank.col(i, R.s, this.t);
      for (let c = -1; c < 2; c++) {
        const notch = i === 9 && c === 0 ? 0.09 : 0;
        const cr = c === 0 ? 0.022 * this.scale : 0;
        D[o] = p[0] + sd[0] * wd * c + nn[0] * cr - tg[0] * notch;
        D[o + 1] = p[1] + sd[1] * wd * c + nn[1] * cr - tg[1] * notch;
        D[o + 2] = p[2] + sd[2] * wd * c + nn[2] * cr - tg[2] * notch;
        {
          const v = [0, 1, 2].map((q) => nn[q] + sd[q] * c * 0.35), l = Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2]) || 1;
          let x = v[0] / l, y = v[1] / l;
          if (v[2] < 0) {
            const x0 = x;
            x = (1 - Math.abs(y)) * (x0 < 0 ? -1 : 1);
            y = (1 - Math.abs(x0)) * (y < 0 ? -1 : 1);
          }
          D[o + 3] = x * 0.5 + 0.5;
          D[o + 4] = y * 0.5 + 0.5;
          D[o + 5] = 0.25;
        }
        D[o + 6] = lerp(0.55, 1, i / 5);
        const g = i > 7 ? 1 : 0;
        D[o + 7] = lerp(0.1, 0.22, i / 9);
        D[o + 8] = lerp(0.68, 0.9, i / 9);
        D[o + 9] = lerp(0.62, 0.78, i / 9);
        if (sc) {
          D[o + 7] = sc[0];
          D[o + 8] = sc[1];
          D[o + 9] = sc[2];
        }
        D[o + 10] = 0;
        if (g) {
          D[o + 7] = 1;
          D[o + 8] = 0.8;
          D[o + 9] = 0.3;
        }
        o += 11;
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.rb);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, D);
    gl.disable(gl.CULL_FACE);
    E.drawPart(u, { mat: 4, vao: this.rv, io: 0, ic: this.rn, lo: [0, 0, 0], sz: [1, 1, 1], n: "rib" }, M4.id(), u === E.depth ? void 0 : { flash: this.fl() });
    gl.enable(gl.CULL_FACE);
  }
  opts(p) {
    const o = super.opts(p);
    if (p.mat === 5) {
      const f = this.face;
      o.face = [f.open * this.bl, f.smile, f.angry, f.look];
    }
    o.emi = 1 + this.charge * 1.5;
    if (p.mat === 4) o.dt = [2.6, 2.6, 2.6, 0.3];
    else if (p.mat === 2) o.dt = [8, 8, 8, 0.2];
    if (p.n === "scarf" && Rank.tier && !Suit.k) o.tint = [...Rank.col(2, 1, this.t), 0.92];
    return o;
  }
}
const HA = {
  punch: [[0, {}], [0.2, { h: [0, -0.1, -0.14], chest: [0.1, 0.55, 0], hips: [0, 0.25, 0], shR: [0.75, 0, -0.25], elR: [-1.5, 0, 0.1], shL: [-1.2, 0, 0], elL: [-0.8, 0, 0], head: [0, -0.35, 0], fL: [0.1, 0, 0.3], fR: [-0.12, 0, -0.36] }, "out"], [0.3, { h: [0, -0.06, 0.3], chest: [0.12, -0.85, 0], hips: [0.05, -0.45, 0], shR: [-1.62, 0, 0.3], elR: [0.3, 0, 0.1], shL: [0.55, 0, 0.2], elL: [-1.6, 0, 0], head: [-0.05, 0.75, 0], fL: [0.1, 0, 0.46], fR: [-0.12, 0, -0.44] }, "in"], [0.62, { h: [0, -0.06, 0.28], chest: [0.12, -0.8, 0], hips: [0.05, -0.4, 0], shR: [-1.6, 0, 0.3], elR: [0.3, 0, 0.1], shL: [0.5, 0, 0.2], elL: [-1.6, 0, 0], head: [-0.05, 0.72, 0], fL: [0.1, 0, 0.46], fR: [-0.12, 0, -0.44] }], [0.95, { idle: 1 }]],
  // spin kick of light: a little hop with a turn
  spin: [[0, {}], [0.18, { h: [0, -0.26, 0], shL: [0.5, 0, 0.5], shR: [0.5, 0, -0.5], chest: [0.3, 0.3, 0], fL: [0.05, 0, 0.1], fR: [-0.05, 0, -0.1] }, "out"], [0.52, { y: 1, ry: Math.PI * 1.2, h: [0, 0, 0], shL: [0, 0, 1.2], shR: [0, 0, -1.2], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], fL: [0, 0.3, 0.22], fR: [0, 0.2, -0.2] }, "out"], [0.8, { y: 0, ry: Math.PI * 2, h: [0, -0.18, 0.12], chest: [0.15, -0.6, 0], shL: [-1.75, 0, -0.2], elL: [0.25, 0, 0], shR: [0.4, 0, -0.5], elR: [-0.6, 0, 0], fL: [0.14, 0, 0.42], fR: [-0.14, 0, -0.4], head: [0, 0.5, 0] }, "in"], [1.1, { ry: Math.PI * 2, h: [0, -0.14, 0.12], chest: [0.15, -0.55, 0], shL: [-1.72, 0, -0.2], elL: [0.25, 0, 0], shR: [0.4, 0, -0.5], elR: [-0.6, 0, 0], fL: [0.14, 0, 0.42], fR: [-0.14, 0, -0.4], head: [0, 0.5, 0] }], [1.4, { ry: Math.PI * 2, idle: 1 }]],
  upper: [[0, {}], [0.22, { h: [0, -0.34, -0.04], chest: [0.42, 0.45, 0], shR: [0.35, 0, -0.3], elR: [-1.7, 0, 0], shL: [-1, 0, 0.2], elL: [-1.2, 0, 0], head: [-0.35, -0.2, 0], fL: [0.1, 0, 0.2], fR: [-0.12, 0, -0.24] }, "out"], [0.38, { y: 0.75, h: [0, 0.04, 0.1], chest: [-0.25, -0.5, 0], shR: [-2.85, 0, 0.1], elR: [0.1, 0, 0], shL: [0.5, 0, 0.4], elL: [-0.8, 0, 0], head: [-0.35, 0.4, 0], fL: [0.04, 0.12, 0.12], fR: [-0.05, -0.05, -0.22] }, "out"], [0.62, { y: 0.85, h: [0, 0.04, 0.1], chest: [-0.2, -0.5, 0], shR: [-2.8, 0, 0.1], elR: [0.1, 0, 0], shL: [0.5, 0, 0.4], elL: [-0.8, 0, 0], head: [-0.3, 0.4, 0], fL: [0.04, 0.16, 0.12], fR: [-0.05, 0, -0.22] }], [0.82, { y: 0, h: [0, -0.24, 0], chest: [0.3, -0.1, 0], shR: [-0.6, 0, -0.3], elR: [-0.6, 0, 0], shL: [-0.2, 0, 0.5], elL: [-0.7, 0, 0], fL: [0.14, 0, 0.18], fR: [-0.14, 0, -0.18] }, "in"], [1.15, { idle: 1 }]],
  cheer: [[0, {}], [0.16, { h: [0, -0.2, 0], chest: [0.25, 0, 0], shL: [0.3, 0, 0.2], shR: [0.3, 0, -0.2], idle: 0.4 }, "out"], [0.42, { y: 0.42, shL: [-2.75, 0, 0.25], shR: [-2.75, 0, -0.25], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], chest: [-0.18, 0, 0], head: [-0.2, 0.3, 0], fL: [0.05, 0.12, -0.05], fR: [-0.05, 0.12, -0.05] }, "out"], [0.64, { y: 0, h: [0, -0.12, 0], shL: [-2.6, 0, 0.3], shR: [-2.6, 0, -0.3], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], chest: [0, 0, 0], head: [-0.1, 0.3, 0] }, "in"], [1.05, { shL: [-2.7, 0, 0.28], shR: [-2.7, 0, -0.28], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], chest: [-0.08, 0, 0], head: [-0.15, 0.3, 0], h: [0, 0, 0] }], [1.35, { idle: 1 }]],
  think: [[0, {}], [0.3, { head: [0.05, 0.15, 0.22], shR: [-1.05, 0, 0.5], elR: [-1.55, 0, 0.2], shL: [-0.2, 0, 0.1], elL: [-0.4, 0, 0], chest: [0, 0.1, 0.05], idle: 0.3 }], [1.2, { head: [0.05, 0.15, 0.25], shR: [-1.05, 0, 0.5], elR: [-1.6, 0, 0.2], shL: [-0.2, 0, 0.1], elL: [-0.4, 0, 0], chest: [0, 0.1, 0.05], idle: 0.3 }], [1.5, { idle: 1 }]],
  hero: [[0, { shL: [0, 0, 0.1], shR: [0, 0, -0.1] }], [0.35, { h: [0, -0.1, 0], chest: [-0.1, -0.2, 0], shR: [-2.95, 0, -0.05], elR: [0, 0, 0], shL: [0.1, 0, 0.55], elL: [-1.35, 0, -1.3], head: [-0.28, 0.35, 0], fL: [0.16, 0, 0.1], fR: [-0.18, 0, -0.1] }, "back"], [9, { h: [0, -0.1, 0], chest: [-0.1, -0.2, 0], shR: [-2.95, 0, -0.05], elR: [0, 0, 0], shL: [0.1, 0, 0.55], elL: [-1.35, 0, -1.3], head: [-0.28, 0.35, 0], fL: [0.16, 0, 0.1], fR: [-0.18, 0, -0.1] }]],
  tpose: [[0, { idle: 0.2 }], [0.6, { shL: [-0.05, 0, 0.62], shR: [-0.05, 0, -0.62], chest: [-0.06, 0, 0], head: [-0.12, 0, 0], h: [0, 0, 0], fL: [0.1, 0, 0], fR: [-0.1, 0, 0] }], [9, { shL: [-0.05, 0, 0.66], shR: [-0.05, 0, -0.66], chest: [-0.08, 0, 0], head: [-0.14, 0, 0], fL: [0.1, 0, 0], fR: [-0.1, 0, 0] }]],
  land: [[0, { y: 9, shL: [-0.4, 0, 1], shR: [0.6, 0, -1], fL: [0.02, 0.3, 0.2], fR: [0, 0.1, -0.2], chest: [0.15, 0, 0] }], [0.42, { y: 0, h: [0, -0.05, 0], shL: [-0.4, 0, 0.9], shR: [0.4, 0, -0.9], fL: [0.16, 0, 0.2], fR: [-0.18, 0, -0.25] }, "in"], [0.52, { h: [0, -0.44, 0.05], chest: [0.62, -0.15, 0], head: [-0.25, 0.1, 0], shR: [-0.95, 0, 0.15], elR: [-0.1, 0, 0], shL: [0.75, 0, 0.75], elL: [-0.3, 0, 0], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] }, "out"], [1.1, { h: [0, -0.44, 0.05], chest: [0.6, -0.15, 0], head: [0.1, 0.1, 0], shR: [-0.95, 0, 0.15], elR: [-0.1, 0, 0], shL: [0.75, 0, 0.75], elL: [-0.3, 0, 0], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] }], [1.55, { h: [0, -0.02, 0], idle: 1 }]],
  power: [[0, {}], [0.4, { h: [0, -0.22, 0], chest: [0.12, 0, 0], shL: [-0.35, 0, 0.45], shR: [-0.35, 0, -0.45], elL: [-1.75, 0, -0.2], elR: [-1.75, 0, 0.2], head: [0.12, 0.1, 0], fL: [0.18, 0, 0.02], fR: [-0.18, 0, 0.02] }, "out"], [9, { h: [0, -0.24, 0], chest: [0.14, 0, 0], shL: [-0.35, 0, 0.48], shR: [-0.35, 0, -0.48], elL: [-1.8, 0, -0.2], elR: [-1.8, 0, 0.2], head: [0.14, 0.1, 0], fL: [0.18, 0, 0.02], fR: [-0.18, 0, 0.02] }]],
  leap: [[0, { h: [0, -0.24, 0], chest: [0.14, 0, 0], fL: [0.18, 0, 0.02], fR: [-0.18, 0, 0.02], elL: [-1.8, 0, 0], elR: [-1.8, 0, 0] }], [0.18, { h: [0, -0.42, 0], chest: [0.45, 0, 0], shL: [0.7, 0, 0.3], shR: [0.7, 0, -0.3], head: [-0.5, 0.2, 0], fL: [0.15, 0, 0.05], fR: [-0.15, 0, 0.05] }, "out"], [0.75, { y: 3.1, x: 0.5, shR: [-2.95, 0, 0], shL: [0.35, 0, 0.35], elL: [-0.6, 0, 0], chest: [-0.22, 0, 0], head: [-0.35, 0.2, 0], fL: [0, 0.3, 0.18], fR: [0, -0.02, -0.2] }, "out"], [9, { y: 3.25, x: 0.6, shR: [-3, 0, 0], shL: [0.35, 0, 0.35], elL: [-0.6, 0, 0], chest: [-0.25, 0, 0], head: [-0.35, 0.2, 0], fL: [0, 0.32, 0.18], fR: [0, -0.02, -0.2] }]],
  dive: [[0, { shR: [-3, 0, 0], chest: [-0.25, 0, 0], fL: [0, 0.3, 0.18], fR: [0, 0, -0.2] }], [0.12, { rx: 0.5, shR: [-2.2, 0, 0], shL: [0.9, 0, 0.4], elL: [-0.4, 0, 0], chest: [0.2, -0.3, 0], head: [-0.5, 0.2, 0], fL: [0, 0.1, -0.3], fR: [0, 0, -0.45] }, "out"], [9, { rx: 0.72, shR: [-2.35, 0, 0.1], shL: [1, 0, 0.4], elL: [-0.3, 0, 0], chest: [0.2, -0.4, 0], head: [-0.6, 0.25, 0], fL: [0, 0.05, -0.36], fR: [0, 0, -0.5] }]],
  salute: [[0, {}], [0.3, { shR: [-1.9, 0, -0.55], elR: [-1.75, 0, 1], shL: [0.12, 0, 0.35], elL: [-1.3, 0, -1.2], chest: [-0.05, 0, 0], head: [0, 0.1, 0.08], h: [0, 0, 0], fL: [0.1, 0, 0], fR: [-0.1, 0, 0] }, "back"], [9, { shR: [-1.9, 0, -0.55], elR: [-1.75, 0, 1], shL: [0.12, 0, 0.35], elL: [-1.3, 0, -1.2], chest: [-0.05, 0, 0], head: [0, 0.1, 0.08], fL: [0.1, 0, 0], fR: [-0.1, 0, 0] }]],
  cast: [[0, {}], [0.22, { h: [0, -0.12, 0], chest: [-0.14, 0, 0], shL: [-2.75, 0, 0.38], shR: [-2.75, 0, -0.38], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], head: [-0.38, 0.15, 0], fL: [0.1, 0, 0.05], fR: [-0.1, 0, -0.05] }, "out"], [0.8, { h: [0, -0.06, 0], chest: [-0.18, 0, 0], shL: [-2.85, 0, 0.34], shR: [-2.85, 0, -0.34], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], head: [-0.42, 0.15, 0], fL: [0.1, 0, 0.05], fR: [-0.1, 0, -0.05] }], [0.95, { h: [0, -0.14, 0.22], chest: [0.26, -0.2, 0], shL: [-1.55, 0, -0.1], shR: [-1.6, 0, 0.1], elL: [0.1, 0, 0], elR: [0.1, 0, 0], head: [0, 0.3, 0], fL: [0.1, 0, 0.42], fR: [-0.12, 0, -0.38] }, "in"], [1.35, { idle: 1 }]],
  push: [[0, {}], [0.14, { h: [0, -0.14, 0.18], chest: [0.1, -0.45, 0], hips: [0, -0.3, 0], shR: [-1.62, 0, 0.25], elR: [0.25, 0, 0], shL: [-1.45, 0, -0.15], elL: [0.1, 0, 0], head: [0, 0.5, 0], fL: [0.1, 0, 0.42], fR: [-0.12, 0, -0.42] }, "out"], [1, { h: [0, -0.15, 0.17], chest: [0.08, -0.45, 0], hips: [0, -0.3, 0], shR: [-1.6, 0, 0.25], elR: [0.25, 0, 0], shL: [-1.43, 0, -0.15], elL: [0.1, 0, 0], head: [0, 0.5, 0], fL: [0.1, 0, 0.42], fR: [-0.12, 0, -0.42] }], [1.3, { idle: 1 }]],
  grow: [[0, {}], [0.28, { h: [0, -0.32, 0], chest: [0.38, 0, 0], shL: [-0.2, 0, 0.1], shR: [-0.2, 0, -0.1], elL: [-2, 0, 0], elR: [-2, 0, 0], head: [0.1, 0, 0], fL: [0.1, 0, 0], fR: [-0.1, 0, 0] }, "out"], [0.58, { chest: [-0.16, 0, 0], shL: [-0.35, 0, 1.3], shR: [-0.35, 0, -1.3], elL: [-1.75, 0, -0.2], elR: [-1.75, 0, 0.2], head: [-0.22, 0.2, 0], fL: [0.18, 0, 0], fR: [-0.18, 0, 0] }, "back"], [1, { chest: [-0.16, 0, 0], shL: [-0.35, 0, 1.3], shR: [-0.35, 0, -1.3], elL: [-1.75, 0, -0.2], elR: [-1.75, 0, 0.2], head: [-0.22, 0.2, 0], fL: [0.18, 0, 0], fR: [-0.18, 0, 0] }], [1.3, { idle: 1 }]],
  shove: [[0, {}], [0.24, { x: -0.25, h: [0, -0.18, -0.12], chest: [0.12, 0.3, 0], shL: [-0.9, 0, 0], shR: [-0.9, 0, 0], elL: [-1.8, 0, 0], elR: [-1.8, 0, 0], fL: [0.12, 0, 0.2], fR: [-0.12, 0, -0.3] }, "out"], [0.42, { x: 1.7, h: [0, -0.14, 0.28], chest: [0.3, -0.1, 0], shL: [-1.62, 0, -0.1], shR: [-1.62, 0, 0.1], elL: [0.1, 0, 0], elR: [0.1, 0, 0], head: [-0.1, 0.2, 0], fL: [0.12, 0, 0.5], fR: [-0.12, 0, -0.5] }, "in"], [0.8, { x: 1.8, h: [0, -0.14, 0.28], chest: [0.28, -0.1, 0], shL: [-1.6, 0, -0.1], shR: [-1.6, 0, 0.1], elL: [0.1, 0, 0], elR: [0.1, 0, 0], head: [-0.1, 0.2, 0], fL: [0.12, 0, 0.5], fR: [-0.12, 0, -0.5] }], [1.25, { idle: 1 }]],
  dash: [[0, {}], [0.26, { x: 4.7, chest: [0.42, 0, 0], shL: [0.9, 0, 0.3], shR: [-1.2, 0, -0.2], elR: [-1.2, 0, 0], fL: [0.05, 0.22, 0.5], fR: [-0.05, 0.05, -0.5] }, "in"], [0.36, { x: 5, h: [0, 0, 0.1], chest: [-0.28, 0, 0], fR: [0, 0.75, 0.8], fL: [0.05, 0, 0], shL: [-0.8, 0, 0.7], shR: [0.5, 0, -0.7] }, "out"], [0.85, { x: 5, chest: [-0.15, 0, 0], fR: [0, 0.3, 0.5], fL: [0.05, 0, 0], shL: [-0.6, 0, 0.5], shR: [0.3, 0, -0.5] }], [1.4, { idle: 1 }]],
  kick: [[0, {}], [0.2, { h: [0, -0.1, -0.1], chest: [-0.08, 0, 0], fR: [0, 0.15, -0.55], fL: [0.05, 0, 0.1] }, "out"], [0.34, { h: [0, 0, 0.12], chest: [-0.32, 0, 0], fR: [0, 0.7, 0.85], fL: [0.05, 0, 0], shL: [-0.9, 0, 0.6], shR: [0.6, 0, -0.6] }, "in"], [0.62, { h: [0, 0, 0.12], chest: [-0.28, 0, 0], fR: [0, 0.6, 0.8], fL: [0.05, 0, 0], shL: [-0.8, 0, 0.6], shR: [0.5, 0, -0.6] }], [0.95, { idle: 1 }]],
  brace: [[0, {}], [0.25, { h: [0, -0.16, -0.1], chest: [-0.1, -0.2, 0], shL: [-1.5, 0, 0.15], shR: [-1.5, 0, -0.15], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], head: [-0.05, 0.25, 0], fL: [0.12, 0, 0.32], fR: [-0.14, 0, -0.34] }, "out"], [9, { h: [0, -0.18, -0.12], chest: [-0.12, -0.2, 0], shL: [-1.55, 0, 0.15], shR: [-1.55, 0, -0.15], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], head: [-0.05, 0.25, 0], fL: [0.12, 0, 0.32], fR: [-0.14, 0, -0.34] }]],
  shiver: (t) => ({ idle: 0.2, x: Math.sin(t * 46) * 0.02, h: [0, -0.12, 0], chest: [0.25, 0, 0], shL: [-1, 0, -0.5], shR: [-1, 0, 0.5], elL: [-1.7, 0, 0], elR: [-1.7, 0, 0], head: [0.15, 0.2, Math.sin(t * 40) * 0.04] }),
  tiptoe: [[0, {}], [0.22, { x: 1, y: 0.14, chest: [0.25, 0, 0], shL: [-0.9, 0, 0.1], shR: [-0.9, 0, -0.1], elL: [-1.5, 0, 0], elR: [-1.5, 0, 0], fL: [0.05, 0.1, 0.3], fR: [-0.05, 0, -0.2] }], [0.32, { x: 1.2, chest: [0.25, 0, 0], shL: [-0.9, 0, 0.1], shR: [-0.9, 0, -0.1], elL: [-1.5, 0, 0], elR: [-1.5, 0, 0] }], [0.55, { x: 2.4, y: 0.14, chest: [0.25, 0, 0], shL: [-0.9, 0, 0.1], shR: [-0.9, 0, -0.1], elL: [-1.5, 0, 0], elR: [-1.5, 0, 0], fR: [-0.05, 0.1, 0.3], fL: [0.05, 0, -0.2] }], [0.65, { x: 2.6, chest: [0.25, 0, 0], shL: [-0.9, 0, 0.1], shR: [-0.9, 0, -0.1], elL: [-1.5, 0, 0], elR: [-1.5, 0, 0] }], [0.92, { x: 3.7, y: 0.1, chest: [0.1, 0.3, 0], shR: [0.4, 0, -0.2], elR: [-1.2, 0, 0] }], [1.05, { x: 4, chest: [0.2, -0.5, 0], shR: [-1.7, 0, 0.2], elR: [0.1, 0, 0], h: [0, -0.05, 0.2], fL: [0.1, 0, 0.4], fR: [-0.1, 0, -0.3] }, "in"], [1.4, { x: 3.9, chest: [0.1, -0.3, 0], shR: [-1.5, 0, 0.2], elR: [-0.2, 0, 0] }], [2, { idle: 1 }]],
  jabR: [[0, { chest: [0, 0.2, 0] }], [0.06, { x: 0.22, h: [0, -0.08, 0.22], chest: [0.12, -0.85, 0], shR: [-1.62, 0, 0.3], elR: [0.3, 0, 0], shL: [-0.6, 0, 0], elL: [-1.8, 0, 0], head: [0, 0.6, 0], fL: [0.1, 0, 0.36], fR: [-0.1, 0, -0.36] }, "in"], [0.15, { x: 0.18, h: [0, -0.08, 0.2], chest: [0.1, -0.8, 0], shR: [-1.6, 0, 0.3], elR: [0.3, 0, 0], shL: [-0.6, 0, 0], elL: [-1.8, 0, 0], head: [0, 0.6, 0], fL: [0.1, 0, 0.36], fR: [-0.1, 0, -0.36] }], [0.34, { idle: 1 }]],
  jabL: [[0, { chest: [0, -0.2, 0] }], [0.06, { x: 0.22, h: [0, -0.08, 0.22], chest: [0.12, 0.75, 0], shL: [-1.62, 0, -0.3], elL: [0.3, 0, 0], shR: [-0.6, 0, 0], elR: [-1.8, 0, 0], head: [0, -0.4, 0], fL: [0.1, 0, 0.3], fR: [-0.1, 0, -0.36] }, "in"], [0.15, { x: 0.18, h: [0, -0.08, 0.2], chest: [0.1, 0.7, 0], shL: [-1.6, 0, -0.3], elL: [0.3, 0, 0], shR: [-0.6, 0, 0], elR: [-1.8, 0, 0], head: [0, -0.4, 0], fL: [0.1, 0, 0.3], fR: [-0.1, 0, -0.36] }], [0.34, { idle: 1 }]],
  jabK: [[0, {}], [0.08, { x: 0.1, h: [0, 0, 0.12], chest: [-0.3, 0, 0], fR: [0, 0.85, 0.8], fL: [0.05, 0, 0], shL: [-0.9, 0, 0.6], shR: [0.6, 0, -0.6] }, "in"], [0.18, { x: 0.1, h: [0, 0, 0.12], chest: [-0.28, 0, 0], fR: [0, 0.8, 0.8], fL: [0.05, 0, 0], shL: [-0.8, 0, 0.6], shR: [0.5, 0, -0.6] }], [0.38, { idle: 1 }]],
  // gentle dance loop on the last screen
  dance: (t) => {
    const b = t * 5.4, s = Math.sin(b), c = Math.abs(Math.cos(b));
    return { y: c * 0.1, h: [s * 0.1, -0.1 + c * 0.05, 0], hips: [0, s * 0.25, s * 0.08], chest: [0, -s * 0.3, -s * 0.06], head: [0, s * 0.15, s * 0.12], shL: [-2.3 + s * 0.5, 0, 0.35], elL: [-0.7, 0, 0], shR: [-2.3 - s * 0.5, 0, -0.35], elR: [-0.7, 0, 0], fL: [0.12, Math.max(0, s) * 0.1, 0], fR: [-0.12, Math.max(0, -s) * 0.1, 0] };
  }
};
const MA = {
  squeeze: [[0, {}], [0.15, { sx: 0.74, sy: 1.18 }, "out"], [0.85, { sx: 0.77, sy: 1.15, rz: 0.06 }], [1.05, { sx: 1.15, sy: 0.88 }, "out"], [1.3, {}]],
  blow: [[0, {}], [0.28, { rx: -0.16, sy: 1.08, body: [-0.15, 0, 0] }, "out"], [0.42, { rx: 0.16, body: [0.15, 0, 0], sx: 1.04 }, "out"], [1.15, { rx: 0.13, body: [0.12, 0, 0] }], [1.45, { idle: 1 }]],
  lift: [[0, {}], [0.3, { idle: 0.3, sy: 1.06, shL: [-2.8, 0, 0.3], shR: [-2.8, 0, -0.3] }, "out"], [0.9, { idle: 0.3, sy: 1.05, shL: [-2.8, 0, 0.3], shR: [-2.8, 0, -0.3] }]],
  throw_: [[0, { rx: -0.12, shL: [-2.9, 0, 0.3], shR: [-2.9, 0, -0.3] }], [0.18, { rx: 0.24, shL: [-1, 0, 0.2], shR: [-1, 0, -0.2] }, "in"], [0.6, { idle: 1 }]],
  stomp: [[0, {}], [0.15, { y: 0.4, sy: 1.07, rz: 0.07 }, "out"], [0.3, { y: 0, sy: 0.84, sx: 1.12 }, "in"], [0.5, {}]],
  shakeOff: [[0, {}], [0.1, { rz: 0.15, ry: 0.35 }], [0.22, { rz: -0.15, ry: -0.35 }], [0.34, { rz: 0.15, ry: 0.35 }], [0.46, { rz: -0.15, ry: -0.35 }], [0.58, { rz: 0.15, ry: 0.35 }], [0.7, { rz: -0.12, ry: -0.3 }], [0.95, {}]],
  nudge: [[0, {}], [0.06, { x: 0.16, rz: -0.09, sx: 0.95, sy: 1.04 }, "out"], [0.2, {}]],
  walk: (t) => {
    const a = t * 6.2, s = Math.sin(a), c = Math.cos(a);
    return { idle: 0.4, rz: s * 0.07, "body:p": [0, Math.abs(c) * 0.07, 0], body: [0.06, s * 0.12, 0], "lgL:p": [0, Math.max(0, s) * 0.26, s * 0.1], "lgR:p": [0, Math.max(0, -s) * 0.26, -s * 0.1], lgL: [-Math.max(0, s) * 0.3, 0, 0], lgR: [-Math.max(0, -s) * 0.3, 0, 0], shL: [-0.4 + s * 0.5, 0, 0.2], shR: [-0.4 - s * 0.5, 0, -0.2] };
  },
  roar: [[0, {}], [0.28, { idle: 0.2, body: [0.22, 0, 0], "body:p": [0, -0.12, 0], shL: [0.4, 0, 0.1], shR: [0.4, 0, -0.1], head: [0.22, 0, 0], sy: 0.92, sx: 1.05 }, "out"], [0.46, { idle: 0.2, body: [-0.22, 0, 0], "body:p": [0, 0.1, 0], shL: [-1.5, 0, 1], shR: [-1.5, 0, -1], head: [-0.12, 0, 0], sy: 1.06, sx: 0.98 }, "back"], [1.5, { idle: 0.2, body: [-0.2, 0, 0.03], "body:p": [0, 0.08, 0], shL: [-1.6, 0, 1.05], shR: [-1.6, 0, -1.05], head: [-0.1, 0, 0], sy: 1.05, sx: 0.98 }], [1.9, { idle: 1 }]],
  taunt: [[0, {}], [0.2, { idle: 0.5, "body:p": [0, 0.12, 0], body: [-0.1, 0.2, 0.08], shL: [-0.9, 0, 0.9], shR: [-0.9, 0, -0.9] }], [0.4, { idle: 0.5, "body:p": [0, -0.05, 0], body: [0.04, -0.2, -0.08], shL: [-1.2, 0, 0.7], shR: [-1.2, 0, -0.7] }], [0.6, { idle: 0.5, "body:p": [0, 0.12, 0], body: [-0.1, 0.2, 0.08], shL: [-0.9, 0, 0.9], shR: [-0.9, 0, -0.9] }], [0.8, { idle: 0.5, "body:p": [0, -0.05, 0], body: [0.04, -0.2, -0.08], shL: [-1.2, 0, 0.7], shR: [-1.2, 0, -0.7] }], [1.1, { idle: 1 }]],
  hit: [[0, {}], [0.09, { x: 0.55, rz: -0.22, rx: -0.12, sx: 1.16, sy: 0.82, body: [-0.3, 0.2, 0], head: [-0.35, 0.2, 0.1], shL: [-1.6, 0, 0.9], shR: [-1.6, 0, -0.9] }, "out"], [0.34, { x: 0.72, y: 0.25, rz: -0.12, sx: 0.94, sy: 1.08, body: [-0.2, 0.1, 0], head: [-0.2, 0.1, 0], shL: [-1.9, 0, 0.8], shR: [-1.9, 0, -0.8] }, "out"], [0.56, { x: 0.6, y: 0, rz: 0.05, sx: 1.1, sy: 0.88, body: [0.12, 0, 0], head: [0.05, 0, 0], shL: [-0.5, 0, 0.7], shR: [-0.5, 0, -0.7] }, "in"], [0.95, { x: 0.2, idle: 0.6 }], [1.25, { idle: 1 }]],
  think: [[0, {}], [0.3, { idle: 0.5, body: [0, 0.1, 0.1], head: [0.03, 0, 0.14], shR: [-1.7, 0, 0.4], haR: [-0.5, 0, 0] }], [1.5, { idle: 0.5, body: [0, 0.1, 0.12], head: [0.03, 0, 0.16], shR: [-1.7, 0, 0.4], haR: [-0.7, 0, 0] }], [1.8, { idle: 1 }]],
  blown: [[0, {}], [0.1, { sx: 1.35, sy: 0.62, "body:p": [0, -0.1, 0], shL: [-1.8, 0, 1], shR: [-1.8, 0, -1] }, "out"], [0.55, { x: 0.7, y: 2, ry: 5, sx: 0.92, sy: 1.1, shL: [-1.9, 0, 1], shR: [-1.9, 0, -1], body: [-0.2, 0, 0] }, "out"], [1.05, { x: 1, y: 0, ry: 12.566, sx: 1.25, sy: 0.75, shL: [-0.8, 0, 0.8], shR: [-0.8, 0, -0.8] }, "in"], [1.35, { x: 1, y: 0.12, ry: 12.566, sx: 0.96, sy: 1.05 }, "out"], [1.6, { x: 1, ry: 12.566, rz: 0.04 }], [9, { x: 1, ry: 12.566, rz: -0.04 }]],
  dizzy: (t) => ({ idle: 0.4, x: 1, rz: Math.sin(t * 3.2) * 0.1, rx: Math.cos(t * 3.2) * 0.06, body: [0, Math.sin(t * 3.2) * 0.2, 0], shL: [-0.2, 0, 0.5 + Math.sin(t * 3.2) * 0.3], shR: [-0.2, 0, -0.5 + Math.sin(t * 3.2) * 0.3] }),
  bow: [[0, {}], [0.35, { body: [0.55, 0, 0], head: [0.15, 0, 0], shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], idle: 0.3 }, "out"], [0.9, { body: [0.55, 0, 0], head: [0.15, 0, 0], shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], idle: 0.3 }], [1.25, { idle: 1 }]],
  jump: [[0, {}], [0.14, { sy: 0.82, sx: 1.12, idle: 0.5 }, "out"], [0.4, { y: 0.75, sy: 1.1, sx: 0.95, shL: [-2, 0, 0.9], shR: [-2, 0, -0.9] }, "out"], [0.62, { y: 0, sy: 0.84, sx: 1.1, shL: [-1, 0, 0.8], shR: [-1, 0, -0.8] }, "in"], [0.8, { idle: 1 }]],
  dance: (t) => {
    const b = t * 5.4, s = Math.sin(b), c = Math.abs(Math.cos(b));
    return { idle: 0.4, y: c * 0.22, rz: s * 0.1, sy: 1 + (c - 0.5) * 0.1, sx: 1 - (c - 0.5) * 0.06, body: [0, s * 0.25, 0], shL: [-1.7 + s * 0.4, 0, 0.8], shR: [-1.7 - s * 0.4, 0, -0.8], "lgL:p": [0, Math.max(0, s) * 0.16, 0], "lgR:p": [0, Math.max(0, -s) * 0.16, 0] };
  }
};
const FX = {
  dir(sp, up = 0) {
    const a = rand(6.283), z = rand(-1, 1), r = Math.sqrt(1 - z * z);
    return [Math.cos(a) * r * sp, z * sp + up, Math.sin(a) * r * sp];
  },
  sparks(p, n = 24, o = {}) {
    for (let i = 0; i < n; i++) {
      const v = FX.dir(rand(o.v0 || 2, o.v1 || 7), o.up || 1);
      E.spawn({ p: [...p], v, dir: true, dl: 0.3, img: 5, s: rand(0.05, 0.1) * (o.s || 1), life: rand(0.25, 0.65), c: o.c || pick([[1, 0.85, 0.45], [1, 0.65, 0.25], [1, 0.95, 0.8]]), g: 7, drag: 1.6 });
    }
  },
  stars(p, n = 10, o = {}) {
    var _a;
    for (let i = 0; i < n; i++) E.spawn({ p: [...p], v: FX.dir(rand(1.5, o.v || 4.5), (_a = o.up) != null ? _a : 2), img: 2, s: rand(0.1, 0.22) * (o.s || 1), life: rand(0.7, 1.5), c: pick([[1, 0.82, 0.25], [1, 0.55, 0.25], [0.35, 0.92, 1], [1, 0.5, 0.75]]), add: 0, g: 5, drag: 0.8, vr: rand(-7, 7), fade: (k) => 1 - k * k * k });
  },
  puff(p, n = 10, o = {}) {
    for (let i = 0; i < n; i++) {
      const a = rand(6.283), v = rand(0.8, o.v || 2.6);
      E.spawn({ p: [p[0] + Math.cos(a) * 0.2, p[1] + rand(0, 0.15), p[2] + Math.sin(a) * 0.2], v: [Math.cos(a) * v, rand(0.2, 0.9), Math.sin(a) * v], img: 4, s: rand(0.2, 0.4) * (o.s || 1), s2: rand(0.6, 1.1) * (o.s || 1), life: rand(0.6, 1.2), c: o.c || W.dust || [0.93, 0.76, 0.74], a: 0.75, add: 0, drag: 2.6, vr: rand(-1, 1), rot: rand(6), fade: (k) => (1 - k) * (1 - k) });
    }
  },
  flash(p, s = 2, c = [1, 0.85, 0.5], life = 0.3) {
    const q = E.soft ? 0.5 : 1;
    if (E.soft) s *= 0.75;
    E.spawn({ p: [...p], s: s * 0.35, s2: s * 0.9, life, c: c.map((v) => v * v), img: 0, a: 0.55 * q, add: 0.75 });
    E.spawn({ p: [...p], s: s * 0.25, s2: s * 0.62, life: life * 0.8, c: [1, 0.97, 0.85], img: 1, a: 0.9 * q, rot: rand(3), vr: 2 });
  },
  ring(p, s = 2, c = [1, 0.8, 0.4], life = 0.5) {
    E.spawn({ p: [...p], s: 0.2, s2: s, life, c, img: 3, a: 0.75, add: 0.45, es: ease.out });
  },
  ground(x, z, c, to = 7, dur = 0.9, pw = 1.6) {
    const r = W.ring;
    r[0] = x;
    r[1] = z;
    W.ringc = c;
    if (E.soft) pw *= 0.6;
    r[2] = 0;
    r[3] = pw;
    FX._g = { t: 0, dur, to, pw };
  },
  light(p, c, dur = 0.4, w = 0.1) {
    if (E.soft) c = c.map((v) => v * 0.5);
    FX._l = { t: 0, dur, c };
    E.env.pl = [...p, w];
  },
  confetti(n = 80, o = {}) {
    for (let i = 0; i < n; i++) E.spawn({ p: [rand(-6, 6), rand(4.6, 7.5), rand(-2, 3)], v: [rand(-0.5, 0.5), rand(-1.4, -0.6), rand(-0.3, 0.3)], img: 6, s: rand(0.05, 0.09), life: rand(4, 6.5), c: pick([[1, 0.35, 0.35], [1, 0.78, 0.2], [0.3, 0.8, 1], [0.45, 0.9, 0.5], [0.8, 0.5, 1], [1, 0.5, 0.8]]), add: 0, drag: 0.1, rot: rand(6), vr: rand(-5, 5), fn: (q, dt) => {
      q.p[0] += Math.sin(q.t * 3 + q.rot) * dt * 0.4;
      q.st = Math.abs(Math.cos(q.t * 5 + q.rot * 0.3)) + 0.1;
    }, fade: (k) => k > 0.85 ? (1 - k) / 0.15 : 1 });
  },
  firework(p, c) {
    FX.flash(p, 2.4, c, 0.35);
    for (let i = 0; i < 46; i++) {
      const v = FX.dir(rand(2.6, 3.4));
      E.spawn({ p: [...p], v, dir: true, dl: 0.22, img: 5, s: 0.085, life: rand(0.9, 1.5), c, g: 1.2, drag: 1.5, fade: (k) => 1 - k * k });
      if (i % 3 === 0) E.spawn({ p: [...p], v: v.map((x) => x * 0.8), img: 1, s: 0.13, life: rand(1, 1.7), c: [1, 0.95, 0.8], g: 1.2, drag: 1.5, vr: 4 });
    }
  },
  rocket() {
    const c = pick([[1, 0.45, 0.35], [1, 0.8, 0.3], [0.4, 0.85, 1], [0.65, 1, 0.5], [0.85, 0.55, 1], [1, 0.5, 0.8]]), x = rand(-8, 8), z = rand(-16, -8), h = rand(5.2, 8.6);
    E.spawn({ p: [x, 1.5, z], v: [rand(-0.3, 0.3), h * 1.05, 0], g: 3.2, img: 0, s: 0.2, life: 1, c: [1, 0.85, 0.6], fade: () => 1, fn: (q) => {
      if (Math.random() < 0.7) E.spawn({ p: [...q.p], v: [rand(-0.2, 0.2), -0.6, 0], img: 0, s: 0.1, s2: 0.02, life: 0.4, c });
    }, end: (q) => {
      FX.firework(q.p, c);
      FX.onBoom && FX.onBoom();
    } });
  },
  // glowing glyph flying along an arc
  glyphTo(from, to, img, dur, cb, s = 0.22) {
    const mid = [lerp(from[0], to[0], 0.4) + rand(-0.4, 0.4), Math.max(from[1], to[1]) + rand(0.8, 1.6), lerp(from[2], to[2], 0.4)];
    E.spawn({ p: [...from], life: dur, s, s2: s * 1.5, img, add: 0, a: 1, fade: () => 1, vr: 0, fn: (q) => {
      const k = ease.io(Math.min(1, q.t / dur));
      for (let i = 0; i < 3; i++) q.p[i] = (1 - k) * (1 - k) * from[i] + 2 * k * (1 - k) * mid[i] + k * k * to[i];
      q.rot = Math.sin(k * 9) * 0.4;
      if (Math.random() < 0.8) E.spawn({ p: [q.p[0] + rand(-0.05, 0.05), q.p[1] + rand(-0.05, 0.05), q.p[2] - 0.05], v: [0, -0.3, 0], img: 1, s: rand(0.05, 0.13), life: 0.45, c: [1, 0.85, 0.45], vr: 5 });
    }, end: () => cb && cb() });
  },
  step(dt) {
    const g = FX._g;
    if (g) {
      g.t += dt;
      const k = g.t / g.dur;
      if (k >= 1) {
        W.ring[3] = 0;
        FX._g = null;
      } else {
        W.ring[2] = ease.out(k) * g.to;
        W.ring[3] = g.pw * (1 - k);
      }
    }
    const l = FX._l;
    if (l) {
      l.t += dt;
      const k = l.t / l.dur;
      if (k >= 1) {
        FX._l = null;
        E.env.plc = [0, 0, 0];
      } else E.env.plc = l.c.map((v) => v * (1 - k) * (1 - k));
    }
  }
};
const Cam = {
  eye: [0, 2.2, 11],
  tgt: [0, 1.75, 0],
  fov: 0.56,
  shift: 0,
  sx: 0,
  roll: 0,
  sh: 0,
  t: 0,
  orbit: 0,
  cur: null,
  shake(a) {
    Cam.sh = Math.max(Cam.sh, E.soft ? a * 0.5 : a);
  },
  // move to a shot; returns a promise
  to(o, dur = 1, ez = "io") {
    if (o.eye && o.eye[2] > 8 && G.mon && G.mon.sp.king && !G.mon.small && !o.own) o = Object.assign({}, o, { eye: [o.eye[0] + 0.35, o.eye[1] - 0.35, o.eye[2] * 1.28], tgt: [o.tgt[0] + 0.35, o.tgt[1] + 1.15, o.tgt[2]], shift: o.shift === void 0 ? Cam.shift : o.shift - 0.03 });
    else if (o.eye && o.eye[2] > 8 && G.mon && G.mon.chief && !G.mon.good && !o.own) o = Object.assign({}, o, { eye: [o.eye[0] + 0.22, o.eye[1], o.eye[2] * 1.11], tgt: [o.tgt[0] + 0.22, o.tgt[1] + 0.42, o.tgt[2]] });
    if (Cam.tw && Cam.tw.res) Cam.tw.res();
    const a = { eye: [...Cam.eye], tgt: [...Cam.tgt], fov: Cam.fov, shift: Cam.shift, sx: Cam.sx, roll: Cam.roll };
    const b = Object.assign({}, a, { roll: 0, sx: 0 }, o);
    if (dur <= 0) {
      Object.assign(Cam, b);
      Cam.eye = [...b.eye];
      Cam.tgt = [...b.tgt];
      Cam.tw = null;
      return Promise.resolve();
    }
    return new Promise((res) => {
      Cam.tw = { a, b, t: 0, dur, ez: ease[ez], res };
    });
  },
  update(dt) {
    Cam.t += dt;
    const w = Cam.tw;
    if (w) {
      w.t += dt;
      const k = w.ez(clamp(w.t / w.dur));
      for (const c of ["fov", "shift", "roll", "sx"]) Cam[c] = lerp(w.a[c], w.b[c], k);
      for (let i = 0; i < 3; i++) {
        Cam.eye[i] = lerp(w.a.eye[i], w.b.eye[i], k);
        Cam.tgt[i] = lerp(w.a.tgt[i], w.b.tgt[i], k);
      }
      if (w.t >= w.dur) {
        Cam.tw = null;
        w.res();
      }
    }
    Cam.sh = Math.max(0, Cam.sh - dt * (Cam.sh * 3.2 + 0.1));
  },
  apply() {
    const t = Cam.t, s = Cam.sh, sw = 0.035;
    const o = [Math.sin(t * 0.47) * sw + Math.sin(t * 61) * s * 0.16, Math.sin(t * 0.61) * sw * 0.7 + Math.sin(t * 73 + 1) * s * 0.16, 0];
    const e = [Cam.eye[0] + o[0], Cam.eye[1] + o[1], Cam.eye[2]], g = [Cam.tgt[0] + o[0] * 0.3, Cam.tgt[1] + o[1] * 0.3, Cam.tgt[2]];
    E.eye = e;
    M4.look(E.V, e, g, Cam.roll + Math.sin(t * 57) * s * 0.01);
    let f = Cam.fov;
    if (E.asp < 1.35) f = 2 * Math.atan(Math.tan(f / 2) * Math.min(1.35 / E.asp, 2.7));
    M4.persp(E.P, f, E.asp, 0.2, 260, Cam.sx, Cam.shift);
    M4.mul(E.VP, E.P, E.V);
  }
};
