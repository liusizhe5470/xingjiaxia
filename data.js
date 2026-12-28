"use strict";
const DATA = {
  zh: [
    ["我爱我家", "爸爸爸的爸ck 妈妈妈的妈kf 我我们的我kf 你你好的你ta 他他们的他ck 好好人的好dh", "爸爸 妈妈 你好 好人 大人 小手", "爸爸/妈妈/好 你好/小鸟 小马/跳/上船"],
    ["田野里", "田田地的田gf 土泥土的土dk 禾禾苗的禾gf 米大米的米rf 瓜西瓜的瓜dw 豆豆子的豆rk", "水田 大米 木瓜 土豆 瓜田 火山", "山上/下/大雨 小牛/下/田 木瓜/好/大"],
    ["小动物", "鸡小鸡的鸡cf 鸭小鸭的鸭cw 鹅大鹅的鹅ca 猫小猫的猫cf 狗小狗的狗ck 兔小兔的兔ck", "小鸡 小鸭 大鹅 小猫 小狗 小兔", "小狗/跳/上车 小鸭/下/水 小兔/跳/下山"],
    ["动一动", "吃好吃的吃kf 看看书的看bh 爱爱心的爱kh 来过来的来xf 去出去的去xa 跑跑步的跑ca", "好吃 好看 爱吃 跑马 上去 下来", "我/爱/妈妈 小猫/爱/吃/鱼 爸爸/来/看/我"],
    ["五颜六色", "红红花的红ph 黄黄牛的黄ph 蓝蓝天的蓝pw 绿绿草的绿pf 白白云的白pa 黑黑狗的黑pk", "红花 绿草 白云 黑马 黄牛 蓝鸟", "红花/绿草/好看 白云/飞/来 黑狗/跑/去"],
    ["大海边", "海大海的海vw 河小河的河vw 沙沙子的沙vh 贝贝壳的贝tw 虾大虾的虾rw 龟乌龟的龟ck", "大海 小河 河马 沙土 海龟 小虾", "我/爱/看/大海 海龟/来/吃/虾 大船/去/看/海"],
    ["数一数", "一一个的一nk 二一二三的二nk 三三个的三nk 四四个的四nk 五五个的五nk 六六一的六nk 七七天的七nk 八八个的八nk 九九个的九nk 十十个的十nk 个一个的个rk 只一只的只cf", "", ""],
    ["我家人", "爷爷爷的爷kf 奶奶奶的奶vw 家回家的家df 哥哥哥的哥ck 姐姐姐的姐ca 有没有的有ra- 弟弟弟的弟cf 妹妹妹的妹kf 和我和你的和kf 们我们的们ck 是是不是的是dk 的我的的tw-", "", ""],
    ["一年四季", "天天空的天ba 地大地的地dk 气天气的气va 早早上的早bh 午中午的午bh 晚晚上的晚ea 春春天的春gf 夏夏天的夏bh 秋秋天的秋va 冬冬天的冬vw 冷好冷的冷vw 热好热的热vh", "", ""],
    ["在哪里", "在在家的在dk 里里面的里zk 外外面的外xa 前前面的前xk 后后面的后xk 不不要的不tk", "家里 门外 里外 前后 不在 在家", "小猫/在/家里 小狗/在/门外 爸爸/不/在/家"],
    ["香喷喷", "饭吃饭的饭dk 面面条的面of 包面包的包dk 蛋鸡蛋的蛋rk 肉吃肉的肉tk 汤喝汤的汤vh", "面包 米饭 鸡蛋 牛肉 肉汤 肉包", "我/爱/吃/面包 肉汤/好/热 爷爷/吃/米饭"],
    ["动起来", "走走路的走ck 坐坐下的坐dk 站站好的站dk 开开门的开xa 关关门的关xk 了来了的了of-", "坐下 车站 开门 关门 开花 走开", "小狗/坐下/了 爷爷/开门/了 花/开/了"],
    ["大森林", "树大树的树gk 林树林的林gk 虎老虎的虎ck 象大象的象dk 猴猴子的猴cf 熊小熊的熊ck", "树林 大树 小虎 大象 小猴 黑熊", "小猴/在/树上 大象/来/了 黑熊/爱/吃/鱼"],
    ["我的书包", "书看书的书sk 本本子的本dk 笔铅笔的笔sf 字写字的字dk 画画画的画pf 学上学的学ck", "书包 书本 画笔 大字 上学 画画", "我/爱/看书 姐姐/画/大象 哥哥/上学/了"],
    ["比一比", "多很多的多rf 少很少的少ta 高高山的高za 长很长的长za 会我会的会dk 心开心的心kf", "多少 高山 开心 爱心 学会 不少", "小河/好/长 我/会/画画/了 大家/好/开心"]
  ],
  en: [
    ["short a", "map:tf jam:df van:ck rat:cf bat:ya can:rk", "a/fat/rat the/van/can/go I/see/a/bat"],
    ["on the farm", "goat:ck sheep:cf horse:ca chick:cf corn:rh farm:dk", "I/see/a/goat a/little/chick the/horse/can/run"],
    ["yummy fruit", "apple:rh pear:rf lemon:rh grape:rf peach:rf melon:dw", "I/like/apples a/yellow/lemon I/see/a/pear"],
    ["short o and u", "pot:dh dot:oh hut:dk bug:cf nut:rk mug:tw", "a/hot/pot a/bug/in/a/mug I/see/a/nut"],
    ["colours", "red:ph blue:pw green:pf yellow:ph black:pk white:pa", "a/red/car a/blue/fish a/green/frog"],
    ["under the sea", "crab:ck whale:dw shark:cw shell:tf turtle:ck octopus:of", "a/big/whale a/red/crab I/see/a/shark"],
    ["short words", "net:dk web:df ten:nk leg:tk wet:vw six:nk lip:kf pin:sk win:dh run:ca hug:kf hot:vh", ""],
    ["family and me", "mom:kf dad:ck baby:kf boy:ck girl:ca grandma:kf eye:bh ear:ka nose:kf hand:kf foot:dk mouth:sk", ""],
    ["yummy food", "bread:dk rice:rk soup:vh juice:vw cheese:th meat:tk cookie:tk candy:rf honey:vh donut:of carrot:sf tomato:rw", ""],
    ["sky and weather", "day:bh night:ea sky:va rain:rw snow:vw wind:va", "the/sky/is/blue I/like/the/snow it/is/a/hot/day"],
    ["wild animals", "lion:ch tiger:ck bear:ck monkey:cf panda:cf zebra:ca", "I/see/a/lion the/bear/is/big a/little/monkey"],
    ["let's move", "jump:dk walk:ck swim:vw dance:of climb:dk fly:ya", "I/can/jump a/fish/can/swim the/bird/can/fly"],
    ["get dressed", "shirt:ta dress:oa sock:tf shoe:tk coat:dh pants:tk", "a/red/dress I/see/a/blue/shirt put/on/your/coat"],
    ["on the road", "bike:ca train:ck truck:ck plane:ya stop:dk go:ch", "the/train/can/go a/big/truck stop/the/bike"],
    ["party time", "party:rf gift:df song:ma happy:kf sing:ma friend:kf", "I/am/happy sing/a/song a/gift/for/you"]
  ],
  ma: [
    ["加加减减", "3+4 2+6 8-5 9-7 6+3 10-6"],
    ["认识图形", "@circle @triangle @square @rect @star @heart"],
    ["还差几个", "2?5 3?7 4?6 1?8 5?9 2?10"],
    ["几点啦", "c3 c6 c9 c1 c8 c12"],
    ["十几的加减", "11+2 12+3 14+5 13-2 15-3 18-5"],
    ["买东西", "$1+2 $2+3 $5+1 $5+3 $10+1 $10+5"],
    ["更大的数", "14 17 19 21 26 28 32 38 45 60 80 100"],
    ["十的好朋友", "4_10 8_10 3_10 10+3 10+6 10+9 12-10 15-10 18-10 1+1 5+5 10+10"],
    ["找规律", "1,3,5 3,6,9 1,4,7 10,8,6 9,6,3 9,7,5 15,20,25 30,35,40 45,50,55 20,19,18 15,14,13 50,40,30"],
    ["三个数加起来", "1+2+3 2+2+3 3+3+2 4+2+1 2+3+4 1+4+5"],
    ["先加再减", "3+4-2 5+3-4 6+2-5 4+5-3 2+6-1 7+3-5"],
    ["半点啦", "c2.5 c4.5 c7.5 c9.5 c11.5 c5.5"],
    ["更多图形", "@oval @diamond @moon @cross @ball @cube"],
    ["几十加几十", "20+10 30+20 40+30 30-10 50-20 70-30"],
    ["十几加减", "13+4 11+5 15+3 17-4 19-5 16-4"]
  ]
};
