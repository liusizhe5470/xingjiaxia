"use strict";
const ringOn = (m, s = 0.8, v = 0.8) => {
  const n = Math.max(2, Math.round(s / 0.13));
  m.ring = 1;
  for (let i = 0; i < n; i++) G.wait(i * 0.13).then(() => {
    if (!m.ring) return;
    Snd.play("bell2", v * 0.8, 1 + i % 2 * 0.06);
    const p = m.at("ham", 0, 0.5, 0.1);
    E.spawn({ p, img: 3, s: 0.25, s2: 1.5, life: 0.4, c: [1, 0.85, 0.35], a: 0.7, add: 0.3 });
    if (i % 2) E.spawn({ p, v: [rand(-2, 2), rand(1, 3), 0], g: 5, img: 12, s: 0.13, life: 0.7, c: [1, 0.88, 0.4], add: 0, vr: 3 });
  });
  return G.wait(s).then(() => {
    m.ring = 0;
  });
};
const tick_ = (t) => {
  const s = Math.sin(t * Math.PI * 1.15);
  return Math.sign(s) * Math.min(1, Math.abs(s) * 3.2);
};
const coinTo = (a, b, d = 0.4, h = 1.2, s = 0.3) => {
  const q = Props.coin(a, s);
  return moveTo(q, b, d, { h }).then(() => q);
};
Props.coin = (p, s = 0.3) => {
  const q = Stk.add(Props.coinT, { p: [...p], s });
  q.spin = 0;
  return q;
};
const BK = [[1, 0.22, 0.28], [0.2, 0.5, 1], [1, 0.74, 0.1], [0.2, 0.72, 0.36], [0.58, 0.32, 1], [1, 0.55, 0.12]];
const cube = (p, s, i, r = 0) => Props.add("ice", { p: [...p], s, r: [0, r, 0], tint: [...BK[i % 6], 1] });
Object.assign(SPEC, {
  ling: {
    id: 14,
    file: "m15.bin",
    dt: [1.2, 1.2, 1.2, 0.03],
    name: "闹钟怪·铃铃",
    short: "铃铃",
    theme: "dusk",
    scale: 0.98,
    voice: "ti",
    talk: "丁零零……丁零零……",
    h: 3.5,
    wd: 1.05,
    lid: [0.76, 0.06, 0.12],
    ia: [0.55, 0.88, 1],
    ib: [0.03, 0.2, 0.62],
    shs: ["#ffe9a8", "#ff4a5a", "#ffc22e", "#2a2f7a"],
    shc: [[1, 0.3, 0.36], [1, 0.8, 0.25], [0.95, 0.92, 0.8]],
    thr: ["ball"],
    gst: [12, [1, 0.85, 0.4]],
    idle(t, m) {
      const w = 1 - m.dizzy, k = tick_(t), r = m.ring || 0, z = Math.sin(m.t * 62) * r;
      return { body: [-m.mouth * 0.07, wave(t, 0.57, 0.05) * w, k * 0.045 * w + z * 0.035], hnd1: [0, 0, -t * 0.1 - r * m.t * 2], hnd2: [0, 0, -(Math.floor(t * 1.15) + Math.min(1, t * 1.15 % 1 * 5)) * 0.5236 - r * m.t * 14], blL: [z * 0.1, 0, k * 0.03 + z * 0.1], blR: [z * 0.1, 0, k * 0.03 + z * 0.1], ham: [0, 0, k * 0.1 * w + Math.sin(m.t * 44) * r * 0.55], shL: [wave(t, 1.8, 0.08), 0, 0.05 + k * 0.05], shR: [-wave(t, 1.8, 0.08), 0, -0.05 + k * 0.05], haL: [wave(t - 0.4, 1.8, 0.16), 0, 0], haR: [-wave(t - 0.4, 1.8, 0.16), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("body", 0, 3.36, 0),
    belly: (m) => m.at("body", -0.1, 1.15, 0.95),
    dz: ["body", 3.72, 0, 1],
    tick(m, dt) {
      if (!m.good && !m.sleep) {
        const k = Math.floor(m.t * 1.15);
        if (k !== m.tk_) {
          m.tk_ = k;
          if (G.phase === "intro") Snd.play("tick", 0.5, k % 2 ? 1.1 : 0.9);
        }
      }
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.48);
      if (isFl(p)) return growAt(m, S, [0.04, 2.88, 0.24]);
    }
  },
  fang: {
    id: 15,
    file: "m16.bin",
    dt: [1.2, 1.2, 1.2, 0.03],
    name: "积木怪·搭搭",
    short: "搭搭",
    theme: "dusk",
    scale: 0.94,
    voice: "da",
    talk: "嗒嗒……嗒嗒……",
    h: 3.7,
    wd: 0.92,
    lid: [0.8, 0.1, 0.14],
    ia: [1, 0.82, 0.35],
    ib: [0.5, 0.2, 0.02],
    shs: ["#ffd98a", "#2f7bff", "#ff4a5a", "#35c46a"],
    shc: [[0.25, 0.55, 1], [1, 0.3, 0.36], [1, 0.75, 0.15], [0.25, 0.77, 0.42]],
    thr: ["ball"],
    gst: [6, [1, 0.75, 0.3]],
    // 一块一块叠着，晃来晃去，看着快倒了又没倒
    idle(t, m) {
      const w = 1 - m.dizzy, s = wave(t, 1.5), c = wave(t - 0.35, 1.5), e = wave(t - 0.7, 1.5);
      return { body: [0, s * 0.05 * w, 0], b2: [0, c * 0.1 * w, c * 0.02], "b2:p": [c * 0.045 * w, 0, 0], hd: [-m.mouth * 0.1, e * 0.13 * w, e * 0.035 * w], "hd:p": [e * 0.075 * w, Math.max(0, wave(t, 3)) * 0.02, 0], shL: [s * 0.12, 0, 0.05 + c * 0.06], shR: [-s * 0.12, 0, -0.05 + c * 0.06], haL: [wave(t - 0.4, 1.5, 0.18), 0, 0], haR: [-wave(t - 0.4, 1.5, 0.18), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("hd", 0, 2.1, 0),
    belly: (m) => m.at("body", -0.1, 1.45, 1),
    dz: ["hd", 2.45, 0, 1],
    tick(m, dt) {
      if (m.good && Math.random() < dt * 1.5) E.spawn({ p: m.at("hd", rand(-1.2, 1.2), rand(0.2, 2), 1), v: [0, 0.5, 0], img: 2, s: rand(0.05, 0.1), life: 0.8, c: BK[Math.random() * 6 | 0], add: 0.2, vr: 3 });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 1.255);
      if (isFl(p)) return growAt(m, S, [-0.34, 1.82, 0.2]);
    }
  },
  dang: {
    id: 16,
    file: "m17.bin",
    dt: [1.2, 1.2, 1.2, 0.03],
    name: "存钱罐怪·叮当",
    short: "叮当",
    theme: "dusk",
    scale: 0.96,
    voice: "cg",
    talk: "叮当……叮叮当……",
    h: 3.6,
    wd: 1.1424,
    lid: [0.86, 0.16, 0.34],
    ia: [0.62, 1, 0.6],
    ib: [0.05, 0.42, 0.16],
    shs: ["#ffd9e6", "#ff7ba8", "#e8437c", "#ffc22e"],
    shc: [[1, 0.62, 0.76], [1, 0.82, 0.25], [1, 0.95, 0.97]],
    thr: ["ball"],
    gst: [2, [1, 0.82, 0.3]],
    // 头上那枚金币在投币口里一上一下，隔一会儿跳起来翻一个跟头
    idle(t, m) {
      const s = wave(t, 1.8), c = wave(t, 0.9), w = 1 - m.dizzy, q = m.sleep ? 0 : Math.max(0, t % 3.4 - 2.7) / 0.7, j = Math.sin(q * Math.PI);
      return { body: [s * 0.025 - m.mouth * 0.07, c * 0.08 * w, c * 0.05 * w], "coin:p": [0, 0.06 + s * 0.08 + j * 1.05, 0], coin: [q * 12.566, 0, 0], shL: [s * 0.1, 0, 0.05 + c * 0.07], shR: [-s * 0.1, 0, -0.05 + c * 0.07], haL: [wave(t - 0.4, 1.8, 0.16), 0, 0], haR: [-wave(t - 0.4, 1.8, 0.16), 0, 0] };
    },
    mouth: (m) => m.at("mou", 0, 0, 0.34),
    top: (m) => m.at("body", 0, 3.4, 0),
    belly: (m) => m.at("body", -0.1, 1.1, 1.2),
    dz: ["body", 3.75, 0, 1],
    tick(m, dt) {
      if (Math.random() < dt * 2.2) E.spawn({ p: m.at("coin", rand(-0.35, 0.35), rand(-0.1, 0.4), 0.1), v: [0, 0.2, 0], img: 1, s: rand(0.07, 0.15), life: 0.5, c: [1, 0.92, 0.55], a: 1, add: 0.6 });
    },
    part(m, p, S) {
      if (p.n === "mouth") {
        const k = 0.5 + m.mouth * 0.75;
        return M4.trs(S, 0, (1 - k) * 0.1, 0, 0, 0, 0, 1, k, 1);
      }
      if (p.n === "brow") return browAt(m, S, 2.68);
      if (isFl(p)) return growAt(m, S, [0.44, 2.82, 0.34]);
    }
  }
});
SPECS.push("ling", "fang", "dang");
Object.assign(WEAK, { ling: ["z", "w"], fang: ["k", "g"], dang: ["k", "h"] });
Object.assign(HARD, { ling: ["k"], fang: ["z"], dang: ["w"] });
Object.assign(WALK, {
  // 两只小脚一左一右，走一步响一声
  ling: (t) => {
    const a = t * 6, s = Math.sin(a), c = Math.abs(Math.cos(a));
    return { idle: 0.3, y: c * 0.08, rz: s * 0.13, body: [0.04, s * 0.1, 0], "lgL:p": [0, Math.max(0, s) * 0.28, s * 0.2], "lgR:p": [0, Math.max(0, -s) * 0.28, -s * 0.2], shL: [-0.2 + s * 0.6, 0, 0.12], shR: [-0.2 - s * 0.6, 0, -0.12], ham: [0, 0, s * 0.4] };
  },
  // 一蹦一蹦，积木一块一块地跟着落下来
  fang: (t) => {
    const b = t * 1.9 % 1, h = Math.sin(b * Math.PI), l = Math.max(0, Math.sin((b - 0.12) * Math.PI)), u = Math.max(0, Math.sin((b - 0.22) * Math.PI));
    return { idle: 0.3, y: h * 0.3, "b2:p": [0, Math.max(0, l - h * 0.55) * 0.34, 0], "hd:p": [0, Math.max(0, u - h * 0.4) * 0.46, 0], hd: [0, Math.sin(t * 6) * 0.12, 0], shL: [-0.6 - h * 0.7, 0, 0.35], shR: [-0.6 - h * 0.7, 0, -0.35] };
  },
  dang: (t) => {
    const a = t * 5.5, s = Math.sin(a), c = Math.abs(Math.cos(a));
    return { idle: 0.2, y: c * 0.1, rz: s * 0.11, sy: 1 + (c - 0.5) * 0.06, body: [0.05, s * 0.12, 0], "coin:p": [0, 0.1 + c * 0.42, 0], "lgL:p": [0, Math.max(0, s) * 0.24, s * 0.2], "lgR:p": [0, Math.max(0, -s) * 0.24, -s * 0.2], shL: [-0.2 + s * 0.5, 0, 0.15], shR: [-0.2 - s * 0.5, 0, -0.15] };
  }
});
Object.assign(ENTER, {
  // 静悄悄的，只听见滴答滴答……时间到！丁零零零！
  async ling(m) {
    m.pos = [9.2, 0, 0.3];
    m.ry = -1.25;
    m.stop();
    m.lt = 1;
    m.lid = 1;
    Cam.to({ eye: [1.9, 1.3, 9.8], tgt: [4.6, 1.7, 0], fov: 0.6, shift: 0 }, 0);
    G.tween(0.5, (k) => {
      G.dim = lerp(1, 0.72, k);
    });
    Cam.to({ eye: [0.2, 1.7, 10.4], tgt: [2.2, 1.8, 0], fov: 0.6 }, 2.3);
    m.play(WALK.ling, { loop: true, dur: wdur(m) });
    let i = 0, on = 1;
    const tk = async () => {
      while (on) {
        Snd.play("tick", 1, i++ % 2 ? 1.05 : 0.85);
        Snd.play("step", 0.35, 1.5);
        await G.wait(0.262);
      }
    };
    tk();
    await G.tween(2.3, (k) => {
      m.pos[0] = lerp(9.2, MX, k);
      m.ry = lerp(-1.25, -0.72, k * k);
    }, "lin");
    on = 0;
    m.pos = [MX, 0, 0];
    m.stop();
    await G.wait(0.45);
    m.lt = 0;
    m.at_ = 0.1;
    m.bump(-3);
    await G.wait(0.25);
    G.tween(0.15, (k) => {
      G.dim = lerp(0.72, 1, k);
    });
    m.at_ = 0.5;
    m.lt = 0.28;
    m.mt = 1;
    Cam.shake(1.1);
    FX.flash([MX, 2.6, 0.8], 3.4, [1, 0.85, 0.45]);
    ringOn(m, 1.7, 1);
    m.say("call", 1.1);
    G.wait(0.15).then(() => FX.ring([MX, 2.6, 0.5], 5, [1, 0.85, 0.4]));
    const v = G.wait(1.15).then(() => say("i_ling"));
    m.play((t) => ({ idle: 1, y: Math.abs(Math.sin(t * 13)) * 0.22, rz: Math.sin(t * 26) * 0.07, shL: [-2.3 + Math.sin(t * 30) * 0.25, 0, 0.7], shR: [-2.3 - Math.sin(t * 30) * 0.25, 0, -0.7] }), { dur: 1.7 });
    await G.wait(1.7);
    m.mt = 0;
    thump(0.7, MX);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  },
  // 天上掉下来一块、两块、三块积木，一块一块叠成怪兽
  async fang(m) {
    m.pos = [MX, 0, 0];
    m.ry = -0.6;
    m.stop();
    m.lt = 1;
    m.lid = 1;
    Cam.to({ eye: [0.2, 1.6, 11], tgt: [2.1, 2.2, 0], fov: 0.62, shift: 0 }, 0);
    const Y = [9, 9, 9];
    m.play(() => ({ idle: 0, "body:p": [0, Y[0], 0], "lgL:p": [0, Y[0], 0], "lgR:p": [0, Y[0], 0], "b2:p": [0, Y[1], 0], "hd:p": [0, Y[2], 0], shL: [0.2, 0, 0.55 * Math.min(1, Y[1])], shR: [0.2, 0, -0.55 * Math.min(1, Y[1])] }), { loop: true, dur: 9 });
    for (let i = 0; i < 3; i++) {
      Snd.play("swish", 0.8, 0.8 + i * 0.15);
      await G.tween(0.34, (k) => {
        Y[i] = 9 * (1 - k);
      }, "in");
      Y[i] = 0;
      thump(1.2 - i * 0.2, MX);
      Snd.play("bounce", 0.9, 0.7 + i * 0.2);
      FX.puff([MX, [0.15, 1.2, 2][i], 0.7], 10, { c: BK[i ? i === 1 ? 2 : 0 : 1].map((v2) => 0.5 + v2 * 0.5), v: 3.2 });
      G.tween(0.35, (k) => {
        Y[i] = Math.sin(k * Math.PI) * 0.22 * (1 - k);
      }).then(() => {
        Y[i] = 0;
      });
      await G.wait(0.36);
    }
    await G.wait(0.12);
    m.lt = 0.28;
    m.bump(-2);
    await G.wait(0.35);
    m.at_ = 0.5;
    m.mt = 1;
    m.stop();
    m.say("call", 1.1);
    Cam.shake(0.8);
    const v = G.wait(1.1).then(() => say("i_fang"));
    m.play([[0, { shL: [-0.2, 0, 0.4], shR: [-0.2, 0, -0.4] }], [0.22, { sy: 1.06, y: 0.22, "hd:p": [0, 0.42, 0], "b2:p": [0, 0.2, 0], shL: [-2.6, 0, 0.6], shR: [-2.6, 0, -0.6] }, "out"], [0.45, { sy: 0.94, shL: [-2.4, 0, 0.8], shR: [-2.4, 0, -0.8] }, "in"], [1, { shL: [-2.6, 0, 0.6], shR: [-2.6, 0, -0.6] }], [1.25, {}]], { at: [[0.45, () => {
      Snd.play("bounce", 1, 0.8);
    }]] });
    await G.wait(1.2);
    m.mt = 0;
    m.play((t) => ({ idle: 0.4, hd: [0, Math.min(6.2832, t * 7.4), 0], "hd:p": [0, 0.16 * Math.min(1, t * 6) * (t < 0.8 ? 1 : 0), 0], shL: [-0.3, 0, 0.3], shR: [-0.3, 0, -0.3] }), { dur: 0.95 });
    for (let i = 0; i < 5; i++) {
      Snd.play("tick", 0.9, 0.8 + i * 0.08);
      await G.wait(0.16);
    }
    await G.wait(0.15);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  },
  // 一蹦一蹦地跳过来，每跳一下撒一地金币
  async dang(m) {
    Props.coinT = await Pic.tex("d_coin");
    m.pos = [10.2, 0, 0.3];
    m.ry = -1.15;
    m.stop();
    m.lt = 0.28;
    Cam.to({ eye: [0.6, 1.5, 10.8], tgt: [3.4, 1.9, 0], fov: 0.62, shift: 0 }, 0);
    Cam.to({ eye: [0.2, 1.7, 10.4], tgt: [2.1, 1.9, 0], fov: 0.6 }, 2.2);
    const X = [10.2, 7.4, 4.9, MX], L = [];
    const spill = (x, n) => {
      for (let i = 0; i < n; i++) {
        const q = Props.coin([x, 1.6, 0.4], 0.24), e = [x + rand(-1.8, 0.6), 0.2, rand(0.8, 2.2)];
        L.push(q);
        moveTo(q, e, rand(0.45, 0.65), { h: rand(1.2, 2.2) }).then(() => {
          Snd.play("tick", 0.5, 1.6 + rand(0.3));
          moveTo(q, [e[0] - rand(0.2, 0.5), 0.2, e[2] + 0.1], 0.25, { h: 0.35 });
        });
      }
    };
    for (let i = 0; i < 3; i++) {
      Snd.play("boing", 0.8, 0.8 + i * 0.1);
      await G.tween(0.52, (k) => {
        const h = Math.sin(k * Math.PI);
        m.pos = [lerp(X[i], X[i + 1], k), h * 1.7, 0.3 * (1 - (i + k) / 3)];
        m.r.rz = Math.sin(k * 6.28) * 0.1;
        m.r.sy = 1 + h * 0.1;
      }, "lin");
      m.r.rz = 0;
      m.pos[1] = 0;
      thump(1, X[i + 1]);
      m.r.sy = 0.82;
      m.r.sx = 1.12;
      Snd.play("clank", 0.7, 1.3);
      spill(X[i + 1], 4 + i * 2);
      await G.tween(0.18, (k) => {
        m.r.sy = lerp(0.82, 1, k);
        m.r.sx = lerp(1.12, 1, k);
      }, "back");
    }
    m.pos = [MX, 0, 0];
    m.r.sy = m.r.sx = 1;
    G.tween(0.4, (k) => {
      m.ry = lerp(-1.15, -0.72, k);
    });
    m.mt = 1;
    m.at_ = 0.5;
    m.say("call", 1.1);
    Cam.shake(0.7);
    const v = G.wait(1.1).then(() => say("i_dang"));
    m.play([[0, {}], [0.2, { y: 0.3, sy: 1.08, "coin:p": [0, 1.3, 0], coin: [6.2832, 0, 0], shL: [-2.5, 0, 0.7], shR: [-2.5, 0, -0.7] }, "out"], [0.5, { sy: 0.94, coin: [12.566, 0, 0], shL: [-2.5, 0, 0.7], shR: [-2.5, 0, -0.7] }, "in"], [0.9, { coin: [12.566, 0, 0], shL: [-2.5, 0, 0.7], shR: [-2.5, 0, -0.7] }], [1.1, {}]]);
    await G.wait(1.1);
    m.mt = 0;
    for (let i = 0; i < L.length; i++) {
      const q = L[i], p = m.sp.top(m);
      moveTo(q, [p[0], p[1] - 0.3, p[2] + 0.2], 0.35, { h: 1 }).then(() => {
        q.dead = 1;
        m.bump(0.8);
        Snd.play("clank", 0.45, 1.3 + i % 5 * 0.1);
      });
      await G.wait(0.07);
    }
    await G.wait(0.4);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await v;
  }
});
Object.assign(SORRY, {
  // 太阳出来了，它轻轻敲两下，叫大家起床
  async ling(m) {
    const T = await Pic.tex("sun").catch(() => null);
    m.play((t) => ({ idle: 0.6, rz: Math.sin(t * 3.4) * 0.06, ham: [0, 0, Math.sin(t * 6.8) * 0.5], shL: [-0.4 + Math.sin(t * 3.4) * 0.3, 0, 0.3], shR: [-0.4 - Math.sin(t * 3.4) * 0.3, 0, -0.3] }), { dur: 2.4 });
    if (T) {
      const s = Stk.add(T, { p: [-1.2, 1.2, -1.2], s: 0.01 });
      G.tween(1.5, (k) => {
        s.s = 0.95 * Math.min(1, k * 2);
        s.p[1] = lerp(1, 3.7, k);
      }, "out");
    }
    for (let i = 0; i < 6; i++) {
      Snd.play("bell2", 0.5, note(i) * 0.9);
      const p = m.at("ham", 0, 0.5, 0.1);
      E.spawn({ p, v: [rand(-1.6, -0.4), rand(0.8, 1.6), 0], img: 12, s: 0.18, life: 1.2, c: pick([[1, 0.85, 0.35], [1, 0.6, 0.5], [0.5, 0.8, 1]]), add: 0, vr: 2 });
      await G.wait(0.34);
    }
    G.hero.play(HA.cheer);
    FX.stars([-1.2, 3.7, 0.2], 14, { v: 2.6 });
    await G.wait(0.3);
  },
  // 用积木搭一座小房子送给大家
  async fang(m) {
    const x = -0.35, z = 1.7, H = [[-0.32, 0.28, 0], [0.32, 0.28, 1], [-0.32, 0.84, 2], [0.32, 0.84, 3]], from = m.at("haL", 0, -0.4, 0.3);
    m.play((t2) => ({ idle: 0.3, body: [0.1, 0, 0], hd: [0.1, 0, Math.sin(t2 * 7) * 0.06], shL: [-1.2 + Math.sin(t2 * 9) * 0.4, 0, -0.1], shR: [-1.2 - Math.sin(t2 * 9) * 0.4, 0, 0.1] }), { dur: 2.2 });
    const L = [];
    for (let i = 0; i < 4; i++) {
      const q = cube(from, 0.1, H[i][2]);
      L.push(q);
      G.tween(0.3, (k) => {
        q.s = lerp(0.1, 0.3, k);
      });
      Snd.play("swish", 0.5, 1.2 + i * 0.1);
      await moveTo(q, [x + H[i][0], H[i][1], z], 0.32, { h: 0.9 });
      Snd.play("bounce", 0.7, 0.9 + i * 0.15);
      q.jv = -3;
    }
    const t = await Pic.tex("d_barn").catch(() => null);
    if (t) {
      FX.puff([x, 0.8, z], 12, { c: [1, 1, 1], v: 2.2 });
      L.forEach((q) => {
        q.dead = 1;
      });
      const s = Stk.add(t, { p: [x, 0.95, z], s: 0.01 });
      Snd.play("magic", 0.7, 1.2);
      await pop(s, 1, 0.3);
    }
    FX.stars([x, 1.7, z], 14, { v: 2.6 });
    G.hero.play(HA.cheer);
    await G.wait(0.3);
  },
  // 把金币都还给大家
  async dang(m) {
    Props.coinT = await Pic.tex("d_coin");
    const h = G.hero, X = [[-1.5, 0.24], [-1, 0.24], [-0.5, 0.24], [-1.25, 0.6], [-0.75, 0.6], [-1, 0.96]];
    m.play((t) => ({ idle: 0.4, body: [0.14, 0, Math.sin(t * 9) * 0.05], shL: [-1 + Math.sin(t * 9) * 0.25, 0, 0.1], shR: [-1 - Math.sin(t * 9) * 0.25, 0, -0.1] }), { dur: 1.9 });
    for (let i = 0; i < 6; i++) {
      const p = m.sp.top(m);
      Snd.play("clank", 0.5, 1.2 + i * 0.1);
      coinTo([p[0], p[1] - 0.2, p[2]], [X[i][0], X[i][1], 1.6], 0.5, 1.6).then((q) => {
        Snd.play("tick", 0.8, 1.3 + i * 0.1);
        q.jv = -2;
      });
      m.bump(1);
      await G.wait(0.24);
    }
    await G.wait(0.5);
    FX.stars([-1, 1.4, 1.7], 16, { v: 2.6 });
    Snd.play("yay", 0.6);
    h.play(HA.cheer);
    await G.wait(0.3);
  }
});
const MATE5 = {
  async ling(q, m, o) {
    const n = 2 + o.lv;
    q.play((t) => ({ idle: 0.6, y: Math.abs(Math.sin(t * 12)) * 0.16, rz: Math.sin(t * 25) * 0.06, shL: [-2.2, 0, 0.6], shR: [-2.2, 0, -0.6] }), { dur: 1.2 });
    ringOn(q, 1.2, 1);
    await G.wait(0.3);
    for (let i = 0; i < n; i++) {
      const last = i === n - 1, a = q.at("ham", 0, 0.4, 0.4), b = m.sp.belly(m);
      E.spawn({ p: a, v: b.map((v, j) => (v - a[j]) / 0.34), img: 3, s: 0.5, s2: 2, life: 0.36, c: [1, 0.85, 0.35], add: 0.3, fade: (k) => 1 - k * k });
      await G.wait(0.32);
      popNum(i + 1, [m.pos[0] - 0.7, 3 + i % 2 * 0.4, 1.2]);
      hurt({ soft: !last, big: last, v: 0.6, clip: last ? CL.flip : CL.poke, c: [1, 0.85, 0.4] });
    }
    await G.wait(0.8);
  },
  async fang(q, m, o) {
    const n = 3 + o.lv;
    q.play((t) => ({ idle: 0.4, y: Math.abs(Math.sin(t * 9)) * 0.1, hd: [0, Math.sin(t * 9) * 0.2, 0], shL: [-2.4, 0, 0.5], shR: [-2.4, 0, -0.5] }), { dur: 1.3 });
    for (let i = 0; i < n; i++) {
      const last = i === n - 1, x = m.pos[0] + rand(-0.5, 0.4), c = cube([x, 7.5, 0.5], last ? 0.62 : 0.36, i, rand(1));
      Snd.play("swish", 0.5, 0.9 + i * 0.1);
      await moveTo(c, [x, 2.4, 0.5], 0.26, { ez: "in", spin: 3 });
      Snd.play("bounce", 0.9, 0.7 + i * 0.12);
      popNum(i + 1, [m.pos[0] - 0.7, 3 + i % 2 * 0.4, 1.2]);
      hurt({ soft: !last, big: last, v: 0.6, clip: last ? CL.squash : CL.poke, c: BK[i % 6] });
      moveTo(c, [x + (i % 2 ? 1.8 : -1.8), 0.3, 1.2], 0.45, { h: 1, spin: 6 }).then(() => shrink(c, 0.25));
    }
    await G.wait(0.9);
  },
  async dang(q, m, o) {
    Props.coinT = await Pic.tex("d_coin");
    const n = 5 + o.lv * 2;
    q.play((t) => ({ idle: 0.4, body: [-0.1 + Math.sin(t * 26) * 0.05, 0, 0], shL: [-1.3, 0, 0.2], shR: [-1.3, 0, -0.2] }), { dur: 1.2 });
    q.mt = 1;
    for (let i = 0; i < n; i++) {
      const last = i === n - 1, a = q.sp.mouth(q), b = m.sp.belly(m), c = Props.coin(a, last ? 0.6 : 0.32);
      Snd.play("tick", 0.9, 1.2 + i % 5 * 0.12);
      moveTo(c, [b[0] - 0.4, b[1] + rand(-0.4, 0.5), b[2] + 0.3], 0.26).then(() => {
        FX.sparks([...c.p], 6, { v1: 3.5 });
        if (i % 2 === 0 || last) hurt({ soft: !last, big: last, v: 0.5, clip: last ? CL.toss : CL.poke, c: [1, 0.82, 0.3] });
        popNum(i + 1, [m.pos[0] - 0.7, 3 + i % 2 * 0.4, 1.2]);
        moveTo(c, [c.p[0] - rand(0.4, 1.6), 0.24, 1.7], 0.4, { h: 1.2 }).then(() => shrink(c, 0.3));
      });
      await G.wait(0.13);
    }
    q.mt = 0;
    await G.wait(1);
  }
};
Object.assign(CARDTX, { ling: "头上顶着两个大铃铛。以前半夜乱响，吵得大家睡不着，现在早上轻轻叫大家起床。", fang: "一块一块积木叠起来的。以前爱把别人的东西推倒，现在帮大家搭房子。", dang: "肚子里装满金币。以前把大家的钱都吃掉，现在一枚一枚还给大家。" });
Object.assign(MUS, { ling: "toy", fang: "toy", dang: "candy" });
Object.assign(LINES, { i_ling: "丁零零！闹钟怪来啦！准备战斗！", i_fang: "嗒嗒嗒！积木怪来啦！准备战斗！", i_dang: "叮叮当！存钱罐怪来啦！准备战斗！", e_ling: "它说对不起，要轻轻叫大家起床！", e_fang: "它说对不起，要给大家搭房子！", e_dang: "它说对不起，要把金币还给大家！" });
