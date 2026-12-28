"use strict";
Object.assign(LINES, { gr_up: "你越来越厉害啦！我们来点难的！", gr_dn: "没关系，我们慢慢来！", gr_boss: "太厉害啦！想不想直接挑战大王？", gr_see: "先看一看，记住它！" });
Object.assign(LINES_E, { gr_up: "You are getting so good! Let's try a harder one!", gr_dn: "It's okay! Let's take it slowly!", gr_boss: "Amazing! Do you want to fight the boss now?", gr_see: "Look carefully. Remember it!" });
const LOOK = [
  "大人火小水木",
  "日月田口白目",
  "木禾米果来",
  "土上下山",
  "鸟鸡鸭鹅马鱼",
  "牛手羊米禾",
  "水木小火",
  "草花果",
  "云雨雪风去",
  "爸妈你他我好",
  "猫狗兔",
  "吃看来去跑",
  "红绿黄蓝白黑",
  "海河沙",
  "贝虾龟虫鱼",
  "足跳跑口",
  "门车船月",
  "星日白",
  "石口山土",
  "哭笑口",
  "飞风云",
  "瓜爪豆",
  "爱看来",
  "白日百田",
  "绿红",
  "沙小水",
  "你他",
  "豆口田",
  "一二三十",
  "四五六西日",
  "七八九十人",
  "个人大",
  "爷爸",
  "奶好妈她",
  "家字山",
  "哥可口",
  "姐妹妈奶好",
  "弟第哥",
  "天大夫人木",
  "地他土",
  "早日草晚",
  "午牛手羊",
  "春日看",
  "冬雪各",
  "冷雨雪",
  "热火",
  "在土左右有",
  "外上下多夕",
  "不木大",
  "饭包面",
  "蛋虫虾",
  "肉人口内",
  "汤海河沙",
  "走足跑",
  "坐土人",
  "站立鱼",
  "开关天大",
  "树林木禾",
  "象兔鸟马",
  "熊鱼黑",
  "书马车",
  "本木禾米",
  "笔毛手",
  "字学子家",
  "画田山",
  "多少小",
  "高门口",
  "长车",
  "会云去",
  "心必小",
  "是早日",
  "的白他",
  "了子小",
  "头大天人",
  "耳日目月",
  "牙车生",
  "左右在有友",
  "中口日田",
  "男田力",
  "女好她妈",
  "孩子字学",
  "帽鞋衣",
  "打拍拿拉推抱",
  "洗海河沙汤",
  "穿窗牙家",
  "玩王土",
  "说谁",
  "听叫唱吃口",
  "房床在",
  "灯火热",
  "桌果木",
  "伞个大",
  "进这过送走",
  "出山上",
  "回口四",
  "起走足跑路",
  "睡目看",
  "梦多夕树",
  "怪快慢怕",
  "兽田口",
  "王玩土生",
  "力男刀九",
  "路跳足跑",
  "桥树林机杯",
  "菜草茶花",
  "糖米饼饭",
  "甜舌日",
  "雷雨雪云电",
  "电田日中",
  "冰冷水雪",
  "光火笑",
  "虹虫虾蛋",
  "生牛王年",
  "乐小水",
  "歌哥可",
  "年午牛生",
  "新听近",
  "朋月日",
  "友有右左",
  "也他她地",
  "很在他"
];
const Gear = {
  N: ["慢慢来", "轻松", "标准", "加油", "挑战"],
  up: false,
  on: () => Save.d.set.gear !== false,
  row: (w) => Save.d.gear[w],
  of: (w) => Gear.on() && Save.d.gear[w] ? Save.d.gear[w].g : 0,
  /* 记一题。miss 错了几次，ev 是 0 的说明给过提示，只算练习 */
  tell(w, miss, ev) {
    if (!Gear.on()) return;
    const was = Gear.of(w), f = (d) => {
      const q = d.gear[w];
      q.t = Date.now();
      if (miss) {
        q.r = 0;
        q.x++;
        if (q.x > 1 || miss > 2) {
          q.x = 0;
          if (q.g > -2) q.g--;
        }
      } else if (ev) {
        q.x = 0;
        if (++q.r >= (q.g < 0 ? 4 : q.g ? 7 : 5)) {
          q.r = 0;
          if (q.g < 2) q.g++;
        }
      }
      q.l = ((q.l || "") + (miss ? "x" : ev ? "o" : "")).slice(-20);
      const n = Day.now(), H = q.h || (q.h = []), z = H.length - 1;
      if (z >= 0 && H[z][0] === n) H[z][1] = q.g;
      else H.push([n, q.g]);
      if (H.length > 60) H.shift();
    };
    f(Save.d);
    Gear.keep(w);
    const now = Gear.of(w);
    if (now !== was) Gear.up = now > was ? "gr_up" : "gr_dn";
  },
  // 合起来看的那份算好以后，本机的那份照抄
  keep(w) {
    if (Save.p && Save.p !== Save.d) Save.p.gear[w] = copy(Save.d.gear[w]);
  },
  /* 这样东西现在该多难：岛上的档位，再看这一样他熟不熟 */
  item(w, t) {
    const m = Learn.mem[t], g = Gear.of(w);
    if (!Gear.on()) return 0;
    return clamp(g + (!m ? 0 : m.streak >= 3 && !m.bad ? 1 : m.streak === 0 && m.bad >= 1 ? -1 : 0), -2, 2);
  },
  // 几个选项：n 是标准，[lo, hi] 是这个玩法摆得下的范围
  many(w, t, n, lo = 2, hi = n + 1) {
    const g = Gear.item(w, t);
    return clamp(n + (g < 0 ? g < -1 ? -2 : -1 : g), lo, hi);
  },
  // 两样东西有多容易混（越大越像）
  near(w, a, b) {
    if (w === "zh") return LOOK.reduce((n, s) => n + (s.includes(a) && s.includes(b) ? 1 : 0), 0) + (tagOf(w, a) === tagOf(w, b) ? 0.3 : 0);
    if (w === "en") {
      a = String(a);
      b = String(b);
      let n = a.length === b.length ? 1 : Math.abs(a.length - b.length) === 1 ? 0.3 : 0;
      for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] === b[i]) n += 0.8;
      if (a.slice(-2) === b.slice(-2)) n += 0.6;
      if (a[0] === b[0]) n += 0.5;
      return n;
    }
    return isN(a) && isN(b) ? -Math.abs(val(a) - val(b)) : 0;
  },
  // 错的选项按难度排：难的时候像的在前面，简单的时候不像的在前面，标准就打乱
  sort(w, t, L) {
    L = L.filter((x) => !clash(w, t, x));
    const g = Gear.item(w, t);
    if (!g) return shuffle(L);
    const s = g > 0 ? 1 : -1;
    return shuffle(L).map((x) => [s * Gear.near(w, t, x) + Math.random() * 0.7, x]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  },
  // 想多久才伸手帮忙；东西动得多快
  slow: (w, t) => [0.55, 0.75, 1, 1.3, 1.6][Gear.item(w, t) + 2],
  speed: (w, t) => [0.72, 0.86, 1, 1.14, 1.28][Gear.item(w, t) + 2],
  /* 老是错的那一样，考之前先教一遍。一关里每样只教一次 */
  taught: /* @__PURE__ */ new Set(),
  need(w, t) {
    const m = Learn.mem[t];
    return Gear.on() && !Gear.taught.has(t) && !!m && m.n > 1 && m.streak === 0 && m.bad >= 1;
  },
  async teach(w, t) {
    if (!Gear.need(w, t)) return;
    Gear.taught.add(t);
    const r = G.run, b = el("div", "gteach " + w), pic = w === "ma" ? donePic(t) : picEl(picOf(w, t));
    if (w === "ma") {
      const k = kind(t), v = valT(t);
      if (k !== "pat") b.append(el("b", k === "num" ? "n" : "n s", k === "num" || !isN(t) ? showT(t) : showT(t).includes("?") ? showT(t).replace("?", v) : k === "buy" ? showT(t).replace("元", "=".concat(v, "元")) : "".concat(showT(t), "=").concat(v)));
      b.append(pic);
    } else b.append(pic, el("b", w === "zh" ? "z" : "e", t));
    $("play").append(b);
    let k0 = 0;
    const put = (k) => {
      b.style.transform = "translate(-50%,-50%) scale(".concat(k, ")");
    };
    put(0);
    await G.tween(0.35, (k) => put(k), "back");
    await say(w === "zh" ? ["gr_see", NOPIC.has(t) ? "c" + t : "r" + t] : w === "en" ? ["gr_see"].concat(named("en", t)) : ["gr_see", "x" + t], { min: 1.6 });
    await G.wait(0.35);
    if (G.run !== r) return;
    await G.tween(0.2, (k) => put(1 - k), "in");
    b.remove();
  },
  // 升档、降档的时候说一句。两题中间才说，不打断他
  async cheer() {
    const u = Gear.up;
    Gear.up = false;
    if (!u || G.ff) return;
    if (u === "gr_up") {
      UI.banner("升级！", 1.2);
      Snd.play("up", 0.9);
      Snd.play("yay", 0.7);
    }
    await say(u, { min: 0.8 });
  },
  /* 会的不用一关一关磨：刚打完的那关一次没错、档位又高，这一章的大王就提前开门 */
  boss(w) {
    const p = Save.d.prog[w], c = p / 5 | 0, b = c * 5 + 4;
    return Gear.on() && Save.d.gear[w].b === c + 1 && p < b && p % 5 ? b : -1;
  },
  won(w, i, miss) {
    if (!Gear.on() || i < 0) return false;
    const c = i / 5 | 0, k = i % 5, ok = k < 3 && miss === 0 && Gear.of(w) > 0 && Save.d.prog[w] === i + 1;
    const q = Save.d.gear[w];
    q.b = ok ? c + 1 : q.b === c + 1 && miss > 2 ? 0 : q.b;
    Gear.keep(w);
    if (ok) Save.put();
    return ok;
  },
  // 家长后台里的一行：五格小条、名字、最近二十题
  row_(w) {
    const q = Save.d.gear[w], g = Gear.of(w), d = el("div", "grw"), n = (q.l || "").length, o = (q.l || "").split("o").length - 1, b = el("span", "gbr");
    for (let i = -2; i < 3; i++) b.append(el("i", i <= g ? "on" : ""));
    d.append(el("b", "", WORLD[w].n), b, el("strong", "", Gear.N[g + 2]), el("small", "", n < 5 ? "再玩几题就看得出来" : "最近 ".concat(n, " 题，一次答对 ").concat(o, " 题")));
    return d;
  }
};
