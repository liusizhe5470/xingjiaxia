"use strict";
const KEYI = "xingjiaxia-eye";
const CALLS = {
  cat: ["meow", "小猫", []],
  dog: ["woof", "小狗", ["pig"]],
  pig: ["oink", "小猪", ["dog", "cow", "bee", "frog"]],
  cow: ["moo", "奶牛", ["pig", "bee"]],
  bee: ["buzz", "小蜜蜂", ["pig", "cow"]],
  hen: ["cluck", "母鸡", ["duck", "bird", "frog"]],
  duck: ["quack", "小鸭子", ["hen", "bird", "frog"]],
  bird: ["tweet", "小鸟", ["hen", "duck"]],
  frog: ["ribbit", "青蛙", ["hen", "duck", "pig", "sheep"]],
  sheep: ["baa", "小羊", ["horse", "frog"]],
  horse: ["neigh", "小马", ["sheep"]]
};
Object.assign(LINES, {
  r_far: "走到窗户旁边，看看外面最远的地方。",
  r_see: "找一找，最远的地方有什么呀？",
  r_wink: "眨眨眼睛，再看看远处。",
  r_up: "站起来，伸个大大的懒腰，再看看远处。",
  r_half: "电已经充了一半啦！别看屏幕，接着看远处。",
  r_sip: "去喝一口水吧，慢慢喝。",
  r_far2: "再看看窗外最远的地方，马上就充满啦！",
  r_back: "回来吧，我们来玩一个闭着眼睛的游戏！",
  r_shut: "闭上眼睛，听一听，谁在叫？",
  r_open: "睁开眼睛！刚才是谁在叫？",
  r_more: "再听一次！",
  r_yes: "答对啦！",
  r_full: "电充满啦，我们接着玩！",
  last: "今天再打一关，就要休息啦！",
  over: "今天玩够啦！星甲侠要睡觉了，我们明天再来玩吧！"
});
for (const k in CALLS) LINES["r_" + k] = "是".concat(CALLS[k][1], "在叫！");
Rec.groups.push(["休息时说的话", ["rest", "r_far", "r_see", "r_wink", "r_up", "r_half", "r_sip", "r_far2", "r_back", "r_shut", "r_open", "r_more", "r_yes", ...Object.keys(CALLS).map((k) => "r_" + k), "r_full", "last", "over"]]);
const Eye = {
  /* 存在这台设备上。a 这一阵玩了多少秒  l 最后在玩的时刻  b 装上新版那天，之前已经玩的不算
     d、u 家长今天多给的时间  z 今天最后一关打完了  r 这次休息从什么时候开始 */
  LEN: 300,
  s: { a: 0, l: 0 },
  job: 0,
  st: "",
  at: "",
  then: null,
  fin: false,
  told: 0,
  t: 0,
  lab: "",
  hid: false,
  src: null,
  n: 0,
  wl: null,
  load() {
    const o = Disk.json(KEYI);
    Eye.s = Object.assign({ a: 0, l: 0 }, o && typeof o === "object" ? o : { b: [Day.now(), Eye.log()] });
    Eye.rested();
    Eye.look();
  },
  keep() {
    Disk.set(KEYI, JSON.stringify(Eye.s));
  },
  look() {
    E.soft = !!Save.set.soft;
    document.body.classList.toggle("sf", E.soft);
    $("soft").hidden = !E.soft;
  },
  /* ---------- 计时 ---------- */
  log(k = Save.kid) {
    const L = (k.log || {})[Day.now()];
    return +(L && L.t) || 0;
  },
  // 今天一共玩了多少秒，几台设备加在一起
  total() {
    const b = Eye.s.b, me = Eye.log() + (Save.trial ? 0 : Play.a);
    if (b && b[0] === Day.now()) {
      if (me < b[1]) b[1] = 0;
      return me - b[1];
    }
    return Cloud.same().reduce((n, o) => n + Eye.log(o), me);
  },
  cap() {
    const n = Save.set.day * 60, s = Eye.s;
    return !n ? Infinity : s.d !== Day.now() ? n : s.u < 0 ? Infinity : Math.max(n, s.u);
  },
  over() {
    const c = Eye.cap();
    return !Save.trial && c < Infinity && (Eye.s.z === Day.now() || Eye.total() >= c);
  },
  due: () => !Save.trial && Save.set.rest > 0 && Eye.s.a >= Save.set.rest * 60,
  // 再打一关，今天的时间就差不多用完了（一关多久，照今天的平均数算）
  near() {
    const c = Eye.cap(), L = Save.kid.log[Day.now()] || {}, one = clamp(L.lv ? L.t / L.lv : 240, 120, 360);
    return !Save.trial && c < Infinity && Eye.total() + one * 0.6 >= c;
  },
  now: () => Eye.over() ? "over" : Eye.due() ? "due" : Eye.near() ? "near" : "",
  // 五分钟以上没玩，就算歇过了
  rested() {
    if (Math.abs(Date.now() - Eye.s.l) > Eye.LEN * 1e3) {
      Eye.s.a = 0;
      Eye.s.r = 0;
    }
  },
  tick(dt) {
    if (Save.trial) return;
    Eye.rested();
    Eye.s.a += dt;
    Eye.s.l = Date.now();
    if ((Eye.t += dt) < 1) return;
    Eye.t = 0;
    if (["title", "isle", "map", "bag"].includes(G.phase) || Pet.calm()) {
      if (!Eye.gate(Eye.here())) Eye.tag();
    } else if (G.phase === "card") Eye.tag();
  },
  gate(then) {
    if (Eye.over()) Eye.bye();
    else if (Eye.due()) Eye.rest(then);
    else return false;
    return true;
  },
  // 歇完以后回到哪里
  here() {
    const p = G.phase, s = G.sub, c = G.mapCh;
    return p === "title" ? R.home : p === "bag" ? () => R.bag(Shelf.w0, Shelf.from) : p === "pet" ? () => R.pet(s) : s ? () => R.map(s, c) : () => R.isles(true);
  },
  // 快到时间了，页面上的字跟着变
  tag() {
    const n = Save.trial ? "" : Eye.now(), p = G.phase;
    if (p === "isle") document.querySelector("#isle .ttl").textContent = n === "near" ? "今天还能打一关！" : "选一座小岛吧！";
    else if (p === "map" && n === "near") $("mrg").textContent = "今天还能打一关！";
    else if (p === "card" && Eye.lab) {
      $("agb").textContent = { over: "今天收工啦", due: "休息一下", near: "今天最后一关" }[n] || Eye.lab;
      $("again").hidden = Eye.hid && n !== "over";
      $("home").parentNode.hidden = n === "over";
    }
  },
  tell() {
    if (Eye.told === Day.now() || Eye.now() !== "near") return;
    Eye.told = Day.now();
    const r = G.run;
    setTimeout(() => {
      if (G.run === r) Voice.say("last", { show: false });
    }, 1500);
  },
  /* ---------- 休息页 ---------- */
  live: (j) => j === Eye.job ? void 0 : new Promise(() => {
  }),
  // 按真实时间等；离开这一页以后，后面的步骤都作废
  nap: (s, j) => new Promise((ok) => {
    const e = Date.now() + s * 1e3, f = () => {
      if (j !== Eye.job) return;
      const d = e - Date.now();
      if (d <= 0) ok();
      else setTimeout(f, Math.min(d, 250));
    };
    f();
  }),
  async say(ids, j) {
    await Voice.say(ids, { show: false });
    await Eye.live(j);
  },
  hush() {
    Eye.n++;
    Voice.stop();
    if (Eye.src) {
      try {
        Eye.src.stop();
      } catch (x) {
      }
      Eye.src = null;
    }
  },
  enter(st, then) {
    G.clean();
    G.phase = "rest";
    G.sub = null;
    Eye.st = st;
    Eye.then = then;
    document.body.classList.remove("ti");
    document.body.classList.add("ey");
    page("rest");
    $("eyq").hidden = true;
    Snd.stopMusic(1.2);
    Snd.want = null;
    return Eye.job;
  },
  show(k) {
    Eye.at = k;
    $("eya").classList.remove("dm");
    const far = k === "far", over = k === "over";
    $("eya").hidden = k === "shut" || k === "ask";
    $("eyb").hidden = k !== "shut";
    $("eyc").hidden = k !== "ask";
    $("eyx").hidden = k === "shut";
    $("eyw").classList.toggle("ngt", over);
    $("eyt").textContent = far ? "看看窗外最远的地方" : over ? "今天玩够啦，明天见！" : "电充满啦！";
    $("eyp").textContent = far ? "歇满 5 分钟，充满电再接着玩。" : "";
    $("eybat").hidden = over;
    $("wake").hidden = far || over;
    $("eyh2").hidden = true;
    Tmr.up(false);
  },
  bar(n) {
    $("eybat").firstElementChild.style.width = n + "%";
  },
  // 歇着的时候别让屏幕自己锁上
  awake() {
    try {
      if (navigator.wakeLock && !Eye.wl) navigator.wakeLock.request("screen").then((l) => {
        if (G.phase === "rest" && Eye.st === "rest") {
          Eye.wl = l;
          l.addEventListener("release", () => {
            Eye.wl = null;
          });
        } else l.release().catch(() => {
        });
      }, () => {
      });
    } catch (x) {
    }
  },
  doze() {
    const l = Eye.wl;
    Eye.wl = null;
    if (l) l.release().catch(() => {
    });
  },
  can: () => Snd.on && Snd.v.fx > 0 && !!Snd.cx && Snd.cx.state === "running" && !!Snd.buf.zoo && Voice.engine() !== "none" && (!window.APK || Voice.pk() || XJ.ready()),
  /* 一次歇满五分钟：前四分钟离开屏幕看远处，隔一会儿提醒一句，最后一分钟闭着眼睛听三次。
     中途关掉再打开，从刚才歇到的地方接着歇；家长随时可以解锁 */
  async rest(then) {
    const s = Eye.s, now = Date.now();
    if (!s.r || s.r < s.l || now - s.r > Eye.LEN * 1e3) {
      s.r = now;
      Eye.keep();
    }
    const j = Eye.enter("rest", then), t0 = s.r, T = Eye.three(), LEN = Eye.LEN, EAR = LEN - 62, el_ = () => (Date.now() - t0) / 1e3, in_ = el_();
    Eye.show("far");
    Eye.awake();
    for (const k in CALLS) if (T.some((x) => x[1].includes(k))) new Image().src = "pic/".concat(k, ".webp");
    const bar = () => {
      if (j !== Eye.job || Eye.at !== "far") return;
      Eye.bar(6 + 88 * clamp(el_() / LEN));
      if (el_() - in_ > 13) $("eya").classList.add("dm");
      setTimeout(bar, 4e3);
    };
    bar();
    const L = [["r_far", 4], ["r_see", 34], ["r_wink", 72], ["r_up", 110], ["r_half", 150], ["r_sip", 188], ["r_see", 218]], far = async (Q, end) => {
      for (const [id, at] of Q) {
        if (at < el_() - 6) continue;
        await Eye.nap(at - el_(), j);
        if (el_() < end - 6) await Eye.say(id, j);
      }
      await Eye.nap(end - el_(), j);
    };
    await Eye.say("rest", j);
    if (in_ > 6) await Eye.say("r_far", j);
    const ear = Eye.can() && el_() < EAR + 20;
    await far(L, ear ? EAR : LEN - 34);
    if (ear) {
      await Eye.say("r_back", j);
      await Eye.nap(3, j);
      await Eye.ears(T, j);
    }
    if (el_() < LEN - 1) {
      Eye.show("far");
      $("eya").classList.add("dm");
      Eye.bar(94);
      if (el_() < LEN - 7) await Eye.say("r_far2", j);
      await Eye.nap(LEN - el_(), j);
    }
    s.a = 0;
    s.r = 0;
    Eye.keep();
    const n = Eye.near();
    Eye.st = "full";
    Eye.doze();
    Eye.show("full");
    Eye.bar(100);
    Snd.play("up", 0.6);
    if (n) {
      Eye.told = Day.now();
      $("eyp").textContent = "今天还能打一关。";
    }
    Eye.say(n ? ["r_full", "last"] : "r_full", j);
  },
  // 三只不一样的动物，每只再配两个不容易弄混的
  three() {
    const K = shuffle(Object.keys(CALLS)), was = Eye.s.w || [], T = K.filter((k) => !was.includes(k)).slice(0, 3);
    Eye.s.w = T;
    return T.map((t) => [t, shuffle([t, ...K.filter((k) => k !== t && !CALLS[t][2].includes(k)).slice(-2)])]);
  },
  // 爸爸妈妈学过这个动物叫，就放他们的录音
  async call(t, j) {
    const k = "a_" + t, n = CALLS[t][0];
    if (Clips.has.has(k)) {
      const b = await Clips.get(k);
      await Eye.live(j);
      if (b) {
        await Voice.play(b);
        return Eye.live(j);
      }
    }
    Eye.src = Snd.play(n, 1);
    await Eye.nap(ZOO[n][1] + 0.1, j);
  },
  async again(t, j, id) {
    Eye.hush();
    const n = Eye.n;
    if (id) {
      await Voice.say(id, { show: false });
      await pause(0.15);
    }
    if (n === Eye.n && j === Eye.job) Eye.call(t, j);
  },
  /* 闭眼猜动物：黑屏里放叫声，睁开眼睛再选。选之前不说是谁 */
  async ears(T, j) {
    const D = [...$("eyd").children];
    D.forEach((d) => {
      d.className = "";
    });
    for (let i = 0; i < T.length; i++) {
      const [t, L] = T[i];
      Eye.show("shut");
      await Eye.say("r_shut", j);
      await Eye.nap(0.8, j);
      await Eye.call(t, j);
      await Eye.nap(0.8, j);
      await Eye.call(t, j);
      await Eye.nap(0.6, j);
      let cb = null;
      const B = L.map((k) => {
        const b2 = el("button", "eyo"), im = el("img");
        im.src = "pic/".concat(k, ".webp");
        im.alt = CALLS[k][1];
        im.draggable = false;
        b2._v = k;
        b2.append(im);
        tap(b2, () => {
          if (!b2.classList.contains("gone") && cb) cb(b2);
        });
        return b2;
      });
      Voice.say("r_open", { show: false });
      await Voice.heard(2);
      await Eye.live(j);
      $("eyl").replaceChildren(...B);
      Eye.show("ask");
      $("eyh").onclick = () => {
        if (cb) Eye.again(t, j);
      };
      let b = null;
      for (let n = 0; ; ) {
        b = await Promise.race([new Promise((ok) => {
          cb = ok;
        }), Eye.nap(12, j).then(() => null)]);
        await Eye.live(j);
        if (b && b._v === t || !b && n++) break;
        if (b) {
          b.classList.add("gone");
          Snd.play("tick", 0.5);
          n = 0;
        }
        Eye.again(t, j, "r_more");
      }
      cb = null;
      Eye.hush();
      B.forEach((x) => x.classList.add(x._v === t ? "yes" : "gone"));
      Snd.play("ok", 0.45);
      D[i].className = "on";
      await Eye.say(b ? ["r_yes", "r_" + t] : "r_" + t, j);
      await Eye.nap(0.7, j);
    }
  },
  go() {
    const f = Eye.then || (() => R.isles());
    Eye.then = null;
    Eye.doze();
    f();
  },
  // 明天的影子从山坡后面冒出来
  who() {
    Tmr.up(true);
    $("eyh2").hidden = false;
    Snd.play("up", 0.4, 0.7);
  },
  /* 今天玩够了 */
  async bye(quiet) {
    const j = Eye.enter("over", null), t0 = Date.now(), h = new Date(t0).getHours();
    Eye.show("over");
    Eye.doze();
    $("eyp").textContent = "今天玩了 ".concat(Math.max(1, Math.round(Eye.total() / 60)), " 分钟。让眼睛好好休息，").concat(h > 6 && h < 18 ? "去外面跑一跑" : "今晚早点睡", "吧！");
    Tmr.draw();
    if (quiet) Eye.who();
    else {
      await Eye.nap(window.APK && !XJ.ready() ? 2.5 : 0.3, j);
      await Eye.say("over", j);
      await Eye.nap(0.5, j);
      Eye.who();
      Voice.say("t_who", { show: false });
    }
    for (; ; ) {
      await Eye.nap(10, j);
      if (!Eye.over()) return R.home();
      if (window.APK && !G.frozen && Date.now() - Math.max(t0, Play.hit) > 12e4) return XJ.quit();
    }
  },
  /* ---------- 家长的锁 ---------- */
  ask() {
    Eye.job++;
    Eye.hush();
    const q = $("eyq"), a = 4 + Math.random() * 6 | 0, b = 3 + Math.random() * 7 | 0, r = String(a * b), out = el("b", "eyn"), P = el("div", "eyk");
    let v = "";
    const draw = () => {
      out.textContent = "".concat(a, " × ").concat(b, " = ").concat(v || "？");
    }, key = (n) => {
      v += n;
      draw();
      if (v.length < r.length) return;
      if (v === r) return Eye.menu();
      out.classList.add("no");
      setTimeout(() => {
        if (out.isConnected && !q.hidden) Eye.ask();
      }, 700);
    };
    for (const n of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", ""]) P.append(n ? Eye.btn(n, () => {
      if (v.length < r.length) key(n);
    }) : el("i"));
    draw();
    Eye.sheet(el("p", "", "请家长来算一算"), out, P, Eye.btn("返回", Eye.back, "g"));
  },
  sheet(...L) {
    const z = el("div", "eyz");
    z.append(...L);
    $("eyq").replaceChildren(z);
    $("eyq").hidden = false;
  },
  btn(t, f, c = "") {
    const b = el("button", c, t);
    b.onclick = f;
    return b;
  },
  menu() {
    const over = Eye.over(), B = over ? [["再玩 10 分钟", () => Eye.more(600)], ["再玩 20 分钟", () => Eye.more(1200)], ["今天不限时间", () => Eye.more(-1)]] : [["不休息了，接着玩", () => {
      Eye.s.a = 0;
      Eye.s.r = 0;
      Eye.keep();
      Eye.go();
    }]];
    const m = el("div", "eym");
    m.append(...[...B, ["打开家长后台", () => {
      Par.open();
      Dash.show("set");
    }]].map(([t, f]) => Eye.btn(t, f)), Eye.btn("返回", Eye.back, "g"));
    Eye.sheet(el("p", "eyh_", over ? "今天的时间用完了" : "孩子正在休息眼睛"), m);
  },
  more(n) {
    const s = Eye.s;
    s.d = Day.now();
    s.u = n < 0 ? -1 : Math.round(Eye.total() + n);
    s.z = 0;
    s.a = 0;
    s.r = 0;
    Eye.keep();
    Eye.then = null;
    Eye.go();
  },
  back() {
    if (Eye.over()) return void Eye.bye(1);
    if (Eye.due()) return void Eye.rest(Eye.then);
    Eye.go();
  },
  /* ---------- 家长后台的设置 ---------- */
  fill() {
    const S = Save.set, t = Eye.total(), c = Eye.cap(), g = (s) => (s < 30 ? "" : " ") + mins(s);
    Par.seg("s-rest", [[10, "10 分钟"], [15, "15 分钟"], [20, "20 分钟"], [0, "不休息"]], () => S.rest, (v) => {
      S.rest = v;
    });
    Par.seg("s-day", [[20, "20 分钟"], [30, "30 分钟"], [45, "45 分钟"], [60, "1 小时"], [0, "不限"]], () => S.day, (v) => {
      S.day = v;
      Eye.s.z = 0;
      Eye.s.d = 0;
      Eye.keep();
    });
    Par.seg("s-soft", [[true, "开"], [false, "关"]], () => S.soft, (v) => {
      S.soft = v;
      Eye.look();
    });
    $("eyi").textContent = Save.trial ? "现在是“家长试玩”，不计时，也不会叫停。" : (t < 5 ? "今天还没玩" : "今天玩了".concat(g(t))) + (c === Infinity ? "。" : Eye.over() ? "，今天的时间用完了。" : "，还能玩".concat(g(c - t), "。"));
  },
  wire() {
    tap($("eya"), (v) => {
      const s = $("eysh"), id = { far: "r_far", over: s.classList.contains("up") ? "t_who" : "" }[Eye.at];
      if (!id || Voice.on) return;
      if (id === "t_who") {
        s.classList.remove("hop");
        void s.offsetWidth;
        s.classList.add("hop");
        Snd.play(SPECS[Save.d.tmr.i].slice(0, 2) + "_laugh", 0.5, 1, 0.2);
      }
      Voice.say(id, { show: false });
    });
    $("wake").onclick = () => {
      if (G.phase !== "rest") return;
      Snd.init();
      Snd.play("ok", 0.6);
      Eye.go();
    };
    $("eyx").onclick = Eye.ask;
    $("eyr").onclick = () => {
      const f = Eye.here();
      Snd.init();
      Par.close();
      if (!Save.trial) Eye.s.a = Math.max(Eye.s.a, Save.set.rest * 60);
      Eye.rest(f);
    };
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && G.phase === "rest" && Eye.st === "rest") Eye.awake();
    });
  }
};
const R = {};
for (const k of ["home", "isles", "map", "bag", "pet", "play"]) {
  const f = G[k];
  R[k] = k === "play" ? (L) => {
    Eye.fin = Eye.near();
    return f(L);
  } : (...a) => {
    f(...a);
    Eye.tag();
    if (k === "map") Eye.tell();
  };
  G[k] = k === "home" ? () => {
    R.home();
    Eye.gate(R.home);
  } : (...a) => Eye.gate(() => R[k](...a)) || R[k](...a);
}
{
  const clean = G.clean, reward = G.reward;
  G.clean = (kv) => {
    Eye.job++;
    document.body.classList.remove("ey");
    clean(kv);
  };
  G.reward = async (L, miss) => {
    if (Eye.fin && !Save.trial) {
      Eye.s.z = Day.now();
      Eye.keep();
    }
    Eye.fin = false;
    Eye.lab = "";
    await reward(L, miss);
    Eye.lab = $("agb").textContent;
    Eye.hid = $("again").hidden;
    Eye.tag();
    Eye.tell();
  };
}
