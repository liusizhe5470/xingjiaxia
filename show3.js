"use strict";
Object.assign(Book.pics, {
  zh18: ["帽", "衣", "鞋", "男", "女"],
  zh19: ["衣", "鞋"],
  zh20: ["伞", "家", "窗", "床", "灯", "桌", "chair", "房"],
  zh22: ["龟", "左", "右", "桥"],
  zh23: ["杯", "茶", "饼", "糖", "牙", "菜", "brush"],
  zh24: ["猴"],
  zh25: ["生", "d_bag", "肉", "草", "帽", "衣", "鞋"],
  zh26: ["*../t/sh_wala", "*../t/fn_wala", "*../t/sh_xue", "*../t/fn_xue", "*../t/sh_hong", "*../t/fn_hong", "*../t/sh_ali", "*../t/fn_ali"],
  en18: ["house", "bell", "chair", "soap", "brush"],
  en19: ["juice"],
  en20: ["mouse", "owl", "penguin", "deer", "snail", "snake", "rabbit"],
  en21: ["snail", "train"],
  en22: ["robot", "drum", "kite", "balloon"],
  en23: ["school", "pencil", "ruler", "crayon", "desk", "teacher"],
  en25: ["lion", "bear"],
  en26: ["king", "queen", "castle", "dragon"]
});
Object.assign(Book.spots, { zh20: ["dusk", "farm"] });
Object.assign(Art, {
  // 一道彩虹
  bow: () => Art.cv(1024, 512, (x) => {
    const C = ["#ff4d5e", "#ff9a2e", "#ffd83a", "#4fd06a", "#3fa4ff", "#5a6bff", "#a86bff"];
    x.lineCap = "round";
    C.forEach((c, i) => {
      x.beginPath();
      x.arc(512, 500, 476 - i * 34, Math.PI, 0);
      x.lineWidth = 36;
      x.strokeStyle = c;
      x.stroke();
    });
    x.lineWidth = 6;
    x.strokeStyle = "rgba(255,255,255,.75)";
    x.beginPath();
    x.arc(512, 500, 486, Math.PI, 0);
    x.stroke();
    x.strokeStyle = "rgba(255,255,255,.35)";
    x.beginPath();
    x.arc(512, 500, 254, Math.PI, 0);
    x.stroke();
  }),
  // 一扇门：关着的、开着的
  door: (c, open) => Art.cv(384, 640, (x) => {
    const C = hexc(c), R = (a, b, w, h, r, f) => {
      x.fillStyle = f;
      x.beginPath();
      x.moveTo(a + r, b);
      x.arcTo(a + w, b, a + w, b + h, r);
      x.arcTo(a + w, b + h, a, b + h, r);
      x.arcTo(a, b + h, a, b, r);
      x.arcTo(a, b, a + w, b, r);
      x.fill();
    };
    R(14, 14, 356, 622, 34, "#fff4df");
    R(36, 36, 312, 600, 22, open ? "#241a5c" : mixc(C, [40, 0, 20], 0.25));
    if (open) {
      const g2 = x.createLinearGradient(0, 0, 0, 640);
      g2.addColorStop(0, "#2c2378");
      g2.addColorStop(1, "#5a4bc0");
      R(46, 46, 292, 590, 16, g2);
      x.fillStyle = "#fff";
      for (const [u, v, r] of [[90, 120, 5], [180, 90, 4], [280, 150, 6], [220, 220, 4], [110, 240, 4]]) {
        x.beginPath();
        x.arc(u, v, r, 0, 7);
        x.fill();
      }
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(36, 36);
      x.lineTo(110, 84);
      x.lineTo(110, 622);
      x.lineTo(36, 636);
      x.fill();
      return;
    }
    const g = x.createLinearGradient(36, 0, 348, 0);
    g.addColorStop(0, mixc(C, [255, 255, 255], 0.22));
    g.addColorStop(1, c);
    R(46, 46, 292, 590, 16, g);
    for (const [a, b, h] of [[78, 84, 210], [78, 336, 250]]) {
      R(a, b, 228, h, 18, mixc(C, [40, 0, 20], 0.22));
      R(a + 10, b + 10, 208, h - 20, 12, mixc(C, [255, 255, 255], 0.1));
    }
    Art.ball(x, 300, 330, 22, "#ffd23c");
  }),
  // 斑马线
  zebra: () => Art.cv(1024, 160, (x) => {
    for (let i = -4; i < 5; i++) {
      x.fillStyle = "rgba(255,253,246,.94)";
      x.beginPath();
      x.moveTo(512 + i * 92 - 27, 8);
      x.lineTo(512 + i * 92 + 27, 8);
      x.lineTo(512 + i * 122 + 36, 152);
      x.lineTo(512 + i * 122 - 36, 152);
      x.fill();
    }
  }),
  // 一张纸，上面没有画／画着红红的一道／一颗大红星
  sheet: (k) => Art.cv(512, 512, (x) => {
    x.fillStyle = "rgba(40,20,80,.35)";
    x.fillRect(34, 38, 456, 456);
    x.fillStyle = "#fffdf4";
    x.fillRect(24, 24, 456, 456);
    x.lineCap = x.lineJoin = "round";
    x.strokeStyle = "#ff3b3b";
    if (k === 1) {
      x.lineWidth = 40;
      x.beginPath();
      for (let i = 0; i < 9; i++) x.lineTo(i % 2 ? 420 : 90, 90 + i * 40);
      x.stroke();
    }
    if (k === 2) {
      x.fillStyle = "#ff3b3b";
      x.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -1.5708 + i * 0.62832, r = i % 2 ? 84 : 190;
        x.lineTo(252 + Math.cos(a) * r, 270 + Math.sin(a) * r);
      }
      x.closePath();
      x.fill();
      x.lineWidth = 16;
      x.stroke();
      x.strokeStyle = "rgba(255,255,255,.55)";
      x.lineWidth = 7;
      for (let i = 0; i < 6; i++) {
        x.beginPath();
        x.moveTo(170 + i * 26, 190 + i * 8);
        x.lineTo(150 + i * 26, 350 - i * 6);
        x.stroke();
      }
    }
  }),
  // 一大片红蜡笔
  scrib: () => Art.cv(512, 256, (x) => {
    x.lineCap = x.lineJoin = "round";
    x.strokeStyle = "#ff3434";
    x.lineWidth = 34;
    x.beginPath();
    for (let i = 0; i < 12; i++) x.lineTo(40 + i * 39, i % 2 ? 210 : 50);
    x.stroke();
    x.strokeStyle = "rgba(255,190,190,.6)";
    x.lineWidth = 5;
    x.beginPath();
    for (let i = 0; i < 12; i++) x.lineTo(34 + i * 39, i % 2 ? 200 : 42);
    x.stroke();
  })
});
const RAW = (n) => Pic.T.get(n), TINTB = [[1, 0.45, 0.3, 0.62], [0.4, 0.85, 1, 0.62], [0.62, 1, 0.42, 0.55], [1, 0.8, 0.22, 0.62], [0.85, 0.5, 1, 0.62]];
const flash_ = (x, y = 0) => {
  Snd.play("crack", 0.8, 1.2);
  Snd.play("big", 0.45, 1.4);
  FX.flash([x, 2.6, 0.4], 3, [1, 0.95, 0.5]);
  E.spawn({ p: [x, 2.6 + y, 0.7], img: 6, s: 1.5, life: 0.38, c: [1, 0.93, 0.35], a: 1, add: 0.5 });
  FX.sparks([x, 1 + y, 0.7], 18, { v: 6 });
};
const icy = (x, n = 7) => {
  for (let i = 0; i < n; i++) E.spawn({ p: [x + rand(-0.7, 0.7), 3.6, rand(0.2, 1.2)], v: [rand(-0.3, 0.3), rand(-7, -5), 0], img: 11, s: rand(0.12, 0.24), life: 0.7, c: [0.75, 0.95, 1], a: 1, add: 0.3, vr: rand(-6, 6) });
  Snd.play("freeze", 0.7, 1.3);
};
const notes_ = (p) => {
  for (let i = 0; i < 5; i++) E.spawn({ p: [p[0] + rand(-0.4, 0.4), p[1], p[2] + 0.4], v: [rand(-0.6, 0.6), rand(1, 2), 0], img: pick([1, 7]), s: rand(0.1, 0.2), life: 1.3, c: pick([[1, 0.5, 0.7], [0.5, 0.8, 1], [1, 0.85, 0.3], [0.5, 1, 0.6]]), add: 0, vr: rand(-2, 2) });
};
const whirl = (v, x, d = 0.9, n = 2, o = {}) => {
  Snd.play("swish", 0.8, 1.2);
  Snd.play("wind", 0.35, 1.6);
  const r0 = v.r;
  G.tween(d, (k) => {
    v.r = r0 + n * 6.2832 * k * (x > v.x ? 1 : -1);
  }, "io").then(() => {
    v.r = r0;
  });
  return v.to(x, d, Object.assign({ fn: () => {
    if (Math.random() < 0.3) FX.puff([v.x, 0.06, v.z + 0.3], 1, { s: 0.6 });
  } }, o));
};
const shout_ = (v) => {
  v.q.mt = 1;
  v.say("mad", 1);
  Cam.shake(0.5);
  E.spawn({ p: [v.top[0] * 0.9, v.y + v.H * 0.55 * v.s, v.z + 1], img: 4, s: 0.3, s2: 2.6, life: 0.5, c: [1, 0.95, 0.8], a: 0.8 });
  return G.wait(0.7).then(() => {
    v.q.mt = 0.1;
  });
};
const on_ = (S, i, b, ox = 0, oy = 1, oz = 0.3, h = 1) => i.ride ? i.hop(0.35, 0.3) : S.board(i, b, ox, oy, oz, h);
const rainbow_ = (S, o = {}) => S.art("bow", Art.bow, 0, 2.3, Object.assign({ w: 2, f: 0.96, y: 0.35, z: -1.9, nosh: 1 }, o));
const grid_ = (S, i, on, c = [0.05, 0.04, 0.16, 0.94]) => {
  i.q.f = on ? c : [1, 1, 1, 0];
};
SHOW.zh.push(
  /* 大大的帽 */
  [
    (S) => {
      S.h(-3.4, 0.95, { c: "我" });
      S.p("帽", -0.9, 0.95, { by: 2, c: "帽", y: 0.1, z: 1 });
      S.p("衣", 1.2, 1, { by: 4, c: "衣", y: 0.1, z: 1 });
      S.p("鞋", 3.4, 0.85, { by: 6, c: "鞋", z: 1 });
      S.on("我", () => G.hero.play(HA.cheer));
    },
    (S) => {
      const v = S.m(1.2, 1.02, { c: "他" }), h = S.h(-3.4, 0.9, { c: "我" }), a = S.p("帽", -3.4, 0.55, { y: 2.6, z: 0.9, c: "帽" });
      S.on("头", () => v.big(1.12)).on("大", () => v.hop()).at(5, () => {
        h.hop();
      }).at(7, () => {
        if (!a.ride) on_(S, a, v, 0, 0.9, 0.5, 0.8).then(() => {
          a.s1 = a.s = 0.42;
          Snd.play("squeak", 0.8, 1.5);
        });
        else a.hop(0.3);
      }).on("小", () => {
        a.small(0.7);
        v.shake();
      });
    },
    (S) => {
      const v = S.m(0.4, 0.92), a = S.p("帽", 0.4, 1.5, { hold: 1, y: 5, z: 0.9, c: "帽" });
      S.h(-3.4, 0.8);
      S.on("来", () => {
        if (!a.ride) {
          a.s = a.s1;
          a.y = 4.6;
          on_(S, a, v, 0, 0.8, 0.55, 0.2).then(() => {
            v.q.bump(4);
            Snd.play("boing", 0.9, 0.8);
            thump(0.5, 0.4);
          });
        } else a.hop(0.4);
      }).on("看", () => {
        v.hearts(6);
        v.say("joy");
        S.party();
      });
    },
    (S) => {
      const v = S.m(0.4, 0.98), a = S.p("帽", -2.6, 0.8, { z: 1.4, c: "帽" }), b = S.p("鞋", 3.4, 0.62, { z: 1.4, c: "鞋" });
      S.on("帽", () => a.hop(0.4)).on("足", () => {
        a.to(-0.35, 0.5, { y: -0.1, z: 1.9, h: 0.8 }).then(() => {
          v.q.bump(2);
          Snd.play("boing", 0.7, 1.2);
        });
      }).on("鞋", () => b.hop(0.4)).on("耳", () => {
        b.to(1.35, 0.55, { y: 2.1, z: 1.3, h: 0.7 }).then(() => {
          v.q.bump(3);
          Snd.play("boing", 0.8, 1.5);
          v.shake();
        });
      });
      S.h(-3.9, 0.75);
    },
    (S) => {
      const v = S.m(0.2, 1.12, { c: ["他", "牙"] });
      S.on("笑", () => v.laugh()).on("牙", () => {
        v.q.mt = 0.9;
        Snd.play("magic", 0.8, 1.4);
        const p = v.q.sp.mouth(v.q);
        for (let i = 0; i < 3; i++) G.wait(i * 0.14).then(() => S.spark([p[0] + rand(-0.3, 0.3), p[1] + rand(-0.1, 0.2), p[2] + 0.4], 8));
        G.wait(1.4).then(() => {
          v.q.mt = 0.1;
        });
      }).on("白", () => v.big(1.06));
    },
    (S) => {
      const v = S.m(0, 0.86, { by: 8, c: "他" });
      const a = S.p("男", -3.1, 1.05, { by: 0, c: "男", z: 1.1 }), b = S.p("女", 3.1, 1.05, { by: 4, c: "女", z: 1.1 });
      S.on("左", () => a.hop(0.5)).on("右", () => b.hop(0.5)).on("中", () => {
        v.hop();
        a.hearts(4);
        b.hearts(4);
        S.party();
        v.say("laugh", 0.8);
      });
    }
  ],
  /* 大手和小手 */
  [
    (S) => {
      const h = S.h(-2.2, 1, { c: ["小", "手#1"] }), v = S.m(2, 0.98, { c: ["大", "手#2"] }), c = (x, y, k) => {
        Snd.play("pop", 0.9, k);
        FX.stars([x, y, 1.4], 6, { v: 2.4 });
      };
      for (const i of [2, 3]) S.at(i, () => {
        h.q.play(HA.cheer, { dur: 0.5 });
        c(-1.9, 1.9, 1.5);
      });
      for (const i of [6, 7]) S.at(i, () => {
        v.q.play(MA.squeeze, { dur: 0.6 });
        v.q.bump(2);
        c(2, 1.7, 0.8);
        Snd.play("drums", 0.5, 1);
        Cam.shake(0.25);
      });
    },
    (S) => {
      const h = S.h(-2.9, 0.95, { c: ["小", "手#1"] }), v = S.m(2.8, 0.95, { c: ["大", "手#2"], z: 0.2 }), t = S.t("pot", 0, 1.5, { tint: [0.16, 0.52, 1, 0.7], r: 0, z: 0.8 });
      S.art("foam", Art.foam, 0, 0.72, { w: 2, f: 0, y: 1.72, z: 1.25, nosh: 1 });
      S.bub(() => [t.x, t.top[1] + 0.3, t.z + 0.5], 0.35);
      for (const i of [2, 3]) S.at(i, () => {
        h.q.play(HA.push, { dur: 0.5 });
        splash([-0.7, 2, 1.3], 8);
        Snd.play("water", 0.5, 1.4);
      });
      for (const i of [6, 7]) S.at(i, () => {
        v.q.play(MA.squeeze, { dur: 0.6 });
        splash([0.7, 2.1, 1.3], 34);
        Snd.play("water", 1, 0.8);
        t.shake(0.4, 0.06);
      });
      S.at(7, () => {
        h.q.wet = 1;
        h.shake();
        v.say("laugh", 0.8);
      });
    },
    (S) => {
      const v = S.m(0.4, 1, { c: "他" }), a = S.p("衣", -3.2, 0.72, { c: "衣", y: 0.2, z: 1.2 }), b = S.p("鞋", 3.4, 0.6, { c: "鞋", z: 1.4 });
      S.on("衣", () => {
        a.to(0.4, 0.5, { y: 0.55, z: 1.75, h: 0.6 }).then(() => {
          a.size(0.86, 0.2);
          v.q.bump(2);
          Snd.play("pop", 0.8, 1.1);
        });
      }).on("穿", () => v.hop()).at(5, () => {
        b.hop(0.4);
      }).on("手", () => {
        b.to(1.9, 0.5, { y: 1.35, z: 1.5, h: 0.7 }).then(() => {
          v.q.bump(3);
          Snd.play("boing", 0.9, 1.3);
          v.shake();
          v.say("laugh", 0.8);
        });
      });
    },
    (S) => {
      const c = S.t("car", 0, 1.35, { r: 0, z: 0.6, c: "车" }), h = S.h(-2.5, 0.92, { c: "我", z: 0.7 }), v = S.m(3.2, 0.82, { c: "他", z: 0.2 }), all = (d) => [c, h, v].forEach((q) => q.to(q.x + d, 0.7, { ez: "out" }));
      S.on("推", () => {
        h.q.play(HA.push, { dur: 0.9 });
        c.shake(0.5, 0.05);
        Snd.play("h_hei", 0.6);
      }).on("拉", () => {
        v.q.play(MA.lift, { dur: 0.9 });
        v.say("mad", 0.7);
        c.shake(0.5, 0.07);
      }).on("走", () => {
        if (c.x < 1) {
          all(1);
          Snd.play("engine", 0.8, 1.1);
          Snd.play("honk", 0.5);
          FX.puff([-1.4, 0.1, 0.9], 8, { v: 2 });
        }
      }).at(6, () => {
        h.hop();
        v.hop();
        S.party();
      });
    },
    (S) => {
      S.snow(1);
      const h = S.h(-3, 0.95), v = S.m(2.6, 0.95), ball = (a, b, r) => {
        const q = S.t("snowball", a, 0.42, { y: 1.5, z: 1.1 });
        q.s = q.s1;
        q.to(b, 0.38, { y: 1.3, h: 0.9, ez: "lin" }).then(() => {
          q.s = q.s1 = 0;
          Snd.play("splat", 0.7, 1.3);
          snowAt([b, 1.8, 1], 14, 3);
          r();
        });
        Snd.play("swish", 0.7, 1.3);
      };
      S.on("打", () => ball(-2.6, 2.6, () => v.shake())).on("雪", () => {
        h.q.play(HA.cast, { dur: 0.5 });
      }).at(2, () => ball(2.2, -3, () => h.shake())).on("好", () => {
        v.hop();
      }).at(6, () => {
        v.laugh();
        h.laugh();
        S.party();
      });
    },
    (S) => {
      const a = S.t("cat", -3.2, 1.1, { c: ["猫"] }), b = S.t("dog", -0.7, 1.1, { c: ["狗"] }), v = S.m(2.7, 0.95, { c: "他" });
      S.on("听", () => {
        [a, b].forEach((q) => q.hop(0.3));
        v.q.gt = [-0.4, 0.1];
      }).at(3, () => {
        Snd.play("meow", 0.9, 1.2);
        a.jump(0.4, 0.3, 2);
        notes_(a.top);
      }).at(6, () => {
        Snd.play("woof", 0.9, 1.2);
        b.jump(0.4, 0.3, 2);
        notes_(b.top);
      }).at(8, () => {
        v.q.mt = 1;
        v.say("joy", 1);
        v.hop();
        for (let i = 0; i < 4; i++) G.wait(i * 0.15).then(() => notes_(v.top));
        a.shake();
        b.shake();
        G.wait(1).then(() => {
          v.q.mt = 0.1;
        });
      });
    },
    (S) => {
      const v = S.m(1.3, 1.02, { c: ["大", "手"] }), h = S.h(-3.4, 0.95);
      S.on("说", () => {
        v.q.mt = 0.7;
        v.say("call", 0.8);
        G.wait(0.6).then(() => {
          v.q.mt = 0.1;
        });
      }).on("来", () => {
        v.q.play(MA.squeeze, { dur: 0.8 });
        h.to(-0.9, 0.7, { h: 0.3, n: 3 });
      }).on("抱", () => {
        h.x < -0.4 && h.to(-0.35, 0.3);
        v.q.play(MA.squeeze, { dur: 0.9 });
        v.hearts(9);
        h.hearts(5);
        v.say("joy", 0.7);
      });
    }
  ],
  /* 他来我家 */
  [
    (S) => {
      S.p("家", 3, 1.55, { z: -0.8, c: "家" });
      const v = S.m(-2.9, 0.82, { by: 4, c: "他" }), u = S.p("伞", -2.9, 0.95, { hold: 1, z: 1, c: "伞" });
      for (const [x, y, s] of [[-3, 3.7, 1.2], [0, 3.95, 1.4], [3.4, 3.8, 1.1]]) S.cloud(x, y, s, { by: 1, c: "雨" });
      S.on("雨", () => S.once("r", () => S.rain(1.5))).on("拿", () => {
        if (!u.ride) {
          u.s = u.s1;
          S.sit(u, v, 0, 0.94, 0.5);
          Snd.play("pop", 0.8);
        } else u.hop(0.2);
      }).on("来", () => {
        v.to(Math.min(0.6, v.x + 1.8), 0.8, { h: 0.25, n: 3 });
        Snd.play("step", 0.4, 1.4);
      }).on("家", () => S.h && v.say("joy", 0.6));
    },
    (S) => {
      S.p("窗", 3.7, 0.7, { y: 1.5, z: -0.6 });
      S.art("dr0", () => Art.door("#c8703a", 1), -3.3, 1.75, { w: 0.6, f: 0.98, z: -0.9 });
      const v = S.m(-3.3, 0.72, { z: -0.2 }), h = S.h(3, 0.9), c = S.p("chair", 0.4, 0.85, { z: 0.5 });
      let n = 0;
      S.on("来", () => {
        n++;
        h.q.play(HA.salute, { dur: 0.8 });
        v.to(n === 1 ? -2.4 : -1.5, 0.5, { h: 0.4, z: 0.3 + n * 0.3 });
        Snd.play("bounce", 0.6, 0.8);
      }).on("坐", () => {
        if (v.sat) return v.hop();
        v.sat = 1;
        v.to(0.4, 0.55, { y: 1.05, z: 0.9, h: 1 }).then(() => {
          Snd.play("squeak", 0.9, 0.7);
          c.sy = 0.72;
          v.y = 0.72;
          thump(0.6, 0.4);
          v.hop();
        });
      });
    },
    (S) => {
      const P = [["桌", -3.7, 0.8, 0], ["灯", -1.9, 0.62, 1.9], ["窗", 2, 0.72, 1.7], ["床", 3.7, 0.85, 0]].map(([n, x, s, y]) => S.p(n, x, s, { c: n, y, z: -0.2 })), v = S.m(0.1, 0.92, { c: "他", z: 0.8 });
      P.forEach((q, i) => S.on(["桌", "灯", "窗", "床"][i], () => {
        v.q.gt = [q.x > 0 ? 0.7 : -0.7, q.y > 1 ? 0.35 : -0.1];
        v.r = q.x > 0 ? 0.55 : -0.55;
        q.big(1.18);
        if (i === 1) FX.flash([q.x, 2.6, 0.6], 1.6, [1, 0.85, 0.5]);
        if (i === 3) v.hop();
      }));
    },
    (S) => {
      const b = S.p("床", 0, 1.2, { c: "床", z: 0.3 }), v = S.m(3.3, 1, { c: "他", z: 0.2 });
      S.h(-3.6, 0.85);
      S.on("小", () => {
        b.small(0.75);
        v.q.gt = [-0.5, -0.2];
      }).on("他", () => {
        if (v.sat) return v.hop();
        v.sat = 1;
        v.to(0, 0.6, { y: 1.3, z: 0.5, h: 1.2 }).then(() => {
          thump(0.9, 0);
          Snd.play("squeak", 0.9, 0.6);
          G.tween(0.25, (k) => {
            b.sy = 1 - 0.5 * k;
            v.y = 1.3 - 0.75 * k;
          }, "bounce");
        });
      }).on("大", () => {
        v.big(1.12);
        v.say("joy", 0.7);
      });
    },
    (S) => {
      const b = S.p("床", -1.9, 1.25, { z: 0.3 }), l = S.p("灯", 3.9, 0.7, { y: 1.8, z: -0.2, c: "灯" }), h = S.h(-1.9, 0.6, { z: 0.8, y: 1.05 }), v = S.m(1.6, 0.86, { z: 0.4 });
      S.night(0.3);
      S.on("关", () => {
        Snd.play("tick", 1, 0.6);
        S.night(1);
        grid_(S, l, 1);
        S.once("l", () => Snd.play("lull", 0.7));
        twinkle(S);
      }).on("睡", () => {
        v.q.lt = 0.95;
        v.q.play(MA.bow, { dur: 1.2 });
        S.once("z", () => {
          S.zzz(v);
          S.zzz(h);
        });
        Snd.play("snore", 0.6);
        h.q.ft.open = 0.05;
      });
    },
    (S) => {
      S.night(0.9);
      twinkle(S);
      starN(S, 6, { y: 2.6, h: 1.3 });
      const b = S.p("床", -0.6, 1.35, { c: "床", z: 0.3 }), v = S.sit(S.m(-0.6, 0.5), b, 0.02, 0.46, 0.25), a = S.p("房", 3.4, 0.95, { c: "房", z: 0.4 });
      v.q.lt = 0.8;
      S.zzz(v);
      S.on("飞", () => {
      }).at(3, () => {
        b.bob = 0.14;
        b.to(-0.6, 1.1, { y: 0.9 });
        G.tween(1.2, (k) => {
          b.rz = Math.sin(k * 6) * 0.12;
        }, "lin");
        Snd.play("fly", 0.7, 0.8);
      }).at(6, () => {
        a.bob = 0.16;
        a.to(3.2, 1, { y: 1.6 });
        G.tween(1.2, (k) => {
          a.rz = Math.sin(k * 6) * 0.16;
        }, "lin");
        Snd.play("fly", 0.7, 1.1);
      });
    },
    (S) => {
      Book.at("farm");
      S.t("sun", 3.4, 0.8, Object.assign({}, SUN, { by: 0 }));
      S.p("家", -2.6, 1.6, { z: -1.1, c: "家" });
      const h = S.h(-3.6, 0.8, { z: 1.2 }), v = S.m(-1, 0.84, { c: "他" });
      S.on("起", () => {
        v.hop();
        Snd.play("up", 0.7);
      }).on("出", () => {
        v.to(0.6, 0.7, { h: 0.3, n: 2 });
      }).on("回", () => {
        v.to(2.6, 0.8, { h: 0.3, n: 3 });
        v.say("joy", 0.8);
      }).at(8, () => {
        h.q.play(HA.salute, { dur: 1 });
        v.hearts(6);
      });
    }
  ],
  /* 不怕不怕 */
  [
    (S) => {
      const v = S.m(6.4, 1.05, { c: "他" });
      S.h(-3.4, 0.85);
      S.on("来", () => {
        v.x > 5 ? whirl(v, 1.6, 1, 3) : v.hop();
      }).on("叫", () => {
        shout_(v);
        G.hero.play(HA.brace, { dur: 0.8 });
      });
    },
    (S) => {
      const v = S.m(3.6, 0.9, { z: -0.4 }), a = S.t("cat", -3.4, 1.05, { c: "猫" }), b = S.t("dog", -1.4, 1.05, { c: "狗" }), c = S.t("bunny", 0.6, 1.05, { c: "兔", z: 1.2 });
      S.on("怕#1", () => {
        a.shake(0.8, 0.16);
        Snd.play("meow", 0.7, 1.5);
      }).on("怕#2", () => {
        b.shake(0.8, 0.16);
        Snd.play("woof", 0.6, 1.6);
      }).on("跑", () => dash_(c, 3.6, 1, 0.5, 5));
      S.at(0, () => {
        v.q.mt = 0.6;
        v.say("mad", 0.5);
      });
    },
    (S) => {
      const h = S.h(-1.2, 0.82, { c: "我" }), v = S.m(3, 0.92), b = S.t("boulder", -3.6, 0.72, { z: 0.9 });
      S.on("怕", () => {
        h.hop();
      }).on("力", () => {
        if (b.ride) return b.hop(0.4);
        h.q.play(HA.power, { dur: 1.2 });
        b.to(-1.2, 0.5, { y: 2.6, z: 0.6, h: 0.4 }).then(() => {
          S.sit(b, h, 0, 1.02, 0.2);
          thump(0.5, -1.2);
          Snd.play("h_haa", 0.8);
          v.q.gt = [-0.4, 0.4];
          v.q.open = 1;
        });
      }).on("大", () => h.big && Snd.play("grow", 0.6));
    },
    (S) => {
      const v = S.m(2.4, 1, { c: "他" }), h = S.h(-2.4, 1, { c: "我" });
      S.on("叫#1", () => shout_(v)).on("叫#2", () => {
        h.q.play(HA.power, { dur: 0.8 });
        Snd.play("h_haa", 1);
        FX.wave && 0;
        E.spawn({ p: [-1.6, 2, 1.4], img: 4, s: 0.3, s2: 2, life: 0.5, c: [0.8, 0.95, 1], a: 0.8 });
      }).on("跳#1", () => {
        v.jump(1.3, 0.55).then(() => thump(1.1, 2.4));
      }).on("跳#2", () => {
        h.jump(1.6, 0.6).then(() => thump(0.8, -2.4));
        Snd.play("h_yaa", 0.7);
      });
    },
    (S) => {
      const v = S.m(1, 1.05, { c: ["大", "王", "他"] }), b = S.sit(S.t("bug", 1, 0.42, { tint: TINTB[2], c: ["小", "虫"] }), v, -0.12, 0.6, 1.5);
      S.h(-3.4, 0.9);
      S.on("哭", () => v.cry()).on("怕", () => {
        v.shake();
        v.q.gt = [0, -0.2];
      }).on("虫", () => {
        b.hop(0.3);
        Snd.play("squeak", 0.8, 1.7);
      });
    },
    (S) => {
      const v = S.m(1.4, 1), h = S.h(-1.6, 1), b = S.sit(S.t("bug", 1.4, 0.42, { tint: TINTB[2], c: ["小", "虫"] }), v, -0.12, 0.6, 1.5);
      v.q.lt = 0.42;
      v.q.at_ = -0.3;
      S.on("怕", () => {
        h.q.play(HA.salute, { dur: 0.7 });
        v.hearts(3);
      }).on("虫", () => b.hop(0.3)).on("飞", () => {
        if (b.gone) return;
        b.gone = 1;
        b.ride = null;
        Snd.play("buzz", 0.6, 1.4);
        b.to(-4.6, 1.5, { y: 4.6, h: 0.5, n: 3, ez: "lin" }).then(() => {
          b.s = b.s1 = 0;
        });
      }).at(8, () => {
        v.q.lt = 0;
        v.q.at_ = -0.12;
        v.say("joy", 0.9);
        v.hop();
      });
    },
    (S) => {
      const v = S.m(0.2, 1, { c: ["大", "王"] }), h = S.h(-2.4, 0.9), L = [S.t("cat", -4.1, 0.85, { z: 1.2 }), S.t("dog", 2.7, 0.85, { z: 1.3 }), S.t("bunny", 4.1, 0.85, { z: 1 })];
      S.on("笑", () => v.laugh()).on("来", () => {
        L.forEach((q, i) => G.wait(i * 0.1).then(() => q.hop(0.5, 0.3)));
      }).on("起", () => h.hop()).on("玩", () => {
        const r = v.r;
        G.tween(1.2, (k) => {
          v.r = r + k * 18.85;
        }, "io").then(() => {
          v.r = r;
        });
        Snd.play("swish", 0.8, 1.1);
        L.forEach((q) => q.jump(0.8, 0.36, 3));
        h.laugh();
        S.party();
      });
    }
  ],
  /* 快和慢 */
  [
    (S) => {
      const a = S.t("bunny", -4, 1.15, { c: "兔", z: 1.3 }), b = S.p("龟", -2.6, 1.05, { c: "龟", z: 0.2, fl: 1 });
      S.on("兔", () => a.hop()).on("快", () => {
        a.x < 3 ? dash_(a, 4, 0.7, 0.55, 4) : dash_(a, 4, 0.7, 0.55, 4);
        FX.puff([a.x, 0.1, 1.4], 8, { v: 3 });
      }).on("龟", () => b.hop(0.2)).on("慢", () => {
        b.fl = 1;
        b.to(Math.min(b.x + 1, 3.6), 1.6, { h: 0.05, n: 4 });
        Snd.play("step", 0.4, 1.6);
      });
    },
    (S) => {
      S.art("zeb", Art.zebra, 0, 0.42, { w: 6.4, f: 0, y: -0.12, z: 0.9, nosh: 1, wv: 9 });
      const h = S.h(-1.3, 0.95), a = S.t("bunny", 0.5, 0.9, { z: 0.9 }), b = S.p("龟", 1.9, 0.62, { z: 1 }), l = S.p("左", -3.7, 0.72, { by: 4, c: "左", y: 1.6 }), r = S.p("右", 3.9, 0.72, { by: 6, c: "右", y: 1.6 });
      const look = (d) => {
        h.r = d * 0.9;
        a.r = d * 0.8;
        b.fl = d > 0 ? 1 : 0;
        h.q.ft.look = d * 0.6;
        a.hop(0.2);
      };
      S.on("过", () => h.hop()).on("左", () => look(-1)).on("右", () => {
        look(1);
        G.wait(0.6).then(() => Snd.play("ok", 0.6));
      });
    },
    (S) => {
      const h = S.h(-0.6, 0.85, { z: -0.6 }), a = S.t("bunny", -2, 0.8, { z: -0.5 }), v = S.m(6.6, 1, { z: 1, c: "他" });
      S.on("快", () => {
        whirl(v, v.x > 0 ? -3.6 : 3.4, 1, 5);
        h.shake();
        a.shake();
        S.wind();
      }).at(4, () => {
        h.q.play(HA.brace, { dur: 0.8 });
        Snd.play("no", 0.6);
      }).on("路", () => {
        v.q.dizzy = 0.8;
        whirl(v, v.x > 0 ? -3.4 : 3.2, 1, 5);
        Snd.play("honk", 0.7, 1.2);
      });
    },
    (S) => {
      const h = S.h(-3.4, 0.95), a = S.t("bunny", -2, 0.95, { z: 1.2 }), b = S.p("龟", -0.6, 0.66, { z: 1.4 }), v = S.m(3.9, 0.6, { z: -3 });
      S.on("叫", () => {
        h.q.play(HA.power, { dur: 0.8 });
        Snd.play("h_hei", 0.8);
        a.hop();
        b.hop(0.3);
      }).at(4, () => {
        whirl(v, 3, 0.7, 2, { z: -1.2 });
        v.size(0.8 * v.q.sp.scale, 0.7);
      }).at(6, () => {
        whirl(v, 1.9, 0.8, 2, { z: 0.4 });
        v.size(0.95 * v.q.sp.scale, 0.7);
        G.wait(0.8).then(() => v.hop());
      }).on("回", () => {
        a.hop(0.3);
      });
    },
    (S) => {
      const U = W.river = { k: 0 };
      G.tween(0.8, (k) => {
        U.k = k;
      });
      const br = S.p("桥", 0, 1.75, { c: "桥", z: 0.5 }), t = S.p("龟", -0.5, 0.5, { c: "龟", y: 1.95, z: 1, fl: 1 }), v = S.m(3.6, 0.9, { c: "他", z: 0.3 });
      t.bob = 0.02;
      S.on("龟", () => t.hop(0.25)).on("他", () => {
        v.to(2.6, 0.3, { h: 0.2 }).then(() => v.to(3.6, 0.3, { h: 0.2 }));
      }).on("过", () => {
        v.to(2.4, 0.3).then(() => {
          Snd.play("squeak", 0.7);
          return v.to(3.5, 0.35);
        });
      }).on("不", () => v.shake());
    },
    (S) => {
      const U = W.river = { k: 0 };
      G.tween(0.8, (k) => {
        U.k = k * 0.8;
      });
      const v = S.m(-3.4, 0.82, { z: 0.1 }), t = S.p("龟", -2, 0.55, { z: 1.4, fl: 1 }), go = () => {
        v.to(Math.min(v.x + 0.5, -2), 0.9, { h: 0.06, n: 2 });
        t.to(Math.min(t.x + 0.45, -0.9), 0.9, { h: 0.05, n: 2 });
      };
      flw(S, "#ff8ac0", 2.4, 0.75, { by: 7, c: "花", z: 0.8 });
      flw(S, "#ffd23c", 3.6, 0.7, { by: 7, z: 1.2 });
      const f = S.t("fish", 0.2, 0.72, { hold: 1, y: -1, z: 1.2, r: 0, c: "鱼" }), b = S.t("bird", 3, 0.62, { by: 11, y: 2.7, bob: 0.12, c: ["小", "鸟"] });
      S.on("走", go).on("慢", go).on("鱼", () => {
        f.s = f.s1;
        f.y = -0.6;
        Snd.play("water", 0.7, 1.2);
        splash([0.2, 0.3, 1.4], 16);
        f.jump(2.2, 0.9);
      }).on("鸟", () => {
        Snd.play("tweet", 0.8);
        b.hop();
        v.q.gt = [0.6, 0.4];
      });
    },
    (S) => {
      const v = S.m(-2.4, 0.96, { c: "他" }), t = S.sit(S.p("龟", -2.4, 0.5, { c: "" }), v, 0, 0.86, 0.4), L = [S.t("bunny", 3.2, 0.85, { z: 1.2 }), S.h(4.1, 0.75, { z: 0.2 })];
      S.on("说", () => {
        v.q.mt = 0.7;
        v.say("joy", 0.7);
        G.wait(0.5).then(() => {
          v.q.mt = 0.1;
        });
      }).on("慢", () => v.to(Math.min(1.4, v.x + 0.9), 1, { h: 0.05, n: 2 })).on("走", () => v.to(Math.min(1.6, v.x + 0.9), 1, { h: 0.05, n: 2 })).on("玩", () => {
        t.hop(0.5);
        v.laugh();
        L[0].jump(0.7, 0.36, 2);
        L[1].laugh();
        S.party();
      });
    }
  ],
  /* 好甜好甜 */
  [
    (S) => {
      const v = S.m(2.4, 0.98), a = S.p("茶", -3.2, 0.9, { by: 1, c: ["杯", "茶"], z: 1 }), b = S.p("饼", -0.8, 0.85, { by: 3, c: "饼", z: 1.1 });
      S.steam(() => a.s > 0.3 ? [a.x, a.top[1] + 0.1, 1.2] : [0, -9, 0]);
      S.on("甜", () => {
        v.hearts(8);
        v.say("joy", 0.9);
        v.hop();
      });
      S.on("好", () => {
        v.q.gt = [-0.5, 0];
      });
      void b;
    },
    (S) => {
      const v = S.m(1.4, 1.05, { c: "他" }), L = [-3.9, -2.7, -1.5].map((x, i) => S.p("糖", x, 0.62, { c: "糖", z: 1.2 + i % 2 * 0.2, y: 0.1 }));
      S.on("爱", () => v.hearts(7)).on("糖", () => L.forEach((q, i) => G.wait(i * 0.08).then(() => q.hop(0.4, 0.3))));
      [4, 5, 6].forEach((k, i) => S.at(k, () => S.feed(L[2 - i], v, 2)));
    },
    (S) => {
      const v = S.m(1.2, 1), s = S.t("sun", -3.4, 0.8, SUN), m = S.t("moon", -3.4, 0.8, { hold: 1, y: 2.8, z: -2.4, emi: 1, r: 0 }), L = [-3.6, -2.4, -1.2].map((x, i) => S.p("糖", x, 0.58, { c: "糖#" + (i + 1), z: 1.3, y: 0.1 }));
      S.at(2, () => S.feed(L[2], v, 2)).on("晚", () => {
        S.night(1);
        s.out(0.3);
        twinkle(S);
        if (m.s < 0.1) m.in();
      }).at(6, () => S.feed(L[1], v, 2)).on("梦", () => {
        v.q.lt = 0.95;
        S.once("z", () => S.zzz(v));
        Snd.play("snore", 0.6);
      }).at(10, () => S.feed(L[0], v, 3));
    },
    (S) => {
      const v = S.m(1.6, 1.05, { c: "他" }), a = S.p("牙", -2.5, 0.95, { c: "牙", z: 1 }), ow = () => {
        a.shake(0.6, 0.16);
        v.q.mt = 1;
        Snd.play("ouch", 0.8, 1.1);
        FX.stars([a.x + 0.3, 1.9, 1.3], 8, { v: 3, c: [1, 0.4, 0.3] });
        v.shake();
        G.wait(0.7).then(() => {
          v.q.mt = 0.1;
        });
      };
      S.on("叫", () => shout_(v)).on("牙", () => {
        ow();
        v.cry();
      });
    },
    (S) => {
      const a = S.p("牙", -0.2, 1.75, { c: "牙", z: 0.2 }), P = [[-1, 1], [0.7, 1.6], [-0.2, 2.3], [0.9, 0.7], [-0.9, 2], [0.1, 0.5]], L = P.map(([x, y], i) => S.t("bug", -0.2 + x, 0.34, { y: y - 0.25, z: 1, hold: 1, tint: TINTB[i % 5], c: ["小", "虫"], r: rand(-0.6, 0.6) }));
      const v = S.m(3.7, 0.7, { z: -0.2 });
      S.on("多", () => L.forEach((q, i) => G.wait(i * 0.1).then(() => {
        q.in(0.25, 1);
        Snd.play("squeak", 0.5, 1.3 + i * 0.1);
      }))).on("虫", () => {
        L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop(0.25, 0.25)));
        v.shake();
        Snd.play("hehe", 0.6, 1.3);
      }).on("牙", () => a.shake(0.4, 0.05));
    },
    (S) => {
      const a = S.p("牙", -2.7, 1.35, { c: "牙", z: 0.4 }), b = S.p("brush", -1.2, 0.8, { y: 1.1, z: 1.5 }), v = S.m(2.5, 0.92), c = S.p("菜", -0.1, 0.62, { hold: 1, c: "菜", y: 0.1, z: 1.5 }), d = S.p("糖", 4.4, 0.6, { hold: 1, c: "糖", z: 1.3, y: 0.1 }), wash = () => {
        b.to(-3.4, 0.22).then(() => b.to(-2, 0.22)).then(() => b.to(-2.9, 0.2));
        for (let i = 0; i < 16; i++) E.spawn({ p: [-2.7 + rand(-0.8, 0.8), rand(0.7, 2.2), 1.5], v: [rand(-0.5, 0.5), rand(0.4, 1.4), 0], img: 3, s: rand(0.08, 0.24), life: rand(0.9, 1.7), c: [1, 1, 1], a: 0.95, add: 0.2 });
        Snd.play("blub", 0.8, 1.2);
      };
      S.on("洗", wash).on("牙", () => {
        S.spark(a.mid, 14);
      }).at(5, () => {
        if (c.s < 0.1 && !c.fed) c.s = c.s1;
        G.wait(0.25).then(() => S.feed(c, v, 3));
      }).at(8, () => {
        if (d.s < 0.1) d.in();
        G.wait(0.35).then(() => {
          d.size(0.24, 0.5);
          Snd.play("shrinkS", 0.7);
        });
      });
    },
    (S) => {
      const v = S.m(0.2, 1.12, { c: ["他", "牙"] });
      S.h(-3.6, 0.85);
      S.on("笑", () => v.laugh()).on("牙", () => {
        v.q.mt = 0.9;
        const p = v.q.sp.mouth(v.q);
        for (let i = 0; i < 3; i++) G.wait(i * 0.14).then(() => S.spark([p[0] + rand(-0.3, 0.3), p[1] + rand(-0.1, 0.2), p[2] + 0.4], 8));
        G.wait(1.4).then(() => {
          v.q.mt = 0.1;
        });
      }).on("白", () => {
        v.big(1.06);
        S.party();
      });
    }
  ],
  /* 小雷云 */
  [
    (S) => {
      const v = S.m(0.4, 0.62, { y: 1.7, bob: 0.16, c: ["小", "雷", "云"] });
      S.t("tree", -3.5, 1.2, { z: -0.6 });
      S.t("bunny", -2.2, 0.7, { z: 1.2 });
      S.on("天", () => {
        v.q.gt = [0, -0.3];
      }).on("小", () => v.small(0.8)).on("雷", () => {
        FX.sparks([0.4, 2.2, 0.8], 12, { v: 4 });
        Snd.play("tick", 0.7, 0.6);
      }).on("云", () => {
        v.hop();
        v.say("call", 0.7);
      });
    },
    (S) => {
      const v = S.m(1.6, 0.8, { y: 1.3, bob: 0.14, c: "他" }), a = S.t("bird", -3.9, 0.7), b = S.p("猴", -2.6, 0.85, { z: 1.2 }), c = S.t("bunny", -1.2, 0.8, { z: 1.4 });
      S.on("叫", () => {
        v.q.mt = 0.8;
        v.say("mad", 0.8);
        G.wait(0.8).then(() => {
          v.q.mt = 0.1;
        });
      }).on("雷", () => {
        flash_(1.6);
      }).on("电", () => {
        flash_(3.4);
      }).on("冰", () => icy(1.6, 12)).on("怕", () => {
        [a, b, c].forEach((q) => q.shake(0.8, 0.16));
        Snd.play("squeak", 0.6, 1.5);
      });
    },
    (S) => {
      const v = S.m(1.8, 0.8, { y: 1.1, bob: 0.1, c: "他" }), a = S.t("bird", -1.6, 0.8, { c: ["鸟"] }), b = S.p("猴", -0.2, 0.95, { c: ["猴"], z: 1.2 });
      S.on("飞", () => {
        Snd.play("tweet", 0.8);
        a.to(-5.8, 1.1, { y: 3.8, h: 0.3, n: 3 });
      }).on("跑", () => {
        b.to(-5.8, 1.1, { h: 0.5, n: 4 });
        Snd.play("rumble", 0.4, 1.6);
      }).on("哭", () => v.cry());
    },
    (S) => {
      const v = S.m(0.8, 0.85, { y: 1.7, bob: 0.1, c: "他" }), f = flw(S, "#ff7ab8", -2.6, 1, { c: "花" }), g = S.t("grass", 3, 0.7, { c: "草" });
      f.sy = 0.6;
      S.on("哭", () => v.cry()).on("雨", () => S.once("r", () => S.rain(1.3))).at(6, () => {
        G.tween(0.6, (k) => {
          f.sy = 0.6 + 0.4 * k;
        }, "back");
        f.hop(0.3, 0.3, 2);
        f.hearts(4);
        v.q.gt = [-0.4, -0.4];
      }).at(9, () => {
        g.size(1.25, 0.6);
        g.hop(0.3, 0.3, 2);
        g.hearts(4);
      });
    },
    (S) => {
      const s = S.t("sun", -3.4, 0.95, { hold: 1, y: 2.5, z: -2.4, emi: 1, r: 0, c: ["日", "光"] }), r = rainbow_(S, { hold: 1, c: ["彩", "虹"] }), v = S.m(3, 0.7, { y: 0.7, bob: 0.1 });
      flw(S, "#ff7ab8", -1.6, 0.9);
      S.on("光", () => {
        if (s.s < 0.1) {
          s.in(0.5);
          Snd.play("up", 0.7);
        }
      }).on("来", () => S.spark([-3.4, 3.3, -1], 14)).on("看", () => {
        v.q.gt = [-0.5, 0.4];
      }).on("彩", () => {
        if (r.s < 0.1) {
          r.s = r.s1;
          r.y = -2.4;
          r.to(0, 1.1, { y: 0.35, ez: "out" });
          Snd.play("magic", 1, 0.9);
        }
      }).on("虹", () => {
        S.spark([0, 4.2, -1], 16);
        v.say("joy", 0.9);
        v.hop();
      });
    },
    (S) => {
      rainbow_(S);
      const v = S.m(0, 0.8, { y: 0.4, bob: 0.1 }), L = [S.t("bird", -4, 0.7, { z: 1 }), S.p("猴", -2.6, 0.85, { z: 1.3 }), S.t("bunny", 2.4, 0.85, { z: 1.4 }), S.h(3.9, 0.8)];
      S.on("说", () => L.forEach((q, i) => G.wait(i * 0.07).then(() => q.hop(0.4, 0.3)))).at(4, () => {
        v.hearts(6);
        L.slice(0, 2).forEach((q) => q.hop(0.5, 0.3));
      }).at(6, () => {
        v.hearts(6);
        L.slice(2).forEach((q) => q.hop(0.5, 0.3));
        v.say("laugh", 0.8);
        S.party();
      });
    },
    (S) => {
      rainbow_(S, { z: -0.6, s1: 1.86, c: ["彩", "虹"] });
      const v = S.m(0, 0.52, { y: 2.62, z: -0.1, bob: 0.06, c: "他" }), P = (t) => [-Math.cos(t * Math.PI) * 3.4, Math.sin(t * Math.PI) * 3.36 - 0.2], L = [S.h(-3.4, 0.52, { z: 0.1 }), S.t("bunny", 3.4, 0.52, { z: 0.1 }), S.t("bird", -2.6, 0.5, { z: 1.4 })];
      S.on("笑", () => v.laugh()).on("上", () => {
        L.slice(0, 2).forEach((q, i) => {
          const a = i ? 1 : 0;
          G.tween(1.5, (k) => {
            const p = P(a ? 1 - k * 0.3 : k * 0.3);
            q.x = p[0];
            q.y = Math.max(0, p[1]);
          }, "io");
        });
        Snd.play("up", 0.6);
      }).on("玩", () => {
        G.tween(1.3, (k) => {
          for (const [q, a] of [[L[0], 0.3], [L[1], 0.7]]) {
            const t = a < 0.5 ? a * (1 - k) : a + (1 - a) * k, p = P(t);
            q.x = p[0];
            q.y = Math.max(0, p[1]);
          }
        }, "in");
        Snd.play("swish", 0.9, 0.8);
        v.say("joy", 0.9);
        S.party();
      }).on("虹", () => S.spark([0, 3.6, 0.2], 14));
    }
  ],
  /* 生日快乐 */
  [
    (S) => {
      const v = S.m(1, 1, { c: ["大", "怪", "兽"] }), a = S.p("生", -2.6, 1.15, { by: 3, c: ["生", "日"], z: 1 });
      S.on("生", () => {
        v.hop();
        FX.confetti(30);
      }).on("日", () => {
        S.spark(a.top, 10);
        v.say("joy", 0.9);
        Snd.play("yay", 0.7);
      });
    },
    (S) => {
      const v = S.m(3.2, 0.9), A = S.t("cat", -4, 0.95, { c: "猫" }), B = S.t("dog", -2, 0.95, { c: "狗" }), C = S.t("bunny", 0, 0.95, { c: "兔" }), P = [S.t("fish", -4, 0.5, { hold: 1, y: 1.8, z: 1.3, r: 0, c: "鱼" }), S.p("肉", -2, 0.5, { hold: 1, y: 1.8, z: 1.3, c: "肉" }), S.p("草", 0, 0.5, { hold: 1, y: 1.7, z: 1.3, c: "草" })], X = [1.6, 2.6, 3.7];
      [3, 7, 11].forEach((k, i) => S.at(k, () => {
        const q = P[i];
        if (q.s > 0.1) return q.hop(0.3);
        q.in(0.2);
        [A, B, C][i].hop();
        G.wait(0.35).then(() => q.to(X[i], 0.6, { y: 0.1, z: 1.7, h: 1 }).then(() => v.q.bump(1.5)));
      }));
    },
    (S) => {
      const v = S.m(0.2, 0.98, { c: "他", z: 0.1 }), P = [S.t("fish", -2.9, 0.7, { y: 0.3, z: 1.4, r: 0, c: "鱼" }), S.p("肉", 0.2, 0.62, { z: 1.9, c: "肉" }), S.p("草", 3.2, 0.7, { z: 1.4, c: "草" })];
      [["鱼", -0.7], ["肉", 0], ["草", 0.7]].forEach(([t, d], i) => S.on(t, () => {
        v.q.gt = [d, -0.25];
        v.r = d * 0.8;
        P[i].hop(0.4);
        if (i === 2) {
          G.wait(0.7).then(() => {
            v.r = 0;
            v.q.gt = [0, 0];
            v.shake();
          });
        }
      }));
    },
    (S) => {
      const h = S.h(-3.4, 0.95, { c: "我" }), v = S.m(3.2, 0.92, { c: "他" }), b = S.p("d_bag", 0, 1.2, { by: 5, c: "包", z: 1 });
      let n = 0;
      S.on("送", () => {
        h.q.play(HA.push, { dur: 0.8 });
      }).on("大", () => b.s1 < 1.4 && b.size(1.5, 0.4)).on("开", () => {
        n = Math.min(3, n + 1);
        b.shake(0.5, 0.06 * n);
        b.jump(0.2 * n, 0.3);
        Snd.play("grow", 0.5, 0.9 + n * 0.2);
        FX.stars([0, 2.2, 1.2], 5 * n, { v: 2 + n });
        if (n === 3) G.wait(0.3).then(() => {
          Snd.play("magic", 1);
          FX.confetti(60);
          S.spark([0, 2.4, 1.2], 24);
          v.say("joy", 0.9);
          v.hop();
        });
      });
    },
    (S) => {
      const v = S.m(0.2, 1.02), a = S.p("帽", -3.8, 0.7, { by: 0, c: "帽", y: 0.2, z: 1.3 }), b = S.p("衣", -2.3, 0.7, { by: 2, c: "衣", y: 0.2, z: 1.4 }), c = S.p("鞋", 3.2, 0.6, { by: 4, c: "鞋", z: 1.4 });
      const go = (q, f) => {
        if (q.on_) return v.hop();
        q.on_ = 1;
        if (q.s < 0.1) q.s = q.s1;
        f().then(() => {
          v.q.bump(2);
          Snd.play("pop", 0.8, 1.2);
        });
      };
      S.on("帽", () => go(a, () => on_(S, a, v, 0, 0.86, 0.5, 0.5).then(() => {
        a.s1 = a.s = 0.62;
      }))).on("衣", () => go(b, () => b.to(0.2, 0.5, { y: 0.5, z: 1.8, h: 0.5 }).then(() => {
        b.size(0.8, 0.2);
      }))).on("鞋", () => go(c, () => c.to(0.65, 0.5, { y: -0.08, z: 1.9, h: 0.4 }).then(() => {
        c.size(0.42, 0.2);
      }))).on("看", () => {
        v.hearts(8);
        v.say("laugh", 0.8);
        S.party();
      });
    },
    (S) => {
      const c = S.p("生", 0, 0.92, { c: ["生", "日"], z: 1.4 }), v = S.m(0, 0.8, { z: -1, y: 1.25 }), L = [S.t("cat", -3.9, 0.9), S.t("dog", -2.4, 0.9, { z: 1 }), S.t("bunny", 2.4, 0.9, { z: 1 }), S.h(3.9, 0.85)];
      let n = 0;
      const sing = () => {
        const q = L[n++ % 4];
        Snd.play("tweet", 0.6, 0.8 + n % 4 * 0.15);
        q.hop(0.4, 0.3);
        notes_(q.top);
      };
      S.on("唱", sing).on("歌", sing).on("生", sing).on("日", sing).on("快", () => {
        L.forEach((q) => q.hop(0.4, 0.3));
      }).on("乐", () => {
        FX.confetti(50);
        Snd.play("yay", 0.8);
        v.say("joy", 0.9);
        S.spark(c.top, 12);
      });
    },
    (S) => {
      S.night(0.7);
      const v = S.m(0.2, 0.98, { c: "他" }), L = [S.t("cat", -3.8, 0.85), S.t("dog", -2.3, 0.85, { z: 1.2 }), S.t("bunny", 2.7, 0.85, { z: 1.2 }), S.h(4, 0.8)], boom = () => {
        const x = rand(-3.6, 3.6), c = pick([[1, 0.5, 0.6], [1, 0.85, 0.4], [0.5, 0.8, 1], [0.6, 1, 0.6]]);
        Snd.play("pop", 0.7, 0.6);
        FX.stars([x, rand(3.2, 4.2), -1], 22, { v: 5, c });
      };
      S.on("说", () => {
        v.q.mt = 0.6;
        G.wait(0.5).then(() => {
          v.q.mt = 0.1;
        });
      }).on("年", boom).on("你", () => L[0].hop()).on("们", () => {
        L.slice(1).forEach((q) => q.hop(0.4, 0.3));
        v.hearts(6);
      }).on("心", () => {
        for (let i = 0; i < 4; i++) G.wait(i * 0.22).then(boom);
        v.laugh();
        S.party();
      });
    }
  ],
  /* 这是谁 */
  [
    ...[["wala", 1.75, "wa_joy", [["头", 1.22], ["口", 1.3]], 8], ["xue", 1.75, "hu_joy", [["白", 1.1], ["冷", 1.05]], 7], ["hong", 1.45, "ho_joy", [["火", 1.12]], 6], ["ali", 1.6, "xi_joy", [["绿", 1.1], ["飞", 1.05]], 10]].map(([n, s, snd, B, z], i) => (S) => {
      const w = Tale.AF[n], a = S.card(RAW("../t/sh_" + n), 0.9, s, { w: Tmr.SW[n][0] / Tmr.SW[n][1], y: 0.02, z: 0.5, bob: i === 3 ? 0.12 : 0.04 }), b = S.card(RAW("../t/fn_" + n), 0.9, s, { w, hold: 1, y: 0.02, z: 0.7, bob: i === 3 ? 0.12 : 0, c: ["他", "头", "谁"] }), h = S.h(-3.3, 0.92);
      S.on("谁", () => {
        h.q.play(HA.think, { dur: 1.2 });
        a.shake(0.5, 0.03);
        Snd.play("tick", 0.8, 0.7);
      });
      B.forEach(([t, k]) => S.on(t, () => {
        (b.s > 0.2 ? b : a).big(k);
        if (t === "冷") {
          icy(0.9, 9);
          h.shake();
        }
        if (t === "火") {
          Snd.play("flame", 0.8);
          FX.sparks([0.9, s * 2 + 0.1, 0.9], 26, { v: 5 });
        }
        if (t === "飞") {
          (b.s > 0.2 ? b : a).jump(1.3, 0.9);
          Snd.play("fly", 0.7);
        }
        if (t === "口") Snd.play("chomp", 0.8, 0.8);
      }));
      S.at(z, () => S.once("go", () => G.wait(0.75).then(() => {
        FX.flash([0.9, 1.8, 1], 2.6, [1, 0.95, 0.8]);
        FX.puff([0.9, 1.6, 1], 22, { v: 4, s: 1.4, c: [1, 1, 1] });
        Snd.play("magic", 0.9, 1.2);
        a.s = a.s1 = 0;
        b.s = b.s1;
        b.pulse(1.18, 0.4);
        Snd.play(snd, 0.9);
        h.hop();
      })));
    }),
    (S) => {
      const L = [["wala", -3.4], ["xue", -1.2], ["hong", 1.2], ["ali", 3.5]].map(([n, x], i) => S.card(RAW("../t/fn_" + n), x, n === "hong" ? 0.78 : 0.98, { w: Tale.AF[n], z: 0.3 + i % 2 * 0.5, by: i < 2 ? 0 : 1, c: ["他", "怪", "兽"] })), h = S.h(0, 0.82, { z: 2, c: "我" });
      S.on("兽", () => {
        L.forEach((q, i) => G.wait(i * 0.08).then(() => q.hop(0.4, 0.3)));
        Snd.play("rumble", 0.6);
      }).on("不", () => h.q.play(HA.power, { dur: 1 })).on("怕", () => {
        h.hop();
        Snd.play("h_haa", 0.8);
        L.forEach((q) => q.shake(0.4, 0.05));
      });
    },
    (S) => {
      const L = [["wala", -4], ["xue", -2.3], ["hong", 2.2], ["ali", 4]].map(([n, x], i) => S.card(RAW("../t/fn_" + n), x, n === "hong" ? 0.7 : 0.86, { w: Tale.AF[n], z: 0.4 + i % 2 * 0.5, c: "他" })), h = S.h(0, 0.98, { z: 1.2, c: "我#1" });
      S.on("友#1", () => {
        L.forEach((q, i) => G.wait(i * 0.1).then(() => {
          q.hop(0.5, 0.32);
          q.hearts(3);
        }));
      }).on("你", () => {
        h.q.play(HA.salute, { dur: 1 });
        h.hearts(8);
        Cam.shake(0.1);
      }).on("友#2", () => {
        S.party();
        L.forEach((q) => q.hop(0.4, 0.3));
        FX.stars([0, 3, 1], 20, { v: 5 });
      });
    },
    (S) => {
      const L = [["wala", -4], ["hong", 3.9], ["ali", 2.4]].map(([n, x], i) => S.card(RAW("../t/fn_" + n), x, n === "hong" ? 0.7 : 0.84, { w: Tale.AF[n], z: 0.3 + i % 2 * 0.5 })), v = S.m(-1.9, 0.82, { z: 0.6 }), h = S.h(0.3, 0.95, { z: 1.2 }), b = S.t("ball", 0.3, 0.5, { y: 2.9, z: 1.5 });
      S.on("友", () => {
        L.forEach((q) => q.hearts(3));
        v.hearts(4);
      }).on("玩", () => {
        b.to(b.x > 0 ? -2.2 : 2.6, 0.6, { h: 1.2 });
        Snd.play("boing", 0.8);
        L.forEach((q, i) => G.wait(i * 0.08).then(() => q.jump(0.6, 0.34, 2)));
      }).on("笑", () => {
        v.laugh();
        h.laugh();
        L.forEach((q) => q.jump(0.4, 0.28, 3));
        S.party();
      });
    }
  ]
);
SHOW.en.push(
  /* A Bath for Snowy */
  [
    (S) => {
      S.p("house", 1.6, 2, { z: -0.6, c: "house" });
      const d = S.art("rdoor", () => Art.door("#ff4a4a"), -2.6, 1.35, { w: 0.6, f: 0.98, by: 3, c: "door", z: 1 });
      S.on("big", () => Snd.play("grow", 0.6)).on("red", () => S.spark([-2.6, 1.8, 1.6], 10));
      void d;
    },
    (S) => {
      S.art("rdoor", () => Art.door("#ff4a4a"), 1.4, 1.75, { w: 0.6, f: 0.98, z: -0.2 });
      const b = S.p("bell", -2, 0.95, { c: "bell", y: 1.4, z: 1, by: 2 });
      let n = 0;
      const ring = (p) => {
        Snd.play("ok", 0.9, p);
        G.tween(0.8, (k) => {
          b.rz = Math.sin(k * 20) * 0.34 * (1 - k);
        }, "lin").then(() => {
          b.rz = 0;
        });
        FX.stars([b.x, 2.6, 1.6], 6, { v: 2.5 });
        n++;
      };
      S.on("ding", () => ring(1.5)).on("dong", () => ring(1.1));
    },
    (S) => {
      const d0 = S.art("rdoor", () => Art.door("#ff4a4a"), 1.4, 1.75, { w: 0.6, f: 0.98, z: -0.8 }), d1 = S.art("rdoor1", () => Art.door("#ff4a4a", 1), 1.4, 1.75, { w: 0.6, f: 0.98, z: -0.8, hold: 1 }), v = S.m(1.4, 0.8, { hold: 1, z: -0.2, c: "snowy" }), h = S.h(-3.2, 0.92);
      const op = () => S.once("op", () => {
        d1.s = d1.s1;
        d0.s = d0.s1 = 0;
        Snd.play("squeak", 0.8, 0.7);
        v.s = v.s1;
        v.say("joy", 0.9);
        snowAt([1.4, 1.8, 0.6], 24, 3);
      });
      S.on("it", op).on("snowy", () => {
        op();
        v.hop();
      }).on("come", () => h.q.play(HA.salute, { dur: 0.9 })).on("in", () => {
        v.to(-0.4, 0.8, { h: 0.35, n: 2, z: 0.7 });
      });
    },
    (S) => {
      const c = S.p("chair", 1, 1.2, { c: "chair", z: 0.5 }), v = S.m(1, 0.82, { y: 1.45, z: 0.9, c: "snowy" }), h = S.h(-3.2, 0.9);
      S.on("on", () => {
        c.sy = 0.85;
        v.hop();
      }).on("oh", () => {
        c.shake(0.6, 0.12);
        Snd.play("squeak", 0.9, 0.7);
        h.shake();
      }).on("no", () => S.once("b", () => {
        Snd.play("crack", 1);
        FX.puff([1, 0.8, 1], 18, { v: 4 });
        c.out(0.12);
        c.s1 = 0;
        v.to(1, 0.3, { y: 0, ez: "in" }).then(() => {
          thump(1.1, 1);
          v.q.dizzy = 0.7;
          v.say("hurt", 0.8);
        });
      }));
    },
    (S) => {
      const a = S.p("soap", -3.7, 0.72, { c: "soap", y: 0.1, z: 1.4 }), b = S.p("brush", -2, 0.78, { c: "brush", y: 0.1, z: 1.4, by: 3 }), t = S.t("pot", 1.7, 1.9, { tint: [0.16, 0.52, 1, 0.7], r: 0 }), v = S.m(4.2, 0.74, { z: -0.8, c: "snowy" });
      S.art("foam", Art.foam, 1.7, 0.92, { w: 2, f: 0, y: 2.1, z: 0.85, nosh: 1 });
      S.bub(() => [t.x, t.top[1] + 0.2, t.z + 0.4], 0.4);
      S.on("bath", () => {
        if (v.in_) return;
        v.in_ = 1;
        v.to(1.7, 0.6, { y: 1.25, z: 0.2, h: 1.3 }).then(() => {
          splash([1.7, 2.5, 0.9], 44);
          Snd.play("water", 1);
          t.shake(0.5, 0.05);
          v.say("joy", 0.8);
        });
      }).at(7, () => {
        b.to(1, 0.5, { y: 2.2, z: 1.7, h: 0.5 }).then(() => b.shake(0.7, 0.3));
        a.to(2.6, 0.5, { y: 2, z: 1.6, h: 0.5 });
        Snd.play("blub", 0.8);
      });
    },
    (S) => {
      const v = S.m(0.6, 0.95, { c: "snowy" }), h = S.h(-3.2, 0.95);
      S.bub(() => [v.x, 1.6, 1], 0.12);
      S.on("little", () => {
        if (v.s1 > 0.5 * v.q.sp.scale) {
          v.size(0.44 * v.q.sp.scale, 0.6);
          Snd.play("shrinkS", 0.9, 1.2);
          FX.puff([0.6, 1.2, 1], 14, { v: 3, c: [1, 1, 1] });
        } else v.small(0.75);
        h.q.play(HA.think, { dur: 1 });
      }).on("white", () => S.spark(v.mid, 16)).at(7, () => {
        v.hop();
        v.say("laugh", 0.8);
      });
    },
    (S) => {
      S.night(1);
      twinkle(S);
      S.t("moon", 3.4, 0.8, { y: 2.8, z: -2.4, emi: 1, r: 0, bob: 0.05 });
      const b = S.t("bed", 0.2, 1.9, { c: "bed", r: 0.1 }), v = S.m(0.2, 0.5, { y: 1.45, z: 0.7, c: "snowy" }), h = S.h(-3.3, 0.85);
      v.q.lt = 0.5;
      S.zzz(v);
      S.on("bed", () => b.pulse(1.05, 0.5)).on("good", () => {
        v.q.lt = 0.95;
        h.q.play(HA.salute, { dur: 1 });
        S.once("l", () => Snd.play("lull", 0.8));
      }).on("night", () => v.hearts(4));
    }
  ],
  /* Push! Pull! */
  [
    (S) => {
      const b = S.t("box", 0.4, 1.1, { c: "box", r: 0.1 });
      S.h(-3.2, 0.95);
      let n = 0;
      S.on("big", () => {
        n++;
        b.size(Math.min(2.2, 1.1 + n * 0.5), 0.4);
        Snd.play("grow", 0.7, 1.2 - n * 0.15);
        thump(0.4, 0.4);
      });
    },
    (S) => {
      const b = S.t("box", -0.6, 1.7, { c: "box", r: 0.1 }), h = S.h(-3.1, 0.98, { c: "i" }), go = (d) => {
        h.q.play(HA.push, { dur: 0.6 });
        b.shake(0.35, 0.04);
        b.to(b.x + d, 0.4, { ez: "out" });
        h.to(h.x + d, 0.4);
        Snd.play("step", 0.7, 0.8);
        FX.puff([b.x - 1, 0.06, 1], 4, { v: 2 });
      };
      S.at(1, () => go(0.15)).at(4, () => go(0.4)).at(5, () => go(0.4)).at(6, () => go(0.5));
      S.on("box", () => b.hop(0.15));
    },
    (S) => {
      const b = S.t("box", 1.6, 1.7, { c: "box", r: 0.1 }), h = S.h(-0.9, 0.98, { c: "i" }), go = (d) => {
        h.q.play(HA.brace, { dur: 0.6 });
        b.shake(0.35, 0.04);
        b.to(b.x - d, 0.4, { ez: "out" });
        h.to(h.x - d, 0.4);
        Snd.play("step", 0.7, 0.7);
        Snd.play("squeak", 0.5, 0.8);
      };
      S.at(1, () => go(0.15)).at(4, () => go(0.4)).at(5, () => go(0.4)).at(6, () => go(0.5));
      S.on("box", () => b.hop(0.15));
    },
    (S) => {
      const b = S.t("box", 2.4, 1.9, { r: 0.1 }), h = S.h(-3.2, 0.98, { c: "i" }), a = S.t("ball", -1.9, 0.45, { c: "ball#1", z: 1.2 }), c = S.t("ball", -3.6, 0.4, { hold: 1, y: 2.2, z: 1.1, c: "ball#2", tint: [0.3, 0.8, 1, 0.7] }), hit = (q) => {
        b.shake(0.5, 0.1);
        Snd.play("hit", 0.6);
        FX.stars([1.4, 1.2, 1.4], 8, { v: 3 });
        q.to(q === a ? -0.6 : -0.1, 0.5, { y: 0, h: 0.8 });
      };
      S.on("kick", () => {
        h.q.play(HA.kick, { dur: 0.6 });
        G.wait(0.2).then(() => a.to(1.4, 0.35, { h: 0.3, ez: "lin" }).then(() => hit(a)));
        Snd.play("bounce", 0.8);
      }).on("throw", () => {
        c.s = c.s1;
        c.x = -3;
        c.y = 1.8;
        h.q.play(HA.cast, { dur: 0.6 });
        c.to(1.5, 0.5, { y: 1.3, h: 1.1, ez: "lin" }).then(() => hit(c));
        Snd.play("swish", 0.8);
      });
    },
    (S) => {
      const b = S.t("box", 0.4, 2.1, { r: 0.1 }), h = S.h(-3.4, 0.92), v = S.m(0.4, 0.74, { hold: 1, y: 0.9, z: -0.2 });
      let n = 0;
      S.on("open", () => {
        n++;
        b.shake(0.5, 0.05 * n);
        b.jump(0.15 * n, 0.3);
        h.q.play(HA.power, { dur: 0.6 });
        Snd.play("clank", 0.6, 0.8 + n * 0.2);
        if (n === 3) G.wait(0.35).then(() => {
          v.s = v.s1;
          v.y = 0.2;
          v.to(0.4, 0.5, { y: 1.35, ez: "back" });
          Snd.play("crack", 0.8, 1.3);
          FX.puff([0.4, 2.6, 0.8], 20, { v: 4, c: [1, 1, 1] });
          snowAt([0.4, 2.8, 0.8], 26, 4);
          v.say("call", 0.9);
          h.hop();
        });
      });
    },
    (S) => {
      const v = S.m(0.6, 0.74, { y: 1.35, z: -0.2, c: "snowy" }), b = S.t("box", 0.6, 2.1, { c: "box", r: 0.1 }), h = S.h(-3.4, 0.92);
      S.at(2, () => {
        v.hop();
        v.say("joy", 0.8);
      }).on("sleep", () => {
        v.q.lt = 0.95;
        v.to(0.6, 0.5, { y: 1.05 });
        S.once("z", () => S.zzz(v));
        Snd.play("snore", 0.8);
      }).on("box", () => {
        b.pulse(1.05, 0.5);
        h.q.play(HA.think, { dur: 1 });
      });
    },
    (S) => {
      const v = S.m(1.6, 1, { c: "snowy" }), h = S.h(-3.6, 0.85), L = [S.t("cake", -2.1, 0.6, { z: 1.3 }), S.t("apple", -0.9, 0.5, { z: 1.4 })], j = S.p("juice", -1.5, 0.72, { hold: 1, y: 0.1, z: 1.5 }), k = S.p("juice", -2.8, 0.72, { hold: 1, y: 0.1, z: 1.4 });
      S.at(0, () => S.feed(L[0], v)).at(2, () => S.feed(L[1], v)).at(3, () => {
        if (!j.fed) j.s = j.s1;
        G.wait(0.2).then(() => S.feed(j, v, 2));
        Snd.play("blub", 0.7);
      }).at(5, () => {
        if (!k.fed) k.s = k.s1;
        G.wait(0.2).then(() => S.feed(k, v, 2));
        Snd.play("blub", 0.7);
        G.wait(1).then(() => {
          Snd.play("burp", 0.7);
          h.laugh();
          v.laugh();
        });
      });
    }
  ],
  /* Is It Mom? */
  [
    (S) => {
      const m = S.p("mouse", 0.2, 0.72, { c: "mouse", z: 1.3 });
      S.snow(1);
      S.t("tree", -3.6, 1.2, { z: -0.6 });
      S.on("little", () => m.small(0.75)).on("mouse", () => Snd.play("squeak", 0.8, 1.6)).on("mom", () => m.cry());
    },
    ...[["owl", "hehe"], ["penguin", "quack"]].map(([n, snd]) => (S) => {
      const m = S.p("mouse", -2.6, 0.62, { c: "it", z: 1.4 }), o = S.p(n, 1.7, 1.35, { c: n, by: 1, z: 0.8 });
      S.on(n, () => Snd.play(snd, 0.6, 1.1)).on("it", () => m.hop(0.4)).on("mom", () => {
        m.to(-0.6, 0.4, { h: 0.3 }).then(() => o.hop(0.3));
      }).on("no", () => {
        o.shake(0.7, 0.1);
        Snd.play("no", 0.5);
        G.wait(0.5).then(() => {
          m.to(-2.6, 0.5);
          m.cry();
        });
      });
    }),
    (S) => {
      const L = [S.p("deer", -3.1, 1.15, { by: 1, c: "deer", z: 0.4 }), S.p("snail", 0.1, 0.72, { by: 3, c: "snail", z: 1.1 }), S.p("snake", 3.2, 0.9, { by: 5, c: "snake", z: 0.9 })], m = S.p("mouse", -1.4, 0.5, { z: 1.9 });
      let n = 0;
      [1, 3, 5].forEach((k, i) => S.at(k, () => m.to([-2, -0.9, 2][i], 0.4, { h: 0.4 })));
      S.on("no", () => {
        const q = L[n++ % 3];
        q.shake(0.5, 0.14);
        Snd.play("no", 0.5, 1 + n * 0.1);
        if (n === 3) G.wait(0.5).then(() => m.cry());
      });
    },
    (S) => {
      const v = S.m(1, 1.05, { c: "snowy" }), m = S.p("mouse", -2.6, 0.5, { c: "mouse", z: 1.3 });
      let n = 0;
      S.on("up", () => {
        n++;
        if (n === 1) m.to(-0.6, 0.45, { y: 1.1, z: 1.4, h: 0.7 });
        else on_(S, m, v, -0.05, 0.93, 0.35, 0.8).then(() => {
          v.q.gt = [0, 0.5];
        });
        Snd.play("bounce", 0.7, 1.2 + n * 0.2);
      }).on("big", () => {
        v.big(1.06);
        v.say("joy", 0.8);
      });
    },
    (S) => {
      const v = S.m(2.4, 1), m = S.sit(S.p("mouse", 2.4, 0.48, { c: "i" }), v, -0.05, 0.93, 0.35), r = S.p("rabbit", -6.2, 1.1, { c: "rabbit", z: 1.2, fl: 1 }), M = S.sit(S.p("mouse", -6.2, 0.72, { c: "mom" }), r, 0, 0.8, 0.2);
      S.on("see", () => {
        m.hop(0.4);
        Snd.play("squeak", 0.8, 1.7);
      }).at(2, () => {
        if (r.x < -4) {
          r.to(-2.4, 1.2, { h: 0.7, n: 3 });
          Snd.play("hops", 0.8);
        }
      }).at(3, () => {
        M.hop(0.4);
        M.hearts(4);
      }).on("rabbit", () => r.hop(0.4));
    },
    (S) => {
      const v = S.m(2, 0.98, { c: "snowy" }), M = S.p("mouse", -2.6, 0.85, { c: "mom", z: 1.2 }), m = S.p("mouse", -0.7, 0.5, { z: 1.4 }), r = S.p("rabbit", -4.1, 0.8, { z: 0.4 });
      S.at(1, () => {
        m.to(-1.8, 0.4, { h: 0.5 }).then(() => {
          M.hearts(9);
          Snd.play("squeak", 0.7, 1.5);
        });
      }).at(6, () => {
        M.to(0.2, 0.5, { h: 0.5 });
        m.to(1, 0.5, { h: 0.6, z: 1.8 }).then(() => {
          v.hearts(10);
          v.say("joy", 0.9);
          v.q.play(MA.squeeze, { dur: 0.9 });
          r.hop(0.5, 0.35, 2);
          S.party();
        });
      });
    }
  ],
  /* Fast and Slow */
  [
    (S) => {
      const v = S.m(1.7, 1.12, { c: "spinny" }), h = S.h(-2.4, 0.52, { c: "i" });
      S.on("big", () => {
        v.big(1.12);
        thump(0.5, 1.7);
      }).on("small", () => {
        Snd.play("shrinkS", 0.7, 1.4);
        h.q.play(HA.shiver, { dur: 0.6 });
        h.hop();
      });
    },
    (S) => {
      const v = S.m(-3.4, 0.82, { c: "spinny", z: 0 }), n = S.p("snail", -3.4, 0.7, { c: "snail", z: 1.7, fl: 1 });
      S.on("fast", () => whirl(v, v.x < 0 ? 3.3 : -3.3, 0.9, 5)).on("snail", () => n.hop(0.2)).on("slow", () => {
        n.to(n.x + 0.7, 1.8, { h: 0.03, n: 3 });
        Snd.play("step", 0.3, 1.8);
      });
    },
    (S) => {
      const a = S.t("tree", -3.2, 1.2, { c: "tree", z: 0 }), t = S.p("train", 2.4, 1, { c: "train", z: 1 }), v = S.m(-0.6, 0.6, { z: 1.5 });
      S.on("tall", () => {
        G.tween(0.7, (k) => {
          a.sy = 1 + 0.85 * k;
        }, "back");
        Snd.play("grow", 0.8, 1.3);
        v.q.gt = [-0.4, 0.5];
      }).on("long", () => {
        G.tween(0.7, (k) => {
          t.sx = 1 + 0.75 * k;
        }, "back");
        Snd.play("grow", 0.8, 0.8);
        v.q.gt = [0.5, 0];
      }).on("train", () => {
        Snd.play("toot", 0.7);
        t.hop(0.2);
      });
    },
    (S) => {
      const t = S.t("tree", 3.6, 1.5, { z: 0.2 }), v = S.m(-3.2, 0.9), h = S.h(-0.2, 0.7, { z: -1 });
      let n = 0;
      S.on("fast", () => {
        n++;
        whirl(v, n % 2 ? 1.2 : -2.8, 0.5, 3);
        S.once("w", () => S.wind());
      }).on("no", () => h.shake()).on("stop", () => {
        whirl(v, 2.6, 0.5, 3).then(() => {
          t.shake(0.7, 0.16);
          thump(1.2, 3);
          Snd.play("hit2", 0.7);
          v.q.dizzy = 1;
          v.say("hurt", 0.9);
          for (let i = 0; i < 14; i++) E.spawn({ p: [3.4 + rand(-0.9, 0.9), 2.8, 0.8], v: [rand(-1, 1), rand(-0.6, 0.6), rand(0, 0.6)], g: 1.6, img: 15, s: rand(0.1, 0.18), life: 1.6, c: [0.4, 0.85, 0.35], add: 0, vr: rand(-6, 6) });
        });
      });
    },
    (S) => {
      const v = S.m(1.4, 0.98, { c: "spinny" }), h = S.h(-2.2, 0.85);
      v.q.dizzy = 0.8;
      S.on("slow", () => {
        h.q.play(HA.salute, { dur: 0.8 });
        v.q.dizzy = Math.max(0, v.q.dizzy - 0.45);
        const r = v.r;
        G.tween(1.4, (k) => {
          v.r = r + k * 6.2832;
        }, "io").then(() => {
          v.r = r;
        });
      }).at(2, () => {
        v.q.dizzy = 0;
        v.say("joy", 0.9);
        v.hearts(6);
      });
    },
    (S) => {
      const v = S.m(0.6, 0.74, { c: "spinny" }), h = S.h(-3.2, 0.52, { c: "i" }), t = S.t("tree", 4, 0.9, { z: -0.6 });
      S.on("on", () => {
        on_(S, h, v, 0, 0.96, 0.1, 1.2).then(() => {
          v.q.bump(3);
          v.say("laugh", 0.8);
        });
      }).on("tall", () => {
        h.q.play(HA.cheer);
        Snd.play("h_yaa", 0.8);
        S.party();
        t.hop(0.2);
      });
    }
  ],
  /* The Red Balloon */
  [
    (S) => {
      const v = S.m(3.3, 0.82), h = S.h(-3.6, 0.9, { c: "i" }), a = S.p("robot", -1.6, 0.9, { by: 3, c: "robot", z: 1.1 }), b = S.p("drum", 0.7, 0.85, { by: 7, c: "drum", z: 1.2 });
      S.on("like", () => h.q.play(HA.cheer)).on("robot", () => {
        a.shake(0.5, 0.1);
        Snd.play("beam", 0.4, 1.6);
        a.hearts(3);
      }).on("drum", () => {
        Snd.play("drums", 0.8);
        b.hop(0.3, 0.22, 3);
        b.hearts(3);
        v.hop();
      });
    },
    (S) => {
      const v = S.m(2.8, 0.82), h = S.h(-3.6, 0.85, { c: "i" }), a = S.p("kite", -1.7, 0.9, { by: 3, c: "kite", y: 2.1, z: 0.2, bob: 0.16 }), b = S.p("balloon", 0.7, 0.95, { by: 8, c: "balloon", y: 1.5, z: 1, bob: 0.14 });
      S.on("kite", () => {
        Snd.play("wind", 0.5, 1.4);
        G.tween(1, (k) => {
          a.rz = Math.sin(k * 9) * 0.2;
        }, "lin").then(() => {
          a.rz = 0;
        });
      }).on("red", () => S.spark(b.mid, 10)).on("balloon", () => {
        v.q.gt = [-0.5, 0.3];
        v.say("joy", 0.7);
      });
      void h;
    },
    (S) => {
      const b = S.p("balloon", 0.8, 0.85, { y: 1.75, z: 0.8, bob: 0.06 }), r = S.sit(S.p("robot", 0.8, 0.78, { c: "robot" }), b, 0, -1.02, 0.2), h = S.h(-3.4, 0.88), v = S.m(3.7, 0.72, { z: -0.4 });
      S.on("up", () => {
        b.to(b.x, 0.5, { y: Math.min(3, b.y + 0.42) });
        Snd.play("up", 0.5, 1 + b.y * 0.1);
        h.q.ft.look = 0.4;
      }).on("robot", () => r.shake(0.4, 0.1)).on("fly", () => {
        b.to(b.x < 1 ? 1.8 : 0.2, 0.9, { h: 0.2 });
        Snd.play("fly", 0.7);
        v.q.gt = [-0.4, 0.5];
      });
    },
    (S) => {
      const b = S.p("balloon", 1, 0.72, { y: 2.9, z: 0.6, bob: 0.08 }), r = S.sit(S.p("robot", 1, 0.66, { c: "robot" }), b, 0, -1.02, 0.2), h = S.h(-1.4, 0.92);
      S.on("stop", () => {
        h.to(clamp(h.x + 0.8, -2, 0.6), 0.5, { h: 1.3 });
        h.q.play(HA.leap, { dur: 0.6 });
        Snd.play("bounce", 0.8, 1.2);
        b.to(b.x + 0.5, 0.6, { y: b.y + 0.12 });
      }).on("robot", () => {
        r.shake(0.5, 0.14);
        Snd.play("beam", 0.4, 1.6);
      });
    },
    (S) => {
      const b = S.p("balloon", 0.4, 0.72, { y: 3, z: 0.4, bob: 0.08 }), r = S.sit(S.p("robot", 0.4, 0.66), b, 0, -1.02, 0.2), v = S.m(0.4, 0.84, { c: "spinny", z: 0.9 }), h = S.h(-3.4, 0.85);
      let n = 0;
      S.on("jump", () => {
        n++;
        v.jump(0.8 + n * 0.35, 0.6).then(() => thump(0.7 + n * 0.2, 0.4));
        v.r += 0;
        const r0 = v.r;
        G.tween(0.6, (k) => {
          v.r = r0 + k * 6.2832 * n;
        }, "lin").then(() => {
          v.r = r0;
        });
        Snd.play("boing", 0.9, 0.8 + n * 0.15);
        if (n === 3) G.wait(0.3).then(() => {
          S.spark([0.4, 2.7, 1.2], 16);
          r.shake(0.4, 0.2);
          v.say("joy", 0.9);
        });
      });
      void h;
    },
    (S) => {
      const v = S.m(1.2, 0.98, { c: "spinny" }), r = S.sit(S.p("robot", 1.2, 0.62, { c: "robot" }), v, 0, 0.9, 0.4), h = S.h(-2.2, 0.95, { c: "i" }), b = S.p("balloon", 3.9, 0.7, { y: 1.8, z: 0.4, bob: 0.14 });
      S.on("has", () => {
        v.hop();
      }).on("robot", () => {
        r.hop(0.35);
        Snd.play("beam", 0.4, 1.7);
      }).at(5, () => {
        h.hearts(9);
        h.hop();
      }).at(6, () => {
        v.hearts(8);
        v.laugh();
        S.party();
      });
      void b;
    }
  ],
  /* Spinny at School */
  [
    (S) => {
      const s = S.p("school", 2.6, 1.75, { c: "school", z: -0.8 }), h = S.h(-2.8, 0.85, { c: "i" }), v = S.m(-6.2, 0.85, { c: "spinny", z: 1.1 });
      S.on("go", () => {
        h.to(Math.min(h.x + 1, 0.2), 0.7, { h: 0.25, n: 2 });
      }).on("school", () => {
        s.hop(0.15);
        Snd.play("ok", 0.6, 1.4);
      }).at(4, () => {
        if (v.x < -5) whirl(v, -3.4, 0.8, 2);
        else v.hop();
      }).at(6, () => whirl(v, Math.min(v.x + 1.3, -1.6), 0.8, 2)).on("too", () => {
        v.say("joy", 0.9);
        v.hop();
      });
    },
    (S) => {
      S.p("desk", 1.2, 1.25, { z: 0.1 });
      const h = S.h(-3.2, 0.95, { c: "i" }), a = S.p("pencil", 0.4, 0.68, { by: 3, c: "pencil", y: 1.35, z: 1.2 }), b = S.p("ruler", 2.3, 0.68, { by: 7, c: "ruler", y: 1.35, z: 1.2 });
      S.on("have", () => h.hop()).on("pencil", () => S.spark(a.mid, 8)).on("ruler", () => S.spark(b.mid, 8));
    },
    (S) => {
      const v = S.m(2.2, 1, { c: "spinny" }), a = S.p("crayon", -1.4, 0.62, { by: 3, c: "crayon", y: 0.5, z: 1.4 });
      S.h(-3.9, 0.78);
      S.on("big", () => {
        a.size(1.15, 0.5);
        Snd.play("grow", 0.8);
      }).on("red", () => {
        for (let i = 0; i < 16; i++) E.spawn({ p: [-1.4 + rand(-0.6, 0.6), rand(1, 2.4), 1.7], v: [rand(-1, 1), rand(0.4, 1.6), 0], img: 4, s: rand(0.12, 0.26), life: 1.1, c: [1, 0.22, 0.2], a: 0.9, add: 0 });
        Snd.play("splat", 0.6, 1.3);
      }).at(7, () => {
        v.hop();
        v.say("laugh", 0.8);
      });
    },
    (S) => {
      const p0 = S.art("sh0", () => Art.sheet(0), -2.9, 0.95, { c: "paper", z: 1, m: 0 }), p1 = S.art("sh1", () => Art.sheet(1), -2.9, 0.95, { c: "paper", z: 1.05, m: 0, hold: 1 }), d = S.p("desk", 1.2, 1.45, { c: "desk", z: 0.1 }), k = S.art("scr", Art.scrib, 1.2, 0.42, { w: 2, y: 1, z: 1.1, hold: 1, nosh: 1 }), v = S.m(3.9, 0.74, { z: 0.9 }), c = S.p("crayon", 3, 0.6, { y: 1.4, z: 1.6 });
      S.at(0, () => {
        c.to(-2.2, 0.4, { y: 1.1, h: 0.4 }).then(() => c.shake(0.5, 0.4));
        G.wait(0.4).then(() => {
          p1.s = p1.s1;
          p0.s = p0.s1 = 0;
          Snd.play("splat", 0.9);
        });
        v.q.mt = 0.6;
      }).at(4, () => {
        c.to(1.7, 0.4, { y: 1.6, h: 0.4 }).then(() => c.shake(0.5, 0.4));
        G.wait(0.4).then(() => {
          k.s = k.s1;
          Snd.play("splat", 0.9, 0.9);
        });
      }).on("desk", () => {
        d.shake(0.4, 0.05);
        v.say("laugh", 0.8);
      });
    },
    (S) => {
      const t = S.p("teacher", -0.2, 1.55, { c: "teacher", z: 0.6 }), k = S.art("scr", Art.scrib, -0.2, 0.34, { w: 2, y: 0.75, z: 1.2, hold: 1, nosh: 1 }), v = S.m(3.3, 0.86), h = S.h(-3.6, 0.85), c = S.p("crayon", 2, 0.6, { y: 1.4, z: 1.6 });
      S.at(0, () => {
        c.to(0.5, 0.4, { y: 1.2, h: 0.4 }).then(() => c.shake(0.5, 0.4));
        G.wait(0.4).then(() => {
          k.s = k.s1;
          Snd.play("splat", 1);
        });
      }).on("teacher", () => {
        t.shake(0.6, 0.06);
        Snd.play("ouch", 0.5, 1.2);
      }).on("oh", () => {
        h.shake();
        v.q.gt = [-0.4, -0.2];
        v.q.lt = 0.3;
      }).on("no", () => {
        v.say("sad", 0.8);
        v.shake();
      });
    },
    (S) => {
      const t = S.p("teacher", -2.7, 1.45, { c: "teacher", z: 0.5 }), p = S.art("sh2", () => Art.sheet(2), 0.5, 0.85, { c: "star", z: 1.2, m: 0, y: 0.5, by: 5 }), v = S.m(3.3, 0.92);
      S.on("happy", () => {
        t.hearts(8);
        t.hop(0.3);
      }).on("big", () => {
        p.size(1.35, 0.5);
        Snd.play("grow", 0.8);
      }).on("red", () => S.spark(p.mid, 14)).on("star", () => {
        v.say("joy", 1);
        v.hop();
        S.party();
        FX.stars([0.5, 2.4, 1.6], 24, { v: 5, c: [1, 0.4, 0.3] });
      });
    }
  ],
  /* A Little Cloud */
  [
    (S) => {
      const s = S.t("sun", 2.8, 1.1, { y: 2.2, z: -2.2, emi: 1, r: 0, c: "sunny" }), h = S.h(-2.6, 1);
      flw(S, "#ff8ac0", 0.4, 0.9);
      flw(S, "#ffd23c", 1.6, 0.8, { z: 1.2 });
      S.t("bunny", 3.8, 0.7, { z: 1.4 });
      S.on("sunny", () => {
        s.big(1.15);
        Snd.play("ok", 0.7);
      }).on("warm", () => {
        h.q.ft.smile = 1;
        h.q.play(HA.cheer);
        FX.flash([0, 2.4, 1], 2.4, [1, 0.85, 0.5]);
        h.hearts(4);
      });
    },
    (S) => {
      const c = S.cloud(0.8, 2.5, 0.7, { c: "cloud" }), v = S.m(0.8, 0.74, { hold: 1, y: 1.2, bob: 0.12, c: "thunder" });
      S.h(-3.2, 0.92, { c: "i" });
      S.on("little", () => c.small(0.7)).on("cloud", () => c.hop(0.3)).on("it", () => S.once("g", () => {
        c.out(0.15);
        c.s1 = 0;
        v.s = v.s1;
        v.pulse(1.3, 0.4);
        FX.puff([0.8, 2.4, 0.8], 24, { v: 4, s: 1.4, c: [0.8, 0.85, 1] });
        Snd.play("boing", 0.9, 0.8);
      })).on("thunder", () => {
        v.say("call", 0.9);
        v.hop();
      });
    },
    (S) => {
      const v = S.m(1.2, 0.84, { y: 1.5, bob: 0.12 }), h = S.h(-3.4, 0.92);
      let n = 0;
      S.on("boom", () => {
        flash_(n++ % 2 ? 3 : -0.6);
        v.q.mt = 0.9;
        v.say("mad", 0.8);
        h.shake();
        G.dim = 0.75;
        G.wait(0.6).then(() => {
          v.q.mt = 0.1;
        });
      }).on("storm", () => {
        S.once("r", () => S.rain(1.4));
        S.once("w", () => S.wind());
        for (const [x, y, s] of [[-3.4, 3.8, 1.3], [3.8, 3.9, 1.2]]) {
          const c = S.cloud(x, y, s);
          c.s = c.s1;
        }
      });
    },
    (S) => {
      S.cloud(-3, 3.8, 1.3);
      S.cloud(0.2, 4, 1.5);
      S.cloud(3.4, 3.8, 1.2);
      const h = S.h(-1.4, 1.05, { c: "i" }), v = S.m(3.2, 0.66, { y: 1.6, bob: 0.1 });
      S.rain(1.2);
      S.on("rain", () => {
        Snd.play("water", 0.5, 0.9);
        splash([rand(-3, 3), 0.3, 1.4], 12);
      }).on("cold", () => {
        h.q.play(HA.shiver, { dur: 1 });
        Snd.play("brr", 0.8);
      }).on("wet", () => {
        splash([-1.4, 1.8, 1.4], 30);
        h.shake();
        v.q.gt = [-0.5, -0.2];
      });
    },
    (S) => {
      const v = S.m(1.4, 0.92, { y: 0.5, bob: 0.08, c: "thunder" }), h = S.h(-2.8, 0.98);
      S.on("sad", () => v.cry()).on("hug", () => {
        h.to(-0.1, 0.7, { h: 0.3, n: 2 }).then(() => {
          v.hearts(9);
          h.hearts(4);
        });
      }).at(6, () => {
        v.q.lt = 0;
        v.q.gt = [-0.3, 0];
        v.q.at_ = -0.12;
        v.say("joy", 0.9);
        v.hop();
      });
    },
    (S) => {
      const s = S.t("sun", -3.4, 1, { y: -1.4, z: -2.4, emi: 1, r: 0, c: "sun" }), r = rainbow_(S, { hold: 1, c: "rainbow" }), v = S.m(3, 0.74, { y: 0.6, bob: 0.1 }), h = S.h(-1.8, 0.85, { c: "i" });
      S.on("up", () => {
        if (s.y < 1) {
          s.to(-3.4, 0.9, { y: 2.6 });
          Snd.play("up", 0.7);
        }
      }).on("rainbow", () => {
        if (r.s < 0.1) {
          r.s = r.s1;
          r.y = -2.4;
          r.to(0, 1, { y: 0.35, ez: "out" });
          Snd.play("magic", 1, 0.9);
        }
        S.spark([0, 4.2, -1], 14);
        v.q.gt = [-0.4, 0.4];
        h.hop();
      });
    },
    (S) => {
      rainbow_(S, { z: -0.6, s1: 1.9, c: "rainbow" });
      const v = S.m(3.6, 0.54, { y: 0.3, z: 0.2, c: "thunder", bob: 0.06 }), h = S.h(-2.2, 0.85), b = S.t("bunny", -3.8, 0.75, { z: 1.2 });
      S.on("on", () => {
        if (v.up) return v.hop();
        v.up = 1;
        G.tween(1.1, (k) => {
          const t = 1 - k * 0.5;
          v.x = -Math.cos(t * Math.PI) * 3.5;
          v.y = Math.sin(t * Math.PI) * 3.45 - 0.8;
          if (v.y < 0.3) v.y = 0.3;
        }, "io");
        Snd.play("up", 0.8);
      }).on("rainbow", () => {
        v.say("laugh", 0.9);
        h.laugh();
        b.jump(0.6, 0.34, 3);
        S.party();
        FX.stars([0, 3.4, 0.4], 22, { v: 5 });
      });
    }
  ],
  /* I Am Brave! */
  [
    (S) => {
      S.night(1);
      twinkle(S);
      starN(S, 5, { y: 2.8, h: 1.1 });
      const b = S.t("bed", 0.8, 1.9, { r: 0.1 }), h = S.h(0.8, 0.72, { y: 1.35, z: 0.8, c: "i" });
      S.on("night", () => Snd.play("lull", 0.6)).on("not", () => {
        h.shake();
      }).on("sleepy", () => {
        h.hop();
        b.q.jv = -3;
      });
    },
    (S) => {
      S.night(1);
      const h = S.h(-3.3, 0.92), a = S.p("lion", 0.6, 1.25, { hold: 1, c: "lion", z: -0.6 }), b = S.p("bear", 3.2, 1.35, { hold: 1, c: "bear", z: -0.6 }), sh = (q) => {
        if (q.s < 0.1) q.in(0.3);
        grid_(S, q, 1, [0.46, 0.4, 0.92, 0.84]);
        q.shake(0.6, 0.05);
        Snd.play("dark", 0.5, 1.3);
        h.q.play(HA.shiver, { dur: 0.7 });
      };
      S.on("boom", () => {
        flash_(3.4, 0.6);
        Cam.shake(0.8);
        h.shake();
      }).on("lion", () => sh(a)).on("bear", () => sh(b)).on("angry", () => Snd.play("do_mad", 0.5));
    },
    (S) => {
      S.night(1);
      const h = S.h(-0.2, 1.1, { c: "i" });
      S.on("scared", () => {
        h.q.play(HA.shiver, { dur: 1 });
        h.q.ft.smile = -0.5;
        Snd.play("brr", 0.6);
      }).on("no", () => {
        h.q.ft.smile = 0;
        h.q.ft.angry = 0.5;
        h.hop();
        Snd.play("tick", 0.9, 0.8);
      }).on("brave", () => {
        h.q.play(HA.hero, { dur: 1.6 });
        Snd.play("h_haa", 0.9);
        S.night(0.6);
        FX.flash([-0.2, 2.2, 1], 2.6, [1, 0.8, 0.4]);
        FX.stars([-0.2, 2.4, 1], 26, { v: 6 });
      });
    },
    (S) => {
      S.night(1);
      const a = S.art("gd", () => Art.door("#3a8ae8"), 1.6, 1.95, { w: 0.6, f: 0.98, z: -0.4, c: "door" }), b = S.art("gd1", () => Art.door("#3a8ae8", 1), 1.6, 1.95, { w: 0.6, f: 0.98, z: -0.4, c: "door", hold: 1 }), v = S.m(1.6, 0.52, { hold: 1, y: 0.8, z: 0 }), h = S.h(-2.4, 0.98, { c: "i" });
      S.on("can", () => h.to(-0.6, 0.6, { h: 0.2, n: 2 })).on("open", () => S.once("o", () => {
        h.q.play(HA.push, { dur: 0.7 });
        G.wait(0.3).then(() => {
          b.s = b.s1;
          a.s = a.s1 = 0;
          Snd.play("squeak", 0.9, 0.7);
          FX.flash([1.6, 2, 0], 1.8, [0.7, 0.8, 1]);
        });
      })).on("door", () => G.wait(0.5).then(() => {
        if (v.s < 0.1) {
          v.s = v.s1;
          v.q.lt = 0.4;
          v.pulse(1.2, 0.3);
        }
      }));
    },
    (S) => {
      S.night(0.9);
      const v = S.m(1.4, 0.92, { y: 0.4, bob: 0.06, c: "thunder" }), h = S.h(-2.8, 0.95);
      v.q.lt = 0.35;
      S.on("it", () => {
        S.spark([1.4, 2.2, 1.2], 10);
      }).on("sad", () => v.cry()).on("scared", () => {
        v.shake();
        v.say("sad", 0.8);
      }).on("too", () => {
        h.hearts(5);
        h.q.play(HA.salute, { dur: 0.9 });
      });
    },
    (S) => {
      S.night(0.9);
      const b = S.t("bed", 1.6, 1.9, { c: "bed", r: 0.1 }), v = S.m(-2.2, 0.64, { y: 0.4, c: "thunder", z: 0.8 }), h = S.h(-3.9, 0.88);
      S.on("come", () => h.q.play(HA.salute, { dur: 0.9 })).on("in", () => v.hop()).at(3, () => {
        if (v.b) return;
        v.b = 1;
        v.to(1.6, 0.8, { y: 1.45, z: 0.6, h: 0.8 }).then(() => {
          b.q.jv = -4;
          Snd.play("squeak", 0.7, 0.8);
          v.say("joy", 0.8);
          v.hearts(6);
        });
      }).on("bed", () => b.pulse(1.05, 0.5));
    },
    (S) => {
      S.night(1);
      twinkle(S);
      S.t("moon", -3.4, 0.8, { y: 2.8, z: -2.4, emi: 1, r: 0, bob: 0.05 });
      const b = S.t("bed", 0.4, 2.1, { r: 0.1 }), v = S.m(1.2, 0.54, { y: 1.55, z: 0.5, c: "thunder" }), h = S.h(-0.6, 0.6, { y: 1.5, z: 1, c: "i" });
      S.on("tired", () => {
      }).at(2, () => {
        h.q.ft.open = 0.05;
        S.once("z1", () => S.zzz(h));
      }).at(5, () => {
        v.q.lt = 0.95;
        S.once("z2", () => S.zzz(v));
        Snd.play("snore", 0.5);
      }).on("good", () => {
        S.once("l", () => Snd.play("lull", 0.8));
      }).on("night", () => {
        v.hearts(3);
        h.hearts(3);
        b.pulse(1.03, 0.6);
      });
    }
  ],
  /* The Dragon */
  [
    (S) => {
      const a = S.p("king", -3.4, 0.95, { by: 3, c: "king", z: 1.1 }), b = S.p("queen", -1.4, 0.95, { by: 7, c: "queen", z: 1.1 }), c = S.p("castle", 2.3, 1.6, { by: 10, c: "castle", z: -0.4 });
      S.on("king", () => {
        a.hop(0.4);
        Snd.play("sign", 0.4, 1.2);
      }).on("queen", () => b.hop(0.4)).on("big", () => {
        c.s1 < 1.8 && c.size(2, 0.5);
        Snd.play("grow", 0.7, 0.8);
      }).on("castle", () => S.spark([2.3, 3.4, 0.4], 12));
    },
    (S) => {
      S.p("castle", -3, 1.3, { z: -1 });
      const d = S.p("dragon", 6.4, 1.5, { c: "dragon", y: 1.4, z: 0.6, bob: 0.12 }), puff_ = () => {
        Snd.play("flame", 1);
        for (let i = 0; i < 26; i++) E.spawn({ p: [d.x - 1, d.y + 1.9, 1.2], v: [rand(-7, -3), rand(-1.2, 1.2), 0], img: 4, s: 0.2, s2: rand(0.5, 0.9), life: rand(0.4, 0.8), c: pick([[1, 0.55, 0.15], [1, 0.8, 0.3], [1, 0.3, 0.1]]), add: 0.4 });
      };
      S.at(1, () => {
        if (d.x > 4) d.to(1.8, 1, { y: 0.5, h: 0.5 });
        else d.hop(0.4);
        Snd.play("wind", 0.8, 0.8);
      }).on("angry", () => {
        d.shake(0.8, 0.12);
        Snd.play("do_mad", 0.8, 0.8);
        Cam.shake(0.5);
      }).at(4, () => puff_());
    },
    (S) => {
      const a = S.p("king", -2.8, 1.05, { c: "king", z: 1.1 }), b = S.p("queen", -0.7, 1.05, { c: "queen", z: 1.1 }), d = S.p("dragon", 3, 1.35, { y: 1, z: 0, bob: 0.14 }), run = (q) => {
        q.shake(0.8, 0.18);
        Snd.play("brr", 0.8, 1.2);
        for (let i = 0; i < 6; i++) E.spawn({ p: [q.x + rand(-0.5, 0.5), q.top[1], 1.6], v: [rand(-1.4, 1.4), rand(1, 2), 0], g: 6, img: 10, s: 0.08, life: 0.8, c: [0.5, 0.8, 1], add: 0, rot: Math.PI });
      };
      S.on("scared#1", () => run(a)).on("scared#2", () => run(b)).on("is", () => {
      }).at(0, () => {
        d.shake(0.5, 0.06);
      });
    },
    (S) => {
      const h = S.h(-1.2, 1.1, { c: "i" }), v = S.m(-3.8, 0.7, { z: -0.2 }), d = S.p("dragon", 3.2, 1.3, { y: 0.9, z: 0.2, bob: 0.14 });
      S.on("hero", () => {
        h.q.play(HA.hero, { dur: 1.4 });
        Snd.play("trans", 0.6, 1.2);
        FX.stars([-1.2, 2.4, 1], 24, { v: 5 });
      }).on("brave", () => {
        h.hop();
        Snd.play("h_haa", 0.9);
        v.hop();
        d.shake(0.5, 0.08);
        FX.flash([-1.2, 2.2, 1], 2.2, [1, 0.85, 0.4]);
      });
    },
    (S) => {
      const v = S.m(-2.8, 0.95), d = S.p("dragon", 3, 1.3, { c: "dragon", y: 0.4, z: 0, bob: 0.1 }), c = S.t("cake", -0.1, 1, { hold: 1, c: "cake", z: 1.2 });
      S.on("magic", () => {
        v.q.mt = 1;
        v.say("joy", 0.9);
        Snd.play("magic", 1);
        FX.stars([-2.2, 2.4, 1.2], 26, { v: 5 });
        G.wait(0.6).then(() => {
          v.q.mt = 0.1;
        });
      }).on("big", () => {
        if (c.s < 0.1) c.in(0.4);
        else c.big(1.2);
        c.size(1.35, 0.6);
      }).on("dragon", () => {
        d.hop(0.5);
        d.hearts(3);
        Snd.play("chomp", 0.8, 0.8);
      });
    },
    (S) => {
      const d = S.p("dragon", 1.8, 1.4, { c: "dragon", z: 0.4 }), h = S.h(-2.8, 0.98, { c: "hero" }), v = S.m(-4.2, 0.55, { z: -0.6 }), a = S.p("king", 4.1, 0.7, { z: 1.4 });
      S.on("happy", () => {
        d.jump(0.6, 0.4, 2);
        d.hearts(8);
        Snd.play("yay", 0.7);
      }).on("hug", () => {
        h.to(-0.2, 0.7, { h: 0.3, n: 2 }).then(() => {
          h.hearts(6);
          d.hearts(6);
        });
      }).on("hero", () => {
        h.q.play(HA.cheer);
        a.hop(0.4);
        v.hop();
        S.party();
      });
    },
    (S) => {
      S.p("castle", -3.4, 1.1, { z: -1.4 });
      const d = S.p("dragon", 0, 1.45, { c: "dragon", y: 0.7, z: 0.2, bob: 0.14 }), a = S.sit(S.p("king", 0, 0.5, { hold: 1, c: "king" }), d, -0.22, 0.55, 0.4), b = S.sit(S.p("queen", 0, 0.5, { hold: 1, c: "queen" }), d, 0.22, 0.55, 0.4), h = S.h(-3.6, 0.8, { z: 1.4 }), v = S.m(3.8, 0.6, { z: 1 });
      let k_ = 0;
      const fly = () => {
        k_++;
        const x = k_ % 2 ? 1.6 : -1.4;
        d.fl = x > d.x ? 1 : 0;
        d.to(x, 1, { y: 1.5, h: 0.4 });
        G.tween(1, (k) => {
          d.rz = Math.sin(k * 3.14) * 0.12 * (x > 0 ? -1 : 1);
        }, "lin").then(() => {
          d.rz = 0;
        });
        Snd.play("wind", 0.6, 1.1);
      };
      S.at(0, fly).at(2, fly).on("king", () => {
        if (a.s < 0.1) {
          a.s = a.s1;
          Snd.play("pop", 0.8);
        }
        a.hop(0.3);
      }).on("queen", () => {
        if (b.s < 0.1) {
          b.s = b.s1;
          Snd.play("pop", 0.8, 1.2);
        }
        b.hop(0.3);
      }).at(6, fly).at(10, () => {
        fly();
        h.laugh();
        v.laugh();
        S.party();
      });
    }
  ]
);
