"use strict";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const Pic = {
  p: {},
  u: {},
  b: {},
  T: /* @__PURE__ */ new Map(),
  key: (n) => n.slice(1, n.indexOf(":")),
  pack: (k) => Pic.p[k] || (Pic.p[k] = (async () => {
    try {
      const a = await grab("p".concat(k, ".bin")), d = new DataView(a), n = d.getUint32(0, true), L = new TextDecoder().decode(new Uint8Array(a, 4, n)).split("\n");
      let o = 4 + n;
      for (const t of L) {
        const z = d.getUint32(o, true);
        Pic.b["@".concat(k, ":").concat(t)] = new Blob([new Uint8Array(a, o + 4, z)], { type: "image/webp" });
        o += 4 + z;
      }
      return true;
    } catch (x) {
      console.error(x);
      delete Pic.p[k];
      return false;
    }
  })()),
  url: (n) => n[0] !== "@" ? "pic/".concat(n, ".webp") : Pic.u[n] || (Pic.b[n] ? Pic.u[n] = URL.createObjectURL(Pic.b[n]) : null),
  set(i, n) {
    const u = Pic.url(n);
    i.src = u || BLANK;
    if (!u) Pic.pack(Pic.key(n)).then(() => {
      if (Pic.b[n]) i.src = Pic.url(n);
    });
    return i;
  },
  packs: (w, L) => w === "ma" ? [] : [...new Set(L.map((t) => picOf(w, t)).filter((n) => n[0] === "@").map(Pic.key))],
  need: (w, L) => Promise.all(Pic.packs(w, L).map(Pic.pack)).then((r) => r.every(Boolean)),
  ready: (w, L) => L.every((t) => {
    const n = picOf(w, t);
    return n[0] !== "@" || Pic.b[n];
  }),
  // a texture for the 3D scene; all of them are dropped when a battle is left
  async tex(n) {
    if (Pic.T.has(n)) return Pic.T.get(n);
    let im = null;
    try {
      if (n[0] === "@") {
        await Pic.pack(Pic.key(n));
        im = await createImageBitmap(Pic.b[n]);
      } else {
        im = new Image();
        im.src = Pic.url(n);
        await im.decode();
      }
    } catch (x) {
      return null;
    }
    if (!Pic.T.has(n)) {
      const t = E.tex(im, { mip: true, pre: true });
      t.asp = im.width / im.height;
      Pic.T.set(n, t);
    }
    return Pic.T.get(n);
  },
  art(k, f) {
    if (!Pic.T.has(k)) {
      const c = f(), t = E.tex(c, { mip: true, pre: true });
      t.asp = c.width / c.height;
      Pic.T.set(k, t);
    }
    return Pic.T.get(k);
  },
  free() {
    for (const t of Pic.T.values()) E.gl.deleteTexture(t);
    Pic.T.clear();
  }
};
const hexc = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mixc = (a, b, k) => "rgb(".concat(a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(","), ")");
const FAT = new Set("一二三七八九十人大小上下山水火木土牛午羊本女年乐手衣长光冬灯只外打不冰沙力头冷伞门气六心飞少了个"), thin = (t) => t.length === 1 && t > "一" && !FAT.has(t), zhFont = (t) => thin(t) ? '"GameZi","GameHan"' : '"GameHan"';
const glyphArt = (t, col) => {
  const c = document.createElement("canvas"), x = c.getContext("2d"), H = 340, C = hexc(col), F = "900 236px ".concat(/[\u4e00-\u9fff]/.test(t) ? zhFont(t) : '"GameLatin","GameHan"', ",sans-serif");
  x.font = F;
  const w = x.measureText(t).width;
  c.width = Math.ceil(w + 96);
  c.height = H;
  x.font = F;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = "round";
  const X = c.width / 2, Y = H / 2 - 4;
  x.lineWidth = 40;
  for (let i = 18; i >= 0; i--) {
    x.strokeStyle = mixc(C, [24, 10, 70], 0.78 - i * 0.012);
    x.strokeText(t, X, Y + i);
  }
  x.strokeStyle = "#fffaf0";
  x.lineWidth = 24;
  x.strokeText(t, X, Y);
  let g = x.createLinearGradient(0, Y - 110, 0, Y + 110);
  g.addColorStop(0, mixc(C, [255, 255, 255], 0.42));
  g.addColorStop(0.5, mixc(C, [255, 255, 255], 0));
  g.addColorStop(1, mixc(C, [50, 10, 90], 0.3));
  x.fillStyle = g;
  x.fillText(t, X, Y);
  x.strokeStyle = g;
  x.lineWidth = thin(t) ? 1.5 : 5;
  x.strokeText(t, X, Y);
  x.globalCompositeOperation = "source-atop";
  x.save();
  x.beginPath();
  x.rect(0, 0, c.width, Y - 14);
  x.clip();
  x.fillStyle = "rgba(255,255,255,.20)";
  x.fillText(t, X, Y);
  x.restore();
  return c;
};
const Stk = {
  add: (tex, o = {}) => Props.add("stk", Object.assign({ set: "stk", tex, w: tex.asp || 1, a: 1 }, o)),
  list: () => Props.list.filter((q) => q.set === "stk" && !q.dead && q.s > 0.01),
  shadow: () => Pic.art("#sh", () => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(14,6,40,.85)");
    g.addColorStop(0.5, "rgba(14,6,40,.45)");
    g.addColorStop(1, "rgba(14,6,40,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return c;
  })
};
