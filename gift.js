"use strict";
const Moves = {
  // 招 -> 几级。几座岛的大魔王是同一只，再赢一次就升一级
  get() {
    const M = {};
    for (const w of SUBS) for (let r = 0; r < (Math.min(NLV, Save.d.prog[w]) / 15 | 0); r++) {
      const k = kingOf(w, r);
      M[k] = (M[k] || 0) + 1;
    }
    return M;
  },
  // 哪里能学到：[岛, 第几关]，还没打过的里面最早的那个
  at(k) {
    return SUBS.flatMap((w) => Array.from({ length: NRG }, (_, r) => [w, r * 15 + 14])).filter(([w, i]) => monOf(w, i) === k && Save.d.prog[w] <= i).sort((a, b) => a[1] - b[1])[0];
  },
  // 怪兽的脸做成贴纸
  async face(k) {
    const n = "#card" + k;
    if (Pic.T.has(n)) return Pic.T.get(n);
    try {
      const im = new Image();
      im.src = Pet.face(k);
      await im.decode();
      if (!Pic.T.has(n)) {
        const t = E.tex(im, { mip: true, pre: true });
        t.asp = im.width / im.height;
        Pic.T.set(n, t);
      }
      return Pic.T.get(n);
    } catch (x) {
      return null;
    }
  }
};
FIN.mv = async (k) => {
  const h = G.hero, m = G.mon, lv = Math.min(2, Moves.get()[k] || 1), T = await Moves.face(k), x = h.pos[0];
  if (VOX2[SPEC[k].voice + "_call"]) Snd.grp("vox2");
  if (k === "dang") await Pic.tex("d_coin");
  if (k === "ali") await Pic.tex("d_ufo");
  UI.bars(true);
  h.stop();
  Cam.to({ eye: [-0.6, 1.8, 11.8], tgt: [-0.3, 2.1, 0], fov: 0.62, shift: 0 }, 0.5, "out");
  h.play(HA.salute, { hold: true });
  Snd.play("trans", 0.6, 1.3);
  FX.ground(x, 0, [1, 0.8, 0.4], 5, 0.9, 2);
  G.tween(0.4, (q) => {
    G.dim = 1 - 0.35 * q;
  });
  let g = null;
  if (T) {
    const w = W.beam([x - 0.7, 3.1, -2.4], 4.6, 1, [1, 0.75, 0.35], 1, { a: 0 });
    G.tween(0.4, (q) => {
      w.a = q * 0.6;
    });
    g = Stk.add(T, { p: [x - 0.7, 1.6, -2], s: 0.01, a: 0, nosh: 1 });
    await G.tween(0.5, (q) => {
      g.p[1] = lerp(1.6, 3.35, q);
      g.s = lerp(0.5, 2.55, q);
      g.a = 0.94 * q;
    }, "back");
    g._w = w;
  }
  UI.banner(MOVE[k][0] + "！", 1.3);
  say("fm_" + k, { show: false });
  Snd.play(SPEC[k].voice + "_mad", 0.8);
  h.play([[0, {}], [0.25, { chest: [0, 0.5, 0], shR: [-1.2, 0, 0.9], elR: [-1.6, 0, 0], shL: [-1.5, 0, 0.1] }, "out"], [0.4, { x: 0.18, chest: [0, -0.45, 0], shR: [-1.62, 0, 0.08], elR: [-0.05, 0, 0], shL: [-0.4, 0, 0.5] }, "in"], [9, { x: 0.18, chest: [0, -0.45, 0], shR: [-1.62, 0, 0.08], elR: [-0.05, 0, 0], shL: [-0.4, 0, 0.5] }]]);
  await G.wait(0.45);
  Snd.play("h_yaa", 0.9);
  Cam.to(WIDE, 0.4);
  const A = () => [h.pos[0] + 1.05, 2.05, 0.6], B = () => m.sp.belly(m);
  for (let i = 0; i < lv; i++) {
    let n = 0;
    await Fx[k](A, B, 1, () => {
      if (n++) return null;
      Cam.shake(1);
      hurt({ big: 1, clip: pick([CL.flip, CL.toss, CL.squash]), c: [1, 0.8, 0.4] });
      popNum(i ? "×2" : "哇！", m.sp.top(m).map((v, j) => v + (j === 1 ? 0.4 : 0)), "#ffe27a");
      return G.wait(0.45);
    }, null);
    if (i < lv - 1) await G.wait(0.2);
  }
  if (g) {
    G.tween(0.4, (q) => {
      g.a = 0.92 * (1 - q);
      g._w.a = 0.55 * (1 - q);
    }).then(() => {
      g.dead = 1;
      g._w.dead = 1;
    });
  }
  G.dim = 1;
  h.act = null;
  h.stop();
  h.pos = [x, 0, 0];
  await G.wait(0.15);
  await G.knock(k === "pud");
};
const Gift = {
  of(L, k0, c0) {
    if (!Fight.big(L) || Fight.kings() <= k0) return null;
    return { w: L.w, rg: L.rg, k: L.mon, heart: Fight.cap() > c0, lv: Moves.get()[L.mon] || 1 };
  },
  async show(g, r) {
    const box = $("lot"), hd = $("loth"), one = async (cls, kids, title, line) => {
      if (G.run !== r) return;
      const b = el("div", "gft " + cls);
      b.append(...kids);
      box.replaceChildren(b);
      hd.textContent = title;
      Snd.play("yay", 0.9);
      Snd.play("magic", 0.8, 1.1);
      say(line, { show: false });
      await pause(1.7);
      await hush(5);
      if (G.run !== r) return;
      await flyIn(b, r);
      await pause(0.35);
    };
    if (g.heart) await one("gh", [icon("i-heart"), el("b", "", "+1")], "多了一颗心！", "heart");
    const im = el("img");
    im.src = Pet.face(g.k);
    im.alt = "";
    await one("gm", [im, el("b", "", MOVE[g.k][0])], g.lv > 1 ? "绝招升级啦！" : "学会了新绝招！", [g.lv > 1 ? "lvup_" : "learn_", "fm_" + g.k]);
    await one("gc", [picEl("trophy"), el("b", "", REGION[g.rg][0])], "大魔王的奖杯！", "cup");
    if (G.run === r) box.replaceChildren();
  }
};
Object.assign(LINES, { lvup_: "绝招升级啦！能连着打两次！" });
const ammoN = (t) => "".concat(val(t), " ").concat(ammoOf(t)[1]).concat(ammoOf(t)[0]);
const gearEl = (t) => {
  const [, , p] = ammoOf(t), e = el("span", "gr9"), n = String(val(t));
  e.append(picEl(p), el("i", n.length > 2 ? "d3" : "", "×" + n));
  return e;
};
const isGear = (t) => !!WAR[t] && isN(t) && !["clk", "shp"].includes(kind(t));
const ammoVolley = async (t) => {
  const h = G.hero, m = G.mon, [n, q, p] = ammoOf(t), N = val(t), tn = N > 19 && p !== "d_coin" ? N / 10 | 0 : 0, on = tn ? N % 10 : Math.min(20, N), [a, b] = await Promise.all([Pic.tex(p), tn ? Pic.tex("t_" + p.slice(2)) : null]), L = [...Array(b ? tn : 0).fill(b), ...Array(on).fill(a)].filter(Boolean);
  if (!L.length) return volley(N);
  Cam.to(WIDE, 0.4);
  h.play(HA.cast);
  UI.banner("".concat(N, " ").concat(q).concat(n, "！"), 1.2);
  const P = L.map((x, i) => {
    const c = i % 7, r = i / 7 | 0, s = Stk.add(x, { p: [h.pos[0] - 1.6 + c * 0.74 + r % 2 * 0.3, 3.55 + r * 0.72, 0.9], s: 0.01, nosh: 1 });
    G.wait(i * 0.035).then(() => {
      pop(s, x === b ? 0.54 : 0.42, 0.18);
      Snd.play("tick", 0.6, note(i % 12));
    });
    return s;
  });
  await G.wait(0.45 + L.length * 0.035);
  h.play(HA.push);
  const g = Math.max(0.05, Math.min(0.16, 1.5 / L.length));
  await Promise.all(P.map(async (s, i) => {
    await G.wait(i * g);
    const e = m.sp.belly(m).map((v, j) => v + rand(-0.5, 0.5) * (j < 2));
    Snd.play("swish", 0.4, 1.2 + i % 4 * 0.1);
    await moveTo(s, e, 0.26, { h: 0.5, spin: 7 });
    FX.sparks(e, 5, { v1: 3.5 });
    if (i % 2 === 0) hurt({ soft: 1, quiet: i % 4, v: 0.5, clip: i % 4 ? CL.poke : CL.pat });
    moveTo(s, [e[0] - rand(0.6, 2.2), 0.2, 1.6], 0.35, { h: 1, spin: 6 }).then(() => shrink(s, 0.2));
  }));
  h.stop();
  await G.wait(0.25);
};
