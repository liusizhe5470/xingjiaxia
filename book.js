"use strict";
const TOYB = { cat: [-0.94, 0.86], dog: [-0.95, 0.74], pig: [-0.96, 0.8], cow: [-0.96, 1], duck: [-0.85, 0.85], frog: [-0.89, 0.67], bus: [-0.72, 0.54], car: [-0.66, 0.38], egg: [-0.92, 0.76], hat: [-0.4, 0.49], sun: [-0.92, 0.92], ball: [-0.8, 0.8], moon: [-0.8, 0.8], cloud: [-0.42, 0.65], mountain: [-0.88, 0.77], apple: [-0.74, 0.88], tree: [-1.09, 0.86], boulder: [-0.85, 0.8], snowball: [-0.79, 0.81], star: [-0.74, 0.8], fire: [-0.89, 0.86], pot: [-0.8, 0.37], crown: [-0.43, 0.88], fish: [-0.48, 0.7], bird: [-0.85, 0.81], boat: [-0.92, 0.91], sheep: [-1.01, 0.8], horse: [-0.94, 0.95], bug: [-0.77, 0.86], grass: [-0.94, 0.87], snowman: [-0.94, 0.9], bunny: [-0.97, 1.05], flower: [-1, 0.94], box: [-0.78, 0.51], cup: [-0.74, 0.49], bed: [-0.73, 0.44], bee: [-0.48, 0.83], ant: [-0.89, 0.71], fox: [-0.93, 0.91], hen: [-0.98, 0.8], pie: [-0.36, 0.84], bag: [-0.84, 0.69], log: [-0.53, 1.03], cake: [-0.87, 1.09] };
const Art = {
  cv: (w, h, f) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"), w, h);
    return c;
  },
  // 一排纸浪：上面一道白边
  wave: (a, b, n, amp = 46) => Art.cv(1024, 256, (x, w, h) => {
    const y = (i) => 70 - Math.pow(Math.abs(Math.sin(i / w * n * Math.PI)), 0.8) * amp, P = (d) => {
      x.beginPath();
      for (let i = 0; i <= w; i += 4) i ? x.lineTo(i, y(i) + d) : x.moveTo(i, y(i) + d);
    }, g = x.createLinearGradient(0, 30, 0, h);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    x.save();
    x.shadowColor = "rgba(8,26,84,.5)";
    x.shadowBlur = 12;
    x.shadowOffsetY = -3;
    P(0);
    x.lineTo(w, h);
    x.lineTo(0, h);
    x.closePath();
    x.fillStyle = g;
    x.fill();
    x.restore();
    x.lineJoin = "round";
    x.lineWidth = 9;
    x.strokeStyle = "rgba(255,255,255,.94)";
    P(6);
    x.stroke();
    x.lineWidth = 3;
    x.strokeStyle = "rgba(255,255,255,.35)";
    P(30);
    x.stroke();
  }),
  // 一道土坡、一片沙滩：a 上面的颜色，b 下面的，c 上面撒的小点
  mound: (a, b, c, r = 1) => Art.cv(1024, 256, (x, w, h) => {
    const R = rng(7 * r), y = (i) => 74 - Math.sin(i / w * Math.PI) * 46 - Math.sin(i / w * 9 + r) * 7 - Math.sin(i / w * 21 + r * 2) * 3, P = (d) => {
      x.beginPath();
      for (let i = 0; i <= w; i += 6) i ? x.lineTo(i, y(i) + d) : x.moveTo(i, y(i) + d);
    }, g = x.createLinearGradient(0, 20, 0, h);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    x.save();
    x.shadowColor = "rgba(40,16,8,.42)";
    x.shadowBlur = 12;
    x.shadowOffsetY = -2;
    P(0);
    x.lineTo(w, h);
    x.lineTo(0, h);
    x.closePath();
    x.fillStyle = g;
    x.fill();
    x.restore();
    x.save();
    P(8);
    x.lineTo(w, h);
    x.lineTo(0, h);
    x.closePath();
    x.clip();
    for (let i = 0; i < 90; i++) {
      const u = R() * w, v = y(u) + 16 + R() * 150, k = 3 + R() * 7;
      x.globalAlpha = 0.25 + R() * 0.4;
      x.fillStyle = R() < 0.5 ? c : "rgba(40,14,4,.45)";
      x.beginPath();
      x.ellipse(u, v, k * 1.4, k, 0, 0, 7);
      x.fill();
    }
    x.restore();
    x.lineWidth = 7;
    x.strokeStyle = "rgba(255,255,255,.34)";
    P(5);
    x.stroke();
  }),
  ball: (x, u, v, r, c) => {
    const C = hexc(c), g = x.createRadialGradient(u - r * 0.35, v - r * 0.4, r * 0.1, u, v, r);
    g.addColorStop(0, mixc(C, [255, 255, 255], 0.55));
    g.addColorStop(0.45, c);
    g.addColorStop(1, mixc(C, [40, 6, 60], 0.28));
    x.fillStyle = g;
    x.beginPath();
    x.arc(u, v, r, 0, 7);
    x.fill();
  },
  flower: (c) => Art.cv(256, 384, (x) => {
    x.lineCap = "round";
    x.strokeStyle = "#2f9a3c";
    x.lineWidth = 17;
    x.beginPath();
    x.moveTo(128, 150);
    x.quadraticCurveTo(136, 270, 126, 372);
    x.stroke();
    x.strokeStyle = "rgba(170,240,140,.7)";
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(124, 170);
    x.quadraticCurveTo(131, 270, 121, 366);
    x.stroke();
    for (const s of [-1, 1]) {
      x.save();
      x.translate(128, 312);
      x.scale(s, 1);
      x.rotate(-0.5);
      const g = x.createLinearGradient(0, -20, 60, 20);
      g.addColorStop(0, "#2f9a3c");
      g.addColorStop(1, "#8fdc62");
      x.fillStyle = g;
      x.beginPath();
      x.ellipse(38, 0, 42, 18, 0, 0, 7);
      x.fill();
      x.restore();
    }
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 - 0.52;
      Art.ball(x, 128 + Math.cos(a) * 66, 108 + Math.sin(a) * 66, 41, c);
    }
    Art.ball(x, 128, 108, 45, "#ffd23c");
    x.fillStyle = "#3a2410";
    for (const s of [-1, 1]) {
      x.beginPath();
      x.ellipse(128 + s * 15, 101, 5, 8, 0, 0, 7);
      x.fill();
    }
    x.strokeStyle = "#3a2410";
    x.lineWidth = 5;
    x.beginPath();
    x.arc(128, 111, 14, 0.35, 2.8);
    x.stroke();
  }),
  // 一个小土包，两头慢慢低下去
  hill: (a, b, c) => Art.cv(1024, 384, (x, w, h) => {
    const R = rng(11), y = (i) => {
      const k = i / w;
      return h - 14 - Math.pow(Math.sin(k * Math.PI), 1.25) * 300 - Math.sin(k * 23) * 7 * Math.sin(k * Math.PI);
    }, P = (d) => {
      x.beginPath();
      for (let i = 10; i <= w - 10; i += 6) i > 10 ? x.lineTo(i, y(i) + d) : x.moveTo(i, y(i) + d);
    }, g = x.createLinearGradient(0, 40, 0, h);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    P(0);
    x.lineTo(w - 10, h - 4);
    x.lineTo(10, h - 4);
    x.closePath();
    x.fillStyle = g;
    x.fill();
    x.save();
    x.clip();
    for (let i = 0; i < 80; i++) {
      const u = R() * w, v = y(u) + 20 + R() * 200, k = 5 + R() * 11;
      x.globalAlpha = 0.25 + R() * 0.4;
      x.fillStyle = R() < 0.5 ? c : "rgba(30,10,2,.5)";
      x.beginPath();
      x.ellipse(u, v, k * 1.5, k, 0, 0, 7);
      x.fill();
    }
    x.restore();
    x.lineWidth = 9;
    x.lineJoin = "round";
    x.strokeStyle = "rgba(255,240,220,.34)";
    P(8);
    x.stroke();
  }),
  // 满满一盆水，上面都是泡泡
  foam: () => Art.cv(512, 256, (x, w, h) => {
    const R = rng(5);
    x.fillStyle = "#4fb8ff";
    x.beginPath();
    x.ellipse(256, 200, 236, 60, 0, 0, 7);
    x.fill();
    const B = (u, v, r) => {
      const g = x.createRadialGradient(u - r * 0.3, v - r * 0.4, r * 0.1, u, v, r);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.7, "#e6f5ff");
      g.addColorStop(1, "#b4dcff");
      x.fillStyle = g;
      x.beginPath();
      x.arc(u, v, r, 0, 7);
      x.fill();
    };
    for (let i = 0; i < 15; i++) {
      const u = 40 + i / 14 * 432, e = Math.sin(i / 14 * Math.PI);
      B(u, 168 - e * 40 + R() * 16, 30 + R() * 14);
    }
    for (let i = 0; i < 12; i++) {
      const u = 60 + i / 11 * 392;
      B(u, 186 + R() * 12, 28 + R() * 12);
    }
    B(180, 92, 26);
    B(228, 70, 32);
    B(280, 84, 28);
    B(320, 104, 24);
  }),
  // 一滩颜料
  splat: (c, sd = 1) => Art.cv(256, 256, (x) => {
    const r = rng(sd * 13), C = hexc(c);
    const blob = (k, f) => {
      x.fillStyle = f;
      x.beginPath();
      for (let i = 0; i <= 60; i++) {
        const a = i / 60 * 6.2832, q = 62 + 14 * Math.sin(a * 5 + sd) + 9 * Math.sin(a * 9 + sd * 2);
        x.lineTo(128 + Math.cos(a) * q * k, 128 + Math.sin(a) * q * k);
      }
      x.fill();
    };
    blob(1.04, mixc(C, [30, 4, 40], 0.35));
    blob(1, c);
    for (let i = 0; i < 9; i++) {
      const a = r() * 6.28, d = 84 + r() * 34;
      Art.ball(x, 128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 5 + r() * 9, c);
    }
    x.globalAlpha = 0.55;
    x.fillStyle = "#fff";
    x.beginPath();
    x.ellipse(104, 98, 22, 11, -0.6, 0, 7);
    x.fill();
  }),
  star: (c) => Art.cv(384, 251, (x) => {
    x.fillStyle = "#150f3c";
    x.fillRect(0, 0, 384, 251);
    const g = x.createRadialGradient(192, 126, 10, 192, 126, 190);
    g.addColorStop(0, c + "aa");
    g.addColorStop(1, c + "00");
    x.fillStyle = g;
    x.fillRect(0, 0, 384, 251);
    x.fillStyle = "#fff8d8";
    x.shadowColor = c;
    x.shadowBlur = 26;
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -1.5708 + i * 0.62832, r = i % 2 ? 37 : 82;
      x.lineTo(192 + Math.cos(a) * r, 130 + Math.sin(a) * r);
    }
    x.closePath();
    x.fill();
    x.fill();
  })
};
class It {
  constructor(S, q, o) {
    Object.assign(this, { S, q, a: q instanceof Actor, x: 0, y: 0, z: 0.6, r: 0, rz: 0, f: 0, s1: 1, s: 0, k: 1, sx: 1, sy: 1, bob: 0, ph: S.A.length * 1.7, c: "", ox: 0, oy: 1, oz: 0.1, dy: 0, w0: q.w || 1 }, o);
    if (this.a) q.vis = false;
    S.A.push(this);
    this.lay(0);
  }
  lay(t) {
    const q = this.q, s = this.s * this.k, b = this.bob ? Math.sin(t * 2.3 + this.ph) * this.bob : 0, h = this.ride;
    if (h) {
      this.x = h.x + this.ox * h.s * h.k;
      this.y = h.y + (h.b0 || 0) + (h.a ? h.H : h.f + h.t_) * h.s * h.k * h.sy * this.oy + this.dy;
      this.z = h.z + this.oz;
    }
    this.b0 = b;
    if (this.a) {
      q.vis = s > 0.02;
      q.pos = [this.x, this.y + b, this.z];
      q.scale = Math.max(0.02, s);
      q.ry = this.r;
      q.r.rz = this.rz || q.r.rz;
    } else {
      q.p[0] = this.x;
      q.p[1] = this.y + b + this.f * s * this.sy;
      q.p[2] = this.z;
      q.s = s;
      q.r[2] = this.rz;
      if (q.set === "stk") {
        q.fx = this.fl ? -1 : 1;
        q.w = this.w0 * this.sx / this.sy;
        q.s = s * this.sy;
      } else {
        q.r[1] = this.r;
        q.sx = this.sx;
        q.sy = this.sy;
      }
    }
  }
  get top() {
    return [this.x, this.y + (this.b0 || 0) + (this.a ? this.H : this.f + this.t_) * this.s * this.k * this.sy, this.z + 0.3];
  }
  get mid() {
    return [this.x, this.y + (this.b0 || 0) + (this.a ? this.H * 0.5 : this.f) * this.s * this.k * this.sy, this.z + 0.4];
  }
  // 出来：从地上长出来，带一点弹
  in(d = 0.38, quiet) {
    if (this.s > 0.02) return Promise.resolve();
    if (!quiet) {
      Snd.play("pop", 0.8, rand(0.85, 1.15));
      if (this.y < 0.3) FX.puff([this.x, 0.05, this.z + 0.3], 4, { s: 0.6 });
    }
    this.s = 0.01;
    return G.tween(d, (k) => {
      this.s = this.s1 * k;
    }, "back").then(() => {
      this.s = this.s1;
    });
  }
  out(d = 0.28) {
    return G.tween(d, (k) => {
      this.s = this.s1 * (1 - k);
    }, "in");
  }
  size(v, d = 0.5) {
    const a = this.s1;
    this.s1 = v;
    return G.tween(d, (k) => {
      this.s = lerp(a, v, k);
    }, "back");
  }
  pulse(k, d) {
    return G.tween(d, (t) => {
      this.k = 1 + (k - 1) * Math.sin(Math.PI * Math.min(1, t * 1.02));
    }, "lin").then(() => {
      this.k = 1;
    });
  }
  big(k = 1.28) {
    Snd.play("grow", 0.5, 1.3);
    return this.pulse(k, 0.75);
  }
  small(k = 0.62) {
    Snd.play("shrinkS", 0.7, 1.2);
    return this.pulse(k, 0.75);
  }
  hop(h = 0.55, d = 0.36, n = 1) {
    if (this.a) {
      this.q.bump(2.4);
      this.q.play(this.q === G.hero ? HA.cheer : MA.jump);
      Snd.play("bounce", 0.5, 1.1);
      return G.wait(0.6);
    }
    Snd.play("bounce", 0.55, rand(0.9, 1.2));
    this.q.jv = -2.4;
    return this.jump(h, d, n);
  }
  jump(h = 1, d = 0.5, n = 1) {
    const f = this.ride ? "dy" : "y";
    if (this.jp) return G.wait(d);
    const y0 = this[f];
    this.jp = 1;
    return (async () => {
      for (let i = 0; i < n; i++) {
        await G.tween(d, (k) => {
          this[f] = y0 + Math.sin(k * Math.PI) * h;
        }, "lin");
        this[f] = y0;
        if (!this.a) this.q.jv = -4;
      }
      this.jp = 0;
    })();
  }
  // 吃胖了：一直这么宽
  wide(w) {
    if (this.a) this.q.play(() => ({ idle: 1, sx: w }), { loop: true, dur: 1e4 });
    else {
      const a = this.sx;
      G.tween(0.5, (k) => {
        this.sx = lerp(a, w, k);
        this.sy = 1 + (this.sx - 1) * 0.22;
      }, "back");
    }
  }
  // 走过去、跳过去：n 是中间跳几下，h 是跳多高
  to(x, d = 0.7, o = {}) {
    var _a, _b;
    const a = [this.x, this.y, this.z, this.rz], y = (_a = o.y) != null ? _a : a[1], z = (_b = o.z) != null ? _b : a[2], n = o.n || 1, h = o.h || 0;
    return G.tween(d, (k) => {
      this.x = lerp(a[0], x, k);
      this.y = lerp(a[1], y, k) + Math.abs(Math.sin(k * Math.PI * n)) * h;
      this.z = lerp(a[2], z, k);
      if (o.spin) this.rz = a[3] + o.spin * k;
      if (o.fn) o.fn(k);
    }, o.ez || "io").then(() => {
      if (h && !this.a) this.q.jv = -3;
    });
  }
  shake(d = 0.5, a = 0.12) {
    if (this.a) {
      this.q.play(this.q === G.hero ? HA.shiver : MA.shakeOff, { dur: 0.95 });
      return G.wait(d);
    }
    return G.tween(d, (k) => {
      this.rz = Math.sin(k * 26) * a * (1 - k);
    }, "lin").then(() => {
      this.rz = 0;
    });
  }
  say(n, v = 1) {
    if (this.a && this.q.say) this.q.say(n, v);
    else Snd.play(n, v);
  }
  hearts(n = 7) {
    const p = this.top;
    Snd.play("magic", 0.35, 1.5);
    for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1] + rand(-0.5, 0.2), p[2] + 0.4], v: [rand(-0.4, 0.4), rand(0.7, 1.5), 0], img: 7, s: rand(0.12, 0.24), life: rand(0.9, 1.5), c: pick([[1, 0.35, 0.5], [1, 0.55, 0.75], [1, 0.75, 0.35]]), add: 0, vr: rand(-1, 1) });
  }
  laugh() {
    if (this.a && this.q !== G.hero) {
      this.q.mt = 0.7;
      this.q.say("laugh", 1);
      this.q.play(MA.dance, { dur: 1.7 });
      G.wait(1.1).then(() => {
        this.q.mt = 0.1;
      });
    } else if (this.a) {
      this.q.ft.smile = 1;
      this.q.play(HA.dance, { dur: 1.7 });
    } else this.hop(0.4, 0.26, 3);
  }
  // 一直掉眼泪，直到翻页
  cry() {
    const q = this.q;
    if (!this.wet) {
      this.wet = 1;
      let t = 0;
      this.S.loop((dt) => {
        t -= dt;
        if (t > 0 || this.s < 0.1) return;
        t = 0.07;
        const p = this.top, h = this.a ? this.H * 0.28 * this.s : (this.f + this.t_) * 0.34 * this.s;
        for (const i of [-1, 1]) E.spawn({ p: [p[0] + i * h * rand(0.5, 0.8), p[1] - h * (this.a ? 1.05 : 0.9), p[2] + 0.55 * Math.max(0.5, this.s)], v: [i * rand(0.5, 1.1), rand(0.5, 1.3), rand(0.1, 0.4)], g: 6, img: 10, s: rand(0.05, 0.09), life: 0.8, c: pick([[0.35, 0.7, 1], [0.7, 0.9, 1]]), add: 0, rot: Math.PI });
      });
    }
    if (this.a && q !== G.hero) {
      q.lt = 0.42;
      q.at_ = -0.3;
      q.gt = [-0.1, 0.3];
      q.say("sad", 1);
      q.play(MA.bow);
    } else if (this.a) {
      q.ft.smile = -0.6;
      q.play(HA.shiver, { dur: 1 });
    } else {
      Snd.play("aww", 0.5, 1.5);
      this.shake(0.8, 0.1);
    }
  }
  munch(n = 3) {
    let i = 0;
    const q = this.q;
    if (this.a) {
      G.tween(n * 0.2, (k) => {
        q.mt = 0.12 + 0.45 * Math.abs(Math.sin(k * n * 3.1416));
      }, "lin").then(() => {
        q.mt = 0.1;
      });
    }
    return (async () => {
      for (; i < n; i++) {
        Snd.play("chomp", i ? 0.6 : 1, 0.95 + i * 0.1);
        if (this.a) {
          q.bump(1.6);
          Pet.crumbs(q.sp ? q.sp.mouth(q) : this.mid, 7);
        } else {
          this.q.jv = -2.5;
          Pet.crumbs(this.mid, 6);
        }
        await G.wait(0.2);
      }
    })();
  }
}
class Stage {
  constructor(w, L) {
    this.w = w;
    this.L = L;
    this.A = [];
    this.F = L.map(() => []);
    this.lp = [];
    this.T = 0;
  }
  loop(f) {
    const o = { f, dead: 0 };
    this.lp.push(o);
    return o;
  }
  step(dt) {
    this.T += dt;
    this.lp = this.lp.filter((o) => !o.dead);
    for (const o of this.lp) o.f(dt);
    for (const a of this.A) a.lay(this.T);
  }
  // 立体的玩具，站在地上；by 念到第几个字才出来，不写就是一开始就在
  t(n, x, s, o = {}) {
    const b = TOYB[n] || [-0.9, 0.9], { tint, emi, flash, ...p } = o;
    return this.put(new It(this, Props.add(n, { p: [x, 0, 0], s: 0, keep: 1, tint, emi, flash }), Object.assign({ x, s1: s, f: -b[0], t_: b[1], r: x > 0.3 ? -0.22 : x < -0.3 ? 0.22 : 0 }, p)));
  }
  // 学过的图，像一张立体卡片。fl 左右翻过来
  p(n, x, s, o = {}) {
    var _a;
    const T = Pic.T.get(picOf(ZH[n] ? "zh" : "en", n));
    return this.card(T, x, s, Object.assign({ m: (_a = Book.foot[n]) != null ? _a : 0.07 }, o));
  }
  card(tex, x, s, o = {}) {
    const { w, m = 0, nosh, a, ...p } = o;
    return this.put(new It(this, Stk.add(tex, { p: [x, 0, 0], s: 0, w: w || tex.asp || 1, nosh, a: a || 1, keep: 1 }), Object.assign({ x, s1: s, f: 1 - 2 * m, t_: 1 - 2 * m }, p)));
  }
  art(k, f, x, s, o) {
    return this.card(Pic.art("k:" + k, f), x, s, o);
  }
  put(i) {
    if (i.c) [].concat(i.c).forEach((c) => this.on(c, () => {
      if (i.s > i.s1 * 0.6 && i.s > 0.05) i.hop();
    }));
    if (i.by !== void 0) this.F[i.by].unshift(() => i.in());
    return i;
  }
  // 书里的怪兽。g 0 是还没变乖的样子
  m(x, s, o = {}) {
    const { g = 1, ...p } = o, m = G.mon;
    return this.mk(m, x, s, g, p);
  }
  mk(m, x, s, g, p) {
    m.reset();
    m.good = g;
    m.flower = g;
    m.lt = 0;
    m.at_ = g ? -0.12 : 0.05;
    m.lot = g ? 0.12 : 0;
    m.mt = 0.1;
    m.hov = 0.6;
    m.gt = [0, 0];
    return this.put(new It(this, m, Object.assign({ x, s1: s * m.sp.scale, r: x > 0 ? -0.35 : 0.35, H: m.sp.h, c: "" }, p)));
  }
  // 同一种怪兽再来一只（爸爸、妈妈）
  more(x, s, o = {}) {
    const m = new Monster(G.mon.key);
    G.cast.push(m);
    return this.mk(m, x, s, 1, o);
  }
  h(x, s, o = {}) {
    const h = G.hero;
    h.scarfOn = true;
    h.ready = 1;
    h.wind = 0.8;
    h.act = null;
    h.ft = { open: 1, smile: 0.8, angry: 0, look: 0 };
    const i = this.put(new It(this, h, Object.assign({ x, s1: s, r: x > 0 ? -0.45 : 0.5, H: 3 }, o)));
    h.pos = [x, 0, i.z];
    h.scale = s;
    h.solve();
    for (const R of h.rib) for (let j = 0; j < 10; j++) {
      R.p[j] = [x, 1.6 * s + j * 0.05, i.z - 0.4];
      R.q[j] = R.p[j].slice();
    }
    return i;
  }
  // 念到（或者点到）这个字的时候。同一个字出现几次，用 字#几 指定是哪一次
  on(c, f) {
    const [t, n] = String(c).split("#");
    let i = 0;
    this.L.forEach((x, k) => {
      if (x.t.toLowerCase() === t && (!n || ++i === +n || n === "*")) this.F[k].push(f);
    });
    return this;
  }
  // 第几个字
  at(k, f) {
    if (this.F[k]) this.F[k].push(f);
    return this;
  }
  fire(k, tap2) {
    for (const f of this.F[k] || []) try {
      f(k, tap2);
    } catch (x) {
      console.error(x);
    }
  }
  once(k, f) {
    if (!this["_" + k]) {
      this["_" + k] = 1;
      f();
    }
  }
  erupt(v, d = 1.3) {
    const q = v.q;
    q.erupt = 1;
    q.mt = 0.8;
    Snd.play("flame", 0.9);
    Cam.shake(0.5);
    G.wait(d).then(() => {
      q.erupt = 0;
      q.mt = 0.1;
    });
  }
  // 飞进嘴里吃掉。只吃一次
  async feed(i, m, n = 3) {
    if (i.fed) return m.hop();
    i.fed = 1;
    if (i.s < 0.02) i.s = i.s1;
    const q = m.q, a = [i.x, i.y, i.z], s = i.s;
    if (m.a) q.mt = 1;
    i.ride = null;
    await G.tween(0.5, (k) => {
      const p = m.a ? q.sp ? q.sp.mouth(q) : q.at("head", 0, 0.1, 0.6) : m.mid;
      i.x = lerp(a[0], p[0], k);
      i.y = lerp(a[1], p[1] - i.f * i.s, k) + Math.sin(k * Math.PI) * 0.7;
      i.z = lerp(a[2], p[2] + 0.1, k);
      i.s = lerp(s, s * 0.5, k * k);
    }, "in");
    i.s = i.s1 = 0;
    await m.munch(n);
  }
  // 跳到车上、船上坐好
  async board(i, b, ox, oy = 1, oz = 0.1, h = 1) {
    if (i.ride) return i.hop();
    await i.to(b.x + ox * b.s, 0.46, { y: b.y + (b.a ? b.H : b.f + b.t_) * b.s * b.sy * oy, z: b.z + oz, h });
    i.ride = b;
    i.ox = ox;
    i.oy = oy;
    i.oz = oz;
    i.dy = 0;
    b.q.jv = -3;
    Snd.play("bounce", 0.7, 0.9);
  }
  sit(i, b, ox, oy = 1, oz = 0.1) {
    Object.assign(i, { ride: b, ox, oy, oz });
    return i;
  }
  // 掉进锅里、水里
  async drop(i, b, n = 14) {
    if (i.fed) return b.hop(0.2, 0.25);
    i.fed = 1;
    await i.to(b.x, 0.5, { y: b.top[1] - 0.35 - i.f * i.s * 0.6, z: b.z + 0.05, h: 0.9 });
    splash([b.x, b.top[1] - 0.2, b.z + 0.5], n);
    Snd.play("blub", 0.8, 1.1);
    await i.out(0.16);
    i.s1 = 0;
    b.q.jv = -3;
  }
  /* 天气和热闹 */
  rain(k = 1) {
    let n = 0;
    Snd.play("water", 0.5, 0.8);
    return this.loop(() => {
      for (let i = 0; i < 5 * k; i++) E.spawn({ p: [rand(-6, 6), rand(4.6, 6), rand(-1.5, 2)], v: [-0.6, rand(-10, -8), 0], dir: true, dl: 0.1, img: 5, s: 0.07, life: 0.6, c: [0.62, 0.84, 1], a: 0.9, add: 0.3, fade: () => 1 });
      if (++n % 2) E.spawn({ p: [rand(-5, 5), 0.06, rand(-0.6, 2)], img: 3, s: 0.04, s2: 0.22, life: 0.35, c: [0.75, 0.9, 1], a: 0.7 });
      if (n % 150 === 0) Snd.play("water", 0.35, 0.8);
    });
  }
  snow(k = 1) {
    const o = this.loop(() => {
      for (let i = 0; i < o.k; i++) if (Math.random() < 0.55) E.spawn({ p: [rand(-6.5, 6.5), rand(4.8, 6), rand(-3, 3)], v: [rand(-0.4, 0.4), rand(-1.5, -0.8), 0], img: 11, s: rand(0.05, 0.13), life: rand(3, 4.4), c: [1, 1, 1], a: 0.95, add: 0.1, vr: rand(-2, 2), fn: (q, dt) => {
        q.p[0] += Math.sin(q.t * 2 + q.rot) * dt * 0.5;
      } });
    });
    o.k = k;
    return o;
  }
  wind() {
    Snd.play("wind", 0.8);
    return this.loop(() => {
      if (Math.random() < 0.5) E.spawn({ p: [-7, rand(0.4, 4.4), rand(-1.5, 2)], v: [rand(9, 14), rand(-0.6, 0.6), 0], dir: true, dl: 0.16, img: 5, s: rand(0.05, 0.1), life: 1.1, c: [0.9, 0.97, 1], a: 0.7, add: 0.2 });
      if (Math.random() < 0.35) E.spawn({ p: [-7, rand(0.6, 4), rand(-1, 2)], v: [rand(6, 9), rand(-1, 1), 0], img: 15, s: rand(0.09, 0.16), life: 1.8, c: pick([[0.45, 0.85, 0.35], [0.85, 0.8, 0.3], [1, 0.6, 0.2]]), add: 0, vr: rand(-8, 8), fn: (q, dt) => {
        q.p[1] += Math.sin(q.t * 6 + q.rot) * dt * 1.2;
      } });
    });
  }
  steam(f) {
    return this.loop(() => {
      const p = f();
      if (Math.random() < 0.4) E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1], p[2]], v: [rand(-0.2, 0.2), rand(0.8, 1.6), 0], img: 4, s: 0.18, s2: rand(0.5, 0.9), life: rand(0.9, 1.7), c: [0.95, 0.97, 1], a: 0.6, add: 0, vr: rand(-1, 1), rot: rand(6) });
    });
  }
  bub(f, k = 0.2) {
    return this.loop(() => {
      if (Math.random() < k) {
        const p = f();
        E.spawn({ p: [p[0] + rand(-0.5, 0.5), p[1], p[2] + rand(0, 0.4)], v: [rand(-0.3, 0.3), rand(0.6, 1.4), 0], img: 3, s: rand(0.06, 0.2), life: rand(1.4, 2.6), c: pick([[0.8, 0.95, 1], [1, 0.85, 1]]), a: 0.9, add: 0.3 });
      }
    });
  }
  zzz(i) {
    return this.loop((dt) => {
      if (Math.random() < dt * 1.6) {
        const p = i.top;
        E.spawn({ p, v: [0.35, 0.7, 0.2], img: 13, s: 0.1, s2: 0.32, life: 1.9, c: [0.8, 0.88, 1], add: 0, fade: (k) => k < 0.2 ? k * 5 : 1 - k * k });
      }
    });
  }
  spark(p, n = 12) {
    Snd.play("magic", 0.5, 1.2);
    FX.flash(p, 1.6, [1, 0.85, 0.5]);
    FX.stars(p, n, { v: 4 });
  }
  party() {
    Snd.play("yay", 0.8);
    FX.confetti(70);
  }
  night(k = 1) {
    G.night = k;
  }
  cloud(x, y = 3.7, s = 1, o = {}) {
    return this.t("cloud", x, s, Object.assign({ y, z: -0.4, bob: 0.1, tint: [0.42, 0.5, 0.72, 0.75] }, o));
  }
  // 纸做的大海：几排浪左右晃，从远处一直排到画面最下面。y 是最远那排有多高，n 只要前几排，by 念到第几个字才涨上来
  sea(y = 0.9, o = {}) {
    const C = [["#5cc9ff", "#2b8fe8"], ["#47b6fb", "#2380dc"], ["#33a0f2", "#1c6fcd"], ["#258ae4", "#165fba"], ["#1b78d8", "#1152a4"], ["#1466c4", "#0d448c"]].slice(0, o.n || 6), L = C.map(([a, b], i) => this.art("wv" + i, () => Art.wave(a, b, 7, i > 3 ? 32 : 44), 0, 1.5, { w: 6.4, f: 0, nosh: 1, wv: i, up: 0 }));
    if (o.by !== void 0) {
      L.forEach((q) => {
        q.up = -2.6;
      });
      this.at(o.by, () => this.once("sea", () => {
        Snd.play("water", 0.8, 0.7);
        L.forEach((q, i) => G.tween(0.7 + i * 0.15, (k) => {
          q.up = -2.6 * (1 - k);
        }, "back"));
      }));
    }
    const lay = () => {
      const z1 = Book.near(), s0 = (y - 1.95) / (12 * Book.tn) - Book.sh;
      L.forEach((q, i) => {
        const k = i / 5, z = lerp(-1.5, z1, k);
        q.z = z;
        q.x = (i % 2 ? -0.7 : 0.7) + Math.sin(this.T * (0.7 + i * 0.1) + i * 2) * 0.5;
        q.y = Book.yAt(lerp(s0, Math.min(-0.66, s0 - 0.05), k), z) - 1.22 + Math.sin(this.T * 1.3 + i * 1.6) * 0.05 + q.up;
      });
    };
    lay();
    this.loop(lay);
    return L;
  }
  soil(y = 0.5, o = {}) {
    return this.art("soil", () => Art.mound("#a8683a", "#5c3216", "#d99a5c"), 0, 1.35, Object.assign({ w: 6.4, f: 0, y: y - 1, z: 1.5, nosh: 1, wv: 9 }, o));
  }
  sand(y = 0.7, o = {}) {
    const f = this.art("sand2", () => Art.mound("#ffd98c", "#cf9244", "#fff3cf", 5), 0, 1.5, { w: 6.4, f: 0, nosh: 1, wv: 9 }), lay = () => {
      f.z = Book.near();
      f.y = Book.yAt(Math.max(-0.72, -1.95 / (9.3 * Book.tn) - Book.sh + 0.03), f.z) - 1.2;
    };
    lay();
    this.loop(lay);
    return this.art("sand", () => Art.mound("#ffe2a0", "#d9a050", "#fff3cf", 2), 0, 1.5, Object.assign({ w: 6.4, f: 0, y: y - 1.1, z: 1.2, nosh: 1, wv: 8 }, o));
  }
}
const Book = {
  st: null,
  q: null,
  foot: {},
  on: false,
  keep: false,
  id: (w, c) => w + c,
  has: (w, c) => !!BOOKS[w] && !!BOOKS[w][c] && (Save.d.set.all || City.chap(w) > c),
  n: (w, c) => (Save.d.bk || {})[w + c] || 0,
  fresh: (w, c) => Book.has(w, c) && !Save.d.set.all && !Book.n(w, c),
  // 一本里要用到的平面图
  pics: { zh4: ["禾", "瓜", "melon"], zh5: ["鸡", "鹅"], zh6: ["鸡", "米", "土", "瓜"], zh8: ["海", "虾", "龟", "贝"], en3: ["rat", "bat", "map", "jam", "van"], en4: ["horse", "goat", "sheep", "chick"], en5: ["pear", "grape", "lemon", "melon"], en6: ["pot", "nut", "corn", "bug", "mug"], en8: ["crab", "turtle", "whale", "shark"] },
  spots: { zh8: ["farm", "sea"] },
  // 前面有 * 的是图的文件名
  pk: (n) => n[0] === "*" ? n.slice(1) : picOf(ZH[n] ? "zh" : "en", n),
  places: (w, c) => Book.spots[w + c] || [BOOKS[w][c].at],
  async tex(w, c) {
    for (const n of Book.pics[w + c] || []) {
      const k = Book.pk(n);
      await Pic.tex(k);
      if (Book.foot[n] === void 0) Book.foot[n] = await Book.gap(k);
    }
  },
  // 图下面空出来多少，站在地上才不会悬着
  async gap(k) {
    try {
      let im;
      if (k[0] === "@") im = await createImageBitmap(Pic.b[k]);
      else {
        im = new Image();
        im.src = Pic.url(k);
        await im.decode();
      }
      const c = Art.cv(64, 64, (x) => x.drawImage(im, 0, 0, 64, 64)), d = c.getContext("2d").getImageData(0, 0, 64, 64).data;
      for (let y = 63; y >= 0; y--) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) return (63 - y) / 64;
    } catch (x) {
    }
    return 0.07;
  },
  need(w, c) {
    const b = BOOKS[w][c], P = Book.pics[w + c] || [];
    Snd.grp("zoo");
    return Promise.all([Mons.get(b.m), Xf.get(w), ...Book.places(w, c).map(W.need), ...[...new Set(P.map(Book.pk).filter((k) => k[0] === "@").map(Pic.key))].map(Pic.pack), Pack.take(["b" + w + c, "bw"]).then(() => true)]).then((r) => r.every(Boolean));
  },
  ready(w, c) {
    const b = BOOKS[w][c];
    return Mons.ok[b.m] && Xf.ready(w) && Book.places(w, c).every(W.has) && Pack.all(["b" + w + c, "bw"]) && (Book.pics[w + c] || []).every((n) => {
      const k = Book.pk(n);
      return k[0] !== "@" || Pic.b[k];
    });
  },
  cover(w, c, cls = "") {
    const b = BOOKS[w][c], e = el("div", "bkc " + w + " " + cls), i = el("div", "bki"), t = el("b", "bkh" + (w === "en" ? " lt" : b.t.length > 4 ? " z5" : ""));
    e.style.setProperty("--c", b.c[1]);
    e.style.setProperty("--d", b.c[2]);
    i.append(picEl(b.c[0]));
    t.textContent = b.t;
    if (w === "en" && b.t.length > 9) t.classList.add("l");
    if (w === "en" && b.t.length > 14) {
      const W_ = b.t.split(" "), k = W_.map((_, i2) => i2).slice(1).sort((x, y) => Math.abs(W_.slice(0, x).join(" ").length * 2 - b.t.length) - Math.abs(W_.slice(0, y).join(" ").length * 2 - b.t.length))[0];
      t.classList.add("x");
      t.textContent = W_.slice(0, k).join(" ") + "\n" + W_.slice(k).join(" ");
    }
    e.append(el("i", "bks"), t, i, el("small", "", w === "en" ? "Book " + (c + 1) : "第 ".concat(c + 1, " 本")));
    return e;
  },
  /* 打开一本。back 看完以后去哪儿；gift 是刚打赢大王送的 */
  open(w, c, o = {}) {
    return new Promise(async (done) => {
      G.clean();
      G.phase = "book";
      G.sub = w;
      document.body.classList.remove("ti");
      Book.q = { w, c, o, done, i: -1, first: !Book.n(w, c) };
      Book.on = true;
      page("book");
      document.body.classList.add("bkm");
      const r = G.run, box = $("bkcv"), cv = Book.cover(w, c, o.gift ? "gift" : ""), hd = $("bkhd");
      $("book").className = "full cv";
      box.replaceChildren(cv);
      hd.textContent = o.gift ? w === "en" ? "A new book for you!" : "送你一本小书！" : "";
      $("bklt").textContent = o.gift ? w === "en" ? "Later" : "以后再看" : "";
      $("bklt").hidden = !o.gift;
      Snd.stopMusic(0.8);
      Snd.want = null;
      Pack.take(["bw", "b" + w + c]);
      Book.need(w, c);
      if (o.gift) {
        Snd.play("up", 0.7);
        Snd.play("magic", 0.8, 0.9, 0.3);
        say("bk_new", { show: false });
      }
      let go = false;
      const t0 = setTimeout(() => {
        if (G.run === r && !go) Hand.at(cv);
      }, o.gift ? 3200 : 1800);
      cv.onclick = async () => {
        if (go || G.run !== r) return;
        go = true;
        clearTimeout(t0);
        Hand.off();
        Snd.init();
        Voice.stop();
        Snd.play("card", 0.9);
        if (!Book.ready(w, c)) {
          $("busy").textContent = "小书正在打开…";
          $("busy").hidden = false;
          const ok = await Book.need(w, c);
          if (G.run !== r) return;
          if (!ok) {
            $("busy").textContent = "网络不太好，没有加载出来。";
            await new Promise((q) => setTimeout(q, 1800));
            $("busy").hidden = true;
            if (G.run === r) Book.end();
            return;
          }
          $("busy").hidden = true;
        }
        cv.classList.add("op");
        await new Promise((q) => setTimeout(q, G.ff || window.__shot ? 60 : 620));
        if (G.run === r) Book.go(0);
      };
    });
  },
  // 走了：把画面还给游戏
  shut() {
    if (!Book.on) return;
    Book.on = false;
    Book.st = null;
    Snd.calm = false;
    document.body.classList.remove("bkm", "bk");
    $("book").className = "full";
    $("bkcv").innerHTML = "";
    $("bktx").innerHTML = "";
    Book.leafOff();
  },
  end() {
    const q = Book.q;
    if (!q) return;
    Book.q = null;
    G.clean();
    q.done();
  },
  /* 翻到第 i 页 */
  async go(i, dir = 1) {
    const q = Book.q, b = BOOKS[q.w][q.c], old = q.i, snap = old >= 0 ? Book.snap() : null;
    Book.keep = true;
    G.clean();
    Book.keep = false;
    q.i = i;
    G.phase = "book";
    G.sub = q.w;
    G.cover = false;
    $("book").className = "full rd " + q.w;
    document.body.classList.add("bk");
    Book.tall();
    const r = G.run, L = bookTok(q.w, b.p[i]);
    Book.words(L);
    $("bkdt").replaceChildren(...b.p.map((_, k) => el("i", k < i ? "ok" : k === i ? "on" : "")));
    $("bkp").disabled = i === 0;
    {
      const z = i === b.p.length - 1;
      $("bkn").classList.toggle("bkz", z);
      $("bkn").querySelector("use").setAttribute("href", z ? "#i-star" : "#i-right");
    }
    $("bkn").classList.remove("hopb");
    await Book.tex(q.w, q.c);
    if (G.run !== r) return;
    E.size();
    Book.set(L, i);
    G.sim(0.016);
    G.sim(0.016);
    G.render(0.016);
    if (snap) await Book.flip(snap, dir);
    if (G.run !== r) return;
    const S = Book.st;
    let n = 0;
    for (const a of S.A) if (a.by === void 0 && a.wv === void 0 && !a.hold && a.s < 0.02) {
      G.wait(n++ * 0.09).then(() => a.in());
    }
    await G.wait(0.25 + Math.min(0.5, n * 0.09));
    if (G.run !== r) return;
    if (q.first) {
      await Book.read();
      if (G.run !== r) return;
      if (i === 0 && !Save.d.look.includes("bktap")) {
        await G.wait(0.3);
        Save.see(["bktap"]);
        Hand.at($("bktx").querySelector(".bkw"));
        await say("bk_tap");
        Hand.off();
      }
    } else {
      if (i === 0) say("bk_you", { show: false });
      await Book.mime();
    }
    if (G.run === r) Book.wait_();
  },
  // 没人动的时候，过一会儿指一指翻页的地方
  async wait_() {
    const r = G.run;
    Book.idle = 0;
    const n = $("bkn");
    await G.wait(1.2);
    if (G.run !== r) return;
    n.classList.add("hopb");
    const o = G.on((dt) => {
      Book.idle += dt;
      if (Book.idle > 11 && !Voice.on) {
        Book.idle = -8;
        Hand.at(n);
        G.wait(3).then(() => Hand.off());
      }
    });
    return o;
  },
  // 搭台：地方、镜头、人物，再按这一页的安排摆东西
  set(L, i) {
    const q = Book.q, b = BOOKS[q.w][q.c], S = Book.st = new Stage(q.w, L);
    G.cast = [];
    G.mon = Mons.ok[b.m];
    Book.at(b.at);
    G.hero.vis = false;
    G.mon.vis = false;
    Book.cam();
    Snd.calm = true;
    SHOW[q.w][q.c][i](S);
    for (const a of S.A) if (a.wv !== void 0 && a.by === void 0) a.s = a.s1;
    S.step(0);
    G.on((dt) => {
      if (Book.st === S) S.step(dt);
    });
  },
  at(n) {
    W.theme(n);
    W.bare = true;
    if (!THEMES[n].land) {
      W.signs.forEach((s, i) => {
        if (s.tex) E.gl.deleteTexture(s.tex);
        s.tex = E.tex(Art.star(["#ffb43c", "#ff6fa0", "#5fd6ff", "#8fe06a", "#c79bff", "#ff8a4c"][i % 6]), { mip: true });
        s.target = 1;
        s.on = 1;
        s.c = [1, 0.8, 0.5];
      });
    } else W.resetSigns();
    G.night = E.env.night = W.baseNight;
    G.pow = E.env.pow = 0.9;
    W.waves.forEach((w, i) => {
      w[2] = i === 6 ? 60 : -5;
      w[4] = void 0;
    });
  },
  // 左右各能看到 4.6，竖屏也一样，东西不会被切掉
  cam() {
    const a = Math.max(E.asp, 1.35), t = Math.max(0.25, 5.3 / (10.5 * a));
    Book.tn = t * Math.max(1, 1.35 / E.asp);
    Book.sh = clamp((Book.tn - 0.25) * 0.9, 0, 0.14);
    return Cam.to({ eye: [0, 1.95, 10.5], tgt: [0, 1.95, 0], fov: 2 * Math.atan(t), shift: -Book.sh }, 0);
  },
  // 画面最下面是离镜头多近的地面；画面上某个高度（-1 到 1）在 z 那么远的地方有多高
  near: () => 10.5 - 1.95 / ((1.04 - Book.sh) * Book.tn),
  yAt: (s, z) => 1.95 + (s + Book.sh) * (10.5 - z) * Book.tn,
  // 竖屏时画占多高：太高了上面全是天
  tall() {
    const P = innerWidth < innerHeight;
    $("book").style.setProperty("--bh", P ? clamp(innerWidth * 0.8 / innerHeight * 100, 36, 47) + "%" : "66%");
    document.body.style.setProperty("--bh", $("book").style.getPropertyValue("--bh"));
  },
  words(L) {
    const w = Book.q.w, box = $("bktx");
    Book.tk = L.map((x, k) => {
      const s = el("span", "bku"), e = el("button", "bkw" + (w === "zh" ? " z" : " lt"), x.t);
      e._k = k;
      tap(e, () => Book.touch(k));
      s.append(e);
      if (x.e) s.append(el("i", "bke", x.e));
      s._b = /[.!?。！？：]/.test(x.e) ? 1 : x.e ? 0.94 : w === "zh" ? 0.6 : 0.88;
      return s;
    });
    box.className = w;
    Book.fit();
  },
  // 字尽量大：一行放得下就一行；放不下就分几行，先在一句话的末尾断开，再在逗号后面，最后才在一句话中间
  fit() {
    const b = $("bktx"), K = Book.tk || [], n = K.length;
    if (!n) return;
    const H = b.clientHeight, W_ = b.clientWidth, u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 8, P = innerWidth < innerHeight, F = u * (P ? 12.5 : 10.2), rows = (c) => {
      const R = [];
      let i = 0;
      for (const e of [...c, n]) {
        const r = el("div", "bkr");
        for (; i < e; i++) {
          K[i].classList.toggle("bkq", K[i]._b > 0.9 && i < e - 1);
          r.append(K[i]);
        }
        R.push(r);
      }
      b.replaceChildren(...R);
    };
    b.style.fontSize = "100px";
    rows([]);
    const w = K.map((s) => (s.getBoundingClientRect().width + (s._b > 0.9 ? 26 : 0)) / 100), h = b.firstChild.getBoundingClientRect().height / 100 + 0.12, C = [[]];
    for (let i = 1; i < n; i++) {
      C.push([i]);
      if (P) for (let j = i + 1; j < n; j++) {
        C.push([i, j]);
        for (let k = j + 1; k < n; k++) C.push([i, j, k]);
      }
    }
    let best = null, s0 = -1;
    for (const c of C) {
      let m = 0, i = 0, q = [1.12, 1, 0.9, 0.84][c.length];
      for (const e of [...c, n]) {
        let s2 = 0;
        for (; i < e; i++) s2 += w[i];
        m = Math.max(m, s2);
      }
      for (const e of c) q *= K[e - 1]._b;
      const f = Math.min(F, (W_ - 2) / m, H / (h * (c.length + 1))), s = f * q - m * 0.02;
      if (s > s0) {
        s0 = s;
        best = [c, f];
      }
    }
    rows(best[0]);
    b.style.fontSize = best[1] + "px";
  },
  mark(k) {
    $("bktx").querySelectorAll(".bkw").forEach((e) => {
      e.classList.toggle("on", e._k === k);
      if (e._k === k) {
        e.classList.remove("hop");
        void e.offsetWidth;
        e.classList.add("hop");
      }
    });
  },
  // 念这一页：念到哪个字，哪个字亮
  async read() {
    const q = Book.q, S = Book.st, r = G.run, n = S.L.length, my = Book.rd = (Book.rd || 0) + 1, id = "B".concat(q.w).concat(q.c, "_").concat(q.i + 1);
    Book.idle = 0;
    const ok = await Voice.story(id, (BKT[q.w + q.c] || [])[q.i], n, (k) => {
      if (Book.rd !== my || G.run !== r) return;
      Book.mark(k);
      S.fire(k);
    });
    if (G.run === r && Book.rd === my) {
      Book.mark(-1);
      Book.idle = 0;
    }
    return ok;
  },
  // 不念，只演一遍：换他来念的时候，画里先把事情演完
  async mime() {
    const S = Book.st, r = G.run;
    Book.rd = (Book.rd || 0) + 1;
    const my = Book.rd;
    for (let k = 0; k < S.L.length; k++) {
      if (G.run !== r || Book.rd !== my) return;
      S.fire(k);
      await G.wait(0.38);
    }
  },
  touch(k) {
    const q = Book.q, S = Book.st;
    if (!q || !S || G.phase !== "book") return;
    Snd.init();
    Hand.off();
    Book.rd = (Book.rd || 0) + 1;
    Book.idle = -3;
    Book.mark(k);
    const t = S.L[k].t;
    for (const a of S.A) if (a.by !== void 0 && a.by <= k && a.s < 0.02 && a.s1 > 0.02) a.in();
    S.fire(k, 1);
    Voice.say(tokId(q.w, t, q.c), { show: false }).then(() => {
      if (Book.st === S) Book.mark(-1);
    });
  },
  // 点画里的东西：它的字亮起来，念出来
  poke(v) {
    const S = Book.st, c = $("gl").getBoundingClientRect(), x = v.clientX - c.left, y = v.clientY - c.top;
    if (!S || y < 0 || y > c.height) return;
    let b = null, d0 = 1e9;
    for (const a of S.A) {
      if (!a.c || a.s < 0.05) continue;
      const p = E.project(a.mid), q = E.project(a.top), h = Math.max(34, Math.abs(p[1] - q[1]) * 1.25), d = Math.hypot(p[0] - x, (p[1] - y) * 0.9) / h;
      if (d < 1.05 && d < d0) {
        d0 = d;
        b = a;
      }
    }
    if (!b) return;
    const k = S.L.findIndex((t) => [].concat(b.c).some((c2) => c2.split("#")[0] === t.t.toLowerCase()));
    if (k >= 0) Book.touch(k);
  },
  /* 翻页：把这一页照下来，做成一张会翻的纸 */
  snap() {
    try {
      G.render(1e-3);
      const g = E.cv, k = Math.min(1, 1400 / g.width), c = Art.cv(Math.round(g.width * k), Math.round(g.height * k), (x, w, h) => x.drawImage(g, 0, 0, w, h));
      return { c, t: $("bktx").cloneNode(true) };
    } catch (x) {
      return null;
    }
  },
  leafOff() {
    const f = $("bklf");
    f.hidden = true;
    f.className = "";
    f.replaceChildren();
  },
  async flip(s, dir) {
    const f = $("bklf"), r = G.run, one = (z) => {
      const d = el("div", "bkpg");
      z.c.className = "bkpc";
      z.t.id = "";
      z.t.classList.add("bktx");
      d.append(z.c, z.t, el("i", "bksh"));
      return d;
    };
    Snd.play("swish", 0.7, 1.25);
    Snd.play("card", 0.35, 1.4);
    if (G.ff || window.__shot && !window.__flip) return;
    if (dir > 0) {
      f.replaceChildren(one(s));
      f.className = "nx";
    } else {
      const nw = Book.snap();
      f.replaceChildren(...nw ? [one(s), one(nw)] : [one(s)]);
      f.className = nw ? "pv" : "nx";
    }
    f.hidden = false;
    await new Promise((q) => setTimeout(q, 640));
    if (G.run === r) Book.leafOff();
  },
  next() {
    const q = Book.q;
    if (!q || q.busy || G.phase !== "book") return;
    Snd.init();
    if (q.i + 1 < BOOKS[q.w][q.c].p.length) Book.go(q.i + 1);
    else Book.fin();
  },
  prev() {
    const q = Book.q;
    if (!q || q.i < 1) return;
    Snd.init();
    Book.go(q.i - 1, -1);
  },
  again() {
    const q = Book.q, S = Book.st;
    if (!q || !S) return;
    Snd.init();
    Hand.off();
    Book.read();
  },
  // 读完了：合上书，封面上贴一颗星
  async fin() {
    const q = Book.q, { w, c } = q, e = w === "en", was = Book.n(w, c);
    Save.each((d) => {
      d.bk = d.bk || {};
      d.bk[w + c] = Math.min(99, (d.bk[w + c] || 0) + 1);
    });
    Save.put();
    Book.keep = true;
    G.clean();
    Book.keep = false;
    G.phase = "book";
    G.sub = w;
    G.cover = false;
    const r = G.run;
    document.body.classList.remove("bk");
    $("book").className = "full cv bkf " + w;
    const cv = Book.cover(w, c, "end");
    cv.append(starSvg());
    $("bkcv").replaceChildren(cv);
    $("bkhd").textContent = e ? "The End!" : "读完啦！";
    $("bklt").hidden = true;
    Snd.play("card", 0.8, 0.8);
    await G.wait(0.45);
    if (G.run !== r) return;
    cv.classList.add("bkst");
    Snd.play("ok", 0.9, 1.2);
    Snd.play("yay", 0.8, 1, 0.15);
    FX.confetti(90);
    const A = el("button", "bt b"), B = el("button", "bt");
    A.append(icon("i-say"), el("b", "", e ? "Again" : "再读一遍"));
    B.append(el("b", "", e ? "OK" : "好啦"));
    const a = $("bkac");
    a.replaceChildren(A, B);
    let go = false;
    A.onclick = () => {
      if (go) return;
      go = true;
      Snd.play("tap");
      a.replaceChildren();
      q.i = -1;
      q.first = false;
      Book.go(0);
    };
    B.onclick = () => {
      if (go) return;
      go = true;
      Snd.play("ok", 0.7);
      Book.end();
    };
    await say("bk_end", { show: false });
    await G.wait(6);
    if (G.run === r && !go) Hand.at(B);
  },
  // 地图上的那本
  btn(w, c) {
    const b = $("mbook");
    b.hidden = !BOOKS[w] || !BOOKS[w][c];
    if (b.hidden) return;
    const h = Book.has(w, c), n = Book.n(w, c);
    b.className = "mbk" + (h ? "" : " no") + (Book.fresh(w, c) ? " nw" : "");
    const cv = Book.cover(w, c, "sm");
    if (h && n) cv.append(starSvg());
    b.replaceChildren(cv);
    if (!h) b.append(picEl("lock", "mbl"));
    if (Book.fresh(w, c)) b.append(el("em", "sf-dot"));
    b.setAttribute("aria-label", h ? "小书：" + BOOKS[w][c].t : "打败这里的大王，送一本小书");
    {
      const id = "bkm_" + w + c, r = G.run;
      if (Book.fresh(w, c) && !Save.d.look.includes(id)) G.wait(1.6).then(() => {
        if (G.run !== r || G.phase !== "map" || Voice.on) return;
        Save.see([id]);
        Hand.at(b);
        say("bk_map", { show: false }).then(() => {
          if (G.run === r) Hand.off();
        });
      });
    }
    b.onclick = () => {
      if (G.phase !== "map") return;
      Snd.init();
      if (!h) {
        Snd.play("clank", 0.7, 1.3);
        b.classList.remove("shk");
        void b.offsetWidth;
        b.classList.add("shk");
        say("bk_lock");
        return;
      }
      Snd.play("ok", 0.7);
      Book.open(w, c).then(() => G.map(w, c));
    };
  },
  // 收藏页「荣誉」里的一排小书
  shelf(w, box) {
    return BOOKS[w].map((b, c) => {
      const h = Book.has(w, c), n = Book.n(w, c), e = el("button", "bkt" + (h ? "" : " no")), cv = Book.cover(w, c, "sm");
      if (n) cv.append(starSvg());
      e.append(cv);
      if (Book.fresh(w, c)) e.append(el("em", "sf-dot"));
      e.setAttribute("aria-label", h ? "小书：" + b.t : "还没拿到的小书");
      e.onclick = () => {
        Snd.init();
        if (!h) {
          Snd.play("clank", 0.7, 1.3);
          Shelf.plain(picEl(b.c[0]), "还没拿到", "打败".concat(w === "zh" ? "汉字岛" : "英语岛", "第 ").concat(c + 1, " 章的大王，就送这一本。"), 1);
          say("bk_lock", { show: false });
          return;
        }
        const y = box.scrollTop;
        Snd.play("ok", 0.7);
        Book.open(w, c).then(() => {
          G.bag("hon");
          $("bgl").scrollTop = y;
        });
      };
      return e;
    });
  },
  done: (d) => {
    let n = 0, s = 0;
    for (const k in (d || Save.d).bk || {}) {
      n++;
      s += d.bk[k];
    }
    return [n, s];
  },
  // 看完送的那本，回到过关的画面：星甲侠和新朋友一起跳舞
  after(key, L) {
    G.sub = L.w;
    G.use(key, L.rg);
    W.resetSigns();
    const h = G.hero, m = G.mon;
    G.night = E.env.night = Math.max(W.baseNight, 0.5);
    G.pow = E.env.pow = 1;
    W.waves.forEach((w, i) => {
      w[2] = i === 6 ? 60 : -5;
      w[4] = void 0;
    });
    m.reset();
    Object.assign(m, { good: 1, flower: 1, lt: 0, at_: -0.12, lot: 0.18, mt: 0.12, hov: 0.6, pos: [1.45, 0, 0], ry: -0.45 });
    m.scale = 0.66 * m.sp.scale;
    h.vis = h.scarfOn = true;
    h.ready = 1;
    h.pos = [-1.35, 0, 0.1];
    h.ry = 0.62;
    h.ft = { open: 1, smile: 1, angry: 0, look: 0 };
    h.play(HA.dance, { loop: true, dur: 1e4 });
    m.play(MA.dance, { loop: true, dur: 1e4 });
    Cam.to({ eye: [0, 1.8, 10.6], tgt: [0, 2.35, 0], fov: 0.6, shift: 0 }, 0);
    Snd.music(songOf(L));
  },
  wire() {
    $("bkn").onclick = Book.next;
    $("bkp").onclick = Book.prev;
    $("bksy").onclick = Book.again;
    $("bkx").onclick = () => {
      Snd.play("tap");
      Voice.stop();
      Book.end();
    };
    $("bklt").onclick = () => {
      Snd.play("tap");
      Voice.stop();
      Book.end();
    };
    $("gl").addEventListener("pointerdown", (v) => {
      if (Book.st && G.phase === "book") Book.poke(v);
    });
    addEventListener("resize", () => {
      if (Book.st) {
        setTimeout(() => {
          if (Book.st) {
            Book.tall();
            Book.fit();
            E.size();
            Book.cam();
          }
        }, 60);
      }
    });
  }
};
