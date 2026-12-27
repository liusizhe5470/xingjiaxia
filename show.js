"use strict";
const WHITE = [1, 1, 1, 1.9], BLACK = [0.07, 0.06, 0.09, 0.95], RT = Math.PI, dogs = (S, x, s, tint, o) => S.t("dog", x, s, Object.assign({ tint, c: ["狗", "小"] }, o));
const flw = (S, c, x, s, o) => S.art("fl" + c, () => Art.flower(c), x, s, Object.assign({ m: 0.02 }, o));
const dash_ = (i, x = 2.6, d = 1.1, h = 0.28, n = 4) => {
  const to = i.x > 0 ? -x : x;
  i.fl = to > i.x ? 1 : 0;
  Snd.play("rumble", 0.4, 1.6);
  return i.to(to, d, { h, n, ez: "io", fn: () => {
    if (Math.random() < 0.35) FX.puff([i.x, 0.05, i.z + 0.3], 1, { s: 0.6 });
  } });
};
const riders = (S, b, L) => L.map(([k, n, s, ox, oy = 1, oz = 0.1, o = {}]) => {
  const i = k === "p" ? S.p(n, 0, s, o) : S.t(n, 0, s, o);
  S.sit(i, b, ox, oy, oz);
  return i;
});
const twinkle = (S) => S.loop(() => {
  if (Math.random() < 0.12) E.spawn({ p: [rand(-6, 6), rand(3, 5.4), -4], img: 1, s: rand(0.05, 0.14), life: rand(1, 2), c: [1, 0.97, 0.8] });
});
const SHOW = {
  zh: [
    /* 大火山 */
    [
      (S) => {
        const m = S.t("mountain", 1.2, 2.5, { z: -0.9, c: "山" }), h = S.h(-3, 0.55, { z: 1, c: "人" });
        S.on("大", () => {
          m.big(1.18);
          thump(0.5, 1.2);
        }).on("小", () => h.small(0.6));
      },
      (S) => {
        const m = S.t("mountain", 0.9, 2.2, { z: -0.8 }), v = S.m(0.9, 1.12, { g: 0, z: -0.2, by: 1, c: ["火", "山"] }), h = S.h(-3.2, 0.6, { z: 0.9 });
        S.at(0, () => {
          if (m.s > 0.1) {
            m.shake(0.6, 0.06);
            Snd.play("rumble", 0.7);
          }
        }).at(1, () => S.once("b", () => {
          m.out(0.25);
          FX.puff([0.9, 0.3, 0.4], 22, { v: 4, s: 1.6 });
          Snd.play("big", 0.6);
          h.hop();
        })).on("大", () => {
          v.big(1.16);
          S.erupt(v, 1.1);
        });
      },
      (S) => {
        const v = S.m(0.5, 1.12, { g: 0 }), h = S.h(-3.9, 0.5, { z: 1.3 });
        [[-2.3, 0.75, 1], [-0.9, 0.5, 1], [2.7, 0.9, 3], [4.1, 0.6, 3]].forEach(([x, s, by]) => S.t("fire", x, s, { by, z: 1.1, c: "火" }));
        S.on("大", () => S.erupt(v, 1)).at(2, () => h.shake());
      },
      (S) => {
        const v = S.m(1.2, 1.1, { g: 0 }), h = S.h(-3, 0.85);
        for (const [x, y, s] of [[-2.2, 3.6, 1.1], [1, 3.9, 1.4], [3.8, 3.5, 1.1]]) S.cloud(x, y, s, { by: 2, c: "雨" });
        S.at(0, () => h.q.play(HA.cast)).at(1, () => S.once("w", () => S.wind())).at(3, () => S.once("r", () => {
          S.rain(1.2);
          G.tween(1.2, (k) => {
            v.q.wet = k;
          });
          S.steam(() => v.top);
          v.shake();
        }));
      },
      (S) => {
        S.m(2.5, 0.85);
        const f = S.t("fire", 0.3, 0.6, { z: 1.2, c: "火" }), h = S.h(-2.5, 0.75, { c: "人" });
        S.on("小", () => f.small(0.5)).on("大", () => {
          if (h.s1 > 1) return h.big(1.12);
          h.size(1.28, 0.7);
          Snd.play("trans", 0.5, 1.3);
          h.q.play(HA.grow);
          thump(0.6, -2.5);
        });
      },
      (S) => {
        S.night(1);
        twinkle(S);
        const m = S.t("moon", 1.7, 1.2, { y: 2.5, z: -2.5, emi: 1, by: 0, c: "月", bob: 0.08 }), f = S.t("fire", 0, 0.55, { z: 1.2, by: 2, c: "火" });
        S.h(-2, 0.9);
        S.m(2.1, 0.85, { z: 0.4 });
        S.at(0, () => Snd.play("lull", 0.7)).on("大", () => m.big(1.2)).on("小", () => f.small(0.55));
      }
    ],
    /* 大口 */
    [
      (S) => {
        const a = S.t("bug", -2, 0.62, { c: "虫" }), b = S.t("bird", 1.7, 1.45, { c: "鸟" });
        S.on("小", () => a.small()).on("大", () => b.big());
      },
      (S) => {
        const a = S.t("bird", -2, 0.62, { c: "鸟" }), b = S.t("sheep", 1.7, 1.5, { c: "羊" });
        S.on("小", () => a.small()).on("大", () => b.big());
      },
      (S) => {
        const a = S.t("sheep", -2.1, 0.75, { c: "羊" }), b = S.t("cow", 1.6, 1.7, { c: "牛" });
        S.on("小", () => a.small()).on("大", () => b.big());
      },
      (S) => {
        const a = S.t("cow", -2.9, 0.78, { c: "牛", z: 1 }), b = S.t("mountain", 1.2, 2.4, { z: -0.8, c: "山" });
        S.on("小", () => a.small()).on("大", () => {
          b.big(1.16);
          thump(0.6, 1.2);
        });
      },
      (S) => {
        const m = S.t("mountain", -2.8, 0.95, { z: -0.4, c: "山" }), L = [S.t("bug", -4.2, 0.3, { z: 1.2 }), S.t("bird", -3.3, 0.4, { z: 1.2 }), S.t("sheep", -2.3, 0.5, { z: 1.2 }), S.t("cow", -1.2, 0.6, { z: 1.2 })], v = S.m(2, 0.96, { c: "口" });
        S.on("小", () => m.small()).at(2, () => {
          v.q.mt = 1;
          v.q.say("mad");
        }).on("大", () => {
          v.q.mt = 1;
          v.q.play(MA.roar);
          Cam.shake(0.7);
          v.big(1.12);
          L.forEach((q, i) => G.wait(i * 0.07).then(() => q.hop(0.8, 0.4)));
        });
      },
      (S) => {
        const v = S.m(1.8, 1), a = S.t("apple", -1.3, 0.5, { by: 2, c: ["小", "果"], z: 1 });
        S.h(-3.1, 0.85);
        S.on("大", () => {
          v.q.mt = 1;
        }).at(1, () => {
          v.q.mt = 1;
          v.big(1.1);
        }).at(3, () => G.wait(0.45).then(() => S.feed(a, v)).then(() => {
          v.hearts();
          v.say("joy");
        }));
      }
    ],
    /* 雪人 */
    [
      (S) => {
        const h = S.h(-1.9, 0.95), v = S.m(2, 0.9);
        S.at(0, () => S.once("s", () => {
          S.sn = S.snow(1);
        })).at(2, () => h.hop()).at(3, () => {
          if (S.sn) S.sn.k = 4;
          Snd.play("wind", 0.4, 1.2);
          v.hop();
        });
      },
      (S) => {
        S.snow(1);
        S.t("snowman", 0.5, 1.5, { by: 0, c: ["大", "雪#1", "人#1"] });
        S.t("snowman", -1.7, 0.8, { by: 3, c: ["小", "雪#2", "人#2"], z: 1 });
        S.h(-3.6, 0.8);
        S.m(3.5, 0.66);
      },
      (S) => {
        S.snow(0.5);
        const v = S.m(2, 1, { g: 0, c: ["山"] }), a = S.t("snowman", -1.3, 1.45), h = S.h(-3.8, 0.7);
        S.at(3, () => v.laugh()).at(5, () => {
          S.erupt(v, 1.6);
          h.shake();
          S.once("m", () => {
            a.size(0.95, 1.5);
            S.steam(() => a.top);
          });
        });
      },
      (S) => {
        const a = S.t("snowman", -1.2, 0.62, { c: ["雪", "人"], z: 1 }), v = S.m(1.9, 1, { c: ["火", "山"] }), h = S.h(-3.6, 0.75);
        S.on("小", () => a.small()).on("哭", () => {
          v.cry();
          h.q.ft.smile = -0.4;
        });
      },
      (S) => {
        const n = S.snow(0.6), v = S.m(1.9, 1), a = S.t("snowman", -1.5, 0.62, { z: 0.8 }), f = S.t("fire", 0, 0.5, { c: "火" });
        S.sit(f, v, 0, 1, 0.3);
        S.at(0, () => {
          n.k = 2;
        }).at(3, () => {
          n.k = 5;
          Snd.play("wind", 0.5, 1.2);
          S.once("g", () => a.size(1.2, 1));
        }).on("小", () => {
          f.small(0.4);
          S.once("f", () => f.size(0.28, 0.8));
        });
      },
      (S) => {
        S.snow(1);
        const a = S.t("snowman", -0.4, 1.4, { c: ["雪", "人#1"] }), v = S.m(2.7, 0.82, { c: ["火", "山"] }), h = S.h(-3, 0.95, { c: ["人#2", "人#3"] });
        S.on("笑#1", () => a.laugh()).on("笑#2", () => v.laugh()).on("笑#3", () => {
          h.laugh();
          a.laugh();
          v.laugh();
          S.party();
        });
      }
    ],
    /* 你好 */
    [
      (S) => {
        S.t("tree", -3.2, 1.6, { z: -0.8 });
        S.t("boulder", 3.3, 1.1, { z: -0.4 });
        const v = S.m(0.2, 0.6, { c: "他", z: 0.9 }), call = (r) => {
          v.r = r;
          v.q.play(MA.roar);
          v.q.mt = 0.9;
          Snd.play("gu_sad", 1, 1.35);
          G.wait(0.6).then(() => {
            v.q.mt = 0.2;
          });
        };
        S.on("哭", () => v.cry()).at(2, () => call(0.8)).at(4, () => call(-0.8));
      },
      (S) => {
        const v = S.m(0.5, 0.55, { c: ["你"], z: 1 }), h = S.h(-2.5, 0.95), c = S.t("car", 3, 1.35, { by: 4, c: "车", r: 0.15 });
        S.on("好", () => {
          h.q.play(HA.salute, { dur: 1.1 });
          v.hop();
        }).at(5, () => S.board(v, c, -0.05));
      },
      (S) => {
        const m = S.t("mountain", 0, 2.3, { z: -0.7, c: "山" }), c = S.t("car", -4, 0.85, { z: 0.9, r: RT }), v = S.m(-4, 0.3);
        S.sit(v, c, 0);
        const go = (x, y, z, rz, d) => {
          c.rz = rz;
          Snd.play("engine", 0.5, 1.2);
          c.to(x, d, { y, z }).then(() => {
            c.rz = 0;
          });
        };
        S.on("上", () => go(0, 3.05, 0.3, 0.5, 1)).on("下", () => go(c.x > 2 ? -4 : 4, 0, 0.9, -0.5, 0.9));
        m.s1 = 2.3;
      },
      (S) => {
        S.sea(0.9);
        const b = S.t("boat", 0, 1.6, { y: 0.02, z: 0, bob: 0.09, c: "船" });
        for (const x of [-4.4, 4.4]) S.art("isl", () => Art.hill("#a7dd62", "#4c9a35", "#e2ffb0"), x, 1, { w: 2.1, f: 0, y: 0.12, z: 0.62, nosh: 1, wv: 9 });
        const v = S.m(-3.9, 0.42, { y: 0.98, z: 0.7 });
        S.on("上", () => {
          v.ride = null;
          S.board(v, b, -0.1, 0.36, 0.3, 1.3);
        }).on("下", () => {
          v.ride = null;
          v.to(3.95, 0.6, { y: 0.98, z: 0.7, h: 1.4 });
          Snd.play("bounce", 0.7);
        });
      },
      (S) => {
        const v = S.m(-3, 0.5, { z: 1.1 }), d = S.more(0.4, 0.98, { by: 0, c: "爸" }), m = S.more(3.2, 0.86, { by: 2, c: "妈" }), a = S.t("hat", 0, 0.62, { by: 0, tint: [0.1, 0.3, 0.75, 0.8] }), f = S.t("flower", 0, 0.4, { by: 2 });
        S.sit(a, d, 0, 0.97, 0.1);
        S.sit(f, m, 0.16, 0.95, 0.3);
        S.at(3, () => S.once("r", () => v.to(1.8, 0.8, { h: 0.7, n: 2, z: 1.4 }).then(() => {
          v.hearts();
          d.say("joy");
          m.hop();
        })));
      },
      (S) => {
        const h = S.h(-3.4, 0.9, { c: "我" }), d = S.more(-1, 0.9, { c: "你" }), m = S.more(3.4, 0.84), v = S.m(1.2, 0.5, { z: 1.2, c: "他" }), a = S.t("hat", 0, 0.58, { tint: [0.1, 0.3, 0.75, 0.8] }), f = S.t("flower", 0, 0.4);
        S.sit(a, d, 0, 0.97, 0.1);
        S.sit(f, m, 0.16, 0.95, 0.3);
        S.on("好#1", () => d.hearts()).on("好#2", () => h.hearts()).on("好#3", () => {
          v.hearts();
          m.hop();
          S.party();
        });
      }
    ],
    /* 大瓜 */
    [
      (S) => {
        const s = S.soil(0.6, { c: "田" }), h = S.h(-3.9, 0.9, { c: "我" }), b = S.t("cow", 3.9, 1.2, { c: "牛" });
        S.on("下#1", () => h.to(-1.6, 0.7, { h: 0.35, n: 2, z: 0.9 })).on("下#2", () => b.to(1.5, 0.7, { h: 0.35, n: 2, z: 0.9 }));
        s.hop = () => G.tween(0.3, (k) => {
          s.y = -0.4 + Math.sin(k * Math.PI) * 0.12;
        }, "lin").then(() => {
          s.y = -0.4;
        });
      },
      (S) => {
        S.soil(0.6);
        S.m(3.6, 0.8, { z: -0.5 });
        S.h(-3.9, 0.75, { z: -0.3 });
        [[-2.7, 0.5], [-1.6, 0.58], [-0.6, 0.46]].forEach(([x, s]) => S.p("禾", x, s, { by: 2, c: ["禾", "小#1"], y: 0.5, z: 1.15 }));
        S.p("melon", 1.6, 0.42, { by: 6, c: ["瓜", "小#2"], y: 0.5, z: 1.15 });
      },
      (S) => {
        S.soil(0.6);
        S.m(3.8, 0.8, { z: -0.5 });
        const L = [[-3, 0.5], [-1.9, 0.58], [-0.9, 0.46]].map(([x, s]) => S.p("禾", x, s, { c: "禾", y: 0.5, z: 1.15 })), g = S.p("melon", 1.3, 0.42, { c: "瓜", y: 0.5, z: 1.15 });
        for (const [x, y, s] of [[-2.4, 3.6, 1.2], [1.4, 3.9, 1.3]]) S.cloud(x, y, s, { by: 0, c: "雨" });
        S.at(1, () => S.once("r", () => S.rain(1))).at(3, () => {
          Snd.play("grow", 0.8);
          L.forEach((q, i) => q.s1 < 0.8 ? q.size(1.05 + i * 0.06, 0.7) : q.big(1.1));
        }).at(5, () => {
          Snd.play("grow", 0.8, 0.8);
          g.s1 < 0.8 ? g.size(1.05, 0.7) : g.big(1.12);
        });
      },
      (S) => {
        const g = S.p("melon", 0, 1.25, { c: "瓜", z: 0.2 }), h = S.h(-3.4, 0.8), v = S.m(3.5, 0.82);
        S.on("大#1", () => {
          Snd.play("grow", 0.9, 0.8);
          g.s1 < 1.6 ? g.size(1.75, 0.7) : g.big(1.1);
          h.hop();
        }).on("大#2", () => {
          Snd.play("grow", 0.9, 0.65);
          g.s1 < 2 ? g.size(2.15, 0.7) : g.big(1.08);
          v.hop();
          thump(0.8, 0);
        });
      },
      (S) => {
        S.t("mountain", -3.3, 1.9, { z: -1.2, c: "山" });
        const g = S.p("melon", -3.3, 0.8, { y: 2.8, z: 0.5, c: "瓜" }), h = S.h(-0.7, 0.85, { c: "人" }), b = S.t("cow", 2.1, 1.05, { c: "牛" });
        const roll = (x, d, y = 0, sp = 6) => {
          Snd.play("rumble", 0.7, 1.3);
          return g.to(x, d, { y, spin: -sp, ez: y || g.y > 0.5 ? "in" : "lin", fn: () => {
            if (g.y < 0.1 && Math.random() < 0.4) FX.puff([g.x, 0.05, g.z + 0.3], 1);
          } });
        };
        S.at(1, () => {
          if (g.x > 0) {
            g.x = -3.3;
            g.y = 2.8;
          }
          roll(-2, 0.6, 0, 4);
        }).at(4, () => {
          h.jump(1.9, 0.75);
          h.q.play(HA.cheer);
          Snd.play("up", 0.5);
          if (g.x < 0) roll(0.9, 0.6);
        }).at(6, () => {
          b.jump(1.9, 0.75);
          Snd.play("moo", 0.8);
          roll(6.4, 1.1, 0, 12);
        });
      },
      (S) => {
        const v = S.m(2, 1.08), h = S.h(-2.7, 0.9), a = S.p("瓜", 0.1, 0.8, { y: 0.5, z: 1.2, c: ["大", "瓜"] }), b = S.p("瓜", -1.3, 0.42, { y: 0.8, z: 1.3, c: "小" });
        S.p("瓜", 4.1, 0.5, { z: 1.4 });
        S.p("瓜", -4.2, 0.5, { z: 1.4, fl: 1 });
        S.at(1, () => S.feed(a, v)).at(3, () => S.feed(b, h)).at(5, () => {
          v.hearts();
          h.hearts();
          v.say("joy");
        });
      }
    ],
    /* 上车 */
    [
      (S) => {
        const b = S.t("bus", 0.3, 1.6, { z: 0.2, c: "车", r: 0 }), d = S.t("dog", -3.7, 0.85, { c: "狗", z: 1.1 }), c = S.t("cat", 3.9, 0.85, { c: "猫", z: 1.1 });
        S.on("上#1", () => S.board(d, b, -0.6)).on("上#2", () => S.board(c, b, -0.12));
      },
      (S) => {
        const b = S.t("bus", 0.3, 1.6, { z: 0.2, c: "车", r: 0 });
        riders(S, b, [["t", "dog", 0.85, -0.6], ["t", "cat", 0.85, -0.12]]);
        const a = S.p("鸡", -3.7, 0.8, { c: "鸡", z: 1.1, fl: 1 }), c = S.t("duck", 3.9, 0.8, { c: "鸭", z: 1.1 });
        S.on("上#1", () => S.board(a, b, 0.3)).on("上#2", () => S.board(c, b, 0.7));
      },
      (S) => {
        const b = S.t("bus", 0.3, 1.6, { z: 0.2, c: "车", r: 0 });
        riders(S, b, [["t", "dog", 0.85, -0.6], ["t", "cat", 0.85, -0.12], ["p", "鸡", 0.8, 0.3], ["t", "duck", 0.8, 0.7]]);
        const a = S.t("bunny", -3.7, 0.85, { c: "兔", z: 1.3 }), c = S.p("鹅", 3.9, 1, { c: "鹅", z: 1.2 });
        S.on("上#1", () => S.board(a, b, -0.36, 0.97, 0.45)).on("上#2", () => S.board(c, b, 0.5, 0.97, 0.45));
      },
      (S) => {
        const b = S.t("bus", 0.3, 1.55, { z: 0.2, c: "车", r: 0 }), L = riders(S, b, [["t", "dog", 0.95, -0.68], ["t", "cat", 0.95, -0.18], ["p", "鸡", 0.9, 0.3], ["t", "duck", 0.9, 0.78], ["t", "bunny", 0.95, -0.42, 0.97, 0.45], ["p", "鹅", 1.1, 0.5, 0.97, 0.45]]);
        S.loop(() => {
          b.rz = Math.sin(S.T * 5) * 0.035;
          b.sy = 0.93 + Math.sin(S.T * 10) * 0.03;
        });
        S.on("小", () => {
          b.small(0.78);
          Snd.play("squeak", 0.8);
          L.forEach((q, i) => G.wait(i * 0.05).then(() => q.jump(0.35, 0.3)));
        });
      },
      (S) => {
        const b = S.t("bus", -1.3, 1.6, { z: 0.2, c: "车", r: 0 }), L = riders(S, b, [["t", "dog", 0.8, -0.68], ["t", "cat", 0.8, -0.2], ["p", "鸡", 0.75, 0.28], ["t", "duck", 0.75, 0.74]]), v = S.m(3.1, 0.92, { c: "他" });
        S.on("大", () => {
          v.big(1.15);
          thump(0.8, 3.1);
        }).on("上", () => S.once("u", () => {
          v.to(-1.3, 0.75, { y: 1.8, z: 0.5, h: 1.3 }).then(() => {
            thump(1.4, -1.3);
            Snd.play("boing", 1, 0.7);
            L.forEach((q, i) => q.jump(1.1 + i * 0.15, 0.6));
            G.tween(0.35, (k) => {
              b.sy = 1 - 0.5 * k;
              v.y = 1.8 - 0.95 * k;
            }, "bounce");
          });
        }));
      },
      (S) => {
        const b = S.t("bus", 0, 1.6, { z: -0.3, c: "车", r: 0, sy: 0.55 }), h = S.h(-3.9, 0.8, { c: "人" }), v = S.m(3.6, 0.9, { z: -0.2 }), L = riders(S, b, [["t", "dog", 0.75, -0.7], ["t", "cat", 0.75, -0.25], ["p", "鸡", 0.7, 0.2], ["t", "duck", 0.7, 0.65], ["t", "bunny", 0.75, -0.45, 1, 0.6], ["p", "鹅", 0.9, 0.4, 1, 0.6]]), X = [-2.8, -1.7, -0.5, 0.6, 1.7, 2.5], off = (i) => {
          const q = L[i];
          if (!q.ride) return q.hop();
          q.ride = null;
          q.to(X[i], 0.5, { y: 0, z: 1.3 + i % 2 * 0.3, h: 1.2 });
          Snd.play("bounce", 0.5, 1 + i * 0.08);
        };
        S.on("下#1", () => [0, 3, 4].forEach((i, k) => G.wait(k * 0.12).then(() => off(i)))).on("下#2", () => [1, 2, 5].forEach((i, k) => G.wait(k * 0.12).then(() => off(i)))).on("笑", () => {
          S.party();
          h.laugh();
          v.laugh();
          L.forEach((q, i) => G.wait(i * 0.06).then(() => q.jump(0.5, 0.3, 3)));
        });
      }
    ],
    /* 他爱吃 */
    [
      (S) => {
        const a = S.t("bunny", -1.8, 1.45, { c: ["小", "兔"] }), g = S.t("grass", 1.5, 1, { c: "草" });
        S.on("爱", () => a.hearts()).on("吃", () => {
          a.to(0.1, 0.4, { h: 0.5 }).then(() => a.munch(3));
          S.once("e", () => G.wait(0.45).then(() => G.tween(0.7, (k) => {
            g.sy = 1 - 0.5 * k;
          })));
        });
      },
      (S) => {
        const a = S.p("鸡", 1.7, 1.45, { c: ["小", "鸡"] }), L = [S.p("米", -1.6, 0.75, { c: "米", z: 0.9 }), S.p("米", -0.5, 0.45, { z: 1.3 }), S.p("米", -2.8, 0.5, { z: 1.2 })];
        S.on("爱", () => a.hearts()).on("吃", () => {
          a.to(0.6, 0.4, { h: 0.3 });
          G.tween(0.9, (k) => {
            a.rz = Math.abs(Math.sin(k * 9.42)) * 0.32;
          }, "lin").then(() => {
            a.rz = 0;
          });
          a.munch(3);
          S.once("e", () => {
            L[1].size(0.02, 0.8);
            L[0].size(0.5, 0.8);
          });
          Snd.play("cluck", 0.5);
        });
      },
      (S) => {
        const a = S.t("cat", -1.7, 1.5, { c: ["小", "猫"] }), f = S.t("fish", 1.6, 0.9, { c: "鱼", y: 0.25, bob: 0.08, r: 0 });
        S.on("爱", () => a.hearts()).on("吃", () => {
          Snd.play("meow", 0.6);
        }).at(4, () => G.wait(0.35).then(() => S.feed(f, a)));
      },
      (S) => {
        const v = S.m(1.8, 1.08, { c: "他" }), t = S.p("土", -1, 0.72, { c: "土", z: 1 }), r = S.t("boulder", -2.8, 0.8, { c: "石", z: 0.8 }), a = S.t("bunny", -4.2, 0.7, { z: -0.4 }), b = S.t("cat", -3.2, 0.7, { z: -1 });
        S.on("看", () => {
          a.hop();
          b.hop();
        }).at(3, () => G.wait(0.25).then(() => S.feed(t, v))).at(6, () => G.wait(0.25).then(() => S.feed(r, v, 4)).then(() => {
          Snd.play("crack", 0.8);
          sandy(1.8, 8);
          a.shake();
          b.shake();
        }));
      },
      (S) => {
        const h = S.h(-3, 1), v = S.m(2.1, 1.02, { c: "你" }), g = S.p("瓜", -1, 0.95, { y: 0.7, z: 1.1, by: 2, c: "瓜" });
        S.on("来", () => {
          h.q.play(HA.salute, { dur: 0.9 });
          Snd.play("h_hei", 0.5);
        }).on("吃", () => {
          v.q.mt = 0.8;
          v.q.gt = [-0.4, 0];
        });
        g.bob = 0.06;
      },
      (S) => {
        const v = S.m(1.6, 1.02, { c: "他" }), h = S.h(-1.7, 1, { c: "我" }), g = S.p("瓜", 4, 0.7, { c: "瓜", z: 1.2 });
        S.p("瓜", -4, 0.7, { z: 1.2, fl: 1 });
        S.on("吃", () => {
          v.munch(3).then(() => Snd.play("burp", 0.7));
        }).on("爱", () => v.hearts()).on("我", () => {
          h.hearts();
          v.laugh();
          S.party();
        });
        g.r = 0;
      }
    ],
    /* 小白狗 */
    [
      (S) => {
        const d = dogs(S, -3, 1.35, WHITE), f = flw(S, "#ff4f6a", 3.2, 1.15, { c: "花" });
        S.on("白", () => S.spark(d.mid)).on("去", () => d.to(d.x > 0 ? -3 : 1.2, 1.1, { h: 0.4, n: 4 })).on("看", () => f.shake());
      },
      (S) => {
        S.t("grass", -3.5, 1, { by: 0, c: ["绿", "草"] });
        flw(S, "#ff2f3a", -1.4, 1.15, { by: 2, c: ["红", "花#1"] });
        flw(S, "#ffc91f", 0.9, 1.15, { by: 4, c: ["黄", "花#2"] });
        flw(S, "#2f7dff", 3.2, 1.15, { by: 6, c: ["蓝", "花#3"] });
        const d = dogs(S, -2.4, 0.68, WHITE, { z: 1.7, c: "" });
        S.on("花", () => d.hop());
      },
      (S) => {
        S.soil(0.42, { z: 1.7 });
        const d = dogs(S, -3.3, 1.2, WHITE);
        for (const [x, y, s] of [[-2.4, 3.6, 1.2], [1.3, 3.9, 1.4], [4, 3.6, 1]]) S.cloud(x, y, s, { by: 1, c: "雨" });
        S.at(2, () => S.once("r", () => S.rain(1.6))).on("跑", () => {
          d.to(d.x > 0 ? -3.3 : 3.4, 1.2, { h: 0.45, n: 5, fn: () => {
            if (Math.random() < 0.4) sandy(d.x, 2, 2.4);
          } });
          Snd.play("woof", 0.6, 1.2);
        });
      },
      (S) => {
        S.art("mud", () => Art.hill("#7a4c2c", "#3a1d0c", "#a06c42"), 0.2, 1.15, { w: 2.67, f: 0.96, y: -0.05, z: 1.5, nosh: 1, wv: 9 });
        const a = dogs(S, -3.3, 1.15, WHITE, { c: ["白", "狗#1"] }), b = dogs(S, 0.2, 1.15, BLACK, { c: ["黑", "狗#2"], y: -2.4, z: 0.5 });
        S.on("去", () => {
          if (a.gone) return;
          a.gone = 1;
          a.to(0.1, 0.8, { h: 0.4, n: 3 }).then(() => a.to(0.2, 0.25, { y: -2.6 })).then(() => {
            Snd.play("splat", 1);
            sandy(0.2, 24, 4);
            a.s = a.s1 = 0;
          });
        }).at(3, () => {
          b.s = b.s1;
          if (b.y < -1) {
            b.to(0.2, 0.45, { y: 0.5, z: 1.2 });
            Snd.play("splat", 0.7, 0.8);
            sandy(0.2, 12, 4);
          }
        }).on("来", () => b.to(3.1, 0.9, { y: 0, h: 0.4, n: 3 }).then(() => Snd.play("woof", 0.8)));
      },
      (S) => {
        const v = S.m(3.3, 0.92), t = S.t("pot", 0.5, 1.75, { tint: [0.16, 0.52, 1, 0.7], c: "水", r: 0 }), d = dogs(S, -3, 1.15, BLACK, { c: "你" });
        S.art("foam", Art.foam, t.x, 0.82, { w: 2, f: 0, y: 1.98, z: 0.6, nosh: 1 });
        S.bub(() => [t.x, t.top[1] + 0.3, t.z], 0.4);
        S.on("来", () => {
          v.hop();
          v.say("joy", 0.8);
        }).on("下", () => {
          d.to(-1.8, 0.4, { h: 0.5 });
        });
      },
      (S) => {
        S.m(4, 0.78, { z: -0.6 });
        const t = S.t("pot", 0, 1.75, { tint: [0.16, 0.52, 1, 0.7], c: "水", r: 0 }), a = dogs(S, -3.1, 1.1, BLACK, { c: ["黑", "狗#1"] }), b = dogs(S, 0, 1.1, WHITE, { c: ["白", "狗#2"], y: 0.1, z: 0.2, by: 4 });
        S.art("foam", Art.foam, t.x, 0.82, { w: 2, f: 0, y: 1.98, z: 0.6, nosh: 1 });
        S.bub(() => [t.x, t.top[1] + 0.3, t.z], 0.4);
        S.on("下", () => {
          if (a.fed) return;
          a.fed = 1;
          a.to(0, 0.55, { y: 1.2, z: 0.4, h: 1.7 }).then(() => {
            splash([0, 2.1, 0.8], 40);
            Snd.play("water", 1);
            a.s = a.s1 = 0;
            t.shake(0.6, 0.05);
          });
        }).at(4, () => {
          if (b.y < 1) {
            splash([0, 2.1, 0.8], 24);
            b.to(0, 0.45, { y: 1.5, ez: "back" });
          }
          S.spark([0, 3.2, 1]);
        }).on("上", () => b.to(2.3, 0.7, { y: 0, z: 1, h: 1.3 })).on("来", () => {
          Snd.play("woof", 0.8);
          S.spark(b.mid);
        });
      }
    ],
    /* 去看海 */
    [
      (S) => {
        const h = S.h(-2.8, 0.92, { c: "我" }), c = S.t("car", 1.7, 1.35, { r: RT - 0.15 }), p = S.p("海", -0.5, 0.8, { y: 2.3, z: 0.2, by: 2, c: "海", bob: 0.08 });
        S.on("爱", () => h.hearts()).on("去", () => S.once("g", () => {
          h.size(0.72, 0.4);
          S.board(h, c, -0.05, 0.95, 0.1, 0.9).then(() => {
            Snd.play("honk", 0.5);
            c.to(2.7, 0.8);
          });
        })).on("看", () => {
          p.big(1.3);
        });
      },
      (S) => {
        const h = S.h(-3.8, 0.85), U = W.river = { k: 0 }, w = (k) => {
          const a = U.k;
          Snd.play("water", 0.6, 0.9);
          G.tween(0.6, (z) => {
            U.k = lerp(a, k, z);
          });
        };
        S.at(0, () => {
          if (U.k < 0.3) w(0.38);
        }).at(2, () => {
          if (U.k < 0.9) w(1);
          h.hop();
        }).on("海", () => {
          Snd.play("water", 0.7, 0.7);
          h.y < 0.5 && h.to(-3.8, 0.5, { y: 1 });
        });
        S.sea(1.15, { by: 4 });
      },
      (S) => {
        S.sea(1.3, { n: 2 });
        S.sand(0.95);
        S.h(-3.9, 0.8, { y: 0.7, z: 1.4 });
        const a = S.p("虾", -1.6, 0.85, { y: 0.72, z: 1.6, c: ["红", "虾"] }), b = S.p("龟", 1.6, 0.95, { y: 0.7, z: 1.7, c: ["绿", "龟"], fl: 1 });
        S.on("跳", () => a.jump(1.4, 0.45, 2)).on("跑", () => {
          b.fl = b.x < 2 ? 1 : 0;
          b.to(b.x < 2 ? 4 : 1.2, 0.6, { h: 0.15, n: 5 });
          sandy(b.x, 8);
        }).on("沙", () => sandy(0, 10));
      },
      (S) => {
        Book.at("sea");
        const h = S.h(-3.6, 0.85), L = [S.p("虾", -2.1, 0.6, { z: 1.2 }), S.p("贝", -0.9, 0.5, { z: 1.3 }), S.p("龟", -3, 0.6, { z: 1.8, fl: 1 })], f = S.t("fish", 5.6, 2.1, { tint: [0.04, 0.04, 0.1, 0.96], y: 1.1, z: -4.5, r: RT, bob: 0.15, c: ["鱼", "黑"] });
        S.on("看", () => {
          h.q.play(HA.salute, { dur: 1 });
        }).at(1, () => {
          G.dim = 0.72;
          Snd.play("rumble", 0.8, 0.8);
          f.s = f.s1;
          f.to(3.6, 0.8, { z: -2.5 });
        }).on("来", () => {
          f.to(2.3, 0.9, { z: -0.8 });
          L.forEach((q, i) => G.wait(i * 0.08).then(() => q.shake()));
          h.shake();
        });
      },
      (S) => {
        Book.at("sea");
        G.dim = E.env.dim = 0.8;
        const a = S.p("虾", -2.6, 0.95, { c: ["小#1", "虾"] }), b = S.p("贝", -0.3, 0.85, { c: ["小#2", "贝"], z: 1 }), f = S.t("fish", 3.2, 2.1, { tint: [0.04, 0.04, 0.1, 0.96], y: 0.9, z: -1.2, r: RT, bob: 0.15 });
        S.on("哭#1", () => a.cry()).on("哭#2", () => b.cry());
        f.k = 1;
      },
      (S) => {
        Book.at("sea");
        const f = S.t("fish", 1.8, 2.1, { tint: [0.04, 0.04, 0.1, 0.96], y: 0.9, z: -0.8, r: RT, bob: 0.1 }), v = S.m(1.8, 1.08, { by: 0, c: "他" }), a = S.p("虾", -2.6, 0.8, { z: 1 }), b = S.p("贝", -1.2, 0.7, { z: 1.1 }), h = S.h(-4.1, 0.8, { z: -0.3 });
        S.at(0, () => S.once("p", () => {
          f.out(0.2);
          f.s1 = 0;
          FX.puff([1.8, 1.6, 0.6], 26, { v: 4, s: 1.6, c: [0.8, 0.95, 1] });
          Snd.play("magic", 0.8);
          G.dim = 1;
        })).on("笑", () => v.laugh()).on("好#1", () => {
          v.hop();
          a.hop();
        }).on("好#2", () => {
          v.hearts();
          b.hop();
          h.hop();
        });
      },
      (S) => {
        Book.at("sea");
        const h = S.h(-2.5, 1, { c: "我" }), v = S.m(2.4, 1.02);
        S.p("虾", -0.7, 0.7, { z: 1.4 });
        S.p("贝", 0.6, 0.6, { z: 1.5 });
        S.p("龟", 4.1, 0.7, { z: 1.4 });
        S.t("fish", -4.2, 0.7, { y: 2, bob: 0.15, z: 0, r: 0 });
        S.on("爱", () => {
          h.hearts();
          v.hearts();
        }).on("海", () => {
          Snd.play("blub", 0.7);
          for (let i = 0; i < 24; i++) E.spawn({ p: [rand(-5, 5), 0.1, rand(-1, 2)], v: [rand(-0.2, 0.2), rand(1.2, 2.6), 0], img: 3, s: rand(0.07, 0.26), life: rand(1.6, 2.8), c: [0.85, 1, 1], a: 0.9, add: 0.3 });
        }).on("我#2", () => {
          S.party();
          v.laugh();
          h.laugh();
        });
      }
    ]
  ],
  en: [
    /* Up, Pig! */
    [
      (S) => {
        const s = S.t("sun", 0, 1.35, { y: -1.4, z: -2, emi: 1, r: 0, by: 1, c: "sun" });
        S.on("up", () => {
          if (s.y < 1) {
            Snd.play("up", 0.7);
            s.to(0, 1, { y: 1.9 }).then(() => {
              const b = W.beam([0, 3.2, -2.6], 6, 1, [1, 0.72, 0.32], 1, { a: 0 });
              G.tween(0.6, (k) => {
                b.a = k * 0.5;
              });
              S.spark([0, 3.2, -1]);
            });
          } else s.hop();
        });
      },
      (S) => {
        S.t("sun", 3.6, 0.8, { y: 2.9, z: -2.5, emi: 1, r: 0 });
        const a = S.t("cat", -1.9, 1.5, { c: "cat" }), b = S.t("dog", 1.8, 1.5, { c: "dog" });
        S.on("up#1", () => {
          a.jump(1.2, 0.5);
          Snd.play("meow", 0.7);
        }).on("up#2", () => {
          b.jump(1.2, 0.5);
          Snd.play("woof", 0.7);
        });
      },
      (S) => {
        const b = S.t("bed", 0, 2, { c: "bed", r: 0.1 }), p = S.t("pig", 0.1, 0.95, { y: 1.36, z: 0.9, f: 0.5, rz: 1.35, r: 0, c: "pig" });
        S.t("cat", -3.7, 0.95);
        S.t("dog", 3.8, 0.95);
        S.zzz(p);
        p.hop = () => {
          Snd.play("snore", 0.7);
          p.pulse(1.08, 0.7);
        };
        b.hop = () => b.pulse(1.05, 0.5);
      },
      (S) => {
        const b = S.t("bed", 0, 2, { r: 0.1 }), p = S.t("pig", 0.1, 0.95, { y: 1.36, z: 0.9, f: 0.5, rz: 1.35, r: 0, c: "pig" }), c = S.t("cat", -3.6, 1), d = S.t("dog", 3.8, 1), v = S.m(1.9, 0.6, { y: 1.55, z: -0.5 });
        S.zzz(p);
        p.hop = () => {
          p.pulse(1.1, 0.4);
          G.tween(0.5, (k) => {
            p.rz = 1.35 + Math.sin(k * 24) * 0.12 * (1 - k);
          }, "lin");
        };
        S.on("up", () => {
          c.jump(0.9, 0.4);
          d.jump(0.9, 0.4);
          v.hop();
          Snd.play("whistle", 0.6);
          b.q.jv = -2;
        });
      },
      (S) => {
        const b = S.t("bed", 0, 2, { r: 0.1 }), p = S.t("pig", 0.1, 0.95, { y: 1.36, z: 0.9, f: 0.5, rz: 1.35, r: 0, c: "pig" }), c = S.t("cat", -3.6, 1), d = S.t("dog", 3.8, 1);
        S.on("up", () => {
          if (p.rz > 1) {
            G.tween(0.45, (k) => {
              p.rz = 1.35 * (1 - k);
              p.f = lerp(0.5, 0.96, k);
            });
            p.jump(1.3, 0.55, 2);
          } else p.jump(1.2, 0.5);
          b.q.jv = -4;
          Snd.play("oink", 0.8);
          Snd.play("boing", 0.5);
          c.jump(0.7, 0.4);
          d.jump(0.7, 0.4);
          S.party();
        });
      },
      (S) => {
        S.night(1);
        twinkle(S);
        const b = S.t("bed", 0, 2, { c: "bed", r: 0.1 }), s = S.t("sun", 0.1, 0.95, { y: 1.3, z: 0.9, f: 0.6, r: 0, rz: 0.35, emi: 0.8, c: "sun" });
        S.t("moon", 3.2, 0.9, { y: 2.7, z: -2.5, emi: 1, bob: 0.06, r: 0 });
        S.t("cat", -3.7, 0.85, { rz: 0.25 });
        S.t("pig", 3.8, 0.85, { rz: -0.25 });
        S.zzz(s);
        S.at(0, () => S.once("l", () => Snd.play("lull", 0.7)));
        s.hop = () => {
          Snd.play("snore", 0.5);
          s.pulse(1.1, 0.8);
        };
        b.hop = () => b.pulse(1.05, 0.5);
      }
    ],
    /* No Pie! */
    [
      (S) => {
        const p = S.t("pie", 0, 1.45, { by: 1, c: "pie", r: 0 }), a = S.t("hen", -3.2, 1.15), b = S.t("fox", 3.2, 1.2);
        S.on("big", () => {
          p.s1 < 1.8 ? p.size(1.95, 0.6) : p.big(1.12);
          a.hop();
          b.hop();
          Snd.play("grow", 0.6);
        });
      },
      (S) => {
        const p = S.t("pie", 0, 1.7, { r: 0 }), a = S.t("hen", -3.2, 1.2), b = S.t("fox", 3.2, 1.25);
        S.on("no", () => {
          S.once("p", () => {
            p.out(0.18);
            p.s1 = 0;
            FX.puff([0, 0.9, 0.8], 24, { v: 4, s: 1.5, c: [1, 1, 1] });
            Snd.play("magic", 0.9, 1.3);
          });
          a.shake();
          b.shake();
        }).on("pie", () => {
          a.hop();
          b.hop();
          Snd.play("aww", 0.5, 1.3);
        });
      },
      (S) => {
        const b = S.t("bag", 0, 1.8, { c: "bag", r: 0 }), z = S.t("bee", 0, 0.95, { by: 6, y: 1.8, z: 1.1, c: "bee", bob: 0.12 }), h = S.t("hen", -3.3, 1.1), f = S.t("fox", 3.4, 1.15);
        S.on("it", () => {
          h.hop(0.3);
        }).on("bag", () => {
          b.shake(0.7, 0.1);
        }).on("no", () => {
          h.shake();
          f.shake();
          Snd.play("no", 0.5);
        }).at(6, () => {
          Snd.play("buzz", 0.8);
          b.q.jv = -5;
          z.to(1.4, 0.7, { y: 2.6, z: 1.3 });
        });
      },
      (S) => {
        const b = S.t("log", 0, 1.75, { c: "log", r: 0 }), z = S.t("ant", 0, 0.95, { by: 6, y: 1.5, z: 0.9, c: "ant" }), h = S.t("hen", -3.3, 1.1), f = S.t("bee", 3.3, 1, { y: 1.2, bob: 0.14 });
        S.on("it", () => {
          h.hop(0.3);
        }).on("log", () => {
          b.shake(0.7, 0.1);
        }).on("no", () => {
          h.shake();
          f.shake();
          Snd.play("no", 0.5);
        }).at(6, () => {
          b.q.jv = -5;
          z.to(1.9, 0.6, { y: 0, z: 1.6, h: 1.1 });
          Snd.play("bounce", 0.8, 1.4);
        });
      },
      (S) => {
        const b = S.t("box", 0, 1.85, { c: "box", r: 0 }), z = S.t("fox", 0, 1.2, { by: 6, y: 0.7, z: 0.5, c: "fox", r: 0 }), h = S.t("hen", -3.3, 1.1), f = S.t("bee", 3.4, 1, { y: 1.3, bob: 0.14 }), a = S.t("ant", 3.1, 0.8, { z: 1.5 });
        S.on("it", () => {
          h.hop(0.3);
        }).on("box", () => {
          b.shake(0.7, 0.1);
        }).on("no", () => {
          h.shake();
          f.shake();
          a.shake();
          Snd.play("no", 0.5);
        }).at(6, () => {
          b.q.jv = -5;
          z.jump(0.9, 0.5);
          Snd.play("yip", 0.9);
          h.hop(1);
        });
      },
      (S) => {
        const v = S.m(1.7, 0.95, { c: "bobo", y: -0.35 }), L = [S.t("hen", -3.9, 1), S.t("fox", -2.5, 1.05, { z: 1 }), S.t("bee", -1.6, 0.8, { y: 2.3, bob: 0.14 }), S.t("ant", -1.1, 0.7, { z: 1.6 })];
        v.wide(1.22);
        S.on("in", () => {
          L.forEach((q, i) => G.wait(i * 0.06).then(() => q.hop()));
        }).on("bobo", () => {
          v.q.mt = 0.9;
          Snd.play("burp", 1);
          Pet.crumbs(v.q.sp.mouth(v.q), 26);
          v.q.bump(3);
          G.wait(0.6).then(() => {
            v.q.mt = 0.1;
            v.say("joy");
            L.forEach((q) => q.jump(0.4, 0.3, 2));
          });
        });
      }
    ],
    /* The Big Fish */
    [
      (S) => {
        S.sea(1);
        const b = S.t("boat", 0, 1.7, { y: 0.08, z: 0, bob: 0.1, c: "boat", r: 0 }), d = S.t("duck", -0.7, 0.72, { by: 1, c: "duck" });
        S.sit(d, b, -0.42, 0.3, 0.35);
        S.on("duck", () => Snd.play("quack", 0.7));
      },
      (S) => {
        S.sea(1);
        const b = S.t("boat", 0, 1.7, { y: 0.08, z: 0, bob: 0.1, c: "boat", r: 0 }), d = S.t("duck", 0, 0.72), f = S.t("frog", -4, 0.72, { by: 1, c: "frog", y: 0.9, z: 0.7 }), g = S.t("bird", 4.2, 0.66, { by: 6, c: "bird", y: 3.2, z: 0.5 });
        S.sit(d, b, -0.42, 0.3, 0.35);
        S.at(2, () => {
          Snd.play("ribbit", 0.7);
          S.board(f, b, 0.42, 0.3, 0.35, 1.3);
        }).at(7, () => {
          Snd.play("tweet", 0.7);
          S.board(g, b, 0.02, 0.98, 0.1, 0.3);
        });
      },
      (S) => {
        S.sea(1);
        const b = S.t("boat", -2, 1.5, { y: 0.1, z: 0, bob: 0.1, r: 0 }), L = riders(S, b, [["t", "duck", 0.66, -0.42, 0.3, 0.35], ["t", "frog", 0.66, 0.42, 0.3, 0.35], ["t", "bird", 0.6, 0.02, 0.98, 0.1]]), f = S.t("fish", 2.6, 0.7, { by: 3, y: 0.75, z: 0.1, r: RT, bob: 0.1, c: "fish" });
        S.on("big#1", () => {
          f.s1 < 1 ? f.size(1.25, 0.5) : f.big(1.1);
          Snd.play("grow", 0.6);
        }).on("big#2", () => {
          f.s1 < 1.8 ? f.size(2, 0.6) : f.big(1.1);
          Snd.play("grow", 0.7, 0.7);
          L.forEach((q) => q.jump(0.4, 0.3));
          Cam.shake(0.4);
        });
      },
      (S) => {
        S.sea(0.8);
        const f = S.t("fish", 0.2, 1.9, { y: -0.35, z: 0.5, r: RT, bob: 0.08 }), b = S.t("boat", 0, 1.2, { y: 0.6, z: 0, bob: 0.06, r: 0 }), L = riders(S, b, [["t", "duck", 0.52, -0.42, 0.3, 0.35], ["t", "frog", 0.52, 0.42, 0.3, 0.35], ["t", "bird", 0.46, 0.02, 0.98, 0.1]]);
        let n = 0;
        S.on("up", () => {
          n = n % 3 + 1;
          const y = [0.6, 1.2, 1.7, 2.15][n];
          b.to(0, 0.4, { y, ez: "back" });
          Snd.play("water", 0.9, 0.8 + n * 0.15);
          splash([0, y * 0.7 + 0.4, 0.9], 30);
          Cam.shake(0.4);
          f.q.jv = -3;
          L.forEach((q) => q.jump(0.35, 0.3));
        });
        S.loop(() => {
          if (b.y > 0.8) for (let i = 0; i < 3; i++) E.spawn({ p: [rand(-0.35, 0.35), rand(0.8, 1.2), 0.5], v: [rand(-0.5, 0.5), rand(3, 5) * (b.y / 1.9), 0], g: 5, img: pick([10, 8]), s: rand(0.1, 0.24), life: 0.6, c: pick([[0.4, 0.75, 1], [0.8, 0.95, 1]]), a: 0.9, add: 0.15 });
        });
      },
      (S) => {
        const t = S.t("tree", 0.3, 1.6, { z: -0.5, c: "tree", r: 0 }), b = S.t("boat", 0.3, 1, { y: 1.9, z: 0.3, rz: 0.16, c: "boat", r: 0 }), L = riders(S, b, [["t", "duck", 0.5, -0.42, 0.34, 0.3], ["t", "frog", 0.5, 0.42, 0.34, 0.3], ["t", "bird", 0.44, 0.02, 1, 0.1]]);
        S.m(3.7, 0.72, { z: 0.4 });
        S.h(-3.5, 0.8);
        S.at(1, () => S.once("b", () => {
          b.y = 4.6;
          b.to(0.3, 0.5, { y: 1.9, ez: "bounce" });
          G.wait(0.25).then(() => {
            leaves([0.3, 2.7, 1], 24);
            Snd.play("grow", 0.6);
            t.q.jv = -4;
          });
        })).on("tree", () => {
          t.shake(0.6, 0.05);
          leaves([0.3, 2.4, 1], 16);
          L.forEach((q) => q.jump(0.3, 0.3));
        });
      },
      (S) => {
        S.night(1);
        twinkle(S);
        const t = S.t("tree", -2.2, 1.6, { z: -0.5, r: 0 }), b = S.t("boat", -2.2, 1, { y: 1.9, z: 0.3, rz: 0.12, r: 0 });
        riders(S, b, [["t", "duck", 0.5, -0.42, 0.34, 0.3], ["t", "frog", 0.5, 0.42, 0.34, 0.3], ["t", "bird", 0.44, 0.02, 1, 0.1]]);
        S.t("moon", 2.2, 1.25, { y: 2.3, z: -2.5, emi: 1, by: 3, c: "moon", bob: 0.08, r: 0 });
        S.t("star", 0.5, 0.5, { y: 3, z: -1.5, emi: 1, by: 7, c: "star", bob: 0.08, r: 0 });
        S.m(3, 0.8);
        S.at(0, () => Snd.play("lull", 0.7)).on("star", () => S.spark([0.5, 3.4, -1]));
        t.k = 1;
      }
    ],
    /* Jam! */
    [
      (S) => {
        S.p("rat", -2, 1.3, { c: "rat", fl: 1 });
        S.p("bat", 1.9, 1.25, { y: 1.1, bob: 0.16, c: "bat" });
        S.on("rat", () => Snd.play("mouse", 0.8)).on("bat", () => Snd.play("squeak", 0.8, 1.4)).on("and", () => S.spark([0, 2, 1]));
      },
      (S) => {
        const a = S.p("rat", -3.4, 0.95, { fl: 1 }), b = S.p("bat", 3.4, 0.95, { y: 1, bob: 0.14 });
        S.p("map", 0, 1.4, { by: 3, c: "map", y: 0.1 });
        S.p("jam", 0, 0.62, { by: 6, c: "jam", y: 2.7, z: 1, bob: 0.1 });
        S.on("see", () => {
          a.hop();
          b.hop();
        }).on("jam", () => S.spark([0, 3.3, 1.2]));
      },
      (S) => {
        const v = S.p("van", -2.9, 1.5, { fl: 1, c: "van" });
        riders(S, v, [["p", "rat", 0.6, -0.2, 0.92, 0.1, { fl: 1 }]]);
        const b = S.p("bat", -1, 0.7, { y: 3, bob: 0.16 });
        S.on("go", () => {
          Snd.play("honk", 0.6);
          Snd.play("engine", 0.5);
          const x = v.x > 0 ? -2.9 : 2.9;
          v.fl = x > 0 ? 1 : 0;
          v.to(x, 0.9, { h: 0.1, n: 4, fn: () => {
            if (Math.random() < 0.5) FX.puff([v.x - (v.fl ? 1.2 : -1.2), 0.1, 0.9], 1);
          } });
          b.to(x * 0.6, 0.9);
        });
      },
      (S) => {
        [[-2.8, 0.95, 0], [-0.4, 1.25, 1], [2.5, 1.65, 2]].forEach(([x, s, by], i) => S.p("jam", x, s, { by, c: "jam#" + (i + 1) }));
        const a = S.p("rat", -4.2, 0.6, { z: 1.6, fl: 1 }), b = S.p("bat", 0.9, 0.6, { y: 3, bob: 0.16 });
        S.on("jam", () => {
          a.jump(0.6, 0.35);
          b.jump(0.4, 0.35);
        });
      },
      (S) => {
        const a = S.p("rat", -2, 1.35, { fl: 1, c: "rat" }), b = S.p("bat", 2, 1.3, { y: 0.8, bob: 0.1, c: "bat" }), sp = (q, dx, dy, s, by, k) => {
          const j = S.art("spr" + k, () => Art.splat("#e3203c", k), q.x + dx, s, { y: 0, z: q.z + 0.12, by, f: 0, nosh: 1, w: 1 });
          S.sit(j, q, dx / q.s1, dy, 0.12);
        };
        sp(a, -0.15, 0.62, 0.42, 0, 1);
        sp(a, 0.75, 0.45, 0.3, 1, 2);
        sp(b, 0.1, 0.55, 0.4, 4, 3);
        sp(b, -0.7, 0.6, 0.28, 5, 4);
        S.on("jam#1", () => {
          Snd.play("splat", 1);
          a.shake();
          splash([-2, 1.2, 1.2], 14);
        }).on("jam#2", () => {
          Snd.play("splat", 1, 1.1);
          b.shake();
          splash([2, 1.8, 1.2], 14);
        });
      },
      (S) => {
        const v = S.m(-0.1, 0.85, { z: -2 }), a = S.p("rat", -2.8, 1.15, { fl: 1, c: "rat" }), b = S.p("bat", 2.8, 1.1, { y: 0.5, bob: 0.08, c: "bat" });
        S.p("jam", -0.5, 0.42, { z: 1 });
        S.p("jam", 0.5, 0.38, { z: 1.1, rz: 1.3, f: 0.4 });
        S.on("fat#1", () => {
          a.wide(1.55);
          Snd.play("grow", 0.6, 1.2);
        }).on("rat", () => Snd.play("burp", 0.7, 1.3)).on("fat#2", () => {
          b.wide(1.6);
          Snd.play("grow", 0.6, 1.3);
        }).on("bat", () => {
          Snd.play("burp", 0.7, 1.6);
          v.laugh();
        });
      }
    ],
    /* Go, Chick! */
    [
      (S) => {
        const a = S.p("horse", -2.7, 1.65, { fl: 1, c: "horse" });
        S.on("run", () => {
          Snd.play("neigh", 0.7);
          dash_(a, 2.7, 1.1, 0.35);
        });
      },
      (S) => {
        const a = S.p("goat", -2.9, 1.3, { fl: 1, c: "goat", z: -0.3 }), b = S.p("sheep", -3, 1.2, { fl: 1, c: "sheep", z: 1.4 });
        S.on("run#1", () => {
          Snd.play("maa", 0.7);
          dash_(a, 3.3);
        }).on("run#2", () => {
          Snd.play("baa", 0.7);
          dash_(b, 0.7);
        });
      },
      (S) => {
        S.p("horse", 3.4, 0.95, { fl: 1, z: -1.4 });
        S.p("goat", 1.9, 0.85, { fl: 1, z: -1 });
        S.p("sheep", 0.6, 0.8, { fl: 1, z: -1.2 });
        const c = S.p("chick", -3, 0.62, { fl: 1, c: ["chick", "little"], z: 1.5 });
        S.on("run", () => {
          Snd.play("tiptoe", 0.8, 1.3);
          Snd.play("cheep", 0.7);
          dash_(c, c.x > -2 ? 3 : 1.4, 1.5, 0.12, 9);
        });
      },
      (S) => {
        const h = S.p("horse", 0.7, 1.75, { fl: 1, c: "horse" }), c = S.p("chick", -2.8, 0.62, { fl: 1, c: "chick", z: 1.2 });
        S.on("on", () => {
          Snd.play("cheep", 0.8);
          S.board(c, h, -0.1, 0.66, 0.2, 1.2);
        });
      },
      (S) => {
        S.m(-3, 0.7, { z: -2.4 });
        const g = S.p("goat", 0.2, 0.95, { fl: 1, z: -0.5 }), s = S.p("sheep", 1.6, 0.9, { fl: 1, z: 1.7 }), h = S.p("horse", -3.2, 1.45, { fl: 1, c: "horse", z: 0.7 });
        riders(S, h, [["p", "chick", 0.55, -0.1, 0.66, 0.2, { fl: 1 }]]);
        S.on("go#1", () => {
          Snd.play("neigh", 0.7);
          h.fl = 1;
          h.to(-0.9, 0.7, { h: 0.3, n: 3 });
          g.jump(0.2, 0.3, 3);
          s.jump(0.2, 0.3, 3);
        }).on("go#2", () => {
          Snd.play("rumble", 0.5, 1.6);
          h.to(3.1, 0.8, { h: 0.35, n: 3 });
        });
      },
      (S) => {
        S.m(3.3, 0.85);
        S.p("horse", -3, 1.2, { fl: 1 });
        S.p("goat", -1.6, 0.7, { z: 1.6, fl: 1 });
        S.p("sheep", 1.5, 0.7, { z: 1.7 });
        const p = S.t("boulder", 0, 0.75, { r: 0 }), c = S.p("chick", 0, 0.85, { c: ["chick", "little"] });
        S.sit(c, p, 0, 0.96, 0.1);
        const s = S.t("star", 0, 0.75, { y: 2.9, z: 0.4, by: 5, emi: 1, r: 0, c: "star", bob: 0.06 });
        S.on("star", () => {
          S.party();
          S.spark([0, 3.4, 1]);
          c.jump(0.5, 0.3, 3);
          Snd.play("cheep", 0.8);
          Snd.play("cheer2", 0.6);
        });
        s.k = 1;
      }
    ],
    /* I Like Apples */
    [
      (S) => {
        const v = S.m(2, 1.08), L = [-3.6, -2.2, -0.8].map((x, i) => S.t("apple", x, 0.62, { by: 2, c: "apples", z: 1 + i * 0.1 }));
        S.on("like", () => v.hearts()).at(2, () => S.once("e", async () => {
          await G.wait(0.75);
          for (const q of L.slice().reverse()) await S.feed(q, v, 2);
          v.say("joy");
        }));
      },
      (S) => {
        const v = S.m(2, 1.08), L = [-3.6, -2.2, -0.8].map((x, i) => S.p("pear", x, 0.7, { by: 2, c: "pears", z: 1 + i * 0.1 }));
        v.wide(1.07);
        S.on("like", () => v.hearts()).at(2, () => S.once("e", async () => {
          await G.wait(0.75);
          for (const q of L.slice().reverse()) await S.feed(q, v, 2);
          v.wide(1.1);
        }));
      },
      (S) => {
        const v = S.m(2, 1.08), L = [-3.6, -2.2, -0.8].map((x, i) => S.p("grape", x, 0.7, { by: 2, c: "grapes", z: 1 + i * 0.1 }));
        v.wide(1.14);
        S.on("like", () => v.hearts()).at(2, () => S.once("e", async () => {
          await G.wait(0.75);
          for (const q of L.slice().reverse()) await S.feed(q, v, 2);
          v.wide(1.18);
          Snd.play("burp", 0.8);
        }));
      },
      (S) => {
        const v = S.m(2.1, 1.05), l = S.p("lemon", -1.7, 1.15, { by: 3, c: ["yellow", "lemon"], y: 0.2 });
        S.on("see", () => {
          v.q.gt = [-0.5, 0];
          v.q.mt = 0.4;
        }).on("yellow", () => S.spark(l.mid)).on("lemon", () => {
          v.q.mt = 0.8;
        });
      },
      (S) => {
        const v = S.m(0.8, 1.12), l = S.p("lemon", -1.8, 0.8, { y: 0.4, z: 1 });
        S.at(0, () => S.once("e", () => S.feed(l, v, 1))).on("no", () => {
          v.q.lt = 0.95;
          v.q.play(MA.shakeOff);
          v.q.say("hurt", 0.9);
          G.tween(0.3, (k) => {
            v.q.tn = [1, 0.92, 0.1, 0.55 * k];
          });
          FX.sparks(v.top, 14, { up: 2 });
          G.wait(0.7).then(() => {
            v.q.lt = 0.3;
          });
        });
      },
      (S) => {
        const v = S.m(2.2, 1.08), g = S.p("melon", -1.7, 1, { by: 2, c: "melon" });
        S.on("like", () => v.hearts()).on("big", () => {
          g.s1 < 1.6 ? g.size(1.85, 0.7) : g.big(1.1);
          Snd.play("grow", 0.7);
          v.hop();
        }).at(5, () => {
          v.laugh();
          S.party();
        });
      }
    ],
    /* A Hot Pot */
    [
      (S) => {
        const p = S.p("pot", 0, 1.7, { c: "pot" });
        S.m(3.4, 0.9);
        S.h(-3.4, 0.9);
        [-1.1, 0, 1.1].forEach((x) => S.t("fire", x, 0.42, { by: 4, z: 1.5 }));
        S.on("big", () => p.big(1.2)).on("hot", () => {
          S.once("h", () => S.steam(() => p.top));
          Snd.play("sizzle", 0.6);
        });
      },
      (S) => {
        const p = S.p("pot", 0, 1.6, { c: "pot" }), v = S.m(3.7, 0.85, { z: -0.2 }), n = S.p("nut", -2.6, 0.7, { by: 1, c: "nut", y: 2 }), e = S.t("egg", 2, 0.62, { by: 6, c: "egg", y: 2.2, z: 0.9 });
        S.steam(() => p.top);
        S.on("in#1", () => S.drop(n, p)).on("in#2", () => {
          S.drop(e, p);
          v.hop();
        });
      },
      (S) => {
        const p = S.p("pot", 0.3, 1.7, { c: "pot" }), v = S.m(3.7, 0.88), c = S.p("corn", -2.5, 0.95, { by: 0, c: "corn", y: 1.4 });
        S.steam(() => p.top);
        S.on("in", () => S.drop(c, p, 26).then(() => {
          v.hearts();
          v.say("joy");
        }));
      },
      (S) => {
        const p = S.p("pot", 0.6, 1.6, { c: "pot" }), v = S.m(3.8, 0.9), b = S.p("bug", -2.9, 0.85, { c: "bug", fl: 1 });
        S.steam(() => p.top);
        S.on("in", () => b.to(-1.5, 0.5, { h: 0.6, y: 0 })).on("no", () => {
          v.shake();
          v.say("hurt", 0.7);
          Snd.play("no", 0.5);
          b.shake();
          if (b.x > -2.5) b.to(b.x - 0.5, 0.3, { h: 0.2 });
        });
      },
      (S) => {
        const m = S.p("mug", 0.9, 1.5, { by: 1, c: "mug" }), b = S.p("bug", -2.6, 0.8, { c: "bug", fl: 1, z: 1 });
        S.m(3.9, 0.8, { z: -0.4 });
        S.on("in", () => {
          S.board(b, m, -0.12, 0.82, -0.1, 1.2).then(() => {
            splash([0.8, 2.6, 1], 16);
            S.once("b", () => S.bub(() => m.top, 0.35));
          });
        }).on("is", () => b.hop(0.3));
      },
      (S) => {
        const p = S.p("pot", 0.1, 1.45, { c: "pot" }), v = S.m(2.9, 1, { z: 0.2 }), h = S.h(-2.9, 0.98), m = S.p("mug", -1.4, 0.6, { z: 1.7 });
        riders(S, m, [["p", "bug", 0.4, -0.12, 0.8, -0.05, { fl: 1 }]]);
        S.steam(() => p.top);
        S.on("like", () => {
          v.hearts();
          h.hearts();
        }).on("pot", () => {
          v.laugh();
          h.laugh();
          S.party();
        });
      }
    ],
    /* The Hat */
    [
      (S) => {
        const h = S.t("hat", 0, 1.75, { tint: WHITE, c: "hat", y: 0.3, r: 0 });
        S.m(3.7, 0.85);
        S.on("white", () => {
          S.spark([0, 1.8, 1.8], 16);
          h.big(1.12);
        });
      },
      (S) => hatPage(S, [[1, "#ff2f3a", -0.5, 0.82, 0]]),
      (S) => hatPage(S, [[1, "#ff2f3a", -0.5, 0.82], [2, "#2f7dff", 0.5, 0.9, 0], [3, "#35c24a", 0.02, 1.2, 4]]),
      (S) => hatPage(S, [[1, "#ff2f3a", -0.5, 0.82], [2, "#2f7dff", 0.5, 0.9], [3, "#35c24a", 0.02, 1.2], [4, "#ffcf1f", 0.04, 0.62, 0]]),
      (S) => {
        const h = hatPage(S, [[1, "#ff2f3a", -0.5, 0.82], [2, "#2f7dff", 0.5, 0.9], [3, "#35c24a", 0.02, 1.2], [4, "#ffcf1f", 0.04, 0.62]]);
        S.on("hat", () => {
          G.tween(0.8, (k) => {
            h.r = k * 12.566;
          }, "io").then(() => {
            h.r = 0;
          });
          Snd.play("swish", 0.8);
        }).on("black", () => S.once("k", () => {
          FX.puff([0, 1.2, 1.8], 26, { v: 4, s: 1.6, c: [0.3, 0.28, 0.36] });
          Snd.play("magic", 0.9, 0.8);
          h.q.tint = [0.05, 0.05, 0.08, 0.96];
          for (const q of S.sp) {
            q.s = q.s1 = 0;
          }
          S.v.hop();
        }));
      },
      (S) => {
        const v = S.m(0.4, 0.92), h = S.t("hat", 0, 0.85, { tint: [0.05, 0.05, 0.08, 0.96], c: ["black", "hat"], r: 0 });
        S.sit(h, v, 0, 0.92, 0.15);
        S.h(-3.4, 0.95);
        S.on("like", () => v.hearts()).at(4, () => {
          v.laugh();
          S.party();
        });
      }
    ],
    /* The Shark */
    [
      (S) => {
        S.h(-4, 0.85);
        S.p("crab", -1.4, 1.15, { by: 3, c: "crab" });
        S.p("turtle", 2, 1.3, { by: 7, c: "turtle" });
        S.on("crab", () => Snd.play("snip", 0.7));
      },
      (S) => {
        S.h(-4, 0.85);
        S.p("crab", -2.5, 0.7, { z: 1.6 });
        const w = S.p("whale", 0.9, 0.85, { by: 3, c: "whale", y: 0.8, bob: 0.12 });
        S.on("big#1", () => {
          w.s1 < 1.3 ? w.size(1.5, 0.5) : w.big(1.08);
          Snd.play("grow", 0.6);
        }).on("big#2", () => {
          w.y = 0.4;
          w.s1 < 2 ? w.size(2.15, 0.6) : w.big(1.06);
          Snd.play("whale", 0.8);
        });
      },
      (S) => {
        const a = S.p("crab", -3.4, 0.85), b = S.p("turtle", -1.8, 0.95, { z: 1.2 }), s = S.p("shark", 3.8, 1.2, { by: 1, y: 1, bob: 0.12, c: "shark" });
        S.on("shark#1", () => {
          Snd.play("rumble", 0.8, 0.8);
          G.dim = 0.75;
          a.shake();
          b.shake();
        }).on("shark#2", () => {
          s.size(1.75, 0.5);
          s.to(1.9, 0.7, { y: 0.7 });
          a.jump(0.6, 0.3, 2);
          b.jump(0.6, 0.3, 2);
          Cam.shake(0.6);
        });
      },
      (S) => {
        G.dim = E.env.dim = 0.85;
        const a = S.p("crab", -0.9, 0.9, { c: "crab", z: 1.4 }), b = S.p("turtle", 0.9, 1, { c: "turtle", z: 0.4 }), s = S.p("shark", 3.8, 1.5, { y: 0.9, bob: 0.12 });
        S.on("go#1", () => a.hop()).on("go#2", () => {
          a.to(-3.6, 0.7, { h: 0.25, n: 4 });
          Snd.play("snip", 0.7);
        }).on("go#3", () => b.hop()).on("go#4", () => {
          b.to(-2.6, 0.7, { h: 0.15, n: 3 });
          s.to(2.4, 0.8);
        });
      },
      (S) => {
        const s = S.p("shark", 2, 1.75, { y: 0.6, bob: 0.1, c: "shark" }), c = S.t("cake", -0.9, 1, { by: 4, c: "cake", z: 1.3, r: 0 }), a = S.p("crab", -3.7, 0.75, { z: 1.4 }), b = S.p("turtle", -2.5, 0.8, { z: 0.2, fl: 1 });
        S.on("cake", () => {
          S.spark(c.mid, 18);
          a.jump(0.5, 0.3, 2);
          b.jump(0.5, 0.3, 2);
          Snd.play("yay", 0.7);
        }).on("has", () => s.q.jv = -3);
      },
      (S) => {
        S.p("whale", -0.4, 1.1, { y: 2, z: -2.4, bob: 0.12 });
        const c = S.t("cake", 0, 1.05, { c: "cake", z: 1.3, r: 0 }), s = S.p("shark", 2.5, 1.4, { y: 0.4, bob: 0.1, c: "shark" }), L = [S.p("crab", -1.7, 0.75, { z: 1.6 }), S.p("turtle", -4, 0.7, { z: 1.6, fl: 1 })], v = S.m(-2.9, 0.82, { z: -0.9 });
        S.on("like", () => s.hearts()).on("shark", () => {
          S.party();
          v.laugh();
          L.forEach((q) => q.jump(0.5, 0.3, 3));
        });
        c.k = 1;
      }
    ]
  ]
};
function hatPage(S, P) {
  const h = S.t("hat", 0, 1.75, { tint: WHITE, c: "hat", y: 0.3, r: 0 });
  S.v = S.m(3.7, 0.85, { z: -0.2 });
  S.sp = P.map(([k, c, x, y, by]) => {
    const q = S.art("ht" + k, () => Art.splat(c, k), x, 0.38, { y: 0.3 + y, z: 2.2, f: 0, nosh: 1 });
    if (by !== void 0) {
      S.F[by].push(() => {
        if (q.s < 0.02) {
          q.s = 0.38;
          const y1 = q.y;
          q.y = 4.4;
          q.to(x, 0.32, { y: y1, ez: "in" }).then(() => {
            Snd.play("splat", 1, 0.9 + k * 0.08);
            q.pulse(1.5, 0.3);
            h.q.jv = -3;
            const C = rgb01(c);
            for (let i = 0; i < 16; i++) E.spawn({ p: [x, y1, 2.3], v: FX.dir(rand(1.5, 4), 1.6), g: 8, img: 10, s: rand(0.06, 0.14), life: rand(0.5, 0.9), c: C, add: 0, rot: rand(6) });
            S.v.hop();
          });
        } else q.pulse(1.25, 0.3);
      });
      q.hold = 1;
    }
    return q;
  });
  return h;
}
