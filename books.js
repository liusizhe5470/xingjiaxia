"use strict";
const BOOKS = {
  zh: [
    { m: "hong", at: "lava", c: ["mountain", "#ff8a3c", "#c8391a"], t: "大火山", p: ["山大，人小。", "火山！大火山！", "大火！大火！", "大风！大雨！", "火小，人大！", "大月，小火。"] },
    { m: "wala", at: "dusk", c: ["mouth", "#4fc3d9", "#1f6fae"], t: "大口", p: ["虫小，鸟大。", "鸟小，羊大。", "羊小，牛大。", "牛小，山大。", "山小，口大！", "大口，小果！"] },
    { m: "hong", at: "snow", c: ["snowman", "#8fc7ff", "#3a6fd0"], t: "雪人", p: ["下雪！下大雪！", "大雪人！小雪人！", "火山大笑，大火！", "雪人小，火山哭。", "下雪！雪大，火小。", "雪人笑，火山笑，人人笑！"] },
    { m: "gun", at: "farm", c: ["car", "#ffc43c", "#e07a14"], t: "你好", p: ["他哭：爸爸！妈妈！", "你好！你好！你上车！", "上山！下山！", "上船！下船！", "爸爸！妈妈！", "你好，我好，他好！"] },
    { m: "bao", at: "farm", c: ["@z1:瓜", "#7fd05a", "#2f8a3a"], t: "大瓜", p: ["我下田，牛下田。", "土上小禾，土上小瓜。", "下雨！禾大，瓜大！", "瓜好大！好大！", "瓜下山！人跳，牛跳！", "大口，小口，好瓜！"] },
    { m: "gun", at: "farm", c: ["bus", "#ffb13c", "#d9541e"], t: "上车", p: ["小狗上车，小猫上车。", "小鸡上车，小鸭上车。", "小兔上车，大鹅上车。", "车好小！好小！", "他好大！他上车！", "下车！下车！人人笑！"] },
    { m: "jia", at: "farm", c: ["rock", "#b9a6ff", "#6a48c8"], t: "他爱吃", p: ["小兔爱吃草。", "小鸡爱吃米。", "小猫爱吃鱼。", "看！他吃土，他吃石！", "来！来！你吃瓜！", "好吃！他爱瓜，他爱我！"] },
    { m: "ka", at: "farm", c: ["dog", "#6fc4ff", "#2a6fd0"], t: "小白狗", p: ["小白狗，去看花。", "绿草，红花，黄花，蓝花。", "下大雨！小狗跑！", "白狗去，黑狗来！", "来！来！你下水！", "黑狗下水，白狗上来！"] },
    { m: "bao", at: "farm", c: ["@z2:海", "#3fd0c8", "#137a9c"], t: "去看海", p: ["我爱海！我去看海！", "小河，大河，大海！", "沙上，红虾跳，绿龟跑。", "看！大黑鱼来！", "小虾哭，小贝哭。", "他笑：你好！你好！", "我爱海，海爱我！"] },
    // 第 2 期
    { m: "pot", at: "jungle", c: ["bird", "#ff8ab8", "#c22a70"], t: "十只小鸟", p: ["一只小鸟，来看花。", "三只小鸟，四只小鸟。", "五，六，七，八，九，十！", "十只小鸟，上！上！上！", "花飞！大花飞！", "他爱飞，他爱小鸟！"] },
    { m: "bao", at: "jungle", c: ["@z3:家", "#ffd24a", "#d9721a"], t: "一家人", p: ["我的家，有爷爷和奶奶。", "有哥哥和姐姐，有弟弟和妹妹。", "下大雨！他哭。", "妹妹看他，弟弟爱他。", "来！来！来我们家！", "我们是一家人！"] },
    { m: "pot", at: "jungle", c: ["flower", "#8fdc62", "#2f8a4a"], t: "春夏秋冬", p: ["春天来，花笑。", "夏天来，好热！下水！", "秋天来，大风！花飞！", "冬天来，下雪，好冷。", "他哭：我的花！我的花！", "早！早！春天来！", "花是大大的，红红的！"] },
    { m: "pud", at: "candy", c: ["door", "#ffc98a", "#c2622a"], t: "在不在", p: ["他在门后？不在！", "他在车里？不在！一只小狗！", "他在船里？不在！三只小鸭！", "里里外外，前前后后，不在！不在！", "看！他在狗的家里！", "大大的他，小小的家！"] },
    { m: "gun", at: "candy", c: ["@z4:蛋", "#9ad8ff", "#3a7cd0"], t: "蛋在跳", p: ["家里有饭，有汤，有面包。", "他吃饭，他吃肉，他吃面包。", "一个大蛋！他爱吃蛋！", "看！蛋在跳！", "蛋里有一只小鸡！", "小鸡笑：妈妈！妈妈！", "他不吃蛋，他爱小鸡。"] },
    { m: "pud", at: "candy", c: ["d_pudding", "#ff9ad0", "#b8347e"], t: "开门", p: ["开门！小猫来了。", "开门！小狗来了。", "小猫坐，小狗站，小鸡走。", "开门！他来了！", "坐下！坐下！他坐下了！", "门关不上了！", "我们在他上面跳！跳！跳！"] },
    { m: "ali", at: "jungle", c: ["@z5:象", "#a6e27a", "#3a8a4a"], t: "大象飞了", p: ["树林里，有虎，有象，有熊。", "小猴在树上。", "看！天上！他来了！", "他下不来了！他在树上！", "大象来，黑熊来，小虎来。", "一，二，三！下来了！", "大象飞了！黑熊飞了！小猴飞了！"] },
    { m: "ka", at: "farm", c: ["@z5:画", "#7fc8ff", "#2f66c8"], t: "他爱画画", p: ["书包里，有书，有本，有笔。", "他学画画。", "他画小鸟，小鸟飞了！", "他画大雨，下大雨了！", "跑！跑！好冷！", "他画一个家，大大的家！", "我们在家里看书，学字。"] },
    { m: "ali", at: "space", c: ["star", "#a48bff", "#4a34b0"], t: "看星星", p: ["天上有好多星星！好高！", "他会飞！他来了！", "大家坐好！我们飞了！", "看！山不高了，河好长！", "有多少星星？一，二，三，四，五！", "我们是一家人，好开心！"] }
  ],
  en: [
    { m: "bobo", at: "dusk", c: ["pig", "#ff9ac0", "#d0468a"], t: "Up, Pig!", p: ["The sun is up.", "The cat is up. The dog is up.", "The pig is in bed.", "Up, pig, up!", "The pig is up!", "The sun is in bed."] },
    { m: "bobo", at: "dusk", c: ["pie", "#ffb870", "#d8682a"], t: "No Pie!", p: ["A pie! A big pie!", "No pie!", "Is it in the bag? No! A bee!", "Is it in the log? No! An ant!", "Is it in the box? No! A fox!", "It is in Bobo!"] },
    { m: "hong", at: "farm", c: ["fish", "#6fd0ff", "#2470c8"], t: "The Big Fish", p: ["A duck in a boat.", "A frog in the boat. A bird in the boat.", "I see a fish. A big, big fish!", "Up, up, up!", "The boat is in the tree!", "I see the moon. I see a star."] },
    { m: "bao", at: "farm", c: ["@e1:jam", "#ff8a8a", "#c0304a"], t: "Jam!", p: ["A rat and a bat.", "I see a map. I see jam!", "Go, van, go!", "Jam! Jam! Jam!", "Jam on the rat! Jam on the bat!", "A fat rat. A fat bat."] },
    { m: "gun", at: "farm", c: ["@e1:chick", "#ffd84a", "#e08a14"], t: "Go, Chick!", p: ["The horse can run.", "The goat can run. The sheep can run.", "The little chick can run.", "The chick is on the horse!", "Go, horse, go!", "The little chick is the star!"] },
    { m: "gun", at: "farm", c: ["apple", "#a4e06a", "#3c9a3a"], t: "I Like Apples", p: ["I like apples.", "I like pears.", "I like grapes.", "I see a yellow lemon.", "No, no, no!", "I like melon! A big melon!"] },
    { m: "ka", at: "dusk", c: ["@e2:pot", "#c0a2ff", "#6e46cc"], t: "A Hot Pot", p: ["A big pot. A hot pot!", "A nut in the pot. An egg in the pot.", "Corn in the pot.", "A bug in the pot? No, no, no!", "A mug! The bug is in the mug.", "I like the hot pot!"] },
    { m: "bao", at: "farm", c: ["hat", "#ff9ad8", "#a23cc0"], t: "The Hat", p: ["A white hat.", "Red on the hat!", "Blue on the hat! Green on the hat!", "Yellow on the hat!", "The hat is black!", "I like the black hat!"] },
    { m: "jia", at: "sea", c: ["@e2:shark", "#7fb8ff", "#2a56c0"], t: "The Shark", p: ["I see a crab. I see a turtle.", "I see a whale. A big, big whale!", "A shark! A shark!", "Go, crab, go! Go, turtle, go!", "The shark has a cake!", "A cake! I like the shark!"] },
    { m: "bao", at: "jungle", c: ["@e2:crab", "#ffb04a", "#d2521e"], t: "Run, Run, Run!", p: ["The ant has six legs. Run, ant, run!", "The crab has ten legs. Run, crab, run!", "I can run! I can win!", "A web! A big, wet web!", "The ant and the crab win!", "A hug! I like a big hug!"] },
    { m: "pot", at: "jungle", c: ["@e3:nose", "#ffe06a", "#dc8a1a"], t: "Achoo!", p: ["Mom, Dad, and the baby.", "A little nose. A big nose!", "I see Flower!", "Achoo! Achoo! Achoo!", "A hand on the nose! A hand on the mouth!", "A big hug for Flower!"] },
    { m: "pot", at: "jungle", c: ["@e3:juice", "#a8e86a", "#4a9a2e"], t: "For You!", p: ["Bread for Dad. Soup for Mom.", "A donut for the boy. A cookie for the girl.", "A carrot for the horse. Honey for the bee.", "No bread. No donut. No cookie.", "Juice! Juice for Flower!", "Flower is big! Big, big, big!"] },
    { m: "gun", at: "candy", c: ["sun", "#8fd4ff", "#2f7ad0"], t: "A Big Day", p: ["Day! The sun is in the sky.", "Wind! Run, hat, run!", "Rain! I am wet!", "Snow! I like the snow!", "A big ball! A big, big, big ball!", "Night. I see ten stars."] },
    { m: "pud", at: "candy", c: ["cake", "#ffa0c8", "#c03a80"], t: "The Cake Can Run!", p: ["I see a panda. I see a zebra.", "I see a lion, a tiger, and a bear.", "The monkey can see a cake!", "A cake! A big, yellow cake!", "Oh, no! The cake can run!", "Run, lion, run! Run, monkey, run!", "The cake likes a big hug!"] },
    { m: "pud", at: "candy", c: ["frog", "#9ae874", "#3c963e"], t: "I Can Jump!", p: ["The frog can jump. I can jump!", "The fish can swim. I can swim!", "The monkey can climb. I can climb!", "The bird can fly. I can fly!", "No, no, no! I can not fly!", "I can dance! Dance, dance, dance!"] },
    { m: "ka", at: "space", c: ["@e5:sock", "#7ab4ff", "#3050c0"], t: "A Sock on My Hand", p: ["I have a shirt, pants, and a coat.", "A sock on my hand!", "A shoe on my ear!", "Pants on my nose!", "No, no, no! A sock on my foot!", "A shirt, a coat, and a hat. I can go!"] },
    { m: "ali", at: "dusk", c: ["@e5:truck", "#7fe0a8", "#1f8a5a"], t: "Stop! Go!", p: ["Red! Stop, bike! Stop, truck!", "Green! Go, bike! Go, truck!", "A train! Stop, stop, stop!", "A plane? No! It is Spacey!", "Red! Green! Red! Green! Stop! Go! Stop! Go!", "Up, up, up! The truck can fly!"] },
    { m: "ali", at: "space", c: ["@e5:gift", "#b69aff", "#5a3ac8"], t: "My Friends", p: ["It is night. I have no friend.", "I see a party! Go, go, go!", "A gift for you! A gift for me!", "Sing, sing, sing! A happy song!", "Dance, lion! Dance, bear! Dance, panda!", "I have ten friends!", "I am happy! I like you!"] }
  ]
};
const bookTok = (w, s) => {
  const L = [];
  if (w === "zh") for (const c of s) {
    if (/[\u4e00-\u9fff]/.test(c)) L.push({ t: c, e: "" });
    else L[L.length - 1].e += c;
  }
  else for (const x of s.split(" ")) {
    const m = /^([A-Za-z']+)([^A-Za-z']*)$/.exec(x);
    L.push({ t: m[1], e: m[2] });
  }
  return L;
};
const tokId = (w, t, c) => "B".concat(w).concat(c, ":").concat(t.toLowerCase());
for (const w of ["zh", "en"]) BOOKS[w].forEach((b, c) => [b.t, ...b.p].forEach((s, i) => {
  LINES["B".concat(w).concat(c, "_").concat(i)] = w === "zh" ? i ? s : s + "！" : ["en", i ? s : s + (/[!?.]$/.test(s) ? "" : "!")];
  for (const { t } of bookTok(w, s)) LINES[tokId(w, t, c)] = w === "zh" ? t + "！" : ["en", CAP(t.toLowerCase()) + "!"];
}));
Object.assign(LINES, { bk_new: "哇，送你一本小书！点一点，打开它！", bk_tap: "点一点字，它会念给你听！", bk_you: "这一次，你来念！不认识的字，点一点它！", bk_end: "读完啦！你会自己读书啦！", "bk_end#1": "真棒！这本小书，你读完啦！", bk_lock: "打败这里的大王，就送你一本小书！", bk_map: "你有一本新的小书，点一点，打开看看吧！" });
Object.assign(LINES_E, { bk_new: "Wow! A new book for you! Tap it to open it!", bk_tap: "Tap a word, and it will talk to you!", bk_you: "Now you read it! Tap a word if you need help!", bk_end: "The end! You can read a book!", "bk_end#1": "Good job! You read the whole book!", bk_lock: "Beat the boss here, and you will get a book!", bk_map: "You have a new book! Tap it to open it!" });
ALT.bk_end = [LINES["bk_end#1"]];
ALT["bk_end~e"] = [LINES_E["bk_end#1"]];
Rec.groups.push(["小书里说的话", ["bk_new", "bk_tap", "bk_you", "bk_end", "bk_lock", "bk_map"]], ...["zh", "en"].map((w) => [w === "zh" ? "汉字小书（每一页）" : "英语小书（每一页）", BOOKS[w].flatMap((b, c) => [...b.p.keys()].map((i) => "B".concat(w).concat(c, "_").concat(i + 1)))]));
