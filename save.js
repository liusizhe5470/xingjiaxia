"use strict";
const KEY = "xingjiaxia-1", KEYT = "xingjiaxia-try", KEYS = "xingjiaxia-set", KEYD = "xingjiaxia-id", KEYW = "xingjiaxia-who";
const Disk = { get(k) {
  try {
    return localStorage.getItem(k);
  } catch (x) {
    return null;
  }
}, set(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch (x) {
  }
}, json(k) {
  try {
    return JSON.parse(Disk.get(k) || "null");
  } catch (x) {
    return null;
  }
} };
const copy = (o) => JSON.parse(JSON.stringify(o));
const Day = {
  now: () => Math.floor((Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4) / 864e5),
  md(d) {
    const t = new Date(d * 864e5);
    return [t.getUTCMonth() + 1, t.getUTCDate()];
  },
  txt: (d) => {
    const [m, n] = Day.md(d);
    return "".concat(m, " 月 ").concat(n, " 日");
  },
  short: (d) => Day.md(d).join("/")
};
const ITEMS = {}, ISLE = {}, NMON = 17;
for (const w of SUBS) {
  ITEMS[w] = [...new Set(WORLD[w].it.filter((x, i) => i % 5 !== 4).flat())];
  for (const t of ITEMS[w]) ISLE[t] = w;
}
const LV = {
  of: (m) => !m || !m.l ? 0 : (m.q || 0) < 2 ? 1 : m.q >= 3 && (m.g || 0) >= 2 ? 3 : 2,
  at(m, d) {
    let s = 0;
    for (const x of m && m.h || []) {
      if (x >> 2 > d) break;
      s = x & 3;
    }
    return s;
  },
  log(m, d) {
    const h = m.h || (m.h = []), s = LV.of(m), z = h.length - 1;
    if (z >= 0 && h[z] >> 2 >= d) h[z] = (h[z] >> 2) * 4 + s;
    else if (z < 0 || (h[z] & 3) !== s) h.push(d * 4 + s);
    if (h.length > 80) h.splice(1, 1);
  }
};
const blank = (ep) => ({ v: 3, mv: 2, ep: ep || 0, prog: { zh: 0, en: 0, ma: 0 }, star: { zh: [], en: [], ma: [] }, own: { zh: [], en: [], ma: [] }, sup: [], mem: {}, stat: { en: [0, 0], zh: [0, 0], ma: [0, 0] }, wins: 0, cnt: Array(NMON).fill(0), log: {}, pre: {}, look: [], fed: Array(NMON).fill(0), ate: {}, pal: null, tale: 0, bk: {}, tmr: null, ph: { s: {}, r: {} }, gear: Object.assign({}, ...SUBS.map((w) => ({ [w]: { g: 0, r: 0, x: 0, t: 0, b: 0, l: "", h: [] } }))) });
const newDay = () => ({ t: 0, lv: 0, q: [0, 0, 0, 0, 0, 0], ck: [0, 0], p: [0, 0, 0, 0, 0, 0] });
const MK = ["n", "streak", "bad", "e", "o", "q", "g", "d", "f", "l"], packM = (M) => {
  const r = {};
  for (const t in M) {
    const m = M[t];
    r[t] = [...MK.map((k) => k === "bad" ? Math.round((m.bad || 0) * 2) : k === "l" ? Math.round((m.l || 0) / 1e3) : k === "f" && m.f === void 0 ? -1 : m[k] || 0), ...m.h || []];
  }
  return r;
};
const openM = (M) => {
  const r = {};
  for (const t in M || {}) {
    const a = M[t];
    if (!Array.isArray(a)) {
      r[t] = a;
      continue;
    }
    if (!ISLE[t]) continue;
    const m = { s: ISLE[t], show: t };
    MK.forEach((k, i) => {
      m[k] = +a[i] || 0;
    });
    m.bad /= 2;
    m.l *= 1e3;
    if (m.f < 0) delete m.f;
    if (a.length > MK.length) m.h = a.slice(MK.length);
    r[t] = m;
  }
  return r;
};
const SUPS = ["star", "wind", "pals"];
const Save = {
  set: { mode: "auto", tone: "airy", mus: 30, fx: 50, voice: 80, quiet: true, on: true, all: false, rest: 15, day: 30, soft: true },
  d: blank(),
  kid: blank(),
  p: null,
  tr: null,
  trial: false,
  // 旧版本学过的、赢到的都留着
  parse(s) {
    const d = blank();
    if (!s || typeof s !== "object" || !s.stat) return d;
    for (const w of SUBS) if (Array.isArray(s.stat[w])) d.stat[w] = [+s.stat[w][0] || 0, +s.stat[w][1] || 0];
    d.wins = +s.wins || 0;
    d.cnt = Object.assign(Array(NMON).fill(0), s.v ? s.cnt : [d.wins]);
    if (s.v === 3) Save.world(d, s);
    for (const k in s.mem || {}) {
      const b = k.includes(":") ? k.split(":")[1] : k, w = ISLE[b] || "", o = s.mem[k];
      if (w && o) d.mem[b] = Object.assign({ n: 0, streak: 0 }, o, { bad: Math.max(0, +o.bad || 0), s: w, show: o.show || b });
    }
    d.ep = +s.ep || 0;
    d.log = s.log || {};
    d.pre = s.pre || {};
    d.old = s.old || 0;
    if (!s.log && (Object.keys(d.mem).length || SUBS.some((w) => d.prog[w]))) d.old = 1;
    return d;
  },
  world(d, s) {
    for (const w of SUBS) {
      if (w === "ma" && s.mv !== 2) continue;
      d.prog[w] = Math.max(d.prog[w], clamp(+(s.prog || {})[w] || 0, 0, NLV));
      ((s.star || {})[w] || []).forEach((n, i) => {
        if (i < NLV && n > (d.star[w][i] || 0)) d.star[w][i] = Math.min(3, n);
      });
      for (const t of (s.own || {})[w] || []) if (ISLE[t] === w && !d.own[w].includes(t)) d.own[w].push(t);
    }
    for (const f of s.sup || []) if (SUPS.includes(f) && !d.sup.includes(f)) d.sup.push(f);
    for (const x of s.look || []) if (!d.look.includes(x)) d.look.push(x);
    (s.fed || []).forEach((n, i) => {
      if (i < NMON) d.fed[i] += +n || 0;
    });
    for (const k in s.ate || {}) d.ate[k] = Math.max(d.ate[k] || 0, +s.ate[k] || 0);
    d.tale = Math.max(d.tale || 0, Math.min(3, +s.tale || 0));
    for (const k in s.bk || {}) d.bk[k] = Math.max(d.bk[k] || 0, Math.min(99, +s.bk[k] || 0));
    for (const k of ["s", "r"]) for (const x in (s.ph || {})[k] || {}) {
      const a = d.ph[k][x], b = s.ph[k][x];
      if (Array.isArray(b) && (!a || b[0] > a[0])) d.ph[k][x] = b.slice(0, 3).map(Number);
    }
    for (const w of SUBS) {
      const q = (s.gear || {})[w];
      if (q && +q.t > d.gear[w].t) d.gear[w] = { g: clamp(Math.round(+q.g) || 0, -2, 2), r: +q.r || 0, x: +q.x || 0, t: +q.t, b: +q.b || 0, l: String(q.l || "").slice(-20), h: (q.h || []).slice(-60) };
    }
    if (s.tmr && +s.tmr.d >= (d.tmr ? d.tmr.d : 0)) d.tmr = { i: clamp(+s.tmr.i | 0, 0, NMON - 1), d: +s.tmr.d, u: Math.max(+s.tmr.u || 0, d.tmr && d.tmr.d === +s.tmr.d ? d.tmr.u : 0) };
    if (s.pal && +s.pal.t > (d.pal ? d.pal.t : 0)) d.pal = { i: clamp(+s.pal.i | 0, 0, NMON - 1), d: +s.pal.d || 0, t: +s.pal.t };
  },
  // 把几台设备的记录合成一份来看。同一样东西，以最近练的那次为准
  join(p, L) {
    const d = copy(p);
    delete d.set;
    for (const o of L) {
      Save.world(d, o);
      d.wins += +o.wins || 0;
      d.cnt = d.cnt.map((n, i) => n + (+(o.cnt || [])[i] || 0));
      for (const w of SUBS) for (const i of [0, 1]) d.stat[w][i] += +((o.stat || {})[w] || [])[i] || 0;
      for (const t in o.mem || {}) if (ISLE[t]) {
        const a = d.mem[t], b = o.mem[t];
        if (!a || (b.l || 0) > (a.l || 0)) d.mem[t] = copy(b);
      }
      for (const t in o.pre || {}) if (ISLE[t] && (!d.pre[t] || o.pre[t][1] > d.pre[t][1])) d.pre[t] = copy(o.pre[t]);
    }
    return d;
  },
  load() {
    const raw = Disk.json(KEY);
    Object.assign(Save.set, raw && raw.set || {}, Disk.json(KEYS) || {});
    delete Save.set.vol;
    if (!Save.set.vp) {
      Save.set.vp = 1;
      if (Save.set.mode !== "off") Save.set.mode = "auto";
    }
    if (raw && !raw.v && Save.set.mode !== "off") Save.set.mode = "auto";
    if ((Save.set.rv || 0) < 2) {
      Save.set.rv = 2;
      if (Save.set.rest === 10 || Save.set.rest === 20) Save.set.rest = 15;
    }
    try {
      Save.kid = Save.parse(raw);
    } catch (x) {
      console.error(x);
      Save.kid = blank();
    }
    Save.trial = Disk.get(KEYW) === "try";
    Save.build();
    if (raw && raw.v !== 3) Save.put();
  },
  build() {
    if (Save.trial) {
      if (!Save.tr) {
        try {
          Save.tr = Save.parse(Disk.json(KEYT));
        } catch (x) {
          Save.tr = blank();
        }
      }
      Save.d = Save.p = Save.tr;
    } else {
      Save.p = Save.kid;
      Save.d = Save.join(Save.kid, Cloud.same());
    }
    Save.d.set = Save.set;
    Learn.mem = Save.d.mem;
    const b = document.querySelector("#bgrow b");
    if (b) b.textContent = Save.trial ? "家长试玩中" : "家长后台";
  },
  put() {
    if (Save.trial) {
      const { set, ...o } = Save.d;
      Disk.set(KEYT, JSON.stringify(o));
    } else Save.putKid();
    Disk.set(KEYS, JSON.stringify(Save.set));
  },
  putKid(ms) {
    Disk.set(KEY, JSON.stringify(Save.kid));
    Cloud.touch(ms);
  },
  // 收藏页里看过的东西，不再闪“新”
  see(L) {
    Save.each((d) => {
      for (const x of L) if (!d.look.includes(x)) d.look.push(x);
    });
    Save.put();
  },
  each(f) {
    f(Save.d);
    if (Save.p !== Save.d) f(Save.p);
  },
  pass(w, i, st) {
    Save.each((d) => {
      d.prog[w] = Math.max(d.prog[w], i + 1);
      d.star[w][i] = Math.max(d.star[w][i] || 0, st);
    });
    Save.put();
  },
  gain(w, t) {
    Save.each((d) => {
      if (!d.own[w].includes(t)) d.own[w].push(t);
    });
    Save.put();
  },
  gainSup(f) {
    Save.each((d) => {
      if (!d.sup.includes(f)) d.sup.push(f);
    });
    Save.put();
  },
  feed(i, w) {
    const n = Day.now(), t = Date.now();
    Save.each((d) => {
      d.fed[i]++;
      for (const k in d.ate) if (d.ate[k] < n) delete d.ate[k];
      d.ate[i + w] = n;
      d.pal = { i, d: n, t };
    });
    Save.put();
  },
  win(id) {
    Save.each((d) => {
      d.wins++;
      d.cnt[id]++;
    });
    Save.day(Save.p).lv++;
    Save.put();
  },
  day(p, t = Day.now()) {
    if (!p.log[t]) {
      p.log[t] = newDay();
      const K = Object.keys(p.log);
      if (K.length > 800) delete p.log[Math.min(...K)];
    }
    return p.log[t];
  },
  /* 记一次练习。ev：0 照着描、照着点，只算练过；1 没有提示的考题；2 当面念给家长听 */
  mark(d, p, sub, key, show, miss, ev) {
    const m = d.mem[key] || (d.mem[key] = { bad: 0, streak: 0, n: 0 }), t = Day.now();
    if (m.f === void 0) m.f = m.n ? 0 : t;
    m.n++;
    m.show = show;
    m.s = sub;
    m.l = Date.now();
    if (!miss) {
      m.streak++;
      if (m.streak >= 2) m.bad = Math.max(0, m.bad - 1);
    } else {
      m.streak = 0;
      m.bad += miss > 1 ? 1 : 0.5;
    }
    if (ev) {
      m.e = (m.e || 0) + 1;
      if (!miss) {
        m.o = (m.o || 0) + 1;
        m.q = Math.min(4, Math.max((m.q || 0) + 1, ev > 1 ? 2 : 0));
        if (m.d !== t) {
          m.d = t;
          m.g = (m.g || 0) + 1;
        }
      } else {
        m.q = Math.max(0, (m.q || 0) - 2);
        if (m.q < 2) {
          m.g = 0;
          m.d = 0;
        }
      }
    }
    LV.log(m, t);
    p.mem[key] = m;
    for (const x of p === d ? [d] : [d, p]) {
      x.stat[sub][1]++;
      if (!miss) x.stat[sub][0]++;
    }
    if (ev) {
      const L = Save.day(p, t), i = SUBS.indexOf(sub) * 2;
      L.q[i + 1]++;
      if (!miss) L.q[i]++;
      if (ev > 1) {
        L.ck[1]++;
        if (!miss) L.ck[0]++;
      }
    }
  },
  // 以前的记录是孩子玩的：算进“开始记录时已经会的”
  adopt() {
    const k = Save.kid, L = Object.keys(k.log).map(Number), d = (L.length ? Math.min(...L) : Day.now()) - 1;
    for (const t in k.mem) {
      const m = k.mem[t];
      if (m.l) continue;
      m.q = m.streak >= 3 && !m.bad ? 2 : 0;
      m.g = 0;
      m.l = 1;
      m.f = 0;
      m.h = [d * 4 + LV.of(m)];
    }
    k.old = 2;
    Save.build();
    Save.putKid(800);
  },
  // 以前的记录是家长试玩的：整份挪走，孩子从头开始
  mine() {
    if (!Save.tr) Save.tr = Save.parse(Disk.json(KEYT));
    Save.tr = Save.join(Save.tr, [copy(Save.kid)]);
    Save.tr.old = 2;
    {
      const { set, ...o } = Save.tr;
      Disk.set(KEYT, JSON.stringify(o));
    }
    Save.kid = blank(Save.kid.ep);
    Save.build();
    Save.putKid();
    Cloud.wipe();
  },
  who(v) {
    const t = v === "try";
    if (t === Save.trial) return;
    Save.trial = t;
    Disk.set(KEYW, v);
    Save.build();
    Save.put();
  },
  // 所有设备一起从头开始：编号更新的那份说了算
  reset() {
    Save.kid = blank(Date.now());
    Save.build();
    Save.putKid(500);
  }
};
Save.p = Save.d;
const Cloud = {
  st: "wait",
  docs: {},
  col: null,
  ready: false,
  busy: false,
  dirty: false,
  dead: false,
  sent: "",
  mine: false,
  t: 0,
  every: 2e4,
  gap: 2e4,
  last: 0,
  pending: false,
  id: (() => {
    let i = Disk.get(KEYD);
    if (!/^d[a-z0-9]{8,16}$/.test(i || "")) {
      i = "d" + Array.from({ length: 10 }, () => "abcdefghjkmnpqrstuvwxyz23456789"[Math.random() * 31 | 0]).join("");
      Disk.set(KEYD, i);
    }
    return i;
  })(),
  dev: (() => {
    const u = navigator.userAgent;
    return /iPad|Tablet|Silk/i.test(u) || /Android/i.test(u) && !/Mobile/i.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? "平板" : /Mobi|iPhone/i.test(u) ? "手机" : "电脑";
  })(),
  same() {
    return Object.values(Cloud.docs).filter((o) => o.s && (o.ep || 0) === Save.kid.ep).map((o) => o.s);
  },
  to(s) {
    Cloud.st = s;
    Dash.live();
  },
  async start() {
    let db = null;
    const c = window.host_;
    try {
      db = c && c.use ? await c.use("db") : null;
    } catch (x) {
    }
    if (!db) return Cloud.to("none");
    Cloud.col = db.collection("kid");
    const late = setTimeout(() => {
      if (!Cloud.ready) Cloud.to("slow");
    }, 1e4);
    Cloud.col.onSnapshot((q) => {
      if (!q.metadata.fromCache) {
        clearTimeout(late);
        if (!Cloud.ready) {
          Cloud.ready = true;
          Cloud.st = "on";
        }
      }
      try {
        Cloud.got(q);
      } catch (x) {
        console.error(x);
      }
      if (Cloud.ready) Cloud.touch(2500);
      Dash.live();
    }, () => {
      clearTimeout(late);
      Cloud.ready = false;
      Cloud.dead = true;
      Cloud.to("off");
    });
  },
  got(q) {
    const D = {};
    let ep = Save.kid.ep, off = false;
    for (const s of q.docs) {
      const x = s.data() || {};
      if (s.id === Cloud.id) {
        Cloud.mine = true;
        off = !!x.off;
        if (!off) {
          Cloud.sent = x.s || "";
          if (x.ts) Cloud.last = Math.max(Cloud.last, x.ts);
        }
        continue;
      }
      if (x.off) continue;
      const was2 = Cloud.docs[s.id];
      if (was2 && was2.ts === x.ts) {
        D[s.id] = was2;
        continue;
      }
      let o = null;
      try {
        o = JSON.parse(x.s);
        if (o && o.mem) o.mem = openM(o.mem);
      } catch (e) {
      }
      if (o && typeof o === "object") {
        D[s.id] = { id: s.id, ts: +x.ts || 0, ep: +x.ep || 0, dev: ["平板", "手机", "电脑"].includes(x.dev) ? x.dev : "设备", s: o };
        ep = Math.max(ep, +x.ep || 0);
      }
    }
    Cloud.docs = D;
    let hit = false;
    if (ep > Save.kid.ep) {
      Save.kid = blank(ep);
      Disk.set(KEY, JSON.stringify(Save.kid));
      hit = true;
    }
    if (off && Cloud.ready) {
      Save.mine();
      Save.who("try");
      hit = true;
    }
    if (Save.trial && !hit) return;
    const a = Save.d.prog, P = G.phase;
    if (["battle", "loot", "load", "go"].includes(P)) {
      Cloud.pending = true;
      return;
    }
    const was = JSON.stringify([a, Save.d.own]);
    Save.build();
    if (was !== JSON.stringify([Save.d.prog, Save.d.own]) && !G.frozen) {
      if (P === "isle") G.isles(true);
      else if (P === "map") G.map(G.sub, G.mapCh);
    }
  },
  // 还没弄清是谁玩的旧记录不传，只传有后台以后新玩的
  pack() {
    const { set, v, ep, old, ...k } = Save.kid;
    return old === 1 ? { mem: packM(Object.fromEntries(Object.entries(k.mem).filter(([t, m]) => m.l))), log: k.log, pre: k.pre } : { ...k, mem: packM(k.mem) };
  },
  touch(ms) {
    Cloud.dirty = true;
    if (Cloud.dead || !Cloud.ready) return;
    if (Cloud.t) {
      if (!ms || Cloud.gap > Cloud.every) return;
      clearTimeout(Cloud.t);
    }
    Cloud.t = setTimeout(() => {
      Cloud.t = 0;
      Cloud.push();
    }, ms || Cloud.gap);
  },
  async push() {
    if (!Cloud.ready || Cloud.busy || Cloud.dead || !Cloud.dirty) return;
    const ep = Save.kid.ep, k = Cloud.pack(), s = JSON.stringify(k);
    Cloud.dirty = false;
    if (s === Cloud.sent || !ep && !Cloud.mine && ![k.log, k.pre, k.mem].some((o) => Object.keys(o).length)) return;
    Cloud.busy = true;
    try {
      const ts = Date.now();
      await Cloud.col.doc(Cloud.id).set({ v: 1, ep, ts, dev: Cloud.dev, s });
      Cloud.sent = s;
      Cloud.mine = true;
      Cloud.last = ts;
      Cloud.gap = Cloud.every;
      Cloud.to("on");
    } catch (e) {
      const c = e && e.code;
      Cloud.dirty = true;
      if (["unavailable", "resource_exhausted"].includes(c)) Cloud.gap = Math.min(16e4, Cloud.gap * 2);
      else {
        Cloud.dead = true;
        Cloud.to("ro");
      }
    }
    Cloud.busy = false;
    if (Cloud.dirty) Cloud.touch();
  },
  async wipe() {
    clearTimeout(Cloud.t);
    Cloud.t = 0;
    const had = Cloud.mine;
    Cloud.sent = "";
    Cloud.mine = false;
    if (Cloud.col && Cloud.ready && had) try {
      await Cloud.col.doc(Cloud.id).delete();
    } catch (x) {
    }
  },
  async drop(id) {
    const o = Cloud.docs[id];
    if (!o) return false;
    try {
      await Cloud.col.doc(id).set({ v: 1, ep: o.ep, ts: Date.now(), dev: o.dev, off: true, s: "" });
      return true;
    } catch (x) {
      return false;
    }
  }
};
const Play = {
  a: 0,
  hit: 0,
  tick(dt) {
    if (G.phase === "boot" || G.phase === "rest" || Date.now() - Play.hit > 45e3) return;
    Play.a += dt;
    Eye.tick(dt);
    if (Play.a >= 10) Play.flush();
  },
  flush() {
    Eye.keep();
    if (Play.a < 1) return;
    Save.day(Save.p).t += Math.round(Play.a);
    Play.a = 0;
    Save.put();
  }
};
document.addEventListener("pointerdown", () => {
  Play.hit = Date.now();
}, { capture: true, passive: true });
