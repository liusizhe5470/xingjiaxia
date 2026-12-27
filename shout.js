"use strict";
const KEYM = "xingjiaxia-mic";
const Mic = {
  st: null,
  an: null,
  src: null,
  buf: null,
  job: null,
  n: 0,
  err: "",
  top: -16,
  fl: -60,
  bad: 0,
  ok: null,
  // 这次打开游戏以后试过没有：null 没试过
  has: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext)),
  drop: (s) => {
    if (s) s.getTracks().forEach((t) => t.stop());
  },
  open() {
    if (Mic.an && Mic.st && Mic.st.active) return Promise.resolve(true);
    if (Mic.job && Mic.job.n === Mic.n) return Mic.job.p;
    const n = Mic.n, J = { n };
    J.p = (async () => {
      let s = null;
      try {
        Snd.init();
        Snd.ses("play-and-record");
        const c = Snd.cx, ask = (a2) => navigator.mediaDevices.getUserMedia({ audio: a2 });
        if (!c || !Mic.has()) {
          Mic.err = "NotFoundError";
          return false;
        }
        try {
          s = await ask({ echoCancellation: false, noiseSuppression: false, autoGainControl: false });
        } catch (x) {
          if (x && (x.name === "OverconstrainedError" || x.name === "TypeError")) s = await ask(true);
          else throw x;
        }
        if (n !== Mic.n) {
          Mic.drop(s);
          return false;
        }
        const q = c.createMediaStreamSource(s), a = c.createAnalyser();
        a.fftSize = 1024;
        a.smoothingTimeConstant = 0;
        q.connect(a);
        Mic.st = s;
        Mic.src = q;
        Mic.an = a;
        Mic.buf = new Float32Array(1024);
        Mic.err = "";
        return true;
      } catch (x) {
        Mic.err = x && x.name || "Error";
        Mic.drop(s);
        return false;
      }
    })();
    Mic.job = J;
    J.p.then(() => {
      if (Mic.job === J) Mic.job = null;
    });
    return J.p;
  },
  // 开战时用：最多等一会儿，打不开就不用。等的时候离开了这一关，后面的事就不做了
  async ready() {
    const r = G.run, v = await Promise.race([Mic.open(), pause(1.8).then(() => false)]);
    if (G.run !== r) {
      await new Promise(() => {
      });
    }
    if (!v) Mic.close();
    return v;
  },
  close() {
    Mic.n++;
    Mic.drop(Mic.st);
    Snd.ses("playback");
    if (Mic.src) try {
      Mic.src.disconnect();
    } catch (x) {
    }
    Mic.st = Mic.src = Mic.an = null;
  },
  // 现在有多响（分贝，0 最响，-120 是一点声音也没有）
  level() {
    const a = Mic.an, b = Mic.buf;
    if (!a || !Mic.st || !Mic.st.active) return -120;
    a.getFloatTimeDomainData(b);
    let m = 0, s = 0;
    for (let i = 0; i < b.length; i++) m += b[i];
    m /= b.length;
    for (let i = 0; i < b.length; i++) s += (b[i] - m) * (b[i] - m);
    return s > 0 ? Math.max(-120, 10 * Math.log10(s / b.length)) : -120;
  },
  // 进游戏时先试一下。要问权限也只在这时候问，不在打到一半的时候问
  async probe() {
    if (Mic.ok !== null || Save.set.mic !== true) return;
    Mic.ok = false;
    const v = await Mic.open();
    Mic.close();
    Mic.ok = v;
  },
  // 家长点了“打开”
  async ask() {
    Mic.close();
    const v = await Mic.open();
    Mic.close();
    Mic.ok = v;
    Mic.bad = 0;
    Shout.no = 0;
    Save.set.mic = v;
    Save.put();
    return v;
  },
  why: () => !Mic.has() ? "在这里打不开麦克风。网址要以 https 开头，麦克风才能用。" : Mic.err === "NotFoundError" ? "没有找到麦克风。" : window.APK ? "没有打开。请到平板的“设置”里找到“星甲侠学习战”，在权限里允许麦克风，再回来打开。" : "没有打开。请在浏览器里允许这个网页使用麦克风，再点一次。"
};
{
  const o = Disk.json(KEYM);
  if (o && o.top > -45 && o.top < 0) Mic.top = o.top;
}
for (const c in ZH) LINES["Y" + c] = "大声喊，".concat(c, "！");
for (const w in EN) LINES["Y_" + w] = ["en", "Shout! ".concat(CAP(w), "!")];
for (const t of new Set(WORLD.ma.it.flat())) LINES["Y" + t] = "大声喊，".concat(isN(t) ? zhNum(val(t)) : readT(t), "！");
Object.assign(LINES, { s_loud: "再大声一点！", s_auto: "没关系，星甲侠来喊！" });
Object.assign(LINES_E, { s_loud: "Louder!", s_auto: "That's okay! I will shout!", hold2: "Hold it! Don't let go!" });
Object.assign(BAN, { "好！": "Good!", "大招！": "Big one!", "超级大招！": "SUPER!" });
const Shout = {
  live: false,
  no: 0,
  // no：连着几次没有出声
  ok: () => Save.set.mic === true && Mic.ok === true && Mic.bad < 2 && Shout.no < 3 && Snd.on,
  end() {
    Shout.live = false;
    Snd.still(false);
    Mic.close();
    E.big = 1;
  },
  /* 等他喊。喊得越响，麦克风外面的圈越大，下面的条越长，返回 0 到 1。一直不出声，过一会儿也会放过去 */
  listen(o) {
    const w = el("div", "sw"), b = el("div", "mcr"), r1 = el("i"), r2 = el("i"), c = el("span", "mcb"), bw = el("div", "mbw"), bar = el("div", "tbar up"), fi = el("i"), S = [0.4, 0.78].map((x) => {
      const s = starSvg();
      s.style.left = x * 100 + "%";
      return s;
    });
    c.append(icon("i-mic"));
    b.append(r1, r2, c);
    bar.append(fi);
    bw.append(bar, ...S);
    w.append(b, bw);
    fi.style.transform = "scaleX(0)";
    Tray.set(w);
    Snd.still(true);
    Shout.live = true;
    return new Promise((done) => {
      let st = 0, t = 0, idle = 0, on = 0, gap = 0, hot = false, peak = -120, sm = -120, up = 0, deaf = 0, said = 0, th = -48, any = false;
      const F = [], of = (l) => clamp((l - th) / Math.max(14, Mic.top - th));
      const fin = (p, how) => {
        off();
        Shout.live = false;
        done({ p, how });
      };
      const off = G.on((dt) => {
        const L = Mic.level();
        if (L > -110) any = true;
        t += dt;
        if (st === 0) {
          if (t > 0.3) {
            st = 1;
            t = 0;
          }
          return;
        }
        if (st === 1) {
          F.push(L);
          if (t < 0.25) return;
          F.sort((a, z) => a - z);
          Mic.fl = clamp(F[F.length * 0.4 | 0], -75, -36);
          th = Math.max(Mic.fl + 11, -48);
          st = 2;
          o.ask();
          return;
        }
        if (Voice.on) {
          deaf = 0.25;
          b.classList.remove("go");
          return;
        }
        if (deaf > 0) {
          deaf -= dt;
          return;
        }
        b.classList.add("go");
        if (!hot && L < Mic.fl) {
          Mic.fl += (Math.max(L, -75) - Mic.fl) * (1 - Math.exp(-dt * 5));
          th = Math.max(Mic.fl + 11, -48);
        }
        const x = of(L);
        up += (x - up) * (1 - Math.exp(-dt * (x > up ? 26 : 8)));
        r1.style.transform = "scale(".concat(1 + up * 0.95, ")");
        r2.style.transform = "scale(".concat(1 + up * 0.5, ")");
        if (o.fn) o.fn(up, dt);
        sm = L > th ? Math.max(sm, th) + (L - Math.max(sm, th)) * (1 - Math.exp(-dt * 13)) : -120;
        if (L > th) {
          on += dt;
          gap = 0;
          if (on > 0.09) hot = true;
          if (hot && sm > peak) {
            peak = sm;
            const p = of(peak);
            fi.style.transform = "scaleX(".concat(p, ")");
            S.forEach((s, i) => s.classList.toggle("on", p >= [0.4, 0.78][i]));
          }
        } else if (hot) gap += dt;
        else on = Math.max(0, on - dt);
        if (hot && gap > 0.3 && on < 0.14) {
          hot = false;
          on = 0;
          gap = 0;
          peak = -120;
          fi.style.transform = "scaleX(0)";
          S.forEach((s) => s.classList.remove("on"));
        }
        if (hot) {
          if (gap > 0.3 || on > 2.6) {
            const p = of(peak);
            Shout.no = 0;
            Mic.bad = 0;
            Mic.top = peak > Mic.top ? (Mic.top + peak) / 2 : p < 0.6 ? Math.max(th + 14, Mic.top - 1.2) : Mic.top;
            Disk.set(KEYM, JSON.stringify({ top: +Mic.top.toFixed(1) }));
            fin(Math.max(0.18, p), "loud");
          }
          return;
        }
        idle += dt;
        if (idle > 5 && !said) {
          said = 1;
          o.more();
        } else if (idle > 9.5) {
          Shout.no++;
          if (!any) Mic.bad++;
          fin(0.2, "auto");
        }
      });
    });
  },
  // 喊之前要看见的东西：图和大字；数学是算出来的数
  sign(w, t) {
    const d = el("div", "shw " + w);
    if (w === "ma") d.append(isN(t) ? el("b", "", String(val(t))) : aEl(t));
    else {
      const p = picOf(w, t);
      if (p !== "say") d.append(picEl(p));
      d.append(el("b", t.length > 5 ? "l6" : t.length > 3 ? "l4" : "", t));
    }
    return Fl.add(d, { x: 0.5, y: 0.33, s: 0, bx: 0, by: 5e-3 });
  },
  /* 强化最后一击：喊出来。返回响度，返回 0 是麦克风没打开，改用原来的办法 */
  async word(w, t) {
    const h = G.hero, m = G.mon, A = w === "ma" ? isN(t) ? "n" + val(t) : "x" + t : w === "en" ? "c_" + t : "c" + t;
    if (!await Mic.ready()) return 0;
    const f = Shout.sign(w, t);
    G.tween(0.35, (k) => {
      f.s = k;
    }, "back");
    Cam.to(BAT, 0.5);
    h.play(HA.power, { hold: true });
    m.lt = 0.75;
    m.gt = [-0.35, 0.1];
    const r = await Shout.listen({ ask: () => say("Y" + (w === "en" ? "_" : "") + t), more: () => say(["s_loud", A]), fn: (up, dt) => {
      h.charge = up;
      f.s = 1 + up * 0.35;
      if (up > 0.1) {
        m.jv += up * 60 * dt;
        if (Math.random() < up) {
          const p = h.at("chest", rand(-0.8, 0.8), rand(-1, 0.8), 0.5);
          E.spawn({ p, v: [rand(-0.4, 0.4), rand(1.5, 4), 0], img: pick([0, 1, 2]), s: rand(0.06, 0.16) * (1 + up), life: rand(0.4, 0.8), c: pick([[1, 0.85, 0.4], [1, 0.6, 0.25], [0.6, 0.95, 1]]), vr: 5 });
        }
      }
    } });
    Mic.close();
    Snd.still(false);
    if (r.how === "auto") await say("s_auto");
    Tray.off();
    Shout.boom(r.p);
    G.tween(0.25, (k) => {
      f.s = (1 + r.p * 0.35) * (1 + 0.5 * k);
      f.el.style.opacity = 1 - k;
    }).then(() => {
      f.dead = 1;
    });
    await G.wait(0.45);
    h.charge = 0;
    m.lt = 0.1;
    return r.p;
  },
  // 力气有多大，看得见
  boom(p) {
    const h = G.hero, x = h.pos[0];
    E.big = 1 + 0.8 * p;
    h.charge = 1;
    UI.banner(p < 0.4 ? "好！" : p < 0.78 ? "大招！" : "超级大招！", 0.8);
    Snd.play("power", 0.9, 1.12 - 0.25 * p);
    Snd.play("big", 0.3 + 0.5 * p, 1.1);
    Cam.shake(0.3 + p);
    FX.ground(x, 0, [1, 0.8, 0.4], 4 + 6 * p, 0.8, 2 + p);
    FX.flash(h.at("chest", 0, 0.4, 0.5), 2 + 2.5 * p, [1, 0.85, 0.5]);
    FX.stars(h.at("chest", 0, 0.6, 0.6), 8 + 22 * p | 0, { v: 4 + 4 * p });
  },
  // 招式打完，大小慢慢变回来
  calm() {
    const b = E.big;
    if (b !== 1) G.tween(0.4, (k) => {
      E.big = lerp(b, 1, k);
    });
  },
  /* 叫怪兽朋友来帮忙：有麦克风就大声喊它的名字，没有就按住哨子 */
  async call(k) {
    if (Shout.ok() && await Mic.ready()) {
      const r = await Shout.listen({ ask: () => say("Yc_" + k), more: () => say(["s_loud", "N_" + k]), fn: (up) => {
        G.hero.charge = up * 0.7;
      } });
      Mic.close();
      Snd.still(false);
      G.hero.charge = 0;
      if (r.how === "auto") await say("s_auto");
      Tray.off();
      return r.p;
    }
    const w = el("div", "sw"), b = el("button", "smash wh hd"), bar = el("div", "tbar up"), fi = el("i");
    b.append(picEl("whistle"));
    b.setAttribute("aria-label", "按住哨子");
    bar.append(fi);
    w.append(b, bar);
    fi.style.transform = "scaleX(0)";
    Tray.set(w);
    Hand.at(b);
    const ask = () => say("Yh_" + k);
    ask();
    const p = await new Promise((done) => {
      let dn = false, v = 0, n = 0, idle = 0, snd = null;
      const stop = () => {
        if (snd) {
          try {
            snd.stop();
          } catch (x) {
          }
          snd = null;
        }
      }, fin = (x) => {
        off();
        stop();
        done(x);
      };
      const down = (e) => {
        e.preventDefault();
        try {
          b.setPointerCapture(e.pointerId);
        } catch (x) {
        }
        if (dn) return;
        dn = true;
        v = 0;
        idle = 0;
        Snd.init();
        Hand.off();
        Voice.stop();
        snd = Snd.play("charge", 0.8, 0.8);
        b.classList.add("dn");
      }, up = () => {
        if (!dn) return;
        dn = false;
        stop();
        b.classList.remove("dn");
        if (v < 0.22 && n++ < 2) {
          v = 0;
          fi.style.transform = "scaleX(0)";
          Hand.at(b);
          say("hold2");
          return;
        }
        fin(clamp(0.25 + v * 0.75));
      };
      b.addEventListener("pointerdown", down);
      b.addEventListener("pointerup", up);
      b.addEventListener("pointercancel", up);
      b.addEventListener("contextmenu", (e) => e.preventDefault());
      b.addEventListener("click", (e) => {
        if (e.detail === 0) fin(0.7);
      });
      const off = G.on((dt) => {
        if (dn) {
          v += dt / 1.3;
          fi.style.transform = "scaleX(".concat(Math.min(1, v), ")");
          if (v >= 1) fin(1);
        } else if ((idle += dt) > 8) {
          idle = 0;
          Hand.at(b);
          ask();
        }
      });
    });
    Snd.play("whistle", 1, 1.05);
    Snd.play("whistle", 0.8, 1.2, 0.16);
    Tray.off();
    return p;
  },
  /* ---------- 开麦克风：标题页上问一次，家长后台里随时能改 ---------- */
  card() {
    const c = $("tmic");
    c.hidden = !(G.phase === "title" && Save.set.mic === void 0 && Save.d.wins > 0 && Mic.has());
    $("title").classList.toggle("mc", !c.hidden);
    if (c.hidden) return;
    c.querySelector("p").textContent = "要用麦克风。只听声音有多响，不录音，也不上传。";
    c.querySelector(".y").hidden = false;
  },
  wire() {
    const c = $("tmic"), y = c.querySelector(".y"), n = c.querySelector(".n"), say_ = (t) => {
      c.querySelector("p").textContent = t;
    };
    y.onclick = async () => {
      if (y.disabled) return;
      y.disabled = true;
      const ok = await Mic.ask();
      y.disabled = false;
      if (ok) {
        c.hidden = true;
        $("title").classList.remove("mc");
        toast("打开了。打决战的最后一下，让孩子大声喊出来。", 6);
      } else {
        Save.set.mic = void 0;
        Save.put();
        say_(Mic.why());
      }
    };
    n.onclick = () => {
      Save.set.mic = false;
      Save.put();
      c.hidden = true;
      $("title").classList.remove("mc");
      toast("好的。以后想开，在“家长后台”的“设置”里。", 5);
    };
    $("mtry").onclick = Shout.test;
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        if (Shout.live) Mic.open();
      } else if (Mic.job) Mic.job.p.then(() => {
        if (document.hidden) Mic.close();
      });
      else Mic.close();
    });
  },
  fill() {
    const S = Save.set, on = S.mic === true;
    Par.seg("s-mic", [[true, "开"], [false, "关"]], () => on, (v) => {
      if (v) Mic.ask().then((k) => {
        $("mmsg").textContent = k ? "" : Mic.why();
        Par.fill();
      });
      else {
        S.mic = false;
        Mic.ok = null;
      }
      $("mmsg").textContent = "";
    });
    $("mtry").hidden = !on;
    $("mlev").hidden = true;
  },
  // 家长试一下：喊一声，看条动不动
  async test() {
    const b = $("mtry"), v = $("mlev"), i = v.firstElementChild;
    if (b.disabled) return;
    b.disabled = true;
    $("mmsg").textContent = "对着平板喊一声试试。";
    Voice.stop();
    const ok = await Mic.open();
    let hi = 0;
    if (ok) {
      v.hidden = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 5e3 && !$("par").hidden && Mic.an) {
        const x = clamp((Mic.level() + 55) / Math.max(20, Mic.top + 55));
        hi = Math.max(hi, x);
        i.style.width = x * 100 + "%";
        await new Promise((r) => setTimeout(r, 40));
      }
    }
    Mic.close();
    v.hidden = true;
    b.disabled = false;
    $("mmsg").textContent = !ok ? Mic.why() : hi > 0.35 ? "麦克风没问题。" : "没有听到声音。请看看麦克风有没有被挡住，再试一次。";
  }
};
