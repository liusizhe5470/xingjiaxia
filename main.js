"use strict";
const SIZES = { "core.bin": 1578523, "m1.bin": 494964, "m2.bin": 197276, "m3.bin": 407496, "m4.bin": 210883, "xs.bin": 253396, "xz.bin": 840372, "xe.bin": 531622, "m5.bin": 254482, "m6.bin": 321322, "m7.bin": 204388, "m8.bin": 192756 };
let got = 0, total = 0;
const bar = (k) => {
  $("lb").style.width = Math.min(96, 3 + k * 93) + "%";
  $("badge").querySelector(".fg").style.strokeDashoffset = 301.6 * (1 - Math.min(0.97, k));
};
const grab = async (u, track) => {
  const r = await fetch(u);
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
  const c = Save.d.cnt, far = Math.max(...SUBS.map((w) => Save.d.prog[w])), ALL = SPECS.filter((k, i) => i < (far > 29 ? 8 : far > 14 ? 6 : 4)), first = ALL.filter((k, i) => i < 4 || c[SPEC[k].id]).sort((a, b) => c[SPEC[a].id] - c[SPEC[b].id])[0], f1 = SPEC[first].file;
  total = SIZES["core.bin"] + SIZES[f1];
  try {
    const [mb, m1, sb] = await Promise.all([grab("core.bin", true), grab(f1, true), grab("sky.webp")]);
    const sky = await createImageBitmap(new Blob([sb], { type: "image/webp" }));
    await Promise.race([document.fonts.load("900 40px GameHan", "山").then(() => Promise.all([document.fonts.load("900 40px GameLatin", "A"), document.fonts.load("900 40px GameZi", "水")])), new Promise((r) => setTimeout(r, 2500))]).catch(() => {
    });
    Pack.load().then((ok) => {
      if (ok) Pack.file("a");
    });
    E.loadModels(await E.unpack(mb));
    E.loadModels(await E.unpack(m1), "mon_" + first);
    E.initParticles();
    W.init(sky);
  } catch (x) {
    console.error(x);
    broke(x, 1);
    return;
  }
  G.hero = new Hero();
  const sk = THEMES[SPEC[first].theme].sky;
  Mons.ok[first] = new Monster(first);
  Mons.p[first] = Promise.resolve(true);
  if (sk !== "sky.webp") grab(sk).then((b) => createImageBitmap(new Blob([b], { type: "image/webp" }))).then((i) => {
    W.addSky(sk, i);
    if (G.phase === "battle" && G.mon.key === first) W.theme(SPEC[first].theme);
  }).catch(() => {
  });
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
  if (!Save.d.tale) Pack.job && Pack.job.then((ok) => {
    if (ok) Pack.file("t");
  });
  (async () => {
    for (const n of ["sfx", "vox", "zoo", "sup"]) await grab("snd/".concat(n, ".mp3")).then((b) => Snd.give(n, b)).catch(() => {
    });
    Snd.need("title");
    const lw = SUBS.slice().sort((a, b) => Save.d.prog[b] - Save.d.prog[a]);
    await Xf.get(lw[0]);
    for (const k of ALL) if (k !== first) await Mons.get(k);
    for (const w of lw) await Xf.get(w);
    Snd.need("boss");
    await grab("snd/win.mp3").then((b) => Snd.give("win", b)).catch(() => {
    });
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
