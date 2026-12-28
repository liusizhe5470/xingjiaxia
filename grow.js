"use strict";
const gtint = (e, c) => {
  const s = e.style;
  s.setProperty("--c", c);
  for (const [k, b] of [[13], [17], [30], [42], [58], [90, "#1c1050"]]) s.setProperty("--c" + k, cmix(c, k / 100, b || "#fffaf0"));
};
const GS = { zh: { n: "汉字", u: "个会认", c: "#c2700a" }, en: { n: "英语单词", u: "个会认", c: "#c23a72" }, ma: { n: "数学", u: "个会做", c: "#2b6fd6" } }, HZ = { m1: [30, "1 个月"], m3: [91, "3 个月"], m6: [182, "半年"] }, STN = ["还没学", "在学", "刚学会", "记牢"];
const sv = (t, a, ...c) => {
  const e = document.createElementNS(SVG, t);
  for (const k in a) e.setAttribute(k, a[k]);
  e.append(...c);
  return e;
}, addAll = (p, ...c) => {
  p.replaceChildren(...c.filter((x) => x || x === 0));
  return p;
};
const mins = (s) => {
  const m = Math.round(s / 60);
  return m < 1 ? "不到 1 分钟" : m < 60 ? "".concat(m, " 分钟") : "".concat(m / 60 | 0, " 小时").concat(m % 60 ? " ".concat(m % 60, " 分钟") : "");
};
const when = (ts) => {
  const d = Math.floor((ts - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4) / 864e5), t = new Date(ts), hm = "".concat(t.getHours(), ":").concat(String(t.getMinutes()).padStart(2, "0"));
  return d === Day.now() ? "今天 ".concat(hm) : "".concat(Day.txt(d), " ").concat(hm);
};
const growth = () => {
  const V = Save.join(Save.kid, Cloud.same()), log = {}, today = Day.now();
  for (const p of [Save.kid, ...Cloud.same()]) for (const d in p.log || {}) {
    const a = p.log[d] || {}, b = log[d] || (log[d] = newDay());
    b.t += +a.t || 0;
    b.lv += +a.lv || 0;
    for (let i = 0; i < 6; i++) b.q[i] += +(a.q || [])[i] || 0;
    for (const i of [0, 1]) b.ck[i] += +(a.ck || [])[i] || 0;
  }
  const days = Object.keys(log).map(Number).filter((d) => d > today - 1100 && d <= today).sort((a, b) => a - b), d0 = days.length ? days[0] : today, n = today - d0 + 1, sum = (d) => log[d].q.reduce((a, b) => a + b, 0), play = days.filter((d) => log[d].t >= 30 || log[d].lv || sum(d)), S = {};
  for (const w of SUBS) {
    const I = ITEMS[w], pre = new Set(I.filter((t) => (V.pre[t] || [])[0])), kn = (t, d) => pre.has(t) || LV.at(V.mem[t], d) >= 2, c = [0, 0, 0, 0], curve = [];
    for (const t of I) c[LV.of(V.mem[t])]++;
    for (let i2 = 0; i2 <= n; i2++) {
      let k2 = 0;
      for (const t of I) if (kn(t, d0 - 1 + i2)) k2++;
      curve.push(k2);
    }
    const k = curve[n], wk = Math.min(7, n), wn = Math.min(14, n), i = SUBS.indexOf(w) * 2;
    let ok = 0, all = 0;
    for (const d of days) if (d > today - 7) {
      ok += log[d].q[i];
      all += log[d].q[i + 1];
    }
    S[w] = { I, pre, c, curve, k, all: I.length, neu: k - curve[0], wk: k - curve[n - wk], pace: Math.max(0, (k - curve[n - wn]) / wn), acc: all >= 5 ? Math.round(ok / all * 100) : null, fresh: I.filter((t) => kn(t, today) && !kn(t, today - 7)), weak: I.filter((t) => {
      const m = V.mem[t];
      return m && !pre.has(t) && LV.of(m) === 1 && (m.e || 0) > (m.o || 0);
    }).sort((a, b) => V.mem[b].bad - V.mem[a].bad) };
  }
  return { V, log, days, play, today, d0, n, S, ok: play.length >= 3 && n >= 3 };
};
const Dash = {
  tab: "grow",
  hz: "m1",
  w: "zh",
  pick: null,
  pre: false,
  c: null,
  t: 0,
  // 记录有变化时，开着的页面跟着更新
  live() {
    if ($("par").hidden || Dash.tab !== "grow" || !$("chk").hidden) return;
    clearTimeout(Dash.t);
    Dash.t = setTimeout(Dash.fill, 300);
  },
  seg(id, opts, get, set) {
    addAll($(id), ...opts.map(([v, t]) => {
      const k = el("button", "", t);
      k.setAttribute("aria-pressed", String(get() === v));
      k.onclick = () => {
        set(v);
      };
      return k;
    }));
  },
  show(tab) {
    Dash.tab = tab;
    $("grow").hidden = tab !== "grow";
    $("sets").hidden = tab !== "set";
    $("say").hidden = tab !== "say";
    Dash.seg("ptab", [["grow", "成长记录"], ["set", "设置"], ["say", "意见反馈"]], () => tab, Dash.show);
    tab === "grow" ? Dash.fill() : tab === "set" ? Par.fill() : Say.open();
    $("par").scrollTop = 0;
  },
  fill() {
    const C = Dash.c = growth();
    Dash.top(C);
    Dash.tiles(C);
    Dash.curve();
    Dash.gear(C);
    Dash.phon();
    Dash.lists(C);
    Dash.time(C);
    Dash.check(C);
    Dash.words(C);
    Dash.store(C);
  },
  top(C) {
    const a = C.S.zh.neu, b = C.S.en.neu, q = $("gask"), none = !C.play.length;
    $("grow").classList.toggle("none", none);
    $("ghl").textContent = none ? "还没有记录" : a > 0 || b > 0 ? "新学会 ".concat(Math.max(0, a), " 个字、").concat(Math.max(0, b), " 个单词") : "已经开始练了，还没有稳稳学会的";
    const T = C.days.reduce((s, d) => s + C.log[d].t, 0), L = C.days.reduce((s, d) => s + C.log[d].lv, 0);
    $("ghs").textContent = none ? "孩子玩完第一关，这里就会有数字和曲线。" : "从 ".concat(Day.txt(C.d0), "开始记录，今天是第 ").concat(C.n, " 天。玩了 ").concat(C.play.length, " 天，过了 ").concat(L, " 关，一共").concat(T < 30 ? "" : " ").concat(mins(T), "。");
    q.hidden = true;
    const btn = (t, f, g) => {
      const x = el("button", "pb2" + (g ? " g" : ""), t);
      x.onclick = f;
      return x;
    };
    if (Save.trial) {
      q.hidden = false;
      addAll(q, el("p", "", "这台设备现在是“家长试玩”，过关和答题都不算进孩子的记录。"), btn("改成孩子在玩", () => {
        Save.who("kid");
        Dash.moved = true;
        Dash.fill();
      }));
    } else if (Save.kid.old === 1) {
      q.hidden = false;
      const n = SUBS.reduce((s, w) => s + Save.kid.prog[w], 0);
      addAll(q, el("p", "", "有后台以前，这台设备上".concat(n ? "已经过了 ".concat(n, " 关") : "已经练过一些", "。是谁玩的？")), btn("孩子玩的，算上", () => {
        Save.adopt();
        Dash.fill();
      }), btn("我试玩的，不算", () => {
        Save.mine();
        Dash.moved = true;
        Dash.fill();
      }, 1));
    }
  },
  tiles(C) {
    {
      const [n, s] = Book.done(C.V || Save.d);
      $("gbk").textContent = n ? "小书：读完 ".concat(n, " 本，一共读了 ").concat(s, " 遍（每打败一个大王送一本，汉字、英语各 18 本）。") : "小书：汉字、英语各 18 本，每打败一个大王送一本，只用学过的字。读完的会记在这里。";
    }
    addAll($("gkp"), ...SUBS.map((w) => {
      const s = C.S[w], b = el("div"), h = el("h3", "", GS[w].n), num = el("b", "", String(s.k)), d = el("span", "dl" + (s.wk > 0 ? "" : " z"), s.wk > 0 ? "这 7 天 +".concat(s.wk) : C.play.length ? "这 7 天没有新增" : "等第一次玩"), bar = el("div", "mt");
      gtint(b, GS[w].c);
      num.append(el("small", "", GS[w].u));
      [3, 2, 1].forEach((i) => {
        if (s.c[i]) {
          const e = el("i", "s" + i);
          e.style.width = s.c[i] / s.all * 100 + "%";
          bar.append(e);
        }
      });
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", [3, 2, 1, 0].map((i) => "".concat(STN[i], " ").concat(s.c[i])).join("，"));
      const lg = el("p", "lg");
      [3, 2, 1, 0].forEach((i) => {
        const x = el("span", "s" + i);
        x.append(el("i"), document.createTextNode("".concat(STN[i], " ").concat(s.c[i])));
        lg.append(x);
      });
      b.append(h, num, d, bar, lg);
      const ex = [s.pre.size ? "有 ".concat(s.pre.size, " 个本来就认识") : "", s.acc !== null ? "最近 7 天，".concat(s.acc, "% 一次就答对") : ""].filter(Boolean).join("。");
      if (ex) b.append(el("p", "ex", ex + "。"));
      return b;
    }));
  },
  /* 曲线：实线是已经会认的，虚线照最近的速度往后推 */
  curve() {
    var _a;
    const C = Dash.c, H = C.ok ? HZ[Dash.hz][0] : 0, W2 = ["zh", "en"], box = $("gplot"), W = Math.max(260, box.clientWidth), h = W < 560 ? 236 : 280, m = { l: 34, r: C.ok ? 92 : 20, t: 26, b: 28 }, x0 = C.d0 - 1, x1 = Math.max(C.today + H, x0 + 7), at = (w, k) => C.S[w].k + C.S[w].pace * k, cap = C.S.zh.all;
    Dash.seg("ghz", Object.entries(HZ).map(([k, v]) => [k, v[1]]), () => Dash.hz, (v) => {
      Dash.hz = v;
      Dash.curve();
    });
    $("ghz").hidden = !C.ok;
    const need = Math.max(3 - C.play.length, 3 - C.n, 1), still = W2.every((w) => C.S[w].pace <= 0);
    $("gcs").textContent = C.ok ? "实线是已经会认的，虚线是照".concat(C.n >= 14 ? "最近两周" : "这 ".concat(C.n, " 天"), "的速度往后推算的。").concat(C.n < 7 ? "刚开始记录，推算还不准，会一天比一天准。" : "") : C.play.length ? "先看实线。再玩 ".concat(need, " 天，就能推算往后的样子。") : "玩过以后，这里会画出每天会认多少个。";
    let top = Math.max(8, ...W2.map((w) => Math.max(...C.S[w].curve, at(w, H))));
    const step = [2, 5, 10, 20, 50, 100, 200, 500].find((s) => top / s <= 4.6) || 1e3;
    top = Math.ceil(top * 1.06 / step) * step;
    const X = (d) => m.l + (d - x0) / (x1 - x0) * (W - m.l - m.r), Y = (v) => h - m.b - v / top * (h - m.t - m.b);
    const g = sv("svg", { viewBox: "0 0 ".concat(W, " ").concat(h), width: W, height: h, role: "img", tabindex: 0, "aria-label": "会认的汉字从 ".concat(C.S.zh.curve[0], " 个到 ").concat(C.S.zh.k, " 个，英语单词从 ").concat(C.S.en.curve[0], " 个到 ").concat(C.S.en.k, " 个。下面的表格里有每天的数字") });
    for (let v = 0; v <= top; v += step) {
      g.append(sv("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), class: "gx" }), sv("text", { x: m.l - 7, y: Y(v) + 4.5, class: "tk e" }, String(v)));
    }
    if (C.ok && cap <= top) {
      g.append(sv("line", { x1: m.l, x2: W - m.r, y1: Y(cap), y2: Y(cap), class: "cap" }), sv("text", { x: m.l + 4, y: Y(cap) - 6, class: "tk" }, "现在的关卡一共教 ".concat(cap, " 个")));
    }
    const xt = X(C.today);
    if (C.ok) g.append(sv("line", { x1: xt, x2: xt, y1: m.t - 6, y2: h - m.b, class: "now" }));
    const lab = (x, t, a) => g.append(sv("text", { x, y: h - 8, class: "tk " + a }, t));
    if (xt - m.l > 74) lab(m.l, Day.short(x0 + 1), "s");
    lab(xt, "今天", xt - m.l < 20 ? "s" : "m");
    if (C.ok) lab(X(x1), Day.short(x1), "m");
    const ends = [];
    for (const w of W2) {
      const s = C.S[w], c = GS[w].c;
      g.append(sv("polyline", { points: s.curve.map((v, i) => "".concat(X(x0 + i).toFixed(1), ",").concat(Y(v).toFixed(1))).join(" "), class: "ln", stroke: c }));
      if (C.ok) g.append(sv("line", { x1: xt, y1: Y(s.k), x2: X(x1), y2: Y(at(w, H)), class: "fu", stroke: c }));
    }
    for (const w of W2) {
      const s = C.S[w], c = GS[w].c;
      g.append(sv("circle", { cx: xt, cy: Y(s.k), r: 4.5, fill: c, class: "dt" }));
      if (C.ok) {
        g.append(sv("circle", { cx: X(x1), cy: Y(at(w, H)), r: 4.5, fill: "#fffaf0", stroke: c, "stroke-width": 2 }));
        ends.push({ w, y: Y(at(w, H)), v: Math.round(at(w, H)) });
      } else ends.push({ w, y: Y(s.k), v: s.k });
    }
    ends.sort((a, b) => a.y - b.y);
    if (ends[1].y - ends[0].y < 36) {
      const c = (ends[0].y + ends[1].y) / 2;
      ends[0].l = c - 18;
      ends[1].l = c + 18;
    }
    const lo = m.t + 8, hi = h - m.b - 16;
    if (ends[0].l !== void 0) {
      const k = Math.max(0, lo - ends[0].l) - Math.max(0, ends[1].l - hi);
      ends[0].l += k;
      ends[1].l += k;
    }
    if (C.ok) for (const e of ends) {
      const y = (_a = e.l) != null ? _a : e.y, x = X(x1);
      if (Math.abs(y - e.y) > 3) g.append(sv("line", { x1: x + 6, y1: e.y, x2: x + 13, y2: y, class: "gx" }));
      g.append(sv("text", { x: x + 16, y: y - 1, class: "lb" }, e.w === "zh" ? "汉字" : "单词"), sv("text", { x: x + 16, y: y + 16, class: "lb b" }, "约 ".concat(e.v)));
    }
    const cx = sv("line", { y1: m.t - 6, y2: h - m.b, class: "cx", visibility: "hidden" }), pt = W2.map((w) => sv("circle", { r: 4.5, fill: GS[w].c, class: "dt", visibility: "hidden" }));
    g.append(cx, ...pt);
    const tip = el("div", "tp");
    tip.hidden = true;
    let cur = C.today;
    const show = (d) => {
      d = Math.round(clamp(d, x0, C.ok ? x1 : C.today));
      cur = d;
      const f = d > C.today, val = (w) => f ? at(w, d - C.today) : C.S[w].curve[d - x0], x = X(d);
      cx.setAttribute("x1", x);
      cx.setAttribute("x2", x);
      cx.setAttribute("visibility", "visible");
      addAll(tip, el("span", "td", d === x0 ? "开始记录前" : d === C.today ? "今天" : Day.txt(d) + (f ? "，推算" : "")), ...W2.map((w, i) => {
        const r = el("span", "tr"), k = el("i");
        k.style.background = GS[w].c;
        r.append(k, el("b", "", (f ? "约 " : "") + Math.round(val(w))), document.createTextNode(w === "zh" ? "汉字" : "单词"));
        pt[i].setAttribute("cx", x);
        pt[i].setAttribute("cy", Y(val(w)));
        pt[i].setAttribute("visibility", "visible");
        return r;
      }));
      tip.hidden = false;
      const tw = tip.offsetWidth;
      tip.style.left = clamp(x > W / 2 ? x - tw - 12 : x + 12, 0, W - tw) + "px";
    }, hide = () => {
      tip.hidden = true;
      for (const e of [cx, ...pt]) e.setAttribute("visibility", "hidden");
    };
    const mv = (v) => show(x0 + (v.clientX - g.getBoundingClientRect().left - m.l) / (W - m.l - m.r) * (x1 - x0));
    g.addEventListener("pointerdown", mv);
    g.addEventListener("pointermove", mv);
    g.addEventListener("pointerleave", hide);
    g.addEventListener("blur", hide);
    g.addEventListener("focus", () => {
      if (g.matches(":focus-visible")) show(cur);
    });
    g.addEventListener("keydown", (v) => {
      const k = { ArrowLeft: -1, ArrowRight: 1 }[v.key];
      if (k) {
        v.preventDefault();
        show(cur + k);
      }
    });
    addAll(box, g, tip);
    const key = $("gky");
    key.hidden = C.ok;
    if (!C.ok) addAll(key, ...W2.map((w) => {
      const e = el("span"), k = el("i");
      k.style.background = GS[w].c;
      e.append(k, document.createTextNode(w === "zh" ? "汉字" : "单词"));
      return e;
    }));
    const fc = $("gfc");
    fc.innerHTML = "";
    if (!C.ok) return Dash.table();
    if (still) {
      fc.append(el("p", "", "最近两周没有新学会的，先不推算。多玩几关新的，曲线就会往上走。"));
      return Dash.table();
    }
    for (const w of W2) {
      const s = C.S[w], r = el("div", "fc"), k = el("i"), p = s.pace * 7, to = Math.round(at(w, H));
      k.style.background = GS[w].c;
      const e = el("b", "", "".concat(w === "zh" ? "汉字" : "单词", "　").concat(s.k, " 个 → ").concat(to > s.k ? "约 ".concat(to, " 个") : "差不多不变"));
      r.append(k, e, el("span", "", p >= 1 ? "每周约多会 ".concat(Math.round(p), " 个") : p > 0 ? "每周多会不到 1 个" : "最近两周没有新增"));
      fc.append(r);
    }
    const eta = (w) => {
      const s = C.S[w], left = s.all - s.k;
      return left <= 0 ? "已经学完" : s.pace > 0 ? "大约 ".concat(Day.txt(C.today + Math.ceil(left / s.pace)), "学完") : "暂时算不出";
    };
    fc.append(el("p", "", "到 ".concat(Day.txt(x1), "，照现在的速度大约是这样。现在的关卡一共教 ").concat(C.S.zh.all, " 个字和 ").concat(C.S.en.all, " 个单词：汉字").concat(eta("zh"), "，单词").concat(eta("en"), "。学完以后要加新关卡，曲线才能接着往上走。")));
    Dash.table();
  },
  table() {
    const C = Dash.c, tb = $("gtb");
    addAll(tb, ...C.days.slice().reverse().map((d) => {
      const r = el("tr"), L = C.log[d], i = d - C.d0 + 1;
      for (const v of [Day.txt(d), C.S.zh.curve[i], C.S.en.curve[i], C.S.ma.curve[i], L.t < 60 ? L.t ? "不到 1" : 0 : Math.round(L.t / 60), L.lv]) r.append(el("td", "", String(v)));
      return r;
    }));
    $("gtbw").hidden = !C.days.length;
  },
  chips(id, L, none) {
    addAll($(id), ...L.length ? L.map(([w, t]) => {
      const e = el("span", w === "zh" ? "z" : "", showT(t));
      return e;
    }) : [el("p", "", none)]);
  },
  lists(C) {
    const F = SUBS.flatMap((w) => C.S[w].fresh.map((t) => [w, t])), B = SUBS.flatMap((w) => C.S[w].weak.slice(0, 6).map((t) => [w, t]));
    Dash.chips("gnew", F, C.play.length ? "这 7 天还没有。" : "还没有。");
    Dash.chips("gwk", B, C.play.length ? "没有，都挺稳的。" : "还没有。");
  },
  // 听音能找对几个字母，自己读出了哪些没教过的词
  phon() {
    const P = Save.d.ph, a = Object.keys(P.s), ok = a.filter((k) => P.s[k][1] > 0 && P.s[k][1] * 2 >= P.s[k][0]), r = Object.keys(P.r).filter((k) => P.r[k][1] > 0);
    $("gphs").textContent = !a.length && !Object.keys(P.r).length ? "英语岛每一关都会练：听一个音，找出是哪个字母；再把字母的音连起来，自己读一个没教过的词。练过以后，这里看得到结果。" : "听音找字母：练过 ".concat(a.length, " 个，").concat(ok.length, " 个找得准。没教过、自己读出来的词：").concat(r.length, " 个").concat(r.length ? "。" : "，再练练就有了。");
    addAll($("gphw"), ...r.map((w) => el("span", "lt", w)));
  },
  // 三座岛现在各是第几档
  gear() {
    const on = Gear.on();
    $("ggs").textContent = on ? "连着答对就难一点，连着错两题马上降下来，三座岛各算各的。难一点，是选项多了、更容易混、提示少了；简单一点，是先教一遍再考，选项也少。" : "现在是固定标准，不跟着孩子变。想改，到“设置”里改。";
    addAll($("ggr"), ...on ? SUBS.map(Gear.row_) : []);
  },
  time(C) {
    const N = 14, D = Array.from({ length: N }, (_, i) => C.today - N + 1 + i), v = D.map((d) => C.log[d] ? C.log[d].t / 60 : 0), on = v.filter((x) => x > 0).length, box = $("gmin"), W = Math.max(260, box.clientWidth), h = 150, m = { l: 34, r: 6, t: 20, b: 26 }, top0 = Math.max(10, ...v), step = [5, 10, 20, 30, 60].find((s) => top0 / s <= 3.2) || 120, top = Math.ceil(top0 / step) * step, bw = (W - m.l - m.r) / N, Y = (x) => h - m.b - x / top * (h - m.t - m.b);
    $("gms").textContent = on ? "最近 14 天玩了 ".concat(on, " 天，玩的那天平均 ").concat(mins(v.reduce((a, b) => a + b, 0) / on * 60), "。") : "最近 14 天还没有玩。";
    const tip = el("div", "tp");
    tip.hidden = true;
    const g = sv("svg", { viewBox: "0 0 ".concat(W, " ").concat(h), width: W, height: h, role: "img", "aria-label": "最近 14 天每天玩了几分钟" });
    for (let y = 0; y <= top; y += step) g.append(sv("line", { x1: m.l, x2: W - m.r, y1: Y(y), y2: Y(y), class: "gx" }), sv("text", { x: m.l - 7, y: Y(y) + 4.5, class: "tk e" }, String(y)));
    g.append(sv("text", { x: m.l, y: 12, class: "tk s" }, "分钟"));
    const mx = Math.max(...v);
    D.forEach((d, i) => {
      const x = m.l + bw * i, w = Math.min(22, bw - 4), bx = x + (bw - w) / 2, y = Y(v[i]), H = h - m.b - y, r = Math.min(4, H, w / 2);
      if (v[i] > 0) g.append(sv("path", { d: "M".concat(bx, " ").concat(h - m.b, "V").concat(y + r, "Q").concat(bx, " ").concat(y, " ").concat(bx + r, " ").concat(y, "H").concat(bx + w - r, "Q").concat(bx + w, " ").concat(y, " ").concat(bx + w, " ").concat(y + r, "V").concat(h - m.b, "Z"), class: "br" }));
      if (v[i] === mx && mx >= 1 && v.indexOf(mx) === i) g.append(sv("text", { x: x + bw / 2, y: y - 5, class: "tk m k" }, String(Math.round(mx))));
      if (i === N - 1 || (N - 1 - i) % (W < 480 ? 4 : 2) === 0) g.append(sv("text", { x: x + bw / 2, y: h - 8, class: "tk m" }, i === N - 1 ? "今天" : Day.short(d)));
      const hit = sv("rect", { x, y: 0, width: bw, height: h, fill: "transparent" }), L = C.log[d];
      const sh = () => {
        addAll(tip, el("span", "td", d === C.today ? "今天" : Day.txt(d)), (() => {
          const q = el("span", "tr");
          q.append(el("b", "", L && L.t ? mins(L.t) : "没有玩"));
          if (L && L.lv) q.append(document.createTextNode("过了 ".concat(L.lv, " 关")));
          return q;
        })());
        tip.hidden = false;
        tip.style.left = clamp(x + bw / 2 - tip.offsetWidth / 2, 0, W - tip.offsetWidth) + "px";
      };
      hit.addEventListener("pointerenter", sh);
      hit.addEventListener("pointerdown", sh);
      g.append(hit);
    });
    g.addEventListener("pointerleave", () => {
      tip.hidden = true;
    });
    addAll(box, g, tip);
  },
  /* 每个字和单词 */
  words(C) {
    const w = Dash.w, s = C.S[w], box = $("gwd");
    Dash.seg("gws", SUBS.map((k) => [k, GS[k].n]), () => w, (v) => {
      Dash.w = v;
      Dash.pick = null;
      Dash.words(Dash.c);
    });
    gtint(box, GS[w].c);
    gtint($("glg"), GS[w].c);
    const b = $("gpre");
    b.textContent = Dash.pre ? "标好了" : "标出本来就会的";
    b.setAttribute("aria-pressed", String(Dash.pre));
    b.onclick = () => {
      Dash.pre = !Dash.pre;
      Dash.pick = null;
      Dash.words(Dash.c);
    };
    $("gph").textContent = Dash.pre ? "点一下孩子玩游戏以前就会的，再点一次取消。这些不算“新学会”。" : Dash.pick ? Dash.tell(Dash.pick) : "点一个看看它练得怎么样。";
    addAll(box, ...s.I.map((t) => {
      const st = LV.of(C.V.mem[t]), p = s.pre.has(t), e = el("button", "w".concat(st).concat(p ? " pr" : "").concat(w === "zh" ? " z" : "").concat(Dash.pick === t ? " on" : ""), showT(t));
      e.setAttribute("aria-label", "".concat(showT(t), "，").concat(STN[st]).concat(p ? "，本来就会" : ""));
      e.onclick = () => {
        if (Dash.pre) {
          const v = [p ? 0 : 1, Date.now()];
          Save.kid.pre[t] = v;
          Save.putKid();
          if (!Save.trial) Save.d.pre[t] = v;
          Dash.fill();
        } else {
          Dash.pick = Dash.pick === t ? null : t;
          Dash.words(Dash.c);
        }
      };
      return e;
    }));
  },
  tell(t) {
    const m = Dash.c.V.mem[t], s = LV.of(m), n = showT(t);
    if (!s) return "".concat(n, "：还没学到。");
    return "".concat(n, "：").concat(STN[s], "。").concat(m.f > 1 ? "".concat(Day.txt(m.f), "第一次学，") : "").concat(m.e ? "考过 ".concat(m.e, " 次，").concat(m.o || 0, " 次一次就对") : "练过，还没考过").concat(m.l > 1 ? "，上次练是 ".concat(when(m.l)) : "", "。");
  },
  /* 谁在玩、存在哪、清空 */
  store() {
    Dash.seg("gwho", [["kid", "孩子在玩"], ["try", "家长试玩"]], () => Save.trial ? "try" : "kid", (v) => {
      Save.who(v);
      Dash.moved = true;
      Dash.fill();
    });
    const last = Math.max(Cloud.last, ...Object.values(Cloud.docs).map((o) => o.ts));
    $("gcl").textContent = "记录存在这台设备的浏览器里，换一台设备就看不到了。把浏览器清空，记录也会没有。玩过的关也存在这里，没有网的时候能接着玩；没玩过的，第一次玩要有网才能下载。";
    const all = [{ me: 1, id: Cloud.id, dev: Cloud.dev, s: Save.kid, ts: 0 }, ...Object.values(Cloud.docs).filter((o) => (o.ep || 0) === Save.kid.ep)].map((o) => {
      const D = Object.keys(o.s.log || {}).map(Number);
      return { ...o, d: D.length ? Math.max(...D) : 0, lv: D.reduce((a, d) => a + (+o.s.log[d].lv || 0), 0) };
    }).filter((o) => o.d);
    $("gdv").hidden = all.length < 2 && !(all[0] && !all[0].me);
    addAll($("gdl"), ...all.sort((a, b) => b.d - a.d).map((o) => {
      const r = el("div", "rr");
      r.append(el("span", "", "".concat(o.me ? "这台" : "").concat(o.dev, "　过了 ").concat(o.lv, " 关　最近 ").concat(Day.txt(o.d))));
      const b = el("button", "pb2 g", "不算这台");
      b.onclick = async () => {
        if (!b._a) {
          b._a = 1;
          b.textContent = "再点一次，去掉";
          setTimeout(() => {
            b._a = 0;
            b.textContent = "不算这台";
          }, 4e3);
          return;
        }
        b.disabled = true;
        if (o.me) {
          Save.mine();
          Save.who("try");
          Dash.moved = true;
          Dash.fill();
        } else if (!await Cloud.drop(o.id)) {
          b.disabled = false;
          b.textContent = "没去掉，请再试";
        }
      };
      r.append(b);
      return r;
    }));
  },
  /* 当面考一考：屏幕上出一个，孩子念，家长点对错 */
  pool: (C, w) => ITEMS[w].filter((t) => LV.of(C.V.mem[t]) > 0),
  check(C) {
    for (const [id, w, u] of [["ckz", "zh", "个汉字"], ["cke", "en", "个单词"]]) {
      const n = Math.min(10, Dash.pool(C, w).length), b = $(id);
      b.disabled = n < 3;
      b.textContent = n < 3 ? "学过的".concat(u === "个汉字" ? "汉字" : "单词", "还太少") : "考 ".concat(n, " ").concat(u);
      b.onclick = () => Dash.exam(w);
    }
    const L = C.days.filter((d2) => C.log[d2].ck[1]), d = L[L.length - 1];
    $("ckl").textContent = d ? "上次 ".concat(Day.txt(d), "：").concat(C.log[d].ck[1], " 个里认出 ").concat(C.log[d].ck[0], " 个。") : "";
  },
  exam(w) {
    const C = Dash.c, P = Dash.pool(C, w), sc = (t) => {
      const m = C.V.mem[t];
      return (LV.of(m) >= 2 ? 1 : 0.55) + Math.min(1, (C.today - (m.d || C.today - 3)) * 0.15) + Math.random() * 0.7;
    }, Q = shuffle(P.map((t) => [sc(t), t]).sort((a, b) => b[0] - a[0]).slice(0, 10).map((x) => x[1])), bad = [], box = $("chk");
    let i = 0;
    Voice.stop();
    box.hidden = false;
    const V = Save.trial ? Save.join(Save.kid, Cloud.same()) : Save.d;
    const end = () => {
      addAll($("ckb"), el("h2", "", "".concat(Q.length, " 个里认出 ").concat(Q.length - bad.length, " 个")), bad.length ? el("p", "", "没认出来的，每日复习会先考：") : el("p", "", "全都认出来了！"), (() => {
        const c = el("div", "ct");
        bad.forEach((t) => c.append(el("span", w === "zh" ? "z" : "", t)));
        return c;
      })(), (() => {
        const b = el("button", "pb2", "好");
        b.onclick = Dash.exit;
        return b;
      })());
    };
    const step = () => {
      if (i >= Q.length) return end();
      const t = Q[i], c = el("div", "ckc" + (w === "zh" ? " z" : ""), t), r = el("div", "ckr"), go = (ok) => () => {
        Save.mark(V, Save.kid, w, t, t, ok ? 0 : 1, 2);
        Save.putKid();
        if (!ok) bad.push(t);
        i++;
        step();
      };
      const n = el("button", "pb2 no", "没认出来"), y = el("button", "pb2 yes", "认出来了");
      n.onclick = go(false);
      y.onclick = go(true);
      r.append(n, y);
      addAll($("ckb"), el("p", "", "".concat(i + 1, " / ").concat(Q.length, "　请孩子念出来，先不要提示")), c, r);
    };
    step();
  },
  exit() {
    $("chk").hidden = true;
    Save.putKid(800);
    Dash.fill();
  },
  wire() {
    $("ckx").onclick = Dash.exit;
    let arm = 0;
    $("clr").onclick = () => {
      if (!arm) {
        arm = setTimeout(() => {
          arm = 0;
          $("clrm").textContent = "";
        }, 5e3);
        $("clrm").textContent = "再点一次就清空：孩子的关卡、武器和学习记录都会没有，所有设备一起从头开始，不能恢复。";
        return;
      }
      clearTimeout(arm);
      arm = 0;
      Save.reset();
      Dash.moved = true;
      Dash.fill();
      $("clrm").textContent = "已清空，从第一关重新开始。";
    };
    let rw = 0;
    addEventListener("resize", () => {
      if ($("par").hidden || Dash.tab !== "grow") return;
      clearTimeout(rw);
      rw = setTimeout(() => {
        Dash.curve();
        Dash.time(Dash.c);
      }, 150);
    });
  }
};
