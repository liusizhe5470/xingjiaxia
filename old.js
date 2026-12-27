"use strict";
const Oops = {
  L: [],
  put(m) {
    m = String(m && m.stack || m && m.message || m).replace(/https?:\/\/[^\s)]*\//g, "").replace(/\s+/g, " ").slice(0, 170);
    const L = Oops.L;
    if (L.length && L[L.length - 1].slice(-m.length) === m) return;
    const d = /* @__PURE__ */ new Date(), z = (v) => ("0" + v).slice(-2);
    L.push("".concat(d.getMonth() + 1, "-").concat(d.getDate(), " ").concat(z(d.getHours()), ":").concat(z(d.getMinutes()), " ").concat(m));
    if (L.length > 6) L.shift();
    try {
      localStorage.setItem("xjx_oops", JSON.stringify(L));
    } catch (x) {
    }
  }
};
try {
  Oops.L = JSON.parse(localStorage.getItem("xjx_oops") || "[]") || [];
} catch (x) {
}
window.addEventListener("error", (v) => {
  const t = v.target;
  Oops.put(t && t !== window && (t.src || t.href) ? "not loaded " + (t.src || t.href) : v.error || v.message);
}, true);
window.addEventListener("unhandledrejection", (v) => Oops.put(v.reason));
const Fit = {
  mq: window.matchMedia("(orientation:portrait)"),
  // 单位 --u 和几处“不小于、不大于”的字号：旧浏览器自己算不了
  go() {
    const w = window.innerWidth || document.documentElement.clientWidth || 1280, h = window.innerHeight || document.documentElement.clientHeight || 800, u = Fit.mq.matches ? Math.min(w * 0.0163, h * 0.0102) : Math.min(w * 0.01, h * 0.016), s = document.documentElement.style, px = (k, v) => s.setProperty(k, Math.round(v * 1e3) / 1e3 + "px");
    px("--u", u);
    px("--t1", Math.max(15, 2.1 * u));
    px("--t2", Math.max(17, 2.6 * u));
    px("--t3", Math.max(16, 1.9 * u));
    px("--t4", Math.max(16, 1.8 * u));
    px("--t5", Math.max(15, 1.9 * u));
    px("--t6", Math.max(26, Math.min(0.046 * w, 36)));
    px("--t7", Math.min(0.38 * w, 0.4 * h));
    px("--t8", Math.min(0.25 * w, 0.34 * h));
    px("--p1", Math.max(18, Math.min(0.04 * w, 36)));
  }
};
Fit.go();
window.addEventListener("resize", Fit.go);
if (Fit.mq.addListener) Fit.mq.addListener(Fit.go);
{
  const add = (o, k, f) => {
    if (!o[k]) Object.defineProperty(o, k, { value: f, configurable: true, writable: true });
  };
  add(Element.prototype, "replaceChildren", function(...n) {
    while (this.firstChild) this.firstChild.remove();
    this.append(...n);
  });
  add(Array.prototype, "flat", function(n) {
    const d = n === void 0 ? 1 : n, r = [];
    for (const x of this) if (Array.isArray(x) && d > 0) r.push(...x.flat(d - 1));
    else r.push(x);
    return r;
  });
  add(Array.prototype, "flatMap", function(f, t) {
    return this.map(f, t).flat();
  });
  add(Object, "fromEntries", (a) => {
    const o = {};
    for (const e of a) o[e[0]] = e[1];
    return o;
  });
  add(CanvasRenderingContext2D.prototype, "roundRect", function(x, y, w, h, r) {
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
  });
}
const gunzip = (s) => {
  let p = 10;
  const f = s[3], n = s.length;
  if (f & 4) p += 2 + (s[p] | s[p + 1] << 8);
  if (f & 8) while (s[p++]) ;
  if (f & 16) while (s[p++]) ;
  if (f & 2) p += 2;
  const o = new Uint8Array((s[n - 4] | s[n - 3] << 8 | s[n - 2] << 16 | s[n - 1] << 24) >>> 0);
  let k = 0, b = 0, c = 0;
  const need = (q) => {
    while (c < q) {
      b |= s[p++] << c;
      c += 8;
    }
  }, bits = (q) => {
    if (!q) return 0;
    need(q);
    const v = b & (1 << q) - 1;
    b >>>= q;
    c -= q;
    return v;
  };
  const table = (L) => {
    let m = 0;
    for (let i = 0; i < L.length; i++) if (L[i] > m) m = L[i];
    const N = new Uint16Array(17), X = new Uint16Array(17), T = new Uint16Array(1 << m);
    for (let i = 0; i < L.length; i++) if (L[i]) N[L[i]]++;
    for (let i = 1, v = 0; i < 17; i++) {
      v = v + N[i - 1] << 1;
      X[i] = v;
    }
    for (let i = 0; i < L.length; i++) {
      const l = L[i];
      if (!l) continue;
      let v = X[l]++, r = 0;
      for (let j = 0; j < l; j++) {
        r = r << 1 | v & 1;
        v >>= 1;
      }
      for (; r < T.length; r += 1 << l) T[r] = i << 4 | l;
    }
    return { T, m };
  };
  const sym = (t) => {
    while (c < t.m && p < n) {
      b |= s[p++] << c;
      c += 8;
    }
    const e = t.T[b & (1 << t.m) - 1], l = e & 15;
    b >>>= l;
    c -= l;
    return e >> 4;
  };
  const LB = [], LE = [], DB = [], DE = [];
  for (let i = 0, v = 3; i < 28; i++) {
    LE[i] = i < 8 ? 0 : (i >> 2) - 1;
    LB[i] = v;
    v += 1 << LE[i];
  }
  LB[28] = 258;
  LE[28] = 0;
  for (let i = 0, v = 1; i < 30; i++) {
    DE[i] = i < 4 ? 0 : (i >> 1) - 1;
    DB[i] = v;
    v += 1 << DE[i];
  }
  for (let last = 0; !last; ) {
    last = bits(1);
    const kind = bits(2);
    let lit, dis;
    if (!kind) {
      p -= c >> 3;
      b = c = 0;
      const l = s[p] | s[p + 1] << 8;
      p += 4;
      o.set(s.subarray(p, p + l), k);
      p += l;
      k += l;
      continue;
    }
    if (kind === 1) {
      const L = new Uint8Array(288);
      L.fill(8, 0, 144);
      L.fill(9, 144, 256);
      L.fill(7, 256, 280);
      L.fill(8, 280);
      lit = table(L);
      dis = table(new Uint8Array(30).fill(5));
    } else {
      const a = bits(5) + 257, d = bits(5) + 1, g = bits(4) + 4, C = new Uint8Array(19), Z = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      for (let i = 0; i < g; i++) C[Z[i]] = bits(3);
      const t = table(C), L = new Uint8Array(a + d);
      for (let i = 0; i < a + d; ) {
        const y = sym(t);
        if (y < 16) {
          L[i++] = y;
          continue;
        }
        const v = y === 16 ? L[i - 1] : 0;
        let q = y === 16 ? 3 + bits(2) : y === 17 ? 3 + bits(3) : 11 + bits(7);
        while (q--) L[i++] = v;
      }
      lit = table(L.subarray(0, a));
      dis = table(L.subarray(a));
    }
    for (; ; ) {
      const y = sym(lit);
      if (y < 256) {
        o[k++] = y;
        continue;
      }
      if (y === 256) break;
      const l = LB[y - 257] + bits(LE[y - 257]), z = sym(dis), d = DB[z] + bits(DE[z]);
      for (let i = 0; i < l; i++, k++) o[k] = o[k - d];
    }
  }
  return o;
};
const Gap = {
  on: false,
  sel: "",
  mo: null,
  box: /* @__PURE__ */ new Map(),
  has() {
    const d = document.createElement("div"), i = () => d.appendChild(document.createElement("i"));
    d.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute";
    i();
    i();
    document.body.appendChild(d);
    const ok = d.scrollHeight === 1;
    d.remove();
    return ok;
  },
  start() {
    if (!window.__nogap && Gap.has()) return;
    Gap.on = true;
    const S = [];
    const walk = (R) => {
      for (const r of R) {
        if (r.cssRules) walk(r.cssRules);
        if (r.selectorText && /gap\s*:/.test(r.cssText)) S.push(r.selectorText);
      }
    };
    for (const s of document.styleSheets) {
      try {
        walk(s.cssRules);
      } catch (x) {
      }
    }
    Gap.sel = S.join(",");
    Gap.mo = new MutationObserver((r) => Gap.seen(r));
    Gap.mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden"] });
    const m = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = function() {
      const r = Gap.mo.takeRecords();
      if (r.length) Gap.seen(r);
      return m.call(this);
    };
    window.addEventListener("resize", () => Gap.fix([document.body]));
    Gap.fix([document.body]);
  },
  seen(R) {
    const T = /* @__PURE__ */ new Set();
    for (const r of R) {
      T.add(r.target);
      if (r.type === "attributes" && r.target.parentElement) T.add(r.target.parentElement);
    }
    Gap.fix([...T]);
  },
  // 一样东西可能既要跟上一行隔开，自己里面又有一排：两边的外边距要加起来（d 是加上去的那一份）
  put(e, k, v, d) {
    const s = e._gp || (e._gp = {});
    if (!(k in s)) {
      s[k] = e.style[k];
      e.style[k] = v;
    } else e.style[k] = d === void 0 ? v : parseFloat(e.style[k]) + d + "px";
  },
  back(e) {
    const s = e._gp;
    if (s) {
      for (const k in s) e.style[k] = s[k];
      e._gp = null;
    }
  },
  fix(T) {
    const B = /* @__PURE__ */ new Set();
    for (let t of T) {
      if (t.nodeType !== 1 || !t.isConnected) continue;
      while (t.parentElement && Gap.box.has(t) && Gap.box.has(t.parentElement)) t = t.parentElement;
      if (t.matches(Gap.sel)) B.add(t);
      for (const e of t.querySelectorAll(Gap.sel)) B.add(e);
    }
    for (const e of Gap.box.keys()) if (!e.isConnected) Gap.box.delete(e);
    for (const e of B) {
      Gap.back(e);
      if (window.__nogap) e.style.gap = "";
      for (const k of Gap.box.get(e) || []) if (k.parentNode === e) Gap.back(k);
      for (const k of e.children) if (k._gp && !B.has(k)) Gap.back(k);
    }
    const W = [];
    for (const e of B) {
      const w = Gap.plan(e);
      if (w) W.push([e, w]);
      else Gap.box.delete(e);
    }
    for (const [e, w] of W) {
      Gap.box.set(e, w.kids);
      if (window.__nogap) e.style.gap = "0px";
      for (const [x, k, v, d] of w.set) Gap.put(x, k, v, d);
    }
  },
  auto(e, k) {
    try {
      return String(e.computedStyleMap().get(k)) === "auto";
    } catch (x) {
      return false;
    }
  },
  plan(e) {
    const c = getComputedStyle(e), n = parseFloat;
    if (!/flex/.test(c.display)) return null;
    const cg = n(c.columnGap) || 0, rg = n(c.rowGap) || 0;
    if (!cg && !rg) return null;
    const col = /column/.test(c.flexDirection), rev = /reverse/.test(c.flexDirection), set = [], kids = [], it = [];
    const ps = (w) => {
      const q = getComputedStyle(e, w);
      return q.content !== "none" && q.content !== "normal" && q.display !== "none" && !/absolute|fixed/.test(q.position);
    };
    if (ps("::before")) it.push({ o: 0 });
    for (const k of e.childNodes) {
      if (k.nodeType === 3) {
        if (k.data.trim()) it.push({ o: 0 });
        continue;
      }
      if (k.nodeType !== 1) continue;
      const q = getComputedStyle(k);
      if (q.display === "none" || /absolute|fixed/.test(q.position)) continue;
      it.push({ k, q, o: +q.order || 0 });
      kids.push(k);
    }
    if (ps("::after")) it.push({ o: 0 });
    if (c.flexWrap === "nowrap") {
      const g = col ? rg : cg, A = col ? rev ? "marginBottom" : "marginTop" : rev ? "marginRight" : "marginLeft", Z = { marginTop: "marginBottom", marginBottom: "marginTop", marginLeft: "marginRight", marginRight: "marginLeft" }[A], css = (k) => k.replace(/[A-Z]/, (x) => "-" + x.toLowerCase());
      if (!g) return null;
      it.sort((a, b) => a.o - b.o);
      for (let i = 1; i < it.length; i++) {
        const a = it[i - 1], b = it[i];
        if (b.k) {
          if (!Gap.auto(b.k, css(A))) set.push([b.k, A, n(b.q[A]) + g + "px", g]);
        } else if (a.k && !Gap.auto(a.k, css(Z))) set.push([a.k, Z, n(a.q[Z]) + g + "px", g]);
      }
    } else {
      for (const x of it) if (x.k) {
        if (cg) set.push([x.k, "marginLeft", n(x.q.marginLeft) + cg / 2 + "px", cg / 2], [x.k, "marginRight", n(x.q.marginRight) + cg / 2 + "px", cg / 2]);
        if (rg) set.push([x.k, "marginTop", n(x.q.marginTop) + rg / 2 + "px", rg / 2], [x.k, "marginBottom", n(x.q.marginBottom) + rg / 2 + "px", rg / 2]);
      }
      for (const [g, a, z, size] of [[cg, "Left", "Right", "Width"], [rg, "Top", "Bottom", "Height"]]) {
        if (!g) continue;
        const h = g / 2, pa = n(c["padding" + a]), pz = n(c["padding" + z]);
        if (pa >= h && pz >= h) {
          set.push([e, "padding" + a, pa - h + "px"], [e, "padding" + z, pz - h + "px"]);
          continue;
        }
        set.push([e, "margin" + a, n(c["margin" + a]) - h + "px", -h], [e, "margin" + z, n(c["margin" + z]) - h + "px", -h]);
        const m = c["max" + size];
        if (m !== "none") set.push([e, "max" + size, /%/.test(m) ? "calc(".concat(m, " + ").concat(g, "px)") : n(m) + g + "px"]);
        const mi = c["min" + size];
        if (/px/.test(mi) && n(mi)) set.push([e, "min" + size, n(mi) + g + "px"]);
      }
    }
    return set.length ? { set, kids } : null;
  }
};
