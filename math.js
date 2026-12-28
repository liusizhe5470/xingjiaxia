"use strict";
const rod = () => {
  const e = el("i", "rod");
  e.append(el("b", "", "10"));
  return e;
};
const svgEl = (vb, html, cls) => {
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", vb);
  if (cls) s.setAttribute("class", cls);
  s.innerHTML = html;
  return s;
};
const SPAL = ["#ff5a5f", "#ff9f1c", "#ffc928", "#37c871", "#18b9c9", "#3d8bff", "#9b6bff", "#ff64a8"];
const shade = (c, k) => {
  const C = hexc(c);
  return mixc(C, k > 0 ? [255, 255, 255] : [30, 10, 80], Math.abs(k));
};
const SPATH = { circle: "M50 8a42 42 0 1 0 .01 0Z", triangle: "M50 10 94 88H6Z", square: "M13 13H87V87H13Z", rect: "M4 26H96V74H4Z", star: "M50 5 63 36 97 39 71 61 79 94 50 76 21 94 29 61 3 39 37 36Z", heart: "M50 92C-14 48 14 6 50 30 86 6 114 48 50 92Z", oval: "M50 20C104 20 104 80 50 80-4 80-4 20 50 20Z", diamond: "M50 4 88 50 50 96 12 50Z", trapezoid: "M28 20H72L97 82H3Z", hexagon: "M27 10H73L97 50 73 90H27L3 50Z", moon: "M64 6A45 45 0 1 0 94 70 38 38 0 1 1 64 6Z", cross: "M34 6H66V34H94V66H66V94H34V66H6V34H34Z" };
const shapeIn = (n, c) => {
  const l = shade(c, 0.45), d = shade(c, -0.32), w = 'stroke="#fff" stroke-width="4" stroke-linejoin="round"', P = (p, f) => '<path d="'.concat(p, '" fill="').concat(f, '" ').concat(w, "/>");
  if (SPATH[n]) return '<path d="'.concat(SPATH[n], '" fill="').concat(d, '" transform="translate(0 4)" stroke="').concat(d, '" stroke-width="6" stroke-linejoin="round"/><path d="').concat(SPATH[n], '" fill="').concat(c, '" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="').concat(SPATH[n], '" fill="#fff" opacity=".22" transform="translate(11 9) scale(.6)"/>');
  return { ball: '<circle cx="50" cy="50" r="43" fill="'.concat(c, '" ').concat(w, '/><circle cx="50" cy="50" r="41" fill="').concat(d, '" opacity=".35"/><circle cx="44" cy="43" r="34" fill="').concat(c, '"/><ellipse cx="35" cy="28" rx="13" ry="9" fill="#fff" opacity=".75" transform="rotate(-30 35 28)"/>'), cube: P("M50 6 92 28 50 50 8 28Z", l) + P("M8 28 50 50V96L8 73Z", c) + P("M92 28 50 50V96L92 73Z", d), cylinder: P("M12 20V80C12 100 88 100 88 80V20Z", c) + '<path d="M62 30V94Q88 90 86 78V24Z" fill="'.concat(d, '" opacity=".6"/><ellipse cx="50" cy="20" rx="38" ry="14" fill="').concat(l, '" ').concat(w, "/>"), cone: P("M50 4 90 80C90 100 10 100 10 80Z", c) + '<path d="M50 6 88 80C88 92 66 95 56 95Z" fill="'.concat(d, '" opacity=".6"/>'), pyramid: P("M50 6 58 94 4 74Z", c) + P("M50 6 96 72 58 94Z", d), box3: P("M34 18 96 28 66 44 4 32Z", l) + P("M4 32 66 44V86L4 72Z", c) + P("M96 28 66 44V86L96 68Z", d) }[n];
};
const pict = (e, t) => {
  e._a = t;
  e.setAttribute("role", "img");
  e.setAttribute("aria-label", valT(t));
  return e;
}, shapeSvg = (n, c, cls) => pict(svgEl("0 0 100 104", shapeIn(n, c || pick(SPAL)), cls || "shp"), "@" + n);
const clockIn = (h) => {
  const m = h % 1 * 360, a = h % 12 * 30, T = Array.from({ length: 12 }, (_, i) => {
    const q = (i + 1) * Math.PI / 6;
    return '<text x="'.concat((50 + Math.sin(q) * 34).toFixed(1), '" y="').concat((50 - Math.cos(q) * 34 + 4.6).toFixed(1), '" font-size="13" font-weight="900" text-anchor="middle" fill="#2a2270">').concat(i + 1, "</text>");
  }).join("");
  return '<circle cx="50" cy="52" r="47" fill="#b4650a"/><circle cx="50" cy="50" r="47" fill="#ffb224"/><circle cx="50" cy="50" r="41.5" fill="#fffdf6"/>'.concat(T, '<path d="M50 54V17" stroke="#2f7dff" stroke-width="5" stroke-linecap="round" transform="rotate(').concat(m, ' 50 50)"/><path d="M50 55V30" stroke="#ff3d4f" stroke-width="8" stroke-linecap="round" transform="rotate(').concat(a, ' 50 50)"/><circle cx="50" cy="50" r="5.5" fill="#2a2270"/>');
};
const clockSvg = (h, cls) => pict(svgEl("0 0 100 102", clockIn(h), cls || "clk"), "c" + h);
const ansId = (t) => isN(t) ? String(val(t)) : String(t);
const aEl = (t) => {
  const k = kind(t);
  if (k === "clk") return clockSvg(nums(t)[0]);
  if (k === "shp") return shapeSvg(String(t).slice(1));
  return el("b", String(val(t)).length > 2 ? "d3" : String(val(t)).length > 1 ? "dd" : "", String(val(t)));
};
const qEl = (t, cls = "gq") => {
  const k = kind(t), s = showT(t);
  return el("b", cls + (k === "shp" ? " hz" : s.length > 7 ? " g4" : s.length > 5 ? " g3" : ""), s);
};
const numPic = (t, cls = "") => {
  t = String(t);
  const k = kind(t);
  if (k === "clk") return clockSvg(nums(t)[0], "clk " + cls);
  if (k === "shp") return shapeSvg(t.slice(1), 0, "shp " + cls);
  if (k === "buy") return numPic(t.slice(1), cls);
  const m = nums(t), d = el("span", "mst nump ".concat(m[0] >= 10 && !["pat", "gap", "mul", "div"].includes(k) && t !== "10" ? "npx " : "").concat(cls)), star = (c) => {
    const s = starSvg();
    if (c) s.setAttribute("class", c);
    return s;
  }, some = (n, c) => Array.from({ length: n }, () => star(c)), box = (...L) => {
    const g = el("span", "ones" + (L.length > 5 ? " two" : L.length === 4 ? " q4" : ""));
    g.append(...L);
    return g;
  }, rods = (n, c) => {
    for (let i = 0; i < n; i++) {
      const r = rod();
      if (c) r.classList.add(c);
      d.append(r);
    }
  };
  if (k === "num") {
    const n = m[0];
    if (n > 10) {
      rods(n / 10 | 0);
      if (n % 10) d.append(box(...some(n % 10)));
    } else d.append(box(...some(n)));
  } else if (k === "add") {
    for (const [n, c] of [[m[0], ""], [m[1], "o"]]) {
      if (n >= 10) {
        rods(n / 10 | 0, c);
        if (n % 10) d.append(box(...some(n % 10, c)));
      } else d.append(box(...some(n, c)));
    }
  } else if (k === "sub") {
    if (m[0] <= 20) d.append(box(...some(m[0] - m[1]), ...some(m[1], "x")));
    else {
      let T = m[0] / 10 | 0, o = m[0] % 10;
      const b = m[1] / 10 | 0, q = m[1] % 10;
      if (o < q) {
        T--;
        o += 10;
      }
      rods(T - b);
      rods(b, "x");
      if (o) d.append(box(...some(o - q), ...some(q, "x")));
    }
  } else if (k === "tri") {
    const o = ops(t), a = calc(m[0] + o[0] + m[1]);
    d.className = "mst nump stp " + cls;
    d.append(el("b", "", "".concat(m[0]).concat(o[0].replace("-", "−")).concat(m[1], "=").concat(a)), el("b", "n2", "".concat(a).concat(o[1].replace("-", "−")).concat(m[2], "=?")));
  } else if (k === "ten" || k === "gap") {
    const g = el("span", "tenf");
    for (let i = 0; i < m[1]; i++) {
      const c = el("i", i < m[0] ? "" : "e");
      c.append(star());
      g.append(c);
    }
    if (m[1] > 10) g.classList.add("t20");
    d.append(g);
  } else if (k === "mul" || k === "div") {
    const g = k === "mul" ? m[0] : m[1], n = k === "mul" ? m[1] : m[0] / m[1];
    d.classList.add("grp");
    if (g * n > 9) d.classList.add("gsm");
    const row = g === 4 ? 2 : g === 5 ? 3 : g, pw = n === 4 ? 2.72 : n > 4 ? 3.82 : n * 1.06 + 0.56;
    d.style.setProperty("--mw", (row * pw + (row - 1) * 0.26 + 0.05).toFixed(2));
    for (let i = 0; i < g; i++) {
      const p = el("span", "plt n" + n);
      p.append(...some(n));
      d.append(p);
    }
  } else if (k === "pat") {
    d.classList.add("ptn");
    const s = m[1] - m[0], e = m[2] - m[1] === s ? (s > 0 ? "+" : "−") + Math.abs(s) : m[1] > m[0] ? "×" + m[1] / m[0] : "÷" + m[0] / m[1];
    m.forEach((v) => d.append(el("b", "npn", String(v)), el("em", "", e)));
    d.append(el("b", "npn q", "?"));
    d._e = e;
  }
  return d;
};
const donePic = (t) => {
  const p = numPic(t), q = p.querySelector("b.q,b.n2");
  if (q) q.textContent = q.textContent.replace("?", valT(t));
  return p;
};
const unlike = (L) => {
  const S = /* @__PURE__ */ new Set();
  return L.filter((t) => !S.has(val(t)) && S.add(val(t)));
};
const rivals = (t) => {
  const k = kind(t), m = nums(t), S = /* @__PURE__ */ new Set();
  if (k === "shp") {
    return shuffle(ITEMS.ma.filter((x) => kind(x) === "shp" && x !== String(t))).slice(0, 3);
  }
  if (k === "clk") {
    const h = m[0], f = h % 1, w = (v) => (v - 1 + 24) % 12 + 1;
    return [...new Set([w(h + 1), w(h - 1), f ? w(Math.floor(h)) : w(h) % 12 + 0.5, w(h + 3), w(h + 6)].map((v) => "c" + v))].filter((x) => x !== String(t)).slice(0, 4).sort(() => Math.random() - 0.5).slice(0, 3);
  }
  const n = val(t), add = (v) => {
    if (v !== n && v >= 0 && v <= 1200 && v === Math.round(v)) S.add(String(v));
  };
  if (k === "pat") {
    const s = m[2] - m[1];
    [m[2] + (s > 0 ? 1 : -1), n + s, n + 1, n - 1, 2 * m[2] - m[1]].forEach(add);
  } else if (k === "ten" || k === "gap") shuffle([n - 1, n + 1, m[0], n + 2]).forEach(add);
  else if (k === "mul") [m[0] + m[1], n + m[1], n - m[1], n + 1].forEach(add);
  else if (k === "div") shuffle([n + 1, m[1], n - 1, n + 2]).forEach(add);
  else if (n > 10) {
    if (n % 10 === 0) shuffle([n / 10 + 10, n + 10, n - 10, n + 1]).forEach(add);
    else {
      const f = n % 10 * 10 + (n / 10 | 0);
      if (n < 100) add(f);
      shuffle([n + 1, n - 1, n + 10, n + 2]).forEach(add);
    }
  } else shuffle([n - 1, n + 1, n + 2, n - 2]).forEach(add);
  for (let i = 1; S.size < 3 && i < 40; i++) add(n + i);
  return [...S].slice(0, 3);
};
const optTiles = (t) => {
  const me = ansId(t), g = Gear.item("ma", t), R = rivals(t), L = [me, ...(g < 0 && isN(t) ? shuffle([4, 5, -4, -3, 6].map((d) => val(t) + d).filter((v) => v > 0).map(String)) : R).slice(0, Gear.many("ma", t, 3, 2, 4) - 1)];
  isN(t) ? L.sort((a, b) => a - b) : L.sort(() => Math.random() - 0.5);
  return L.map((v, i) => {
    const b = el("button", "num" + (isN(t) ? v.length > 2 ? " d3" : v.length > 1 ? " dd" : "" : " pc_"));
    b._v = v;
    shades(b, "--c", ["#7a5cf0", "#2aa5ff", "#17bfa6", "#ff8a3d"][i]);
    b.style.setProperty("--d", ["#4e35b8", "#1569c4", "#0b8172", "#b84a10"][i]);
    b.append(aEl(v));
    return b;
  });
};
const seqT = (S, verb) => {
  const s = S[1] - S[0];
  return s === 1 ? "按顺序".concat(verb, "，从").concat(zhNum(+S[0]), "到").concat(zhNum(+S[S.length - 1]), "！") : "按顺序".concat(verb, "，").concat(S.slice(0, 3).map((v) => zhNum(+v)).join("，"), "，每次").concat(s > 0 ? "多" : "少").concat(zhNum(Math.abs(s)), "！");
};
const seqOf = (t) => {
  const k = kind(t), m = nums(t);
  if (k === "pat") {
    const d = m[1] - m[0];
    let a = m[0];
    while (a + 4 * d < 0) a -= d;
    return Array.from({ length: 5 }, (_, i) => a + i * d);
  }
  const n = val(t);
  return n % 10 === 0 && n > 10 ? n > 50 ? Array.from({ length: 5 }, (_, i) => n - 40 + i * 10) : [10, 20, 30, 40, 50] : Array.from({ length: 5 }, (_, i) => Math.max(1, n - 2) + i);
};
LINES.m_win = "更大！";
for (const t of new Set(WORLD.ma.it.flat())) {
  const k = kind(t), r = readT(t);
  if (k === "clk") LINES["K" + t] = "它最怕".concat(r, "！找出").concat(r, "的钟！");
  else if (k === "shp") LINES["K" + t] = "它最怕".concat(r, "！找出").concat(r, "！");
  else if (k !== "num") LINES["K" + val(t)] = "它头上是".concat(zhNum(val(t)), "，选算出来是").concat(zhNum(val(t)), "的武器！");
  if (k === "num" || k === "pat") LINES["F" + t] = seqT(seqOf(t).map(String), "接住");
}
const boardArt = (key, txt) => {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 416;
  const x = c.getContext("2d"), [a, b, d, rim] = shs(key), rr = (k, r) => {
    x.beginPath();
    x.roundRect ? x.roundRect(k, k, 640 - 2 * k, 416 - 2 * k, r) : x.rect(k, k, 640 - 2 * k, 416 - 2 * k);
  };
  x.lineJoin = "round";
  rr(8, 90);
  x.fillStyle = d;
  x.fill();
  x.strokeStyle = "#1c1452";
  x.lineWidth = 14;
  x.stroke();
  rr(24, 76);
  let g = x.createLinearGradient(0, 24, 0, 392);
  g.addColorStop(0, rim);
  g.addColorStop(1, b);
  x.fillStyle = g;
  x.fill();
  rr(50, 54);
  g = x.createLinearGradient(60, 50, 520, 380);
  g.addColorStop(0, a);
  g.addColorStop(0.55, b);
  g.addColorStop(1, d);
  x.fillStyle = g;
  x.fill();
  x.save();
  x.clip();
  x.fillStyle = "rgba(255,255,255,.20)";
  x.beginPath();
  x.moveTo(70, 40);
  x.lineTo(270, 40);
  x.lineTo(110, 390);
  x.lineTo(20, 390);
  x.fill();
  x.restore();
  let fs = 210;
  const F = () => {
    x.font = "900 ".concat(fs, 'px "GameLatin","GameHan",sans-serif');
  };
  F();
  while (x.measureText(txt).width > 490 && fs > 60) {
    fs -= 6;
    F();
  }
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineWidth = fs * 0.24;
  x.strokeStyle = "#1c1452";
  x.strokeText(txt, 320, 214);
  x.fillStyle = "#fff";
  x.fillText(txt, 320, 214);
  return c;
};
const qEq = (t) => {
  const k = kind(t), m = nums(t), o = ops(t), e = el("div", "eqn big"), W2 = ["b", "q", "?"], E_ = ["i", "", "="], op = (c) => ["i", "", { "-": "−" }[c] || c];
  if (k === "clk" || k === "shp") {
    e.append(qEl(t, "e1"));
    return e;
  }
  const P = k === "ten" || k === "gap" ? [["b", "e1", m[0]], op("+"), W2, E_, ["b", "e2", m[1]]] : k === "pat" ? [...m.flatMap((v) => [["b", "bx", v], ["em", "", numPic(t)._e]]), ["b", "bx q", "?"]] : k === "mul" ? [["b", "e1", m[0]], op("×"), ["b", "e2", m[1]], E_, W2] : k === "div" ? [["b", "e1", m[0]], op("÷"), ["b", "e2", m[1]], E_, W2] : [["b", "e1", m[0]], ...o.flatMap((c, i) => [op(c), ["b", i ? "e3" : "e2", m[i + 1]]]), E_, W2, ...k === "buy" ? [["i", "yu", "元"]] : []];
  e.append(...P.map(([g, c, v]) => el(g, c, String(v))));
  if (P.length > 8 || showT(t).length > 7) e.classList.add("lng");
  return e;
};
const quiz = async (t, o = {}) => {
  var _a;
  t = String(t);
  await Gear.cheer();
  await Gear.teach("ma", t);
  const n = val(t), k = kind(t), T = optTiles(t), right = T.find((x) => x._v === ansId(t)), bx = el("div", "chg eq qz" + (k === "pat" ? " pat" : "")), eq = qEq(t), pc = el("div", "qp"), open = () => bx.classList.add("show");
  pc.append(numPic(t));
  if (k !== "num") bx.append(eq);
  if (k !== "pat" && isN(t)) bx.append(pc);
  if (["num", "ten", "gap", "mul"].includes(k) || Gear.item("ma", t) < 0) open();
  const f = Fl.add(bx, { x: 0.5, y: (_a = o.y) != null ? _a : 0.33, s: 0, bx: 0, by: 4e-3 });
  G.tween(0.35, (z) => {
    f.s = z;
  }, "back");
  Tray.set(...T);
  const ask = () => say(o.line || "y" + t);
  ask();
  let miss = 0, aid = false;
  for (; ; ) {
    const c = await Tray.choose(T, (q) => {
      aid = true;
      open();
      if (q > 1) Hand.at(right);
      ask();
    }, 10 * Gear.slow("ma", t));
    Voice.stop();
    if (c === right) {
      c.classList.add("win");
      const q = eq.querySelector(".q");
      if (q) q.textContent = n;
      eq.classList.add("ok");
      Snd.play("ok", 0.8);
      open();
      break;
    }
    miss++;
    open();
    c.classList.add("gone");
    Snd.play("no", 0.7);
    T.splice(T.indexOf(c), 1);
    await say("x_no", { min: 0.5 });
    c.remove();
    if (T.length === 1) Hand.at(right);
    ask();
  }
  Learn.mark("ma", t, showT(t), miss, aid && !miss ? 0 : 1);
  say("x" + t, { min: 0.8 });
  await heard(1.2);
  return { miss, f, bx };
};
const loadTens = async (t, o = {}) => {
  var _a;
  t = String(t);
  const N = val(t), num = kind(t) === "num";
  let a = 0, b = 0, miss = 0, idle = 0, rep = 0, aid = false, busy = false;
  const w = el("div", "blw"), fr = el("div", "frame bl"), ar = el("div", "bld"), cnt = el("b", "cnt", "0"), go = el("button", "fire"), p10 = el("button", "pk t"), p1 = el("button", "pk");
  p10.append(rod(), el("b", "", "一捆"));
  p1.append(starSvg(), el("b", "", "一颗"));
  p10.setAttribute("aria-label", "加十颗");
  p1.setAttribute("aria-label", "加一颗");
  go.append(el("b", "", "发射"));
  go.disabled = true;
  fr.append(ar, cnt);
  w.append(p10, p1, fr, go);
  Tray.set(w);
  const nb = el("div", num ? "chg nb dd" : "chg nb ex");
  nb.append(el("b", "", showT(t)));
  const f = Fl.add(nb, { x: 0.5, y: (_a = o.y) != null ? _a : 0.3, s: 0, bx: 0, by: 6e-3 });
  G.tween(0.35, (k) => {
    f.s = k;
  }, "back");
  const ask = () => say(o.line || (num ? "k" + N : ["y" + t, "m_load"]));
  ask();
  const show = () => {
    const L = [];
    for (let i = 0; i < a; i++) {
      const r = rod();
      tap(r, () => {
        if (busy) return;
        a--;
        idle = 0;
        Snd.play("pop", 0.6, 0.8);
        show();
      });
      L.push(r);
    }
    const g = el("span", "ones" + (b > 5 ? " two" : ""));
    for (let i = 0; i < b; i++) {
      const s2 = starSvg(), c = el("i", "one");
      c.append(s2);
      tap(c, () => {
        if (busy) return;
        b--;
        idle = 0;
        Snd.play("pop", 0.6, 0.9);
        show();
      });
      g.append(c);
    }
    ar.replaceChildren(...L, ...b ? [g] : []);
    const s = a * 10 + b;
    cnt.textContent = s;
    go.disabled = !s;
    go.classList.toggle("hot", s === N);
    cnt.classList.remove("hop");
    void cnt.offsetWidth;
    cnt.classList.add("hop");
  };
  tap(p10, () => {
    if (busy || a > 8) return;
    idle = 0;
    Hand.off();
    a++;
    Snd.play("clank", 0.5, 1.5);
    Snd.play("tick", 1, note(a));
    show();
  });
  tap(p1, () => {
    if (busy || b > 9) return;
    idle = 0;
    Hand.off();
    b++;
    Snd.play("tick", 1, note(b));
    show();
    if (b === 10) {
      busy = true;
      G.wait(0.45).then(() => {
        b = 0;
        a++;
        busy = false;
        Snd.play("up", 0.7);
        show();
      });
    }
  });
  const off = G.on((dt) => {
    idle += dt;
    if (idle > 8 && !Hand.fn) {
      aid = true;
      const s = a * 10 + b;
      Hand.at(s === N ? go : N - s >= 10 ? p10 : N > s ? p1 : ar.lastChild || p1);
    }
    if (idle > 15) {
      idle = 0;
      if (rep++ < 3) ask();
    }
  });
  for (; ; ) {
    await new Promise((ok) => {
      go.onclick = () => {
        if (!busy && a + b) ok();
      };
    });
    Hand.off();
    idle = 0;
    const s = a * 10 + b;
    if (s === N) break;
    miss++;
    Snd.play("no", 0.8);
    G.mon.say("laugh", 0.6);
    say(s < N ? "m_less" : "m_over2");
  }
  off();
  Voice.stop();
  Learn.mark("ma", t, showT(t), miss, aid && !miss ? 0 : 1);
  Snd.play("ok", 0.8);
  go.classList.add("win");
  say("x" + t in LINES ? "x" + t : "n" + N, { min: 0.7 });
  await heard(1);
  await hush(2);
  Tray.off();
  f.dead = 1;
  return miss;
};
const toMon = () => {
  const p = E.project(G.mon.sp.belly(G.mon));
  return [p[0], p[1]];
};
Object.assign(Beat, {
  /* 算式盾牌：算对了，答案就把盾牌打碎；算错了会弹回来 */
  async shield(o) {
    const t = String(o.t), n = ansId(t), m = G.mon, h = G.hero, sp = () => [m.pos[0] - 1.7, 1.62, 1.15];
    let miss = 0, aid = false, hf = null;
    m.play(MA.roar, { at: [[0.35, () => m.say("roar", 0.8)]] });
    const q = W.plate(boardArt(m.key, showT(t)), { p: sp(), ry: -0.24, w: 2.1, h: 1.36, s: 0.01 });
    G.sh = q;
    Snd.play("clank", 0.9, 0.8);
    FX.ring(sp(), 3, [0.7, 0.9, 1]);
    G.tween(0.45, (k) => {
      q.s = k;
    }, "back");
    Cam.to(BAT, 0.7);
    await G.wait(0.6);
    const T = optTiles(t), right = T.find((x) => x._v === n), help = () => {
      if (hf) return;
      const b = el("div", "chg eq qz show"), p = el("div", "qp");
      p.append(isN(t) ? numPic(t) : aEl(t));
      b.append(p);
      const z = E.project([sp()[0], sp()[1] - 1.3, sp()[2]]);
      hf = Fl.add(b, { x: z[0] / E.w, y: z[1] / E.h, s: 0, bx: 0, by: 3e-3 });
      {
        const e = (b.offsetWidth * 0.43 + 10) / E.w;
        hf.x = clamp(hf.x, Math.min(0.5, e), Math.max(0.5, 1 - e));
      }
      G.tween(0.3, (k) => {
        hf.s = k * 0.85;
      }, "back");
    };
    Tray.set(...T);
    T[0].parentNode._q = t;
    const ask = () => say("y" + t);
    ask();
    for (; ; ) {
      const c = await Tray.choose(T, (k) => {
        aid = true;
        help();
        if (k > 1) Hand.at(right);
        ask();
      }, 10), p = sp();
      Voice.stop();
      Snd.play("tap", 0.8);
      c.classList.add("gone");
      h.play(HA.push);
      await orbFly(c, () => {
        const z = E.project(sp());
        return [z[0], z[1]];
      }, 0.38);
      Tray.off();
      if (c === right) {
        q.dead = 1;
        G.sh = null;
        shards(p, 60, shc(m.key));
        FX.flash(p, 4, [0.8, 0.95, 1]);
        Snd.play("crack", 1, 0.8);
        Snd.play("big", 0.6);
        Cam.shake(1);
        hurt({ big: 1 });
        if (isN(t)) popNum(n, [p[0], p[1] + 1, 1.5], "#ffe27a");
        break;
      }
      miss++;
      help();
      FX.ring(p, 2, [0.8, 0.9, 1], 0.3);
      Snd.play("boing", 1);
      G.tween(0.25, (k) => {
        q.s = 1.14 - 0.14 * k;
      });
      m.say("laugh", 0.8);
      m.play(MA.taunt);
      T.splice(T.indexOf(c), 1);
      await say("x_no", { min: 0.5 });
      c.remove();
      Tray.on();
      if (T.length === 1 || miss > 1) Hand.at(right);
      ask();
    }
    if (hf) hf.dead = 1;
    Learn.mark("ma", t, showT(t), miss, aid && !miss ? 0 : 1);
    await say("x" + t, { min: 1 });
    return { t: valT(t), sub: "ma", latin: 1 };
  },
  /* 装流星炮：十颗一捆 */
  async build(o) {
    const m = G.mon, n = val(o.t);
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    await loadTens(o.t);
    await volley(n);
    return { t: String(n), sub: "ma", latin: 1 };
  },
  /* 凑十：十个格子，看还空几个 */
  async ten(o) {
    const t = String(o.t), n = val(t), m = G.mon, all = nums(t)[1];
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    const q = await quiz(t, { y: 0.36 }), C = [...q.bx.querySelectorAll(".tenf .e")];
    for (let i = 0; i < n; i++) {
      C[i].classList.add("on");
      Snd.play("tick", 1, note(i + 2));
      await G.wait(0.2);
    }
    await hush(2.2);
    Tray.off();
    q.bx.classList.add("full");
    Snd.play("power", 0.7);
    await G.wait(0.35);
    const b = m.sp.belly(m);
    await Fl.to(q.f, toMon, 0.42, 0.2, 0.16);
    q.f.dead = 1;
    FX.flash(b, 4, [1, 0.85, 0.4]);
    FX.stars(b, 24, { v: 7 });
    popNum(all, m.sp.top(m), "#ffe27a");
    Snd.play("big", 0.8);
    Cam.shake(1);
    hurt({ big: 1, clip: CL.flip });
    await G.wait(1);
    return { t: String(all), sub: "ma", latin: 1 };
  },
  /* 找规律：四节数字车厢，最后一节是几 */
  async train(o) {
    const t = String(o.t), n = val(t), m = G.mon;
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    const q = await quiz(t, { y: 0.3 });
    await hush(2.6);
    Tray.off();
    const B = [...q.bx.querySelectorAll(".bx")], V = [...nums(t), n];
    for (let i = 0; i < B.length; i++) {
      const [x, y] = ctr(B[i]), e = el("div", "bub hard");
      shades(e, "--b", ["#ff7fa8", "#ffb224", "#28c3a0", "#3d9bff"][i]);
      e.append(el("b", V[i] > 99 ? "d3" : V[i] > 9 ? "dd" : "", String(V[i])));
      const f = Fl.add(e, { x: x / E.w, y: y / E.h, bx: 0, by: 0 }), last = i === B.length - 1;
      B[i].style.opacity = 0;
      Snd.play("swish", 0.7, 1.1 + i * 0.1);
      Fl.to(f, toMon, 0.36, 0.5, 0.14).then(() => {
        f.dead = 1;
        popNum(V[i], m.sp.top(m));
        hurt({ big: last, soft: !last, v: 0.7, clip: last ? CL.flip : CL.poke });
      });
      await G.wait(0.28);
    }
    q.f.dead = 1;
    await G.wait(1.1);
    return { t: String(n), sub: "ma", latin: 1 };
  },
  /* 比大小：两个数，点大的那个 */
  async compare(o) {
    const m = G.mon, big = Math.random() < 0.5 ? 0 : 1, N = big ? [o.b, o.a] : [o.a, o.b];
    Cam.to(BAT, 0.6);
    let miss = 0, aid = false;
    const P = N.map((n, i) => {
      const e = el("button", "pile q" + i + " nm");
      e.append(el("b", "pn5", String(n)));
      const g = el("span", "pg");
      g.append(numPic(String(n)));
      e.append(g);
      e._n = n;
      return e;
    });
    Tray.set(...P);
    Snd.play("card", 0.5, 1.4);
    const ask = () => say("m_big"), help = () => P.forEach((p) => p.classList.add("hp"));
    ask();
    for (; ; ) {
      const e = await Tray.choose(P, (k) => {
        aid = true;
        help();
        if (k > 1) Hand.at(P[big]);
        ask();
      }, 9);
      Voice.stop();
      if (e === P[big]) {
        e.classList.add("win");
        break;
      }
      miss++;
      help();
      e.classList.add("no");
      m.say("laugh", 0.7);
      Snd.play("no", 0.7);
      await G.wait(0.45);
      e.classList.remove("no");
      if (miss > 1) Hand.at(P[big]);
      await say("x_no", { min: 0.4 });
      ask();
    }
    help();
    Snd.play("ok", 0.8);
    const id = String(o.a);
    if (ISLE[id] === "ma") Learn.mark("ma", id, id, miss, aid && !miss ? 0 : 1);
    await say(["n" + o.a, "m_win"], { min: 1 });
    Tray.off();
    await bolts(3);
    return { t: id, sub: "ma", latin: 1 };
  },
  /* 从小到大点一点 */
  async order(o) {
    const m = G.mon, S = o.seq, P = shuffle(E.asp < 1 ? [[0.21, 0.29], [0.51, 0.25], [0.8, 0.3], [0.25, 0.46], [0.55, 0.44], [0.82, 0.52], [0.42, 0.62]] : [[0.18, 0.3], [0.34, 0.2], [0.5, 0.3], [0.66, 0.2], [0.28, 0.5], [0.46, 0.48], [0.62, 0.5]]).slice(0, S.length);
    let nx = 0, miss = 0, idle = 0, rep = 0, aid = false;
    Cam.to(BAT, 0.6);
    m.say("laugh", 0.8);
    m.play(MA.taunt);
    const COL = ["#ff7fa8", "#ffb224", "#28c3a0", "#3d9bff", "#b566ff"], plq = el("div", "plq fl"), sl = S.map((v) => {
      const d = el("span", "sl"), i = el("i", v > 9 ? "dd" : "", String(v));
      i.style.visibility = "hidden";
      d.append(i);
      return d;
    });
    plq.append(...sl);
    Tray.set(plq);
    const ask = () => say("m_ord");
    ask();
    await new Promise((done) => {
      const F = shuffle(S.map((v, i) => i)).map((i, j) => {
        const v = S[i], e = el("button", "bub hard");
        shades(e, "--b", COL[j % 5]);
        e.append(el("b", v > 9 ? "dd" : "", String(v)));
        const f = Fl.add(e, { x: P[j][0], y: P[j][1], s: 0, n: i });
        G.wait(0.1 + j * 0.06).then(() => G.tween(0.35, (k) => {
          f.s = k;
        }, "back"));
        tap(e, () => {
          if (f.used) return;
          idle = 0;
          Hand.off();
          if (i !== nx) {
            miss++;
            e.classList.remove("no");
            void e.offsetWidth;
            e.classList.add("no");
            Snd.play("bounce", 0.8, 0.8);
            return;
          }
          f.used = 1;
          nx++;
          Snd.play("pop", 0.9);
          Snd.play("tick", 1, note(i * 2));
          Fl.to(f, () => ctr(sl[i]), 0.28, 0.7, 0.05).then(() => {
            f.dead = 1;
            sl[i].firstChild.style.visibility = "";
            sl[i].classList.add("on");
            if (i === S.length - 1) {
              off();
              done();
            }
          });
        });
        return f;
      });
      const off = G.on((dt) => {
        idle += dt;
        if (idle > 7 && !Hand.fn) {
          aid = true;
          const f = F.find((z) => z.n === nx && !z.used);
          if (f) Hand.at(() => [f.x * E.w, f.y * E.h]);
        }
        if (idle > 14) {
          idle = 0;
          if (rep++ < 2) ask();
        }
      });
    });
    plq.classList.add("done");
    Snd.play("ok", 0.8);
    for (const v of S) {
      const id = String(v);
      if ((o.it || []).includes(id)) Learn.mark("ma", id, id, miss > 1 ? 1 : 0, aid ? 0 : 1);
    }
    await say(S.map((v) => "n" + v), { min: 1 });
    Tray.off();
    await bolts(3);
    return { t: String(S[S.length - 1]), sub: "ma", latin: 1 };
  }
});
const asked = (p, r) => (r && r.q || (p.k === "imps" ? ["".concat(p.a, "+").concat(p.b)] : p.k === "balloons" ? ["".concat(p.a, "-").concat(p.b)] : p.k === "pair" || p.k === "whack" ? unlike(p.it).slice(0, 3) : [p.t || p.x || (p.k === "compare" ? p.a : null)])).filter((t) => t && ISLE[t] === "ma").map(String);
Charge.ma = async (t) => {
  if (kind(t) === "num" && Math.random() < 0.5 || ["add", "sub"].includes(kind(t)) && val(t) > 10 && Math.random() < 0.5) return loadTens(t, { line: "q" + t });
  const q = await quiz(t, { line: "q" + t });
  await hush(2);
  Tray.off();
  q.f.dead = 1;
  return q.miss;
};
const maOne = (L, rv) => {
  const used = {}, A = L.it, can = (t) => {
    const k = kind(t), v = val(t), m = nums(t);
    return { add: v > 10 ? m[0] < 10 && m[1] < 10 ? ["maten", "shield", "build"] : ["build", "shield"] : [m[0] < 7 && m[1] < 7 && "imps", "shield", "cannon", "feed"], sub: m[0] > 10 ? m[1] < 7 && m[0] < 20 && m[0] % 10 < m[1] ? ["maten", "shield", "build"] : ["shield", "build"] : ["balloons", "shield", "feed", "cannon"], tri: v > 10 ? ["build", "shield"] : ["shield", "feed", "cannon"], num: rv ? ["build", "compare", "order", "fly"] : ["paint", "build", "compare", "order", "fly"], ten: ["ten", "shield"], gap: ["ten", "cannon", "shield"], pat: ["train", "fly", "shield"], clk: ["clock", "shield"], shp: ["robot", "shield"], buy: ["shop", "shield"], mul: ["share", "shield"], div: ["share", "shield"] }[k].filter(Boolean);
  };
  const make = (k, t) => {
    const m = nums(t), v = val(t);
    if (k === "imps" || k === "balloons") return { k, a: m[0], b: m[1] };
    if (k === "cannon" || k === "feed") return { k, x: t };
    if (k === "paint") return { k, w: "ma", t };
    if (k === "robot") return { k, w: "ma", it: [t, ...shuffle(A.filter((x) => x !== t && kind(x) === "shp"))].slice(0, 3) };
    if (k === "fly") return { k, w: "ma", t, seq: seqOf(t), it: A };
    if (k === "order") {
      const Q = /* @__PURE__ */ new Set([v]);
      for (const x of shuffle(L.it.filter((y) => kind(y) === "num").map(val)).slice(0, 2)) Q.add(x);
      for (const x of rivals(t)) if (Q.size < 5) Q.add(+x);
      return { k, seq: [...Q].sort((a, b) => a - b), it: L.it };
    }
    if (k === "compare") {
      const u = +rivals(t)[0];
      return { k, a: Math.max(u, v), b: Math.min(u, v) };
    }
    return { k, t };
  };
  return (t) => {
    const C = can(t), k = C.slice().sort((a, b) => (used[a] || 0) - (used[b] || 0))[0];
    used[k] = (used[k] || 0) + 1;
    return make(k, t);
  };
};
const planMa = (L) => {
  const bad = (t) => (Learn.mem[t] || {}).bad || 0, S = shuffle(L.it).sort((a, b) => bad(b) - bad(a)), rv = L.rev || L.daily, A = rv ? S : L.it, one = maOne(L, rv), set = (i) => {
    const Q = unlike([...S.slice(i), ...S.slice(0, i)]);
    return Q.length > 2 ? Q.slice(0, 3) : S.slice(0, 3);
  };
  if (rv) return [{ k: "pair", w: "ma", it: set(0) }, one(S[0]), { k: "whack", w: "ma", it: set(3) }, one(S[1 % S.length]), { k: "zap", w: "ma", t: S[2 % S.length], it: S }, one(S[3 % S.length])];
  const x = Math.random() < 0.5 ? { k: "pair", w: "ma", it: A } : { k: "zap", w: "ma", t: pick(A), it: A };
  return [one(A[0]), one(A[1]), { k: "whack", w: "ma", it: A }, one(A[2]), x, one(S[0])];
};
