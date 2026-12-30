"use strict";
const G = { time: 0, ts: 1, tw: [], run: 0, ff: false, night: 0, pow: 1, dim: 1, cdim: 1, phase: "boot", pals: [], log: [], hooks: /* @__PURE__ */ new Set(), clones: null, mate: null, cast: [], tr: null };
const SUB = { en: ["英语", "#ff7fa8"], zh: ["识字", "#ffc73a"], ma: ["数学", "#5fd6ff"] };
G.tween = (dur, fn, ez = "io") => new Promise((res) => {
  G.tw.push({ t: 0, dur, fn, ez: ease[ez], res });
});
G.wait = (s) => new Promise((res) => {
  if (G.frozen && !window.__shot) setTimeout(res, s * 1e3);
  else G.tw.push({ t: 0, dur: s, res });
});
G.on = (fn) => {
  G.hooks.add(fn);
  return () => G.hooks.delete(fn);
};
let heatT = 0;
G.minHot = 0;
G.live = () => G.phase === "battle" || G.phase === "try";
G.heat = (dt) => {
  heatT -= dt;
  if (heatT > 0) return;
  heatT = 0.12;
  const p = $("play"), think = !$("tray").classList.contains("off") || !!p.querySelector(".pnt,.prs");
  Snd.heat(!G.live() ? 0 : G.rush ? 1 : think ? G.minHot : 1);
};
G.sim = (dt) => {
  var _a, _b;
  G.heat(dt);
  G.time += dt;
  E.time = G.time;
  E.immediate.length = 0;
  const L = G.tw;
  G.tw = [];
  const keep = [];
  for (const w of L) {
    w.t += dt;
    const k = w.dur > 0 ? Math.min(1, w.t / w.dur) : 1;
    if (w.fn) w.fn(w.ez(k));
    if (k >= 1) w.res();
    else keep.push(w);
  }
  G.tw = keep.concat(G.tw);
  const e = E.env;
  e.night = damp(e.night, G.night, 1.6, dt);
  e.pow = damp(e.pow, G.pow, 2.2, dt);
  e.dim = damp((_a = e.dim) != null ? _a : 1, G.dim * G.storm, 5, dt);
  e.cdim = damp((_b = e.cdim) != null ? _b : 1, G.cdim, 5, dt);
  for (const w of W.waves) if (w[4] !== void 0 && w[2] < w[4]) w[2] = Math.min(w[4], w[2] + dt * (w[5] || 4));
  Cam.update(dt);
  FX.step(dt);
  W.step(dt);
  const h = G.hero, m = G.mon;
  if (!h.frozen) h.update(dt);
  m.update(dt);
  if (G.mate) G.mate.update(dt);
  for (const a of G.cast) a.update(dt);
  Props.step(dt);
  if (G.tr && G.tr.tick) G.tr.tick(dt);
  if (G.each) G.each(dt);
  for (const f of [...G.hooks]) f(dt);
  E.stepParticles(dt);
  VX.step(dt);
  Fl.step(dt);
};
const heroAt = (u, c) => {
  const h = G.hero;
  for (const w of h.w) {
    w[12] += c.x;
    w[14] += c.z;
  }
  h.draw(u);
  for (const w of h.w) {
    w[12] -= c.x;
    w[14] -= c.z;
  }
};
G.render = (dt) => {
  const gl = E.gl, h = G.hero, m = G.mon;
  E.size();
  Cam.apply();
  const lift = (a) => {
    const y = a.pos[1] + a.r.y;
    return Math.max(0, y < 0 ? 1 + y * 0.4 : 1 - y * 0.8);
  };
  W.ao = [[h.pos[0] + h.r.x, h.pos[2] + h.r.z, 0.8 * h.scale, h.vis ? 0.88 * lift(h) : 0], [m.pos[0] + m.r.x, m.pos[2], 1.45 * m.scale, m.vis ? 0.88 * lift(m) : 0]];
  gl.enable(gl.CULL_FACE);
  if (E.shadows !== false) E.shadowPass(...m.sp.king && !m.good && m.vis ? [0.8, 2.2, -0.9, 8.6] : [0, 1.2, 0.2, 5.6], (u) => {
    h.draw(u);
    h.drawScarf(u);
    if (G.clones) G.clones.forEach((c) => heroAt(u, c));
    m.draw(u);
    if (G.mate) G.mate.draw(u);
    for (const a of G.cast) a.draw(u);
    Props.draw(u);
  });
  const ST = VX.st.on && VX.st.k > 0;
  gl.viewport(0, 0, E.cv.width, E.cv.height);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  if (ST) gl.depthRange(0, 0.5);
  E.useLight(E.mesh);
  h.draw(E.mesh);
  h.drawScarf(E.mesh);
  if (G.clones) G.clones.forEach((c) => heroAt(E.mesh, c));
  m.draw(E.mesh);
  if (G.mate) G.mate.draw(E.mesh);
  for (const a of G.cast) a.draw(E.mesh);
  Props.draw(E.mesh);
  if (ST) {
    gl.depthRange(0.5, 1);
    if (VX.st.k < 1 || VX.st.al < 1) {
      W.draw();
      W.drawSky();
    }
    VX.stage();
    gl.depthRange(0.5, 1);
    VX.draw(0);
    gl.depthRange(0, 0.5);
  } else {
    W.draw();
    W.drawSky();
    VX.draw(0);
  }
  W.drawBeams(dt);
  Props.drawGlass();
  E.drawParticles();
  m.drawGlass();
  if (G.mate) G.mate.drawGlass();
  for (const a of G.cast) a.drawGlass();
  VX.draw(1);
  W.drawGlassy();
  VX.draw(2);
  if (ST) gl.depthRange(0, 1);
  Hand.step();
};
const Gov = { a: 0, n: 0, step(ms) {
  Gov.a += ms;
  if (++Gov.n < 45) return;
  const m = Gov.a / Gov.n;
  Gov.a = Gov.n = 0;
  if (m > 27) {
    if (E.q > 0.56) E.q *= 0.85;
    else if (E.shadows !== false) E.shadows = false;
    Gov.lo = 6;
  } else if (m < 17.6 && E.q < 1 && !(Gov.lo-- > 0)) E.q = Math.min(1, E.q * 1.07);
} };
let last = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const ms = now - last;
  last = now;
  if (document.hidden || G.frozen) return;
  const dt = Math.min(ms / 1e3, 0.05);
  if (ms < 200) Gov.step(ms);
  Play.tick(Math.min(ms / 1e3, 2));
  const n = G.ff ? 10 : 1;
  for (let i = 0; i < n; i++) G.sim(dt * G.ts);
  if (!G.cover) G.render(dt);
}
const UI = {
  banner(t, s = 1.3) {
    const b = $("ban");
    b.innerHTML = "";
    const e = el("i", "bn");
    e.dataset.t = t;
    e.append(el("span", "", t));
    if (t.length > 6) e.style.fontSize = "calc(7.4*var(--u))";
    b.append(e);
    setTimeout(() => {
      e.classList.add("out");
      setTimeout(() => e.remove(), 340);
    }, G.ff ? 0 : s * 1e3);
  },
  // 玩好一个小游戏：一道星光从英雄手里飞出去，打掉怪兽一格血
  async star() {
    const w = el("div", "fstar");
    w.append(starSvg());
    const p = E.project(G.hero.at("wrR", 0, -0.2, 0.2)), f = Fl.add(w, { x: p[0] / E.w, y: p[1] / E.h, s: 0.3, bx: 0, by: 0 }), e = $("fbar").children[Math.max(0, Fight.mh - 1)];
    Snd.play("magic", 0.4, 1.4);
    await G.tween(0.25, (k) => {
      f.s = 0.3 + 0.9 * k;
      f.r = (1 - k) * 4;
    }, "back");
    await Fl.to(f, () => ctr(e), 0.4, 0.5, 0.04);
    f.dead = 1;
    Snd.play("ok", 0.8, 1.1);
    Snd.play("cheer2", 0.28, rand(0.95, 1.08));
    G.mon.bump(3);
    G.mon.say("hurt", 0.6);
    await Fight.hit(1);
  },
  white(a = 1, t = 0.5) {
    if (E.soft) {
      a *= 0.3;
      t *= 1.4;
    }
    const w = $("white");
    w.style.transition = "none";
    w.style.opacity = a;
    void w.offsetWidth;
    w.style.transition = "opacity ".concat(t, "s");
    w.style.opacity = 0;
  },
  hud(on) {
    $("fh").classList.toggle("off", !on);
    document.body.classList.toggle("dl", !!on);
  },
  bars(on) {
    document.body.classList.toggle("bars", on);
  },
  skip(on) {
    $("skip").hidden = !on;
    if (!on) G.ff = false;
  }
};
{
  const S = new Map([["punch", "ha ya"], ["spin", "hei"], ["jabR", "ha hei"], ["jabL", "hei he"], ["jabK", "ho ya"], ["upper", "yaa"], ["push", "haa ya"], ["cast", "ya hei"], ["power", "haa"], ["kick", "ya ha"], ["shove", "yaa"], ["dash", "yaa"], ["land", "ho"], ["leap", "ya"], ["grow", "haa"], ["cheer", "ya"], ["brace", "he"]].map(([k, v]) => [HA[k], v.split(" ")])), play = Hero.prototype.play;
  let t0 = 0;
  Hero.prototype.play = function(c, o) {
    const L = S.get(c), t = performance.now();
    if (L && t - t0 > 240 && G.live()) {
      t0 = t;
      Snd.play("h_" + pick(L), 0.85, rand(0.96, 1.06));
    }
    return play.call(this, c, o);
  };
}
const GROUPS = [["shin", "shcuff", "shring", "foot", "toe", "sole", "knee"], ["belt", "buckle", "bstar", "plates"], ["chest", "comet", "chstar", "pack", "packg", "key", "orb", "flame", "scarf"], ["pad", "padrim"], ["gaunt", "cuff", "gring", "gfin", "fist"], ["helm", "visor", "frame", "chin", "sfin", "ear", "earstar"]];
const FLYFROM = [[0.9, -0.8, 1.6], [0, -0.2, 2.4], [0, 0.4, 2.6], [1.8, 0.9, 0.3], [2, -0.3, 0.9], [0, 2.4, 0.8]];
Hero.prototype.draw = function(u) {
  const A = this.asm;
  if (!A) return Actor.prototype.draw.call(this, u);
  if (!this.vis) return;
  Actor.prototype.draw.call(this, u);
  if (u === E.depth) return;
  const S = this.S, F = this.F, T = this.mm;
  A.forEach((k, g) => {
    if (k <= 0 || k >= 1) return;
    const q = 1 - k, f = FLYFROM[g];
    for (const p of this.m.parts) {
      if (!GROUPS[g].includes(p.n)) continue;
      for (let m = 0; m < (p.jm >= 0 ? 2 : 1); m++) {
        const w = this.w[m ? p.jm : p.j];
        M4.trs(S, (m ? -1 : 1) * f[0] * q, f[1] * q, f[2] * q, q * 2.6, (m ? -1 : 1) * q * 3.4, 0, 1 + q * 0.5, 1 + q * 0.5, 1 + q * 0.5);
        M4.mul(F, w, S);
        for (let i = 0; i < 16; i++) T[i] = m && i < 4 ? -F[i] : F[i];
        const o = this.opts(p);
        o.flash = [1, 0.85, 0.5, q * 0.35];
        E.drawPart(u, p, T, o);
      }
    }
  });
};
G.setAsm = (a) => {
  const h = G.hero;
  h.asm = a;
  h.fx = {};
  if (!a) return;
  const body = Math.min(...a);
  for (const p of h.m.parts) h.fx[p.n] = { x: 0, y: 0, z: 0, s: 1, f: 0 };
  for (const n of ["neck", "tbody", "pelvis", "uarm", "thigh"]) h.fx[n].f = 1 - body;
  GROUPS.forEach((L, g) => {
    for (const n of L) if (h.fx[n]) h.fx[n].f = a[g] >= 1 ? h.gf[g] : 1;
  });
};
G.transform = async (up) => {
  if (!up) await Promise.race([Suit.sync(), new Promise((r) => setTimeout(r, 4e3))]);
  const fresh = up || Suit.k && !Suit.seen(Suit.k);
  const h = G.hero, m = G.mon, tall = up || Suit.k ? 1 : 0;
  W.theme("dusk");
  UI.bars(true);
  UI.hud(false);
  m.vis = false;
  h.vis = true;
  h.pos = [0, 0, 0];
  h.ry = 0;
  h.scale = 1;
  h.ready = 0;
  h.gf = [1, 1, 1, 1, 1, 1];
  h.scarfOn = false;
  h.ft.open = 0;
  h.face.open = 0;
  h.ft.smile = 0;
  h.ft.angry = 0.3;
  h.wind = 1.6;
  const a = [0, 0, 0, 0, 0, 0];
  if (up) {
    h.scarfOn = true;
    h.ft.open = h.face.open = 1;
    h.ft.smile = 1;
    h.gf = [0, 0, 0, 0, 0, 0];
    G.setAsm(null);
    G.night = E.env.night = 0.6;
    G.dim = E.env.dim = 0.7;
    G.each = null;
    Cam.to({ eye: [1.6, 1.5, 7.2], tgt: [0, 2, 0], fov: 0.7, shift: 0 }, 0);
    h.play(HA.cheer);
    Snd.play("yay", 0.8);
    FX.stars([0, 1.9, 0.6], 14, { v: 5 });
    await G.wait(0.9);
    Snd.play("charge", 0.7, 1.3);
    h.play(HA.tpose, { hold: true });
    const glow = [1, 1, 1, 1, 1, 1];
    G.setAsm(glow);
    await G.tween(0.75, (k) => {
      h.gf = h.gf.map(() => k);
      G.setAsm(glow);
      h.charge = k * 0.8;
    });
    h.charge = 0;
    FX.flash([0, 1.8, 0.4], 5);
    Snd.play("big", 0.5, 1.3);
    await Suit.wear(up);
    h.scarfOn = false;
    h.gf = [1, 1, 1, 1, 1, 1];
    h.ft.open = h.face.open = 0;
    h.ft.smile = 0;
  }
  G.setAsm(a);
  h.play(HA.tpose, { hold: true });
  G.night = 0.85;
  E.env.night = 0.85;
  G.dim = E.env.dim = 0.34;
  Snd.play("trans", 0.9);
  Snd.music("battle");
  const rays = W.beam([0, 1.8, -1.6], 9, 9, [1, 0.62, 0.25], 1, { a: 0 }), col = W.beam([0, 0, -0.3], 1.9, 13, [1, 0.7, 0.3], 0, { a: 0 }), lines = W.beam([0, 0, 0], 1, 1, [1, 0.75, 0.5], 2, { a: 0 });
  G.tween(0.5, (k) => {
    rays.a = k * 0.42;
    col.a = k * 0.3;
  });
  FX.ground(0, 0, [1, 0.7, 0.3], 9, 1.4, 2.2);
  UI.white(1, 0.7);
  G.each = (dt) => {
    if (Math.random() < 0.7) E.spawn({ p: [rand(-1.6, 1.6), rand(0, 0.4), rand(-1.2, 1.2)], v: [0, rand(1.5, 4.5), 0], img: pick([0, 1]), s: rand(0.03, 0.1), life: rand(0.7, 1.4), c: [1, 0.85, 0.5], vr: 3 });
    E.env.pl = [0, 1.4, 1.6, 0.12];
    E.env.plc = [0.7, 0.45, 0.25];
  };
  await Cam.to({ eye: [-3.6, 0.7, 6.4], tgt: [0, 1.45 + 0.35 * tall, 0], fov: 0.62 + 0.1 * tall, shift: 0 }, 0);
  Cam.to({ eye: [2.2, 1.1, 6.6], tgt: [0, 1.6 + 0.3 * tall, 0], fov: 0.6 + 0.1 * tall }, 2, "lin");
  await G.wait(0.65);
  for (let g = 0; g < 6; g++) {
    if (g === 1) ;
    if (g === 3) Cam.to({ eye: [-1.6, 1.9, 5.6], tgt: [0, 1.85 + 0.25 * tall, 0], fov: 0.6 + 0.1 * tall }, 1.1, "io");
    if (g === 5) Cam.to({ eye: [0.5, 2.45, 4 + 0.5 * tall], tgt: [0, 2.35 + 0.35 * tall, 0], fov: 0.6 + 0.12 * tall }, 0.7, "io");
    G.tween(0.42, (k) => {
      a[g] = Math.min(k, 0.999);
      G.setAsm(a);
    }, "in").then(() => {
      a[g] = 1;
      G.setAsm(a);
      Snd.play("clank", 0.9, 1 + g * 0.05);
      Cam.shake(0.28);
      const J = [["anL", "anR"], ["hips"], ["chest"], ["shL", "shR"], ["wrL", "wrR"], ["head"]][g];
      for (const j of J) {
        const p = h.at(j, 0, g === 5 ? 0.5 : g === 2 ? 0.4 : 0, 0.3);
        FX.flash(p, 0.8);
        FX.sparks(p, 12, { v1: 4 });
      }
      G.tween(0.35, (k) => {
        h.gf[g] = 1 - k;
        G.setAsm(a);
      });
      if (g === 2) h.scarfOn = true;
    });
    await G.wait(g === 4 ? 0.5 : 0.4);
  }
  await G.wait(0.5);
  h.ft.open = 1;
  FX.flash(h.at("head", 0, 0.5, 0.7), 2.2, [1, 0.9, 0.5], 0.4);
  Snd.play("magic", 0.5);
  await G.wait(0.5);
  h.asm = null;
  h.fx = {};
  G.each = null;
  E.env.plc = [0, 0, 0];
  h.play(HA.hero, { hold: true });
  Cam.to({ eye: [-1.1, 0.75, 6.6], tgt: [0, 1.95 + 0.45 * tall, 0], fov: 0.62 + 0.16 * tall }, 0.45, "out");
  lines.a = 0.55;
  FX.flash([0, 1.9, -0.4], 5);
  FX.ring([0, 1.8, 0.5], 6);
  FX.stars([0, 1.9, 0.5], 26, { v: 7, s: 1.4 });
  FX.ground(0, 0, [1, 0.75, 0.35], 10, 1, 2.6);
  Cam.shake(0.9);
  G.dim = 0.6;
  Snd.play("big", 0.7);
  if (fresh) {
    const k = Suit.k;
    $("ban").classList.add("low");
    UI.banner("".concat(Rank.N[k], "！"), 2.6);
    FX.confetti(36);
    Snd.play("yay", 0.6);
    await say("sh_r" + k, { min: 2, show: false });
    Suit.mark(k);
    await G.wait(0.7);
    $("ban").classList.remove("low");
  } else {
    UI.banner("星甲侠 登场！", 1.7);
    await say("hero", { min: 1.4 });
    await G.wait(0.5);
  }
  G.tween(0.5, (k) => {
    rays.a = 0.42 * (1 - k);
    col.a = 0.3 * (1 - k);
    lines.a = 0.55 * (1 - k);
  }).then(() => {
    rays.dead = col.dead = lines.dead = 1;
  });
  h.ready = 1;
  h.wind = 1;
  G.dim = 1;
};
const landHero = async () => {
  const h = G.hero, m = G.mon;
  Cam.to({ eye: [-1.2, 1.3, 9.4], tgt: [-1.5, 1.75, 0], fov: 0.62, shift: 0 }, 0.45, "out");
  h.vis = true;
  for (const R of h.rib) for (let i = 0; i < 10; i++) {
    R.p[i] = [h.pos[0], 11 + i * 0.1, 0];
    R.q[i] = R.p[i].slice();
  }
  h.scarfOn = true;
  m.gt = [-0.5, 0.3];
  Snd.play("beam", 0.8, 0.8);
  await new Promise((ok) => h.play(HA.land, { at: [[0.42, () => {
    Snd.play("big", 0.6, 1.2);
    Cam.shake(1.2);
    FX.ground(h.pos[0], 0, [1, 0.75, 0.4], 7, 0.9, 2.2);
    FX.puff([h.pos[0], 0.05, 0.2], 20, { v: 4.5, s: 1.3 });
    FX.sparks([h.pos[0], 0.1, 0.3], 26, { up: 3 });
    FX.light([h.pos[0], 0.6, 0.8], [2.4, 1.7, 0.9], 0.5);
    ok();
  }]] }));
  m.play(MA.shakeOff);
  await G.wait(0.8);
};
const SIGN0 = [["A", "en", 1], ["山", "zh"], ["5", "ma", 1], ["火", "zh"], ["b", "en", 1], ["8", "ma", 1]];
const ENTER = {
  async wala(m) {
    SIGN0.forEach((s, i) => {
      W.setSign(i, s[0], SIGNC[s[1]], s[2]);
      W.signs[i].on = 1;
    });
    m.gl_.forEach((g) => g.on = 0);
    m.pos = [9.2, 0, 0.2];
    m.ry = -1.35;
    Cam.to({ eye: [0.8, 1.5, 9.8], tgt: [3.7, 1.7, 0], fov: 0.58, shift: 0 }, 0);
    Cam.to({ eye: [0.4, 1.7, 9.2], tgt: [2.4, 1.75, 0], fov: 0.6 }, 2.2, "io");
    m.play(MA.walk, { loop: true, dur: 1.0134 });
    let st = 0;
    const off = G.on(() => {
      const p = Math.floor(m.act ? m.act.t * 6.2 / Math.PI : 0);
      if (p !== st) {
        st = p;
        thump(0.45, m.pos[0], 0.7);
      }
    });
    await G.tween(2.1, (k) => {
      m.pos[0] = lerp(9.2, MX, k);
      m.ry = lerp(-1.35, -0.72, smooth(0.6, 1, k));
    }, "lin");
    off();
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_wala"));
    Cam.to({ eye: [-0.6, 2.2, 10.4], tgt: [0.3, 2.1, -0.5], fov: 0.6 }, 0.8);
    m.mt = 1;
    m.play((t) => ({ idle: 0.3, body: [-0.12 + Math.sin(t * 30) * 0.01, 0, 0], shL: [-1.2, 0, 0.9], shR: [-1.2, 0, -0.9], sx: 1 + Math.min(t, 1.6) * 0.05 }), { dur: 2 });
    await G.wait(0.4);
    const im = ["A", "山", "5", "火", "b", "8"].map((c) => 16 + GLYPHS.indexOf(c));
    for (let i = 0; i < 6; i++) {
      const s = W.signs[i];
      s.target = 0;
      s.on = 0;
      const f = [s.p[0], s.p[1], s.p[2] + 0.3];
      FX.flash(f, 1.4, [0.8, 0.6, 1]);
      Snd.play("fly", 0.5, 0.9 + i * 0.07);
      FX.glyphTo(f, m.at("head", 0, 0.1, 1.2), im[i], 0.7, () => {
        Snd.play("chomp", 0.7, 1 + i * 0.06);
        m.bump(1.2);
        m.gl_[i * 2].on = 1;
        m.gl_[i * 2 + 1].on = 1;
      }, 0.34);
      if (i === 1) {
        W.waves[6] = [0, 0, -5, 0];
        G.pow = 0;
      }
      await G.wait(0.15);
    }
    await G.wait(0.8);
    m.gl_.forEach((g) => g.on = 1);
    m.mt = 0;
    m.glow = 1;
    m.bump(3);
    m.play(MA.jump);
    m.say("laugh", 0.8);
    await v;
  },
  async dong(m) {
    m.pos = [9.4, 0, 0.2];
    m.ry = -1.3;
    Cam.to({ eye: [1.6, 1.2, 9.6], tgt: [4.2, 1.7, 0], fov: 0.6, shift: 0 }, 0);
    Cam.to({ eye: [0.2, 1.7, 10], tgt: [2.2, 1.8, 0], fov: 0.6 }, 2.2);
    m.play(WALK.dong, { loop: true, dur: 10 });
    let b = 0;
    const off = G.on(() => {
      const p = Math.floor((m.act ? m.act.t : 0) * 2);
      if (p !== b) {
        b = p;
        Snd.play("bounce", 0.9, 0.8);
        Snd.play("step", 0.6, 1.3);
        Cam.shake(0.35);
        for (let i = 0; i < 10; i++) E.spawn({ p: [m.pos[0] + rand(-0.6, 0.6), 0.1, 0.4], v: [rand(-1.5, 1.5), rand(1, 2.6), rand(0, 1)], g: 5, img: 11, s: rand(0.05, 0.11), life: rand(0.5, 1), c: [0.85, 0.95, 1], add: 0.3, vr: 4 });
      }
    });
    await G.tween(2.4, (k) => {
      m.pos[0] = lerp(9.4, MX, k);
      m.ry = lerp(-1.3, -0.72, smooth(0.6, 1, k));
    }, "lin");
    off();
    m.stop();
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_dong"));
    m.play(MA.blow, { at: [[0.3, () => {
      m.mt = 1;
    }], [1.3, () => {
      m.mt = 0;
    }]] });
    Snd.play("wind", 0.8);
    Cam.to({ eye: [-0.8, 2, 11.2], tgt: [0, 2.1, 0], fov: 0.6 }, 1);
    await G.wait(0.35);
    await G.tween(1.3, () => {
      for (let i = 0; i < 5; i++) E.spawn({ p: m.sp.mouth(m).map((q) => q + rand(-0.2, 0.2)), v: [rand(-14, -6), rand(-1, 3.5), rand(-2, 3)], img: pick([11, 11, 4]), s: rand(0.06, 0.18), s2: rand(0.12, 0.3), life: rand(0.8, 1.4), c: [0.88, 0.96, 1], a: 0.85, add: 0.2, vr: 4 });
    }, "lin");
    Snd.play("freeze", 0.7);
    m.play(MA.jump);
    m.say("laugh", 0.8);
    await v;
  },
  async hong(m) {
    m.pos = [MX, 13, 0];
    m.ry = -0.72;
    Cam.to({ eye: [0.3, 1, 10.2], tgt: [2.4, 3.4, 0], fov: 0.64, shift: 0 }, 0);
    Snd.play("meteor", 1, 0.6);
    E.spawn({ p: [MX, 0.05, 0.3], img: 0, s: 0.4, s2: 1.8, life: 0.9, c: [0.1, 0.02, 0.05], add: 0, a: 0.8, fade: () => 1 });
    const off = G.on(() => {
      if (m.pos[1] > 0.1) for (let i = 0; i < 4; i++) E.spawn({ p: [MX + rand(-0.8, 0.8), m.pos[1] + rand(1, 3.6), rand(-0.5, 0.5)], v: [0, 3, 0], img: 9, s: rand(0.2, 0.5), s2: 0.05, life: 0.5, c: pick([[1, 0.5, 0.1], [1, 0.75, 0.3]]), add: 0.8 });
    });
    await G.tween(0.85, (k) => {
      m.pos[1] = 13 * (1 - k);
    }, "in");
    off();
    thump(1.9, MX);
    Snd.play("big", 0.8, 0.8);
    m.bump(-7);
    FX.ground(MX, 0, [1, 0.45, 0.15], 10, 1.2, 2.6);
    FX.sparks([MX, 0.2, 0.5], 40, { up: 4 });
    shards([MX, 0.4, 0.8], 24, [[0.4, 0.3, 0.4], [1, 0.5, 0.15]]);
    Cam.to({ eye: [0.3, 1.6, 10.2], tgt: [2, 1.9, 0], fov: 0.6 }, 0.6);
    await G.wait(0.8);
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_hong"));
    m.play(MA.roar, { at: [[0.3, () => {
      m.mt = 1;
      m.erupt = 1;
      Cam.shake(1.1);
      Snd.play("flame", 1);
    }], [1.6, () => {
      m.mt = 0;
      m.erupt = 0;
    }]] });
    for (let i = 0; i < 6; i++) {
      await G.wait(0.22);
      const a = m.sp.top(m);
      E.spawn({ p: [...a], v: [rand(-3, 1.4), rand(5, 8), rand(-1, 2)], g: 9, img: 9, s: rand(0.25, 0.4), life: 1.8, c: [1, 0.55, 0.15], add: 0.8, fade: () => 1, floor: 0.1 });
    }
    await G.wait(0.5);
    m.play(MA.jump);
    G.wait(0.65).then(() => thump(1.1, MX));
    m.say("laugh", 0.8);
    await v;
  },
  async bobo(m) {
    m.pos = [6.5, 6.5, -5];
    m.ry = -0.5;
    m.flap = 1.6;
    Cam.to({ eye: [0, 1.6, 11.4], tgt: [2, 4, 0], fov: 0.62, shift: 0 }, 0);
    Cam.to({ eye: [-0.2, 1.8, 10.8], tgt: [1.4, 2.1, 0], fov: 0.62 }, 3.2);
    Snd.play("blub", 0.9, 0.8);
    Snd.play("wind", 0.4, 1.3);
    const off = G.on(() => {
      if (Math.random() < 0.5) E.spawn({ p: [m.pos[0] + rand(-1.4, 1.4), m.pos[1] + rand(0, 3), m.pos[2] + rand(-1, 1)], v: [rand(-0.6, 0.6), rand(0.4, 1.4), rand(-0.2, 0.6)], img: 3, s: rand(0.07, 0.24), life: rand(1, 2.2), c: pick([[0.8, 0.95, 1], [1, 0.8, 1]]), a: 0.9, add: 0.3 });
    });
    await G.tween(3, (k) => {
      const a = k * 5;
      m.pos = [lerp(6.5, MX, k) - Math.sin(a) * 2.4 * (1 - k), lerp(6.5, 0, ease.io(k)), lerp(-5, 0, k)];
      m.r.rz = Math.sin(a * 1.6) * 0.22 * (1 - k);
      m.ry = lerp(-0.5, -0.72, k);
    }, "lin");
    m.r.rz = 0;
    m.flap = 1;
    m.say("call", 1.1);
    const v = G.wait(1.15).then(() => say("i_bobo"));
    m.play(MA.roar, { at: [[0.3, () => {
      m.mt = 1;
    }], [1.4, () => {
      m.mt = 0;
    }]] });
    await G.wait(0.4);
    await G.tween(1.1, () => {
      for (let i = 0; i < 2; i++) E.spawn({ p: m.sp.mouth(m), v: [rand(-5, -1), rand(-0.6, 2.2), rand(0, 2)], img: 3, s: rand(0.12, 0.34), life: rand(1.4, 2.6), c: pick([[0.8, 0.95, 1], [1, 0.8, 1], [0.8, 1, 0.9]]), a: 0.9, add: 0.3, drag: 0.7 });
    }, "lin");
    off();
    m.play(MA.jump);
    m.say("laugh", 0.8);
    await v;
  }
};
G.swipe = () => new Promise((done) => {
  const box = $("swipe");
  box.className = "full";
  box.querySelector("p").textContent = "用手指划出流星！";
  const cv = $("trail"), x = cv.getContext("2d"), m = box.querySelector(".m"), hand = box.querySelector(".h"), h = G.hero;
  m.innerHTML = "";
  const st = [0, 1, 2].map(() => {
    const s = starSvg();
    const w = el("span");
    w.append(s);
    m.append(w);
    return w;
  });
  box.hidden = cv.hidden = false;
  const fit = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
  };
  fit();
  let P = [], down = false, dist = 0, n = 0, over = false, idle = 0;
  const finish = () => {
    if (over) return;
    over = true;
    G.each = null;
    setTimeout(() => {
      box.hidden = cv.hidden = true;
    }, 60);
    box.onpointerdown = box.onpointermove = box.onpointerup = box.onpointercancel = null;
    done();
  };
  const score = () => {
    if (over || n >= 3) return;
    st[n].classList.add("on");
    n++;
    Snd.play("meteor", 0.9, 1 + n * 0.12);
    Snd.play("ok", 0.35, 1 + n * 0.1);
    Cam.shake(0.35);
    h.charge = 0.5 + n * 0.25;
    hand.style.display = "none";
    for (let i = 0; i < 9; i++) {
      const a = rand(6.28), f = [h.pos[0] + rand(-6, 7), rand(5, 7.5), rand(-3, 2)], t = [h.pos[0] + Math.cos(a) * rand(0.8, 1.5), rand(1, 3.6), Math.sin(a) * 1];
      const d = rand(0.4, 0.75);
      E.spawn({ p: [...f], life: d + 2.2, s: rand(0.12, 0.26), img: 2, add: 0, c: pick([[1, 0.85, 0.3], [1, 0.65, 0.3], [0.6, 0.95, 1]]), vr: 6, fade: (k) => k > 0.85 ? (1 - k) / 0.15 : 1, fn: (q) => {
        const k = Math.min(1, q.t / d);
        if (k < 1) {
          for (let j = 0; j < 3; j++) q.p[j] = lerp(f[j], t[j], ease.out(k));
          if (Math.random() < 0.8) E.spawn({ p: [...q.p], img: 0, s: 0.14, s2: 0.02, life: 0.3, c: [1, 0.8, 0.4] });
        } else {
          const w = a + q.t * 3;
          q.p[0] = h.pos[0] + Math.cos(w) * 1.3;
          q.p[2] = Math.sin(w) * 1;
        }
      } });
    }
    if (n >= 3) {
      UI.white(0.5, 0.4);
      setTimeout(finish, 420);
    }
  };
  const add = (v) => {
    const t = performance.now();
    P.push({ x: v.clientX, y: v.clientY, t });
  };
  box.onpointerdown = (v) => {
    Snd.init();
    down = true;
    dist = 0;
    P.push(null);
    add(v);
  };
  box.onpointermove = (v) => {
    if (!down) return;
    const l = P[P.length - 1];
    if (l) {
      const d = Math.hypot(v.clientX - l.x, v.clientY - l.y);
      if (d < 5) return;
      dist += d;
    }
    add(v);
    if (dist > Math.min(innerWidth, innerHeight) * 0.3) {
      dist = -1e9;
      score();
    }
  };
  box.onpointerup = box.onpointercancel = () => {
    if (down && dist >= 0) score();
    down = false;
  };
  G.each = (dt) => {
    idle += dt;
    if (n === 0 && idle > 9) {
      idle = -3;
      Voice.say("f_star");
    }
    const t = performance.now();
    P = P.filter((p) => !p || t - p.t < 460);
    if (cv.width !== innerWidth || cv.height !== innerHeight) fit();
    x.clearRect(0, 0, cv.width, cv.height);
    x.globalCompositeOperation = "lighter";
    const U = Math.min(innerWidth, innerHeight);
    const runs = [];
    let cur = [];
    for (const p of P) {
      if (p) cur.push(p);
      else {
        runs.push(cur);
        cur = [];
      }
    }
    runs.push(cur);
    for (const R of runs) {
      if (R.length < 2) continue;
      for (const [w, c] of [[0.05, "rgba(255,110,20,.42)"], [0.03, "rgba(255,190,70,.75)"], [0.012, "rgba(255,255,240,1)"]]) {
        const L = [], N = [];
        for (let i = 0; i < R.length; i++) {
          const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l, k = U * w * Math.max(0, 1 - (t - R[i].t) / 460) * Math.min(1, (R.length - i) / 2 + 0.5);
          L.push([R[i].x + nx * k, R[i].y + ny * k]);
          N.push([R[i].x - nx * k, R[i].y - ny * k]);
        }
        x.fillStyle = c;
        x.beginPath();
        L.concat(N.reverse()).forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]));
        x.closePath();
        x.fill();
      }
      const h0 = R[R.length - 1];
      if (down) {
        const g = x.createRadialGradient(h0.x, h0.y, 0, h0.x, h0.y, U * 0.11);
        g.addColorStop(0, "rgba(255,255,230,1)");
        g.addColorStop(0.25, "rgba(255,205,90,.7)");
        g.addColorStop(1, "rgba(255,140,30,0)");
        x.fillStyle = g;
        x.fillRect(h0.x - U * 0.11, h0.y - U * 0.11, U * 0.22, U * 0.22);
      }
    }
  };
});
G.circles = () => new Promise((done) => {
  const box = $("swipe");
  box.className = "full wind";
  box.querySelector("p").textContent = "用手指画圈圈！";
  const cv = $("trail"), x = cv.getContext("2d"), m = box.querySelector(".m");
  m.innerHTML = "";
  const st = [0, 1, 2].map(() => {
    const w = el("span");
    w.append(starSvg());
    m.append(w);
    return w;
  });
  box.hidden = cv.hidden = false;
  box.querySelector(".h").style.display = "";
  let P = [], down = false, la = null, sum = 0, n = 0, over = false, idle = 0, tapn = 0;
  const t = { p: [-0.2, 0, 0.4], r: 0.05, h: 0.3, a: 0, c: [0.62, 0.9, 1] };
  W.torn.push(t);
  G.tor = t;
  const cx = () => innerWidth / 2, cy = () => innerHeight * 0.52, add = (v) => P.push({ x: v.clientX, y: v.clientY, t: performance.now() });
  const grow = (d) => {
    sum += d;
    const want = Math.min(3, sum / 6.6);
    while (n < Math.floor(want + 1e-3) && n < 3) {
      st[n].classList.add("on");
      n++;
      Snd.play("wind", 0.8, 0.8 + n * 0.2);
      Snd.play("ok", 0.4, 1 + n * 0.12);
      Cam.shake(0.3 + n * 0.1);
    }
    if (n >= 3 && !over) {
      over = true;
      G.each = null;
      setTimeout(() => {
        box.hidden = cv.hidden = true;
        box.onpointerdown = box.onpointermove = box.onpointerup = box.onpointercancel = null;
        done();
      }, G.ff ? 0 : 300);
    }
  };
  box.onpointerdown = (v) => {
    Snd.init();
    down = true;
    la = null;
    P.push(null);
    add(v);
    idle = 0;
  };
  box.onpointermove = (v) => {
    if (!down) return;
    add(v);
    box.querySelector(".h").style.display = "none";
    const dx = v.clientX - cx(), dy = v.clientY - cy();
    if (Math.hypot(dx, dy) < 18) return;
    const a = Math.atan2(dy, dx);
    if (la !== null) {
      let d = a - la;
      if (d > Math.PI) d -= 2 * Math.PI;
      if (d < -Math.PI) d += 2 * Math.PI;
      grow(Math.min(0.6, Math.abs(d)));
    }
    la = a;
  };
  box.onpointerup = box.onpointercancel = () => {
    if (down && ++tapn) grow(0.5);
    down = false;
  };
  G.each = (dt) => {
    idle += dt;
    if (idle > 9 && n < 3) {
      idle = -4;
      Voice.say("f_wind");
    }
    const k = Math.min(1, sum / 19.8);
    t.r = damp(t.r, 0.15 + k * 1.05, 6, dt);
    t.h = damp(t.h, 0.5 + k * 4.2, 6, dt);
    t.a = damp(t.a, 0.25 + k * 0.75, 6, dt);
    if (Math.random() < k) E.spawn({ p: [t.p[0] + rand(-3, 3), rand(0, 0.6), t.p[2] + rand(-1, 1)], v: [rand(-1, 1), rand(1, 3), 0], img: pick([15, 1, 4]), s: rand(0.06, 0.14), life: 0.8, c: [0.85, 0.97, 1], add: 0, vr: 6 });
    const now = performance.now();
    P = P.filter((p) => !p || now - p.t < 520);
    if (cv.width !== innerWidth || cv.height !== innerHeight) {
      cv.width = innerWidth;
      cv.height = innerHeight;
    }
    x.clearRect(0, 0, cv.width, cv.height);
    x.lineCap = "round";
    const U = Math.min(innerWidth, innerHeight);
    for (const [w, c] of [[0.075, "rgba(80,190,255,.30)"], [0.04, "rgba(150,230,255,.6)"], [0.014, "rgba(255,255,255,.95)"]]) {
      x.strokeStyle = c;
      for (let i = 1; i < P.length; i++) {
        const a = P[i - 1], b = P[i];
        if (!a || !b) continue;
        x.lineWidth = U * w * Math.max(0, 1 - (now - b.t) / 520);
        x.beginPath();
        x.moveTo(a.x, a.y);
        x.lineTo(b.x, b.y);
        x.stroke();
      }
    }
  };
});
const FIN = {
  /* 流星拳：划出流星，从天上冲下来 */
  async star() {
    const h = G.hero, m = G.mon;
    h.play(HA.power, { hold: true });
    G.dim = 0.5;
    Snd.play("charge", 0.9, 0.7);
    FX.ground(h.pos[0], 0, [1, 0.7, 0.3], 5, 0.9, 2.4);
    const col = W.beam([h.pos[0], 0, -0.2], 1.7, 11, [1, 0.66, 0.26], 0, { a: 0 }), rays = W.beam([h.pos[0], 1.9, -1.2], 5.5, 1, [1, 0.6, 0.25], 1, { a: 0 });
    G.tween(0.6, (k) => {
      col.a = k * 0.42;
      rays.a = k * 0.42;
      h.charge = k * 0.5;
    });
    Cam.to({ eye: [-2.1, 1.1, 7.8], tgt: [-1.9, 1.95, 0], fov: 0.62, shift: 0 }, 0.8, "out");
    say("f_star");
    await G.swipe();
    UI.bars(true);
    h.charge = 1;
    Snd.play("trans", 0.8, 1.25);
    await h.play([...HA.leap.slice(0, 3)], { hold: true, at: [[0.2, () => {
      Snd.play("swish", 1, 0.7);
      FX.puff([h.pos[0], 0.05, 0.1], 16, { v: 4 });
      FX.ground(h.pos[0], 0, [1, 0.8, 0.4], 6, 0.7, 2);
      Cam.to({ eye: [-3.3, 1, 7.4], tgt: [-2.4, 4.3, 0], fov: 0.68 }, 0.55, "out");
    }]] });
    col.dead = 1;
    rays.p = [h.pos[0] + 0.5, 5, -1.4];
    rays.w = 7;
    rays.a = 0.6;
    const lines = W.beam([0, 0, 0], 1, 1, [1, 0.8, 0.55], 2, { a: 0.5 });
    if (VX.ok) {
      const q = [h.pos[0] + h.r.x + 0.1, h.pos[1] + h.r.y + 2.2, -1];
      Object.assign(VX.st, { on: true, k: 1, al: 1, pal: "s", at: null, c: [-0.25, 0.28], t: 0, v: 1.3 });
      Sup.light("s", true);
      lines.a = 0;
      Snd.play("supch", 0.8, 1.25);
      VX.add("rays", { p: q, s: 2.4, s2: 6.4, life: 0.62, pal: "s", z: -0.6, rot: 0.3, vr: 0.8, glow: 1.2 });
      VX.add("circle", { p: q, s: 1.2, s2: 4.6, life: 0.62, pal: "s", z: -0.5, vr: 1.6 });
      VX.add("wave", { p: q, s: 0.4, s2: 6.4, life: 0.5, pal: "s", z: 0.4 });
      VX.add("glint", { p: q, s: 1.4, s2: 5, life: 0.4, pal: "s", z: 1.2 });
      Sup.suck("s", () => q, 0.25, 40);
    }
    G.ts = 0.32;
    UI.banner("流星拳！", 1.1);
    const big = { a: 0 };
    G.each = () => {
      const p = [h.pos[0] + h.r.x + 0.1, h.pos[1] + h.r.y + 2.2, -1];
      E.immediate.push({ p, s: 1.9 * big.a, c: [1, 0.85, 0.35], a: 1, img: 2, add: 0, rot: G.time * 2 });
      E.immediate.push({ p, s: 4.2 * big.a, c: [1, 0.6, 0.25], a: 0.8 });
    };
    G.tween(0.3, (k) => {
      big.a = k;
    }, "back");
    Snd.play("magic", 0.8);
    say("f_star2", { extra: 1 });
    await G.wait(0.34);
    G.ts = 1;
    G.each = null;
    const a = [h.pos[0] + h.r.x, h.r.y], b = [m.pos[0] - 1.35, 0.75];
    h.play(HA.dive, { hold: true });
    rays.dead = 1;
    h.ry = 1.35;
    Cam.to({ eye: [0.6, 1.9, 10.2], tgt: [1, 2.1, 0], fov: 0.62 }, 0.34, "out");
    Snd.play("beam", 1, 0.7);
    Snd.play("meteor", 1, 0.7);
    if (VX.ok) {
      VX.st.at = [m.pos[0], 2.2, 0];
      const f = await Sup.fly({ p: h.at("wrR", 0, -0.3, 0), r: [0, 0, 0], s: 1 }, "s", (k) => {
        h.pos[0] = lerp(a[0], b[0], k) - h.r.x;
        h.pos[1] = lerp(a[1], b[1], k) - h.r.y;
        return h.at("wrR", 0, -0.3, 0);
      }, 0.46, { big: 1 });
      f.end();
    } else await G.tween(0.4, (k) => {
      h.pos[0] = lerp(a[0], b[0], k) - h.r.x;
      h.pos[1] = lerp(a[1], b[1], k) - h.r.y;
      const p = h.at("wrR", 0, -0.3, 0);
      for (let i = 0; i < 4; i++) E.spawn({ p: p.map((q) => q + rand(-0.25, 0.25)), v: [rand(-3, -1), rand(0.5, 2.5), rand(-0.5, 0.5)], img: pick([0, 1, 2, 5]), s: rand(0.1, 0.34), s2: 0.03, life: rand(0.3, 0.7), c: pick([[1, 0.85, 0.4], [1, 0.55, 0.2], [1, 1, 0.8]]), vr: 6 });
      E.immediate.push({ p, s: 1.8, c: [1, 0.75, 0.35], a: 1 });
      E.env.pl = [...p, 0.1];
      E.env.plc = [2.4, 1.6, 0.8];
    }, "in");
    lines.dead = 1;
    h.charge = 0;
    await G.knock();
  },
  /* 龙卷风：画圈圈，把怪兽卷上天 */
  async wind() {
    const h = G.hero, m = G.mon;
    G.dim = 0.7;
    h.play((t2) => ({ idle: 0.2, shL: [-1.5 + Math.sin(t2 * 9) * 0.5, 0, 0.5 + Math.cos(t2 * 9) * 0.4], shR: [-1.5 + Math.sin(t2 * 9 + 2) * 0.5, 0, -0.5 - Math.cos(t2 * 9 + 2) * 0.4], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], h: [0, -0.1, 0.1], chest: [0.1, Math.sin(t2 * 9) * 0.2, 0] }), { loop: true, dur: 1e4 });
    Cam.to({ eye: [-0.6, 1.8, 12.4], tgt: [0, 2.4, 0], fov: 0.6, shift: 0 }, 0.8, "out");
    say("f_wind");
    await G.circles();
    const t = G.tor;
    UI.bars(true);
    h.play(HA.push);
    UI.banner("超级龙卷风！", 1.2);
    say("f_wind2", { extra: 1 });
    Snd.play("wind", 1, 0.8);
    Snd.play("rumble", 0.8);
    m.lt = 0;
    m.mt = 1;
    await G.tween(0.7, (k) => {
      t.p[0] = lerp(-0.2, m.pos[0], k);
      t.r = 1.2 + 0.5 * k;
      t.h = 4.7 + k;
    }, "in");
    m.say("hurt", 1);
    Cam.shake(0.9);
    Cam.to({ eye: [-0.2, 1.5, 12.6], tgt: [1.6, 4, 0], fov: 0.66 }, 0.9);
    let n = 0;
    if (VX.ok) {
      Object.assign(VX.st, { on: true, k: 1, al: 0, pal: "a", at: [m.pos[0], 3, 0], t: 0, v: 1 });
      G.tween(0.4, (k) => {
        if (VX.st.on) VX.st.al = 0.82 * k;
      });
      Sup.light("a", true);
      VX.add("circle", { flat: 1, p: [m.pos[0], 0.05, 0], s: 0.6, s2: 4.2, life: 2.5, pal: "a", vr: 3 });
      for (let i = 0; i < 7; i++) VX.rib({ life: 2.5, pal: "a", wet: 0, sd: i * 1.7, a: 1, k: 1.2, sp: 2.6, w: (u) => (0.2 + 0.26 * u) * Math.sin(u * Math.PI), f: (u, s) => {
        const y = u * 5.8, z = u * (3.2 + i % 3) + s * (7 + i % 2 * 2) + i * 0.9, r = 0.55 + 1.75 * u + i % 3 * 0.16;
        return [t.p[0] + Math.cos(z) * r, 0.12 + y, Math.sin(z) * r];
      }, fade: (k) => Math.min(1, k * 8) * Math.min(1, (1 - k) * 6) });
    }
    await G.tween(2.1, (k) => {
      m.pos[1] = 4.6 * smooth(0, 0.8, k);
      m.r.ry = k * 40;
      m.r.rz = Math.sin(k * 25) * 0.35;
      t.p[0] = m.pos[0] + Math.sin(k * 9) * 0.3;
      if (++n % 2) {
        const a = rand(6.28), y = rand(0.2, 5);
        E.spawn({ p: [t.p[0] + Math.cos(a) * 1.6, y, Math.sin(a) * 1.4], v: [-Math.sin(a) * 5, 2, Math.cos(a) * 5], img: pick([4, 15, 1, 2]), s: rand(0.07, 0.2), life: 0.7, c: pick([[0.9, 0.97, 1], [0.6, 0.85, 0.5], [1, 0.85, 0.4]]), add: 0, vr: 6 });
      }
      if (n % 14 === 0) Snd.play("swish", 0.6, 1.2 + k);
    }, "lin");
    G.tween(0.6, (k) => {
      t.a = 1 - k;
    }).then(() => {
      t.dead = 1;
    });
    m.r.ry = 0;
    m.r.rz = 0;
    Snd.play("meteor", 1, 0.8);
    Cam.to({ eye: [0.2, 2, 11], tgt: [1.6, 1.8, 0], fov: 0.6 }, 0.35, "in");
    await G.tween(0.42, (k) => {
      m.pos[1] = 4.6 * (1 - k);
      m.r.rz = k * 6.283;
    }, "in");
    m.pos[1] = 0;
    m.r.rz = 0;
    h.stop();
    await G.knock(true, "a");
  },
  /* 伙伴大冲锋：快点哨子，所有伙伴一起冲 */
  async pals() {
    const h = G.hero, m = G.mon;
    const add = shuffle(WORDS3.slice(0, 4)).filter((w2) => !G.pals.includes(w2));
    let L = Props.list.filter((q) => q.pal);
    while (L.length < 4) {
      const w2 = add.pop() || "dog", i = L.length, q = Props.add(w2, { p: [-8 - i, 0.76, FR[i % 5][1]], s: 0.8, r: [0, 0.9, 0], pal: 1, ph: i });
      moveTo(q, [FR[i % 5][0], 0.76, FR[i % 5][1]], 0.9, { h: 0.6 }).then(() => {
        q.idle = 1;
      });
      L.push(q);
    }
    h.play(HA.salute, { hold: true });
    Cam.to({ eye: [-1.6, 1.8, 11.6], tgt: [-1.4, 1.7, 0], fov: 0.62, shift: 0.16 }, 0.8, "out");
    say("f_pals");
    const b = el("button", "smash wh");
    b.append(picEl("whistle"));
    b.setAttribute("aria-label", "吹哨子");
    const bar = el("div", "tbar up"), fi = el("i");
    bar.append(fi);
    const w = el("div", "sw");
    w.append(b, bar);
    Tray.set(w);
    Hand.at(b, 1);
    let n = 0;
    fi.style.transform = "scaleX(0)";
    await new Promise((ok) => {
      tap(b, () => {
        if (n >= 8) return;
        n++;
        Hand.off();
        fi.style.transform = "scaleX(".concat(n / 8, ")");
        Snd.play("whistle", 0.8, 0.9 + n * 0.04);
        Snd.play("tick", 0.9, note(n - 1));
        popNum(n, h.at("head", 0, 1.4, 0.3));
        L.forEach((q, i) => G.wait(i * 0.04).then(() => {
          q.jv = 5;
          const y = q.p[1];
          moveTo(q, [q.p[0], y, q.p[2]], 0.22, { h: 0.5 });
        }));
        if (n === 8) G.wait(0.3).then(ok);
      });
    });
    Tray.off();
    UI.bars(true);
    UI.banner("伙伴大冲锋！", 1.2);
    say("f_pals2", { extra: 1 });
    h.play(HA.dash, { hold: true });
    Cam.to({ eye: [0.6, 1.6, 11.4], tgt: [1.4, 1.8, 0], fov: 0.62, shift: 0 }, 0.7);
    Snd.play("rumble", 1, 1.3);
    let hit = 0;
    L.forEach((q) => {
      q.idle = 0;
      q.pal = 0;
    });
    await Promise.all(L.map(async (q, i) => {
      await G.wait(i * 0.16);
      const z = (i % 3 - 1) * 0.9 + 0.4;
      await moveTo(q, [m.pos[0] - 1.6, 0.76, z], 0.55, { ez: "in", fn: () => {
        q.p[1] = 0.76 + Math.abs(Math.sin(G.time * 16 + i)) * 0.35;
        if (Math.random() < 0.5) FX.puff([q.p[0] - 0.5, 0.05, z], 1, { s: 0.7 });
      } });
      hit++;
      popNum(hit, [m.pos[0] - 0.6, 3.4 + hit % 2 * 0.5, 1]);
      hurt({ quiet: hit % 2, v: 0.8, clip: [[0, {}], [0.1, { x: 0.4, y: 0.4, rz: -0.2 }, "out"], [0.25, { x: 0.2 }]] });
      Snd.play({ cat: "meow", dog: "woof", pig: "oink", cow: "moo", duck: "quack", frog: "ribbit", bus: "honk", car: "honk" }[q.part] || "bounce", 0.9);
      await moveTo(q, [m.pos[0] - 2.2 - i % 2 * 0.8, 0.76, z + 0.7], 0.4, { h: 1.3, spin: 6.283 });
    }));
    await G.wait(0.2);
    Snd.play("whistle", 0.9);
    L.forEach((q) => {
      q.jv = -5;
    });
    await G.wait(0.25);
    await Promise.all(L.map((q, i) => moveTo(q, [m.pos[0] + (i - (L.length - 1) / 2) * 0.8, 4, 0.6], 0.45, { h: 1.2 })));
    await Promise.all(L.map((q, i) => moveTo(q, [m.pos[0] + (i - (L.length - 1) / 2) * 0.8, 1.9, 0.7], 0.16, { ez: "in" })));
    L.forEach((q, i) => {
      hop(q, [FR[i % 5][0], 0.76, FR[i % 5][1]], 2.2, 0.8).then(() => {
        q.idle = 1;
        q.pal = 1;
      });
    });
    h.act = null;
    h.pos[0] = HX;
    await G.knock(true);
  }
};
G.knock = async (up, e = "s") => {
  Fight.hit(99, { quiet: 1 });
  const h = G.hero, m = G.mon, p = m.sp.belly(m), vx = VX.ok;
  if (vx) {
    VX.add("glint", { p, s: 2.6, s2: 4, life: 0.12, pal: e, z: 2 });
    m.flash = [1, 0.95, 0.8, 0.95];
    VX.st.at = p;
    Sup.boom(e, 0.92);
    await Sup.stop(E.soft ? 0.09 : 0.16);
    VX.st.on = false;
    VX.st.k = 0;
    Sup.light(e, false);
    Sup.burst(p, e, 1.3);
    FX.stars(p, 26, { v: 8, s: 1.6 });
  } else {
    Cam.shake(1.6);
    FX.flash(p, 5.5);
    FX.ring(p, 6);
    FX.ring(p, 3.6, [1, 0.5, 0.3], 0.7);
    FX.sparks(p, 70, { v1: 12, s: 1.5 });
    FX.stars(p, 34, { v: 8, s: 1.6 });
    FX.puff([p[0], 0.1, p[2]], 22, { v: 5, s: 1.6 });
    FX.light(p, [5, 3.4, 1.7], 0.9);
  }
  m.flash = [1, 0.82, 0.55, 0.8];
  G.tween(0.3, (k) => {
    m.flash = [1, 0.82, 0.55, 0.8 * (1 - k)];
  });
  m.lt = 1;
  m.lot = 1;
  m.mt = 0.55;
  Snd.play("ko", 1);
  m.say("hurt", 1);
  Snd.play("cheer", 0.9, 1, 0.55);
  UI.white(0.8, 0.5);
  FX.ground(m.pos[0], 0, [1, 0.8, 0.5], 13, 1.4, 3);
  if (up) {
    m.bump(-7);
    m.play([[0, { sx: 1.5, sy: 0.45 }], [0.5, { sx: 1.45, sy: 0.5 }], [0.8, { sx: 0.9, sy: 1.15 }, "out"], [1.1, {}]]);
  } else m.play(MA.blown, { hold: true, at: [[1.05, () => {
    Snd.play("step", 1, 0.8);
    Cam.shake(1);
    FX.puff([m.pos[0] + 1, 0.05, 0.3], 16, { v: 4 });
  }]] });
  G.ts = 0.3;
  if (m.key === "wala") {
    G.tween(0.3, (k) => {
      m.cry = 1 - k;
    });
    m.left.forEach((g, i) => {
      g.on = 0;
      const s = W.signs[i % 6], q = m.sp.belly(m);
      G.wait(i * 0.05).then(() => FX.glyphTo(q, [s.p[0] + rand(-3, 3), rand(3, 6), s.p[2] + rand(-4, 0)], 16 + g.g, rand(1, 1.6), null, 0.28));
    });
    m.glow = 0;
  }
  await G.wait(0.26);
  G.ts = 1;
  W.waves[6] = [m.pos[0], 0, 0, 0, 70, 15];
  G.pow = 1;
  G.night = 1;
  G.dim = 1;
  Snd.play("sign", 0.8, 0.8, 0.1);
  h.pos = [-1.9, 0, 0.1];
  h.ry = 0.7;
  h.charge = 0;
  h.play(HA.land, { at: [[0.42, () => {
    Snd.play("step", 1);
    Cam.shake(0.5);
    FX.puff([h.pos[0], 0.05, 0.2], 12);
  }]] });
  Cam.to({ eye: [0, 2.4, 11.2], tgt: [0.2, 2.1, 0], fov: 0.6, shift: 0 }, 1.2, "io");
  await G.wait(1.6);
  m.pos[0] += up ? 0 : 1;
  m.play(MA.dizzy, { loop: true, dur: 100 });
  m.r.x = 0;
  if (!up) m.pos[0] -= 1;
  G.tween(0.4, (k) => {
    m.dizzy = k;
  });
  m.lt = 0.5;
  m.mt = 0.25;
  await G.wait(1.2);
};
const null_ = () => ({ idle: 1 });
const SORRY = {
  async wala(m) {
    const q = Props.add("apple", { p: [m.pos[0] - 1, 3.6, 0.8], s: 0.01 });
    await pop(q, 0.5);
    m.gt = [-0.1, 0.3];
    m.mt = 0.9;
    await moveTo(q, m.sp.mouth(m), 0.5, { h: 0.5 });
    q.dead = 1;
    Snd.play("chomp", 1);
    m.mt = 0;
    m.bump(3);
  },
  async dong(m) {
    for (let i = 0; i < 3; i++) {
      const q = Props.add("body", { set: "mon_dong", p: m.at("body", 0.2, 1.6, 0.9), s: 0.01, tint: i ? [[0, 0, 0, 0], [0.55, 1, 0.45, 0.45], [1, 0.75, 0.2, 0.55]][i] : void 0 });
      pop(q, 0.24, 0.2);
      Snd.play("freeze", 0.4, 1.4 + i * 0.1);
      moveTo(q, [G.hero.pos[0] + 0.75 + i * 0.62, 0.02, 1.5], 0.7, { h: 1.6, spin: 6.283, ax: 1 }).then(() => {
        q.jv = -4;
        Snd.play("bounce", 0.6, 1.4);
      });
      await G.wait(0.25);
    }
  },
  async hong(m) {
    for (let i = 0; i < 16; i++) {
      const p = m.sp.top(m);
      E.spawn({ p: [...p], v: [rand(-2, 2), rand(3, 5.5), rand(-1, 1.5)], g: 4, img: pick([15, 7, 1]), s: rand(0.1, 0.2), life: 1.8, c: pick([[1, 0.5, 0.75], [1, 0.85, 0.35], [0.5, 0.9, 0.5], [1, 1, 1]]), add: 0, vr: 5 });
      if (i % 3 === 0) Snd.play("pop", 0.5, 1 + i * 0.04);
      await G.wait(0.05);
    }
  },
  async bobo(m) {
    Snd.play("blub", 0.9, 1.2);
    await G.tween(1, () => {
      if (Math.random() < 0.7) E.spawn({ p: m.sp.mouth(m), v: [rand(-2.4, 0.4), rand(0.4, 1.8), rand(0, 1.4)], img: pick([3, 3, 7]), s: rand(0.1, 0.3), life: rand(1.6, 2.8), c: pick([[0.8, 0.95, 1], [1, 0.75, 0.9], [0.8, 1, 0.85]]), a: 0.95, add: 0.2, drag: 0.8 });
    }, "lin");
  }
};
G.befriend = async () => {
  const h = G.hero, m = G.mon, px = m.pos[0] + m.r.x;
  Cam.to({ eye: [px - 1.5, 1.9, 8.8], tgt: [px - 1, 1.7, 0], fov: 0.58, shift: 0 }, 1);
  Snd.play("magic", 1);
  Snd.stopMusic(1.2);
  const rays = W.beam([px, 1.6, -0.9], 4.2, 1, [1, 0.62, 0.85], 1, { a: 0 });
  G.tween(0.6, (k) => {
    rays.a = k * 0.5;
  });
  G.each = () => {
    if (Math.random() < 0.8) {
      const a = rand(6.28);
      E.spawn({ p: [px + Math.cos(a) * 1.5, rand(0, 3), Math.sin(a) * 1.2], v: [-Math.cos(a) * 0.7, rand(0.5, 1.6), -Math.sin(a) * 0.5], img: pick([1, 7, 1]), s: rand(0.07, 0.16), life: rand(0.6, 1.1), c: pick([[1, 0.6, 0.8], [1, 0.9, 0.5], [0.6, 0.95, 1]]), vr: 3, add: pick([0, 1]) });
    }
  };
  await G.wait(0.6);
  m.stop();
  m.pos = [px, 0, 0];
  m.r.x = 0;
  G.tween(0.5, (k) => {
    m.flash = [1, 0.92, 0.96, k];
  });
  await G.wait(0.5);
  m.dizzy = 0;
  m.good = 1;
  m.wet = 0;
  m.melt = 0;
  m.erupt = 0;
  m.tn = [0, 0, 0, 0];
  m.lt = 0;
  m.at_ = -0.12;
  m.lot = 0.18;
  m.gt = [-0.12, 0.06];
  m.mt = 0.12;
  m.scale = (m.sp.king ? 0.42 : 0.66) * m.sp.scale;
  m.hov = 0.6;
  m.ry = -0.35;
  FX.flash([px, 1.3, 0.8], 5, [1, 0.8, 0.95]);
  FX.puff([px, 0.3, 0.6], 18, { c: [1, 0.86, 0.93], v: 3 });
  FX.stars([px, 1.4, 0.6], 18, { v: 4 });
  Snd.play("yay", 1, 1.1, 0.1);
  m.bump(4);
  G.tween(0.6, (k) => {
    m.flash = [1, 0.92, 0.96, 1 - k];
  });
  G.tween(0.9, (k) => {
    m.flower = k;
  }, "back");
  await G.wait(0.7);
  G.each = null;
  G.tween(0.8, (k) => {
    rays.a = 0.5 * (1 - k);
  }).then(() => {
    rays.dead = 1;
  });
  Props.list.filter((q) => q.pal).forEach((q, i) => {
    const a = [[-3.9, -0.9], [3.9, -0.9], [-4.9, 0.3], [4.9, 0.3], [-2.9, -2.1], [2.9, -2.1]][i % 6];
    q.fn = null;
    moveTo(q, [a[0], q.p[1], a[1]], 0.9, { h: 1.2 });
  });
  h.play(null_, { dur: 0.1 });
  G.tween(0.8, (k) => {
    h.pos[0] = lerp(-1.9, -1.35, k);
    h.ry = lerp(0.7, 0.62, k);
  });
  Cam.to({ eye: [0.1, 1.7, 8.6], tgt: [0.05, 1.66, 0], fov: 0.56 }, 1.3);
  m.ry = -0.9;
  m.play(WALK[m.key], { loop: true, dur: wdur(m), speed: 1.4 });
  await G.tween(1.15, (k) => {
    m.pos[0] = lerp(px, 1.45, k);
  }, "lin");
  m.stop();
  m.ry = -0.45;
  Snd.play("bounce", 0.6, 1.3);
  m.bump(2);
  m.talk = 1.9;
  m.play(MA.bow);
  m.say("sad", 1);
  Voice.sub(m.sp.short + "：" + m.sp.talk);
  await G.wait(2);
  m.talk = 0;
  await say("e_" + m.key, { min: 1.6 });
  await SORRY[m.key](m);
  h.ft.smile = 1;
  h.ft.angry = 0;
  h.play(HA.cheer);
  m.mt = 0.12;
  m.say("joy", 1);
  m.talk = 0.8;
  await G.wait(0.8);
  await say("friend", { min: 1.4 });
  Snd.once("win", 2.2);
  Snd.play("cheer", 0.9);
  m.say("joy", 0.8);
  UI.banner("胜利！", 1.8);
  h.play(HA.dance, { loop: true, dur: 1e4 });
  m.play(MA.dance, { loop: true, dur: 1e4 });
  Props.list.filter((q) => q.pal).forEach((q, i) => {
    q.idle = 0;
    const x = q.p[0], y = q.p[1];
    q.fn = (k) => {
      const b = Math.abs(Math.sin(k.t * 5 + i));
      k.p[1] = y + b * 0.45;
      k.r[1] = 0.5 + Math.sin(k.t * 2.5 + i) * 0.5;
      k.sq = (b - 0.5) * 0.15;
    };
  });
  FX.confetti(90);
  FX.onBoom = () => Snd.play("fire", 0.5, rand(0.85, 1.2));
  let t = 0;
  G.each = (dt) => {
    t -= dt;
    if (t < 0) {
      t = rand(0.35, 0.8);
      FX.rocket();
    }
  };
  Cam.to({ eye: [0, 1.8, 10.6], tgt: [0, 2.35, 0], fov: 0.6 }, 2.2);
  await G.wait(3.6);
  UI.bars(false);
};
G.plan = (L) => {
  if (L.cp > 2) return planNew(L);
  const { w, it: A, ch } = L, S = shuffle(A).sort((a, b) => ((Learn.mem[b] || {}).bad || 0) - ((Learn.mem[a] || {}).bad || 0)), rv = L.rev || L.daily;
  if (w !== "ma") {
    const talk = w === "zh" ? "spell" : "call", T = (i) => S[i % S.length], G3 = (i) => L.rev ? S.slice(i, i + 3) : A, mk = (k, t, it, o) => Object.assign({ k, w, t, it, ch, lv: ch > 1 ? 2 : 1 }, o);
    const fit = (it) => {
      const q = it.slice(0, 3), sc = (t) => w !== "zh" ? Math.random() : ((CH2T[t] || []).some((k) => TROUBLE[k].who.includes(L.mon)) ? 3 : WEAK[L.mon].includes(tagOf(w, t)) ? 2 : HARD[L.mon].includes(tagOf(w, t)) ? 0 : 1) + Math.random() * 1.2;
      return q.map((t) => [sc(t), t]).sort((a, b) => b[0] - a[0])[0][1];
    };
    if (rv && w === "en") return [mk("pair", T(0), G3(0)), mk(talk, fit(G3(3)), G3(3)), { k: "read", w }, mk(pick(["whack", "fly"]), T(6), G3(6)), { k: "ear", w, it: A }, mk("zap", T(4), G3(3))];
    if (rv) return [mk("pair", T(0), G3(0)), mk(talk, fit(G3(3)), G3(3)), mk("whack", T(6), G3(6)), mk("fly", T(1), G3(0)), mk(talk, fit(G3(9)), G3(9)), mk("zap", T(4), G3(3))];
    const x = pick(["pair", "fly", "zap"]);
    if (w === "en") {
      const j = L.i % 5;
      return [mk("paint", A[0]), mk("paint", A[1]), mk(talk, fit(A.slice(0, 2)), A), mk("paint", A[2]), j % 2 ? mk("whack", A[2], A) : mk(x, x === "fly" ? pick(A.slice(0, 2)) : A[2], A), j ? { k: "read", w } : { k: "ear", w, it: A }];
    }
    return [mk("paint", A[0]), mk("paint", A[1]), mk(talk, fit(A.slice(0, 2)), A, { hint: ch === 0, few: 1 }), mk("paint", A[2]), mk("whack", A[2], A), mk(x, x === "fly" ? pick(A.slice(0, 2)) : A[2], A)];
  }
  return planMa(L);
};
const MUS = { wala: "battle", dong: "snow", hong: "lava", bobo: "night" }, songOf = (L) => PLACE[L.rg] || MUS[L.mon] || "battle";
G.weak = /* @__PURE__ */ new Set();
const S_on = () => Save.d.set.on !== false;
const near3 = (w, A) => {
  const K = /* @__PURE__ */ new Set();
  return A.filter((t) => {
    const k = Pack.ix[Pack.id(w, t)];
    if (!k || K.has(k)) return true;
    if (K.size > 5) return false;
    K.add(k);
    return true;
  });
};
const poolOf = (L) => {
  const w = L.w, now = Day.now(), sc = (t) => {
    const m = Learn.mem[t];
    return (m ? m.bad * 2 - Math.min(6, m.streak) * 0.3 + (m.d ? Math.min(2, (now - m.d) * 0.3) : 0.5) : 0.8) + Math.random() * 0.7;
  }, top = (L_, n) => L_.map((t) => [sc(t), t]).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]), own = top(Save.d.own[w].filter((t) => !L.it.includes(t)), 10), old = top(learned(w).filter((t) => !L.it.includes(t) && !own.includes(t)), 10), N = near3(w, [...own, ...old]);
  const O = apart(w, own.filter((t) => N.includes(t)), L.it);
  return { own: O, old: apart(w, old.filter((t) => N.includes(t)), [...L.it, ...O]) };
};
G.play = async (L) => {
  Tmr.swap(L);
  Tmr.w = L.w;
  const key = L.mon;
  G.clean();
  G.phase = "load";
  page("none");
  G.L = L;
  G.sub = L.w;
  G.weak.clear();
  Gear.taught.clear();
  Gear.up = false;
  Phon.used.clear();
  const r0 = G.run;
  L.pool = poolOf(L);
  Mic.probe();
  const IT = L.all || L.it, pics = [...IT, ...L.pool.own, ...L.pool.old], gang = [].concat(Pet.mate() || []), vk = Voice.mode === "auto" && S_on() ? Pack.of(L.w, IT, L).concat(storyOf(L) && Pack.ks.has(storyOf(L)) ? [storyOf(L)] : []) : [];
  Pack.take(Pack.of(L.w, [...L.pool.own, ...L.pool.old]));
  if (!Pack.all(vk) || !Mons.ok[key] || !Xf.ready(L.w) || !Pic.ready(L.w, pics) || !gang.every((k) => Mons.ok[k]) || !W.has(placeOf(key, L.rg)) || L.chief && !Chief.ok) {
    $("busy").hidden = false;
    $("busy").textContent = "怪兽正在赶来…";
    const ok = (await Promise.all([Mons.get(key), Xf.get(L.w), Pic.need(L.w, pics), Pack.take(vk).then(() => true), ...gang.map(Mons.get), W.need(placeOf(key, L.rg)), L.chief ? Chief.load().then(() => true) : true])).every(Boolean);
    if (G.run !== r0) return;
    if (!ok) {
      $("busy").textContent = navigator.onLine === false ? "现在没有网络，这一关还没下载过。先玩玩过的关吧！" : "网络不太好，没有加载出来。";
      await new Promise((r) => setTimeout(r, navigator.onLine === false ? 3200 : 1800));
      $("busy").hidden = true;
      if (G.run === r0) G.map(L.w, L.cp);
      return;
    }
    $("busy").hidden = true;
  }
  if (storyOf(L)) {
    await (storyOf(L) === "t2" ? Arc : Sky9).intro();
    if (G.run !== r0) return;
    page("none");
  }
  G.use(key, L.rg);
  G.phase = "battle";
  const h = G.hero, m = G.mon;
  m.hue = L.hue || 0;
  m.chief = L.chief && !m.sp.king && Chief.ok ? 1 : 0;
  G.log = [];
  Army.load();
  W.resetSigns();
  W.waves.forEach((w, i) => {
    w[2] = i === 6 ? 60 : -5;
    w[4] = void 0;
  });
  G.night = E.env.night = W.baseNight;
  G.pow = E.env.pow = 0.9;
  h.vis = false;
  h.scarfOn = false;
  h.pos = [HX, 0, 0];
  h.ry = 0.86;
  h.ready = 1;
  h.scale = 1;
  h.ft = { open: 1, smile: 0, angry: 0.3, look: 0 };
  m.reset();
  UI.white(0.9, 0.5);
  Snd.music(songOf(L));
  Snd.need(Fight.big(L) ? "king" : "boss");
  UI.bars(true);
  UI.skip(true);
  await ENTER[key](m);
  if (m.chief) await Chief.intro(m);
  if (L.tmr) {
    L.tmr = 0;
    Tmr.use();
    await say("t_it");
  }
  Tmr.new_ = true;
  await landHero();
  UI.skip(false);
  UI.bars(false);
  UI.hud(true);
  m.reset();
  m.pos = [MX, 0, 0];
  if (m.sp.king) Fight.stage(m);
  if (key === "wala") {
    G.night = 0.14;
    G.pow = 0.06;
  }
  Ahead.next(L);
  const plan = window.__plan ? window.__plan(L) : Fight.trim(L, G.plan(L));
  Fight.open(L, plan.length);
  for (let i = 0; i < plan.length; i++) {
    settle();
    Fight.st = "play";
    const r = await Beat[plan[i].k](plan[i]);
    Fight.st = "";
    h.stop();
    m.vis = true;
    settle();
    if (r) {
      const j = Math.min(i, 5);
      if (r.sub === "ma") G.log.push({ t: r.t, q: asked(plan[i], r) });
      else if (!G.log.some((l) => l.t === r.t)) G.log.push({ t: r.t });
      await UI.star();
      W.setSign(j, r.t, SIGNC[r.sub], r.latin);
      const s = W.signs[j];
      FX.flash([s.p[0], s.p[1], s.p[2] + 0.2], 2.6, [1, 0.8, 0.5]);
      Snd.play("sign", 0.7);
      W.waves[j] = [s.p[0], s.p[2], 0, 0, 4.6, 5];
      if (key === "wala") G.pow = 0.08 + 0.1 * i;
    }
    tidy();
    await G.wait(0.2);
    await Fight.reply(i);
    tidy();
  }
  await G.wait(0.2);
  const miss = window.__noboss ? 0 : await Beat.boss({ L });
  await G.finale(L);
  UI.hud(false);
  await Fight.fallen();
  if (m.chief) await Chief.drop(m);
  await G.befriend();
  Save.win(m.sp.id);
  L.sure = Gear.won(L.w, L.i, miss + G.weak.size);
  G.reward(L, miss);
};
G.finale = async (L) => {
  const h = G.hero, m = G.mon, S = Save.d.sup;
  G.night = Math.max(G.night, 0.6);
  m.lt = 0;
  m.at_ = -0.25;
  m.gt = [-0.4, 0.15];
  h.ft.angry = 0.5;
  Snd.play("trans", 0.5, 1.4);
  tidy();
  let f = "fist";
  if (L.rev) {
    f = L.cp > 2 ? pick(S.length ? S : ["star", "wind", "pals"]) : ["star", "wind", "pals"][L.ch];
    await say("b_super", { min: 1 });
  } else {
    const P = Pet.mate(), M = shuffle(Object.keys(Moves.get())).slice(0, P ? 1 : 2).map((k) => "mv:" + k), F = [...P ? ["mate"] : [], ...M, ...shuffle(S)].slice(0, 4);
    if (F.length) {
      if (F.length < 4) F.push("fist");
      f = await G.pickFin(F);
    }
  }
  if (f.startsWith("mv:")) return FIN.mv(f.slice(3));
  if (f !== "fist") return FIN[f]();
  await Beat.combo();
  h.ft.angry = 0.6;
  UI.bars(true);
  h.charge = 1;
  Cam.to({ eye: [0.3, 1.6, 10.8], tgt: [0.4, 1.9, 0], fov: 0.62, shift: 0 }, 0.35);
  Snd.play("beam", 0.9, 0.7);
  await new Promise((ok) => h.play(HA.dash, { hold: true, at: [[0.28, ok]] }));
  h.charge = 0;
  G.tween(0.2, () => {
  }).then(() => {
    h.act = null;
    h.r.x = 0;
  });
  await G.knock();
};
const tidy = () => Props.list.forEach((q) => {
  if (!q.pal && !q.keep && !q.dead) shrink(q, 0.3);
});
G.pickFin = async (F) => {
  Cam.to(BAT, 0.7);
  const L = [["mate", "", "", 4], ...F.filter((x) => x.startsWith("mv:")).map((x) => [x, "", MOVE[x.slice(3)][0], 5]), ["fist", "hand", "连环拳", 3], ["star", "star", "流星拳", 0], ["wind", "wind", "龙卷风", 1], ["pals", "whistle", "大冲锋", 2]].filter((x) => F.includes(x[0])).map(([v, p, t, c]) => {
    const b2 = el("button", "fin f" + c);
    b2._v = v;
    if (v === "mate") {
      const k = Pet.mate(), i = el("img");
      i.src = Pet.face(k);
      i.alt = "";
      b2.append(i, el("b", "", Pet.name(k)));
    } else if (v.startsWith("mv:")) {
      const i = el("img");
      i.src = Pet.fierce(v.slice(3));
      i.alt = "";
      b2.append(i, el("b", "", t));
    } else b2.append(v === "fist" ? icon("i-fist") : picEl(p), el("b", "", t));
    return b2;
  });
  if (L.length > 3) L.forEach((b2) => b2.classList.add("q4"));
  Tray.set(...L);
  say("b_super");
  const b = await Tray.choose(L, () => Hand.at(pick(L)));
  Snd.play("ok", 0.7);
  b.classList.add("win");
  await G.wait(0.3);
  Tray.off();
  return b._v;
};
const voxOf = (k) => {
  const v = SPEC[k].voice + "_call";
  if (VOX2[v]) Snd.grp("vox2");
  else if (VOX3[v]) Snd.grp("vox3");
};
const Mons = {
  ok: {},
  p: {},
  get(k) {
    return Mons.p[k] || (Mons.p[k] = (async () => {
      try {
        const s = SPEC[k];
        voxOf(k);
        const b = await Ahead.take(s.file);
        E.loadModels(await E.unpack(b), "mon_" + k);
        Mons.ok[k] = new Monster(k);
        if (G.mon === Mons.nil && !["load", "battle", "book"].includes(G.phase)) {
          const o = Mons.nil;
          G.mon = Object.assign(Mons.ok[k], { pos: [...o.pos], ry: o.ry, gt: [...o.gt], vis: o.vis });
        }
        return true;
      } catch (x) {
        console.error(x);
        delete Mons.p[k];
        return false;
      }
    })());
  }
};
const storyOf = (L) => L.daily ? "" : L.cp >= TCP * 2 && !(Save.d.tale > 2) ? "t2" : L.cp >= TCP && L.cp < TCP * 2 && !(Save.d.tale > 1) ? "t1" : "";
const PLACE = [null, "farm", "sea", "jungle", "candy", "space", "ice", "toy", "cloud"], placeOf = (k, rg) => PLACE[rg] || SPEC[k].theme;
Mons.none = () => {
  const f = () => {
  }, p = () => Promise.resolve();
  G.mon = Mons.nil = Object.assign(Object.create(Monster.prototype), { key: "wala", sp: SPEC.wala, pos: [0, 0, 0], ry: 0, scale: 1, r: { x: 0, y: 0, z: 0, ry: 0, rx: 0, rz: 0, sx: 1, sy: 1 }, gl_: [], gt: [0, 0], flash: [1, 1, 1, 0], tn: [0, 0, 0, 0], vis: false, update: f, draw: f, drawGlass: f, reset: f, stop: f, solve: f, say: f, bump: f, play: p, at: () => [0, 0, 0] });
};
G.use = (k, rg) => {
  const o = G.mon;
  if (o) {
    o.chief = 0;
    o.hue = 0;
  }
  G.mon = Mons.ok[k] || Mons.nil;
  G.mon.chief = 0;
  G.mon.hue = 0;
  W.theme(PLACE[rg] || (SPEC[k] ? SPEC[k].theme : "dusk"));
};
G.clean = (kv) => {
  Sup.clean();
  Tale.leave();
  if (!Book.keep) Book.shut();
  Book.st = null;
  if (Cloud.pending) {
    Cloud.pending = false;
    Save.build();
  }
  G.run++;
  G.tw = [];
  G.each = null;
  G.armq = null;
  G.hooks.clear();
  G.tr = null;
  G.ts = 1;
  G.storm = 1;
  kVeil(0);
  G.dim = E.env.dim = 1;
  G.cdim = E.env.cdim = 1;
  G.clones = null;
  G.mate = null;
  G.cast = [];
  G.guard = null;
  Fight.st = "";
  if (Fight.fo) {
    Fight.fo();
    Fight.fo = null;
  }
  Shield.gone();
  W.bare = false;
  G.sh = null;
  G.pals = [];
  Shout.end();
  document.body.classList.remove("petp", "tnb");
  Cam.tw = null;
  Cam.sh = 0;
  FX.onBoom = null;
  E.env.plc = [0, 0, 0];
  E.ps.length = 0;
  W.beams = [];
  W.ring[3] = 0;
  FX._g = FX._l = null;
  if (!kv) Voice.stop();
  Props.clear();
  Pic.free();
  W.torn = [];
  Fl.clear();
  $("tray").classList.add("off");
  {
    const p = $("play"), q = p.cloneNode(false);
    q.classList.remove("live");
    p.replaceWith(q);
  }
  Hand.off();
  UI.bars(false);
  UI.hud(false);
  UI.skip(false);
  $("ban").innerHTML = "";
  $("ban").classList.remove("low");
  $("vol").hidden = true;
  $("sfq").hidden = true;
  G.minHot = 0;
  G.rush = 0;
  for (const k in Mons.ok) Object.assign(Mons.ok[k], { sp: SPEC[k], small: 0, dark: 0, fast: 0 });
  const b = $("swipe");
  b.hidden = $("trail").hidden = true;
  b.onpointerdown = b.onpointermove = b.onpointerup = b.onpointercancel = null;
  const h = G.hero;
  h.asm = null;
  h.fx = {};
  h.charge = 0;
  h.frozen = false;
  h.act = null;
  h.scale = 1;
  h.flash = [1, 1, 1, 0];
  h.r = { x: 0, y: 0, z: 0, ry: 0, rx: 0, rz: 0, sx: 1, sy: 1 };
  for (const k in Mons.ok) {
    Mons.ok[k].act = null;
    Mons.ok[k].reset();
  }
};
G.home = () => {
  G.clean();
  G.phase = "title";
  document.body.classList.add("ti");
  const c = Save.d.cnt, k = SPECS.filter((s) => Mons.ok[s]).sort((a, b) => c[SPEC[a].id] - c[SPEC[b].id])[0];
  G.use(k);
  W.theme("dusk");
  const h = G.hero, m = G.mon;
  G.sub = null;
  page("title");
  bagN($("tbag"));
  Shout.card();
  Suit.sync();
  G.night = E.env.night = 0.16;
  G.pow = E.env.pow = 0.85;
  W.waves.forEach((w, i) => {
    w[2] = i === 6 ? 60 : -5;
    w[4] = void 0;
  });
  SIGN0.forEach((s, i) => W.setSign(i, s[0], SIGNC[s[1]], s[2]));
  h.vis = true;
  h.scarfOn = true;
  h.wind = 1.3;
  h.pos = [-3.05, 0, 0.3];
  h.ry = 0.55;
  h.ready = 1;
  h.ft = { open: 1, smile: 0, angry: 0.28, look: 0 };
  h.play(HA.hero, { hold: true });
  m.pos = [3.05, 0, -0.1];
  m.ry = -0.52;
  m.gt = [-0.3, 0];
  Cam.to({ eye: [0, 1.75, 11.6], tgt: [0, 2.05, 0], fov: 0.56, shift: -0.02 }, 0);
  Snd.music("title");
  let t = 3;
  G.each = (dt) => {
    t -= dt;
    if (t < 0) {
      t = rand(3, 5);
      m.talk = 0.7;
      m.bump(1.2);
    }
  };
};
G.start = async () => {
  if (G.phase !== "title") return;
  G.clean();
  G.cover = false;
  Title.hide();
  document.body.classList.remove("ti");
  $("title").classList.add("off");
  $("tmic").hidden = true;
  G.phase = "battle";
  Mic.probe();
  Ahead.start();
  if (G.seen) return G.isles();
  G.seen = 1;
  if (!W.has("dusk")) {
    $("busy").textContent = "准备中…";
    $("busy").hidden = false;
    await W.need("dusk");
    $("busy").hidden = true;
  }
  UI.skip(true);
  await G.transform();
  UI.skip(false);
  if (!Save.d.tale) {
    UI.white(0.8, 0.5);
    await Tale.intro();
  }
  UI.white(0.8, 0.5);
  G.isles();
};
const hold = (b, ms, ok, tp) => {
  let t = 0;
  const dn = (v) => {
    v.preventDefault && v.preventDefault();
    Snd.init();
    try {
      b.setPointerCapture(v.pointerId);
    } catch (x) {
    }
    clearTimeout(t);
    b.classList.add("hold");
    t = setTimeout(() => {
      t = 0;
      b.classList.remove("hold");
      ok();
    }, ms);
  }, up = () => {
    if (t) {
      clearTimeout(t);
      t = 0;
      b.classList.remove("hold");
      tp && tp();
    }
  };
  b.addEventListener("pointerdown", dn);
  b.addEventListener("pointerup", up);
  b.addEventListener("pointercancel", up);
  b.addEventListener("contextmenu", (v) => v.preventDefault());
  b.addEventListener("keydown", (v) => {
    if (v.key === "Enter" || v.key === " ") {
      v.preventDefault();
      if (!v.repeat) ok();
    }
  });
};
let toastT = 0;
const toast = (t, s = 5) => {
  const b = $("toast");
  b.textContent = t;
  b.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => {
    b.hidden = true;
  }, s * 1e3);
};
const wireUI = () => {
  const b = $("badge"), ring = b.querySelector(".fg");
  let hp = 0, held = false, raf = 0, lt = 0, said = false;
  const step = (now) => {
    const dt = Math.min(0.4, (now - lt) / 1e3);
    lt = now;
    hp = clamp(hp + (held ? dt / 1 : -dt * 2.4));
    ring.style.strokeDashoffset = 301.6 * (1 - hp);
    if (hp >= 1) {
      held = false;
      hp = 0;
      ring.style.strokeDashoffset = 301.6;
      b.classList.remove("hold");
      raf = 0;
      G.start();
      return;
    }
    raf = held || hp > 0 ? requestAnimationFrame(step) : 0;
  };
  const go = () => {
    if (G.phase !== "title") return;
    held = true;
    b.classList.add("hold");
    Snd.init();
    Snd.play("charge", 0.9, 0.95);
    if (!raf) {
      lt = performance.now();
      raf = requestAnimationFrame(step);
    }
  }, off = () => {
    if (!held) return;
    held = false;
    b.classList.remove("hold");
    if (hp < 0.6 && !said) {
      said = true;
      setTimeout(() => {
        said = false;
      }, 4e3);
      Voice.say("hold2");
    }
  };
  b.addEventListener("pointerdown", (v) => {
    v.preventDefault();
    try {
      b.setPointerCapture(v.pointerId);
    } catch (x) {
    }
    go();
  });
  b.addEventListener("pointerup", off);
  b.addEventListener("pointercancel", off);
  b.addEventListener("contextmenu", (v) => v.preventDefault());
  b.addEventListener("keydown", (v) => {
    if ((v.key === "Enter" || v.key === " ") && !v.repeat) {
      v.preventDefault();
      Snd.init();
      G.start();
    }
  });
  $("skip").onclick = () => {
    G.ff = true;
    Voice.stop();
    $("skip").hidden = true;
  };
  $("bsnd").onclick = () => {
    Snd.init();
    $("vol").hidden = !$("vol").hidden;
    Vol.fill();
  };
  $("bfull").onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen({ navigationUI: "hide" });
        if (Voice.ct && Voice.mode !== "device" && !Voice.pk()) toast("全屏时会改用平板自带的声音。想听自然的声音，请退出全屏玩。", 7);
        try {
          await screen.orientation.lock("landscape");
        } catch (x) {
        }
      }
    } catch (x) {
      $("bfull").hidden = true;
    }
  };
  if (!document.documentElement.requestFullscreen) $("bfull").hidden = true;
  $("bhome").onclick = () => {
    Snd.init();
    Snd.play("tap");
    const p = G.phase;
    if (p === "title" || p === "rest" || p === "go") return;
    if (p === "isle") return G.home();
    if (p === "map") return G.isles(true);
    if (p === "bag") return Shelf.back();
    if (p === "try") return G.bag(Shelf.last[0]);
    if (p === "card") return G.map(G.sub || "zh");
    if (!G.leave) {
      G.leave = setTimeout(() => {
        G.leave = 0;
      }, 3500);
      toast("再点一次小房子，就回到地图。", 3.4);
      return;
    }
    clearTimeout(G.leave);
    G.leave = 0;
    G.sub ? G.map(G.sub, G.L && G.L.w === G.sub && !G.L.daily ? G.L.cp : void 0) : G.isles(true);
  };
  const tipFor = (b2, id) => hold(b2, 1100, Par.open, () => {
    $(id).classList.add("on");
    setTimeout(() => $(id).classList.remove("on"), 1600);
  });
  tipFor($("bpar"), "ptip");
  tipFor($("bgrow"), "gtip");
  $("pclose").onclick = Par.close;
  $("mback").onclick = () => {
    Snd.play("tap");
    G.isles(true);
  };
  $("mprev").onclick = () => {
    Snd.play("swish", 0.5);
    G.map(G.sub, G.mapCh - 1);
  };
  $("mnext").onclick = () => {
    Snd.play("swish", 0.5);
    G.map(G.sub, G.mapCh + 1);
  };
  $("mbag").onclick = () => {
    if (G.phase !== "map") return;
    Snd.play("ok", 0.5);
    G.bag(G.sub, "map");
  };
  $("tbag").onclick = () => {
    if (G.phase !== "title") return;
    Snd.init();
    Snd.play("ok", 0.5);
    G.bag(null, "title");
  };
  $("ibag").onclick = () => {
    if (G.phase !== "isle") return;
    Snd.init();
    Snd.play("ok", 0.5);
    G.bag(null, "isle");
  };
  $("bback").onclick = Shelf.back;
  $("sfg").onclick = () => Shelf.go(...Shelf.last);
  $("sfo").onclick = () => {
    Snd.play("tap");
    G.bag(Shelf.last[0]);
  };
  tap($("sfh"), () => {
    if (G.phase !== "bag") return;
    const h = G.hero, r = G.run;
    Snd.play(pick(["h_ha", "h_ya", "h_hei", "h_yaa"]), 0.9);
    FX.stars([0, 2, 0.8], 8, { v: 4 });
    h.play(pick([HA.cheer, HA.punch, HA.spin, HA.upper])).then(() => {
      if (G.run === r && G.phase === "bag") h.play(HA.hero, { hold: true });
    });
  });
  $("mpet").onclick = () => {
    if (G.phase !== "map") return;
    Snd.init();
    Snd.play("ok", 0.6);
    G.pet(G.sub);
  };
  $("pback").onclick = () => {
    if (G.phase !== "pet") return;
    Snd.play("tap");
    G.map(G.sub, G.mapCh);
  };
  $("mrev").onclick = () => {
    if (G.phase !== "map") return;
    G.phase = "go";
    Snd.play("ok", 0.8);
    G.play(daily(G.sub));
  };
  addEventListener("resize", () => {
    if (G.phase === "map") G.map(G.sub, G.mapCh);
    if (G.phase === "bag") setTimeout(Shelf.cam, 60);
    if (G.phase === "pet" && G.mon) setTimeout(() => {
      if (G.phase === "pet") Cam.to(Pet.cam(Pet.SIZE[Pet.lv(G.mon.key)]), 0);
    }, 60);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      Voice.stop();
      Play.flush();
      if (Cloud.dirty) Cloud.push();
      Snd.cx && Snd.cx.suspend().catch(() => {
      });
    } else if (Snd.cx) Snd.cx.resume().catch(() => {
    });
  });
  for (const t of ["pointerup", "touchend", "click"]) document.addEventListener(t, () => {
    if (Snd.cx && Snd.cx.state !== "running" && !document.hidden) Snd.cx.resume().catch(() => {
    });
  }, { passive: true });
  document.addEventListener("gesturestart", (v) => v.preventDefault());
  document.addEventListener("contextmenu", (v) => {
    if (!v.target.closest || !v.target.closest("#par")) v.preventDefault();
  });
  document.addEventListener("dblclick", (v) => v.preventDefault());
};
const Vol = {
  box() {
    return [...document.querySelectorAll("[data-v]")];
  },
  fill() {
    const S = Save.d.set, dev = Voice.engine() !== "host_" || Clips.has.size > 0;
    Vol.box().forEach((e) => {
      e.value = S[e.dataset.v];
      const o = e.parentNode.querySelector("output");
      if (o) o.textContent = S[e.dataset.v];
    });
    document.querySelectorAll(".vv").forEach((e) => {
      e.hidden = !dev;
    });
    document.querySelectorAll(".vn").forEach((e) => {
      e.hidden = Voice.engine() !== "host_";
    });
    document.querySelectorAll(".vm").forEach((b) => {
      b.textContent = S.on ? "全部静音" : "打开声音";
      b.setAttribute("aria-pressed", String(!S.on));
    });
    $("usnd").setAttribute("href", S.on ? "#i-say" : "#i-mute");
  },
  wire() {
    let t = 0;
    Vol.box().forEach((e) => {
      e.oninput = () => {
        const k = e.dataset.v, S = Save.d.set;
        S[k] = +e.value;
        Snd.init();
        if (!S.on) {
          S.on = true;
          Snd.setOn(true);
        }
        Snd.apply({ [k]: S[k] });
        Vol.fill();
        clearTimeout(t);
        t = setTimeout(() => {
          Save.put();
          if (k === "fx") Snd.play("hit", 0.8);
          if (k === "voice") Voice.say(G.sub === "en" ? "testen" : "test", { show: false });
        }, 260);
      };
    });
    document.querySelectorAll(".vm").forEach((b) => {
      b.onclick = () => {
        const S = Save.d.set;
        Snd.init();
        S.on = !S.on;
        Snd.setOn(S.on);
        if (!S.on) Voice.stop();
        Save.put();
        Vol.fill();
      };
    });
    $("vclose").onclick = () => {
      $("vol").hidden = true;
    };
  }
};
const Par = {
  seg(id, opts, get, set) {
    const b = $(id);
    b.innerHTML = "";
    for (const [v, t] of opts) {
      const k = el("button", "", t);
      k.setAttribute("aria-pressed", String(get() === v));
      k.onclick = () => {
        set(v);
        Save.put();
        Par.fill();
      };
      b.append(k);
    }
  },
  fill() {
    const d = Save.d, S = d.set;
    Par.seg("s-mode", window.APK ? [["auto", "配好的声音"], ["device", "平板自带的声音"], ["off", "不朗读"]] : [["auto", "配好的声音"], ["device", "设备自带的声音"], ["off", "不朗读"]], () => S.mode, (v) => {
      S.mode = Voice.mode = v;
      Voice.denied = false;
      Voice.cool = 0;
    });
    Par.seg("s-tone", [["airy", "轻快"], ["buttery", "温暖"], ["glassy", "清亮"], ["rounded", "圆润"]], () => S.tone, (v) => {
      S.tone = Voice.tone = v;
    });
    $("tonerow").hidden = !Voice.ct || S.mode !== "host_";
    $("vnow").textContent = Voice.state();
    $("tset").hidden = !window.APK || S.mode !== "device";
    Vol.fill();
    Par.seg("s-quiet", [[true, "开"], [false, "关"]], () => S.quiet, (v) => {
      S.quiet = v;
      Snd.apply({ quiet: v });
    });
    Par.seg("s-gear", [[true, "跟着孩子走"], [false, "固定标准"]], () => d.set.gear !== false, (v) => {
      d.set.gear = v;
    });
    Par.seg("s-all", [[false, "过一关开一关"], [true, "全部打开"]], () => S.all, (v) => {
      S.all = v;
    });
    Eye.fill();
    Shout.fill();
    Rec.draw();
  },
  open() {
    Voice.stop();
    Hand.off();
    Play.flush();
    Mic.close();
    G.frozen = true;
    $("clrm").textContent = $("tmsg").textContent = $("recm").textContent = "";
    Dash.pick = null;
    Dash.pre = false;
    $("par").hidden = false;
    Dash.show("grow");
  },
  close() {
    $("par").hidden = true;
    G.frozen = false;
    Voice.stop();
    Rec.close();
    Save.put();
    const p = G.phase;
    if (Shout.live) Mic.open();
    if (Dash.moved) {
      Dash.moved = false;
      if (p !== "boot") G.home();
    } else if (p === "isle") G.isles(true);
    else if (p === "map") G.map(G.sub, G.mapCh);
    else if (p === "rest") Eye.back();
  },
  wire() {
    const t = async (id) => {
      Snd.init();
      if (!Snd.on) {
        $("tmsg").textContent = "声音开关是关着的，请先打开右上角的喇叭。";
        return;
      }
      if (Voice.mode === "off") {
        $("tmsg").textContent = "现在选的是“不朗读”。";
        return;
      }
      $("tmsg").textContent = "正在播放…";
      Voice.last = "none";
      Voice.cool = 0;
      await Voice.say(id, { show: false });
      $("tmsg").textContent = { device: "刚才用的是设备自带的声音。", rec: "刚才放的是您的录音。", pack: "刚才放的是配好的声音。", none: window.APK ? "没有播放出来。这台平板可能还没有朗读声音，点“换朗读声音”看看。" : "没有播放出来，请换一种声音再试。" }[Voice.last];
      $("vnow").textContent = Voice.state();
    };
    $("tzh").onclick = () => t("test");
    $("ten").onclick = () => t("testen");
    $("tset").hidden = true;
    $("tset").onclick = () => {
      if (!XJ.settings()) $("tmsg").textContent = "请到平板的“设置”里搜索“文字转语音”，换一个声音。";
    };
    Vol.wire();
    Dash.wire();
  }
};
