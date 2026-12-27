"use strict";
const Say = {
  // 收反馈的地址，网页版打包的时候填。没填的版本发不了：安装包给二维码，别的让家长复制下来，发到公众号
  to: "api/feedback",
  ver: "12.0",
  kinds: ["声音", "太难或太简单", "画面", "卡住、打不开", "想要新内容", "其他"],
  isles: ["汉字岛", "英语岛", "数字岛"],
  mk(t, c, x) {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x !== void 0) e.textContent = x;
    return e;
  },
  // 什么设备：只看得出牌子和系统
  dev() {
    const u = navigator.userAgent, i = /iPhone|iPad/.exec(u), v = /OS (\d+[_\d]*) like/.exec(u), a = /Android ([\d.]+)(?:; ([^;)]+))?/.exec(u), pad = /Macintosh/.test(u) && navigator.maxTouchPoints > 1, w = /MicroMessenger/.test(u), c = /(?:Chrome|CriOS)\/(\d+)/.exec(u);
    return (i ? i[0] + " iOS " + (v ? v[1].replace(/_/g, ".") : "") : a ? "Android " + a[1] + " " + (a[2] || "").replace(/\s*(Build|wv\b).*$/, "").trim() : pad ? "iPad" : /Macintosh/.test(u) ? "Mac" : /Windows/.test(u) ? "Windows" : "other").trim() + (w ? " WeChat" : c ? " Chrome " + c[1] : "");
  },
  info() {
    const L = G.L, k = (w) => SUBS.indexOf(w);
    return { v: Say.ver, from: window.APK ? "apk" : Say.to ? "web" : "try", dev: Say.dev(), scr: "".concat(innerWidth, "x").concat(innerHeight, "@").concat(window.devicePixelRatio || 1, " q").concat(Math.round(E.q * 100)), l: SUBS.map((w) => Save.d.prog[w] || 0), at: L ? [k(L.w), L.i + 1] : null, err: Oops.L.slice(-5) };
  },
  // 同一份信息，写成家长看得懂的话
  lines(I) {
    return ["游戏版本 ".concat(I.v, "，").concat({ apk: "安装包", web: "网页版" }[I.from] || "试玩链接"), "设备 ".concat(I.dev), "屏幕大小和清晰度 ".concat(I.scr), I.l ? "过了几关：".concat(I.l.map((n, i) => "".concat(Say.isles[i], " ").concat(n)).join("，")).concat(I.at ? "。最近玩的是".concat(Say.isles[I.at[0]], "第 ").concat(I.at[1], " 关") : "") : "", I.err.length ? "报错 ".concat(I.err.join("；")) : I.l ? "没有报错" : ""].filter(Boolean);
  },
  async copy(x) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(x);
        return true;
      }
    } catch (e) {
    }
    const a = Say.mk("textarea");
    a.value = x;
    a.style.cssText = "position:fixed;left:0;top:0;opacity:0;font-size:16px;-webkit-user-select:text;user-select:text";
    document.body.appendChild(a);
    a.focus();
    a.setSelectionRange(0, x.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
    }
    a.remove();
    return ok;
  },
  async call(q, o) {
    const c = window.AbortController ? new AbortController() : null, t = setTimeout(() => c && c.abort(), 12e3);
    try {
      const r = await fetch(Say.to + q, Object.assign({ cache: "no-store", signal: c ? c.signal : void 0 }, o));
      return await r.json();
    } catch (x) {
      return null;
    } finally {
      clearTimeout(t);
    }
  },
  // 收反馈的地方开着没有
  async up() {
    if (!Say.to) return false;
    const r = await Say.call("?ping=1");
    return !!(r && r.ok);
  },
  form(box, I) {
    const mk = Say.mk, S = Say.f = { I, kind: "", box }, k = mk("div", "sg"), t = S.t = mk("textarea"), c = S.c = mk("input"), d = mk("details", "dts"), l = S.l = mk("p", "fbl"), go = S.go = mk("button", "pb2", "发送"), cp = S.cp = mk("button", "pb2 g", "复制"), m = S.m = mk("p", "fbm"), r = mk("div", "rw");
    box.innerHTML = "";
    box.className = "fbk";
    k.setAttribute("role", "group");
    k.setAttribute("aria-label", "是哪一类");
    m.setAttribute("role", "status");
    t.maxLength = 500;
    t.placeholder = "比如：英语岛第 12 关，单词念得太快，孩子听不清。";
    t.setAttribute("aria-label", "您的意见");
    c.maxLength = 60;
    c.placeholder = "联系方式（可不填，只用来回复您）";
    c.setAttribute("aria-label", "联系方式，可以不填");
    const pick = () => {
      k.innerHTML = "";
      Say.kinds.forEach((n) => {
        const b = mk("button", "", n);
        b.setAttribute("aria-pressed", String(S.kind === n));
        b.onclick = () => {
          S.kind = S.kind === n ? "" : n;
          pick();
        };
        k.appendChild(b);
      });
    };
    pick();
    d.appendChild(mk("summary", "", "会一起发出的信息"));
    d.appendChild(l);
    go.onclick = Say.send;
    cp.onclick = async () => {
      const ok = await Say.copy(Say.text());
      Say.tell(ok ? "复制好了。请打开微信，粘贴发给公众号「思哲与创富」。" : "没有复制成功，请截一张图，发给公众号「思哲与创富」。", !ok);
    };
    t.oninput = Say.look;
    r.appendChild(go);
    r.appendChild(cp);
    [mk("h3", "", "哪里需要改进？"), mk("p", "", "先选一类，再写一两句就行。"), k, t, c, d, r, m].forEach((e) => box.appendChild(e));
    Say.look();
    Say.mode(null);
    Say.up().then((ok) => Say.f === S && Say.mode(ok));
  },
  // ok 是真的：能发。假的：发不了，改成复制
  mode(ok) {
    const S = Say.f;
    S.up = ok;
    S.go.hidden = ok === false;
    S.cp.hidden = ok !== false;
    if (ok === false) Say.tell("这里现在发不出去。写好以后点“复制”，再打开微信，粘贴发给公众号「思哲与创富」。");
  },
  look() {
    const S = Say.f;
    S.l.textContent = Say.lines(S.I).join("。") + "。不会发出孩子的名字和学习记录。";
    S.go.disabled = S.cp.disabled = S.busy || S.t.value.trim().length < 2;
  },
  tell(x, bad) {
    const m = Say.f.m;
    m.textContent = x;
    m.classList.toggle("bad", !!bad);
  },
  text() {
    const S = Say.f;
    return ["【星甲侠意见反馈】".concat(S.kind || "其他"), S.t.value.trim(), S.c.value.trim() ? "联系方式：" + S.c.value.trim() : "", ...Say.lines(S.I)].filter(Boolean).join("\n");
  },
  async send() {
    const S = Say.f;
    if (S.busy) return;
    S.busy = true;
    Say.look();
    Say.tell("正在发送…");
    const r = await Say.call("", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: S.kind || "其他", text: S.t.value.trim(), contact: S.c.value.trim(), info: S.I }) });
    S.busy = false;
    if (r && r.ok) {
      S.t.value = S.c.value = "";
      Say.tell("收到了，谢谢您！");
    } else if (r && r.why === "many") Say.tell("刚才已经发了好几条，请过一个小时再发。", true);
    else {
      Say.tell("没有发出去，您写的还在。可以再点一次“发送”，或者点“复制”，粘贴发给公众号「思哲与创富」。", true);
      S.cp.hidden = false;
    }
    Say.look();
  },
  // 家长后台里的这一页。写了一半切走再回来，写的还在
  open() {
    const b = $("say"), I = Say.info();
    if (window.APK) return SayQR(b, Say.lines(I), Say.link(I));
    if (Say.f && Say.f.box === b) {
      Say.f.I = I;
      Say.look();
      if (!Say.f.up) Say.up().then(Say.mode);
      return;
    }
    Say.form(b, I);
  },
  // 安装包不联网：把信息放进网址，变成二维码，家长用手机扫开那一页接着写
  link(I) {
    const a = (s) => encodeURIComponent(String(s).replace(/[^\x20-\x7e]+/g, " ").trim());
    return "https://xingjiaxia.com/fb.html#v=".concat(a(I.v), "&f=").concat(I.from, "&d=").concat(a(I.dev.slice(0, 48)), "&s=").concat(a(I.scr), "&l=").concat(I.l.join(".")).concat(I.at ? "&p=".concat(I.at.join(".")) : "").concat(I.err.length ? "&e=".concat(a(I.err[I.err.length - 1].slice(0, 110))) : "");
  },
  read(h) {
    const q = {};
    h.replace(/^#/, "").split("&").forEach((x) => {
      const i = x.indexOf("=");
      if (i > 0) try {
        q[x.slice(0, i)] = decodeURIComponent(x.slice(i + 1)).slice(0, 200);
      } catch (e) {
      }
    });
    if (!q.v) return null;
    const n = (s) => (s || "").split(".").map((v) => Math.min(99, v | 0));
    return { v: q.v.slice(0, 12), from: q.f === "apk" ? "apk" : "web", dev: q.d || "", scr: q.s || "", l: n(q.l).concat([0, 0, 0]).slice(0, 3), at: q.p ? [Math.min(2, n(q.p)[0]), n(q.p)[1] | 0] : null, err: q.e ? [q.e] : [] };
  }
};
