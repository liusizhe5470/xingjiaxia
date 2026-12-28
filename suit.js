"use strict";
const SUITS = [[16734738, 16747044, 16733200, 16747044, 0, 16773596, 1, 2568555, 16751135, 16769658, 3, 8386303, 823176, 3137732, "", 16773596], [11030048, 15769702, 10109977, 14716242, 21, 16179908, 1, 2831696, 13206572, 16767370, 3, 16757847, 9179680, 16734788, "sfin,pad,padrim,pack,packg,comet,chstar", 16312524], [10465746, 15923199, 9413832, 15003131, 20, 3108336, 0, 1714002, 4892927, 13167871, 20, 7332095, 1525448, 6795519, "sfin,pad,padrim,pack,packg,comet,chstar", 16054527], [14716432, 16767332, 14190092, 16764751, 29, 16774368, 1, 4661628, 11866655, 16734784, 0, 16773280, 10227490, 16730682, "sfin,pad,padrim,pack,packg,comet,chstar", 16774368], [5972684, 11764991, 4855984, 9789685, 0, 15721727, 1, 2232642, 9383920, 15910143, 22, 14916351, 13799436, 16770428, "sfin,pack,packg,comet,chstar,gfin", 15721727], [11012636, 16727350, 9177624, 15608362, 0, 15133685, 20, 2756632, 16734728, 16769626, 0, 16761402, 15759368, 16769130, "sfin,pack,packg,comet,chstar,gfin", 16054015], [11853055, 16777215, 10145016, 16186623, 27, 11124980, 20, 2375806, 7129343, 15400191, 22, 10942207, 1455796, 6264063, "sfin,pad,padrim,pack,packg,comet,chstar,gfin", 16186367], [16730682, 16752688, 3837183, 9067765, 0, 16777215, 1, 3483758, 16756768, 16771466, 3, 16777215, 16732240, 16765514, "sfin,pad,padrim,pack,packg,comet", 16777215], [1187178, 3363030, 989272, 2770366, 0, 16762442, 29, 725040, 16754716, 16771212, 29, 16770442, 13142538, 16773024, "sfin,pack,packg,comet,chstar", 16773324], [2918952, 9099342, 8014372, 12420680, 25, 15916978, 1, 3876888, 4169768, 12906088, 25, 14745458, 14707216, 16761422, "sfin,pad,padrim,pack,packg,comet,chstar,gfin,earstar", 15916978], [16732056, 16758486, 3589298, 11859690, 24, 16775922, 1, 7612751, 16723798, 16752824, 24, 16773274, 16760348, 16774054, "sfin,pad,padrim,pack,packg,comet,chstar,gfin,earstar", 16775922], [13884652, 16777215, 13424360, 16777215, 27, 2386158, 0, 2898262, 16738834, 16757862, 0, 8188671, 15614994, 16751696, "sfin,ear,earstar,pad,padrim,pack,packg,comet,chstar", 16777215], [2757768, 13650136, 1841776, 8010464, 0, 9236735, 1, 789030, 16753692, 16773280, 29, 16750322, 16732096, 5953791, "sfin,earstar,pad,padrim,pack,packg,comet,chstar", 14219519], [4168940, 12906239, 3838176, 11067647, 0, 16777215, 19, 1786750, 5619199, 15006719, 17, 13040383, 13638708, 16744328, "sfin,pad,padrim,pack,packg,comet,chstar,gfin,earstar", 16777215], [14164506, 16734792, 1725660, 5018879, 23, 16764710, 23, 2371708, 2074692, 8840822, 23, 16777215, 1347648, 8842876, "sfin,pad,padrim,pack,packg,comet,chstar,gfin", 16769658], [16771538, 16777215, 16770252, 16777215, 27, 16763726, 29, 8680672, 16743068, 16766112, 27, 16765684, 16734826, 6994175, "sfin,pad,padrim,pack,packg,comet,chstar", 16775924]];
MAT.push([0.24, 0.5, 0.65, 0, 0], [0.3, 0.46, 0.55, 0, 0], [0.06, 0, 1, 0.55, 0.16], [0.24, 0, 0.75, 0.1, 0], [0.18, 0, 1, 0.45, 0], [0.5, 0, 0.3, 0.45, 0], [0.9, 0, 0.05, 0.65, 0.04], [0.26, 0.08, 1, 0.2, 0], [0.4, 0, 0.2, 0.2, 1.05], [0.24, 0.46, 0.7, 0, 0]);
const Suit = {
  k: 0,
  job: {},
  buf: null,
  now: () => Rank.of(owned()).tier,
  seen: (k) => Save.d.look.includes("su" + k),
  url: (n, k = Suit.k) => k ? "t/s".concat(k, "_").concat(n.replace(/^cut_[kfs]$/, "cut_h").replace(/^cut_a$/, "cut_w"), ".webp") : n === "face" ? "hface.webp" : "t/".concat(n, ".webp"),
  // 换一张图；取不到（断网）就用平常的那张
  im(e, n, k = Suit.k) {
    e.onerror = () => {
      e.onerror = null;
      e.classList.remove("su");
      e.src = Suit.url(n, 0);
    };
    e.src = Suit.url(n, k);
    return e;
  },
  // 开头画面和小故事里的全身像。新战甲的图四周多留了边（头上的东西更高），按比例放大一点，身子才和原来一样大
  file: (k = Suit.k) => Suit.url("hero", k).slice(2),
  big(e, k = Suit.k) {
    const f = k ? "left:-6.13%;top:-22.44%;width:117.92%;height:122.44%;max-width:none" : "";
    e.style.cssText = f;
    e.onerror = () => {
      e.onerror = null;
      e.style.cssText = "";
      e.src = "t/hero.webp";
    };
    e.src = Suit.url("hero", k);
    return e;
  },
  // 大招用的两张特写，开打以前先取好
  cuts() {
    for (const n of Suit.k ? ["cut_h", "cut_w"] : []) {
      const i = new Image();
      i.src = Suit.url(n);
    }
  },
  lin: (h) => [16, 8, 0].map((s) => {
    const c = (h >> s & 255) / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }),
  enc: (v) => Math.round((v <= 31308e-7 ? Math.max(0, v) * 12.92 : 1.055 * Math.pow(Math.min(1, v), 1 / 2.4) - 0.055) * 255),
  ss: (a, b, x) => {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  },
  mix: (a, b, t) => a.map((v, i) => v + (b[i] - v) * t),
  RB: [16730952, 16751148, 16768060, 5230682, 4170495, 10117874],
  rb(t) {
    t = clamp(t) * 5;
    const i = Math.min(4, t | 0), R = Suit.RBL || (Suit.RBL = Suit.RB.map(Suit.lin));
    return Suit.mix(R[i], R[i + 1], t - i);
  },
  // 主色：n 是身体的哪一块（头 0、胸 1、腰 2、肩 3、手 4、腿 5、脚 6），t 从下到上，p 是位置。和 src/suits.h 的 mainc 一样
  main(k, C, n, t, p) {
    if (k === 7) {
      const R = Suit.rb, y = p[1];
      return n === 0 ? Suit.mix(R(0), R(0.17), t) : n === 1 ? Suit.mix(R(0.4), R(0.24), t) : n === 2 ? R(0.52) : n === 3 ? Suit.mix(R(0.1), R(0.22), clamp(y * 2 + 0.5)) : n === 4 ? Suit.mix(R(0.42), R(0.62), clamp(-y / 0.44)) : n === 5 ? Suit.mix(R(0.72), R(0.84), clamp(-y / 0.44)) : Suit.mix(R(0.9), R(1), clamp(-y * 3 + 0.3));
    }
    const a = C[n > 3 ? 2 : 0], b = C[n > 3 ? 3 : 1];
    if (k === 12) {
      const [x, y, z] = p, v = 0.5 + 0.5 * Math.sin(x * 3.1 + 1.3 * Math.sin(y * 3.7 + n) + z * 2.3);
      return Suit.mix(Suit.mix(a, b, clamp(t * 0.45 + v * 0.62)), C.sky, 0.42 * clamp(Math.sin(y * 4.3 - x * 2.2 + z * 3)));
    }
    return Suit.mix(a, b, t);
  },
  // 平常的身体重新上色，去掉这一套不要的零件
  paint(k) {
    const S = SUITS[k], B = Suit.buf.slice(0), h = new Uint32Array(B, 0, 4), js = JSON.parse(new TextDecoder().decode(new Uint8Array(B, 16, h[1]))), vo = 16 + h[1], U = new Uint8Array(B), D = new DataView(B), C = S.map((v) => typeof v === "number" && v > 99 ? Suit.lin(v) : v);
    C.sky = Suit.lin(3116287);
    const ss = Suit.ss, drop = new Set(S[14].split(",")), M = {}, up = (y) => 1 - ss(0, -0.42, y), BIG = { helm: [0, (p) => ss(-0.4, 0.5, p[1] - 0.52)], chest: [1, (p) => ss(0.1, 0.65, p[1])], plates: [2, (p) => ss(0.1, 0.65, p[1])], pad: [3, (p) => ss(-0.24, 0.36, p[1])], gaunt: [4, (p) => up(p[1])], shin: [5, (p) => up(p[1])], foot: [6, (p) => up(p[1])] }, d = (t) => Suit.mix(C[8], C[9], t), limb = k === 9;
    for (const P of js.hero.P) {
      const n = P[0], mt = P[3];
      if (drop.has(n)) continue;
      let f = null;
      const big = BIG[n];
      if (big) {
        f = (p) => Suit.main(k, C, big[0], big[1](p), n === "helm" ? [p[0], p[1] - 0.52, p[2] - 0.02] : p);
        M[n] = limb && big[0] > 3 ? 0 : S[4];
      } else if (n === "fist" && (S[6] === 20 || S[6] === 29 || k === 2 || k === 11 || k === 12)) {
        const c = Suit.lin(k === 8 ? 16773324 : 16054271);
        f = () => c;
        M[n] = 1;
      } else if (n === "chin") {
        f = () => C[15];
        M[n] = k === 14 ? 23 : k === 13 ? 19 : 1;
      } else if (mt === 1) {
        f = () => C[5];
        M[n] = S[6];
      } else if (mt === 2) f = () => C[7];
      else if (n === "sfin") {
        f = (p) => d(ss(0.1, -0.95, p[2] - 0.02));
        M[n] = S[10];
      } else if (n === "gfin") {
        const c = d(0.45);
        f = () => c;
        M[n] = S[10];
      } else if (mt === 3) {
        const c = d(0.55);
        f = () => c;
        M[n] = S[10];
      } else if (mt === 4) f = k === 7 || k === 15 ? (p) => Suit.rb(0.5 + 0.5 * Math.sin(Math.atan2(p[0], p[2]))) : (p) => Suit.mix(C[12], C[13], ss(0.58, 0.84, p[1]));
      else if (mt === 6) f = () => C[11];
      if (!f) continue;
      for (let i = 0, o = vo + P[4] * 16; i < P[5]; i++, o += 16) {
        const p = [0, 1, 2].map((a) => P[8 + a] + D.getUint16(o + a * 2, true) / 65535 * P[11 + a]);
        let c = f(p);
        if (big && big[0] < 2 && U[o + 12] < 200) c = c.map((v) => v * 0.3);
        for (let a = 0; a < 3; a++) U[o + 12 + a] = Suit.enc(c[a]);
        if (n === "helm" && p[2] < 0.14 && Math.abs(p[0]) > 0.24) {
          const r = Math.hypot(p[1] - 0.48, p[2] + 0.03), k2 = r < 0.24 ? 125 : Math.min(205, 125 + (r - 0.24) * 950);
          if (U[o + 11] < k2) U[o + 11] = k2;
        } else if (n === "chest" && U[o + 11] < 150 && (p[2] < -0.2 || p[2] > 0.2)) U[o + 11] = 150;
      }
    }
    E.loadModels(B, "hero" + k);
    const m = E.models["hero" + k];
    m.parts = m.parts.filter((p) => !drop.has(p.n));
    for (const p of m.parts) if (M[p.n] !== void 0) p.mat = M[p.n];
    return m;
  },
  load(k) {
    if (!k) return Promise.resolve(E.models.hero);
    return Suit.job[k] || (Suit.job[k] = (async () => {
      const b = await E.unpack(await grab("suit".concat(k, ".bin"))), m = Suit.paint(k);
      E.loadModels(b, "suit");
      m.parts.push(...E.models.suit.parts);
      for (const p of E.models.suit.parts) if (!m.part[p.n]) m.part[p.n] = p;
      delete E.models.suit;
      return m;
    })().catch((x) => {
      delete Suit.job[k];
      return null;
    }));
  },
  // 穿上第 k 套。取不到就还穿原来的
  async wear(k) {
    const m = await Suit.load(k);
    if (!m || !G.hero) return false;
    Suit.k = k;
    Rank.tier = k;
    G.hero.m = m;
    for (const e of document.querySelectorAll("img.hf")) Suit.im(e, "face");
    if (Title.hr) Suit.big(Title.hr.querySelector("img"));
    return true;
  },
  // 平时：该穿哪套就穿哪套
  sync() {
    const k = Suit.now();
    return k === Suit.k ? Promise.resolve(true) : Suit.wear(k);
  },
  // 收到的件数刚好够换新的一套
  due: () => {
    const k = Suit.now();
    return k > 0 && k > Suit.k && !Suit.seen(k) ? k : 0;
  },
  mark(k) {
    const r = Rank.of(owned());
    Save.see(["su" + k, ...r.tier === k ? ["rk" + r.k] : []].filter((x) => !Save.d.look.includes(x)));
  },
  /* 刚拿到武器，件数够了：当场换上新的一套。先发光，旧的收起来，新的一件一件飞到身上 */
  async show() {
    const k = Suit.due(), r = G.run;
    if (!k) return;
    const [m] = await Promise.all([Promise.race([Suit.load(k), pause(6)]), Promise.race([W.need("dusk"), pause(6)])]);
    if (!m || G.run !== r) return;
    const h = G.hero, M = G.mon, th = W.th, was = [M.vis, h.pos.slice(), h.ry, G.phase, G.night, G.pow];
    page("none");
    Props.clear();
    G.phase = "suit";
    UI.skip(true);
    await G.transform(k);
    if (G.run !== r) return new Promise(() => {
    });
    UI.skip(false);
    UI.bars(false);
    UI.white(0.6, 0.4);
    W.theme(th);
    M.vis = was[0];
    h.pos = was[1];
    h.ry = was[2];
    G.phase = was[3];
    G.night = E.env.night = was[4];
    G.pow = E.env.pow = was[5];
    G.dim = E.env.dim = 1;
    h.ready = 1;
    h.wind = 1;
    h.stop();
    Cam.to(WIDE, 0);
    Snd.want = null;
  },
  // 收藏里点开一套：大图、名字、念一遍
  card(k, has) {
    const n = Rank.T[k * 3], a = el("div", "sf-a sf-w2" + (has ? "" : " no")), b = el("div", "sf-b"), p = el("div", "sf-h2"), im = el("img");
    p.append(im);
    a.append(p);
    im.alt = "";
    Suit.big(im, k);
    b.append(el("h2", "", has ? Rank.N[k] : "还没拿到"), el("p", "", has ? k === Suit.now() ? "现在穿的就是这一套。" : k ? "收到 ".concat(n, " 件武器的时候换上的。") : "一开始穿的战甲。" : "收到 ".concat(n, " 件武器，就能换上它。现在 ").concat(owned(), " 件。")));
    Shelf.sheet("", a, b);
    if (has) Voice.say("sh_r" + k, { show: false });
  },
  // 网页版：快要换新的了，提前取好
  ahead() {
    const n = owned(), k = Suit.now(), r = Rank.T[k * 3 + 3];
    if (k > 14 || r - n > 3) return 0;
    new Image().src = Suit.url("face", k + 1);
    return Suit.load(k + 1);
  },
  /* 会动的零件：玩具队长的发条钥匙自己转，宇宙传说的小行星绕着转，喷气背包的火苗一跳一跳 */
  move(h, p, S) {
    if (p.n === "key") {
      const a = h.t * 1.5, y = 0.36;
      M4.trs(S, y * Math.sin(a), y * (1 - Math.cos(a)), 0, 0, 0, a, 1, 1, 1);
      return S;
    }
    if (p.n === "orb") {
      const a = h.t * 0.35, y = 0.3;
      M4.trs(S, y * Math.sin(a), y * (1 - Math.cos(a)), 0, 0, 0, a, 1, 1, 1);
      return S;
    }
    if (p.n === "flame") {
      const k = 1 + 0.16 * Math.sin(h.t * 23) + 0.08 * Math.sin(h.t * 41), y = -0.26;
      M4.trs(S, 0, y * (1 - k), 0, 0, 0, 0, 1, k, 1);
      return S;
    }
    return void 0;
  },
  // 身边飘的小光点，不多，也不闪
  AU: { 4: [2.2, 1, [0.86, 0.62, 1]], 5: [5, 0, [1, 0.55, 0.18]], 6: [2.6, 1, [0.8, 0.95, 1]], 8: [2.6, 1, [1, 0.86, 0.4]], 12: [2.4, 1, [0.72, 0.9, 1]], 13: [3, 1, [0.9, 0.98, 1]], 15: [3, 1, null] },
  aura(h, dt) {
    const A = Suit.AU[Suit.k];
    if (!A || !h.vis || h.asm || dt <= 0 || Math.random() > A[0] * dt) return;
    const p = h.at("chest", rand(-1, 1), rand(-0.1, 1.5), rand(-0.5, 0.1)), c = A[2] || Rank.hue(Math.random()), hot = Suit.k === 5;
    E.spawn({ p, v: [rand(-0.15, 0.15), hot ? rand(0.5, 1.1) : Suit.k === 13 ? rand(-0.5, -0.2) : rand(-0.05, 0.25), 0], img: A[1], s: hot ? rand(0.03, 0.07) : rand(0.05, 0.1), life: rand(0.7, 1.3), c, a: 0.8, vr: hot ? 0 : 1.5 });
  }
};
Rank.C = SUITS.map((S, k) => k === 0 ? null : k === 7 || k === 15 ? 1 : [S[12], S[13]].map((h) => [16, 8, 0].map((s) => (h >> s & 255) / 255)));
Hero.prototype.partMat = function(p, m, S) {
  return Suit.k ? Suit.move(this, p, S) : void 0;
};
{
  const up = Hero.prototype.update;
  Hero.prototype.update = function(dt) {
    up.call(this, dt);
    Suit.aura(this, dt);
  };
}
