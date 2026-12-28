"use strict";
Object.assign(Book.pics, {
  zh10: ["家", "爷", "奶", "d_ge", "d_jie", "d_di", "d_mei"],
  zh12: ["door", "家"],
  zh13: ["饭", "汤", "包", "肉", "chick"],
  zh14: ["door", "鸡"],
  zh15: ["虎", "象", "猴", "熊"],
  zh16: ["书", "本", "笔", "画", "家", "字", "d_bag"],
  zh17: ["家"],
  en9: ["crab", "web"],
  en10: ["mom", "dad", "baby", "nose", "hand", "mouth"],
  en11: ["mom", "dad", "boy", "girl", "bread", "soup", "donut", "cookie", "carrot", "honey", "juice", "horse"],
  en13: ["panda", "zebra", "lion", "tiger", "bear", "monkey"],
  en14: ["monkey"],
  en15: ["d_shirt", "d_pants", "coat", "d_sock", "shoe"],
  en16: ["bike", "truck", "train", "plane"],
  en17: ["gift", "party", "song", "lion", "bear", "panda", "zebra", "monkey", "tiger"]
});
Object.assign(Book.spots, { zh11: ["jungle", "farm", "snow"], en17: ["space", "candy"] });
Object.assign(Art, {
  // 画板上的一张纸：小朋友用蜡笔画的
  paper: (k) => Art.cv(512, 512, (x) => {
    const R = rng(9), W = (w, c, f) => {
      x.strokeStyle = c;
      x.lineWidth = w;
      x.lineCap = x.lineJoin = "round";
      x.beginPath();
      f();
      x.stroke();
    };
    x.fillStyle = "rgba(40,20,80,.35)";
    x.fillRect(34, 38, 456, 456);
    x.fillStyle = "#fffdf4";
    x.fillRect(24, 24, 456, 456);
    x.strokeStyle = "#d9a45c";
    x.lineWidth = 16;
    x.strokeRect(24, 24, 456, 456);
    x.fillStyle = "#8a5a2a";
    x.fillRect(206, 4, 92, 38);
    if (k === "bird") {
      x.fillStyle = "#ff6a4a";
      x.beginPath();
      x.ellipse(250, 270, 108, 82, 0, 0, 7);
      x.fill();
      x.beginPath();
      x.arc(336, 196, 58, 0, 7);
      x.fill();
      x.fillStyle = "#ffc93c";
      x.beginPath();
      x.moveTo(388, 180);
      x.lineTo(444, 200);
      x.lineTo(388, 220);
      x.fill();
      x.fillStyle = "#fff";
      x.beginPath();
      x.arc(350, 184, 17, 0, 7);
      x.fill();
      x.fillStyle = "#20104a";
      x.beginPath();
      x.arc(355, 185, 9, 0, 7);
      x.fill();
      W(15, "#d43a2a", () => {
        x.moveTo(190, 250);
        x.quadraticCurveTo(230, 350, 300, 262);
      });
      W(12, "#ffa03c", () => {
        x.moveTo(226, 350);
        x.lineTo(220, 408);
        x.moveTo(276, 350);
        x.lineTo(282, 408);
      });
      W(16, "#ff6a4a", () => {
        x.moveTo(150, 260);
        x.lineTo(92, 214);
        x.moveTo(150, 280);
        x.lineTo(84, 282);
      });
    }
    if (k === "rain") {
      x.fillStyle = "#7f8fd0";
      for (const [u, v, r] of [[170, 170, 58], [240, 140, 76], [320, 160, 64], [250, 190, 70]]) {
        x.beginPath();
        x.arc(u, v, r, 0, 7);
        x.fill();
      }
      for (let i = 0; i < 26; i++) {
        const u = 100 + R() * 310, v = 260 + R() * 160;
        W(10, "#3c9cff", () => {
          x.moveTo(u, v);
          x.lineTo(u - 10, v + 34);
        });
      }
    }
    if (k === "home") {
      x.fillStyle = "#ffd86a";
      x.fillRect(136, 240, 240, 180);
      x.fillStyle = "#ff5f5f";
      x.beginPath();
      x.moveTo(104, 250);
      x.lineTo(256, 110);
      x.lineTo(408, 250);
      x.fill();
      x.fillStyle = "#7a4a1e";
      x.fillRect(222, 320, 68, 100);
      x.fillStyle = "#6fd0ff";
      x.fillRect(158, 272, 50, 50);
      x.fillRect(304, 272, 50, 50);
      W(10, "#3aa04a", () => {
        x.moveTo(60, 424);
        x.lineTo(450, 424);
      });
    }
    if (!k) {
      x.fillStyle = "rgba(120,90,60,.10)";
      x.fillRect(40, 48, 424, 416);
    }
  }),
  // 红绿灯：红的亮还是绿的亮
  light: (g) => Art.cv(256, 512, (x) => {
    x.fillStyle = "#3a4066";
    x.fillRect(112, 300, 32, 206);
    x.fillStyle = "#232848";
    const r = 40;
    x.beginPath();
    x.moveTo(40 + r, 10);
    x.arcTo(216, 10, 216, 330, r);
    x.arcTo(216, 330, 40, 330, r);
    x.arcTo(40, 330, 40, 10, r);
    x.arcTo(40, 10, 216, 10, r);
    x.fill();
    x.lineWidth = 8;
    x.strokeStyle = "#fff4df";
    x.stroke();
    const L = (y, c, d, on) => {
      if (on) {
        x.save();
        x.shadowColor = c;
        x.shadowBlur = 40;
        Art.ball(x, 128, y, 60, c);
        x.restore();
        Art.ball(x, 128, y, 60, c);
      } else {
        x.fillStyle = d;
        x.beginPath();
        x.arc(128, y, 56, 0, 7);
        x.fill();
      }
    };
    L(96, "#ff4a4a", "#5a2036", !g);
    L(244, "#3ce07a", "#1a5040", g);
  }),
  // 从天上看下去：一块一块的田，一条弯弯的长河
  land: () => Art.cv(1280, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h), R = rng(4), P = [], Q = [];
    g.addColorStop(0, "#9fdf8a");
    g.addColorStop(0.4, "#6cc45c");
    g.addColorStop(1, "#2f8a48");
    x.save();
    x.beginPath();
    x.moveTo(0, 60);
    x.quadraticCurveTo(640, -30, 1280, 60);
    x.lineTo(1280, h);
    x.lineTo(0, h);
    x.closePath();
    x.fillStyle = g;
    x.fill();
    x.clip();
    for (let j = 0; j < 7; j++) for (let i = -12; i < 13; i++) {
      const y0 = 30 + Math.pow(j / 7, 1.6) * 470, y1 = 30 + Math.pow((j + 1) / 7, 1.6) * 470, k0 = 46 + j * 26, k1 = 46 + (j + 1) * 26;
      if (R() < 0.45) continue;
      x.globalAlpha = 0.3 + R() * 0.25;
      x.fillStyle = pick(["#d8e86a", "#4fae4e", "#b8e07a", "#f0d868", "#3d9a4c"]);
      x.beginPath();
      x.moveTo(640 + i * k0, y0);
      x.lineTo(640 + (i + 0.92) * k0, y0);
      x.lineTo(640 + (i + 0.92) * k1, y1 - 3);
      x.lineTo(640 + i * k1, y1 - 3);
      x.fill();
    }
    x.globalAlpha = 1;
    for (let i = 0; i <= 60; i++) {
      const t = i / 60, y = 34 + Math.pow(t, 1.35) * 480, c = 700 + Math.sin(t * 9.5) * (70 + t * 260) - t * 90, z = 4 + t * 40;
      P.push([c - z, y]);
      Q.unshift([c + z, y]);
    }
    const D = (L, c, W) => {
      x.beginPath();
      L.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p));
      x.closePath();
      x.lineJoin = "round";
      if (W) {
        x.lineWidth = W;
        x.strokeStyle = c;
        x.stroke();
      } else {
        x.fillStyle = c;
        x.fill();
      }
    };
    D([...P, ...Q], "#e8f4d0", 9);
    D([...P, ...Q], "#3f9ff0");
    x.strokeStyle = "rgba(210,240,255,.75)";
    x.lineWidth = 4;
    x.lineCap = "round";
    for (let i = 6; i < 58; i += 7) {
      const p = P[i], q = Q[60 - i], k = q[0] - p[0];
      x.beginPath();
      x.moveTo(p[0] + k * 0.3, p[1]);
      x.lineTo(p[0] + k * 0.7, p[1] + 2);
      x.stroke();
    }
    x.restore();
  })
});
const BTINT = [void 0, [0.25, 0.75, 1, 0.62], [1, 0.48, 0.28, 0.62], [0.55, 1, 0.42, 0.55], [1, 0.82, 0.2, 0.62]], SUN = { y: 2.8, z: -2.5, emi: 1, r: 0 };
const PERCH = [[0, 1], [-1.05, 0.7], [1.05, 0.7], [-0.66, 0.92], [0.66, 0.92], [-1.15, 0.44], [1.15, 0.44], [-0.36, 1.05], [0.36, 1.05], [0, 0.32]];
const perch = (S, v, i, o = {}) => S.sit(S.t("bird", 0, 0.4, Object.assign({ tint: BTINT[i % 5], r: i % 2 ? -0.3 : 0.3 }, o)), v, PERCH[i][0], PERCH[i][1], 0.45);
const hide_ = (S, k, n, x, s, o = {}) => S[k](n, x, s, Object.assign({ hold: 1 }, o));
const land = (S, i, v, k) => {
  if (i.ride) return i.hop(0.5, 0.3);
  i.s = i.s1;
  Snd.play("tweet", 0.55, rand(0.85, 1.3));
  return S.board(i, v, PERCH[k][0], PERCH[k][1], 0.45, 0.3);
};
const walk = (i, x, d = 0.8, o = {}) => {
  i.s = i.s1;
  if (Math.abs(i.x - x) < 0.1) return i.hop(0.4, 0.3);
  if (!o.keep) i.fl = i.x > x ? o.left ? 0 : 1 : o.left ? 1 : 0;
  return i.to(x, d, Object.assign({ h: 0.35, n: 3 }, o));
};
const sway = (S, L, a = 0.05) => S.loop(() => {
  L.forEach((q, i) => {
    q.rz = Math.sin(S.T * 5 + i * 1.3) * a;
  });
});
const starN = (S, n, o = {}) => {
  const R = rng(o.seed || 5);
  return Array.from({ length: n }, (_, i) => {
    const x = -4.6 + (i + 0.5) / n * 9.2 + (R() - 0.5) * 0.5, y = (o.y || 2.5) + R() * (o.h || 1.5);
    return S.t("star", x, (o.s || 0.24) + R() * 0.1, Object.assign({ y, z: -1.6 - R(), emi: 1, bob: 0.06, r: 0 }, o.o));
  });
};
SHOW.zh.push(
  /* 十只小鸟 */
  [
    (S) => {
      const v = S.m(1.4, 0.86, { c: "花" }), b = hide_(S, "t", "bird", -6.4, 0.46, { y: 3.2, c: ["小", "鸟"] });
      S.h(-3.5, 0.78);
      S.at(2, () => {
        if (b.x < -5) {
          b.s = b.s1;
          Snd.play("tweet", 0.7);
          b.to(-1.6, 0.55, { y: 2.6 });
        }
      }).on("来", () => land(S, b, v, 0)).on("看", () => {
        v.q.gt = [0, 0.3];
        v.hearts(5);
      });
    },
    (S) => {
      const v = S.m(0.6, 0.9), L = [perch(S, v, 0), ...[1, 2, 3].map((i) => hide_(S, "t", "bird", i % 2 ? -6.5 : 6.5, 0.4, { y: 2.6 + i * 0.3, tint: BTINT[i], r: i % 2 ? -0.3 : 0.3 }))];
      S.h(-3.6, 0.75);
      S.at(0, () => {
        land(S, L[1], v, 1);
        land(S, L[2], v, 2);
      }).at(3, () => L.slice(0, 3).forEach((q, i) => G.wait(i * 0.1).then(() => q.hop(0.5, 0.3)))).at(4, () => land(S, L[3], v, 3)).at(7, () => L.forEach((q, i) => G.wait(i * 0.08).then(() => q.hop(0.5, 0.3))));
    },
    (S) => {
      const v = S.m(0.2, 0.92), L = Array.from({ length: 10 }, (_, i) => i < 4 ? perch(S, v, i) : hide_(S, "t", "bird", i % 2 ? -6.6 : 6.6, 0.4, { y: 1.6 + i * 0.22, tint: BTINT[i % 5], r: i % 2 ? -0.3 : 0.3 }));
      for (let k = 0; k < 6; k++) S.at(k, () => {
        land(S, L[4 + k], v, 4 + k);
        G.wait(0.4).then(() => v.q.bump(1.5));
      });
      S.at(5, () => G.wait(0.6).then(() => {
        v.say("laugh", 0.8);
        S.party();
      }));
    },
    (S) => {
      const v = S.m(0, 0.92), L = Array.from({ length: 10 }, (_, i) => perch(S, v, i));
      let y = 0;
      S.loop(() => L.forEach((q, i) => {
        q.sy = 1 + Math.sin(S.T * 22 + i) * 0.12;
      }));
      S.on("上", () => {
        y = y > 0.9 ? 0 : y + 0.36;
        Snd.play("swish", 0.7, 0.9 + y * 0.3);
        v.to(0, 0.45, { y, ez: "back" });
        L.forEach((q) => q.jump(0.3, 0.4));
        FX.puff([0, 0.1, 0.8], 6, { v: 2 });
      }).at(3, () => L.forEach((q, i) => G.wait(i * 0.05).then(() => q.hop(0.4, 0.3))));
    },
    (S) => {
      S.h(-3.8, 0.7);
      S.t("mountain", 2.6, 1.5, { z: -1.6 });
      const v = S.m(-1.4, 0.78, { y: 0.75, bob: 0.14 }), L = Array.from({ length: 10 }, (_, i) => perch(S, v, i));
      S.loop(() => {
        L.forEach((q, i) => {
          q.sy = 1 + Math.sin(S.T * 22 + i) * 0.12;
        });
        if (Math.random() < 0.12) petalsAt([v.x, v.y + 1.6, 0.8], 1, 0.2);
      });
      S.on("飞", () => {
        const x = v.x > 0 ? -2 : 2.2;
        Snd.play("wind", 0.6, 1.3);
        v.q.mt = 0.8;
        v.say("joy");
        G.tween(1.3, (k) => {
          v.rz = Math.sin(k * Math.PI) * (x > 0 ? -0.22 : 0.22);
        }, "lin");
        v.to(x, 1.3, { h: 0.25 }).then(() => {
          v.q.mt = 0.1;
        });
      }).on("大", () => v.big(1.08));
    },
    (S) => {
      const v = S.m(0.4, 0.92, { c: "他" }), L = Array.from({ length: 10 }, (_, i) => perch(S, v, i, { c: i ? "" : ["小", "鸟"] }));
      S.h(-3.6, 0.8);
      S.on("爱", () => v.hearts(9)).on("飞", () => v.jump(0.9, 0.5)).on("鸟", () => {
        L.forEach((q, i) => G.wait(i * 0.05).then(() => q.hop(0.5, 0.3)));
        Snd.play("tweet", 0.8);
        S.party();
        v.say("laugh", 0.8);
      });
    }
  ],
  /* 一家人 */
  [
    (S) => {
      S.p("家", 0.4, 1.9, { z: -1.1, c: "家" });
      S.h(-3.4, 0.85, { c: "我", z: 1 });
      const a = S.p("爷", 1.9, 0.95, { by: 4, c: "爷", z: 1.2 }), b = S.p("奶", 3.6, 0.95, { by: 7, c: "奶", z: 1.2 });
      S.on("有", () => a.hop()).on("和", () => b.hop());
    },
    (S) => {
      S.p("家", 0, 1.7, { z: -1.6 });
      S.p("d_ge", -3.2, 1.12, { by: 1, c: "哥", z: 1.1 });
      S.p("d_jie", -1.3, 1.12, { by: 4, c: "姐", z: 1.2 });
      S.p("d_di", 1.2, 0.8, { by: 7, c: "弟", z: 1.3 });
      S.p("d_mei", 2.9, 0.8, { by: 10, c: "妹", z: 1.2 });
    },
    (S) => {
      S.p("家", -3.2, 1.3, { z: -1.4 });
      S.t("tree", 3.6, 1.4, { z: -1 });
      const v = S.m(0.8, 0.7, { c: "他", z: 0.9 });
      for (const [x, y, s] of [[-1.6, 3.7, 1.2], [1.4, 3.9, 1.5], [4, 3.6, 1.1]]) S.cloud(x, y, s, { by: 1, c: "雨" });
      S.on("雨", () => S.once("r", () => {
        S.rain(1.5);
        v.q.wet = 1;
      })).on("哭", () => v.cry());
    },
    (S) => {
      S.p("家", -3.6, 1.2, { z: -1.6 });
      S.rain(0.8);
      const v = S.m(2.4, 0.72, { c: "他", z: 0.9 }), a = S.p("d_mei", -2.9, 0.8, { c: "妹", z: 1.2 }), b = S.p("d_di", -4.1, 0.8, { c: "弟", z: 0.9 });
      v.q.wet = 1;
      v.q.lt = 0.4;
      S.on("看", () => {
        walk(a, -0.1, 0.8, { keep: 1 });
        v.q.gt = [-0.5, 0.1];
      }).on("爱", () => {
        walk(b, 0.7, 0.9, { keep: 1, z: 1.5 });
        G.wait(0.6).then(() => {
          b.hearts();
          v.q.lt = 0;
          v.q.gt = [-0.3, 0];
          v.say("joy", 0.8);
          v.hop();
        });
      });
    },
    (S) => {
      S.p("家", -2.9, 1.9, { z: -1.2, c: "家" });
      const v = S.m(3.6, 0.74, { z: 0.9 }), L = [S.p("d_di", -0.7, 0.78, { z: 1.3 }), S.p("d_mei", -4.3, 0.78, { z: 1.3 })];
      S.on("来", () => {
        L.forEach((q) => q.hop(0.4, 0.3));
        v.to(Math.max(-1.6, v.x - 1.3), 0.55, { h: 0.35, n: 2 });
        Snd.play("stomp", 0.4, 1.4);
      }).on("家", () => {
        v.hearts();
      });
    },
    (S) => {
      S.p("家", 0, 1.8, { z: -1.8, c: "家" });
      const v = S.m(0, 0.8, { z: 0.4 }), L = ["爷", "d_ge", "d_di", "d_mei", "d_jie", "奶"].map((n, i) => S.p(n, [-4.1, -2.9, -1.8, 1.8, 2.9, 4.1][i], [0.85, 1, 0.74, 0.74, 1, 0.85][i], { z: 1.1 + i % 2 * 0.2, c: "人" }));
      S.on("我", () => v.hop()).on("一", () => {
        v.hearts(8);
      }).on("人", () => {
        L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop(0.5, 0.3)));
        v.laugh();
        S.party();
      });
    }
  ],
  /* 春夏秋冬 */
  [
    (S) => {
      const v = S.m(0.6, 0.95, { c: "花" });
      S.t("sun", 3.6, 0.8, SUN);
      S.h(-3.5, 0.78);
      [[-2.1, "#ff8ac0"], [-0.9, "#ffd23c"], [2.6, "#8ab8ff"], [3.9, "#ff7a5a"]].forEach(([x, c]) => flw(S, c, x, 0.55, { by: 1, z: 1.5 }));
      S.on("来", () => petalsAt([0.6, 2.6, 0.6], 20, 1.6)).on("笑", () => v.laugh());
    },
    (S) => {
      const v = S.m(0.4, 0.95), s = S.t("sun", 3, 1.2, Object.assign({}, SUN, { c: ["热", "夏"] }));
      S.h(-3.6, 0.75);
      S.on("热", () => {
        s.big(1.25);
        v.q.dizzy = 0.6;
        v.q.gt = [0, 0.4];
        v.say("sad", 0.7);
        S.steam(() => v.top);
      });
      S.sea(0.62, { by: 5 });
      S.on("水", () => {
        v.q.dizzy = 0;
        v.q.gt = [0, 0];
        v.jump(1.1, 0.55);
        splash([0.4, 0.9, 1.1], 40);
        Snd.play("water", 1);
        v.say("joy");
      });
    },
    (S) => {
      Book.at("farm");
      const v = S.m(1.4, 0.95, { c: "花" }), h = S.h(-3.2, 0.8);
      S.on("风", () => S.once("w", () => S.wind())).on("飞", () => {
        if (v.q.open < 0.05) return v.shake();
        Snd.play("wind", 0.9, 0.9);
        v.shake();
        v.q.at_ = -0.4;
        G.tween(1.1, (k) => {
          v.q.open = 1 - k;
          if (Math.random() < 0.8) {
            const p = v.top;
            for (let i = 0; i < 3; i++) E.spawn({ p: [p[0] + rand(-0.8, 0.8), p[1] - rand(0, 1.2), 0.8], v: [rand(3, 7), rand(0, 2), rand(-0.5, 0.5)], img: 4, s: rand(0.09, 0.17), life: rand(1, 1.8), c: pick([[1, 0.3, 0.58], [1, 0.62, 0.84]]), a: 1, add: 0, g: 0.6, vr: rand(-6, 6) });
          }
        }, "lin").then(() => {
          v.q.open = 0;
          h.shake();
        });
      });
    },
    (S) => {
      Book.at("snow");
      const v = S.m(1, 0.95), h = S.h(-3, 0.8), n = S.snow(1);
      v.q.open = 0;
      S.on("雪", () => {
        n.k = 4;
      }).on("冷", () => {
        v.shake();
        h.shake();
        Snd.play("freeze", 0.5, 1.2);
      });
    },
    (S) => {
      Book.at("snow");
      const v = S.m(0.9, 0.95, { c: "他" }), h = S.h(-2.7, 0.85);
      S.snow(1.5);
      v.q.open = 0;
      S.on("哭", () => v.cry()).on("花", () => {
        h.q.ft.smile = -0.4;
        v.q.gt = [0, -0.4];
        v.q.bump(2);
      });
    },
    (S) => {
      S.t("sun", -3.4, 0.95, Object.assign({}, SUN, { by: 0, y: 2.6, c: "早" }));
      const v = S.m(0.9, 0.95);
      v.q.open = 0;
      S.h(-3, 0.8);
      S.on("春", () => {
        [[-1.7, "#ff8ac0"], [2.9, "#ffd23c"], [4, "#8ab8ff"]].forEach(([x, c], i) => {
          if (!S["f" + i]) {
            const f = S["f" + i] = flw(S, c, x, 0.5, { z: 1.5, hold: 1 });
            f.in();
          } else S["f" + i].hop();
        });
      }).on("来", () => {
        if (v.q.open > 0.1) return v.hop();
        Snd.play("grow", 0.9, 0.8);
        Snd.play("up", 0.6);
        G.tween(0.8, (k) => {
          v.q.open = 0.38 * k;
        }, "back");
        v.q.bump(3);
        S.spark(v.top);
      });
    },
    (S) => {
      const v = S.m(0.4, 0.92, { c: "花" });
      v.q.open = 0.38;
      S.t("sun", 3.8, 0.8, SUN);
      S.h(-3.6, 0.8);
      const grow = (o, s) => {
        Snd.play("grow", 0.9, 0.7);
        G.tween(0.6, /* @__PURE__ */ ((a) => (k) => {
          v.q.open = lerp(a, o, k);
        })(v.q.open), "back");
        if (v.s1 < s * v.q.sp.scale) v.size(s * v.q.sp.scale, 0.6);
        petalsAt(v.top, 16, 1.6);
      };
      S.on("大#1", () => grow(0.75, 1)).on("大#2", () => grow(1.08, 1.12)).on("红", () => {
        FX.flash(v.top, 4, [1, 0.3, 0.5]);
        v.hop();
      }).at(7, () => {
        v.laugh();
        S.party();
      });
    }
  ],
  /* 在不在 */
  [
    (S) => {
      const d = S.p("door", 1, 1.75, { c: "门" }), h = S.h(-2.6, 0.92);
      S.on("后", () => {
        h.to(-0.9, 0.5, { h: 0.3, n: 2 });
        d.shake();
        Snd.play("tick", 0.8, 0.6);
      }).at(4, () => {
        d.to(d.x > 2 ? 1 : 3.1, 0.5, { h: 0.2 });
        Snd.play("swish", 0.7);
        G.wait(0.4).then(() => {
          h.shake();
          Snd.play("no", 0.5);
          FX.puff([1, 0.4, 0.4], 8, { v: 2 });
        });
      });
    },
    (S) => {
      const c = S.t("car", 0.9, 1.7, { c: "车", r: 0 }), h = S.h(-3.3, 0.9), d = S.t("dog", 0.9, 0.85, { by: 6, c: ["小", "狗"], y: 1.2, z: 0.4 });
      S.on("里", () => {
        h.to(-2.2, 0.5, { h: 0.3, n: 2 });
        c.shake(0.6, 0.07);
      }).at(4, () => {
        h.shake();
        Snd.play("no", 0.5);
      }).at(6, () => {
        c.q.jv = -5;
        d.jump(1, 0.5);
        Snd.play("woof", 0.9);
      });
    },
    (S) => {
      S.sea(0.85);
      const b = S.t("boat", 0.7, 1.75, { y: 0.06, z: 0, bob: 0.1, c: "船", r: 0 }), h = S.h(-3.6, 0.8, { y: 1, z: 0.4 });
      S.art("isl", () => Art.hill("#a7dd62", "#4c9a35", "#e2ffb0"), -3.8, 1, { w: 2.1, f: 0, y: 0.12, z: 0.62, nosh: 1, wv: 9 });
      const L = [-0.45, 0, 0.45].map((o) => S.sit(S.t("duck", 0, 0.56, { by: 6, c: ["小", "鸭"] }), b, o, 0.3, 0.35));
      S.on("里", () => b.shake(0.7, 0.08)).at(4, () => {
        h.shake();
        Snd.play("no", 0.5);
      }).at(6, () => {
        Snd.play("quack", 0.8);
        L.forEach((q, i) => G.wait(i * 0.12).then(() => q.jump(0.7, 0.4)));
      });
    },
    (S) => {
      S.p("door", 3.6, 1.2, { z: -0.9 });
      S.t("car", -3.7, 1, { z: -0.9 });
      const h = S.h(-2.4, 0.85), d = S.t("dog", -3.5, 0.7, { z: 1.2 }), L = [0, 1, 2].map((i) => S.t("duck", -4.2 + i * 0.1, 0.42, { z: 1.5 + i * 0.15 })), all = (x, z) => {
        h.to(x, 0.5, { z, h: 0.3, n: 2 });
        [d, ...L].forEach((q, i) => G.wait(0.08 + i * 0.08).then(() => {
          q.fl = x < q.x ? 1 : 0;
          q.to(x - 1 - i * 0.55 * (x > 0 ? 1 : -1), 0.5, { z: z + 0.3, h: 0.3, n: 2 });
        }));
        Snd.play("rumble", 0.3, 1.8);
      };
      S.at(0, () => all(2.2, 0.6)).at(2, () => all(-1.6, 1.2)).at(4, () => all(1.2, 1.8)).at(6, () => all(-0.6, -0.2)).on("不", () => {
        h.shake();
        Snd.play("no", 0.5);
        [d, ...L].forEach((q) => q.shake());
      });
    },
    (S) => {
      const v = S.m(1.55, 0.8, { z: -0.4, y: -0.5, c: "他" }), H = S.p("家", 1.5, 1.12, { z: 0.7, c: "家" }), d = S.t("dog", -1.7, 0.9, { c: "狗", z: 1.2 }), h = S.h(-3.6, 0.85);
      S.loop(() => {
        H.rz = Math.sin(S.T * 6) * 0.02;
        H.sx = 1 + Math.sin(S.T * 4) * 0.02;
      });
      S.on("看", () => {
        H.shake(0.6, 0.06);
        h.q.play(HA.salute, { dur: 1 });
        v.to(1.55, 0.45, { y: 0.72, ez: "back" });
        Snd.play("boing", 0.8, 0.8);
      }).on("他", () => {
        v.jump(0.5, 0.5);
        Snd.play("boing", 0.6, 1);
      }).on("里", () => {
        v.say("laugh", 0.8);
        H.shake(0.5, 0.08);
        d.hop(1);
        Snd.play("woof", 0.6);
      });
    },
    (S) => {
      const v = S.m(0.9, 0.98, { c: "他" }), H = S.p("家", 0, 0.52, { c: "家" }), d = S.t("dog", -2.4, 0.8, { z: 1.2 });
      S.sit(H, v, -0.16, 0.82, 0.5);
      S.h(-3.9, 0.75);
      S.on("大", () => {
        v.big(1.14);
        thump(0.6, 0.9);
      }).on("小", () => {
        H.small(0.6);
      }).on("家", () => {
        v.laugh();
        d.hop(0.7, 0.35);
        S.party();
      });
    }
  ],
  /* 蛋在跳 */
  [
    (S) => {
      const v = S.m(3.3, 0.88);
      S.p("饭", -3.5, 0.85, { by: 3, c: "饭", z: 1 });
      S.p("汤", -1.4, 0.85, { by: 5, c: "汤", z: 1 });
      S.p("包", 0.7, 0.85, { by: 7, c: ["面", "包"], z: 1 });
      S.on("有", () => {
        v.q.mt = 0.7;
        v.q.gt = [-0.5, 0.2];
        G.wait(0.5).then(() => {
          v.q.mt = 0.1;
        });
      }).at(8, () => {
        v.hearts();
      });
    },
    (S) => {
      const v = S.m(1.6, 1, { c: "他" }), a = S.p("饭", -3.7, 0.7, { c: "饭", z: 1.2 }), b = S.p("肉", -2.3, 0.7, { c: "肉", z: 1.3 }), c = S.p("包", -0.9, 0.7, { c: ["面", "包"], z: 1.2 });
      S.on("饭", () => S.feed(a, v)).on("肉", () => S.feed(b, v)).at(9, () => S.feed(c, v).then(() => {
        v.wide(1.16);
        Snd.play("burp", 0.8);
      }));
    },
    (S) => {
      const e = S.t("egg", -1.2, 1.25, { by: 2, c: "蛋" }), v = S.m(2, 0.95, { c: "他" });
      S.h(-3.9, 0.7);
      S.on("大", () => {
        e.big(1.15);
      }).on("爱", () => v.hearts()).on("吃", () => {
        v.q.mt = 0.9;
        v.q.gt = [-0.5, 0.1];
        Snd.play("chomp", 0.5);
        G.wait(0.6).then(() => {
          v.q.mt = 0.1;
        });
      });
    },
    (S) => {
      const e = S.t("egg", -0.8, 1.25, { c: "蛋" }), v = S.m(2.4, 0.92), h = S.h(-3.6, 0.8);
      S.on("看", () => {
        v.q.gt = [-0.6, 0];
        h.q.play(HA.salute, { dur: 1 });
      }).on("在", () => e.shake(0.5, 0.12)).on("跳", () => {
        e.jump(1.5, 0.5, 3);
        Snd.play("boing", 0.8, 1.2);
        G.wait(0.3).then(() => {
          v.shake();
          h.shake();
        });
      });
    },
    (S) => {
      const e = S.t("egg", -0.4, 1.25, { c: "蛋" }), v = S.m(2.7, 0.92), k = S.p("chick", -0.4, 0.72, { by: 3, c: ["小", "鸡"], z: 0.9 });
      S.h(-3.6, 0.8);
      S.on("里", () => {
        e.shake(0.6, 0.15);
        Snd.play("tick", 1, 1.2);
      }).on("有", () => S.once("c", () => {
        Snd.play("crack", 1, 1.4);
        e.out(0.12);
        e.s1 = 0;
        FX.puff([-0.4, 0.9, 0.9], 18, { v: 4, s: 1.1, c: [1, 0.97, 0.9] });
      })).at(3, () => {
        k.jump(0.9, 0.45);
        Snd.play("tweet", 0.8, 1.4);
        v.shake();
      });
    },
    (S) => {
      const v = S.m(1.5, 0.98), k = S.p("chick", -2.4, 0.62, { c: ["小", "鸡"], z: 1.2 });
      S.on("笑", () => k.laugh()).at(3, () => {
        walk(k, -0.4, 0.5, { keep: 1 });
        Snd.play("tweet", 0.9, 1.5);
        v.q.gt = [0.4, 0];
      }).at(5, () => {
        k.jump(0.8, 0.4, 2);
        Snd.play("tweet", 0.9, 1.7);
        v.q.gt = [-0.45, 0.25];
        v.hearts(9);
        v.say("joy");
      });
    },
    (S) => {
      const v = S.m(0.5, 1, { c: "他" }), k = S.p("chick", 0, 0.46, { c: ["小", "鸡"] }), e = S.t("egg", -3.1, 0.7, { c: "蛋", z: 1.1 });
      S.sit(k, v, 0, 0.92, 0.4);
      S.h(3.7, 0.8);
      void e;
      S.on("不", () => {
        v.shake();
        Snd.play("no", 0.5);
      }).on("爱", () => {
        v.hearts(10);
      }).on("鸡", () => {
        k.hop(0.5, 0.35, 2);
        Snd.play("tweet", 0.8, 1.5);
        S.party();
        v.laugh();
      });
    }
  ],
  /* 开门 */
  [
    (S) => {
      const d = S.p("door", 1.9, 1.8, { c: "门", z: -0.2 }), c = hide_(S, "t", "cat", 1.9, 0.9, { c: ["小", "猫"], z: 0.3 });
      S.h(-3.3, 0.88);
      S.on("开", () => {
        d.shake(0.5, 0.05);
        Snd.play("squeak", 0.8);
      }).on("来", () => {
        if (c.s < 0.1) c.s = c.s1;
        Snd.play("meow", 0.8);
        c.to(c.x < 0 ? 0.4 : -0.6, 0.7, { h: 0.4, n: 3, z: 1.2 });
      });
    },
    (S) => {
      const d = S.p("door", 1.9, 1.8, { c: "门", z: -0.2 }), a = S.t("cat", -1.6, 0.9, { z: 1 }), c = hide_(S, "t", "dog", 1.9, 0.9, { c: ["小", "狗"], z: 0.3 });
      S.h(-3.8, 0.8);
      S.on("开", () => {
        d.shake(0.5, 0.05);
        Snd.play("squeak", 0.8);
      }).on("来", () => {
        if (c.s < 0.1) c.s = c.s1;
        Snd.play("woof", 0.8);
        c.to(c.x < 1 ? 1.2 : 0.1, 0.7, { h: 0.4, n: 3, z: 1.2 });
        a.hop();
      });
    },
    (S) => {
      S.p("door", 3.7, 1.3, { z: -1 });
      const a = S.t("cat", -3, 1.1, { c: "猫" }), b = S.t("dog", -0.6, 1.1, { c: "狗" }), k = S.p("鸡", 1.6, 0.85, { c: "鸡", z: 1.2, fl: 1 });
      S.on("坐", () => {
        Snd.play("shrinkS", 0.6);
        G.tween(0.35, (z) => {
          a.sy = 1 - 0.26 * z;
          a.sx = 1 + 0.12 * z;
        }, "back");
      }).on("站", () => {
        b.jump(0.6, 0.4);
        G.tween(0.35, (z) => {
          b.sy = 1 + 0.16 * z;
          b.sx = 1 - 0.06 * z;
        }, "back");
        Snd.play("up", 0.4, 1.5);
      }).on("走", () => {
        k.fl = k.x > 2.8 ? 0 : 1;
        k.to(k.x > 2.8 ? 1.4 : 4.1, 1, { h: 0.14, n: 6 });
        Snd.play("cluck", 0.7);
      });
    },
    (S) => {
      const d = S.p("door", 1.8, 1.8, { c: "门", z: -0.2 }), v = S.m(1.8, 0.92, { hold: 1, c: "他", z: 0.3 }), L = [S.t("cat", -3.6, 0.8, { z: 1.1 }), S.t("dog", -2.3, 0.8, { z: 1.3 }), S.p("鸡", -1.1, 0.6, { z: 1.5 })];
      S.on("开", () => {
        d.shake(0.8, 0.1);
        Snd.play("squeak", 1, 0.7);
      }).at(3, () => {
        if (v.s > 0.1) return v.hop();
        v.s = 0.12;
        G.tween(0.6, (k) => {
          v.s = lerp(0.12, v.s1, k);
        }, "back");
        Snd.play("boing", 1, 0.7);
        thump(1, 1.8);
        v.say("joy");
        L.forEach((q, i) => G.wait(0.1 + i * 0.06).then(() => q.jump(1, 0.5)));
      });
    },
    (S) => {
      const v = S.m(1.3, 0.98, { c: "他" }), L = [S.t("cat", -3.8, 0.8, { z: 1.1 }), S.t("dog", -2.5, 0.8, { z: 1.3 }), S.p("鸡", -1.2, 0.6, { z: 1.5 })];
      S.at(0, () => L.slice(0, 3).forEach((q) => q.hop(0.3))).at(2, () => L.slice(0, 3).forEach((q) => q.hop(0.3))).at(5, () => {
        v.q.play([[0, {}], [0.22, { y: 1.1, sy: 1.12 }, "out"], [0.42, { y: 0, sy: 0.62, sx: 1.26 }, "in"], [0.62, { sy: 1.1, sx: 0.95 }], [0.8, { sy: 0.74, sx: 1.16 }], [1.1, { sy: 0.78, sx: 1.12 }]], { hold: true });
        G.wait(0.42).then(() => {
          thump(1.8, 1.3);
          Snd.play("hit", 0.8, 0.6);
          Cam.shake(1);
          L.forEach((q, i) => q.jump(1.1 + i * 0.1, 0.55));
        });
      });
    },
    (S) => {
      const d = S.p("door", 2.7, 1.8, { c: "门", z: -0.3 }), v = S.m(1.5, 0.98, { z: 0.5 }), h = S.h(-3.5, 0.85), a = S.t("cat", -2.1, 0.7, { z: 1.4 });
      v.wide(1.12);
      S.on("关", () => {
        G.tween(0.7, (k) => {
          d.x = 2.7 - Math.sin(k * Math.PI * 3) * 0.16;
        }, "lin");
        Snd.play("squeak", 1, 0.8);
        v.q.jv = -4;
        h.q.play(HA.push);
      }).on("不", () => {
        h.shake();
        a.shake();
        Snd.play("no", 0.5);
      }).on("了", () => {
        v.say("laugh", 0.8);
        v.q.bump(3);
      });
    },
    (S) => {
      const v = S.m(0.2, 1, { c: "他" }), L = [S.t("cat", 0, 0.62, { c: "我" }), S.t("dog", 0, 0.62, { c: "我" }), S.p("鸡", 0, 0.5)], O = [[-0.62, 0.8], [0.62, 0.8], [0, 0.97]];
      L.forEach((q, i) => S.sit(q, v, O[i][0], O[i][1], 0.35));
      S.h(-3.6, 0.8);
      S.on("跳", () => {
        v.q.jv = -9;
        Snd.play("boing", 1, rand(0.8, 1.2));
        v.q.mt = 0.7;
        L.forEach((q, i) => G.wait(i * 0.05).then(() => q.jump(1.2 + i * 0.15, 0.55)));
        G.wait(0.5).then(() => {
          v.q.jv = -6;
          v.q.mt = 0.1;
        });
      }).on("上", () => L.forEach((q) => q.hop(0.3, 0.25))).at(8, () => {
        S.party();
        v.say("laugh", 0.9);
      });
    }
  ],
  /* 大象飞了 */
  [
    (S) => {
      S.t("tree", -4.1, 1.7, { z: -0.9, c: ["树", "林"] });
      S.t("tree", 0, 1.5, { z: -1.7, c: "林" });
      S.t("tree", 4.2, 1.8, { z: -0.9, c: "树" });
      S.p("虎", -2.5, 0.85, { by: 4, c: "虎", z: 1 });
      S.p("象", 0.3, 1.35, { by: 6, c: "象" });
      S.p("熊", 2.9, 0.9, { by: 8, c: "熊", z: 1 });
    },
    (S) => {
      const t = S.t("tree", 0.8, 2.1, { z: -0.3, c: "树", r: 0 }), k = S.p("猴", -2.2, 0.72, { c: ["小", "猴"], z: 1 });
      S.p("象", 3.9, 0.9, { z: -0.6, fl: 1 });
      S.on("在", () => {
        if (k.y > 1) return k.hop(0.3, 0.3);
        Snd.play("up", 0.7);
        k.to(-0.3, 0.4, { h: 0.6 }).then(() => k.to(0.4, 0.5, { y: 1.75, z: 1.5 }));
      }).on("上", () => {
        t.q.jv = -3;
        leaves([0.8, 2.6, 0.8], 14);
        k.shake();
      });
    },
    (S) => {
      S.t("tree", -3.9, 1.8, { z: -0.8 });
      const L = [S.p("虎", -2.6, 0.7, { z: 1.2 }), S.p("象", -0.6, 1, { z: 0.6 }), S.p("熊", 1.2, 0.7, { z: 1.2 })], v = S.m(6.8, 0.6, { y: 3.4, z: -0.4, bob: 0.1 });
      S.on("看", () => L.forEach((q, i) => G.wait(i * 0.08).then(() => q.hop(0.3, 0.25)))).on("天", () => {
        if (v.x > 5) {
          Snd.play("beam", 0.6, 0.6);
          v.to(2.6, 1.2, { y: 1.75 });
        } else v.to(-1.5, 0.8, { y: 1.95 }).then(() => v.to(2.6, 0.8, { y: 1.75 }));
      }).at(4, () => {
        v.say("joy");
        v.hop();
      });
    },
    (S) => {
      const t = S.t("tree", 1.1, 1.6, { z: -0.3, c: "树", r: 0 }), v = S.m(1.1, 0.47, { y: 2.2, z: 0.3, c: "他" }), L = [S.p("虎", -3.7, 0.7, { z: 1.2 }), S.p("象", -2, 1, { z: 0.5 }), S.p("猴", 3.6, 0.6, { z: 1.2 })];
      v.q.hov = 0.1;
      S.on("不", () => {
        v.shake();
        t.shake(0.6, 0.05);
        leaves([1.1, 2.6, 0.8], 12);
        Snd.play("no", 0.5);
      }).at(3, () => v.cry()).on("树", () => {
        L.forEach((q, i) => G.wait(i * 0.08).then(() => q.hop(0.4, 0.3)));
      });
    },
    (S) => {
      const t = S.t("tree", 1.9, 1.6, { z: -0.3, r: 0 }), v = S.m(1.9, 0.47, { y: 2.2, z: 0.3 }), a = hide_(S, "p", "象", -6.8, 1.15, { c: "象", z: 0.7 }), b = hide_(S, "p", "熊", -6.8, 0.82, { c: ["黑", "熊"], z: 1.2 }), c = hide_(S, "p", "虎", -6.8, 0.78, { c: "虎", z: 1.5 });
      void t;
      v.q.hov = 0.1;
      S.at(2, () => {
        walk(a, 0.2, 1, { keep: 1 });
        thump(0.6, -2);
      }).at(5, () => walk(b, -1.6, 0.8, { keep: 1 })).at(8, () => {
        walk(c, -3.1, 0.7, { keep: 1 });
        v.say("joy", 0.7);
      });
    },
    (S) => {
      const t = S.t("tree", 1.9, 1.6, { z: -0.3, r: 0 }), v = S.m(1.9, 0.47, { y: 2.2, z: 0.3 }), L = [S.p("象", 0.2, 1.15, { z: 0.7 }), S.p("熊", -1.6, 0.82, { z: 1.2 }), S.p("虎", -3.1, 0.78, { z: 1.5 })];
      v.q.hov = 0.1;
      for (let k = 0; k < 3; k++) S.at(k, () => {
        L.forEach((q) => q.jump(0.5 + k * 0.2, 0.4));
        G.wait(0.4).then(() => {
          thump(0.7 + k * 0.3, 0.5);
          t.shake(0.5, 0.05 + k * 0.03);
          leaves([1.9, 2.6, 0.8], 10 + k * 8);
          v.q.jv = -3;
        });
      });
      S.on("来", () => {
        if (v.y < 1) return v.hop();
        Snd.play("whistle", 0.5, 0.8);
        v.to(3.6, 0.6, { y: 0, z: 1, ez: "in" }).then(() => {
          thump(1.4, 3.6);
          v.q.hov = 0.6;
          v.say("joy");
          v.hearts();
          S.party();
        });
      });
    },
    (S) => {
      const v = S.m(3.4, 0.6, { y: 1.8, z: -0.3, bob: 0.12 }), a = S.p("象", -2.9, 1.1, { c: "象", z: 0.5 }), b = S.p("熊", -0.6, 0.78, { c: ["黑", "熊"], z: 1 }), c = S.p("猴", 1.2, 0.66, { c: ["小", "猴"], z: 1.1 }), up = (q, y) => {
        if (q.y > 0.3) return q.hop(0.4, 0.4);
        Snd.play("beam", 0.6, 0.8);
        const r = ufoRay(q.x, q.z - 0.2, 1.1);
        q.to(q.x, 0.9, { y, ez: "back" }).then(() => r.off());
        q.bob = 0.16;
        G.tween(0.9, (k) => {
          q.rz = Math.sin(k * 6) * 0.12;
        }, "lin");
      };
      S.t("tree", -4.5, 1.7, { z: -1.4 });
      S.on("飞#1", () => {
        up(a, 1.5);
        Snd.play("grow", 0.7, 0.7);
      }).on("飞#2", () => up(b, 1.9)).on("飞#3", () => {
        up(c, 1.6);
        v.say("laugh", 0.9);
        G.wait(0.6).then(() => S.party());
      });
    }
  ],
  /* 他爱画画 */
  [
    (S) => {
      const g = S.p("d_bag", -2.7, 1.25, { c: ["书#1", "包"] }), v = S.m(3.5, 0.84), out = (n, x, by, c) => {
        const q = S.p(n, x, 0.62, { by, c, z: 1.3 });
        S.at(by, () => {
          g.q.jv = -4;
          Snd.play("pop", 0.7, 1.2);
        });
        return q;
      };
      out("书", -1.1, 4, "书#2");
      out("本", 0.2, 6, "本");
      out("笔", 1.4, 8, "笔");
      S.on("里", () => g.shake(0.6, 0.1)).at(8, () => v.hearts());
    },
    (S) => {
      const e = S.art("pap", () => Art.paper(""), 1.4, 1.35, { w: 1, f: 0.92, z: 0.4, c: "画" }), v = S.m(-1.6, 0.92, { c: "他" }), b = S.p("笔", -0.1, 0.5, { y: 1.5, z: 1.3 }), p = S.p("画", -3.9, 0.7, { z: 1.2, c: "学" });
      void p;
      void e;
      S.on("画", () => {
        const y0 = 1.5;
        Snd.play("swish", 0.6, 1.4);
        G.tween(0.7, (k) => {
          b.x = 0.8 + Math.sin(k * 18) * 0.5;
          b.y = y0 + Math.cos(k * 13) * 0.45;
        }, "lin").then(() => {
          b.x = -0.1;
          b.y = y0;
        });
        for (let i = 0; i < 10; i++) E.spawn({ p: [1.4 + rand(-0.7, 0.7), 1.4 + rand(-0.7, 0.7), 1], v: FX.dir(1.5, 1), img: 4, s: rand(0.08, 0.18), life: 0.9, c: pick([[1, 0.35, 0.35], [0.3, 0.7, 1], [1, 0.85, 0.25], [0.4, 0.9, 0.45]]), add: 0 });
        v.hop();
      }).on("学", () => v.q.play(MA.bow));
    },
    (S) => {
      const e = S.art("papb", () => Art.paper("bird"), 0.4, 1.35, { w: 1, f: 0.92, z: 0.3 }), v = S.m(-2.9, 0.88, { c: "他" }), b = S.t("bird", 0.4, 0.72, { hold: 1, y: 0.8, z: 1, tint: [1, 0.42, 0.28, 0.75], c: ["小", "鸟"], bob: 0.1 });
      S.h(3.8, 0.75);
      S.on("画", () => {
        v.hop();
        e.shake(0.5, 0.05);
      }).at(3, () => S.spark([0.4, 1.4, 1], 8)).on("飞", () => {
        b.s = b.s1;
        Snd.play("tweet", 0.9);
        Snd.play("magic", 0.7);
        S.spark([0.4, 1.4, 1.2], 16);
        b.to(b.y > 2 ? 0.4 : 2.4, 0.9, { y: b.y > 2 ? 0.9 : 2.8, h: 0.4 });
        v.say("joy");
      });
      S.loop(() => {
        b.sy = 1 + Math.sin(S.T * 20) * 0.12;
      });
    },
    (S) => {
      const e = S.art("papr", () => Art.paper("rain"), 0.4, 1.35, { w: 1, f: 0.92, z: 0.3 }), v = S.m(-2.9, 0.88, { c: "他" }), h = S.h(3.6, 0.8), L = [[-2.2, 3.7, 1.3], [0.6, 3.9, 1.6], [3.4, 3.6, 1.2]].map(([x, y, s]) => S.cloud(0.4, 1.6, s, { hold: 1, tx: x, ty: y }));
      S.on("画", () => {
        v.hop();
        e.shake(0.5, 0.05);
      }).at(5, () => L.forEach((q, i) => {
        if (q.s > 0.1) return q.hop(0.2, 0.3);
        q.s = 0.1;
        Snd.play("magic", 0.6, 0.8);
        G.tween(0.9, (k) => {
          q.s = lerp(0.1, q.s1, k);
          q.x = lerp(0.4, q.tx, k);
          q.y = lerp(1.6, q.ty, k);
        }, "out");
      })).at(6, () => S.once("r", () => {
        S.rain(1.6);
        v.q.wet = 1;
        h.shake();
        v.shake();
      }));
    },
    (S) => {
      S.rain(1.6);
      for (const [x, y, s] of [[-2.2, 3.7, 1.3], [0.8, 3.9, 1.6], [3.6, 3.6, 1.2]]) S.cloud(x, y, s);
      const v = S.m(-2.6, 0.86, { z: 0.8 }), h = S.h(-0.2, 0.85, { z: 1.2 }), b = S.t("bird", 1.8, 0.5, { z: 1.4, tint: [1, 0.42, 0.28, 0.75] }), run = () => {
        const m = v.x > 0 ? -1 : 1;
        v.q.play((t) => WALK.ka(t, v.q), { dur: 0.9, speed: 2 });
        v.to(m > 0 ? 2.8 : -2.6, 0.9, { h: 0.3, n: 4 });
        h.to(m > 0 ? 0 : -0.2, 0.9, { h: 0.3, n: 4 });
        b.to(m > 0 ? -2 : 1.8, 0.9, { h: 0.5, n: 4 });
        splash([v.x, 0.2, 1.4], 10);
      };
      v.q.wet = 1;
      S.on("跑", run).on("冷", () => {
        v.shake();
        h.shake();
        b.shake();
        Snd.play("freeze", 0.5, 1.2);
      });
    },
    (S) => {
      S.rain(0.7);
      const e = S.art("paph", () => Art.paper("home"), -0.6, 1.2, { w: 1, f: 0.92, z: 0.3 }), v = S.m(-3.3, 0.85, { c: "他" }), H = S.p("家", 2, 1, { by: 4, c: "家", z: -0.4 });
      S.on("画", () => {
        v.hop();
        e.shake(0.5, 0.05);
      }).at(4, () => S.spark([2, 1.4, 0.8], 18)).on("大#1", () => {
        Snd.play("grow", 0.9, 0.8);
        H.s1 < 1.4 ? H.size(1.5, 0.6) : H.big(1.1);
      }).on("大#2", () => {
        Snd.play("grow", 0.9, 0.65);
        H.s1 < 1.9 ? H.size(2, 0.6) : H.big(1.08);
        thump(0.8, 2);
      });
    },
    (S) => {
      S.p("家", 0, 2.1, { z: -1.6, c: "家" });
      S.rain(0.35);
      const v = S.m(1.7, 0.78, { z: 0.9, c: "我" }), h = S.h(-1.7, 0.85, { z: 0.9 }), b = S.t("bird", 0, 0.42, { z: 1.5, tint: [1, 0.42, 0.28, 0.75] }), B = [S.p("书", -1.7, 0.46, { z: 1.9, c: "书", y: 0.5 }), S.p("书", 1.9, 0.46, { z: 2, c: "书", y: 0.5 })], z = S.p("字", -3.7, 0.72, { by: 7, c: "字", z: 1.2 });
      void z;
      S.on("看", () => {
        v.q.gt = [0, 0.4];
        B.forEach((q) => q.hop(0.2, 0.3));
      }).on("学", () => {
        h.q.play(HA.salute, { dur: 1 });
        b.hop();
      }).at(8, () => {
        v.hearts();
        S.party();
      });
    }
  ],
  /* 看星星 */
  [
    (S) => {
      S.night(1);
      twinkle(S);
      const L = starN(S, 9, { o: { c: "星" } }), h = S.h(-2.4, 0.9), c = S.t("cat", 0.2, 0.85, { z: 1.1 }), d = S.t("dog", 2, 0.85, { z: 1.1 });
      S.on("多", () => L.forEach((q, i) => G.wait(i * 0.05).then(() => q.pulse(1.5, 0.5)))).on("高", () => {
        h.jump(1.1, 0.5);
        c.jump(0.9, 0.45);
        d.jump(0.9, 0.45);
        Snd.play("up", 0.5);
      });
    },
    (S) => {
      S.night(1);
      starN(S, 8);
      const h = S.h(-3, 0.88), c = S.t("cat", -1.4, 0.75, { z: 1.3 }), d = S.t("dog", -4.2, 0.75, { z: 1.3 }), v = S.m(6.6, 0.84, { y: 3.4, z: 0, c: "他", bob: 0.1 });
      S.on("飞", () => {
        Snd.play("beam", 0.6, 0.7);
        v.x > 5 ? v.to(1.6, 1.1, { y: 2.2 }) : v.to(3.4, 0.6, { y: 2.8 }).then(() => v.to(1.6, 0.6, { y: 2.2 }));
      }).at(4, () => {
        v.to(1.7, 0.7, { y: 0.1 });
        v.say("joy");
      }).at(5, () => {
        h.hop();
        c.hop();
        d.hop();
        v.hearts();
      });
    },
    (S) => {
      S.night(1);
      starN(S, 8);
      const v = S.m(0.4, 0.92, { y: 0.1, bob: 0.08 }), L = [S.t("cat", 3.4, 0.46, { z: 1.2, c: ["大", "家"] }), S.t("dog", -3.6, 0.4, { z: 1.2, c: ["大", "家"] })], h = S.h(-2.2, 0.46, { z: 1.4, c: "我" }), O = [[1.2, 0.4], [0.02, 0.2], [-1.25, 0.4]];
      S.on("坐", () => {
        [...L, h].forEach((q, i) => G.wait(i * 0.15).then(() => S.board(q, v, O[i][0], O[i][1], i === 1 ? 1.35 : 0.7, 0.8)));
      }).on("飞", () => {
        v.to(0.4, 1.1, { y: v.y > 0.6 ? 0.1 : 0.95, ez: "io" });
        Snd.play("beam", 0.7, 0.8);
        FX.puff([0.4, 0.1, 0.6], 14, { v: 3 });
        v.q.mt = 0.6;
        G.wait(0.8).then(() => {
          v.q.mt = 0.1;
        });
      });
    },
    (S) => {
      S.night(0.8);
      starN(S, 6, { y: 3.2, h: 0.9 });
      const l = S.art("land", Art.land, 0, 1.75, { w: 2.5, f: 0, nosh: 1, wv: 9, c: ["河", "长"] }), M = [[-2.2, -0.42, 0.27], [-1.3, -0.14, 0.19], [2, -0.3, 0.24]].map(([x, k, z]) => S.t("mountain", x, z, { z: Book.near() + 0.15, y: Book.yAt(k, Book.near() + 0.15), c: "山" })), v = S.m(-1.2, 0.5, { y: 2.05, bob: 0.08 }), a = S.t("cat", 0, 0.25), b = S.t("dog", 0, 0.25), lay = () => {
        l.z = Book.near();
        l.y = Book.yAt(0.02, l.z) - l.s1 * l.sy;
      };
      lay();
      S.loop(lay);
      S.sit(a, v, -1.2, 0.42, 0.5);
      S.sit(b, v, 1.2, 0.42, 0.5);
      S.on("看", () => v.to(v.x > 0 ? -1.2 : 1.4, 1.2, { h: 0.12 })).on("山", () => M.forEach((q) => q.hop(0.15, 0.3))).on("不", () => M.forEach((q) => q.small(0.7))).on("长", () => {
        G.tween(1, (k) => {
          l.sy = 1 + Math.sin(k * Math.PI) * 0.08;
        }, "lin");
        Snd.play("water", 0.7);
        l.pulse(1.03, 0.5);
      });
    },
    (S) => {
      S.night(1);
      twinkle(S);
      const v = S.m(0, 0.86, { y: 0.5, bob: 0.1 }), X = [-3.8, -2.2, 0, 2.2, 3.8], L = X.map((x, i) => S.t("star", x, 0.5, { y: [2.2, 3, 3.75, 3, 2.2][i], z: 0.2, emi: 0.15, tint: [0.2, 0.2, 0.4, 0.6], bob: 0.06, r: 0, c: i ? "" : "星" }));
      S.on("多", () => L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop(0.2, 0.25))));
      for (let i = 0; i < 5; i++) S.at(5 + i, () => {
        const q = L[i];
        if (q.q.emi < 0.5) {
          q.q.emi = 1;
          q.q.tint = void 0;
        }
        q.pulse(1.5, 0.5);
        Snd.play("tick", 1, note(i * 2));
        FX.stars(q.mid, 10, { v: 3 });
      });
      S.at(9, () => G.wait(0.5).then(() => {
        v.say("joy");
        S.party();
      }));
    },
    (S) => {
      S.night(1);
      starN(S, 9, { y: 2.9, h: 1.2 });
      const v = S.m(0.8, 0.84, { c: "我" }), h = S.h(-1.7, 0.86, { c: "我" }), L = [S.t("cat", -3.3, 0.8, { z: 1.2, c: "人" }), S.t("dog", 3.2, 0.8, { z: 1.2, c: "人" }), S.t("duck", 4.4, 0.55, { z: 1.4 }), S.t("bunny", -4.5, 0.7, { z: 1 })];
      S.on("一", () => {
        v.hearts();
        h.hearts();
      }).on("人", () => L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop()))).on("开", () => {
        v.laugh();
        h.laugh();
      }).on("心", () => {
        S.party();
        L.forEach((q) => q.hearts(4));
        FX.stars([0, 3, 0], 30, { v: 6 });
      });
    }
  ]
);
SHOW.en.push(
  /* Run, Run, Run! */
  [
    (S) => {
      const a = S.t("ant", -2.6, 1.2, { c: "ant" });
      S.t("tree", 4.2, 1.6, { z: -1 });
      S.m(2.4, 0.72, { z: -0.6 });
      S.on("six", () => {
        a.hop(0.4, 0.3, 2);
        Snd.play("tick", 0.8, 1.4);
      }).on("legs", () => a.shake()).on("run", () => dash_(a, 2.8, 0.9, 0.25, 6));
    },
    (S) => {
      const a = S.p("crab", -2.4, 1.05, { c: "crab" }), b = S.t("ant", -3.9, 0.7, { z: 1.4 });
      S.m(2.6, 0.72, { z: -0.6 });
      S.on("ten", () => {
        a.hop(0.4, 0.3, 2);
        Snd.play("clank", 0.6, 1.8);
      }).on("legs", () => a.shake()).on("run", () => {
        a.to(a.x > 0 ? -2.6 : 2.6, 0.9, { h: 0.25, n: 6 });
        Snd.play("rumble", 0.4, 1.7);
        G.wait(0.15).then(() => b.to(b.x > 0 ? -3.9 : 1.2, 0.9, { h: 0.2, n: 6 }));
      });
    },
    (S) => {
      const v = S.m(-2.6, 0.92, { c: "i", z: -0.4 }), a = S.t("ant", 1.2, 0.7, { z: 1.4 }), b = S.p("crab", 3, 0.7, { z: 1.2 });
      S.on("run", () => {
        const x = v.x > 0 ? -2.6 : 2.4;
        v.r = x > 0 ? 0.8 : -0.8;
        v.q.play((t) => WALK.bao(t, v.q), { dur: 0.9, speed: 2 });
        Cam.shake(0.6);
        Snd.play("stomp", 0.8);
        v.to(x, 0.9).then(() => {
          v.r = x > 0 ? -0.35 : 0.35;
        });
        a.jump(0.7, 0.4);
        b.jump(0.7, 0.4);
      }).on("win", () => {
        v.q.play(MA.roar);
        v.q.mt = 1;
        v.say("call", 0.8);
        G.wait(0.7).then(() => {
          v.q.mt = 0.1;
        });
      });
    },
    (S) => {
      S.t("tree", -0.9, 2.1, { z: -0.9, r: 0 });
      S.t("tree", 3.9, 2.1, { z: -0.9, r: 0 });
      const w = S.p("web", 1.5, 1.75, { by: 1, c: "web", y: 0.3, z: 0.1 }), v = S.m(-3.6, 0.84, { z: 0.7 });
      S.at(1, () => S.once("w", () => {
        v.q.play((t) => WALK.bao(t, v.q), { dur: 0.8, speed: 2 });
        v.to(1.4, 0.8).then(() => {
          v.q.mt = 0.9;
          Snd.play("boing", 1, 0.7);
          v.shake();
          w.shake(0.7, 0.1);
        });
      })).on("big", () => w.big(1.12)).on("wet", () => {
        splash([1.5, 2.6, 0.9], 26);
        Snd.play("water", 0.7, 1.2);
      }).at(5, () => {
        v.shake();
        w.shake(0.5, 0.08);
      });
    },
    (S) => {
      S.p("web", 3.2, 1.3, { z: -0.7, y: 0.3 });
      const v = S.m(3.1, 0.74, { z: -0.2 }), a = S.t("ant", -3.2, 1, { c: "ant", z: 1 }), b = S.p("crab", -1.1, 0.9, { c: "crab", z: 1.1 });
      S.on("win", () => {
        a.jump(1.3, 0.5, 2);
        b.jump(1.3, 0.5, 2);
        S.party();
        Snd.play("cheer", 0.7);
        v.shake();
      });
    },
    (S) => {
      const v = S.m(0.4, 0.95, { c: ["i", "hug"] }), a = S.t("ant", -2.2, 0.85, { z: 1.2 }), b = S.p("crab", 2.9, 0.85, { z: 1.2 });
      S.on("hug", () => {
        a.to(-0.9, 0.4, { h: 0.3 });
        b.to(1.6, 0.4, { h: 0.3 });
        v.hearts(10);
        v.say("joy");
        G.wait(0.5).then(() => {
          a.hearts(4);
          b.hearts(4);
        });
      }).on("big", () => v.big(1.1));
    }
  ],
  /* Achoo! */
  [
    (S) => {
      S.p("mom", -2.6, 1.25, { by: 0, c: "mom" });
      S.p("dad", 0, 1.25, { by: 1, c: "dad" });
      S.p("baby", 2.5, 1, { by: 4, c: "baby", z: 1 });
    },
    (S) => {
      S.p("baby", -3.2, 0.95, { z: 0.9 });
      S.p("dad", 3.2, 1.2, { z: 0.4 });
      const a = S.p("nose", -1.5, 0.42, { by: 2, c: "nose#1", y: 0.5, z: 1.2 }), b = S.p("nose", 1.1, 0.95, { by: 5, c: "nose#2", y: 0.2, z: 1.2 });
      S.on("little", () => a.small(0.6)).on("big", () => {
        b.s1 < 1.2 ? b.size(1.3, 0.5) : b.big(1.1);
      });
    },
    (S) => {
      const v = S.m(2, 0.95, { by: 2, c: "flower" }), L = [S.p("mom", -3.7, 0.95, { z: 0.9 }), S.p("dad", -2.3, 0.95, { z: 0.7 }), S.p("baby", -0.9, 0.72, { z: 1.4 })];
      S.on("see", () => L.forEach((q) => q.hop(0.3, 0.3))).at(2, () => {
        petalsAt(v.top, 24, 1.6);
        v.say("joy");
        G.wait(0.5).then(() => L.forEach((q, i) => G.wait(i * 0.1).then(() => q.hearts(3))));
      });
    },
    (S) => {
      const v = S.m(2.2, 0.95), L = [S.p("dad", -2.7, 1.05, { z: 0.7 }), S.p("mom", -0.9, 1, { z: 0.8 }), S.p("baby", -4.1, 0.72, { z: 1.4 })];
      let n = 0;
      S.on("achoo", () => {
        const q = L[n % 3], o = v.q.open;
        n++;
        Snd.play("aww", 0.5, 2);
        q.pulse(1.15, 0.25);
        G.wait(0.2).then(() => {
          Snd.play("wind", 0.9, 1.5);
          Snd.play("pop", 0.8, 0.6);
          q.shake(0.5, 0.2);
          for (let i = 0; i < 24; i++) E.spawn({ p: [q.x + 0.4, q.mid[1] + 0.2, 1.2], v: [rand(5, 10), rand(-1, 2), rand(-1, 1)], img: 4, s: 0.08, s2: rand(0.2, 0.5), life: rand(0.4, 0.8), c: [1, 1, 1], a: 0.6, add: 0 });
          Cam.shake(0.6);
          G.tween(0.5, (k) => {
            v.q.open = Math.max(0, o - 0.36 * k);
          }, "out");
          petalsAt(v.top, 22, 1);
          v.shake();
        });
      });
    },
    (S) => {
      const a = S.p("dad", -2.4, 1.3), b = S.p("mom", 2, 1.3), h1 = S.p("hand", -4, 0.5, { c: "hand#1", y: 0.6, z: 1.4 }), h2 = S.p("hand", 4, 0.5, { c: "hand#2", y: 0.6, z: 1.4, fl: 1 });
      S.on("nose", () => {
        h1.to(a.x + 0.1, 0.5, { y: 1.05, z: 1.4 }).then(() => a.hop(0.2));
        Snd.play("swish", 0.6);
      }).on("mouth", () => {
        h2.to(b.x + 0.1, 0.5, { y: 0.9, z: 1.4 }).then(() => b.hop(0.2));
        Snd.play("swish", 0.6);
      });
    },
    (S) => {
      const v = S.m(0.3, 0.95, { c: "flower" }), L = [S.p("mom", -3, 0.95, { z: 1 }), S.p("dad", 3.5, 0.95, { z: 0.8 }), S.p("baby", 1.8, 0.66, { z: 1.6 })];
      v.q.open = 0;
      S.on("hug", () => {
        L[0].to(-1.5, 0.4, { h: 0.3 });
        L[1].to(2.2, 0.4, { h: 0.3 });
        v.hearts(10);
        v.say("joy");
      }).at(4, () => {
        Snd.play("grow", 0.9, 0.8);
        G.tween(0.8, /* @__PURE__ */ ((a) => (k) => {
          v.q.open = lerp(a, 1.05, k);
        })(v.q.open), "back");
        petalsAt(v.top, 26, 1.6);
        S.party();
      });
    }
  ],
  /* For You! */
  [
    (S) => {
      const v = S.m(0.1, 0.88, { z: -0.2 }), d = S.p("dad", -3.2, 1.1, { c: "dad" }), m = S.p("mom", 3.4, 1.1, { c: "mom" }), a = S.p("bread", -0.9, 0.55, { c: "bread", y: 0.7, z: 1.4 }), b = S.p("soup", 1.1, 0.55, { c: "soup", y: 0.7, z: 1.4 });
      S.on("for", () => v.hop()).on("dad", () => S.feed(a, d).then(() => d.hearts(4))).on("mom", () => S.feed(b, m).then(() => m.hearts(4)));
    },
    (S) => {
      const v = S.m(0.1, 0.88, { z: -0.2 }), d = S.p("boy", -3.2, 1.05, { c: "boy" }), m = S.p("girl", 3.4, 1.05, { c: "girl" }), a = S.p("donut", -0.9, 0.55, { c: "donut", y: 0.7, z: 1.4 }), b = S.p("cookie", 1.1, 0.55, { c: "cookie", y: 0.7, z: 1.4 });
      S.on("for", () => v.hop()).on("boy", () => S.feed(a, d).then(() => d.hearts(4))).on("girl", () => S.feed(b, m).then(() => m.hearts(4)));
    },
    (S) => {
      const v = S.m(0.1, 0.88, { z: -0.2 }), d = S.p("horse", -3.1, 1.15, { c: "horse", fl: 1 }), m = S.t("bee", 3.3, 0.95, { c: "bee", y: 0.8, bob: 0.14 }), a = S.p("carrot", -0.9, 0.55, { c: "carrot", y: 0.7, z: 1.4 }), b = S.p("honey", 1.1, 0.55, { c: "honey", y: 0.7, z: 1.4 });
      S.on("for", () => v.hop()).on("horse", () => S.feed(a, d).then(() => d.hearts(4))).on("bee", () => {
        Snd.play("buzz", 0.6);
        S.feed(b, m).then(() => m.hearts(4));
      });
    },
    (S) => {
      const v = S.m(0.4, 0.92), L = [S.p("bread", -3.6, 0.6, { c: "bread", y: 0.3, z: 1.2 }), S.p("donut", -2.4, 0.6, { c: "donut", y: 0.3, z: 1.3 }), S.p("cookie", -1.2, 0.6, { c: "cookie", y: 0.3, z: 1.2 })], no = (i) => {
        if (L[i].s > 0.05) {
          FX.puff([L[i].x, 0.9, 1.4], 14, { v: 3, s: 0.9, c: [1, 1, 1] });
          Snd.play("magic", 0.6, 1.4);
          L[i].out(0.15).then(() => {
            L[i].s1 = 0;
          });
        }
        v.shake();
      };
      S.at(1, () => no(0)).at(3, () => no(1)).at(5, () => {
        no(2);
        G.wait(0.5).then(() => {
          v.cry();
          v.q.dizzy = 0.5;
        });
      });
    },
    (S) => {
      const v = S.m(0.6, 0.92, { c: "flower" }), j = S.p("juice", -2.4, 0.85, { c: "juice", y: 0.3, z: 1.2 }), b = S.p("boy", -3.9, 0.85, { z: 0.8 });
      v.q.dizzy = 0.5;
      S.on("juice", () => {
        j.hop();
        b.hop(0.3);
      }).on("flower", () => {
        j.to(-0.5, 0.5, { y: 2.6, z: 1.2 }).then(() => {
          G.tween(0.3, (k) => {
            j.rz = -1.9 * k;
          });
          Snd.play("water", 0.9, 1.3);
          G.tween(1, () => {
            for (let i = 0; i < 3; i++) E.spawn({ p: [j.x + 0.55, j.mid[1] - 0.1, 1.2], v: [rand(0.4, 1.6), rand(-1, 0.6), rand(-0.2, 0.2)], g: 7, img: 10, s: rand(0.08, 0.16), life: 0.7, c: pick([[1, 0.75, 0.15], [1, 0.9, 0.4]]), add: 0 });
          }, "lin").then(() => {
            j.rz = 0;
            j.to(-2.4, 0.5, { y: 0.3 });
            v.q.dizzy = 0;
            v.say("joy");
            v.hop();
            S.spark(v.top);
          });
        });
      });
    },
    (S) => {
      const v = S.m(0.3, 0.62, { c: "flower" }), L = [S.p("boy", -3.9, 0.72, { z: 1.4 }), S.p("girl", -2.9, 0.72, { z: 1.6 }), S.t("bee", 3.6, 0.6, { y: 1.2, bob: 0.14 })], z = [0.8, 0.96, 1.12, 1.24];
      let n = 0;
      S.on("big", () => {
        Snd.play("grow", 0.9, 1 - n * 0.12);
        const s = z[Math.min(n, 3)] * v.q.sp.scale;
        n++;
        v.s1 < s ? v.size(s, 0.5) : v.big(1.05);
        v.q.bump(3);
        petalsAt(v.top, 14, 1.6);
        L.forEach((q) => q.hop(0.4, 0.3));
        if (n === 4) {
          S.party();
          thump(1, 0.3);
          v.laugh();
        }
      });
    }
  ],
  /* A Big Day */
  [
    (S) => {
      const s = S.t("sun", 0, 1.3, Object.assign({}, SUN, { y: -1.2, z: -2, by: 0, c: ["sun", "day"] })), v = S.m(1.9, 0.9), h = S.h(-2.4, 0.88);
      S.on("day", () => {
        if (s.y < 1) {
          Snd.play("up", 0.7);
          s.to(0, 1, { y: 2.3 }).then(() => S.spark([0, 3.4, -1]));
        }
      }).on("sky", () => {
        v.hop();
        h.hop();
      });
    },
    (S) => {
      const v = S.m(1.6, 0.9), a = S.t("hat", 0, 0.62, { c: "hat", tint: [0.95, 0.25, 0.3, 0.75] }), h = S.h(-3, 0.88);
      S.sit(a, v, 0, 0.92, 0.2);
      S.on("wind", () => S.once("w", () => S.wind())).at(1, () => {
        if (!a.ride) return;
        a.ride = null;
        Snd.play("wind", 0.9);
        a.to(-0.4, 0.6, { y: 2.4, h: 0.7, spin: 5 });
      }).at(3, () => {
        a.ride = null;
        a.to(a.x > 0 ? -2.4 : 3.6, 0.9, { y: 0.1, h: 0.9, n: 3, spin: -9, z: 1.3 });
        h.q.play(HA.dash, { dur: 0.8 });
        v.shake();
      });
    },
    (S) => {
      const v = S.m(1.4, 0.95, { c: "i" }), h = S.h(-2.8, 0.85);
      for (const [x, y, s] of [[-2, 3.7, 1.3], [1.6, 3.9, 1.6], [4.2, 3.6, 1.1]]) S.cloud(x, y, s, { by: 0, c: "rain" });
      S.on("rain", () => S.once("r", () => {
        S.rain(1.7);
        v.q.wet = 1;
      })).on("wet", () => {
        v.shake();
        h.shake();
        splash([1.4, 1.6, 1], 34);
        Snd.play("water", 0.8, 1.2);
      });
    },
    (S) => {
      const n = S.snow(0.3), v = S.m(1.3, 0.95, { c: "i" }), h = S.h(-2.6, 0.88), b = S.t("snowball", -0.6, 0.45, { z: 1.4, by: 0 });
      S.on("snow", () => {
        n.k = 5;
        Snd.play("wind", 0.4, 1.2);
      }).on("like", () => {
        v.hearts();
        h.hearts(4);
        b.hop();
      });
    },
    (S) => {
      S.snow(1.5);
      const b = S.t("snowball", 0.8, 0.55, { c: "ball", z: 0.7 }), v = S.m(0.8, 0.42, { z: 0.2 }), h = S.h(-3.4, 0.85), Z = [0.7, 0.9, 1.1, 1.3, 1.45];
      S.sit(v, b, 0, 0.9, 0.05);
      let n = 0;
      S.on("big", () => {
        const s = Z[Math.min(n, 4)];
        n++;
        Snd.play("grow", 0.9, 1.1 - n * 0.1);
        if (b.s1 < s) b.size(s, 0.45);
        else b.big(1.06);
        G.tween(0.6, /* @__PURE__ */ ((a) => (k) => {
          b.rz = a + k * 1.6;
        })(b.rz), "io");
        h.shake(0.3);
        thump(0.3 + n * 0.2, 0.8);
      }).on("ball", () => {
        v.say("laugh", 0.7);
        v.q.mt = 0.6;
        G.wait(0.6).then(() => {
          v.q.mt = 0.1;
        });
      });
    },
    (S) => {
      S.night(1);
      twinkle(S);
      const L = Array.from({ length: 10 }, (_, i) => S.t("star", -4.2 + i * 0.93, 0.3, { y: 2.6 + Math.sin(i * 1.9) * 0.55 + 0.3, z: -0.8, emi: 1, bob: 0.05, r: 0, hold: 1, c: "stars" })), v = S.m(1.3, 0.9), h = S.h(-1.9, 0.85);
      S.t("snowball", 3.7, 0.7, { z: 1.2 });
      S.zzz(v);
      v.q.lt = 0.8;
      S.at(0, () => S.once("l", () => Snd.play("lull", 0.7))).on("ten", () => L.forEach((q, i) => G.wait(i * 0.09).then(() => {
        if (q.s < 0.1) q.in(0.3, 1);
        Snd.play("tick", 0.8, note(i));
      }))).on("see", () => h.q.play(HA.salute, { dur: 1 }));
    }
  ],
  /* The Cake Can Run! */
  [
    (S) => {
      S.p("panda", -2.2, 1.2, { by: 3, c: "panda" });
      S.p("zebra", 2.2, 1.35, { by: 7, c: "zebra", m: 0, fl: 1 });
    },
    (S) => {
      S.p("lion", -3, 1.1, { by: 3, c: "lion" });
      const t = S.p("tiger", 0, 1.15, { by: 5, c: "tiger" }), b = S.p("bear", 3.1, 1.1, { by: 8, c: "bear" });
      S.at(3, () => Snd.play("growl", 0.6)).at(5, () => t.shake()).at(8, () => b.hop());
    },
    (S) => {
      const t = S.t("tree", -2.4, 2.1, { z: -0.3, r: 0 }), k = S.p("monkey", -1.7, 0.66, { c: "monkey", y: 1.65, z: 1.5, fl: 1 }), v = S.m(3.2, 0.72, { by: 5, c: "cake", z: -0.2 });
      S.on("see", () => {
        k.jump(0.5, 0.4, 2);
        t.shake(0.5, 0.04);
        leaves([-2.4, 2.6, 0.8], 10);
      }).at(5, () => {
        Snd.play("yay", 0.5);
        k.hearts(4);
        v.q.gt = [-0.3, 0];
      });
    },
    (S) => {
      const v = S.m(0.2, 0.95, { c: "cake" }), L = ["lion", "bear", "tiger", "monkey"].map((n, i) => S.p(n, [-3.9, -2.5, 2.8, 4.2][i], 0.72, { z: 1.2 + i % 2 * 0.3, fl: i > 1 ? 1 : 0 }));
      S.on("cake", () => {
        L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop(0.5, 0.3)));
        Snd.play("chomp", 0.6);
      }).on("big", () => v.big(1.12)).on("yellow", () => {
        S.spark(v.top);
        v.q.gt = [0.3, 0.1];
        v.q.lt = 0;
      });
    },
    (S) => {
      const v = S.m(-0.4, 0.92, { c: "cake" }), L = ["lion", "bear", "tiger", "monkey"].map((n, i) => S.p(n, [-4.2, -3.2, -2.3, -3.8][i], 0.68, { z: 1 + i % 3 * 0.3 }));
      S.on("oh", () => {
        v.q.mt = 0.9;
        v.q.lt = 0;
        v.jump(0.8, 0.4);
        v.say("sad", 0.8);
        L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop(0.4, 0.3)));
      }).on("no", () => v.shake()).on("run", () => {
        const x = v.x > 1 ? -0.4 : 3;
        v.q.play((t) => WALK.pud(t, v.q), { dur: 1, speed: 2 });
        v.r = x > 0 ? 1 : -0.8;
        v.to(x, 1).then(() => {
          v.r = -0.35;
          v.q.mt = 0.1;
        });
        Snd.play("rumble", 0.5, 1.6);
        L.forEach((q) => q.jump(0.8, 0.5));
      });
    },
    (S) => {
      const v = S.m(2.4, 0.85, { z: 0.3 }), a = S.p("lion", -1.6, 0.85, { c: "lion", z: 1.1 }), b = S.p("monkey", -3.4, 0.85, { c: "monkey", z: 1.3 }), t = S.p("tiger", -4.4, 0.7, { z: 0.6 });
      let d = 1;
      const go = () => {
        d = -d;
        const f = d < 0;
        v.q.play((t_) => WALK.pud(t_, v.q), { dur: 1, speed: 2 });
        v.r = f ? -1 : 1;
        v.to(f ? -3.2 : 2.4, 0.9);
        [a, b, t].forEach((q, i) => {
          q.fl = f ? 1 : 0;
          G.wait(0.12 + i * 0.1).then(() => q.to(f ? -0.6 + i * 1.7 : [-1.6, -3.4, -4.4][i], 0.9, { h: 0.4, n: 4 }));
        });
        Snd.play("rumble", 0.6, 1.5);
      };
      S.at(0, go).at(2, go).at(3, go).at(5, go);
    },
    (S) => {
      const v = S.m(0, 0.98, { c: "cake" }), L = ["lion", "monkey", "bear", "tiger", "panda"].map((n, i) => S.p(n, [-3.6, -2.4, 2.4, 3.7, -4.6][i], 0.74, { z: 1.1 + i % 2 * 0.3, fl: i > 1 && i < 4 ? 1 : 0 }));
      S.on("likes", () => v.hearts(8)).on("hug", () => {
        L.forEach((q, i) => q.to([-1.5, -1, 1.1, 1.8, -2.4][i], 0.45, { h: 0.4 }));
        v.q.jv = -6;
        Snd.play("boing", 0.9, 0.9);
        v.say("laugh", 0.9);
        G.wait(0.5).then(() => {
          L.forEach((q) => q.hearts(3));
          S.party();
        });
      });
    }
  ],
  /* I Can Jump! */
  [
    (S) => {
      const a = S.t("frog", -2.4, 1.2, { c: "frog" }), v = S.m(1.7, 0.95, { c: "i" });
      S.on("jump#1", () => {
        a.jump(1.6, 0.55);
        Snd.play("ribbit", 0.8);
      }).on("jump#2", () => {
        v.q.jv = -6;
        v.jump(1.7, 0.6).then(() => {
          thump(1.2, 1.7);
          v.q.jv = -8;
          a.jump(0.5, 0.3);
        });
        Snd.play("boing", 1, 0.8);
      });
    },
    (S) => {
      S.sea(1.15);
      const a = S.t("fish", -2.4, 0.95, { c: "fish", y: 0.6, z: 0.3, r: 0, bob: 0.1 }), v = S.m(1.8, 0.85, { y: -0.25, z: -0.1, c: "i", bob: 0.1 });
      S.on("swim#1", () => {
        a.r = a.x > 0 ? RT : 0;
        a.to(a.x > 0 ? -2.6 : 0.2, 0.9, { h: 0.3, n: 2 });
        splash([a.x, 1.4, 1], 14);
        Snd.play("blub", 0.7);
      }).on("swim#2", () => {
        v.q.play((t) => {
          const q = Math.sin(t * 11);
          return { idle: 0.3, shL: [-1.6 + q, 0, 0.8], shR: [-1.6 - q, 0, -0.8], body: [0.15, q * 0.1, 0] };
        }, { dur: 1.4 });
        for (let i = 0; i < 4; i++) G.wait(i * 0.25).then(() => {
          splash([v.x, 1.3, 1], 14);
          Snd.play("water", 0.5, 1.2 + i * 0.1);
        });
        v.to(v.x > 1 ? 0.4 : 1.8, 1.3);
      });
    },
    (S) => {
      const t = S.t("tree", 0.3, 2.2, { z: -0.3, r: 0 }), a = S.p("monkey", -3, 0.8, { c: "monkey", z: 1 }), v = S.m(3.3, 0.62, { c: "i", z: 0.8 });
      S.on("climb#1", () => {
        if (a.y > 1) return a.hop(0.4, 0.3);
        a.to(-0.8, 0.4, { h: 0.5 }).then(() => a.to(-0.45, 0.5, { y: 1.75, z: 1.4 }));
        Snd.play("up", 0.7);
      }).on("climb#2", () => {
        if (v.y > 1) return v.hop();
        v.to(1.4, 0.4, { h: 0.5 }).then(() => v.to(1, 0.7, { y: 1.6, z: 1.2 })).then(() => {
          t.shake(0.8, 0.06);
          leaves([0.3, 2.8, 0.9], 24);
          Snd.play("squeak", 0.8, 0.7);
          a.shake();
        });
      });
    },
    (S) => {
      S.t("mountain", 2.2, 1.6, { z: -0.9, r: 0 });
      const a = S.t("bird", -3.2, 0.8, { c: "bird", y: 1.2 }), v = S.m(2.1, 0.56, { y: 2, z: 0.1, c: "i" });
      S.on("fly#1", () => {
        Snd.play("tweet", 0.8);
        a.to(a.x > 0 ? -3.2 : 0.3, 1, { y: a.x > 0 ? 1.2 : 2.3, h: 0.4 });
        G.tween(1, (k) => {
          a.sy = 1 + Math.sin(k * 40) * 0.15;
        }, "lin");
      }).on("fly#2", () => {
        if (v.y < 1.5) return v.shake();
        v.q.play((t) => {
          const q = Math.sin(t * 20);
          return { idle: 0.2, shL: [0, 0, 1.2 + q * 0.7], shR: [0, 0, -1.2 - q * 0.7] };
        }, { dur: 1.6 });
        v.q.mt = 0.8;
        Snd.play("whistle", 0.6, 0.9);
        v.to(0.2, 0.5, { y: 2.4 }).then(() => v.to(-0.5, 0.45, { y: 0, z: 1.1, ez: "in" })).then(() => {
          Snd.play("splat", 1, 0.7);
          thump(1.6, -0.5);
          v.q.jv = -9;
          v.q.mt = 0.3;
          a.shake();
        });
      });
    },
    (S) => {
      S.t("mountain", 3, 1.8, { z: -1.2, r: 0 });
      const v = S.m(0.2, 0.95, { c: "i", sy: 1 }), a = S.t("bird", -2.6, 0.7, { z: 1.1 }), f = S.t("frog", -3.9, 0.7, { z: 1.3 });
      v.q.dizzy = 0.9;
      S.on("no", () => {
        v.shake();
        Snd.play("no", 0.6);
        v.q.jv = -4;
      }).on("fly", () => {
        v.q.dizzy = 0;
        v.say("laugh", 0.8);
        a.hop();
        f.hop();
      });
    },
    (S) => {
      const v = S.m(0.4, 0.98, { c: "i" }), L = [S.t("frog", -3.6, 0.9, { z: 1.1 }), S.t("bird", -2.1, 0.7, { z: 1.4 }), S.p("monkey", 2.7, 0.8, { z: 1.2 }), S.t("fish", 4, 0.7, { y: 0.5, bob: 0.1 })];
      S.on("dance", () => {
        v.q.play(MA.dance, { dur: 1.5 });
        v.q.mt = 0.6;
        G.wait(0.9).then(() => {
          v.q.mt = 0.1;
        });
        L.forEach((q, i) => G.wait(i * 0.07).then(() => q.jump(0.6, 0.3, 2)));
        Snd.play("boing", 0.6, rand(0.8, 1.3));
      }).at(5, () => S.party());
    }
  ],
  /* A Sock on My Hand */
  [
    (S) => {
      const v = S.m(2.5, 0.95, { c: "i" });
      S.p("d_shirt", -3.8, 0.72, { by: 3, c: "shirt", y: 0.2, z: 1 });
      S.p("d_pants", -2.1, 0.72, { by: 4, c: "pants", y: 0.2, z: 1.1 });
      S.p("coat", -0.5, 0.72, { by: 7, c: "coat", y: 0.2, z: 1 });
      S.on("have", () => v.hop()).at(7, () => v.hearts(5));
    },
    (S) => {
      const v = S.m(0.8, 1), k = S.p("d_sock", -2.8, 0.5, { c: "sock", y: 0.3, z: 1.2 });
      S.h(3.9, 0.75);
      S.on("hand", () => {
        v.q.play((t) => ({ idle: 0.4, shL: [-1.5, 0, 0.5] }), { loop: true, dur: 9 });
        k.to(0.8 + 1.15, 0.5, { y: 1.7, z: 1.5, h: 0.6 }).then(() => {
          v.q.bump(3);
          Snd.play("boing", 0.8, 1.3);
          v.say("laugh", 0.7);
        });
      }).on("sock", () => k.hop(0.4, 0.3));
    },
    (S) => {
      const v = S.m(0.4, 1), k = S.p("shoe", -2.8, 0.5, { c: "shoe", y: 0.2, z: 1.2 });
      S.h(3.9, 0.75);
      S.on("ear", () => {
        k.to(-0.55, 0.5, { y: 2.2, z: 1.2, h: 0.6 }).then(() => {
          v.q.bump(3);
          Snd.play("boing", 0.8, 1.1);
          v.shake();
        });
      }).on("shoe", () => k.hop(0.4, 0.3));
    },
    (S) => {
      const v = S.m(0.4, 1), k = S.p("d_pants", -2.8, 0.62, { c: "pants", y: 0.2, z: 1.2 }), h = S.h(3.9, 0.75);
      S.on("nose", () => {
        k.to(0.35, 0.5, { y: 1.15, z: 1.9, h: 0.7 }).then(() => {
          v.q.bump(3);
          Snd.play("boing", 0.8, 0.9);
          v.shake();
          h.laugh();
        });
      }).on("pants", () => k.hop(0.4, 0.3));
    },
    (S) => {
      const v = S.m(0.8, 1), k = S.p("d_sock", 1.9, 0.5, { c: "sock", y: 1.7, z: 1.5 });
      S.h(-3, 0.85);
      S.on("no", () => {
        v.shake();
        k.shake();
        Snd.play("no", 0.5);
      }).on("foot", () => {
        k.to(0.35, 0.5, { y: -0.05, z: 1.6 }).then(() => {
          v.hop();
          Snd.play("ok", 0.8);
          S.spark([0.4, 0.6, 1.8], 10);
        });
      }).on("sock", () => k.hop(0.2, 0.25));
    },
    (S) => {
      const v = S.m(1.2, 0.98, { c: "i" }), a = S.p("d_shirt", -3.9, 0.55, { c: "shirt", y: 0.3, z: 1.2 }), b = S.p("coat", -2.7, 0.55, { c: "coat", y: 0.3, z: 1.3 }), c = S.t("hat", -1.4, 0.6, { c: "hat", y: 0.1, z: 1.2 });
      const on = (q, y, z, s) => {
        if (q.on_) return v.hop();
        q.on_ = 1;
        q.to(v.x, 0.5, { y, z, h: 0.5 }).then(() => {
          q.size(s, 0.2);
          v.q.bump(2);
          Snd.play("pop", 0.8, 1.2);
        });
      };
      S.on("shirt", () => on(a, 0.72, 1.3, 0.62)).on("coat", () => {
        on(b, 0.62, 1.45, 0.72);
        G.wait(0.6).then(() => a.out(0.2));
      }).on("hat", () => {
        if (c.on_) return c.hop(0.3);
        c.on_ = 1;
        c.to(v.x, 0.5, { y: 2.75, z: 0.3, h: 0.5 }).then(() => {
          v.q.bump(2);
          Snd.play("pop", 0.8, 1.4);
        });
      }).on("go", () => {
        const x = v.x > 2 ? 1.2 : 2.6, d = x - v.x;
        v.q.play((t) => WALK.ka(t, v.q), { dur: 0.9, speed: 2 });
        [v, b, c].forEach((q) => q.to(q.x + d, 0.9, { h: 0.15, n: 3 }));
        S.party();
        v.say("joy");
      });
    }
  ],
  /* Stop! Go! */
  [
    (S) => {
      const l = S.art("lt0", () => Art.light(0), 0, 1.7, { w: 0.5, f: 0.98, z: 0.2, c: "red" }), a = S.p("bike", -4.6, 0.85, { c: "bike", z: 1.2, fl: 1 }), b = S.p("truck", 4.6, 1.05, { c: "truck", z: 0.8 });
      S.on("red", () => {
        l.big(1.12);
        Snd.play("tick", 0.8, 0.8);
      }).at(1, () => {
        a.to(-1.7, 0.6, { ez: "out" }).then(() => {
          a.shake(0.3, 0.06);
          Snd.play("squeak", 0.8, 1.3);
        });
      }).at(3, () => {
        b.to(2.2, 0.6, { ez: "out" }).then(() => {
          b.shake(0.3, 0.04);
          Snd.play("squeak", 0.8, 0.9);
        });
      });
    },
    (S) => {
      const l = S.art("lt1", () => Art.light(1), 0, 1.7, { w: 0.5, f: 0.98, z: 0.2, c: "green" }), a = S.p("bike", -1.7, 0.85, { c: "bike", z: 1.4, fl: 1 }), b = S.p("truck", 2.2, 1.05, { c: "truck", z: 0.8 });
      S.on("green", () => {
        l.big(1.12);
        Snd.play("ok", 0.6);
      }).at(1, () => {
        const x = a.x > 0 ? -1.7 : 3.6;
        a.fl = x > a.x ? 1 : 0;
        a.to(x, 1, { h: 0.1, n: 5 });
        Snd.play("bounce", 0.5, 1.5);
      }).at(3, () => {
        const x = b.x < 0 ? 2.2 : -3.4;
        b.fl = x > b.x ? 1 : 0;
        b.to(x, 1, { h: 0.08, n: 6 });
        Snd.play("engine", 0.7, 1.2);
        Snd.play("honk", 0.5);
      });
    },
    (S) => {
      const l = S.art("lt0", () => Art.light(0), -3.4, 1.5, { w: 0.5, f: 0.98, z: 1.2 }), t = S.p("train", 6.6, 1.5, { c: "train", z: 0.5 }), h = S.h(-1.9, 0.7, { z: 1.7 });
      let n = 0;
      S.steam(() => [t.x - 0.6, t.y + 2.6, t.z]);
      S.at(1, () => {
        if (t.x > 5) {
          Snd.play("honk", 0.9, 0.6);
          t.to(3.4, 0.8, { ez: "lin" });
        } else t.hop(0.2);
      }).on("stop", () => {
        n++;
        l.big(1.1);
        h.q.play(HA.push);
        Snd.play("squeak", 0.8, 1 - n * 0.1);
        t.to(Math.max(1, 3.4 - n * 0.8), 0.5, { ez: "out" });
        if (n === 3) G.wait(0.5).then(() => {
          t.shake(0.4, 0.04);
          h.laugh();
        });
      });
    },
    (S) => {
      const p = S.p("plane", 0, 0.8, { by: 1, c: "plane", y: 2.6, z: -1, bob: 0.1 }), v = S.m(6.8, 0.8, { y: 3, z: 0.2, c: "spacey", bob: 0.1 }), h = S.h(-3.3, 0.85);
      S.on("no", () => {
        p.out(0.2).then(() => {
          p.s1 = 0;
        });
        FX.puff([0, 3.3, -0.6], 18, { v: 3, c: [1, 1, 1] });
        h.shake();
        Snd.play("no", 0.5);
      }).at(3, () => {
        if (v.x > 5) {
          Snd.play("beam", 0.7, 0.7);
          v.to(0.8, 0.9, { y: 0.4 });
        }
      }).at(5, () => {
        v.say("joy");
        v.hop();
        h.hop();
        S.spark(v.top);
      });
    },
    (S) => {
      const a = S.art("lt0", () => Art.light(0), -0.95, 1.3, { w: 0.5, f: 0.98, z: 0.9 }), b = S.art("lt1", () => Art.light(1), 1, 1.3, { w: 0.5, f: 0.98, z: 0.9 }), v = S.m(0, 0.54, { y: 2, z: -0.6, bob: 0.12 }), k = S.p("bike", -3.6, 0.72, { z: 1.4, fl: 1 }), t = S.p("truck", 3.6, 0.92, { z: 1.1 }), go = (f) => {
        k.to(f ? -2.2 : -3.6, 0.25, { h: 0.1 });
        t.to(f ? 2.4 : 3.6, 0.25);
      };
      S.on("red", () => {
        a.big(1.2);
        Snd.play("tick", 1, 0.8);
        v.q.bump(2);
      }).on("green", () => {
        b.big(1.2);
        Snd.play("tick", 1, 1.3);
        v.q.bump(2);
      }).on("stop", () => {
        go(0);
        k.shake(0.25, 0.1);
        t.shake(0.25, 0.08);
        Snd.play("squeak", 0.8, 1.2);
        a.big(1.15);
      }).on("go", () => {
        go(1);
        Snd.play("honk", 0.6, 1.3);
        b.big(1.15);
      }).at(7, () => {
        v.say("laugh", 0.9);
        k.jump(0.6, 0.3);
        t.jump(0.4, 0.3);
      });
    },
    (S) => {
      const v = S.m(0.4, 0.56, { y: 2.1, z: -0.4, bob: 0.1 }), t = S.p("truck", 0.4, 0.9, { c: "truck", z: 0.4 }), k = S.p("bike", -3, 0.75, { z: 1.2 }), h = S.h(3.8, 0.75, { z: 1 });
      let y = 0;
      S.on("up", () => {
        if (!S.ry) {
          S.ry = ufoRay(0.4, 0, 1.6);
        }
        y = y > 0.8 ? 0 : y + 0.3;
        Snd.play("beam", 0.6, 0.8 + y * 0.3);
        t.to(0.4, 0.5, { y, ez: "back" });
        G.tween(0.6, (z) => {
          t.rz = Math.sin(z * 6) * 0.08;
        }, "lin");
        h.hop();
      }).on("fly", () => {
        t.to(t.x > 1 ? 0.4 : 2.2, 0.8, { y: 0.9, h: 0.3 });
        v.to(v.x > 1 ? 0.4 : 2.2, 0.8, { h: 0.3 });
        if (S.ry) {
          S.ry.off();
          S.ry = null;
        }
        v.say("laugh", 0.8);
        k.jump(0.9, 0.5);
        S.party();
      });
    }
  ],
  /* My Friends */
  [
    (S) => {
      S.night(1);
      twinkle(S);
      starN(S, 7, { y: 2.8, h: 1.2 });
      const v = S.m(0.3, 0.8, { y: 0.3, bob: 0.06, c: "i" });
      S.on("night", () => Snd.play("lull", 0.6)).on("no", () => {
        v.shake();
      }).on("friend", () => v.cry());
    },
    (S) => {
      S.night(0.6);
      starN(S, 6, { y: 2.9, h: 1 });
      const p = S.p("party", 3.1, 1.1, { by: 3, c: "party", z: 0.6 }), v = S.m(-3.2, 0.78, { y: 0.5, bob: 0.1, c: "i" });
      S.on("party", () => {
        FX.confetti(26);
        Snd.play("yay", 0.5);
        p.big(1.12);
        v.q.mt = 0.7;
        v.say("joy");
      }).on("go", () => {
        Snd.play("swish", 0.7, 1 + Math.random() * 0.3);
        v.to(Math.min(1, v.x + 1.4), 0.4, { h: 0.3 });
      });
    },
    (S) => {
      Book.at("candy");
      const v = S.m(1.8, 0.88, { c: "me" }), b = S.p("bear", -2.4, 1.05, { c: "you" }), a = S.p("gift", 0, 0.55, { by: 1, c: "gift#1", y: 0.3, z: 1.5 }), g = S.p("gift", -0.7, 0.55, { by: 5, c: "gift#2", y: 0.3, z: 1.6 });
      S.on("you", () => {
        a.to(-1.5, 0.5, { h: 0.8 }).then(() => b.hearts(5));
      }).on("me", () => {
        g.to(1, 0.5, { h: 0.8 }).then(() => {
          v.hearts(8);
          v.say("joy");
        });
      });
    },
    (S) => {
      Book.at("candy");
      const v = S.m(1.4, 0.86), L = ["lion", "panda", "monkey"].map((n2, i) => S.p(n2, -4 + i * 1.6, 0.85, { z: 1 + i % 2 * 0.3 })), s = S.p("song", 3.9, 0.8, { by: 5, c: "song", y: 1.2, bob: 0.12 }), note_ = (p) => {
        for (let i = 0; i < 5; i++) E.spawn({ p: [p[0] + rand(-0.4, 0.4), p[1], p[2] + 0.4], v: [rand(-0.6, 0.6), rand(1, 2), 0], img: pick([1, 7]), s: rand(0.1, 0.2), life: 1.3, c: pick([[1, 0.5, 0.7], [0.5, 0.8, 1], [1, 0.85, 0.3], [0.5, 1, 0.6]]), add: 0, vr: rand(-2, 2) });
      };
      let n = 0;
      S.on("sing", () => {
        const q = [...L, v][n++ % 4];
        Snd.play("tweet", 0.7, 0.7 + n % 4 * 0.2);
        q.hop(0.4, 0.3);
        note_(q.top);
        note_(v.top);
        v.q.mt = 0.8;
        G.wait(0.5).then(() => {
          v.q.mt = 0.1;
        });
      }).on("happy", () => {
        [...L].forEach((q) => q.hearts(3));
        v.hearts(4);
      }).at(5, () => {
        s.jump(0.5, 0.4, 2);
        note_(s.top);
      });
    },
    (S) => {
      Book.at("candy");
      const v = S.m(3.7, 0.74), a = S.p("lion", -3, 1, { c: "lion", z: 1 }), b = S.p("bear", -0.9, 1, { c: "bear", z: 1.1 }), c = S.p("panda", 1.2, 1, { c: "panda", z: 1 }), d = (q) => {
        q.jump(0.7, 0.32, 3);
        G.tween(1, (k) => {
          q.rz = Math.sin(k * 19) * 0.2 * (1 - k);
        }, "lin").then(() => {
          q.rz = 0;
        });
        Snd.play("boing", 0.6, rand(0.9, 1.3));
        v.q.play(MA.dance, { dur: 1 });
      };
      S.at(0, () => d(a)).at(2, () => d(b)).at(4, () => d(c)).at(5, () => S.party());
    },
    (S) => {
      Book.at("candy");
      const v = S.m(0, 0.84, { c: "i", z: 0.2 }), N = ["lion", "bear", "panda", "monkey", "zebra", "tiger"], L = [...N.map((n, i) => S.p(n, [-4.4, -3.4, -2.3, 2.3, 3.4, 4.4][i], 0.66, { z: 0.9 + i % 2 * 0.35, hold: 1, c: "friends", fl: i > 2 ? 1 : 0 })), ...["cat", "dog", "frog", "duck"].map((n, i) => S.t(n, [-1.4, -0.5, 0.5, 1.4][i], 0.5, { z: 1.8, hold: 1, c: "friends" }))];
      S.on("ten", () => L.forEach((q, i) => G.wait(i * 0.1).then(() => {
        if (q.s < 0.1) q.in(0.3, 1);
        else q.hop(0.4, 0.3);
        Snd.play("tick", 0.9, note(i));
      }))).on("friends", () => G.wait(0.9).then(() => {
        v.hearts(12);
        v.say("joy");
      }));
    },
    (S) => {
      Book.at("candy");
      const v = S.m(1.3, 0.95, { c: "i" }), h = S.h(-1.9, 0.95, { c: "you" }), L = [S.p("lion", -4.2, 0.7, { z: 1.2 }), S.p("panda", 3.9, 0.7, { z: 1.2 })];
      S.on("happy", () => {
        v.laugh();
        S.party();
      }).on("like", () => v.hearts(10)).on("you", () => {
        h.hearts(8);
        h.laugh();
        L.forEach((q) => q.hop(0.5, 0.35, 2));
        FX.stars([0, 3, 0], 30, { v: 6 });
      });
    }
  ]
);
