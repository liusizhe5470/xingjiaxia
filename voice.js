"use strict";
const Clips = {
  // recordings kept in this browser
  db: null,
  has: /* @__PURE__ */ new Set(),
  buf: {},
  open() {
    return new Promise((res) => {
      try {
        const r = indexedDB.open("xingjiaxia-voice", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("c");
        r.onsuccess = () => {
          Clips.db = r.result;
          const q = Clips.db.transaction("c").objectStore("c").getAllKeys();
          q.onsuccess = () => {
            q.result.forEach((k) => Clips.has.add(k));
            res();
          };
          q.onerror = () => res();
        };
        r.onerror = () => res();
      } catch (x) {
        res();
      }
    });
  },
  put(k, ab) {
    Clips.has.add(k);
    delete Clips.buf[k];
    return new Promise((res) => {
      try {
        const t = Clips.db.transaction("c", "readwrite");
        t.objectStore("c").put(ab, k);
        t.oncomplete = () => res(true);
        t.onerror = () => res(false);
      } catch (x) {
        res(false);
      }
    });
  },
  del(k) {
    Clips.has.delete(k);
    delete Clips.buf[k];
    try {
      Clips.db.transaction("c", "readwrite").objectStore("c").delete(k);
    } catch (x) {
    }
  },
  get(k) {
    if (Clips.buf[k]) return Promise.resolve(Clips.buf[k]);
    return new Promise((res) => {
      try {
        const q = Clips.db.transaction("c").objectStore("c").get(k);
        q.onsuccess = () => {
          const v = q.result;
          if (!v || !Snd.cx) return res(null);
          Snd.cx.decodeAudioData(v.slice(0)).then((b) => res(Clips.buf[k] = Clips.trim(b)), () => res(null));
        };
        q.onerror = () => res(null);
      } catch (x) {
        res(null);
      }
    });
  },
  trim(b) {
    const d = b.getChannelData(0), sr = b.sampleRate;
    let pk = 0;
    for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i]));
    const th = Math.max(0.012, pk * 0.07);
    let a = 0, z = d.length - 1;
    while (a < z && Math.abs(d[a]) < th) a++;
    while (z > a && Math.abs(d[z]) < th) z--;
    b._a = Math.max(0, a / sr - 0.05);
    b._d = Math.max(0.15, (z - a) / sr + 0.16);
    b._g = Math.min(4, 0.85 / Math.max(0.05, pk));
    return b;
  }
};
const Pack = {
  ix: {},
  at: {},
  ok: false,
  job: null,
  p: /* @__PURE__ */ new Map(),
  b: /* @__PURE__ */ new Map(),
  load() {
    return Pack.job || (Pack.job = grab("v/ix.json").then((a) => {
      const j = JSON.parse(new TextDecoder().decode(new Uint8Array(a)));
      for (const k in j) {
        Pack.ks.add(k);
        let o = 0;
        for (const [n, ...L] of j[k]) {
          for (const id of L) {
            Pack.ix[id] = k;
            Pack.at[id] = [o, o + n];
          }
          o += n;
        }
      }
      return Pack.ok = true;
    }).catch(() => {
      Pack.job = null;
      return false;
    }));
  },
  has: (id) => Pack.ix[id] !== void 0,
  // 一包就是一段接一段的声音，哪句在哪一段记在目录里。最近用到的留着，太久没用的扔掉
  file(k) {
    let q = Pack.p.get(k);
    if (q) Pack.p.delete(k);
    else q = grab("v/".concat(k, ".mp3")).then((a) => {
      Pack.done.add(k);
      return a;
    }).catch(() => {
      Pack.p.delete(k);
      return null;
    });
    Pack.p.set(k, q);
    for (const x of Pack.p.keys()) {
      if (Pack.p.size <= 26) break;
      if (x !== "a") {
        Pack.p.delete(x);
        Pack.done.delete(x);
      }
    }
    return q;
  },
  need(ids) {
    if (!Pack.ok) return Promise.resolve(false);
    return Promise.all([...new Set(ids.map((i) => Pack.ix[i]).filter(Boolean))].map(Pack.file)).then((r) => r.every(Boolean));
  },
  // 几样东西要用到的那几包；数字岛还要带上数字
  id: (w, t) => w === "zh" ? "c" + t : w === "en" ? "c_" + t : "q" + t,
  of: (w, L, lv) => [...new Set([...lv ? ["a", "w", ...lv.rev ? ["wk"] : []].filter((k) => Pack.ks.has(k)) : [], ...L.map((t) => Pack.ix[Pack.id(w, t)]), ...lv && lv.cp !== void 0 && Pack.ks.has(w + lv.cp + "s") && (lv.rev || lv.daily || lv.tp === "sent" || lv.tp === "mix") ? [w + lv.cp + "s"] : [], ...w === "en" ? ["ph"] : [], ...w === "ma" ? ["n0", ...L.map((t) => Pack.ix["n" + val(t)])] : []].filter(Boolean))],
  ks: /* @__PURE__ */ new Set(),
  take: (K) => !Pack.ok ? Promise.resolve(true) : Promise.race([Promise.all(K.map(Pack.file)), new Promise((r) => setTimeout(r, 7e3))]),
  all: (K) => !Pack.ok || K.every((k) => Pack.done.has(k)),
  done: /* @__PURE__ */ new Set(),
  get(id) {
    let q = Pack.b.get(id);
    if (q) {
      Pack.b.delete(id);
      Pack.b.set(id, q);
      return q;
    }
    const k = Pack.ix[id];
    if (!k || !Snd.cx) return Promise.resolve(null);
    q = Pack.file(k).then((a) => a ? new Promise((ok, no) => {
      Snd.cx.decodeAudioData(a.slice(...Pack.at[id]), ok, no);
    }) : null).then((b) => b && Pack.edge(b)).catch(() => null).then((b) => {
      if (!b) Pack.b.delete(id);
      return b;
    });
    Pack.b.set(id, q);
    for (const x of Pack.b.keys()) {
      if (Pack.b.size <= 44) break;
      Pack.b.delete(x);
    }
    return q;
  },
  // 去掉头尾没有声音的一小截，一点就能听见
  edge(b) {
    const d = b.getChannelData(0), n = d.length, r = b.sampleRate, th = 6e-3;
    let a = 0, z = n - 1;
    while (a < z && Math.abs(d[a]) < th) a++;
    while (z > a && Math.abs(d[z]) < th) z--;
    b._a = Math.max(0, a / r - 0.02);
    b._d = Math.min(b.duration, z / r + 0.05) - b._a;
    b._g = 1;
    return b;
  }
};
const ALT = {
  x_no: ["哎呀，差一点点！再试试！", "不是它哦，再找一找！"],
  b_ko: ["哇，太厉害啦！一招打倒！", "漂亮！它最怕这个！"],
  b_hardn: ["咦，不一样多哦，再算一算！"],
  combo: ["它转晕啦！快快快，连着点！"],
  got: ["哇，新武器到手啦！"],
  friend: ["知道错了就好，我们做朋友吧！"],
  b_super: ["能量满啦，看我的必杀技！"],
  pt_full: ["真好吃！谢谢你！"],
  t_lit: ["哇，又亮了一片！"]
};
for (const k in ALT) ALT[k].forEach((t, i) => {
  LINES[k + "#" + (i + 1)] = t;
});
const ASKZ = { h: "找一找，是哪个字？", j: "接住它！", u: "用哪个字打它？", q: "强化武器！", e: "不是这个！再找找！", P: "它想吃这块饼干！", R: "找一找，哪个字能打败它？" };
const Voice = {
  mode: "auto",
  tone: "airy",
  id: 0,
  voices: [],
  ct: null,
  ctReady: null,
  cool: 0,
  last: "",
  src: null,
  init() {
    const s = window.speechSynthesis;
    if (s) {
      const f = () => {
        Voice.voices = s.getVoices() || [];
      };
      f();
      try {
        s.addEventListener("voiceschanged", f);
      } catch (x) {
      }
    }
    Voice.ctReady = window.host_ && host_.use ? Promise.race([host_.use("tts").then((t) => {
      Voice.ct = t;
      Voice.slot(t);
      if (t && t.onLine) t.onLine((e) => {
        const [a, b] = String(e.id || "").split(".").map(Number);
        if (a === Voice.id) {
          Voice.go(a);
          if (Voice.rowFn) Voice.rowFn(b);
        }
      });
      else if (t && t.onState) t.onState((e) => {
        if (e.state === "speaking") Voice.go(Voice.id);
      });
    }).catch(() => {
    }), new Promise((r) => setTimeout(r, 6e3))]) : Promise.resolve();
    return Clips.open();
  },
  // where the platform draws the speech button itself, keep room for it at the left end of the button row
  slot(t) {
    if (!t || !t.soundButton) return;
    const s = $("sslot");
    if (t.onSound) t.onSound((e) => {
      Voice.snd = e;
    });
    s.hidden = false;
    t.soundButton(s, { tone: "dark" }).then((v) => {
      if (!v) {
        s.hidden = true;
        t.soundButton(null).catch(() => {
        });
      }
    }).catch(() => {
      s.hidden = true;
    });
  },
  good(l) {
    const v = Voice.find(l);
    return !!window.speechSynthesis && (/android/i.test(navigator.userAgent) || !!v && Voice.score(v) >= 8);
  },
  // only voices that sound like a person; joke voices and robots are ranked last
  score: (v) => (/natural|neural|premium|enhanced|siri|优质|高音质|增强|自然/i.test(v.name) ? 20 : 0) + (/google|xiaoxiao|xiaoyi|yunxi|aria|jenny|ana\b/i.test(v.name) ? 8 : 0) + (/samantha|karen|daniel|婷婷|tingting|月|lili/i.test(v.name) ? 4 : 0) + (/en[-_]us|zh[-_]cn/i.test(v.lang) ? 2 : 0) - (/albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i.test(v.name) ? 30 : 0),
  find(l) {
    const want = l === "zh" ? /^(zh|cmn)([-_](cn|hans|sg))?$/i : /^en([-_]|$)/i;
    return Voice.voices.filter((v) => want.test(v.lang)).sort((a, b) => Voice.score(b) - Voice.score(a))[0];
  },
  /* 声音从开口到听见会慢半拍。出题要等“听得见了”再亮出来，点完要马上停，不然上一题的声音会跑到下一题 */
  h: null,
  rowFn: null,
  go(id) {
    const h = Voice.h;
    if (h && h.id === id && !h.ok) {
      h.ok = true;
      h.r(true);
    }
  },
  wait(id) {
    const h = { id, ok: false };
    h.p = new Promise((r) => {
      h.r = r;
    });
    Voice.h = h;
  },
  heard(max = 1.3) {
    const h = Voice.h;
    return !h || h.ok ? Promise.resolve(true) : Promise.race([h.p, pause(max).then(() => false)]);
  },
  stop() {
    Voice.go(Voice.id);
    Voice.rowFn = null;
    Voice.id++;
    Voice.qn++;
    if (Voice.src) {
      try {
        Voice.src.stop();
      } catch (x) {
      }
      Voice.src = null;
    }
    try {
      window.speechSynthesis && speechSynthesis.cancel();
    } catch (x) {
    }
    if (Voice.busyC && Voice.ct) {
      Voice.busyC = false;
      try {
        Promise.resolve(Voice.ct.stop()).catch(() => {
        });
      } catch (x) {
      }
    }
    Voice.on = false;
    if (Voice.done) {
      const d = Voice.done;
      Voice.done = null;
      d();
    }
    Snd.duck(false);
    $("sub") && ($("sub").hidden = true);
  },
  // 换一种说法；爸爸妈妈录过的那句不换
  vary(id) {
    var _a;
    const A = ALT[id];
    if (!A || !Voice.pk() || Clips.has.has(id)) return id;
    const n = A._n = (((_a = A._n) != null ? _a : Math.random() * (A.length + 1) | 0) + 1) % (A.length + 1);
    return n ? id + "#" + n : id;
  },
  line(id) {
    const v = LINES[id];
    return Array.isArray(v) ? { id, l: v[0], t: v[1] } : { id, l: "zh", t: v || id };
  },
  /* 英语岛的口令是拼起来的：中文说怎么玩，再念要学的那个单词。1 是考他的词，只念不写。爸爸妈妈录过整句的，还用录音 */
  mix(id) {
    let m = /^(d|h|p|j|q|n|v|v2|P|Y|R)_(.+)$/.exec(id);
    if (m && m[2] in EN) {
      const w = "c_" + m[2];
      if (m[1] === "R") return [[id], [w, 1]];
      const k = m[1] === "v" && ENP[m[2]] ? "vm" : m[1];
      return k === "d" ? [[w], ["ze_d"], [w]] : [["ze_" + k], [w, "nY".includes(k) ? 0 : 1]];
    }
    m = /^T(en\d+_\d+)$/.exec(id);
    return m ? [["ze_T"], ["S" + m[1], 1]] : null;
  },
  parts(id) {
    const m = Voice.mix(id);
    if (!m) return [Voice.line(Voice.vary(id))];
    const L = m.map(([k, h]) => Object.assign(Voice.line(Voice.vary(k)), h ? { hide: 1 } : null));
    return Clips.has.has(id) ? [{ id, l: "en", t: L.filter((s) => !s.hide).map((s) => s.t).join(" ") }] : L;
  },
  // battle calls are quick and urgent, teaching lines keep a calm pace a child can repeat
  pace: (id) => /^(i_|s_|b_|f_|g_|k_|m_fire|m_more|combo|hero|got|friend|fly|pair)/.test(id) ? 1.16 : /^(c|w|n|q|u)/.test(id) ? 1.05 : 1,
  denied: false,
  snd: null,
  // snd: the platform's own sound button, where it draws one
  /* 一局里只用一种声音：不会中途换 */
  pk: () => Voice.mode === "auto" && Pack.ok,
  engine() {
    if (Voice.mode === "off") return "none";
    if (Voice.pk()) return "pack";
    if (Voice.mode !== "device" && Voice.ct && !document.fullscreenElement && !(Voice.snd && Voice.snd.drawn && !Voice.snd.on)) return "host_";
    if (Voice.mode === "host_") return "none";
    return window.speechSynthesis && (Voice.mode === "device" || !Voice.denied) ? "device" : "none";
  },
  state() {
    const n = Clips.has.size, e = Voice.engine(), v = Voice.find("zh"), a = n ? "优先播放您录的 ".concat(n, " 句，其他的") : "现在";
    if (e === "pack") return a + "用配好的声音：中文是女声，英语单词是美式男声，字母的音是英国老师真人录的，夸奖、加油、讲故事的语气都不一样，不用联网。";
    if (window.APK) return e === "device" && XJ.ready() ? "".concat(a, "用这台平板自带的声音").concat(XJ.has("en") ? "" : "，它没有英语声音，英语会念得不准", "。") : a + "不朗读，只显示字幕。";
    return a + (e === "host_" ? "" : e === "device" ? "用这台设备自带的语音".concat(v ? "（" + v.name + "）" : "", "。") : "不朗读，只显示字幕。");
  },
  // 这一句的声音：爸爸妈妈录的，或者配好的
  clip(s) {
    if (s.id.startsWith("sl_") && !Clips.has.has(s.id)) return Phon.spell(s.id.slice(3));
    return Clips.has.has(s.id) ? Clips.get(s.id).then((b) => {
      if (b) b._k = "rec";
      return b;
    }) : Voice.pk() && Pack.has(s.id) ? Pack.get(s.id).then((b) => {
      if (b) b._k = "pack";
      return b;
    }) : Promise.resolve(null);
  },
  mine: (s) => Clips.has.has(s.id) || Voice.pk() && (s.id.startsWith("sl_") ? Phon.has(s.id.slice(3)) : Pack.has(s.id)),
  // say one or more lines by id. o.soft: skip it when something is already being said
  async say(ids, o = {}) {
    var _a;
    ids = [].concat(ids);
    if (G.ff) return;
    if (o.soft && Voice.on) return;
    if (o.extra && Voice.engine() === "host_" && !ids.every((i) => Clips.has.has(i))) {
      await pause(o.min || 0.3);
      return;
    }
    Voice.stop();
    const id = Voice.id, L = ids.flatMap(Voice.parts);
    Voice.wait(id);
    const est = Math.min(3.2, 0.5 + L.reduce((a, s) => a + s.t.length * (s.l === "zh" ? 0.17 : 0.065), 0));
    if (o.show !== false && !o.soft) Voice.sub(o.cap || L.map(Voice.seen).join(" "));
    if (Voice.mode === "off" || !Snd.on) {
      Voice.go(id);
      await pause(Math.min((_a = o.min) != null ? _a : 1.2, est));
      if (id === Voice.id) Voice.sub("");
      return;
    }
    Voice.on = true;
    Snd.duck(true);
    const end = new Promise((r) => {
      Voice.done = r;
    }), here = () => id === Voice.id;
    const run = async () => {
      if (Voice.mode !== "device" && !Voice.pk() && !Voice.ct) await Voice.ctReady;
      const Q = L.map((s, i) => i < 3 && Voice.mine(s) ? Voice.clip(s) : null);
      for (let i = 0; i < L.length; i++) {
        if (!here()) return;
        const s = L[i];
        if (i && s.l !== L[i - 1].l) {
          await pause(0.14);
          if (!here()) return;
        }
        if (Voice.mine(s)) {
          const b = await (Q[i] || Voice.clip(s));
          if (!here()) return;
          if (b) {
            Voice.go(id);
            await Voice.play(b);
            Voice.last = b._k;
            continue;
          }
        }
        if (Voice.ct && Voice.engine() !== "device" && Voice.engine() !== "none") {
          if (performance.now() > Voice.cool) {
            let k = i;
            while (k < L.length && (k === i || !Voice.mine(L[k]))) k++;
            if (await Voice.cloud(L.slice(i, k), id)) {
              Voice.last = "host_";
              i = k - 1;
              continue;
            }
            if (!here()) return;
          }
          if (Voice.engine() === "host_" && !(Voice.cool - performance.now() > 4e4 && Voice.good(s.l))) {
            Voice.go(id);
            await pause(est / L.length);
            continue;
          }
        }
        if (here() && (["device", "pack"].includes(Voice.engine()) || Voice.cool > performance.now()) && Voice.mode !== "host_" && await Voice.device(s, () => Voice.go(id))) {
          Voice.last = "device";
          continue;
        }
        if (here()) {
          Voice.go(id);
          await pause(est / L.length);
        }
      }
    };
    await Promise.race([run(), end, new Promise((r) => setTimeout(r, 14e3))]);
    if (here()) {
      Voice.on = false;
      Voice.done = null;
      Snd.duck(false);
      Voice.sub("");
    }
  },
  /* 念一整句，念到第几个字就叫一声 fn(第几个)。T 是每个字从第一个字开口算起的时间；没有配好的声音时，按差不多的快慢来 */
  async story(id, T, n, fn) {
    Voice.stop();
    const me = Voice.id, s = Voice.line(id), here = () => me === Voice.id;
    let k = 0;
    const hit = (t) => {
      while (here() && k < n && t >= T[k] - 0.05) fn(k++);
    };
    if (!T || T.length !== n) T = Array.from({ length: n }, (_, i) => i * (s.l === "zh" ? 0.36 : 0.42));
    if (Voice.mode === "off" || !Snd.on || G.ff) {
      for (; k < n && here(); ) {
        fn(k++);
        await pause(0.42);
      }
      return here();
    }
    Voice.on = true;
    Snd.duck(true);
    Voice.wait(me);
    const b = Voice.mine(s) ? await Voice.clip(s) : null;
    if (!here()) return false;
    let ok = true;
    if (b) {
      if (b._k === "rec") {
        const d = (b._d || b.duration) - 0.2;
        T = T.map((_, i) => i / n * d);
      }
      Voice.go(me);
      const c = Snd.cx, t0 = c.currentTime, lat = Math.min(0.25, c.outputLatency || c.baseLatency || 0), off = G.on(() => hit(c.currentTime - t0 - lat - 0.02));
      await Voice.play(b);
      off();
    } else {
      let off = null;
      const go = () => {
        Voice.go(me);
        let t = 0;
        off = G.on((dt) => {
          t += dt;
          hit(t);
        });
      };
      ok = await Voice.device(s, go);
      if (!off && here()) {
        go();
        await pause(T[n - 1] + 0.5);
      }
      if (off) off();
    }
    if (!here()) return false;
    while (k < n && here()) fn(k++);
    await pause(0.25);
    if (here()) {
      Voice.on = false;
      Voice.done = null;
      Snd.duck(false);
    }
    return ok;
  },
  // the number or letter just tapped: said at once, and only the newest one (a voice that comes late would name the tap before). n: how often. The music steps back meanwhile
  qn: 0,
  qt: 0,
  quick(id, n = 1) {
    const s = { id };
    if (G.ff || Voice.mode === "off" || !Snd.on || !Voice.mine(s)) return;
    const q = ++Voice.qn, t0 = performance.now();
    Voice.clip(s).then((b) => {
      var _a;
      if (!b || q !== Voice.qn || performance.now() - t0 > (n > 1 ? 900 : 300)) return;
      if (Voice.on) Voice.stop();
      Voice.cut();
      const me = ++Voice.qn, d = (_a = b._d) != null ? _a : b.duration, step = Math.max(0.72, d + 0.34), more = (k) => {
        if (me !== Voice.qn || Voice.on) return;
        Voice.play(b);
        if (k > 1) setTimeout(more, step * 1e3, k - 1);
      };
      clearTimeout(Voice.qt);
      Snd.duck(true);
      more(n);
      Voice.qt = setTimeout(() => {
        if (!Voice.on) Snd.duck(false);
      }, (step * (n - 1) + d + 0.2) * 1e3);
    });
  },
  cut() {
    if (Voice.src) {
      try {
        Voice.src.stop();
      } catch (x) {
      }
      Voice.src = null;
    }
  },
  // a row of short words, one after another: fn(i) runs at the very moment word i is heard
  async row(ids, fn, gap = 0.42) {
    var _a;
    Voice.stop();
    const id = Voice.id, L = ids.map(Voice.line), here = () => id === Voice.id, e = Voice.mode === "off" || !Snd.on || G.ff ? "none" : Voice.engine(), done = /* @__PURE__ */ new Set(), hit = (i) => {
      if (here() && !done.has(i) && i < L.length) {
        for (let k = 0; k <= i; k++) if (!done.has(k)) {
          done.add(k);
          fn(k);
        }
      }
    };
    if (e === "pack") {
      Voice.on = true;
      Snd.duck(true);
      const B = await Promise.race([Promise.all(L.map(Voice.clip)), new Promise((r) => setTimeout(() => r([]), 2500))]);
      for (let i = 0; i < L.length && here(); i++) {
        hit(i);
        if (B[i]) await Voice.play(B[i], void 0, L.length > 1 && i < L.length - 1 ? Math.min((_a = B[i]._d) != null ? _a : 1, 0.8) : void 0);
        else await pause(gap);
      }
      if (!here()) return;
      Voice.on = false;
      Snd.duck(false);
    } else if (e === "host_" && performance.now() > Voice.cool) {
      Voice.on = true;
      Snd.duck(true);
      Voice.wait(id);
      Voice.rowFn = hit;
      await Promise.race([Voice.cloud(L, id), new Promise((r) => setTimeout(r, 1500 + L.length * 1300))]);
      if (!here()) return;
      Voice.on = false;
      Voice.rowFn = null;
      Snd.duck(false);
    } else if (e === "device" && Voice.good("zh")) {
      Voice.on = true;
      Snd.duck(true);
      for (let i = 0; i < L.length && here(); i++) await Voice.device(L[i], () => hit(i));
      if (!here()) return;
      Voice.on = false;
      Snd.duck(false);
    }
    for (let i = 0; i < L.length && here(); i++) if (!done.has(i)) {
      hit(i);
      await pause(gap);
    }
  },
  // 考他的那几句里有答案：念出来就行，不写在屏幕上，不然照着样子找，不用认字也能选对。没有声音的时候才照写
  seen(s) {
    if (Voice.mode === "off" || !Snd.on || Voice.engine() === "none") return s.t;
    if (s.hide) return "";
    const id = s.id.replace(/#.*$/, ""), k = /^s_([a-z]+)_(.)$/.exec(id), t = /^T(.+)_\d+$/.exec(id);
    if (k) return (k[1] === "big" ? k[2] === "大" ? "怪兽长高啦！" : "怪兽太高啦！" : s.t.slice(0, s.t.indexOf("！") + 1)) + "该用哪个字？";
    if (id.length === 2 && ASKZ[id[0]] && ZH[id[1]]) return ASKZ[id[0]].replace(id[1], "要");
    if (id[0] === "V" && LINES["W" + id.slice(1)]) return "组一个词！";
    if (t && SENTS[t[1]]) return "听好了，请词上车。";
    return s.t;
  },
  sub(t) {
    const c = $("sub");
    if (!c) return;
    if (!t || G.ff) {
      c.hidden = true;
      return;
    }
    c.textContent = t;
    c.hidden = false;
  },
  play(b, off, dur) {
    return new Promise((res) => {
      var _a, _b;
      const c = Snd.cx;
      if (!c) return res();
      const a = c.createBufferSource(), g = c.createGain();
      a.buffer = b;
      g.gain.value = (b._g || 1) * Snd.gv();
      a.connect(g);
      g.connect(Snd.master);
      a.onended = () => {
        if (Voice.src === a) Voice.src = null;
        res();
      };
      Voice.src = a;
      a.start(0, (_a = off != null ? off : b._a) != null ? _a : 0, (_b = dur != null ? dur : b._d) != null ? _b : void 0);
    });
  },
  cloud(list, id) {
    const t = Voice.ct;
    Voice.busyC = true;
    return t.speak(list.map((s, k) => ({ id: id + "." + k, text: s.t, language: s.l === "zh" ? "zh-CN" : "en-US", voice: Voice.tone, rate: Voice.pace(s.id), gapBeforeMs: 60 })), { rate: 1 }).then(() => true, (x) => {
      const c = x && x.code;
      if (c === "stopped") {
        if (x.reason === "viewer_stopped") Voice.cool = performance.now() + 6500;
        return true;
      }
      if (c === "rate_limited") Voice.cool = performance.now() + Math.min(x.retryAfterMs || 2e4, 6e5);
      else if (c === "not_granted") {
        Voice.ct = null;
        Voice.denied = true;
      } else if (c === "unavailable") Voice.ct = null;
      return false;
    }).finally(() => {
      if (id === Voice.id) Voice.busyC = false;
    });
  },
  device(s, on) {
    return new Promise((res) => {
      const S = window.speechSynthesis;
      if (!S || !window.SpeechSynthesisUtterance) return res(false);
      const u = new SpeechSynthesisUtterance(s.t);
      u.lang = s.l === "zh" ? "zh-CN" : "en-US";
      const v = Voice.find(s.l);
      if (!v && Voice.voices.length) return res(false);
      if (v) u.voice = v;
      {
        const p = Voice.pace(s.id);
        u.rate = (s.l === "zh" ? 1 : 0.95) * p;
        u.pitch = p > 1.1 ? 1.12 : 1;
      }
      u.volume = Math.min(1, Snd.v.voice / 80);
      let st = false, fin = false;
      const end = (ok) => {
        if (fin) return;
        fin = true;
        clearInterval(w);
        res(ok);
      };
      u.onstart = () => {
        st = true;
        if (on) on();
      };
      u.onend = () => end(true);
      u.onerror = (x) => end(st || /interrupt|cancel|not-allowed/.test(x.error || ""));
      const t0 = performance.now(), lim = 3e3 + s.t.length * (s.l === "zh" ? 380 : 140);
      const w = setInterval(() => {
        const e = performance.now() - t0;
        if (!st && !S.speaking && !S.pending && e > 1500 || e > lim) end(st);
      }, 200);
      Voice._u = u;
      try {
        S.speak(u);
      } catch (x) {
        end(false);
      }
    });
  }
};
const pause = (s) => G.frozen && !window.__shot ? new Promise((r) => setTimeout(r, s * 1e3)) : G.wait(s);
const Rec = {
  groups: [["汉字口令", Object.keys(ZH).map((c) => "c" + c)], ["汉字教学（涂一涂）", Object.keys(ZH).map((c) => "d" + c)], ["英语单词", Object.keys(EN).map((w) => "c_" + w)], ["数数", Array.from({ length: 20 }, (_, i) => "n" + (i + 1))], ["数字岛的题目", WORLD.ma.it.flat().filter((t, i, A) => A.indexOf(t) === i).map((t) => "y" + t)], ["数字岛的答案", WORLD.ma.it.flat().filter((t, i, A) => A.indexOf(t) === i && kind(t) !== "num").map((t) => "x" + t)], ["组词", Object.values(WORDS).flat().map((x) => "W" + x)], ["句子", Object.keys(SENTS).flatMap((k) => SENTS[k].map((q, i) => "S".concat(k, "_").concat(i)))], ["动物叫声", Object.keys(CRY).filter((t) => t !== "bus" && t !== "van").map((t) => "a_" + t)], ["汉字决战", Object.keys(ZH).map((c) => "R" + c)], ["英语岛的提示", Object.keys(LINES).filter((k) => k.startsWith("ze_"))], ["提示和夸奖", ["b_ko", "b_hardn", "g_big", "b_fail", "x_no", "combo", "m_load", "m_big", "m_ord", "pair", "fly", "got", "friend"]]],
  st: null,
  async mic() {
    if (Rec.st && Rec.st.active) return Rec.st;
    if (!navigator.mediaDevices || !window.MediaRecorder) throw { name: "NotFoundError" };
    Snd.ses("play-and-record");
    Rec.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    return Rec.st;
  },
  close() {
    if (Rec.st) {
      Rec.st.getTracks().forEach((t) => t.stop());
      Rec.st = null;
      Snd.ses("playback");
    }
  },
  draw() {
    const b = $("recs");
    b.innerHTML = "";
    let n = 0, all = 0;
    for (const [g, ids] of Rec.groups) {
      const d = el("details"), s = el("summary", "", g);
      const done = ids.filter((i) => Clips.has.has(i)).length;
      n += done;
      all += ids.length;
      s.append(el("i", "", " ".concat(done, " / ").concat(ids.length)));
      d.append(s);
      for (const id of ids) d.append(Rec.row(id));
      if (Rec.op === g) d.open = true;
      d.ontoggle = () => {
        if (d.open) Rec.op = g;
      };
      b.append(d);
    }
    $("recn").textContent = n ? "已经录好 ".concat(n, " 句，共 ").concat(all, " 句。") : "还没有录音。";
  },
  row(id) {
    const v = id.startsWith("a_") ? { t: "".concat(id.slice(2), "　").concat(CRY[id.slice(2)][1]) } : Voice.line(id), r = el("div", "rr"), t = el("span", "", v.t), a = el("button", "pb2" + (Clips.has.has(id) ? " g" : ""), Clips.has.has(id) ? "重录" : "按住说话"), p = el("button", "pb2 g", "听"), x = el("button", "pb2 g", "删除");
    p.hidden = x.hidden = !Clips.has.has(id);
    let mr = null, on = false;
    const start = async (e_) => {
      e_.preventDefault();
      if (on) return;
      on = true;
      Snd.init();
      let st;
      try {
        st = await Rec.mic();
      } catch (y) {
        on = false;
        $("recm").textContent = y && y.name === "NotFoundError" ? "没有找到麦克风。" : window.APK ? "还不能用麦克风。请到平板的“设置”里找到“星甲侠学习战”，在权限里允许麦克风，再试一次。" : "这里用不了麦克风。请在平板的 Chrome 里打开游戏，允许使用麦克风后再试。";
        return;
      }
      if (!on) {
        $("recm").textContent = "麦克风准备好了，按住按钮说话，说完松开。";
        return;
      }
      const ch = [];
      mr = new MediaRecorder(st);
      mr.ondataavailable = (q) => ch.push(q.data);
      mr.onstop = async () => {
        const ab = await new Response(new Blob(ch, { type: mr.mimeType })).arrayBuffer();
        if (ab.byteLength < 1500) {
          $("recm").textContent = "太短了，按住再说一次。";
          return;
        }
        await Clips.put(id, ab);
        $("recm").textContent = "录好了：" + v.t;
        const b = await Clips.get(id);
        if (b) Voice.play(b);
        Rec.draw();
      };
      mr.start();
      a.textContent = "正在录…";
      a.classList.add("rec");
    };
    const stop = () => {
      on = false;
      a.classList.remove("rec");
      a.textContent = Clips.has.has(id) ? "重录" : "按住说话";
      if (mr && mr.state === "recording") {
        const m = mr;
        setTimeout(() => m.stop(), 180);
      }
    };
    a.addEventListener("pointerdown", start);
    for (const k of ["pointerup", "pointercancel", "pointerleave"]) a.addEventListener(k, stop);
    a.addEventListener("contextmenu", (q) => q.preventDefault());
    p.onclick = async () => {
      Snd.init();
      const b = await Clips.get(id);
      if (b) Voice.play(b);
    };
    x.onclick = () => {
      Clips.del(id);
      Rec.draw();
    };
    r.append(t, a, p, x);
    return r;
  }
};
