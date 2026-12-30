"use strict";
const ZH = {
  水: ["water", "w", "喝水的水"],
  火: ["fire", "h", "火车的火"],
  山: ["mountain", "k", "大山的山"],
  日: ["sun", "h", "日出的日"],
  月: ["moon", "a", "月亮的月"],
  木: ["tree", "k", "木头的木"],
  大: ["elephant", "k", "大象的大"],
  小: ["chick", "f", "小鸡的小"],
  人: ["man", "f", "大人的人"],
  石: ["rock", "k", "石头的石"],
  风: ["wind", "a", "大风的风"],
  雨: ["rain", "w", "下雨的雨"],
  口: ["mouth", "a", "张口的口"],
  手: ["hand", "k", "小手的手"],
  足: ["foot", "k", "足球的足"],
  牛: ["cow", "f", "小牛的牛"],
  羊: ["sheep", "f", "小羊的羊"],
  马: ["horse", "f", "小马的马"],
  鱼: ["fish", "w", "小鱼的鱼"],
  鸟: ["bird", "a", "小鸟的鸟"],
  虫: ["bug", "f", "虫子的虫"],
  花: ["flower", "a", "红花的花"],
  草: ["grass", "f", "小草的草"],
  果: ["apple", "k", "苹果的果"],
  云: ["cloud", "w", "白云的云"],
  星: ["star", "h", "星星的星"],
  雪: ["snowman", "w", "下雪的雪"],
  车: ["car", "k", "汽车的车"],
  船: ["boat", "w", "小船的船"],
  门: ["door", "k", "开门的门"],
  上: ["up", "a", "上面的上"],
  下: ["down", "k", "下面的下"],
  飞: ["jet", "a", "飞机的飞"],
  哭: ["cry", "w", "大哭的哭"],
  笑: ["smile", "f", "大笑的笑"],
  跳: ["bunny", "k", "跳高的跳"]
};
const OLDZ = Object.keys(ZH), HANZI = {};
for (const c in ZH) HANZI[c] = ZH[c][0];
const EN = { cat: "f", dog: "f", pig: "k", sun: "h", hat: "a", egg: "k", bus: "k", car: "k", cow: "f", box: "k", cup: "w", bed: "k", bee: "a", ant: "f", fox: "f", hen: "f", pen: "f", pie: "h", jet: "a", fan: "a", key: "k", bag: "k", top: "a", log: "k", duck: "w", frog: "w", ball: "k", fish: "w", bird: "a", boat: "w", cake: "h", milk: "w", book: "k", star: "h", moon: "a", tree: "k" };
const OLDE = Object.keys(EN), WORDS3 = Object.keys(EN).filter((w) => w.length === 3), WORDS4 = Object.keys(EN).filter((w) => w.length === 4);
const TAG = { w: ["water", "#2aa5ff", "怕水"], h: ["fire", "#ff6a2b", "怕热"], k: ["rock", "#8a90ac", "怕重"], a: ["wind", "#30c3dd", "怕风"], f: ["smile", "#ffb224", "怕痒痒"] };
const WEAK = { wala: ["k", "f"], dong: ["h"], hong: ["w"], bobo: ["a"] }, HARD = { wala: ["w"], dong: ["w"], hong: ["h"], bobo: ["w"] };
const STY = {}, ENP = {};
DATA.zh.forEach((r, j) => {
  const g = (j + 3) / 3 | 0;
  for (const x of r[1].split(" ")) {
    const [, c, w, s, a, no] = /^(.)([^a-z]+)([a-z])([whkaf])(-?)$/.exec(x);
    ZH[c] = [no ? "say" : "@z".concat(g, ":").concat(c), a, w];
    STY[c] = s;
  }
});
DATA.en.forEach((r, j) => {
  const g = (j + 3) / 3 | 0;
  for (const x of r[1].split(" ")) {
    const [w, k] = x.split(":");
    EN[w] = k[1];
    ENP[w] = "@e".concat(g, ":").concat(w);
    STY[w] = k[0];
  }
});
const NOPIC = new Set(Object.keys(ZH).filter((c) => ZH[c][0] === "say"));
const REGION = [["星光城", "Star City"], ["青草农场", "Green Farm"], ["海底世界", "Under the Sea"], ["恐龙丛林", "Dino Jungle"], ["糖果王国", "Candy Land"], ["星星太空", "Outer Space"], ["冰雪极地", "Ice World"], ["玩具城", "Toy Town"], ["彩虹云端", "Rainbow Clouds"]];
const WORLD = {
  zh: { n: "汉字岛", c: ["#ffb224", "#e0561c"], ch: ["天和地", "身体和动物", "看世界"], it: ["水火山", "日月木", "大小人", "石风雨", "", "口手足", "牛羊马", "鱼鸟虫", "花草果", "", "云星雪", "车船门", "上下飞", "哭笑跳", ""].map((s) => [...s]) },
  en: { n: "英语岛", c: ["#ff7fa8", "#c02a78"], ch: ["最先学的单词", "更多小单词", "身边的东西"], it: ["cat dog pig", "sun hat egg", "bus car cow", "cup box bed", "", "fox ant bee", "pie hen pen", "jet fan key", "log bag top", "", "duck frog ball", "bird fish boat", "cake milk book", "tree star moon", ""].map((s) => s ? s.split(" ") : []) },
  // 数字岛的题目写法见 math.js。同一关里三个答案不能一样
  ma: { n: "数字岛", c: ["#4fb8ff", "#2a56d8"], ch: ["加一加，减一减", "十几和几十", "动动脑"], it: ["2+2 3+2 4+2", "3+3 5+2 4+4", "5-2 6-2 7-2", "6-4 8-3 9-2", "", "11 12 15", "13 16 18", "20 30 50", "24 35 47", "", "9_10 7_10 6_10", "10+2 10+5 10+8", "2,4,6 5,10,15 10,20,30", "10-3 5+4 9-5", ""].map((s) => s ? s.split(" ") : []) }
};
const SUBS = ["zh", "en", "ma"], NCP = 3 + DATA.zh.length, NLV = NCP * 5, NRG = NCP / 3, TCP = 9, TLV = TCP * 5, termOf = (cp) => cp / TCP | 0;
const WORDS = {}, SENTS = {};
for (const w of SUBS) {
  const o = WORLD[w];
  for (let i = 4; i < 15; i += 5) o.it[i] = o.it.slice(i - 4, i).flat();
  DATA[w].forEach((r, j) => {
    const C = r[1].split(" ").map((x) => w === "zh" ? x[0] : w === "en" ? x.split(":")[0] : x);
    o.ch.push(r[0]);
    o.it.push(...C.length > 6 ? [C.slice(0, 3), C.slice(3, 6), C.slice(6, 9), C.slice(9), C] : [C.slice(0, 3), C.slice(3), C, C, C]);
    if (w === "zh") {
      WORDS[j + 3] = r[2].split(" ").filter(Boolean);
      SENTS["zh" + (j + 3)] = r[3].split(" ").filter(Boolean).map((x) => x.split("/"));
    }
    if (w === "en") SENTS["en" + (j + 3)] = r[2].split(" ").filter(Boolean).map((x) => x.split("/"));
  });
}
const MHUE = { wala: [1.6, -2.4, 2.5], dong: [0.8, -1.6, 3.14], hong: [0.8, -0.8, 1.2], bobo: [1.6, 3.14, -1.6], gun: [3.14, -1, 1.6], bao: [1.6, -1.6, 2.5], jia: [-2.4, 0.8, -1.6], ka: [0.8, 2.4, -1.6], pot: [0.8, -1.6, 3.14], pud: [-0.8, 2, 3.14], ali: [2.4, -1.6, 1.6], xue: [1.4, -1.6, 2.6], tuo: [-2.4, 1.2, -1.6], lei: [1.2, -0.9, 2.5], ling: [-2.8, 2.4, -1.4], fang: [0.8, 3.14, -1.6], dang: [-2.4, 0.8, 2] };
const KHUE = { yan: [-0.7, 0.7], niu: [-2.4, 2.4], sha: [1.2, 2.4], long: [-2.4, 1.8], qiao: [-0.9, 0.5], hei: [1.2, -1.2], mam: [0.9, -1.2], jix: [-2.4, 0.6], fei: [2.4, -1.8] };
const hueOf = (w, i) => {
  const k0 = monOf(w, i);
  if (KHUE[k0]) return w === "zh" ? 0 : KHUE[k0][w === "en" ? 0 : 1];
  const H = MHUE[k0], n = timesOf(w, i) % 4;
  return H && n ? H[n - 1] : 0;
};
const TP = ["new", "new", "mix", "sent", "boss"], level = (w, i) => {
  const cp = i / 5 | 0, k = i % 5, tp = cp % TCP < 3 ? k === 4 ? "boss" : "new" : TP[k];
  return { w, i, cp, k, rg: cp / 3 | 0, ch: cp < 3 ? cp : tp === "new" ? 1 : 2, tp, rev: k === 4, it: WORLD[w].it[i], all: k === 4 && cp % 3 === 2 ? [0, 1, 2].flatMap((j) => WORLD[w].it[(cp - j) * 5 + 4]) : null, mon: monOf(w, i), hue: hueOf(w, i), chief: k === 4 && cp % 3 !== 2 };
};
const KINGK = ["yan", "niu", "sha", "long", "qiao", "hei", "mam", "jix", "fei"];
const MONT = {
  zh: "hong dong gun wala bao|pud jia pot lei ka|tuo xue ali bobo yan|pot gun wala bao pud|xue hong tuo ali lei|dong ka jia bobo niu|hong tuo xue dong lei|jia bobo wala pud ali|pot gun bao ka sha|hong wala dong pot xue|bao gun lei ka jia|bobo ali pud tuo long|dong wala lei jia pot|pud ali bao tuo bobo|gun xue hong ka qiao|ali pot pud tuo gun|hong ka wala bao ali|xue dong lei bobo hei|tuo wala jia xue dong|bao ka pud gun pot|bobo hong ali lei mam|ka tuo pud jia bao|hong xue dong bobo tuo|lei wala pot gun jix|ali bobo xue lei jia|wala ka gun pot bao|pud hong dong tuo fei",
  en: "wala bobo hong dong ka|pud bao gun tuo pot|ali xue jia lei yan|gun wala pot ka tuo|bao lei xue ali hong|bobo pud dong jia niu|wala xue lei bobo gun|dong jia ali pud hong|tuo bao ka pot sha|gun ali hong xue bao|dong pot lei wala ka|bobo pud tuo jia long|dong wala ka lei pud|ali bobo jia bao gun|xue tuo hong pot qiao|ali ka wala bao pud|tuo pot bobo hong ali|gun dong xue lei hei|jia ka bao pud dong|xue lei bobo gun hong|tuo wala pot ali mam|ka pud lei tuo jia|dong bobo hong wala ka|bao gun pot xue jix|lei ali bobo dong pud|hong jia xue tuo lei|gun wala bao pot fei",
  ma: "wala dong fang hong gun|xue ali ka jia pud|bao lei pot bobo yan|gun wala ka bao ling|fang pot tuo hong dong|pud xue bobo jia niu|ling ali fang dong pud|bobo jia lei bao wala|tuo ling xue ka sha|pot dang bao fang lei|hong gun ali dang tuo|xue bobo ling pud long|dong wala fang gun ka|dang pud ali lei hong|ling fang bobo pot qiao|ali ka dang tuo fang|dong jia gun hong dang|bao ling lei fang hei|xue dong ali dang jia|ling lei pud bao xue|wala pot tuo dang mam|ka pud gun fang wala|dang tuo dong xue ka|hong ling lei fang jix|bobo ali dang jia pot|ling lei xue hong ka|dong dang wala fang fei"
};
for (const w in MONT) MONT[w] = MONT[w].split(/[| ]/);
const monOf = (w, i) => MONT[w][clamp(i, 0, NLV - 1)], kingOf = (w, r) => monOf(w, r * 15 + 14);
const metOf = (w, n) => {
  const S = new Set(MONT[w].slice(0, Math.max(0, n)));
  return SPECS.filter((k, i) => S.has(k) || i < 4);
};
const timesOf = (w, i) => {
  const k = monOf(w, i);
  let n = 0;
  for (let j = 0; j < i; j++) if (MONT[w][j] === k) n++;
  return n;
};
const firstOf = (k) => SUBS.map((w) => [w, MONT[w].indexOf(k)]).filter((x) => x[1] >= 0).sort((a, b) => a[1] - b[1])[0];
const chIt = (w, cp) => cp < 3 ? WORLD[w].it[cp * 5 + 4] : WORLD[w].it[cp * 5 + 4], cpOf = {};
for (const w of SUBS) for (let c = 0; c < NCP; c++) for (const t of chIt(w, c)) cpOf[t] = c;
const CLASH = ["和河禾", "五午", "十石", "弟地", "夏下", "大象", "冬雪", "里力", "他她", "衣一", "友有", "歌哥", "机鸡", "虹红", "新心", "打大", "抱包", "糖汤", "冰饼", "彩菜", "谁水", "起七气", "会回", "左坐", "右有友", "过果", "床船", "也爷夜", "房家", "乐笑", "朋们", "朋和", "友和", "男哥弟他", "女姐妹她", "唱歌", "新车", "雷雨", "光日", "牙鸭", "路绿", "送冬", "茶叉", "伞三山", "桌捉", "这热", "年奶", "听星", "说手", "王忘", "桥叫", "进今", "孩海", "梦们", "生声"], CLASHE = ["fast car van bus truck", "slow turtle snail", "sun sunny day hot", "tired sleepy sleep", "long pencil pen", "tall tree", "brave boy hero", "king dad", "queen mom girl", "storm rain", "cold snow", "warm hot", "mouse rat", "rabbit chick", "read book", "open door", "house farm", "eat rice", "drink juice cup", "kick ball", "throw ball", "draw crayon", "write pencil", "dragon lizard snake", "parrot bird", "bath tub", "clock watch", "penguin bird", "owl bird", "teacher mom"].map((s) => s.split(" ")), clash = (w, a, b) => a !== b && (w === "zh" ? CLASH.some((s) => s.includes(a) && s.includes(b)) : w === "en" && CLASHE.some((s) => s.includes(a) && s.includes(b)));
const apart = (w, L, base = []) => {
  const B = base.slice();
  return L.filter((t) => !B.some((b) => clash(w, t, b)) && B.push(t));
};
const picOf = (w, id) => w === "zh" ? ZH[id][0] : w === "en" ? ENP[id] || id : "star", tagOf = (w, id) => w === "zh" ? ZH[id][1] : w === "en" ? EN[id] : null;
const SHAPES = { circle: "圆形", triangle: "三角形", square: "正方形", rect: "长方形", star: "五角星", heart: "爱心", oval: "椭圆形", diamond: "菱形", trapezoid: "梯形", hexagon: "六边形", moon: "月牙形", cross: "十字形", ball: "球", cube: "正方体", cylinder: "圆柱体", cone: "圆锥体", pyramid: "金字塔形", box3: "长方体" };
const KINDS = {}, kind = (t) => {
  t = String(t);
  return KINDS[t] || (KINDS[t] = /^\d+$/.test(t) ? "num" : t[0] === "@" ? "shp" : /^c\d/.test(t) ? "clk" : t[0] === "$" ? "buy" : t.includes(",") ? "pat" : t.includes("_") ? "ten" : t.includes("?") ? "gap" : t.includes("x") ? "mul" : t.includes("/") ? "div" : (t.match(/[+-]/g) || []).length > 1 ? "tri" : t.includes("+") ? "add" : "sub");
};
const nums = (t) => (String(t).match(/\d+(\.\d+)?/g) || []).map(Number), ops = (t) => String(t).match(/[+-]/g) || [];
const calc = (t) => {
  const m = nums(t), o = ops(t);
  return m.slice(1).reduce((a, b, i) => o[i] === "-" ? a - b : a + b, m[0]);
};
const nextOf = (m) => {
  const [a, b, c] = m;
  if (b - a === c - b) return 2 * c - b;
  if (a * c === b * b) return c * c / b;
  return 2 * c - b;
};
const val = (t) => {
  const k = kind(t), m = nums(t);
  return k === "num" ? m[0] : k === "ten" || k === "gap" ? m[1] - m[0] : k === "pat" ? nextOf(m) : k === "mul" ? m[0] * m[1] : k === "div" ? m[0] / m[1] : k === "clk" ? String(t) : k === "shp" ? String(t) : calc(t);
};
const isN = (t) => !["clk", "shp"].includes(kind(t));
const clkT = (t) => {
  const h = nums(t)[0], q = Math.round(h % 1 * 60);
  return "".concat(h | 0, ":").concat(String(q).padStart(2, "0"));
};
const showT = (t) => {
  t = String(t);
  if (/^[a-z\u4e00-\u9fff]+$/i.test(t)) return t;
  const k = kind(t), m = nums(t);
  return k === "ten" || k === "gap" ? "".concat(m[0], "+?=").concat(m[1]) : k === "pat" ? m.join(" ") + " ?" : k === "clk" ? clkT(t) : k === "shp" ? SHAPES[t.slice(1)] : k === "buy" ? t.slice(1).replace("-", "−") + "元" : k === "mul" ? "".concat(m[0], "×").concat(m[1]) : k === "div" ? "".concat(m[0], "÷").concat(m[1]) : t.replace(/-/g, "−");
}, shortT = (t) => {
  const k = kind(t), m = nums(t);
  return k === "ten" || k === "gap" ? m[0] + "+?" : k === "pat" ? m.join(" ") : showT(t);
};
const valT = (t) => {
  const k = kind(t);
  return k === "clk" ? clkT(t) : k === "shp" ? SHAPES[String(t).slice(1)] : String(val(t));
};
const zhNum = (n) => {
  const d = "零一二三四五六七八九";
  if (n >= 1e3) return d[n / 1e3 | 0] + "千";
  if (n >= 100) {
    const r = n % 100;
    return d[n / 100 | 0] + "百" + (r ? r < 10 ? "零" + d[r] : (r < 20 ? "一" : "") + zhNum(r) : "");
  }
  if (n < 10) return d[n];
  if (n < 20) return "十" + (n % 10 ? d[n % 10] : "");
  return d[n / 10 | 0] + "十" + (n % 10 ? d[n % 10] : "");
};
const zhCnt = (n) => n === 2 ? "两" : zhNum(n);
const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const LINES = {
  hold: "按住徽章，变身！",
  hold2: "按住，不要松手！",
  hero: "星甲侠，登场！",
  isle: "选一座小岛吧！",
  zh: "汉字岛！",
  en: ["en", "English Island!"],
  ma: "数字岛！",
  i_wala: "小心！大嘴怪来啦！准备战斗！",
  i_dong: "好冷呀！冰棍怪来啦！准备战斗！",
  i_hong: "小心火！火山怪来啦！准备战斗！",
  i_bobo: "快看天上！章鱼怪飞来啦！准备战斗！",
  s_fire_水: "着火啦！快用水！",
  s_fire_雨: "着火啦！快下雨！",
  s_ice_火: "冻住啦！快用火！",
  s_ice_日: "冻住啦！快叫太阳，日！",
  s_big_大: "怪兽变大了！我们也变大！",
  s_big_小: "怪兽太大了！把它变小！",
  s_rock_山: "滚过来啦！用大山挡住！",
  s_rock_大: "滚过来啦！变大，踢回去！",
  s_dark_日: "天黑啦！快叫太阳，日！",
  s_dark_月: "天黑啦！快请月亮，月！",
  s_mad_月: "怪兽发脾气啦！请月亮哄它睡觉！",
  s_imps_风: "小捣蛋来啦！用大风吹走！",
  s_imps_人: "小捣蛋好多呀！多叫几个人！",
  s_lava_雨: "它的头着火啦！快下雨！",
  s_lava_水: "它的头着火啦！快用水！",
  s_rush_木: "它冲过来啦！种大树，木！",
  s_rush_山: "它冲过来啦！用大山挡住！",
  s_rush_石: "它冲过来啦！用大石头！",
  x_no: "嗯，不太对，再试一个！",
  x_fire: "哎呀，火更大啦！",
  x_wood: "哎呀，木头也着火啦！",
  x_ice: "哎呀，越来越冷啦！",
  x_big: "哈哈，它一点也不怕！",
  x_small: "哎呀，我被压扁啦！",
  x_dark: "还是好黑呀！",
  x_mad: "它更生气啦！",
  m_load: "算一算，装几颗星星？",
  m_more: "还没破！再装几颗！",
  m_fire: "预备，发射！",
  m_full: "吃饱啦！",
  m_add: "一共有几个小捣蛋？",
  m_less: "还差几个，再来！",
  m_over: "多啦多啦！",
  m_left: "还剩几个气球？",
  m_big: "哪个数更大？点大的那个！",
  m_ord: "从小到大，按顺序点一点！",
  m_over2: "多啦！点一下多出来的，拿掉它！",
  combo: "怪兽晕啦！快点它，打打打！",
  pair: "翻开一张星星卡，看看是什么！",
  pair2: "再翻一张！",
  fly: "飞起来！用手指带着星甲侠飞！",
  b_ko: "打中弱点，一招打倒！",
  b_hardn: "不一样！再算一算！",
  b_super: "必杀技准备好啦！",
  b_fail: "没能量啦！没关系，充满电，再来一次！",
  g_wala: "大嘴小弟冲上来啦！",
  g_dong: "冰棍小弟冲上来啦！",
  g_hong: "火山小弟冲上来啦！",
  g_bobo: "章鱼小弟冲上来啦！",
  g_big: "轮到大怪兽啦！",
  k_n: "数一数它头上是几，选一样的武器！",
  f_star: "用手指，划出流星！",
  f_wind: "用手指，画圈圈！",
  f_pals: "快点哨子，叫伙伴们冲呀！",
  f_star2: "流星拳！看招！",
  f_wind2: "超级龙卷风！转起来！",
  f_pals2: "伙伴们，冲呀！",
  e_wala: "它说对不起，再也不乱吃啦！",
  e_dong: "它说对不起，要请大家吃冰棍！",
  e_hong: "它说对不起，要帮大家烤红薯！",
  e_bobo: "它说对不起，要给大家吹泡泡！",
  friend: "没关系，我们做朋友吧！",
  got: "得到新武器！",
  rest: "星甲侠要充电啦，我们也休息一下吧！",
  test: "你好呀，我是星甲侠！",
  testen: ["en", "Hello! Let's find the cat!"]
};
const CAP = (w) => w[0].toUpperCase() + w.slice(1), SPELL = (w) => [...w.toUpperCase()].join(", ");
for (const c in ZH) {
  LINES["c" + c] = c + "！";
  LINES["d" + c] = "".concat(c, "，").concat(ZH[c][2], "。涂一涂！");
  LINES["h" + c] = "找一找，".concat(c, "！");
  LINES["j" + c] = "接住，".concat(c, "！");
  LINES["u" + c] = "用".concat(c, "打它！");
  LINES["q" + c] = "强化武器，".concat(c, "！");
  LINES["w" + c] = "新武器，".concat(c, "！");
  LINES["e" + c] = "不是这个！再找找".concat(c, "，").concat(ZH[c][2], "！");
}
for (const w in EN) LINES["c_" + w] = ["en", CAP(w) + "!"];
Object.assign(LINES, { en: "英语岛！", ze_d: "用手指涂一涂，把它涂出来！", ze_h: "找一找，是哪个？", ze_p: "点一点字母，拼出这个单词！", ze_j: "接住字母，拼出这个单词！", ze_q: "强化武器！是哪个？", ze_n: "新武器！", ze_v2: "不是它哦，再找找！", ze_P: "它想吃这块饼干！", ze_Y: "大声喊出来！", ze_T: "听一听，把词排成一句话！" });
for (const t in CRY) if (CRY[t][2]) {
  if (!EN[t]) LINES["o" + t] = "".concat(t, "！").concat(CRY[t][2]);
}
for (let n = 0; n <= 100; n++) LINES["n" + n] = zhNum(n) + "！";
LINES.n1000 = "一千！";
for (let n = 1; n <= 100; n++) {
  const c = zhCnt(n), a = n / 10 | 0, b = n % 10;
  LINES["z" + n] = "找一找，".concat(zhNum(n), "！");
  LINES["b" + n] = "戳破".concat(c, "个气球！");
  LINES["k" + n] = n > 10 ? "装".concat(c, "颗星星！十颗是一捆！") : "装".concat(c, "颗星星！");
  LINES["a" + n] = "它想吃".concat(c, "个苹果！");
  LINES["d" + n] = n > 10 ? "".concat(zhNum(n), "，").concat(a === 1 ? "十和".concat(zhNum(b)) : "".concat(zhCnt(a), "个十") + (b ? "，和".concat(zhNum(b)) : ""), "。涂一涂！") : "".concat(zhNum(n), "，").concat(c, "颗星星。涂一涂！");
}
const clkZ = (t) => {
  const h = nums(t)[0], q = Math.round(h % 1 * 60), H = zhCnt(h | 0);
  return "".concat(H, "点") + (q === 30 ? "半" : q ? zhNum(q) + "分" : "");
};
const OPW = { "+": "加", "-": "减" }, readT = (t) => {
  const k = kind(t), m = nums(t).map(zhNum), o = ops(t), C = nums(t).map(zhCnt);
  return k === "add" || k === "sub" || k === "tri" ? m[0] + o.map((c, i) => OPW[c] + m[i + 1]).join("") : k === "ten" ? "".concat(m[0], "和几，凑成十") : k === "gap" ? "".concat(m[0], "加几，等于").concat(m[1]) : k === "pat" ? "".concat(m.join("，"), "，下一个是几") : k === "clk" ? clkZ(t) : k === "shp" ? SHAPES[String(t).slice(1)] : k === "buy" ? o[0] === "+" ? "一个".concat(C[0], "元，一个").concat(C[1], "元，一共几元") : "有".concat(C[0], "元，花掉").concat(C[1], "元，还剩几元") : k === "mul" ? "".concat(C[0], "个").concat(m[1], "，一共是几") : k === "div" ? "".concat(C[0], "个苹果，平均分给").concat(C[1], "个人，每人几个") : m[0];
};
const askT = (t) => {
  const k = kind(t), r = readT(t);
  return k === "add" || k === "sub" || k === "tri" ? r + "，等于几？" : k === "num" ? "找一找，".concat(r, "！") : k === "clk" ? "找一找，哪个钟是".concat(r, "？") : k === "shp" ? "找一找，".concat(r, "！") : r + "？";
};
const fullT = (t) => {
  const k = kind(t), m = nums(t).map(zhNum), C = nums(t).map(zhCnt);
  if (k === "clk" || k === "shp") return readT(t) + "！";
  const n = val(t), v = zhNum(n), c = zhCnt(n);
  return k === "ten" ? "".concat(m[0], "和").concat(v, "，凑成十！") : k === "gap" ? "".concat(m[0], "加").concat(v, "，等于").concat(m[1], "！") : k === "pat" ? "".concat(m.join("，"), "，").concat(v, "！") : k === "num" ? v + "！" : k === "buy" ? ops(t)[0] === "+" ? "一共".concat(c, "元！") : "还剩".concat(c, "元！") : k === "mul" ? "".concat(C[0], "个").concat(m[1], "，是").concat(v, "！") : k === "div" ? "每人".concat(c, "个！") : "".concat(readT(t), "等于").concat(v, "！");
};
for (const t of new Set(WORLD.ma.it.flat())) {
  LINES["y" + t] = askT(t);
  LINES["x" + t] = fullT(t);
  LINES["q" + t] = "强化武器！" + askT(t);
  if (["add", "sub", "tri"].includes(kind(t))) LINES["a" + t] = "它想吃".concat(readT(t), "个苹果，算一算，喂几个？");
}
for (const t of WORLD.ma.it.flat()) if (kind(t) === "clk") {
  const h = nums(t)[0], n = h | 0;
  LINES["g" + t] = "".concat(clkZ(t), "！把红色的短针，拨到").concat(h > n ? "".concat(zhNum(n), "和").concat(zhNum(n % 12 + 1), "的中间") : zhNum(n), "！");
}
Object.assign(LINES, { m_less2: "钱不够，再加一点！", m_over3: "给多啦！点一下硬币，拿回来！", puz: "拼一拼！", puze: "拼一拼，拼成一幅图！" });
for (const c in WORDS) for (const x of WORDS[c]) {
  LINES["W" + x] = x + "！";
  LINES["V" + x] = "组一个词，".concat(x, "！");
}
for (const k in SENTS) SENTS[k].forEach((q, i) => {
  LINES["S".concat(k, "_").concat(i)] = k[0] === "e" ? ["en", q[0][0].toUpperCase() + q.join(" ").slice(1) + "."] : q.join("") + "。";
  const s = LINES["S".concat(k, "_").concat(i)];
  if (k[0] !== "e") LINES["T".concat(k, "_").concat(i)] = "听好了，请词上车。".concat(s);
});
const Learn = {
  mem: {},
  recent: [],
  known: (k) => {
    const m = Learn.mem[k];
    return !!m && m.streak >= 3 && !m.bad;
  },
  star: (k) => {
    const m = Learn.mem[k];
    return !m ? 0 : m.bad > 0 ? 1 : Math.min(3, 1 + (m.streak >= 3) + (m.streak >= 6));
  },
  choose(list, key = (x) => x) {
    const w = list.map((x) => {
      const k = key(x), m = Learn.mem[k];
      let v = 1;
      if (m) v += Math.min(m.bad, 3) * 1.4 - Math.min(m.streak, 6) * 0.1;
      if (Learn.recent.includes(k)) v *= 0.05;
      return Math.max(v, 0.02);
    });
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) {
      r -= w[i];
      if (r <= 0) {
        Learn.seen(key(list[i]));
        return list[i];
      }
    }
    return list[list.length - 1];
  },
  seen(k) {
    Learn.recent.push(k);
    if (Learn.recent.length > 5) Learn.recent.shift();
  },
  // ev：1 没有提示的考题（默认），0 照着描、照着点，只算练过
  mark(sub, key, show, miss, ev = 1) {
    Save.mark(Save.d, Save.p, sub, key, show, miss, ev);
    if (miss) G.weak.add(key);
    Gear.tell(sub, miss, ev);
    Save.put();
  }
};
