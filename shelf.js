"use strict";
const owned = () => SUBS.reduce((n, w) => n + Save.d.own[w].length, 0) + Save.d.sup.length;
const ITEMS_ = (w) => [...new Set(WORLD[w].it.filter((x, i) => i % 5 !== 4).flat())], ALLN = SUBS.reduce((n, w) => n + ITEMS_(w).length, 0) + 3;
const LVOF = {};
for (const w of SUBS) WORLD[w].it.forEach((L, i) => {
  for (const t of L) if (LVOF[t] === void 0) LVOF[t] = i;
});
const Rank = {
  T: Array.from({ length: 48 }, (_, k) => Math.round(0.27 * k * k + 0.85 * k)),
  N: ["小小战士", "铜甲战士", "银甲战士", "金甲战士", "紫晶战士", "红宝战士", "钻石战士", "彩虹战士", "星甲传说", "丛林勇士", "糖果骑士", "太空英雄", "宇宙传说", "冰雪卫士", "玩具队长", "彩虹守护者"],
  of(n) {
    let k = 0;
    while (k < 47 && n >= Rank.T[k + 1]) k++;
    return { k, tier: k / 3 | 0, st: k % 3 + 1, lo: Rank.T[k], hi: Rank.T[k + 1] };
  },
  // 每种战甲一个围巾颜色
  C: [null, [[0.62, 0.22, 0.05], [1, 0.52, 0.2]], [[0.3, 0.52, 0.85], [0.72, 0.88, 1]], [[0.85, 0.1, 0.06], [1, 0.38, 0.12]], [[0.32, 0.1, 0.72], [0.66, 0.36, 1]], [[0.72, 0.02, 0.12], [1, 0.22, 0.3]], [[0.45, 0.82, 0.92], [0.92, 1, 1]], 1, 1, [[0.08, 0.4, 0.12], [0.52, 0.95, 0.32]], [[0.85, 0.18, 0.48], [1, 0.7, 0.85]], [[0.1, 0.2, 0.82], [0.42, 0.8, 1]], 1, [[0.55, 0.8, 1], [1, 1, 1]], [[1, 0.36, 0.2], [1, 0.84, 0.22]], 1],
  hue(x) {
    const f = (o) => clamp(Math.abs((x + o) % 1 * 6 - 3) - 1), g = (v) => 0.06 + 0.94 * v * v;
    return [g(f(0)), g(f(2 / 3)), g(f(1 / 3))];
  },
  col(i, side, t) {
    const c = Rank.C[Rank.tier || 0];
    if (!c) return null;
    return c === 1 ? Rank.hue((i / 11 + t * 0.22 + (side > 0 ? 0 : 0.16)) % 1) : c[0].map((v, j) => lerp(v, c[1][j], i / 9));
  },
  tier: 0
};
const zhN = (n) => n <= 100 ? zhNum(n) : "".concat(n >= 200 ? "二" : "一", "百") + (n % 100 === 0 ? "" : n % 100 < 10 ? "零" + zhNum(n % 100) : (n % 100 < 20 ? "一" : "") + zhNum(n % 100));
Object.assign(LINES, { sh_o: "看看我的收藏！", sh_no: "还没有武器。快去闯关，打败怪兽就能拿到！", sh_try: "看招！", sh_mon: "这是我的怪兽朋友！" });
Rank.N.forEach((n, i) => {
  LINES["sh_r" + i] = "升级啦！我是".concat(n, "！");
});
Object.assign(LINES, { sh_lx: "往后再闯几关，就能拿到它！", sh_ax: "再玩一次那一关，就能拿到它！" });
for (let i = 1; i <= 90; i++) {
  LINES["sh_l" + i] = "过了第".concat(zhNum(i), "关，就能拿到它！");
  LINES["sh_a" + i] = "再玩一次第".concat(zhNum(i), "关，就能拿到它！");
}
for (const c in ZH) LINES["r" + c] = "".concat(c, "！").concat(ZH[c][2], "！");
const KINGS = new Set(SUBS.flatMap((w) => Array.from({ length: NRG }, (_, r) => kingOf(w, r)))), MV_N = KINGS.size;
const SUPL = [["star", "star", "流星拳", "#ff8a2a"], ["wind", "wind", "龙卷风", "#1c86d8"], ["pals", "whistle", "大冲锋", "#1c9a5c"]];
const Shelf = {
  tab: "zh",
  from: "isle",
  key: (w, t) => w + ":" + t,
  fresh: (w, t) => Save.d.own[w].includes(t) && !Save.d.look.includes(w + ":" + t),
  news: () => SUBS.reduce((n, w) => n + Save.d.own[w].filter((t) => Shelf.fresh(w, t)).length, 0),
  // 一共来玩过几天
  days() {
    const D = /* @__PURE__ */ new Set();
    for (const p of Save.trial ? [Save.p] : [Save.kid, ...Cloud.same()]) for (const d in p.log || {}) {
      const a = p.log[d] || {};
      if (+a.t >= 30 || +a.lv) D.add(d);
    }
    return D.size;
  },
  medals() {
    const S = Save.d, days = Shelf.days(), L = [];
    REGION.forEach((g, r) => SUBS.forEach((w) => {
      const n = r * 15 + 15;
      L.push({ id: "p".concat(r).concat(w), pic: "trophy", c: WORLD[w].c, t: g[0], s: WORLD[w].n, ok: S.prog[w] >= n, now: Math.min(n, S.prog[w]), all: n, how: "打赢".concat(WORLD[w].n, "第 ").concat(n, " 关的大魔王") });
    }));
    for (const d of [3, 7, 15, 30, 60, 90]) L.push({ id: "d" + d, pic: "wreath", n: d, c: ["#ffcf5a", "#d9820c"], t: "战斗 ".concat(d, " 天"), s: "", ok: days >= d, now: Math.min(days, d), all: d, how: "一共来玩 ".concat(d, " 天") });
    const f = S.cnt.slice(0, SPECS.length).filter(Boolean).length;
    L.push({ id: "all", pic: "wreath", im: "card.webp", c: ["#ff9ac0", "#c02a78"], t: "全都是朋友", s: "", ok: f >= SPECS.length, now: f, all: SPECS.length, how: "和 ".concat(SPECS.length, " 只怪兽都做朋友") });
    return L;
  },
  // 换标签、离开时，露过面的就不再算新的
  seen() {
    const w = Shelf.tab;
    if (w === "hon") return;
    const L = Save.d.own[w].filter((t) => Shelf.fresh(w, t)).map((t) => Shelf.key(w, t));
    if (L.length) Save.see(L);
  },
  back() {
    Shelf.seen();
    Snd.play("tap");
    const f = Shelf.from;
    if (f === "title") return G.home();
    if (f === "map") return G.map(Shelf.w0 || "zh", G.mapCh);
    G.isles(true);
  },
  /* 左边：称号、件数、离下一级还差几件 */
  side() {
    const n = owned(), r = Rank.of(n), last = r.hi === void 0;
    $("sfr").src = "pic/rank".concat(r.tier, ".webp");
    $("sfn").textContent = Rank.N[r.tier];
    $("sfs").replaceChildren(...[1, 2, 3].map((i) => {
      const s = starSvg();
      if (i <= r.st) s.setAttribute("class", "on");
      return s;
    }));
    $("sfa").textContent = "/ ".concat(ALLN, " 件");
    $("sfp").style.width = (last ? 100 : Math.max(4, (n - r.lo) / (r.hi - r.lo) * 100)) + "%";
    $("sfx").textContent = last ? "最高的称号拿到啦！" : r.k % 3 === 2 ? "再收 ".concat(r.hi - n, " 件，换新战甲！") : "再收 ".concat(r.hi - n, " 件，就升级！");
    const c = $("sfc"), run = G.run, t0 = performance.now();
    if (Shelf.n0 === n) c.textContent = n;
    else {
      const f = () => {
        if (G.run !== run) return;
        const k = clamp((performance.now() - t0) / 700);
        c.textContent = Math.round(n * ease.out(k));
        if (k < 1) setTimeout(f, 30);
      };
      f();
      Shelf.n0 = n;
    }
    return r;
  },
  tabs() {
    const T = [...SUBS.map((w) => [w, WORLD[w].n, "isle_" + w, "".concat(Save.d.own[w].length, "/").concat(ITEMS_(w).length), WORLD[w].c, Save.d.own[w].some((t) => Shelf.fresh(w, t))]), ["hon", "荣誉", "trophy", "", ["#a98bff", "#5a34c8"], ["zh", "en"].some((w) => BOOKS[w].some((_, c) => Book.fresh(w, c)))]];
    $("sft").replaceChildren(...T.map(([k, n, p, c, C, nw]) => {
      const b = el("button", "sf-t" + (k === Shelf.tab ? " on" : ""));
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(k === Shelf.tab));
      shades(b, "--c", C[0]);
      b.style.setProperty("--d", C[1]);
      const x = el("span");
      x.append(el("b", "", n));
      if (c) x.append(el("i", c.length > 6 ? "l" : "", c));
      b.append(picEl(p), x);
      if (nw && k !== Shelf.tab) b.append(el("em", "sf-dot"));
      b.onclick = () => {
        if (k === Shelf.tab) return;
        Snd.init();
        Snd.play("swish", 0.5);
        Shelf.seen();
        Shelf.show(k);
      };
      return b;
    }));
  },
  tile(w, t) {
    const has = Save.d.own[w].includes(t), nw = Shelf.fresh(w, t), i = LVOF[t], b = el("button", "bw " + w + (has ? "" : " no") + (nw ? " sf-n" : ""));
    b._k = t;
    shades(b, "--c", w === "ma" ? "#4a86ff" : tagCol(w, t));
    if (w !== "ma") b.append(picEl(picOf(w, t)));
    else if (has) {
      const p = el("span", "sf-p");
      p.append(isGear(t) ? gearEl(t) : aEl(t));
      b.append(p);
    }
    const e = el("b", "", has ? showT(t) : "？");
    if (has && w === "ma" && twoL(t)) {
      e.className = "l6";
      e.replaceChildren(...twoL(t).map((x) => el("span", "", x)));
    } else if (has && w === "ma") {
      const n = showT(t).length + (kind(t) === "buy" ? 1 : 0);
      e.className = "one " + (kind(t) === "shp" ? n > 2 ? "n6" : "n5" : "n" + Math.min(8, n));
    }
    b.append(e);
    if (has) {
      const s = Learn.star(t), st = el("span", "bs3");
      for (let k = 0; k < 3; k++) {
        const q = starSvg();
        if (k < s) q.setAttribute("class", "on");
        st.append(q);
      }
      b.append(st);
      if (nw) b.append(el("em", "sf-new", "新"));
    } else b.append(el("small", "", "第 ".concat(i + 1, " 关")));
    b.setAttribute("aria-label", has ? showT(t) : "还没拿到，在第 ".concat(i + 1, " 关"));
    b.onclick = () => {
      Snd.init();
      has ? Shelf.open(w, t) : Shelf.lock(w, t);
    };
    return b;
  },
  // 数的图有大有小，都缩放到格子里放得下
  fit(box) {
    const L = [...box.querySelectorAll(".sf-p")].map((p) => {
      const e = p.firstElementChild, h = e.getBoundingClientRect(), r = p.getBoundingClientRect();
      return [e, h.width && Math.min(1.5, r.width / h.width, r.height / h.height)];
    });
    for (const [e, k] of L) if (k) e.style.transform = "translate(-50%,-50%) scale(".concat(k.toFixed(3), ")");
  },
  show(k, at) {
    Shelf.tab = k;
    G.sub = k === "hon" ? "zh" : k;
    Shelf.shut();
    Shelf.tabs();
    const box = $("bgl");
    box.className = k;
    box.scrollTop = 0;
    if (k === "hon") return Shelf.honour(box);
    const out = [], own = Save.d.own[k], run = G.run;
    let to = null;
    for (let c = 0; c < NCP; c++) {
      const A = chIt(k, c), n = A.filter((t) => own.includes(t)).length, h = el("h3", "sf-h");
      h.append(el("b", "", "".concat(c + 1, "　").concat(WORLD[k].ch[c])), el("i", n === A.length ? "ok" : "", n === A.length ? "收齐啦" : "".concat(n, "/").concat(A.length)));
      const g = el("div", "bgr");
      for (const t of A) {
        const b = Shelf.tile(k, t);
        if (t === at || !at && !to && Shelf.fresh(k, t)) to = b;
        g.append(b);
      }
      out.push(h, g);
    }
    box.replaceChildren(...out);
    if (k === "ma") Shelf.fit(box);
    if (to) requestAnimationFrame(() => {
      if (G.run === run) box.scrollTop = Math.max(0, to.offsetTop - box.clientHeight / 2 + to.offsetHeight / 2);
    });
  },
  honour(box) {
    const S = Save.d, sec = (n, c, ...L) => {
      const h = el("h3", "sf-h");
      h.append(el("b", "", n), el("i", "", c));
      const g = el("div", "bgr sf-w");
      g.append(...L);
      return [h, g];
    }, M = Shelf.medals();
    const sup = SUPL.map(([v, p, t, c]) => {
      const has = S.sup.includes(v), b = el("button", "bw sp" + (has ? "" : " no"));
      shades(b, "--c", c);
      b.append(picEl(p), el("b", "", has ? t : "？"));
      if (!has) b.append(el("small", "", "打败大王"));
      b.onclick = () => {
        Snd.init();
        has ? Shelf.open("sup", v) : Shelf.plain(picEl(p), "超级绝招", "打败每座岛前三章的大王，就能学会。", 1);
      };
      return b;
    });
    const pal = SPECS.map((k) => {
      const s = SPEC[k], n = S.cnt[s.id], b = el("button", "bw sf-m" + (n ? "" : " no")), im = el("img");
      im.src = "card".concat(s.id ? s.id + 1 : "", ".webp");
      im.alt = "";
      shades(b, "--c", "#8a5cf0");
      b.append(im, el("b", "", n ? s.short : "？"));
      if (n) b.append(el("i", "sf-x", "×" + n));
      b.onclick = () => {
        Snd.init();
        n ? Shelf.open("mon", k) : Shelf.plain(el("img"), "还没见过它", "它在".concat(WORLD[firstOf(k)[0]].n, "。玩到第 ").concat(firstOf(k)[1] + 1, " 关，就能见到它。"), 1, im.src);
      };
      return b;
    });
    const med = M.map((m) => {
      const b = el("button", "bw sf-md" + (m.ok ? "" : " no"));
      shades(b, "--c", m.c[0]);
      b.append(picEl(m.pic));
      if (m.im) {
        const x = el("img", "sf-in");
        x.src = m.im;
        x.alt = "";
        b.append(x);
      }
      if (m.n) b.append(el("u", "", String(m.n)));
      b.append(el("b", "", m.t));
      if (m.s) b.append(el("small", "", m.s));
      b.onclick = () => {
        Snd.init();
        Shelf.plain(b.firstChild.cloneNode(), m.t + (m.s ? " · " + m.s : ""), m.ok ? "".concat(m.how, "，奖章拿到啦！") : "".concat(m.how, "就能拿到。现在 ").concat(m.now, " / ").concat(m.all, "。"), !m.ok);
      };
      return b;
    });
    const mvs = Moves.get(), mv = SPECS.map((k) => {
      const n = mvs[k] || 0, b = el("button", "bw sf-m sf-v" + (n ? "" : " no")), im = el("img");
      im.src = Pet.face(k);
      im.alt = "";
      shades(b, "--c", "#7a4af0");
      b.append(im, el("b", "", n ? MOVE[k][0] : "？"));
      if (n > 1) b.append(el("i", "sf-x", "×" + n));
      b.onclick = () => {
        Snd.init();
        if (n) return Shelf.open("mv", k);
        const at = Moves.at(k);
        Shelf.plain(el("img"), "还没学会的绝招", at ? "打赢".concat(WORLD[at[0]].n, "第 ").concat(at[1] + 1, " 关的大魔王，就能学会。") : "", 1, im.src);
      };
      return b;
    });
    const now = Rank.of(owned()).tier, su = Rank.N.map((t, k) => {
      const has = k <= now, b = el("button", "bw sf-m sf-s" + (has ? "" : " no"));
      shades(b, "--c", "#ff9a3c");
      b.append(Suit.im(el("img"), "face", k), el("b", "", has ? t : "".concat(Rank.T[k * 3], " 件")));
      b.onclick = () => {
        Snd.init();
        Suit.card(k, has);
      };
      return b;
    });
    box.replaceChildren(...sec("战甲", "".concat(now + 1, "/").concat(Rank.N.length), ...su), ...sec("超级绝招", "".concat(S.sup.length, "/3"), ...sup), ...sec("打赢大魔王学会的绝招", "".concat(Object.keys(mvs).length, "/").concat(MV_N), ...mv.filter((_, i) => KINGS.has(SPECS[i]))), ...sec("怪兽朋友", "".concat(S.cnt.slice(0, SPECS.length).filter(Boolean).length, "/").concat(SPECS.length), ...pal), ...["zh", "en"].flatMap((w) => sec(w === "zh" ? "汉字小书" : "英语小书", "读完 ".concat(BOOKS[w].filter((_, c) => Book.n(w, c)).length, "/").concat(BOOKS[w].length), ...Book.shelf(w, box))), ...sec("奖章", "".concat(M.filter((m) => m.ok).length, "/").concat(M.length), ...med));
  },
  shut() {
    const d = $("sfd");
    d.hidden = true;
    d.replaceChildren();
    Hand.off();
  },
  /* 点开一样：大图、大字，马上念出来 */
  sheet(cls, ...L) {
    const d = $("sfd"), c = el("div", "sf-c " + cls), x = el("button", "sf-q");
    x.setAttribute("aria-label", "关上");
    x.append(icon("i-x"));
    x.onclick = () => {
      Snd.play("tap");
      Voice.stop();
      Shelf.shut();
    };
    c.append(x, ...L);
    d.replaceChildren(c);
    d.hidden = false;
    d.onclick = (v) => {
      if (v.target === d) x.onclick();
    };
    Snd.play("magic", 0.5, 1.3);
    return c;
  },
  plain(im, t, s, no, src) {
    if (src) im.src = src;
    im.alt = "";
    const a = el("div", "sf-a" + (no ? " no" : "")), b = el("div", "sf-b");
    a.append(im);
    b.append(el("h2", "", t), el("p", "", s));
    Shelf.sheet("", a, b);
  },
  btn(cls, ic, t, f) {
    const b = el("button", "bt " + cls);
    b.append(icon(ic), el("b", "", t));
    b.onclick = f;
    return b;
  },
  open(w, t) {
    var _a;
    const run = G.run, a = el("div", "sf-a"), b = el("div", "sf-b"), r = el("div", "sf-r");
    let line, c = "#8a5cf0";
    if (w === "mv") {
      const im = el("img");
      im.src = Pet.face(t);
      im.alt = "";
      a.append(im);
      a.classList.add("sf-big");
      const lv = Moves.get()[t] || 1;
      b.append(el("h2", "", MOVE[t][0]), el("p", "", "打赢".concat(SPEC[t].name.split("·")[0], "大魔王学会的。").concat(lv > 1 ? "已经升级，能连着打两次！" : "最后一击可以用它。")));
      line = "fm_" + t;
      c = "#7a4af0";
    } else if (w === "sup") {
      const s = SUPL.find((x) => x[0] === t);
      c = s[3];
      a.append(picEl(s[1]));
      b.append(el("h2", "", s[2]), el("p", "", "决战的最后一击，可以用它。"));
      line = "f_" + t + "2";
    } else if (w === "mon") {
      const s = SPEC[t], n = Save.d.cnt[s.id], im = el("img");
      im.src = "card".concat(s.id ? s.id + 1 : "", ".webp");
      im.alt = "";
      a.append(im);
      a.classList.add("sf-big");
      const st = el("div", "cst"), l = Pet.lv(t);
      for (let k = 0; k < 3; k++) {
        const q2 = starSvg();
        if (k < l) q2.setAttribute("class", "on");
        st.append(q2);
      }
      b.append(el("h2", "", s.name), el("p", "", CARDTX[t]), st, el("p", "sf-k", "吃过 ".concat(Pet.fed(t), " 顿，").concat(Pet.left(t) ? "再吃 ".concat(Pet.left(t), " 顿就长大") : "已经长到最大")));
    } else {
      c = w === "ma" ? "#4a86ff" : tagCol(w, t);
      if (w !== "ma") a.append(picEl(picOf(w, t)));
      else if (!isN(t)) a.append(aEl(t));
      else {
        const p = el("span", "sf-p");
        p.append(donePic(t));
        a.append(gearEl(t), p);
        a.classList.add("gr");
      }
      const z = el("div", "sf-z " + w), s = w === "ma" ? kind(t) === "num" || !isN(t) ? showT(t) : showT(t).includes("?") ? showT(t).replace("?", valT(t)) : kind(t) === "buy" ? showT(t).replace("元", "=".concat(valT(t), "元")) : "".concat(showT(t), "=").concat(valT(t)) : t;
      z.textContent = s;
      if (s.length > 6) z.classList.add("l");
      b.append(z);
      if (w === "zh") b.append(el("p", "", ZH[t][2]));
      const st = el("div", "cst"), n = Learn.star(t);
      for (let k = 0; k < 3; k++) {
        const q2 = starSvg();
        if (k < n) q2.setAttribute("class", "on");
        st.append(q2);
      }
      b.append(st);
      line = w === "zh" ? "r" + t : w === "en" ? named("en", t) : nm(w, t);
      if (Shelf.fresh(w, t)) {
        Save.see([Shelf.key(w, t)]);
        const q2 = [...$("bgl").querySelectorAll(".bw")].find((x) => x._k === t);
        if (q2) {
          q2.classList.remove("sf-n");
          (_a = q2.querySelector(".sf-new")) == null ? void 0 : _a.remove();
        }
      }
    }
    const read = async () => {
      Voice.stop();
      if (w === "mon") {
        Snd.play(SPEC[t].voice + "_joy", 1.1);
        return;
      }
      await Voice.say(line, { show: false });
      if (CRY[t] && w !== "sup" && w !== "mv" && G.run === run && !$("sfd").hidden && !Voice.on) Snd.play(CRY[t][0], 1);
    };
    r.append(Shelf.btn("b", "i-say", w === "mon" ? "听它叫" : "听一听", read));
    if (w !== "mon") r.append(Shelf.btn("", "i-fist", "试招", () => Shelf.go(w, t)));
    else {
      const to = [Shelf.w0, ...SUBS].find((x) => SUBS.includes(x) && Pet.can(x) && !Pet.ate(t, x));
      if (to) r.append(Shelf.btn("", "i-heart", "喂它", () => {
        Snd.play("ok", 0.7);
        G.mapCh = void 0;
        G.pet(to, t);
      }));
    }
    b.append(r);
    const q = Shelf.sheet("", a, b);
    shades(q, "--c", c);
    if (w === "ma") Shelf.fit(a);
    a.onclick = read;
    read();
  },
  lock(w, t) {
    const i = LVOF[t], can = i < openTo(w), done = Save.d.prog[w] > i, a = el("div", "sf-a no"), b = el("div", "sf-b");
    a.append(w !== "ma" ? picEl(picOf(w, t)) : picEl("lock"));
    b.append(el("h2", "", "还没拿到"), el("p", "", done ? "再玩一次第 ".concat(i + 1, " 关，就能选它。") : "过了第 ".concat(i + 1, " 关，就能选它。")));
    if (can) {
      const r = el("div", "sf-r");
      r.append(Shelf.btn("", "i-next", "去第 ".concat(i + 1, " 关"), () => {
        Shelf.seen();
        Snd.play("ok", 0.8);
        G.play(level(w, i));
      }));
      b.append(r);
    }
    Shelf.sheet("", a, b);
    Voice.say((done ? "sh_a" : "sh_l") + (i < 90 ? i + 1 : "x"), { show: false });
  },
  /* 试招：叫一只怪兽朋友来当陪练，当场放一遍 */
  async go(w, t) {
    Shelf.seen();
    Voice.stop();
    Snd.init();
    G.clean();
    G.phase = "try";
    page("none");
    const r = G.run, end = () => G.run !== r, q = $("sfq"), S_ = w === "sup" || w === "mv", sub = S_ ? "zh" : w;
    G.sub = sub;
    Shelf.last = [w, t];
    q.hidden = true;
    const need = [Xf.get(sub), S_ ? true : Pic.need(w, [t])], F = SPECS.filter((k2) => Mons.ok[k2]), P = F.filter((k2) => Save.d.cnt[SPEC[k2].id] && !(w === "mv" && k2 === t)), k = pick(P.length ? P : F.length ? F : [SPECS.find((k2) => Save.d.cnt[SPEC[k2].id]) || "wala"]), rg = S_ ? 0 : LVOF[t] / 15 | 0;
    need.push(W.need(placeOf(k, rg)), Mons.get(k), Snd.grp("sup"));
    $("busy").textContent = "准备中…";
    $("busy").hidden = false;
    await Promise.all(need);
    if (end()) return;
    $("busy").hidden = true;
    G.use(k, rg);
    const h = G.hero, m = G.mon;
    W.resetSigns();
    W.waves.forEach((v, i) => {
      v[2] = i === 6 ? 60 : -5;
      v[4] = void 0;
    });
    G.night = E.env.night = W.baseNight;
    G.pow = E.env.pow = 0.9;
    h.vis = true;
    h.scarfOn = true;
    h.pos = [HX, 0, 0];
    h.ry = 0.86;
    h.ready = 1;
    h.scale = 1;
    h.ft = { open: 1, smile: 0, angry: 0.3, look: 0 };
    m.vis = true;
    m.reset();
    m.pos = [MX, 0, 0];
    UI.white(0.7, 0.4);
    Snd.music(songOf({ mon: k, rg }));
    Cam.to(WIDE, 0);
    await G.wait(0.5);
    if (end()) return;
    if (S_) {
      await (w === "mv" ? FIN.mv(t) : FIN[t]());
      if (end()) return;
      UI.bars(false);
    } else {
      await fireW(w, t);
      if (end()) return;
      m.vis = true;
      Snd.play("ko", 0.8);
      hurt({ big: 1 });
      FX.stars(m.sp.belly(m), 18, { v: 6 });
      await G.wait(0.9);
      if (end()) return;
      Cam.to(WIDE, 0.6);
      h.play(HA.cheer);
      m.say("joy", 0.7);
    }
    await G.wait(0.7);
    if (end()) return;
    q.hidden = false;
  }
};
G.bag = (tab, from) => {
  if (from) {
    Shelf.from = from;
    Shelf.w0 = tab;
  }
  const back = !from;
  G.clean();
  G.phase = "bag";
  document.body.classList.remove("ti");
  page("bag");
  if (!back) Shelf.n0 = -1;
  const t = back ? Shelf.last : null;
  Snd.music("title");
  const k = tab === "sup" || tab === "mon" || tab === "mv" ? "hon" : tab || SUBS.slice().sort((a, b) => Save.d.own[b].length - Save.d.own[a].length)[0];
  const m0 = SPECS.find((s) => Mons.ok[s]);
  G.use(m0);
  W.theme("dusk");
  G.mon.vis = false;
  G.night = E.env.night = 0.16;
  G.pow = E.env.pow = 0.85;
  const h = G.hero;
  h.vis = true;
  h.scarfOn = true;
  h.wind = 1.4;
  h.pos = [0, 0, 0];
  h.ry = 0.3;
  h.ready = 1;
  h.ft = { open: 1, smile: 0, angry: 0.2, look: 0 };
  h.play(HA.hero, { hold: true });
  Shelf.cam();
  Shelf.show(k, t && t[1]);
  const r = Shelf.side(), up = !Save.d.look.includes("rk" + r.k) && r.k > 0;
  Suit.sync();
  if (!back && !up) Voice.say(owned() ? "sh_o" : "sh_no", { show: false });
  if (up) {
    const run = G.run, t1 = r.tier && !Save.d.look.some((x) => /^rk\d/.test(x) && (+x.slice(2) / 3 | 0) === r.tier);
    Save.see(["rk" + r.k]);
    setTimeout(() => {
      if (G.run !== run) return;
      $("sfl").classList.remove("up");
      void $("sfl").offsetWidth;
      $("sfl").classList.add("up");
      Snd.play("yay", 0.9);
      Snd.play("ok", 0.8, 1.2);
      h.play(HA.cheer).then(() => {
        if (G.run === run) h.play(HA.hero, { hold: true });
      });
      FX.stars([0, 2.2, 0.8], 26, { v: 6 });
      FX.confetti(40);
      FX.ground(0, 0, [1, 0.8, 0.4], 6, 0.9, 2);
      if (t1 || r.tier === 0) Voice.say("sh_r" + r.tier, { show: false });
    }, 500);
  }
};
Shelf.cam = () => {
  const p = E.asp < 1, t = Rank.of(owned()).tier ? 1 : 0;
  Cam.to(p ? { eye: [0, 1.5, 13.5], tgt: [0, 1.7 + 0.15 * t, 0], fov: 0.5 + 0.04 * t, sx: 0.44, shift: 0.52 } : { eye: [0, 1.5, 13.8], tgt: [0, 1.9 + 0.28 * t, 0], fov: 0.54 + 0.05 * t, sx: -0.62, shift: 0.08 }, 0);
};
