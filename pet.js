"use strict";
const PETN = { wala: "Big Mouth", dong: "Ice Pop", hong: "Volcano", bobo: "Bubble", gun: "Fuzzy", bao: "Dino", jia: "Snappy", ka: "Robot", pot: "Flower", pud: "Pudding", ali: "Spacey", xue: "Snowy", tuo: "Spinny", lei: "Thunder" };
for (const c in ZH) LINES["P" + c] = "它想吃这块饼干！".concat(c, "，").concat(ZH[c][2], "！");
for (const w in EN) LINES["P_" + w] = ["en", "".concat(CAP(w), "! It wants the ").concat(w, " cookie. Find ").concat(w, "!")];
for (const t of new Set(WORLD.ma.it.flat())) {
  const k = kind(t), r = readT(t);
  LINES["P" + t] = k === "num" ? "它想吃".concat(r, "号饼干！找一找，").concat(r, "！") : k === "clk" ? "它想吃".concat(r, "的饼干！找一找，哪个钟是").concat(r, "？") : k === "shp" ? "它想吃".concat(r, "的饼干！找一找，").concat(r, "！") : "它想吃饼干！".concat(askT(t));
}
Object.assign(LINES, { pt_hi: "它肚子饿啦！", pt_full: "吃饱啦，真好吃！", pt_up: "哇，它长大啦！", pt_max: "哇，它长成大怪兽啦！", pt_help: "它说，今天帮你打怪兽！", pt_next: "还有朋友肚子饿，点一点，喂喂它！", pt_go: "大家都吃饱啦，去打怪兽吧！", pt_done: "它吃饱啦，明天再来喂它吧！", pt_map: "怪兽朋友肚子饿啦，去喂喂它吧！" });
Object.assign(LINES_E, { pt_hi: "It's hungry!", pt_full: "Yum yum! All full!", pt_up: "Wow! It is growing!", pt_max: "Wow! It is all grown up!", pt_help: "It will help you fight today!", pt_next: "Another friend is hungry. Tap it!", pt_go: "Everyone is full. Let's go and fight!", pt_done: "It is full. Feed it tomorrow!", pt_map: "Your monster friend is hungry. Go and feed it!" });
for (let n = 1; n < 7; n++) {
  LINES["pt_" + n] = "再吃".concat(zhCnt(n), "顿，就长大啦！");
  LINES_E["pt_" + n] = n > 1 ? "".concat(n, " more meals, and it will grow!") : "One more meal, and it will grow!";
}
for (const k of SPECS) {
  const s = SPEC[k].short;
  LINES["N_" + k] = "".concat(s, "！");
  LINES["Yc_" + k] = "大声喊，".concat(s, "，快来帮忙！");
  LINES["Yh_" + k] = "按住哨子，叫".concat(s, "来帮忙！");
  LINES["Yi_" + k] = "".concat(s, "来帮忙啦！");
  Object.assign(LINES_E, { ["N_" + k]: "Help!", ["Yc_" + k]: "Shout for help! Help!", ["Yh_" + k]: "Hold the whistle! Call your friend!", ["Yi_" + k]: "".concat(PETN[k], " is here to help!") });
  BAN[s + "来啦！"] = PETN[k] + " is here!";
}
BAN["长大啦！"] = "It grew!";
Rec.groups.push(["喂怪兽", ["pt_hi", "pt_full", "pt_up", "pt_max", ...[1, 2, 3, 4, 5, 6].map((n) => "pt_" + n), "pt_help", "pt_next", "pt_go", "pt_done", "pt_map"]], ["喂怪兽的汉字", Object.keys(ZH).map((c) => "P" + c)], ["喂怪兽的单词", Object.keys(EN).map((w) => "P_" + w)], ["大声喊的汉字", Object.keys(ZH).map((c) => "Y" + c)], ["大声喊的单词", Object.keys(EN).map((w) => "Y_" + w)], ["叫朋友来帮忙", ["s_loud", "s_auto", ...SPECS.flatMap((k) => ["Yc_" + k, "Yh_" + k, "Yi_" + k])]]);
const Pet = {
  NEED: [0, 2, 6, 12],
  SIZE: [0.52, 0.68, 0.84, 1],
  q: false,
  part: {},
  seen: {},
  told: 0,
  // q 正在喂，先别打断
  mine: () => SPECS.filter((k) => Save.d.cnt[SPEC[k].id] > 0),
  fed: (k) => Save.d.fed[SPEC[k].id] || 0,
  of: (n) => n >= 12 ? 3 : n >= 6 ? 2 : n >= 2 ? 1 : 0,
  lv: (k) => Pet.of(Pet.fed(k)),
  left: (k) => {
    const z = Pet.NEED[Pet.lv(k) + 1];
    return z ? z - Pet.fed(k) : 0;
  },
  ate: (k, w) => Save.d.ate[SPEC[k].id + w] === Day.now(),
  hungry: (w) => Pet.mine().filter((k) => !Pet.ate(k, w)),
  can: (w) => learned(w).length > 2 && Pet.mine().length > 0,
  face: (k) => "card".concat(SPEC[k].id ? SPEC[k].id + 1 : "", ".webp"),
  name: (k) => G.sub === "en" ? PETN[k] : SPEC[k].short,
  // 今天来帮忙的是谁：最后喂的那只
  mate() {
    const p = Save.d.pal, k = p && p.d === Day.now() ? SPECS[p.i] : null;
    return k && Save.d.cnt[p.i] > 0 ? k : null;
  },
  // 一打开先喂谁：上次喂的那只，不然就是吃得最多的
  first(w) {
    const H = Pet.hungry(w), A = H.length ? H : Pet.mine(), p = Save.d.pal && SPECS[Save.d.pal.i];
    return A.includes(p) ? p : A.slice().sort((a, b) => Pet.fed(b) - Pet.fed(a) || SPEC[b].id - SPEC[a].id)[0];
  },
  calm: () => G.phase === "pet" && !Pet.q,
  // 地图上的按钮：画着最想吃东西的那只，有朋友饿着就亮一个红点
  btn(b, w) {
    b.hidden = !Pet.can(w);
    if (b.hidden) return;
    b.querySelector("img").src = Pet.face(Pet.first(w));
    const n = Pet.hungry(w).length, d = b.querySelector(".sf-dot");
    if (n && !d) b.append(el("em", "sf-dot"));
    else if (!n && d) d.remove();
  },
  // 打开游戏后说一次就好，不催
  async tell(w) {
    if (Pet.told === Day.now() || Save.trial && Pet.told || !Pet.can(w) || !Pet.hungry(w).length || Eye.now()) return;
    await G.wait(1.3);
    await hush(3);
    if (Pet.told === Day.now()) return;
    Pet.told = Day.now();
    $("mpet").classList.add("hopb");
    say("pt_map", { show: false });
  },
  /* ---------- 页面 ---------- */
  mini: () => el("i", "ckm"),
  faces(w, k) {
    $("pfs").classList.toggle("many", Pet.mine().length > 8);
    document.body.classList.toggle("pf5", Pet.mine().length > 12);
    $("pfs").replaceChildren(...Pet.mine().map((x) => {
      const b = el("button", "pf" + (x === k ? " on" : "")), im = el("img"), n = Pet.lv(x), s = el("span", "pfs");
      im.src = Pet.face(x);
      im.alt = "";
      im.draggable = false;
      b.append(im);
      for (let i = 0; i < 3; i++) {
        const q = starSvg();
        if (i < n) q.setAttribute("class", "on");
        s.append(q);
      }
      b.append(s, Pet.ate(x, w) ? icon("i-heart", "pfh") : Pet.mini());
      b.setAttribute("aria-label", SPEC[x].short);
      b.onclick = () => {
        if (G.phase !== "pet") return;
        Snd.init();
        if (x === k) return Pet.pat();
        Snd.play("tap");
        G.pet(w, x);
      };
      return b;
    }));
  },
  info(k, i) {
    const e = G.sub === "en", n = Pet.lv(k), f = Pet.fed(k), a = Pet.NEED[n], z = Pet.NEED[n + 1], l = Pet.left(k);
    $("pnm").textContent = Pet.name(k);
    $("pst").replaceChildren(...[0, 1, 2].map((j) => {
      const s = starSvg();
      if (j < n) s.setAttribute("class", "on");
      return s;
    }));
    $("ppb").style.width = (z ? Math.max(5, (f - a) / (z - a) * 100) : 100) + "%";
    $("ptx").textContent = !z ? e ? "All grown up!" : "长到最大啦！" : e ? "".concat(l, " more ").concat(l > 1 ? "meals" : "meal", " to grow") : "再吃 ".concat(l, " 顿就长大");
    if (i !== void 0) $("pml").replaceChildren(...[0, 1, 2].map((j) => {
      const s = el("span", j < i ? "on" : "");
      s.append(j < i ? icon("i-heart") : Pet.mini());
      return s;
    }));
  },
  // 摸摸它
  pat() {
    const m = G.mon;
    if (!m || G.phase !== "pet") return;
    m.bump(3.2);
    const p = m.sp.top(m);
    for (let i = 0; i < 4; i++) E.spawn({ p: [p[0] + rand(-0.6, 0.6), p[1] + rand(-0.2, 0.3), p[2] + 0.3], v: [rand(-0.5, 0.5), rand(0.8, 1.6), 0], img: 7, s: rand(0.09, 0.17), life: rand(0.7, 1.1), c: pick([[1, 0.55, 0.75], [1, 0.8, 0.35]]), add: 0, vr: 2 });
    if (Voice.on) return;
    if (Pet.ask) Pet.ask();
    else m.say(pick(["laugh", "joy"]), 0.8);
  },
  cam(s) {
    const p = E.asp < 1;
    return p ? { eye: [0, 2, 9.6 + 2.6 * s], tgt: [0, 1.1 + 0.7 * s, 0], fov: 0.5, shift: -0.12 } : { eye: [0, 2, 10.4 + 2.8 * s], tgt: [0, 1.1 + 0.75 * s, 0], fov: 0.56, shift: 0.2 };
  },
  // 金冠：长到最大才有
  CR: { wala: [0, 0.2, 0], dong: [0.42, 0.4, -0.2], hong: [0.05, 0.5, 0] },
  // 左右、高低、歪一点；这几只头上长的花不一样
  crown(m) {
    const [x, y, z] = Pet.CR[m.key] || [0, 0.1, 0];
    if (m.key !== "dong" && m.key !== "hong") m.flower = 0;
    const c = Props.add("crown", { p: m.sp.top(m), s: 0.01, keep: 1 });
    c.fn = (q) => {
      const a = m.sp.top(m);
      q.p = [a[0] + x * m.scale, a[1] + y * m.scale, a[2]];
      q.r[1] = m.ry + m.r.ry;
      q.r[2] = m.r.rz + z;
      q.s = m.vis ? Math.min(0.56 * m.scale, q.s + 0.03) : 1e-3;
    };
    return c;
  },
  /* ---------- 吃饼干 ---------- */
  // 这一顿吃什么：最快忘的三样。没吃完就离开，回来接着吃
  menu(k, w) {
    const now = Day.now(), key = now + k + w;
    if (Pet.part[key]) return Pet.part[key];
    const old = Pet.seen[now + w] || [], sc = (t) => {
      const m = Learn.mem[t];
      return (m ? m.bad * 2 - Math.min(6, m.streak) * 0.35 + (m.d ? Math.min(2, (now - m.d) * 0.5) : 0) : 0.5) + Math.random() * 0.8 - (old.includes(t) ? 6 : 0);
    };
    const A = learned(w), L = A.map((t) => [sc(t), t]).sort((a, b) => b[0] - a[0]).slice(0, 3).map((x) => x[1]);
    return Pet.part[key] = { key, i: 0, L, O: L.map((t) => {
      const n = Learn.known(t) ? 3 : 2;
      if (w === "ma") return rivals(t).slice(0, n);
      const R = shuffle(A.filter((x) => x !== t));
      return (w === "en" && n > 2 ? R.sort((a, b) => (b[0] === t[0]) - (a[0] === t[0])) : R).slice(0, n);
    }) };
  },
  cookie(w, v) {
    const b = el("button", "ck " + w), i = el("span", "cki");
    b._v = v;
    if (w === "ma") i.append(aEl(v));
    else i.append(el("b", v.length > 6 ? "l7" : v.length > 4 ? "l5" : v.length > 3 ? "l4" : "", v));
    b.append(i);
    b.setAttribute("aria-label", w === "ma" ? "答案" : v);
    return b;
  },
  // 数学：想吃的写成一道题。想不出来就亮出星星给他数
  sum(t) {
    const k = kind(t), d = el("div", "chg eq qz" + (k === "pat" ? " pat" : "")), e = qEq(t), pc = el("div", "qp");
    pc.append(numPic(t));
    if (k !== "num") d.append(e);
    if (k !== "pat" && isN(t)) d.append(pc);
    d._q = e.querySelector(".q");
    d._e = e;
    d._open = () => d.classList.add("show");
    if (["num", "ten", "gap", "mul"].includes(k)) d._open();
    return d;
  },
  crumbs(p, n = 12) {
    for (let i = 0; i < n; i++) E.spawn({ p: [p[0] + rand(-0.15, 0.15), p[1] + rand(-0.1, 0.1), p[2] + 0.1], v: FX.dir(rand(0.8, 2.4), 1), g: 7, img: pick([6, 0, 8]), s: rand(0.03, 0.08), life: rand(0.45, 0.8), c: pick([[0.93, 0.66, 0.32], [0.8, 0.5, 0.2], [0.38, 0.18, 0.08]]), add: 0, vr: rand(-6, 6), floor: 0.05 });
  },
  async bite(w, M) {
    const i = M.i, t = M.L[i], O = M.O[i], m = G.mon, ma = w === "ma", me = ma ? ansId(t) : t, L = [me, ...O], cards = (ma && isN(t) ? L.sort((a, b2) => a - b2) : shuffle(L)).map((v) => Pet.cookie(w, v)), right = cards.find((b2) => b2._v === me), bx = el("div", "hnd cks n" + cards.length), en = w === "en";
    let miss = 0, aid = false;
    const bub = ma ? Pet.sum(t) : el("div", "fear v pw");
    if (!ma) bub.append(picEl(picOf(w, t)));
    const f = Fl.add(bub, { s: 0, bx: 2e-3, by: 5e-3 }), lf = $("pfs").getBoundingClientRect().right / E.w + 0.015, rt = E.asp < 1 ? 0.98 : $("pcd").getBoundingClientRect().left / E.w - 0.012;
    let S = ma ? 0.82 : 1;
    f.fn = (q) => {
      if (ma) S = Math.min(0.82, (rt - (E.asp < 1 ? 0.02 : lf)) * E.w / Math.max(1, bub.offsetWidth));
      if (f.s > S && ma) f.s = S;
      const p = E.project([m.pos[0] - 1.35 * m.scale, m.pos[1] + m.sp.h * m.scale * 0.92 + 0.25, 0.4]), W2 = bub.offsetWidth * S / E.w, H = bub.offsetHeight * S / E.h, P = E.asp < 1;
      q.x = clamp(p[0] / E.w - W2 * 0.5, W2 * 0.5 + (P ? 0.02 : lf), Math.max(W2 * 0.5 + (P ? 0.02 : lf), (ma ? rt : 0.98) - W2 * 0.5));
      q.y = clamp(p[1] / E.h - H * 0.2, H * 0.5 + (P ? 0.385 : 0.14), 0.62);
    };
    G.tween(0.35, (k) => {
      f.s = S * k;
    }, "back");
    m.gt = [-0.35, -0.25];
    m.mt = 0.35;
    bx.append(...cards);
    Tray.set(bx);
    Snd.play("card", 0.5, 1.4);
    const line = "P" + (en ? "_" : "") + t, again = ma ? "y" + t : en ? "v2_" + t : "e" + t;
    Pet.ask = () => say(miss && !ma ? again : line);
    say(i ? line : ["pt_hi", line]);
    for (; ; ) {
      const c = await Tray.choose(cards, (n) => {
        if (ma) {
          aid = true;
          bub._open();
        }
        if (n > 1 || miss) {
          aid = true;
          Hand.at(right);
        }
        Pet.ask();
      }, ma ? 11 : 8);
      Voice.stop();
      if (c === right) break;
      miss++;
      Snd.play("no", 0.7);
      m.mt = 0;
      m.play(MA.shakeOff);
      c.classList.add("gone");
      cards.splice(cards.indexOf(c), 1);
      if (ma) {
        bub._open();
        await say("x_no", { min: 0.5 });
        say(again);
      } else {
        say(again);
        await G.wait(0.5);
      }
      m.mt = 0.35;
      if (cards.length === 1) Hand.at(right);
    }
    Pet.ask = null;
    Learn.mark(w, t, showT(t), miss, aid && !miss ? 0 : 1);
    (Pet.seen[Day.now() + w] || (Pet.seen[Day.now() + w] = [])).push(t);
    right.classList.add("win");
    Snd.play("ok", 0.8);
    if (ma) {
      if (bub._q) bub._q.textContent = val(t);
      bub._e.classList.add("ok");
    }
    const z = Pet.cookie(w, me), [x, y] = ctr(right);
    m.mt = 1;
    m.gt = [-0.2, -0.1];
    await G.wait(0.18);
    const g = Fl.add(z, { x: x / E.w, y: y / E.h, bx: 0, by: 0 });
    right.style.visibility = "hidden";
    Tray.off();
    Snd.play("swish", 0.6, 1.2);
    await Fl.to(g, mouthPt, 0.48, 0.34, 0.16);
    g.dead = 1;
    let e = 0;
    const off = G.on((dt) => {
      e += dt;
      m.mt = 0.12 + 0.42 * Math.abs(Math.sin(e * 15));
    });
    for (let j = 0; j < 3; j++) {
      Snd.play("chomp", j ? 0.6 : 1, 0.95 + j * 0.1);
      Pet.crumbs(m.sp.mouth(m), j ? 7 : 14);
      m.bump(j ? 1.4 : 3);
      await G.wait(0.2);
    }
    off();
    m.mt = 0.1;
    M.i = i + 1;
    m.say("joy", 0.7);
    Pet.info(m.key, i + 1);
    const b = m.sp.belly(m);
    FX.flash(b, 1.4 * m.scale, [1, 0.85, 0.5]);
    FX.stars(m.sp.top(m), 7, { v: 3 });
    const sc = m.scale;
    G.tween(0.4, (k) => {
      m.scale = sc * (1 + 0.035 * k);
    }, "back");
    m.play(MA.jump);
    say(ma ? "x" + t : en ? "c_" + t : "c" + t);
    if (!ma) G.tween(0.3, (k) => {
      f.s = S * (1 + 0.16 * Math.sin(k * Math.PI));
    });
    await G.wait(ma ? 1 : 0.8);
    await hush(2.2);
    G.tween(0.22, (k) => {
      f.s = S * (1 - k);
    }).then(() => {
      f.dead = 1;
    });
    await G.wait(0.25);
  },
  async meal(k, w) {
    const m = G.mon, M = Pet.menu(k, w), base = m.scale;
    Pet.q = true;
    if (M.i) m.scale = base * (1 + 0.035 * M.i);
    while (M.i < M.L.length) await Pet.bite(w, M);
    delete Pet.part[M.key];
    const l0 = Pet.lv(k), was = Pet.mate();
    Save.feed(SPEC[k].id, w);
    const l1 = Pet.lv(k), fat = m.scale;
    Pet.faces(w, k);
    $("ppb").style.width = "100%";
    if (l1 === l0) Pet.info(k, 3);
    m.play([[0, {}], [0.5, { sx: 1.26, sy: 1 }, "back"], [0.9, { sx: 1.3, sy: 0.98, rz: 0.05 }], [1.2, { sx: 1.26, rz: -0.05 }], [1.5, {}]]);
    say("pt_full");
    await G.wait(1.2);
    m.mt = 0.9;
    Snd.play("burp", 0.9);
    const p = m.sp.mouth(m);
    for (let i = 0; i < 9; i++) E.spawn({ p: [...p], v: [rand(-3, -0.6), rand(0, 1.6), rand(-0.4, 0.8)], img: 7, s: rand(0.08, 0.18), life: rand(0.7, 1.3), c: pick([[1, 0.6, 0.8], [1, 0.85, 0.4]]), add: 0, drag: 1.6 });
    await G.wait(0.45);
    m.mt = 0.1;
    G.tween(0.5, (z) => {
      m.scale = lerp(fat, base, z);
    });
    await hush(2);
    if (l1 > l0) await Pet.grow(k, l1);
    else if (Pet.left(k)) await say("pt_" + Pet.left(k));
    if (was !== k) await say("pt_help");
    await G.wait(0.2);
  },
  // 长大了：一闪一闪变大
  async grow(k, l) {
    const m = G.mon, a = m.scale, b = m.sp.scale * Pet.SIZE[l], x = m.pos[0];
    m.stop();
    Snd.play("trans", 0.8, 1.2);
    Snd.play("grow", 0.9);
    FX.ground(x, 0, [1, 0.85, 0.4], 6, 1.2, 2.2);
    const ray = W.beam([x, 1.4, -0.9], 4, 1, [1, 0.8, 0.4], 1, { a: 0 });
    Cam.to(Pet.cam(Pet.SIZE[l]), 1.2);
    await G.tween(1.25, (z) => {
      const w = Math.max(0, Math.sin(z * 22)) * (1 - z);
      m.scale = lerp(a, b, clamp(z * z * 1.05)) + (b - a) * w * 0.8;
      m.flash = [1, 0.95, 0.8, 0.75 * Math.sin(z * Math.PI)];
      ray.a = 0.5 * z;
    }, "lin");
    m.scale = b;
    m.flash = [1, 1, 1, 0];
    m.bump(-6);
    thump(0.5 + 0.3 * l, x);
    FX.flash(m.sp.belly(m), 4, [1, 0.9, 0.6]);
    FX.stars(m.sp.belly(m), 26, { v: 6 });
    FX.confetti(50);
    Snd.play("yay", 1);
    m.say("joy", 1);
    if (l === 3) {
      Pet.crown(m);
      Snd.play("up", 0.9);
    }
    UI.banner("长大啦！", 1.5);
    Pet.info(k, 3);
    Pet.faces(G.sub, k);
    G.tween(0.8, (z) => {
      ray.a = 0.5 * (1 - z);
    }).then(() => {
      ray.dead = 1;
    });
    m.play(MA.dance, { loop: true, dur: 1e4 });
    await say(l === 3 ? "pt_max" : "pt_up", { min: 1.4 });
    await G.wait(0.4);
    m.stop();
  },
  /* 喂完了：下一只，或者去打怪兽 */
  async after(k, w, old) {
    Pet.q = false;
    Eye.tag();
    const m = G.mon, e = w === "en", H = Pet.hungry(w), n = H.includes(k) ? k : H.slice().sort((a, b2) => Pet.fed(b2) - Pet.fed(a))[0], go = el("button", "bt pgo"), L = [go];
    go.append(icon("i-fist"), el("b", "", e ? "Fight!" : "去打怪兽"));
    let nx = null;
    if (n) {
      nx = el("button", "bt b pgo");
      const im = el("img");
      im.src = Pet.face(n);
      im.alt = "";
      nx.append(im, el("b", "", e ? "Feed " + PETN[n] : "喂" + SPEC[n].short));
      L.unshift(nx);
    }
    m.play(MA.dance, { loop: true, dur: 1e4 });
    G.wait(3).then(() => m.stop());
    Tray.set(...L);
    const id = n ? "pt_next" : "pt_go", r = G.run;
    say(old ? ["pt_done", id] : id);
    const b = await Tray.choose(L, (i) => {
      if (i > 2) return;
      Hand.at(L[0]);
      say(id);
    }, 9);
    if (G.run !== r) return;
    Snd.play("ok", 0.7);
    if (b === nx) G.pet(w, n);
    else G.map(w, G.mapCh);
  }
};
G.pet = async (w, k) => {
  G.clean();
  G.phase = "pet";
  G.sub = w;
  Pet.q = true;
  Pet.ask = null;
  document.body.classList.remove("ti");
  document.body.classList.add("petp");
  page("pet");
  const F = Pet.mine();
  if (!Pet.can(w)) {
    Pet.q = false;
    return G.map(w, G.mapCh);
  }
  if (!F.includes(k)) k = Pet.first(w);
  const r = G.run, old = Pet.ate(k, w), M = old ? null : Pet.menu(k, w), pics = M && w !== "ma" ? [...M.L, ...M.O.flat()] : [];
  $("ptt").textContent = w === "en" ? "Feed the monsters" : "喂怪兽";
  Pet.faces(w, k);
  Pet.info(k, old ? 3 : M.i);
  if (!Mons.ok[k] || !W.has("farm") || !Xf.ready(w) || !Pic.ready(w, pics)) {
    $("busy").hidden = false;
    $("busy").textContent = "怪兽正在赶来…";
    const [a, , c, d] = await Promise.all([Mons.get(k), W.need("farm"), Xf.get(w), Pic.need(w, pics)]);
    if (G.run !== r) return;
    if (!a || !c || !d) {
      $("busy").textContent = "网络不太好，没有加载出来。";
      await new Promise((q) => setTimeout(q, 1800));
      $("busy").hidden = true;
      if (G.run === r) {
        Pet.q = false;
        G.map(w, G.mapCh);
      }
      return;
    }
    $("busy").hidden = true;
  }
  G.use(k, W.has("farm") ? 1 : 0);
  const h = G.hero, m = G.mon, l = Pet.lv(k), x = E.asp < 1 ? 0.95 : 1.05;
  W.resetSigns();
  W.bare = true;
  G.night = E.env.night = W.baseNight;
  G.pow = E.env.pow = 0.9;
  h.vis = false;
  h.scarfOn = false;
  m.reset();
  Object.assign(m, { good: 1, flower: 1, lt: 0, at_: -0.12, lot: 0.12, mt: 0.1, hov: 0.6 });
  m.scale = m.sp.scale * Pet.SIZE[l];
  if (l === 3) Pet.crown(m);
  Cam.to(Pet.cam(Pet.SIZE[l]), 0);
  Snd.music("farm");
  const P = $("play");
  P.classList.add("live");
  tap(P, () => Pet.pat());
  m.pos = [8.5, 0, 0];
  m.ry = -1.25;
  m.play((t) => WALK[k](t, m), { loop: true, dur: wdur(m), speed: 2 });
  await G.tween(0.85, (z) => {
    m.pos[0] = lerp(8.5, x, z);
  }, "out");
  m.stop();
  m.ry = -0.34;
  m.bump(3);
  Snd.play("bounce", 0.7, 1.2);
  m.say("joy", 0.8);
  await G.wait(0.3);
  if (!old) await Pet.meal(k, w);
  Pet.after(k, w, old);
};
const mou = (q) => q.sp.mouth(q), KNEEL = { h: [0, -0.44, 0.05], chest: [0.6, 0, 0], head: [0.35, 0.1, 0], shR: [-0.35, 0, 0.1], shL: [-0.35, 0, -0.1], fL: [0.18, 0, 0.28], fR: [-0.2, 0, -0.36] };
const puffs = (a, b, o) => {
  const d = o.life || 0.5;
  E.spawn(Object.assign({ p: a.map((v) => v + rand(-0.12, 0.12)), v: a.map((v, i) => (b[i] - v) / d + rand(-0.8, 0.8)), life: d, vr: 4, add: 0.2, a: 0.9 }, o));
};
const MATE = {
  // 大嘴巴吸一大口气，吐出一个大苹果
  async wala(q, m, o) {
    q.mt = 1;
    q.play((t) => ({ idle: 0.3, body: [-0.14 + Math.sin(t * 30) * 0.01, 0, 0], shL: [-1.2, 0, 0.9], shR: [-1.2, 0, -0.9], sx: 1 + Math.min(t, 0.8) * 0.16 }), { dur: 0.85 });
    Snd.play("wind", 0.8, 1.3);
    await G.tween(0.8, () => {
      const a2 = mou(q);
      puffs([a2[0] + rand(3, 6), rand(0.3, 3.4), rand(-1, 1.4)], a2, { img: pick([4, 1, 0]), s: rand(0.06, 0.16), s2: 0.03, c: [1, 0.95, 0.85] });
    }, "lin");
    const S = 0.7 + 0.16 * o.lv, a = Props.add("apple", { p: mou(q), s: 0.01 });
    q.play(MA.throw_);
    Snd.play("burp", 1, 0.8);
    Snd.play("swish", 0.9, 0.7);
    await moveTo(a, belly(), 0.4, { h: 1, spin: -9, fn: (z) => {
      a.s = S * Math.min(1, z * 3);
    } });
    q.mt = 0.1;
    hurt({ big: 1, clip: CL.flip });
    Snd.play("splat", 0.8);
    shards(a.p, 16, [[1, 0.3, 0.25], [1, 0.95, 0.8], [0.4, 0.8, 0.3]]);
    moveTo(a, [a.p[0] - 1.2, 0.4, 2], 0.5, { h: 1.4, spin: 7 }).then(() => shrink(a));
    await G.wait(0.8);
  },
  // 吹一口冷气，冻住了再敲碎
  async dong(q, m) {
    q.play(MA.blow, { at: [[0.28, () => {
      q.mt = 1;
    }], [1.15, () => {
      q.mt = 0;
    }]] });
    Snd.play("wind", 1, 1.15);
    await G.wait(0.3);
    m.tween([0.55, 0.85, 1], 0.8);
    await G.tween(0.85, () => {
      for (let i = 0; i < 4; i++) puffs(mou(q), belly().map((v, j) => v + rand(-0.8, 0.8) * (j < 2)), { img: pick([11, 11, 4]), s: rand(0.07, 0.15), s2: rand(0.14, 0.34), c: [0.88, 0.96, 1] });
    }, "lin");
    Snd.play("freeze", 1);
    m.lt = 1;
    const y = m.t;
    const off = G.on(() => {
      m.r.x = Math.sin(G.time * 46) * 0.03;
    });
    await G.wait(0.5);
    off();
    m.r.x = 0;
    Snd.play("crack", 1);
    shards(belly(), 44);
    hurt({ big: 1, clip: CL.flip, c: [0.7, 0.92, 1] });
    G.tween(0.7, (z) => {
      m.tn = [0.55, 0.85, 1, 1 - z];
    });
    await G.wait(0.9);
  },
  // 头顶一颗一颗往外喷
  async hong(q, m, o) {
    const n = 3 + o.lv;
    q.play(MA.roar, { at: [[0.3, () => {
      q.mt = 1;
      Cam.shake(0.8);
    }], [1.6, () => {
      q.mt = 0.1;
    }]] });
    Snd.play("rumble", 0.9, 1.1);
    await G.wait(0.35);
    await Promise.all(Array.from({ length: n }, async (_, i) => {
      await G.wait(i * 0.19);
      Snd.play("fire", 0.5, 1 + i * 0.06);
      const b = belly(), last = i === n - 1;
      await bolt(q.sp.top(q), [b[0] + rand(-0.4, 0.3), b[1] + rand(-0.6, 0.7), b[2]], 0.5, { arc: 1.9, s: 0.42 + 0.07 * o.lv, c: [1, 0.52, 0.2] });
      popNum(i + 1, [m.pos[0] - 0.6, 3.3 + i % 2 * 0.5, 1]);
      hurt({ soft: !last, big: last, v: 0.6, quiet: i % 2 && !last, clip: last ? CL.flip : CL.poke, c: [1, 0.55, 0.2] });
    }));
    await G.wait(0.8);
  },
  // 吹一个大泡泡，把怪兽托上天，啪的一声掉下来
  async bobo(q, m) {
    q.mt = 1;
    Snd.play("blub", 1, 0.8);
    const b = { s: 0 };
    const off = G.on(() => {
      if (b.s > 0.05) {
        const p = belly();
        E.immediate.push({ p: [p[0], p[1] + 0.2, p[2] + 0.3], s: b.s, c: [0.75, 0.95, 1], a: 0.9, img: 3, add: 0.35 });
        E.immediate.push({ p: [p[0], p[1] + 0.2, p[2] - 0.3], s: b.s * 0.95, c: [0.6, 0.85, 1], a: 0.35, img: 0, add: 0.4 });
      }
    });
    await G.tween(0.7, () => {
      for (let i = 0; i < 2; i++) puffs(mou(q), belly(), { img: 3, s: rand(0.1, 0.26), c: pick([[0.8, 0.95, 1], [1, 0.8, 1], [0.8, 1, 0.9]]) });
    }, "lin");
    q.mt = 0.1;
    m.lt = 1;
    m.mt = 0.7;
    await G.tween(0.5, (z) => {
      b.s = 2.5 * m.scale * z;
    }, "back");
    Snd.play("up", 0.7, 0.8);
    m.play((t) => ({ rz: Math.sin(t * 5) * 0.28, idle: 0.6 }), { loop: true, dur: 9 });
    Cam.to({ eye: [-0.7, 2.1, 12.6], tgt: [-0.1, 2.35, 0], fov: 0.6 }, 0.8);
    await lift(2, 1.1);
    await G.wait(0.35);
    off();
    Snd.play("pop", 1, 0.6);
    FX.ring(belly(), 4, [0.7, 0.95, 1], 0.4);
    splash(belly(), 20);
    m.stop();
    await fall(0.34);
    await G.wait(0.7);
  },
  // 滚成一个球，撞过去
  async gun(q, m) {
    const x = q.pos[0];
    q.ry = 1.571;
    q.play((t) => WALK.gun(t, q), { loop: true, dur: wdur(q), speed: 2.6 });
    Snd.play("rumble", 1, 1.5);
    await G.tween(0.35, (z) => {
      q.pos[0] = x - 1.2 * z;
    }, "out");
    await G.tween(0.42, (z) => {
      q.pos[0] = lerp(x - 1.2, m.pos[0] - 1.1, z);
      if (Math.random() < 0.6) FX.puff([q.pos[0] - 0.8, 0.05, q.pos[2]], 1, { s: 0.8 });
    }, "in");
    hurt({ big: 1, clip: CL.toss });
    fluff(belly(), 20);
    Snd.play("boing", 1);
    await G.tween(0.5, (z) => {
      q.pos[0] = lerp(m.pos[0] - 1.1, x, z);
      q.pos[1] = Math.sin(z * Math.PI) * 1.3;
    }, "lin");
    q.pos[1] = 0;
    q.stop();
    q.ry = 0.8;
    thump(0.8, m.pos[0]);
    await G.wait(0.5);
  },
  // 跺一跺脚，再喷一大口火
  async bao(q, m) {
    q.play(MA.stomp, { at: [[0.3, () => {
      thump(1.3, q.pos[0], q.pos[2]);
      FX.ground(q.pos[0], 0, [1, 0.8, 0.4], 8, 0.7, 2);
      m.play(MA.jump);
    }]] });
    await G.wait(0.6);
    q.mt = 1;
    q.say("mad", 1);
    q.play(MA.roar);
    Snd.play("flame", 1);
    await stream(() => mou(q), belly, 0.95, "fire");
    q.mt = 0.1;
    m.tween([0.1, 0.06, 0.08], 0.25);
    hurt({ big: 1, clip: CL.flip, c: [1, 0.5, 0.15] });
    await G.wait(0.6);
    G.tween(1, (z) => {
      m.tn = [0.1, 0.06, 0.08, 1 - z];
    });
    await G.wait(0.3);
  },
  // 横着跑过去，咔嚓咔嚓夹三下
  async jia(q, m) {
    const x = q.pos[0], to = m.pos[0] - 1.75, run = (a, b, d) => {
      q.play((t) => WALK.jia(t, q), { loop: true, dur: wdur(q), speed: 2 });
      return G.tween(d, (z) => {
        q.pos[0] = lerp(a, b, z);
      }, "io").then(() => q.stop());
    };
    await run(x, to, 0.45);
    for (let i = 0; i < 3; i++) {
      q.play([[0, {}], [0.1, { shL: [-0.9, 0, 0.1], shR: [-0.9, 0, -0.1], clL: [0, 0, -0.8], clR: [0, 0, 0.8] }, "out"], [0.2, { shL: [-1.2, 0, 0], shR: [-1.2, 0, 0], clL: [0, 0, 0.5], clR: [0, 0, -0.5] }, "in"], [0.3, {}]]);
      await G.wait(0.16);
      Snd.play("clank", 0.7, 1.9 + i * 0.15);
      hurt({ soft: i < 2, big: i === 2, v: 0.5, quiet: i === 1, clip: i < 2 ? CL.poke : CL.toss });
      await G.wait(0.18);
    }
    await run(to, x, 0.5);
    thump(0.9, m.pos[0]);
    await G.wait(0.4);
  },
  // 左一下右一下，连着发射
  async ka(q, m, o) {
    const n = 4 + o.lv;
    for (const e of ["eyL", "eyR"]) FX.flash(q.at(e, 0, 0, 0.4), 1.2, [0.5, 1, 1]);
    Snd.play("engine", 0.5, 1.6);
    q.play((t) => ({ idle: 0.4, shL: [-1.45, 0, 0.1], shR: [-1.45, 0, -0.1], haL: [-0.1, 0, 0], haR: [-0.1, 0, 0], body: [0, Math.sin(t * 16) * 0.1, 0] }), { loop: true, dur: 9 });
    await G.wait(0.25);
    await Promise.all(Array.from({ length: n }, async (_, i) => {
      await G.wait(i * 0.16);
      const b = belly(), last = i === n - 1;
      Snd.play("beam", 0.5, 1.5 + i % 2 * 0.2);
      await bolt(q.at(i % 2 ? "haR" : "haL", 0, -0.6, 0.3), [b[0], b[1] + rand(-0.5, 0.6), b[2]], 0.32, { arc: 0.1, s: 0.34, c: [0.45, 0.95, 1] });
      popNum(i + 1, [m.pos[0] - 0.6, 3.3 + i % 2 * 0.5, 1]);
      hurt({ soft: !last, big: last, v: 0.55, quiet: i % 2 && !last, clip: last ? CL.flip : CL.poke, c: [0.6, 0.95, 1] });
    }));
    q.stop();
    await G.wait(0.8);
  }
};
Object.assign(MATE, MATE3, MATE4);
FIN.mate = async () => {
  const h = G.hero, m = G.mon, k = Pet.mate(), q = G.mate = new Monster(k), lv = Pet.lv(k), z = 1;
  q.reset();
  Object.assign(q, { good: 1, flower: 1, lt: 0, at_: -0.12, lot: 0.1, mt: 0.1, hov: 0.6, vis: false });
  q.scale = q.sp.scale * Pet.SIZE[lv] * 0.94;
  q.pos = [-10.5, 0, z];
  q.ry = 1.25;
  q.gt = [0.25, 0];
  if (lv === 3) Pet.crown(q);
  Cam.to(WIDE, 0.5);
  m.at_ = 0.5;
  await Strike.stomp();
  m.say("laugh", 0.9);
  m.play(MA.taunt);
  h.ft.angry = -0.4;
  h.play([[0, {}], [0.4, KNEEL, "out"], [9, KNEEL]], { hold: true });
  Cam.to(BAT, 0.6);
  await G.wait(0.4);
  const p = await Shout.call(k);
  h.ft.angry = 0.5;
  h.stop();
  UI.bars(true);
  Cam.to({ eye: [-0.9, 1.8, 12], tgt: [-0.3, 1.75, 0], fov: 0.6, shift: 0 }, 0.6, "out");
  E.big = 1 + 0.45 * p + 0.08 * lv;
  q.vis = true;
  q.say("call", 1.2);
  m.lt = 1;
  m.gt = [-0.5, 0.1];
  Snd.play("rumble", 0.8, 1.4);
  UI.banner(SPEC[k].short + "来啦！", 1.5);
  say("Yi_" + k, { extra: 1 });
  q.play((t) => WALK[k](t, q), { loop: true, dur: wdur(q), speed: 2 });
  await G.tween(1.1, (v) => {
    q.pos[0] = lerp(-10.5, -1.2, v);
  }, "lin");
  q.stop();
  q.ry = 0.8;
  q.bump(3 + 3 * p);
  thump(0.4 + 0.3 * lv, q.pos[0], z);
  await G.wait(0.35);
  await MATE[k](q, m, { p, lv });
  q.mt = 0.1;
  q.say("joy", 1);
  m.dizzy = 0.8;
  const x0 = q.pos[0];
  G.tween(0.5, (v) => {
    q.pos = [lerp(x0, -4.4, v), Math.sin(v * Math.PI) * 1.1, lerp(z, -1.3, v)];
  }).then(() => {
    q.pos[1] = 0;
    q.bump(3);
  });
  await G.wait(0.35);
  h.charge = 1;
  Cam.to({ eye: [0.3, 1.6, 10.8], tgt: [0.4, 1.9, 0], fov: 0.62, shift: 0 }, 0.35);
  Snd.play("beam", 0.9, 0.7);
  await new Promise((ok) => h.play(HA.dash, { hold: true, at: [[0.28, ok]] }));
  h.charge = 0;
  G.wait(0.2).then(() => {
    h.act = null;
    h.r.x = 0;
  });
  G.wait(0.9).then(() => {
    q.ry = 0.6;
    q.play(MA.dance, { loop: true, dur: 1e4 });
  });
  await G.knock();
  E.big = 1;
  q.pos = [-3.9, 0, -1.4];
};
