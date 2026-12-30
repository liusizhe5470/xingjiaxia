"use strict";
const SKYS = ["sky_day", "sky", "sky_lava"], SKYR = [0, "sky_farm", "sky_sea", "sky_jungle", "sky_candy", "sky_space", "sky_ice", "sky_toy", "sky_cloud"], skyOf = (ch) => (SKYR[ch / 3 | 0] || SKYS[ch]) + ".webp", PAGES = ["isle", "map", "bag", "loot", "card", "rest", "pet", "tale", "book"];
const page = (id) => {
  PAGES.forEach((k) => {
    $(k).hidden = k !== id;
  });
  if (id !== "loot") $("lot").innerHTML = "";
  $("title").classList.toggle("off", id !== "title");
  G.cover = id === "title" || id === "isle" || id === "map" || id === "rest" || id === "tale" || id === "book";
  id === "title" ? Title.show() : Title.hide();
};
const openTo = (w) => Save.d.set.all ? NLV : Math.min(NLV, Save.d.prog[w] + 1);
const learned = (w) => [...new Set(WORLD[w].it.slice(0, Save.d.prog[w]).flat())];
const daily = (w) => {
  const A = learned(w), now = Day.now(), have = metOf(w, Save.d.prog[w]), sc = (t) => {
    const m = Learn.mem[t];
    return (m ? m.bad * 2 - Math.min(6, m.streak) * 0.35 + (m.d ? Math.min(2, (now - m.d) * 0.5) : 0) : 0.5) + Math.random() * 0.8;
  };
  const it = apart(w, A.map((t) => [sc(t), t]).sort((a, b) => b[0] - a[0]).map((x) => x[1])).slice(0, 3);
  const M = shuffle(have), mon = M.find((k) => w === "ma" || it.some((t) => WEAK[k].includes(tagOf(w, t)))) || M[0];
  {
    const cp = Math.min(NCP - 1, Math.max(0, Save.d.prog[w] - 1) / 5 | 0);
    return { w, i: -1, cp, rg: cp / 3 | 0, ch: Math.min(2, cp), tp: "day", rev: false, daily: true, it, mon };
  }
};
G.isles = (quiet) => {
  G.clean();
  G.phase = "isle";
  G.sub = null;
  document.body.classList.remove("ti");
  page("isle");
  const box = $("isl");
  box.innerHTML = "";
  SUBS.forEach((w, i) => {
    const n = Save.d.prog[w], b = el("button", "is i-" + w), im = picEl("isle_" + w), p = el("span", "ipl"), bar = el("span", "ibr"), f = el("i");
    f.style.width = n / NLV * 100 + "%";
    bar.append(f);
    p.append(el("b", "", WORLD[w].n), bar, el("small", "", "".concat(n, " / ").concat(NLV, " 关")));
    b.append(im, p);
    b.style.animationDelay = i * 0.1 + "s";
    b.onclick = () => {
      if (G.phase !== "isle") return;
      G.phase = "go";
      Snd.init();
      Snd.play("ok", 0.8);
      b.classList.add("go");
      Voice.say(w, { show: false });
      Xf.get(w);
      setTimeout(() => G.map(w, void 0, 1), 420);
    };
    box.append(b);
  });
  bagN($("ibag"));
  Snd.music("title");
  if (!quiet) Voice.say("isle", { show: false });
};
const bagN = (b) => {
  b.querySelector("i").textContent = owned();
  const n = Shelf.news(), d = b.querySelector(".sf-dot");
  if (n && !d) b.append(el("em", "sf-dot"));
  else if (!n && d) d.remove();
};
const NP = [[[11, 71], [30, 51], [50, 72], [70, 51], [89, 69]], [[27, 82], [70, 69], [30, 54], [70, 40], [40, 25]]];
const DECO = [
  [],
  [["barn", 7, 84, 20], ["tree", 95, 78, 20], ["sunflower", 88, 92, 13], ["tractor", 19, 95, 12], ["wheat", 97, 95, 12], ["tree", 3, 30, 14]],
  [["coral", 6, 86, 18], ["weed", 95, 78, 22], ["octo", 90, 93, 13], ["shell", 18, 96, 9], ["turtle", 5, 34, 12], ["tropic", 96, 30, 9]],
  [["volcano", 7, 84, 20], ["palm", 95, 77, 20], ["sauro", 88, 92, 15], ["fern", 19, 95, 12], ["mush", 97, 95, 9], ["parrot", 4, 32, 11]],
  [["castle", 7, 83, 20], ["icecream", 95, 79, 16], ["donut", 88, 93, 12], ["cupcake", 19, 95, 12], ["candy", 97, 95, 9], ["lolly", 4, 32, 13]],
  [["rocket", 7, 82, 19], ["ufo", 95, 77, 16], ["earth", 88, 92, 14], ["sat", 19, 94, 13], ["gem", 97, 95, 9], ["ringed", 4, 32, 14]],
  [["igloo", 7, 85, 21], ["pine", 95, 77, 21], ["penguin", 88, 92, 14], ["snowm", 19, 94, 14], ["icecube", 97, 95, 9], ["snowfl", 4, 32, 11]],
  [["ttrain", 7, 86, 20], ["blocks", 95, 79, 18], ["tbear", 88, 92, 15], ["yoyo", 19, 95, 10], ["dice", 97, 95, 8], ["kite", 4, 30, 14]],
  [["chouse", 7, 84, 21], ["rainbow", 95, 80, 19], ["csheep", 88, 93, 15], ["cloud", 19, 95, 13], ["cloud", 98, 95, 10], ["airballoon", 4, 30, 15]]
];
G.map = (w, ch, kv) => {
  G.clean(kv);
  G.phase = "map";
  G.sub = w;
  document.body.classList.remove("ti");
  page("map");
  const o = openTo(w), now = Math.min(NLV - 1, Save.d.prog[w]), at = now / 5 | 0;
  ch = clamp(ch != null ? ch : at, 0, NCP - 1);
  G.mapCh = ch;
  const box = $("nds"), P = NP[E.asp < 1 ? 1 : 0], rg = ch / 3 | 0, e = w === "en";
  $("map").style.setProperty("--sky", "url(".concat(skyOf(ch), ")"));
  $("map").className = "full m" + ch + " r" + rg;
  $("mt").textContent = WORLD[w].ch[ch];
  $("mrg").textContent = (termOf(ch) ? "第 ".concat(termOf(ch) + 1, " 期 · ") : "") + REGION[rg][0];
  $("mprev").disabled = ch === 0;
  $("mnext").disabled = ch === NCP - 1;
  bagN($("mbag"));
  $("mrev").hidden = learned(w).length < 3;
  Pet.btn($("mpet"), w);
  Pet.tell(w);
  Book.btn(w, ch);
  {
    const dc = $("mdc");
    dc.replaceChildren(...DECO[rg].map(([n, x, y, z], i) => {
      const m = picEl("d_" + n);
      m.style.cssText = "left:".concat(x, "%;top:").concat(y, "%;width:calc(").concat(z, "*var(--u));animation-delay:").concat(-i * 0.7, "s");
      return m;
    }));
    const cd = $("mcp");
    cd.replaceChildren(...Array.from({ length: TCP }, (_, n) => {
      const i = termOf(ch) * TCP + n, d2 = el("button", "cpd r" + (i / 3 | 0) + (i === ch ? " on" : "") + (i * 5 >= o ? " lk" : "") + (Save.d.prog[w] >= i * 5 + 5 ? " ok" : ""), String(i + 1));
      d2.setAttribute("aria-label", "第 ".concat(i + 1, " 章"));
      d2.onclick = () => {
        if (G.phase !== "map" || i === ch) return;
        Snd.play("swish", 0.5);
        G.map(w, i);
      };
      return d2;
    }));
  }
  box.innerHTML = "";
  const S = document.createElementNS(SVG, "svg");
  S.setAttribute("viewBox", "0 0 100 100");
  S.setAttribute("preserveAspectRatio", "none");
  let d = "";
  P.forEach(([x, y], i) => {
    if (!i) {
      d = "M".concat(x, " ").concat(y);
      return;
    }
    const [a, b] = P[i - 1];
    d += E.asp < 1 ? " C".concat(a, " ").concat(b - 8, " ").concat(x, " ").concat(y + 8, " ").concat(x, " ").concat(y) : " C".concat(a + 9, " ").concat(b, " ").concat(x - 9, " ").concat(y, " ").concat(x, " ").concat(y);
  });
  for (const c of ["pa1", "pa2"]) {
    const p = document.createElementNS(SVG, "path");
    p.setAttribute("d", d);
    p.setAttribute("class", c);
    p.setAttribute("vector-effect", "non-scaling-stroke");
    S.append(p);
  }
  box.append(S);
  P.forEach(([x, y], j) => {
    const i = ch * 5 + j, L = i === now ? Tmr.swap(level(w, i), 1) : level(w, i), bo = i === Gear.boss(w), lk = i >= o && !bo, b = el("button", "nd" + (lk ? " lk" : "") + (i === now && !lk ? " nw" : "") + (L.rev ? " bs" : "") + (Fight.big(L) ? " kg" : "") + (bo ? " nw early" : ""));
    b.style.left = x + "%";
    b.style.top = y + "%";
    b.style.setProperty("--j", j * 0.07 + "s");
    const top = el("span", "nt");
    b.append(picEl("isle_n", "ni"), top);
    if (L.rev) {
      const im = L.tmr ? Tmr.pic(13, 13) : monPic(L, "nm2");
      if (L.tmr) im.classList.add("in");
      top.append(im);
      if (!Fight.big(L) && !L.chief) top.append(picEl("crown", "ncr"));
    } else if (L.tp === "mix") top.append(picEl("d_puzzle", "nbig"));
    else if (L.tp === "sent") top.append(picEl(w === "ma" ? "d_target" : "d_loco", "nbig"));
    else if (w === "ma" && !isN(L.it[0])) L.it.forEach((t) => top.append(aEl(t)));
    else if (w === "ma") {
      const Q = L.it.map(shortT), one = Q.some((q) => q.length > 3 || q.includes("?"));
      for (const q of one ? [Q[1]] : Q) top.append(el("b", "nux" + (one ? " xs" : q.length > 2 ? " s" : " m"), q));
    } else L.it.forEach((t) => top.append(picEl(picOf(w, t), "np")));
    const lab = el("span", "nl", L.rev ? Fight.big(L) ? "大魔王" : "小头目" : L.tp === "mix" ? { zh: "组词", en: "拼单词", ma: "混合练习" }[w] : L.tp === "sent" ? { zh: "连句子", en: "连句子", ma: "挑战" }[w] : w === "ma" ? "第 " + (i + 1) + " 关" : L.it.join(" "));
    if (e && !/[一-龥]/.test(lab.textContent)) lab.classList.add("lt");
    if (e && lab.textContent.length > 14) lab.classList.add("l2");
    b.append(lab);
    const st = el("span", "nst"), n = Save.d.star[w][i] || 0;
    if (n) {
      for (let k = 0; k < 3; k++) {
        const s = starSvg();
        if (k < n) s.setAttribute("class", "on");
        st.append(s);
      }
      b.append(st);
    }
    if (lk) b.append(picEl("lock", "nlk"));
    if (L.tmr && !lk && !L.rev) {
      b.classList.add("tm");
      b.append(Tmr.pic(7.8, 8.6));
    }
    if (i === now && !lk) {
      const f = el("img", "nh");
      Suit.im(f, "face");
      f.alt = "";
      b.append(f);
    }
    b.setAttribute("aria-label", "第 ".concat(i + 1, " 关").concat(lk ? "，还没解锁" : ""));
    b.onclick = () => {
      if (G.phase !== "map") return;
      Snd.init();
      if (lk) {
        Snd.play("clank", 0.7, 1.3);
        b.classList.remove("no");
        void b.offsetWidth;
        b.classList.add("no");
        return;
      }
      G.phase = "go";
      Snd.play("ok", 0.8);
      b.classList.add("go");
      setTimeout(() => G.play(L), 380);
    };
    box.append(b);
  });
  const nx = Tmr.swap(level(w, now), 1);
  Snd.music("title");
  if (!window.APK) {
    Ahead.run(Ahead.level(nx, 1));
    return;
  }
  Snd.need(songOf(nx));
  Xf.get(w).then(() => Mons.get(nx.mon));
  Pack.take(Pack.of(w, chIt(w, ch)));
  if (PLACE[rg]) Pic.need(w, chIt(w, ch));
  W.warm(placeOf(nx.mon, rg));
};
const flyIn = async (b, r) => {
  const a = b.getBoundingClientRect(), g = $("lbag"), z = g.getBoundingClientRect();
  b.classList.add("sf-f");
  void b.offsetWidth;
  b.style.scale = 1;
  b.style.transform = "translate(".concat(z.left + z.width * 0.2 - a.left - a.width / 2, "px,").concat(z.top + z.height / 2 - a.top - a.height / 2, "px) scale(.16)");
  Snd.play("fly", 0.7, 1.3);
  await pause(0.75);
  if (G.run !== r) return;
  b.style.visibility = "hidden";
  g.classList.remove("hop");
  void g.offsetWidth;
  g.classList.add("hop");
  bagN(g);
  Snd.play("tick", 1, 1.6);
  Snd.play("ok", 0.5, 1.4);
};
G.loot = async (L, gift) => {
  const w = L.w, S = Save.d, own = S.own[w], old = L.cp < 3 && !L.daily, f = ["star", "wind", "pals"][L.ch], sup = L.rev && old && !S.sup.includes(f), miss_ = (A) => A.filter((t) => !own.includes(t));
  let av = L.rev && old ? [] : miss_(L.it);
  if (!old && !av.length) av = miss_(L.daily ? learned(w) : chIt(w, L.cp));
  av = shuffle(av).slice(0, 3);
  if (!sup && !av.length && !gift) return null;
  const r = G.run;
  G.phase = "loot";
  page("loot");
  bagN($("lbag"));
  Suit.ahead();
  const box = $("lot"), ch = $("chest"), hd = $("loth");
  box.innerHTML = "";
  ch.className = "";
  ch.src = "pic/chest.webp";
  ch.classList.toggle("kg", !!gift);
  hd.textContent = gift ? "大魔王的宝箱！点一点，打开它！" : "点一点，打开宝箱！";
  Snd.play("up", 0.7);
  const t0 = setTimeout(() => {
    if (G.run === r) Hand.at(ch);
  }, 2500);
  await waitTap([ch]);
  clearTimeout(t0);
  Hand.off();
  if (G.run !== r) return new Promise(() => {
  });
  ch.src = "pic/chest2.webp";
  ch.className = "op";
  Snd.play("clank", 0.8, 0.8);
  Snd.play("magic", 1);
  await pause(0.45);
  if (G.run !== r) return new Promise(() => {
  });
  if (gift) {
    await Gift.show(gift, r);
    if (G.run !== r) return new Promise(() => {
    });
    if (!sup && !av.length) return null;
  }
  let got;
  if (sup) {
    Save.gainSup(f);
    const [v, p, t, c] = [["star", "star", "流星拳", 0], ["wind", "wind", "龙卷风", 1], ["pals", "whistle", "大冲锋", 2]][L.ch], b = el("div", "fin f" + c);
    b.append(picEl(p), el("b", "", t));
    box.append(b);
    hd.textContent = "学会了超级绝招！";
    Snd.play("yay", 0.9);
    say(["got", "f_" + f + "2"], { show: false });
    got = t;
    await pause(1.7);
    if (G.run === r) await flyIn(b, r);
    await pause(0.5);
  } else {
    const C = av.map((t, i) => {
      const b2 = weaponEl(w, t, { pic: w !== "ma", gear: 1 });
      b2.style.animationDelay = i * 0.1 + "s";
      return b2;
    });
    box.append(...C);
    hd.textContent = "挑一样新武器带走！";
    say("got", { show: false });
    const t1 = setTimeout(() => {
      if (G.run === r) Hand.at(pick(C));
    }, 9e3), b = await waitTap(C);
    clearTimeout(t1);
    Hand.off();
    if (G.run !== r) return new Promise(() => {
    });
    got = b._v;
    Save.gain(w, got);
    C.forEach((x) => x.classList.add(x === b ? "win" : "gone"));
    Snd.play("yay", 0.9);
    Snd.play("ok", 0.8);
    say(w === "zh" ? "w" + got : w === "en" ? "n_" + got : "A" + got, { show: false });
    await pause(w === "en" ? 2.1 : 1.1);
    if (G.run === r) await flyIn(b, r);
    await pause(0.6);
  }
  if (G.run !== r) return new Promise(() => {
  });
  return got;
};
const CARDTX = { wala: "嘴巴最大。以前乱吃招牌上的字，现在改吃苹果了。", dong: "最怕热。以前到处吹冷风，现在天天请大家吃冰棍。", hong: "脾气最急。以前头顶冒火，现在头顶开满了花。", bobo: "会飞，也会吐泡泡。以前爱喷墨汁，现在给大家吹泡泡。" };
G.reward = async (L, miss) => {
  const key = L.mon, s = SPEC[key], S = Save.d, w = L.w, st = miss <= 2 ? 3 : miss <= 6 ? 2 : 1, c0 = City.chap(w);
  const k0 = Fight.kings(), h0 = Fight.cap();
  if (!L.daily) Save.pass(w, L.i, st);
  Play.flush();
  const gift = Gift.of(L, k0, h0), got = await G.loot(L, gift), c1 = City.chap(w);
  if (Suit.due()) await Suit.show();
  if (c1 > c0) {
    await (c1 > TCP * 2 ? Arc.back(w, Math.max(0, c0 - TCP * 2), c1 - TCP * 2, key) : c1 > TCP ? Sky9.back(w, Math.max(0, c0 - TCP), c1 - TCP, key) : Tale.back(w, c0, c1, key));
    if (BOOKS[w] && BOOKS[w][c1 - 1] && !Book.n(w, c1 - 1) && !Eye.over()) {
      await Book.open(w, c1 - 1, { gift: 1 });
      Book.after(key, L);
    }
  }
  Cloud.touch(2500);
  G.phase = "card";
  page("card");
  const n = S.cnt[s.id];
  $("cnm").textContent = s.name;
  $("ctx").textContent = CARDTX[key];
  Tint.put($("cimg"), "card" + (s.id ? s.id + 1 : "") + ".webp", L.hue);
  const c = $("cno");
  c.innerHTML = "";
  for (let i = 0; i < Math.min(5, n); i++) c.append(starSvg());
  $("ch2").textContent = L.daily ? "复习完啦！" : "第 ".concat(L.i + 1, " 关，过关啦！");
  const sb = $("cst");
  sb.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const e = starSvg();
    if (i < st) e.setAttribute("class", "on");
    e.style.animationDelay = 0.3 + i * 0.25 + "s";
    sb.append(e);
  }
  const p = $("chips");
  p.innerHTML = "";
  const seen = [...new Set((!L.rev ? L.it : w === "ma" ? G.log.flatMap((l) => l.q || []) : G.log.map((l) => l.t)).map(String))].filter((t) => w !== "en" || EN[t] || READS.includes(t) || / /.test(t)).slice(0, 12);
  for (const t of seen) p.append(el("span", (w === "zh" ? "z" : "") + (t === String(got) ? " new" : ""), showT(t)));
  $("ccnt").textContent = got ? "新武器：".concat(w === "ma" && isGear(got) ? ammoN(got) : showT(got)) : s.king ? n > 1 ? "第 ".concat(n, " 次打败").concat(s.short) : "打败了大魔王".concat(s.short) : n > 1 ? "第 ".concat(n, " 次和").concat(s.short, "做朋友") : "认识了新朋友".concat(s.short);
  const last = !L.daily && L.i >= NLV - 1;
  $("again").hidden = last;
  {
    const rk = Rank.of(owned()), b = $("cbag");
    Suit.sync();
    bagN(b);
    b.classList.toggle("up", rk.k > 0 && !S.look.includes("rk" + rk.k));
    b.onclick = () => {
      if (G.phase !== "card") return;
      Snd.play("ok", 0.6);
      G.mapCh = L.daily ? void 0 : Math.min(NLV - 1, L.i + 1) / 5 | 0;
      G.bag(w, "map");
    };
  }
  {
    const b = $("cpet");
    Pet.btn(b, w);
    const pk = s.king ? Pet.first(w) : key;
    if (!pk || Pet.ate(pk, w)) b.hidden = true;
    else b.querySelector("img").src = Pet.face(pk);
    b.onclick = () => {
      if (G.phase !== "card") return;
      Snd.play("ok", 0.6);
      G.mapCh = L.daily ? void 0 : Math.min(NLV - 1, L.i + 1) / 5 | 0;
      G.pet(w, pk);
    };
  }
  $("agb").textContent = L.daily ? "再复习一次" : "下一关";
  {
    const bb = $("cboss"), k = L.sure ? Gear.boss(w) : -1;
    bb.hidden = k < 0;
    if (k >= 0) {
      {
        const o = bb.querySelector("img,.mpi");
        o.replaceWith(monPic(level(w, k), "mpb"));
      }
      bb.onclick = () => {
        if (G.phase !== "card") return;
        G.phase = "go";
        Snd.play("ok", 0.8);
        G.play(level(w, k));
      };
      const r = G.run;
      pause(1.6).then(() => {
        if (G.run === r && G.phase === "card") say("gr_boss", { show: false });
      });
    }
  }
  $("again").onclick = () => {
    if (G.phase !== "card") return;
    G.phase = "go";
    Snd.play("ok", 0.7);
    L.daily ? G.play(daily(w)) : G.play(level(w, L.i + 1));
  };
  $("home").onclick = () => {
    if (G.phase !== "card") return;
    Snd.play("tap");
    G.map(w, L.daily ? void 0 : Math.min(NLV - 1, L.i + 1) / 5 | 0);
  };
  Snd.play("card", 1);
  for (let i = 0; i < st; i++) Snd.play("tick", 0.9, note(i * 2), 0.3 + i * 0.25);
};
const Xf = {
  p: {},
  one(n) {
    return Xf.p[n] || (Xf.p[n] = Promise.all([Ahead.take(n + ".bin").then((b) => E.unpack(b)), n === "toys" ? true : Xf.one("toys")]).then(([b, t0]) => {
      if (!t0) throw new Error("toys");
      E.loadModels(b);
      for (const [s, t] of [["toyx", "toy"], ["glyphx", "glyph"]]) if (E.models[s]) {
        Object.assign(E.models[t].part, E.models[s].part);
        delete E.models[s];
      }
      return true;
    }).catch((x) => {
      console.error(x);
      delete Xf.p[n];
      return false;
    }));
  },
  ready: (w) => Xf.done && Xf.done.has(w),
  done: /* @__PURE__ */ new Set(),
  async get(w) {
    const r = await Promise.all([Xf.one("toys"), Xf.one("xs"), w === "zh" ? Xf.one("xz") : w === "en" ? Xf.one("xe") : true].map((p) => Promise.resolve(p)));
    const ok = r.every(Boolean);
    if (ok) Xf.done.add(w);
    return ok;
  }
};
const Ahead = {
  raw: /* @__PURE__ */ new Map(),
  L: [],
  on: false,
  // 先取回来放着，用的时候再拆，打斗的时候不会卡
  pre(u) {
    if (!Ahead.raw.has(u)) Ahead.raw.set(u, grab(u).catch(() => {
      Ahead.raw.delete(u);
      return null;
    }));
    return Ahead.raw.get(u);
  },
  take(u) {
    const h = Ahead.raw.get(u);
    if (!h) return grab(u);
    Ahead.raw.delete(u);
    return h.then((a) => a || grab(u));
  },
  run(L) {
    Ahead.L = L;
    if (Ahead.on) return;
    Ahead.on = true;
    (async () => {
      while (Ahead.L.length) {
        while (G.phase === "load") await new Promise((r) => setTimeout(r, 300));
        const f = Ahead.L.shift();
        try {
          await f();
        } catch (x) {
        }
      }
      Ahead.on = false;
    })();
  },
  // 按下徽章以后：第一关一定用得到的先来
  start() {
    if (window.APK) return;
    Ahead.run([() => Snd.grp("sfx"), () => Snd.grp("vox"), ...Save.d.tale ? [] : [() => Pack.take(["t0"])], () => W.warm("dusk"), () => Pack.take(["a"]), () => Xf.one("toys"), () => Snd.grp("sup"), () => Xf.one("xs")]);
  },
  // 一关要用的。now 是马上就要玩：直接放好
  level(L, now) {
    const w = L.w, P = placeOf(L.mon, L.rg), f = SPEC[L.mon].file, X = ["toys", "xs", w === "zh" ? "xz" : "xe"].slice(0, w === "ma" ? 2 : 3), S = Snd.files(songOf(L));
    return [...now ? [() => Xf.get(w), () => Mons.get(L.mon)] : [...X.filter((n) => !Xf.p[n]).map((n) => () => Ahead.pre(n + ".bin")), () => Mons.p[L.mon] || Ahead.pre(f)], () => Pack.take(Pack.of(w, L.all || L.it, L)), () => W.warm(P), () => Pic.need(w, L.all || L.it), () => Army.ok || Ahead.pre("mini.bin"), () => Snd.grp("sfx"), () => Snd.grp("vox"), () => now ? Snd.need(songOf(L)) : Promise.all(S.filter((n) => !Snd.got[n]).map((n) => Ahead.pre("snd/".concat(n, ".mp3")))), ...Fight.big(L) ? [() => Snd.grp("vox3"), () => now ? Snd.need("king") : Promise.all(Snd.files("king").filter((n) => !Snd.got[n]).map((n) => Ahead.pre("snd/".concat(n, ".mp3"))))] : [], ...L.chief ? [() => Chief.load()] : [], () => Snd.grp("zoo"), () => Snd.grp("sup"), () => Suit.cuts(), ...storyOf(L) ? [() => Pack.take([storyOf(L)])] : [], ...L.rev && !L.daily ? [() => Pack.take([L.cp >= TCP * 2 ? "br" : L.cp >= TCP ? "u" : "t"])] : [], ...L.rev && BOOKS[w] && BOOKS[w][L.cp] ? [() => Pack.take(["bw", "b" + w + L.cp]), ...Book.places(w, L.cp).map((p) => () => W.warm(p)), () => Mons.p[BOOKS[w][L.cp].m] || Ahead.pre(SPEC[BOOKS[w][L.cp].m].file)] : []];
  },
  // 正在打第 i 关：取第 i+1 关的，再取每天都用得到的几样小东西
  next(L) {
    if (window.APK) return;
    const n = L.i !== void 0 && !L.daily && L.i + 1 < NLV ? Tmr.swap(level(L.w, L.i + 1), 1) : null;
    Ahead.run([() => Fight.big(L) || Snd.need("boss"), () => Snd.grp("win"), ...n ? Ahead.level(n) : [], () => Pack.take(["ar"]), ...SUBS.some((w) => Pet.can(w)) ? [() => Pack.take(["ap"]), () => W.warm("farm")] : [], () => Pack.take(["as"]), () => Suit.ahead()]);
  }
};
