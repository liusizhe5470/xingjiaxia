"use strict";
const SIZES = { "hero.bin": 517905 };
let got = 0, total = 0;
const bar = (k) => {
  $("lb").style.width = Math.min(96, 3 + k * 93) + "%";
  $("badge").querySelector(".fg").style.strokeDashoffset = 301.6 * (1 - Math.min(0.97, k));
};
const ver = (u) => window.XV && XV[u] ? u + "?v=" + XV[u] : u;
const grab = async (u, track) => {
  const r = await fetch(ver(u));
  if (!r.ok) throw new Error(u + " " + r.status);
  if (!track || !r.body) return r.arrayBuffer();
  const rd = r.body.getReader(), P = [];
  let n = 0;
  for (; ; ) {
    const { done, value } = await rd.read();
    if (done) break;
    P.push(value);
    n += value.length;
    got += value.length;
    bar(got / total);
  }
  const o = new Uint8Array(n);
  let k = 0;
  for (const p of P) {
    o.set(p, k);
    k += p.length;
  }
  return o.buffer;
};
const broke = (x, net) => {
  Oops.put(x);
  $("load").hidden = false;
  $("load").style.opacity = 1;
  const v = /Chrom\w*\/(\d+)/.exec(navigator.userAgent), t = window.APK ? "没有加载成功，请退出游戏再打开一次。" : net ? "没有加载成功，请检查网络后刷新页面。" : "没有加载成功，请刷新页面再试。", s = document.createElement("small");
  s.style.cssText = "display:block;margin-top:6px;font:500 13px/1.4 sans-serif;opacity:.7";
  s.textContent = "".concat(window.VER || "", " ").concat(v ? "浏览器 " + v[1] : "", " ").concat(String(x && x.message || x).slice(0, 140));
  $("lt").textContent = window.tooOld || t;
  $("lt").append(s);
};
Gap.start();
const boot = async (state) => {
  Save.load();
  const S = Save.d.set;
  Voice.mode = S.mode;
  Voice.tone = S.tone || "airy";
  Voice.init();
  Pack.load();
  Snd.v = { mus: S.mus, fx: S.fx, voice: S.voice, quiet: S.quiet };
  Snd.on = S.on;
  $("usnd").setAttribute("href", S.on ? "#i-say" : "#i-mute");
  wireUI();
  Par.wire();
  Eye.wire();
  Shout.wire();
  Book.wire();
  if (state) G.seen = state.seen;
  Eye.load();
  Cloud.start();
  Title.load().then((ok) => {
    if (!ok || window.ok || window.err) return;
    document.body.classList.add("ti");
    $("title").classList.remove("off");
    $("title").classList.add("wait");
    $("task").textContent = "星甲侠正在赶来…";
    Title.show();
    $("load").style.opacity = 0;
    setTimeout(() => {
      if (!window.err) $("load").hidden = true;
    }, 520);
  });
  if (!E.init($("gl"))) {
    $("load").hidden = false;
    $("load").style.opacity = 1;
    $("lt").textContent = window.APK ? "这台平板的系统组件太旧，画不出 3D 画面。请在应用商店更新“Android System WebView”或者 Chrome，再打开游戏。" : "这个浏览器画不出 3D 画面，请换成最新版 Chrome 再打开。";
    return;
  }
  E.cv.addEventListener("webglcontextlost", (v) => {
    v.preventDefault();
    G.frozen = true;
    $("load").hidden = false;
    $("load").style.opacity = 1;
    $("lt").textContent = "画面中断了，正在重新打开…";
    setTimeout(() => location.reload(), 900);
  });
  total = SIZES["hero.bin"];
  try {
    const [hb, sb] = await Promise.all([grab("hero.bin", true), grab("sky.webp")]);
    const sky = await createImageBitmap(new Blob([sb], { type: "image/webp" }));
    await Promise.race([document.fonts.load("900 40px GameHan", "山").then(() => Promise.all([document.fonts.load("900 40px GameLatin", "A"), document.fonts.load("900 40px GameZi", "水")])), new Promise((r) => setTimeout(r, 2500))]).catch(() => {
    });
    Pack.load().then((ok) => {
      if (ok) Pack.file("st");
    });
    W.raw["sky.webp"] = Promise.resolve(sb);
    E.loadModels(Suit.buf = await E.unpack(hb));
    E.initParticles();
    W.init(sky);
  } catch (x) {
    console.error(x);
    broke(x, 1);
    return;
  }
  G.hero = new Hero();
  Mons.none();
  $("title").classList.remove("wait");
  $("task").textContent = "按住徽章，变身！";
  $("badge").querySelector(".fg").style.strokeDashoffset = 301.6;
  G.home();
  G.sim(0.016);
  G.render(0.016);
  $("lb").style.width = "100%";
  $("load").style.opacity = 0;
  document.body.classList.remove("ld");
  setTimeout(() => {
    $("load").hidden = true;
  }, 520);
  requestAnimationFrame((t) => {
    last = t;
    loop(t);
  });
  window.ok = 1;
  const c = Save.d.cnt, SEEN = new Set(SUBS.flatMap((w) => metOf(w, Save.d.prog[w] + 1))), ALL = SPECS.filter((k) => SEEN.has(k)), first = ALL.filter((k, i) => i < 4 || c[SPEC[k].id]).sort((a, b) => c[SPEC[a].id] - c[SPEC[b].id])[0], lw = SUBS.slice().sort((a, b) => Save.d.prog[b] - Save.d.prog[a]);
  if (!window.APK) {
    Ahead.run([() => Snd.grp("sfx"), () => W.warm("dusk"), () => Snd.grp("vox"), ...Title.on ? [] : [() => Mons.get(first)]]);
    return;
  }
  Mons.get(first).then(() => {
    if (G.phase === "title") G.home();
  });
  Pack.load().then((ok) => {
    if (ok) for (const k of ["a", ...Save.d.tale ? [] : ["t0"]]) Pack.file(k);
  });
  (async () => {
    for (const n of ["sfx", "vox", "vox2", "vox3", "zoo", "sup"]) await Snd.grp(n);
    Snd.need("title");
    await Xf.get(lw[0]);
    for (const k of ALL) if (k !== first) await Mons.get(k);
    for (const w of lw) await Xf.get(w);
    Chief.load();
    Snd.need("boss");
    await Snd.grp("win");
    for (const n in THEMES) await W.warm(n);
    for (const n of /* @__PURE__ */ new Set(["isle_zh", "isle_en", "isle_ma", "isle_n", "lock", "crown", "chest", "chest2", ...Object.values(HANZI), ...WORDS3, ...WORDS4, "apple", "star", "whistle", "balloon", "smile", "fire", "water", "rock", "wind"])) {
      const i = new Image();
      i.src = "pic/".concat(n, ".webp");
    }
  })();
};
const hot = window.host_ && host_.hot;
try {
  hot && hot.snapshot && hot.snapshot(() => ({ seen: G.seen }));
} catch (x) {
}
const run = (d) => boot(d || {}).catch((x) => {
  console.error(x);
  window.err = String(x.message || x);
  broke(x);
});
hot && hot.ready ? hot.ready(run) : run(hot && hot.data);
