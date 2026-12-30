"use strict";
const SFX = { "tap": [0, 0.09], "ok": [0.19, 1.9293], "no": [2.2193, 0.34], "charge": [2.6593, 1.1], "swish": [3.8593, 0.34], "hit": [4.2993, 0.5716], "big": [4.9709, 2.2498], "step": [7.3207, 0.4], "wala": [7.8207, 1.7872], "haha": [9.7079, 1.2185], "ouch": [11.0264, 0.8708], "aww": [11.9973, 0.9314], "yay": [13.0287, 0.9179], "magic": [14.0465, 2.1138], "fly": [16.2603, 0.7], "sign": [17.0603, 1.8291], "fire": [18.9894, 1.4126], "clank": [20.502, 0.5933], "trans": [21.1953, 3.6591], "beam": [24.9544, 1.3], "tick": [26.3544, 0.45], "card": [26.9044, 2.11], "meteor": [29.1143, 1.1481], "bounce": [30.3625, 0.3], "flame": [30.7625, 1.05], "water": [31.9125, 1], "grow": [33.0125, 1.1079], "rumble": [34.2204, 1.2], "shrinkS": [35.5204, 0.55], "wind": [36.1704, 1.6832], "lull": [37.9536, 2.69], "snore": [40.7436, 1.7], "freeze": [42.5436, 1.9009], "crack": [44.5445, 1.3206], "sizzle": [45.965, 1.3], "meow": [47.365, 1.0183], "woof": [48.4834, 0.6299], "moo": [49.2132, 1.5998], "oink": [50.9131, 0.42], "quack": [51.4331, 0.2], "ribbit": [51.7331, 0.4], "honk": [52.2331, 0.8163], "engine": [53.1493, 1.3], "skid": [54.5493, 0.95], "brr": [55.5993, 1.3644], "hehe": [57.0637, 1.0822], "blub": [58.246, 1.2968], "pop": [59.6427, 0.09], "whistle": [59.8327, 0.6], "chomp": [60.5327, 0.16], "burp": [60.7927, 1.0929], "up": [61.9857, 0.59], "deflate": [62.6756, 1.2], "baa": [63.9756, 1.0206], "neigh": [65.0963, 1.3111], "cluck": [66.5074, 0.8516], "buzz": [67.459, 1.1], "tweet": [68.659, 0.8251], "squeak": [69.5841, 0.17], "achoo": [69.8541, 1.0056], "splat": [70.9597, 0.42], "boing": [71.4797, 0.62], "hit2": [72.1997, 0.5633], "hit3": [72.863, 0.5721], "ko": [73.5351, 2.4997], "drums": [76.1347, 4.05], "horn": [80.2847, 2.6943], "power": [83.079, 1.8795] };
const VOX = { "wa_call": [0, 1.6131], "wa_mad": [1.7131, 1.3396], "wa_laugh": [3.1527, 1.2421], "wa_hurt": [4.4948, 0.873], "wa_sad": [5.4678, 2.3414], "wa_joy": [7.9093, 1.181], "do_call": [9.1902, 1.1866], "do_mad": [10.4768, 1.0533], "do_laugh": [11.6301, 0.9689], "do_hurt": [12.699, 0.8146], "do_sad": [13.6136, 1.9082], "do_joy": [15.6217, 1.0274], "ho_call": [16.7491, 1.9027], "ho_mad": [18.7518, 1.5632], "ho_laugh": [20.415, 1.757], "ho_hurt": [22.272, 1.0034], "ho_sad": [23.3755, 2.0683], "ho_joy": [25.5438, 1.2247], "bo_call": [26.8685, 1.3315], "bo_mad": [28.3, 1.3106], "bo_laugh": [29.7105, 1.0672], "bo_hurt": [30.8778, 0.8579], "bo_sad": [31.8356, 2.173], "bo_joy": [34.1086, 1.1014], "gu_call": [35.31, 1.2752], "gu_mad": [36.6852, 1.0603], "gu_laugh": [37.8454, 0.9322], "gu_hurt": [38.8776, 0.6972], "gu_sad": [39.6749, 1.9766], "gu_joy": [41.7515, 0.9578], "ba_call": [42.8093, 1.6888], "ba_mad": [44.598, 1.3964], "ba_laugh": [46.0944, 1.3751], "ba_hurt": [47.5695, 0.8389], "ba_sad": [48.5084, 1.9293], "ba_joy": [50.5377, 1.2273], "ji_call": [51.865, 1.3275], "ji_mad": [53.2925, 1.1109], "ji_laugh": [54.5033, 1.0059], "ji_hurt": [55.6093, 0.6711], "ji_sad": [56.3803, 1.7173], "ji_joy": [58.1976, 0.9202], "ka_call": [59.2178, 1.5518], "ka_mad": [60.8697, 1.3407], "ka_laugh": [62.3104, 1.2063], "ka_hurt": [63.6166, 0.8711], "ka_sad": [64.5877, 1.9468], "ka_joy": [66.6346, 1.2018], "h_ha": [67.9364, 0.5878], "h_hei": [68.6241, 0.6048], "h_he": [69.3289, 0.5527], "h_ya": [69.9817, 0.6931], "h_yaa": [70.7748, 1.1969], "h_haa": [72.0717, 1.2635], "h_ho": [73.4352, 0.624], "h_ow": [74.1592, 0.5737], "cheer": [74.8328, 2.1134], "cheer2": [77.0462, 1.4184] };
const VOX3 = { "k1_call": [0, 2.3395], "k1_mad": [2.4395, 2.6348], "k1_laugh": [5.1744, 2.2373], "k1_hurt": [7.5117, 1.2448], "k1_sad": [8.8565, 1.8952], "k1_joy": [10.8516, 1.3895], "k2_call": [12.3411, 2.5719], "k2_mad": [15.0129, 2.8702], "k2_laugh": [17.9831, 2.1943], "k2_hurt": [20.2774, 1.1079], "k2_sad": [21.4853, 1.8799], "k2_joy": [23.4652, 1.1777], "k3_call": [24.7428, 2.2988], "k3_mad": [27.1416, 2.9142], "k3_laugh": [30.1559, 2.1733], "k3_hurt": [32.4292, 1.6031], "k3_sad": [34.1323, 1.7395], "k3_joy": [35.9718, 1.4655], "k4_call": [37.5373, 2.1562], "k4_mad": [39.7935, 2.9947], "k4_laugh": [42.8882, 2.2697], "k4_hurt": [45.2579, 1.4838], "k4_sad": [46.8417, 1.6639], "k4_joy": [48.6056, 1.5039], "k5_call": [50.2095, 2.1027], "k5_mad": [52.4122, 2.2118], "k5_laugh": [54.7241, 2.1036], "k5_hurt": [56.9277, 1.0867], "k5_sad": [58.1144, 1.7151], "k5_joy": [59.9295, 1.3072], "k6_call": [61.3367, 3.0761], "k6_mad": [64.5127, 3.2509], "k6_laugh": [67.8637, 3.1879], "k6_hurt": [71.1515, 2.1393], "k6_sad": [73.3908, 2.5054], "k6_joy": [75.9962, 2.223], "k7_call": [78.3192, 2.1453], "k7_mad": [80.5645, 2.7085], "k7_laugh": [83.373, 2.226], "k7_hurt": [85.699, 1.392], "k7_sad": [87.191, 1.7071], "k7_joy": [88.9982, 1.5276], "k8_call": [90.6257, 1.7829], "k8_mad": [92.5086, 2.2261], "k8_laugh": [94.8347, 1.8574], "k8_hurt": [96.7921, 1.1533], "k8_sad": [98.0454, 1.44], "k8_joy": [99.5854, 1.1574], "k9_call": [100.8428, 2.2956], "k9_mad": [103.2384, 3.3459], "k9_laugh": [106.6843, 2.6751], "k9_hurt": [109.4595, 1.641], "k9_sad": [111.2005, 1.9496], "k9_joy": [113.2501, 1.7727], "kstep": [115.1228, 1.2427], "ksting": [116.4655, 3.2529] };
const VOX2 = { "pa_call": [0, 1.2562], "pa_mad": [1.3562, 1.2395], "pa_laugh": [2.6957, 1.0088], "pa_hurt": [3.8045, 0.6851], "pa_sad": [4.5896, 2.0699], "pa_joy": [6.7595, 1.0143], "no_call": [7.8738, 1.5386], "no_mad": [9.5124, 1.2431], "no_laugh": [10.8555, 1.2708], "no_hurt": [12.2263, 0.7377], "no_sad": [13.064, 1.8573], "no_joy": [15.0213, 1.0792], "xi_call": [16.2005, 1.7072], "xi_mad": [18.0078, 1.4834], "xi_laugh": [19.5911, 1.2997], "xi_hurt": [20.9908, 1.0231], "xi_sad": [22.1139, 2.1565], "xi_joy": [24.3704, 1.2198], "hu_call": [25.6902, 1.8767], "hu_mad": [27.6668, 1.4642], "hu_laugh": [29.231, 1.3558], "hu_hurt": [30.6869, 0.8721], "hu_sad": [31.659, 2.3268], "hu_joy": [34.0858, 1.2626], "zu_call": [35.4483, 1.4468], "zu_mad": [36.9952, 1.1622], "zu_laugh": [38.2574, 1.0533], "zu_hurt": [39.4107, 0.7795], "zu_sad": [40.2901, 1.8222], "zu_joy": [42.2124, 1.0081], "lo_call": [43.3205, 1.8069], "lo_mad": [45.2274, 1.5244], "lo_laugh": [46.8518, 1.2774], "lo_hurt": [48.2292, 0.9464], "lo_sad": [49.2756, 1.777], "lo_joy": [51.1526, 1.2785], "ti_call": [52.5311, 1.8792], "ti_mad": [54.5104, 1.4815], "ti_laugh": [56.0918, 1.0636], "ti_hurt": [57.2555, 0.8199], "ti_sad": [58.1753, 1.6787], "ti_joy": [59.954, 1.2801], "da_call": [61.3341, 1.4063], "da_mad": [62.8404, 1.2236], "da_laugh": [64.164, 1.1075], "da_hurt": [65.3715, 0.6271], "da_sad": [66.0986, 1.611], "da_joy": [67.8096, 1.0101], "cg_call": [68.9197, 1.5068], "cg_mad": [70.5264, 1.2146], "cg_laugh": [71.841, 1.076], "cg_hurt": [73.0171, 0.697], "cg_sad": [73.8141, 1.6418], "cg_joy": [75.5559, 1.0666], "bell2": [76.7225, 0.5712] };
const ZOO = { "meow1": [0, 0.74], "woof1": [0.84, 0.33], "quack1": [1.27, 0.32], "ribbit1": [1.69, 0.45], "cluck1": [2.24, 0.35], "oink1": [2.69, 0.36], "meow": [3.15, 1.76], "woof": [5.01, 1.18], "oink": [6.29, 1.14], "moo": [7.53, 1.59], "cluck": [9.22, 1.16], "quack": [10.48, 1.05], "ribbit": [11.63, 0.97], "tweet": [12.7, 1.2443], "buzz": [14.0443, 1.45], "yip": [15.5943, 0.75], "baa": [16.4443, 1.24], "neigh": [17.7843, 1.82], "cheep": [19.7043, 0.97], "toot": [20.7743, 1.15], "cricket": [22.0242, 0.844], "glub": [22.9682, 0.69], "tiptoe": [23.7582, 0.915], "goose": [24.7732, 1.12], "maa": [25.9932, 1.74], "mouse": [27.8332, 1.04], "whale": [28.9732, 2.85], "snip": [31.9232, 0.82], "hops": [32.8432, 0.89] };
const SFX2 = { "cutin": [0, 2.5629], "supch": [2.6629, 2.6435], "bangh": [5.4064, 2.8931], "bangw": [8.3995, 2.8648], "bangk": [11.3643, 2.8832], "banga": [14.3475, 2.3898], "bangf": [16.8373, 2.9547], "bangs": [19.8921, 2.3627], "lamp": [22.3548, 1.7127], "lamps": [24.1675, 3.4845], "steal": [27.752, 0.6116], "dark": [28.4637, 2.1055] };
const LOOP = { king: 29.09091, title: 20.8696, battle: 25.26316, snow: 25.94595, lava: 24.61538, night: 25.6, boss: 22.85714, farm: 24.93506, sea: 26.30137, jungle: 25.6, candy: 24.3038, space: 25.26316, ice: 25.94595, toy: 24.3038, cloud: 25.94595 };
const Snd = {
  buf: {},
  v: { mus: 30, fx: 50, voice: 80, quiet: true },
  on: true,
  gm: () => Math.pow(Snd.v.mus / 100, 1.5) * 0.55,
  gf: () => Math.pow(Snd.v.fx / 100, 1.2) * 0.9,
  gv: () => Snd.v.voice / 100 * 1.5,
  gz: () => Math.min(1.5, Snd.gf() * 2.6),
  // 苹果手机的静音开关会把网页的声音一起关掉，朗读就听不见了：说明这是在放节目，用麦克风的时候再换
  ses(t) {
    try {
      if (navigator.audioSession) navigator.audioSession.type = t;
    } catch (x) {
    }
  },
  init() {
    if (Snd.cx) {
      if (Snd.cx.state !== "running") Snd.cx.resume().catch(() => {
      });
      return;
    }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    Snd.ses("playback");
    const c = Snd.cx = new C();
    Snd.master = c.createGain();
    const k = c.createDynamicsCompressor();
    Snd.master.connect(k);
    k.connect(c.destination);
    Snd.mus = c.createGain();
    Snd.mus.gain.value = Snd.gm();
    Snd.mus.connect(Snd.master);
    Snd.fx = c.createGain();
    Snd.fx.gain.value = Snd.gf();
    Snd.fx.connect(Snd.master);
    Snd.zoo = c.createGain();
    Snd.zoo.gain.value = Snd.gz();
    Snd.zoo.connect(Snd.master);
    Snd.setOn(Snd.on);
    c.resume().catch(() => {
    });
    for (const n in Snd.raw) Snd.decode(n);
  },
  raw: {},
  decode(n) {
    const r = Snd.raw[n];
    if (!r || !Snd.cx) return;
    delete Snd.raw[n];
    Snd.cx.decodeAudioData(r).then((b) => {
      if (Snd.got[n] === 0) return;
      Snd.buf[n] = b;
      if (Snd.want && Snd.want.includes(n)) Snd.music(Snd.wantName, true);
    }).catch(() => {
    });
  },
  give(n, ab) {
    Snd.raw[n] = ab;
    Snd.decode(n);
  },
  play(n, v = 1, rate = 1, delay = 0) {
    if (G.ff) return;
    if (n === "hit") n = pick(["hit", "hit2", "hit3"]);
    const c = Snd.cx, z = Snd.buf.zoo && ZOO[n], x = VOX[n], y = VOX2[n], y3 = VOX3[n], u = SFX2[n], b = z ? Snd.buf.zoo : x ? Snd.buf.vox : y ? Snd.buf.vox2 : y3 ? Snd.buf.vox3 : u ? Snd.buf.sup : Snd.buf.sfx, s = z || x || y || y3 || u || SFX[n];
    if (!c || !b || !s) return;
    const a = c.createBufferSource(), g = c.createGain();
    a.buffer = b;
    a.playbackRate.value = rate;
    g.gain.value = v;
    a.connect(g);
    g.connect(z ? Snd.zoo : Snd.fx);
    a.start(c.currentTime + delay, s[0], s[1]);
    return a;
  },
  files: (n) => n === "title" ? ["title"] : [n + "A", n + "B"],
  // a song is fetched when it is first wanted, and only a few stay unpacked: one takes about 13 MB of memory
  // 短的声音都放在几个大包里：sfx 音效，vox 星甲侠和怪兽的叫声，zoo 动物叫，sup 大招，win 过关
  gp: {},
  grp: (n) => Snd.gp[n] || (Snd.gp[n] = grab("snd/".concat(n, ".mp3")).then((b) => {
    Snd.give(n, b);
    return true;
  }).catch(() => {
    delete Snd.gp[n];
    return false;
  })),
  got: {},
  keep: [],
  need(name) {
    if (!LOOP[name]) return;
    const K = Snd.keep = Snd.keep.filter((n) => n !== name).concat(name);
    while (K.length > 4) {
      const i = K.findIndex((n) => n !== "title" && n !== "boss" && n !== Snd.playing && n !== name);
      if (i < 0) break;
      for (const f of Snd.files(K.splice(i, 1)[0])) {
        delete Snd.buf[f];
        delete Snd.raw[f];
        Snd.got[f] = 0;
      }
    }
    for (const f of Snd.files(name)) if (!Snd.got[f]) Snd.got[f] = Ahead.take("snd/".concat(f, ".mp3")).then((b) => Snd.give(f, b)).catch(() => {
      Snd.got[f] = 0;
    });
  },
  music(name, retry) {
    const c = Snd.cx, L = Snd.files(name);
    Snd.want = L;
    Snd.wantName = name;
    Snd.need(name);
    if (!c || Snd.playing === name && !retry) return;
    if (!L.every((n) => Snd.buf[n])) return;
    Snd.stopMusic(0.5);
    Snd.playing = name;
    const t = c.currentTime + 0.08;
    Snd.src = L.map((n, i) => {
      const a = c.createBufferSource(), g = c.createGain();
      a.buffer = Snd.buf[n];
      a.loop = true;
      a.loopStart = 0.1;
      a.loopEnd = 0.1 + LOOP[name];
      g.gain.value = 0;
      a.connect(g);
      g.connect(Snd.mus);
      a.start(t, 0.1);
      return { n, a, g, hot: i === 1 };
    });
    for (const s of Snd.src) s.g.gain.setTargetAtTime(s.hot ? Snd.hot : 1, c.currentTime, 0.2);
  },
  stopMusic(t = 0.4) {
    if (!Snd.src) return;
    const c = Snd.cx;
    for (const s of Snd.src) {
      s.g.gain.cancelScheduledValues(c.currentTime);
      s.g.gain.setTargetAtTime(0, c.currentTime, t / 3);
      s.a.stop(c.currentTime + t + 0.1);
    }
    Snd.src = null;
    Snd.playing = null;
  },
  // 0 = reading and thinking, 1 = in the middle of the fight
  hot: 0,
  heat(v) {
    if (Math.abs(v - Snd.hot) < 0.02) return;
    const up = v > Snd.hot;
    Snd.hot = v;
    if (!Snd.cx) return;
    const s = Snd.src && Snd.src.find((x) => x.hot);
    if (s) s.g.gain.setTargetAtTime(v, Snd.cx.currentTime, up ? 0.07 : 0.35);
    Snd.duck(!!Snd.dk);
  },
  once(n, v = 1) {
    if (G.ff) return;
    const c = Snd.cx, b = Snd.buf[n];
    if (!c || !b) return;
    const a = c.createBufferSource(), g = c.createGain();
    a.buffer = b;
    g.gain.value = v;
    a.connect(g);
    g.connect(Snd.mus);
    a.start();
  },
  // 听孩子喊的时候，配乐和音效都停下来，不然麦克风听到的是自己
  qt: false,
  still(v) {
    if (Snd.qt === v) return;
    Snd.qt = v;
    Snd.duck(!!Snd.dk);
  },
  duck(d) {
    Snd.dk = d;
    if (!Snd.mus) return;
    const c = Snd.cx.currentTime, q = Snd.v.quiet, h = Snd.hot, t = d || Snd.qt ? 0.05 : 0.22, z = Snd.qt ? 0 : 1, m = z * Snd.gm() * (1 + 1.1 * h) * (Snd.calm ? 0.5 : 1), f = z * Snd.gf() * (1 + 0.45 * h);
    Snd.mus.gain.setTargetAtTime(m * (d ? q ? 0.1 + 0.14 * h : 0.45 : 1), c, t);
    Snd.fx.gain.setTargetAtTime(f * (d ? q ? 0.32 + 0.26 * h : 0.8 : 1), c, t);
    if (Snd.zoo) Snd.zoo.gain.setTargetAtTime(Snd.gz(), c, 0.05);
  },
  apply(v) {
    Object.assign(Snd.v, v);
    Snd.duck(!!Snd.dk);
  },
  setOn(o) {
    Snd.on = o;
    if (Snd.master) Snd.master.gain.value = o ? 1 : 0;
  }
};
