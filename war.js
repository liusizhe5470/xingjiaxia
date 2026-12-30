"use strict";
const WARZ = "\n水 huo 水一浇，火苗就灭啦\n火 bing 火一烤，冰块就化啦\n山 shi 大山挡在前面，石头滚不过来\n日 hei 太阳一出来，黑影就没啦\n月 nao 月亮出来啦，它该睡觉啦\n木 feng 大树排成一排，冷风吹不过来\n大 shu 我们变得好大，老鼠吓跑啦\n小 qiu 把气球变小，它就飞不动啦\n人 tou 多叫几个人，一起抓小偷\n石 xiang 石头一敲，宝箱就开啦\n风 wen 大风一吹，蚊子就飞走啦\n雨 huo 下雨啦，火苗全灭啦\n口 huo 张开口，呼！把火苗吹灭\n手 wen 小手一拍，蚊子就跑啦\n足 qiu 抬起脚，把气球踢飞\n牛 cao 牛最爱吃草，把野草吃光啦\n羊 cao 小羊最爱吃草，把野草吃光啦\n马 tou 小马跑得快，追上小偷\n鱼 wen 小鱼跳起来，一口吃掉蚊子\n鸟 wen 小鸟飞过来，一口吃掉蚊子\n虫 cao 虫子肚子饿，把野草啃光啦\n花 ku 送它一朵花，它就不哭啦\n草 shi 草地软软的，石头滚不动啦\n果 chan 给它吃个大苹果，它就不闹啦\n云 huo 飘来一朵云，下点雨，火苗就灭啦\n星 hei 星星亮起来，黑影就没啦\n雪 huo 雪落下来，火苗就灭啦\n车 tou 开上车，快去追小偷\n船 ku 它的眼泪流成河，我们坐船过去\n门 feng 关上门，冷风就进不来啦\n上 shi 往上跳，石头从脚下滚过去\n下 qiu 往下蹲，让气球从头上飞过去\n飞 ni 飞起来，泥巴就打不到我们\n哭 ku 它怎么啦？它在哭\n笑 ku 逗它笑一笑，它就不难过啦\n跳 shi 石头滚来啦，快跳过去\n爸 nao 爸爸来啦，它就不敢吵啦\n妈 ku 妈妈抱一抱，它就不哭啦\n我 meng 它问，谁是大英雄？是我\n你 meng 它问，谁来帮忙？是你\n他 tou 小偷在哪里？就是他\n好 ku 夸它一句“真好”，它就不哭啦\n田 cao 拔掉野草，种成一块田\n土 huo 盖上土，火苗就灭啦\n禾 cao 种上禾苗，野草就没地方长啦\n米 chan 给它吃白米饭，它就不闹啦\n瓜 chan 给它吃大西瓜，它就不闹啦\n豆 tou 撒一把豆子，小偷就滑倒啦\n鸡 ke 大公鸡一叫，瞌睡虫就跑啦\n鸭 wen 小鸭子嘴巴大，一口吃掉蚊子\n鹅 tou 大鹅会看家，专门啄小偷\n猫 shu 小猫最会抓老鼠\n狗 tou 小狗会看家，专门抓小偷\n兔 cao 小兔子最爱吃草，把野草吃光啦\n吃 chan 让它吃饱饱，它就不闹啦\n看 hei 睁大眼睛看，黑影就藏不住啦\n爱 ku 给它一颗爱心，它就不哭啦\n来 tou 喊一声“快来”，大家一起抓小偷\n去 nao 让它到外面去，这里就不吵啦\n跑 shi 石头滚来啦，我们快快跑\n红 hui 小花的红色不见啦，快找回来\n黄 hui 香蕉的黄色不见啦，快找回来\n蓝 hui 天空的蓝色不见啦，快找回来\n绿 hui 小草的绿色不见啦，快找回来\n白 hui 云朵的白色不见啦，快找回来\n黑 hui 小狗的黑色不见啦，快找回来\n海 huo 大海的浪花一来，火苗全灭啦\n河 shu 小河挡在前面，老鼠过不来\n沙 huo 撒一把沙子，火苗就灭啦\n贝 ku 送它一个漂亮的贝壳，它就不哭啦\n虾 chan 给它吃大虾，它就不闹啦\n龟 shi 乌龟的壳最硬，石头也不怕\n一 qiu1 数一数，来了一个气球兵\n二 shu2 数一数，来了两个老鼠兵\n三 huo3 数一数，来了三个火苗兵\n四 wen4 数一数，来了四个蚊子兵\n五 qiu5 数一数，来了五个气球兵\n六 bing6 数一数，来了六个冰块兵\n七 shu7 数一数，来了七个老鼠兵\n八 wen8 数一数，来了八个蚊子兵\n九 huo9 数一数，来了九个火苗兵\n十 qiu10 数一数，来了十个气球兵\n个 qiu 一个一个来，气球全戳破\n只 shu 老鼠有几只？一只一只抓\n爷 nao 爷爷说“嘘”，它就不吵啦\n奶 chan 奶奶做的饭真香，它吃饱啦\n家 feng 回到家里，冷风就吹不到啦\n哥 shi 哥哥力气大，把石头推回去\n姐 ku 姐姐给它讲故事，它就不哭啦\n有 meng 它问，你有没有朋友？有\n弟 qiu 弟弟跳起来，抓住气球\n妹 ku 妹妹给它擦眼泪，它就不哭啦\n和 ku 我们和它一起玩，它就不哭啦\n们 tou 我们一起上，抓住小偷\n是 meng 它问，你是不是星甲侠？是\n的 meng 它问，宝剑是谁的？是我的\n天 hei 天亮啦，黑影就没啦\n地 ni 泥巴回到地上，就乖乖不动啦\n气 huo 吹一口气，火苗就灭啦\n早 ke 早上好，瞌睡虫快走开\n午 chan 中午啦，让它吃饱饭\n晚 nao 晚上啦，它该睡觉啦\n春 bing 春天来啦，冰块就化啦\n夏 bing 夏天到啦，冰块就化啦\n秋 cao 秋天来啦，野草都变黄啦\n冬 wen 冬天来啦，蚊子就不见啦\n冷 huo 变得好冷好冷，火苗没力气啦\n热 bing 变得好热好热，冰块就化啦\n在 hei 黑影兵在哪里？在这里\n里 feng 躲到屋子里，冷风就吹不到啦\n外 nao 把它关到门外，这里就不吵啦\n前 tou 小偷就在前面，快追上去\n后 hei 回头看，黑影就躲在后面\n不 tou 大声说“不可以”，小偷就不敢拿啦\n饭 chan 给它吃香香的米饭，它就不闹啦\n面 chan 给它吃长长的面条，它就不闹啦\n包 chan 给它吃大面包，它就不闹啦\n蛋 chan 给它吃个鸡蛋，它就不闹啦\n肉 chan 给它吃一块肉，它就不闹啦\n汤 bing 热热的汤一倒，冰块就化啦\n走 ni 慢慢走，绕开泥巴\n坐 nao 请它坐下来，它就不吵啦\n站 feng 站得稳稳的，冷风吹不倒我们\n开 xiang 打开宝箱，里面全是星星\n关 feng 关好窗户，冷风就进不来啦\n了 chan 它吃饱了，就不闹啦\n树 feng 大树挡在前面，冷风吹不过来\n林 feng 树林那么大，冷风吹不过来\n虎 nao 大老虎一吼，它就不敢吵啦\n象 huo 大象的长鼻子会喷水，火苗灭啦\n猴 qiu 小猴子爬得高，一把抓住气球\n熊 shi 大黑熊力气大，把石头推回去\n书 meng 翻开书看一看，它就不糊涂啦\n本 meng 写在本子上，它就记住啦\n笔 qiu 笔尖一戳，气球就破啦\n字 meng 认识了字，它就不糊涂啦\n画 hui 画上漂亮的颜色，它就不灰啦\n学 meng 学一学，它就不糊涂啦\n多 tou 人多力气大，一起抓小偷\n少 ku 眼泪越来越少，它就不哭啦\n高 qiu 站得高，就够得着气球啦\n长 qiu 用长长的绳子，拉住气球\n会 meng 它问，你会打怪兽吗？我会\n心 ku 给它一颗红红的心，它就不哭啦\n头 qiu 用头一顶，气球就飞走啦\n耳 nao 捂住耳朵，它就吵不到我们啦\n牙 ni 刷刷牙，脏脏的东西都没啦\n左 shi 石头滚来啦，快往左边躲\n右 shi 石头滚来啦，快往右边躲\n中 qiu 对准正中间，气球就破啦\n男 tou 小男孩跑得快，追上小偷\n女 ku 小女孩拉拉它的手，它就不哭啦\n孩 ku 小孩子陪它玩，它就不哭啦\n衣 feng 穿上衣服，就不怕冷风啦\n帽 feng 戴上帽子，就不怕冷风啦\n鞋 ni 穿上鞋子，就不怕踩泥巴啦\n打 ke 打起小鼓，瞌睡虫就跑啦\n拍 wen 拍拍手，蚊子就跑啦\n拿 tou 把东西拿回来，小偷就没办法啦\n拉 cao 用力一拉，野草就拔出来啦\n推 shi 用力一推，石头就滚回去啦\n抱 ku 抱一抱它，它就不哭啦\n洗 ni 洗一洗，泥巴就没啦\n穿 feng 穿得暖暖的，就不怕冷风啦\n玩 ku 陪它玩一玩，它就不哭啦\n说 meng 好好跟它说，它就不糊涂啦\n听 nao 嘘，安静，听一听\n唱 ke 大声唱起来，瞌睡虫就跑啦\n房 feng 躲进房子里，冷风就吹不到啦\n床 nao 让它躺到床上，它就不吵啦\n灯 hei 打开灯，黑影就没啦\n窗 wen 关上窗户，蚊子就进不来啦\n桌 shi 躲到桌子底下，石头打不到我们\n伞 ku 撑开小伞，它的眼泪淋不到我们\n进 feng 快进屋里来，冷风就吹不到啦\n出 shu 老鼠从洞里出来啦，快抓住它\n回 ku 送它回家，它就不哭啦\n起 ke 快起床，瞌睡虫就跑啦\n睡 nao 让它睡一觉，它就不吵啦\n梦 nao 让它做个好梦，它就不吵啦\n怪 meng 它问，来的是谁？是怪兽\n兽 meng 它问，你打的是什么？是怪兽\n王 nao 大王来啦，它就不敢吵啦\n力 shi 用力一推，石头就滚走啦\n叫 ke 大叫一声，瞌睡虫就跑啦\n怕 hei 我们不怕黑，黑影就没办法啦\n路 cao 拔掉野草，路就通啦\n桥 ku 它的眼泪流成河，我们从桥上走\n机 tou 坐上飞机，追上小偷\n过 shi 石头滚来啦，让它滚过去\n快 tou 跑快一点，追上小偷\n慢 shi 石头滚得太快啦，让它慢下来\n菜 chan 给它吃青菜，它就不闹啦\n糖 ku 给它一颗糖，它就不哭啦\n饼 chan 给它吃月饼，它就不闹啦\n茶 ke 喝一口茶，瞌睡虫就跑啦\n杯 huo 倒一杯水，火苗就灭啦\n甜 ku 给它尝一口甜的，它就不哭啦\n雷 ke 轰隆一声打雷啦，瞌睡虫吓跑啦\n电 hei 有电啦，灯一亮，黑影就没啦\n冰 huo 扔一块冰，火苗就灭啦\n光 hei 亮起一道光，黑影就没啦\n彩 hui 涂上彩色，它就不灰啦\n虹 hui 彩虹出来啦，颜色全回来啦\n生 ku 给它过生日，它就不哭啦\n乐 ku 让它快乐起来，它就不哭啦\n歌 ke 唱一首歌，瞌睡虫就跑啦\n年 nao 过年放鞭炮，比它还响，它就不吵啦\n新 ni 换上新衣服，泥巴就没啦\n送 ku 送它一个礼物，它就不哭啦\n朋 ku 和它做朋友，它就不哭啦\n友 ku 好朋友来陪它，它就不哭啦\n谁 tou 是谁拿走了东西？是小偷\n这 tou 小偷躲在这里，快抓住\n很 ku 跟它说“你很棒”，它就不哭啦\n也 ku 你也来，它也来，一起玩就不哭啦", WARE = "\ncat 小猫 shu 小猫最会抓老鼠\ndog 小狗 tou 小狗会看家，专门抓小偷\npig 小猪 ni 小猪最爱玩泥巴，一下就滚没啦\nsun 太阳 bing 太阳一晒，冰块就化啦\nhat 帽子 feng 戴上帽子，就不怕冷风啦\negg 鸡蛋 chan 给它吃个鸡蛋，它就不闹啦\nbus 公共汽车 tou 坐上公共汽车，去追小偷\ncar 小汽车 shi 小汽车开过来，把石头顶回去\ncow 奶牛 cao 奶牛最爱吃草，把野草吃光啦\ncup 杯子 huo 用杯子倒水，火苗就灭啦\nbox 盒子 shu 用盒子一扣，老鼠就跑不掉啦\nbed 小床 nao 让它躺到小床上，它就不吵啦\nfox 狐狸 shu 狐狸最会抓老鼠\nant 蚂蚁 cao 小蚂蚁排成队，把野草搬走啦\nbee 蜜蜂 qiu 小蜜蜂有根刺，一戳，气球就破啦\npie 馅饼 chan 给它吃馅饼，它就不闹啦\nhen 母鸡 wen 母鸡咯咯咯，一口吃掉蚊子\npen 笔 qiu 笔尖一戳，气球就破啦\njet 喷气飞机 tou 喷气飞机飞得快，追上小偷\nfan 风扇 wen 风扇呼呼转，蚊子被吹跑啦\nkey 钥匙 xiang 钥匙一转，宝箱就开啦\nlog 木头 shi 木头挡在前面，石头滚不过来\nbag 袋子 tou 用大袋子一套，小偷就跑不掉啦\ntop 陀螺 ku 转起小陀螺，它看得不哭啦\nduck 小鸭子 ku 它的眼泪流成河，小鸭子会游过去\nfrog 青蛙 wen 小青蛙舌头一伸，吃掉蚊子\nball 皮球 ku 送它一个皮球，它就不哭啦\nbird 小鸟 wen 小鸟飞过来，一口吃掉蚊子\nfish 小鱼 chan 给它吃一条鱼，它就不闹啦\nboat 小船 ku 它的眼泪流成河，我们坐小船过去\ncake 蛋糕 chan 给它吃蛋糕，它就不闹啦\nmilk 牛奶 chan 给它喝牛奶，它就不闹啦\nbook 书 meng 翻开书看一看，它就不糊涂啦\ntree 大树 feng 大树挡在前面，冷风吹不过来\nstar 星星 hei 星星亮起来，黑影就没啦\nmoon 月亮 nao 月亮出来啦，它该睡觉啦\nmap 地图 meng 打开地图看一看，它就不糊涂啦\njam 果酱 chan 给它吃果酱，它就不闹啦\nvan 小货车 tou 开上小货车，去追小偷\nrat 大老鼠 cao 大老鼠牙齿尖，把野草咬断啦\nbat 蝙蝠 wen 小蝙蝠最爱吃蚊子\ncan 罐子 wen 用罐子一扣，蚊子就跑不掉啦\ngoat 山羊 cao 山羊最爱吃草，把野草吃光啦\nsheep 绵羊 feng 小绵羊的毛好暖和，不怕冷风\nhorse 小马 tou 小马跑得快，追上小偷\nchick 小鸡 wen 小鸡叽叽叽，啄掉蚊子\ncorn 玉米 chan 给它吃玉米，它就不闹啦\nfarm 农场 cao 农场里的动物，把野草吃光啦\napple 苹果 chan 给它吃苹果，它就不闹啦\npear 梨 chan 给它吃大梨，它就不闹啦\nlemon 柠檬 ke 柠檬好酸呀，瞌睡虫一下就醒啦\ngrape 葡萄 chan 给它吃葡萄，它就不闹啦\npeach 桃子 chan 给它吃桃子，它就不闹啦\nmelon 瓜 chan 给它吃甜甜的瓜，它就不闹啦\npot 锅 bing 锅里热乎乎，冰块就化啦\ndot 圆点 hui 点上彩色的圆点，它就不灰啦\nhut 小屋 feng 躲进小屋里，冷风就吹不到啦\nbug 虫子 cao 小虫子肚子饿，把野草啃光啦\nnut 坚果 chan 给它吃坚果，它就不闹啦\nmug 大杯子 huo 大杯子装满水，一倒，火苗就灭啦\nred 红色 hui 小花的红色不见啦，快找回来\nblue 蓝色 hui 天空的蓝色不见啦，快找回来\ngreen 绿色 hui 小草的绿色不见啦，快找回来\nyellow 黄色 hui 香蕉的黄色不见啦，快找回来\nblack 黑色 hui 小狗的黑色不见啦，快找回来\nwhite 白色 hui 云朵的白色不见啦，快找回来\ncrab 螃蟹 tou 螃蟹的大钳子，夹住小偷\nwhale 鲸鱼 huo 大鲸鱼喷水啦，火苗全灭啦\nshark 鲨鱼 nao 大鲨鱼来啦，它就不敢吵啦\nshell 贝壳 ku 送它漂亮的贝壳，它就不哭啦\nturtle 乌龟 shi 乌龟的壳最硬，石头也不怕\noctopus 章鱼 qiu 章鱼有八只手，抓住好多气球\nnet 网 wen 用网一兜，蚊子就跑不掉啦\nweb 蜘蛛网 wen 蜘蛛网张开啦，蚊子粘住啦\nten 十 qiu10 数一数，来了十个气球兵\nleg 腿 shi 抬起腿，从石头上跨过去\nwet 湿 huo 弄得湿湿的，火苗就灭啦\nsix 六 shu6 数一数，来了六个老鼠兵\nlip 嘴唇 huo 嘟起嘴唇，呼！吹灭火苗\npin 别针 qiu 别针一戳，气球就破啦\nwin 赢 nao 大喊一声“我们赢啦”，比它还响\nrun 跑 shi 石头滚来啦，我们快快跑\nhug 抱抱 ku 抱一抱它，它就不哭啦\nhot 热 bing 变得好热好热，冰块就化啦\nmom 妈妈 ku 妈妈来啦，它就不哭啦\ndad 爸爸 nao 爸爸来啦，它就不敢吵啦\nbaby 小宝宝 nao 小宝宝哇哇叫，比它还响\nboy 小男孩 tou 小男孩跑得快，追上小偷\ngirl 小女孩 ku 小女孩拉拉它的手，它就不哭啦\ngrandma 奶奶 chan 奶奶做的饭真香，它吃饱啦\neye 眼睛 hei 睁大眼睛看，黑影就藏不住啦\near 耳朵 nao 捂住耳朵，它就吵不到我们啦\nnose 鼻子 ni 鼻子闻一闻，泥巴臭臭的，快躲开\nhand 手 wen 小手一拍，蚊子就跑啦\nfoot 脚 qiu 抬起脚，把气球踢飞\nmouth 嘴巴 huo 张开嘴巴，呼！吹灭火苗\nbread 面包 chan 给它吃面包，它就不闹啦\nrice 米饭 chan 给它吃米饭，它就不闹啦\nsoup 热汤 bing 热汤一倒，冰块就化啦\njuice 果汁 chan 给它喝果汁，它就不闹啦\ncheese 奶酪 shu 老鼠最爱吃奶酪，吃饱就走啦\nmeat 肉 chan 给它吃一块肉，它就不闹啦\ncookie 饼干 chan 给它吃饼干，它就不闹啦\ncandy 糖果 ku 给它一颗糖，它就不哭啦\nhoney 蜂蜜 ku 给它尝尝甜甜的蜂蜜，它就不哭啦\ndonut 甜甜圈 chan 给它吃甜甜圈，它就不闹啦\ncarrot 胡萝卜 chan 给它吃胡萝卜，它就不闹啦\ntomato 西红柿 chan 给它吃西红柿，它就不闹啦\nday 白天 hei 白天来啦，黑影就没啦\nnight 晚上 nao 晚上来啦，它该睡觉啦\nsky 天空 qiu 松开绳子，让气球飞到天空上\nrain 下雨 huo 下雨啦，火苗全灭啦\nsnow 下雪 huo 下雪啦，火苗就灭啦\nwind 大风 wen 大风一吹，蚊子就飞走啦\nlion 狮子 nao 大狮子一吼，它就不敢吵啦\ntiger 老虎 shu 大老虎来啦，老鼠全吓跑啦\nbear 大熊 shi 大熊力气大，把石头推回去\nmonkey 猴子 qiu 小猴子爬得高，一把抓住气球\npanda 大熊猫 ku 大熊猫陪它玩，它就不哭啦\nzebra 斑马 cao 斑马最爱吃草，把野草吃光啦\njump 跳 shi 石头滚来啦，快跳过去\nwalk 走路 ni 慢慢走，绕开泥巴\nswim 游泳 ku 它的眼泪流成河，我们游过去\ndance 跳舞 ke 跳起舞来，瞌睡虫就跑啦\nclimb 爬 shi 爬到高高的地方，石头碰不到我们\nfly 飞 ni 飞起来，泥巴就打不到我们\nshirt 衬衫 feng 穿上衬衫，就不怕冷风啦\ndress 裙子 feng 穿上厚裙子，就不怕冷风啦\nsock 袜子 feng 穿上袜子，小脚就不怕冷风啦\nshoe 鞋子 ni 穿上鞋子，就不怕踩泥巴啦\ncoat 外套 feng 穿上外套，就不怕冷风啦\npants 裤子 feng 穿上裤子，就不怕冷风啦\nbike 自行车 tou 骑上自行车，追上小偷\ntrain 火车 cao 火车呜呜开过来，野草全冲开啦\ntruck 大卡车 shi 大卡车来啦，把石头运走\nplane 飞机 tou 坐上飞机，追上小偷\nstop 停 shi 大喊一声“停”，石头就不滚啦\ngo 出发 ke 我们出发啦，瞌睡虫追不上\nparty 派对 ku 开个热闹的派对，它就不哭啦\ngift 礼物 ku 送它一个礼物，它就不哭啦\nsong 歌 ke 放一首歌，瞌睡虫就跑啦\nhappy 开心 ku 让它开心起来，它就不哭啦\nsing 唱歌 ke 大声唱歌，瞌睡虫就跑啦\nfriend 朋友 ku 和它做朋友，它就不哭啦\nhouse 房子 feng 躲进房子里，冷风就吹不到啦\ndoor 门 feng 关上门，冷风就进不来啦\nwindow 窗户 wen 关上窗户，蚊子就进不来啦\nchair 椅子 nao 请它坐到椅子上，它就不吵啦\ndesk 书桌 shi 躲到书桌底下，石头打不到我们\nlamp 台灯 hei 打开台灯，黑影就没啦\nsofa 沙发 nao 让它躺到沙发上，它就不吵啦\nclock 闹钟 ke 闹钟叮铃铃，瞌睡虫就跑啦\nbell 铃铛 ke 铃铛叮当响，瞌睡虫就跑啦\nsoap 肥皂 ni 抹上肥皂，泥巴就没啦\nbrush 刷子 ni 刷子刷一刷，泥巴就没啦\nbath 洗澡 ni 洗个澡，泥巴就没啦\neat 吃 chan 让它吃饱饱，它就不闹啦\ndrink 喝 chan 让它喝饱饱，它就不闹啦\nsleep 睡觉 nao 让它睡一觉，它就不吵啦\nread 读书 meng 陪它读读书，它就不糊涂啦\nwrite 写字 meng 写下来看一看，它就不糊涂啦\ndraw 画画 hui 画上漂亮的颜色，它就不灰啦\nclap 拍手 wen 拍拍手，蚊子就跑啦\nkick 踢 qiu 用力一踢，气球就飞走啦\nthrow 扔 shi 接住石头，再扔回去\npush 推 shi 用力一推，石头就滚回去啦\npull 拉 cao 用力一拉，野草就拔出来啦\nopen 打开 xiang 打开宝箱，里面全是星星\nrabbit 兔子 cao 小兔子最爱吃草，把野草吃光啦\nmouse 小老鼠 xiang 小老鼠钻进去，宝箱就开啦\ndeer 小鹿 cao 小鹿最爱吃草，把野草吃光啦\nsnake 蛇 shu 大蛇最会抓老鼠\nowl 猫头鹰 shu 猫头鹰最会抓老鼠\nparrot 鹦鹉 nao 鹦鹉会说话，叫它别吵啦\npenguin 企鹅 bing 小企鹅不怕冷，踩着冰块滑走啦\ndolphin 海豚 ku 它的眼泪流成河，海豚带我们游过去\nseal 海豹 qiu 海豹会顶球，把气球顶飞啦\nsnail 蜗牛 cao 小蜗牛慢慢爬，把野草吃掉啦\nspider 蜘蛛 wen 蜘蛛织一张网，粘住蚊子\nbutterfly 蝴蝶 ku 蝴蝶飞来跳舞，它就不哭啦\nbig 大 shu 我们变得好大，老鼠吓跑啦\nsmall 小 qiu 把气球变小，它就飞不动啦\ntall 高 qiu 长得高，就够得着气球啦\nlong 长 tou 用长长的绳子，捆住小偷\nfast 快 tou 跑快一点，追上小偷\nslow 慢 shi 石头滚得太快啦，让它慢下来\ntoy 玩具 ku 送它一个玩具，它就不哭啦\ndoll 布娃娃 ku 送它一个布娃娃，它就不哭啦\ndrum 小鼓 ke 敲起小鼓，瞌睡虫就跑啦\nkite 风筝 feng 冷风来啦，正好放风筝\nrobot 机器人 shi 机器人力气大，把石头搬走啦\nballoon 气球 ku 送它一个大气球，它就不哭啦\nschool 学校 meng 去学校学一学，它就不糊涂啦\nteacher 老师 meng 老师教一教，它就不糊涂啦\npencil 铅笔 qiu 铅笔尖一戳，气球就破啦\npaper 纸 meng 写在纸上，它就记住啦\ncrayon 蜡笔 hui 用蜡笔涂一涂，它就不灰啦\nruler 尺子 meng 用尺子量一量，它就不糊涂啦\ncloud 云 huo 飘来一朵云，下点雨，火苗就灭啦\nrainbow 彩虹 hui 彩虹出来啦，颜色全回来啦\nstorm 暴风雨 huo 暴风雨来啦，火苗全灭啦\nsunny 晴天 hei 天晴啦，太阳一照，黑影就没啦\ncold 冷 huo 变得好冷好冷，火苗没力气啦\nwarm 暖和 bing 变得好暖和，冰块就化啦\nsad 难过 ku 它怎么啦？它很难过\nangry 生气 nao 它怎么啦？它在生气\ntired 累 ke 它怎么啦？它好累呀\nscared 害怕 shu 它怎么啦？它害怕啦\nsleepy 困 ke 它怎么啦？它好困呀\nbrave 勇敢 hei 我们很勇敢，一点也不怕黑影\nking 国王 nao 国王来啦，它就不敢吵啦\nqueen 王后 ku 王后抱抱它，它就不哭啦\ncastle 城堡 shi 城堡的墙又高又厚，石头打不进来\nhero 英雄 tou 大英雄来啦，小偷跑不掉啦\nmagic 魔法 hui 变一个魔法，颜色全回来啦\ndragon 龙 bing 大龙会喷火，冰块就化啦";
const MINI = {
  huo: { n: "火苗兵", c: "#ff7a2a", a: ["水球", "个", "a_water"] },
  bing: { n: "冰块兵", c: "#7fd0ff", a: ["火把", "支", "a_torch"] },
  feng: { n: "冷风兵", c: "#9fd8ff" },
  hei: { n: "黑影兵", c: "#6a4fb8", a: ["手电筒", "个", "a_light"] },
  chan: { n: "馋嘴兵", c: "#ff8fb0", a: ["包子", "个", "a_bun"] },
  shu: { n: "老鼠兵", c: "#a7a3b8", a: ["奶酪", "块", "a_cheese"] },
  wen: { n: "蚊子兵", c: "#8f7bd6", a: ["拍子", "个", "a_swat"] },
  ni: { n: "泥巴兵", c: "#a8703a", a: ["肥皂", "块", "a_soap"] },
  shi: { n: "石头兵", c: "#9aa0b8", a: ["锤子", "把", "a_hammer"] },
  ku: { n: "哭哭兵", c: "#4fb0ff", a: ["棒棒糖", "根", "a_lolly"] },
  nao: { n: "吵闹兵", c: "#ff5a5a" },
  ke: { n: "瞌睡虫", q: "只", c: "#7fd36a", a: ["铃铛", "个", "a_bell"] },
  hui: { n: "灰灰兵", c: "#b9bcc9", a: ["蜡笔", "支", "a_crayon"] },
  qiu: { n: "气球兵", c: "#ff5f8f", a: ["飞镖", "支", "a_dart"] },
  tou: { n: "小偷兵", c: "#5a6486" },
  cao: { n: "野草兵", c: "#5cb84a", a: ["小羊", "只", "a_sheep"] },
  xiang: { n: "宝箱兵", c: "#e0a03a", a: ["钥匙", "把", "a_key"] },
  meng: { n: "糊涂兵", c: "#b07be8" }
};
const WAR = {}, GLOSS = {};
for (const l of WARZ.trim().split("\n")) {
  const [, t, k, n, r] = /^(\S+) ([a-z]+)(\d*) (.+)$/.exec(l);
  WAR[t] = { k, n: +n || 1, t: r };
  LINES["R" + t] = "".concat(r, "！快找").concat(t, "字，").concat(ZH[t][2], "！");
}
for (const l of WARE.trim().split("\n")) {
  const [, t, g, k, n, r] = /^(\S+) (\S+) ([a-z]+)(\d*) (.+)$/.exec(l);
  WAR[t] = { k, n: +n || 1, t: r };
  GLOSS[t] = g;
  LINES["R_" + t] = "".concat(r, "！是哪个？");
}
const SOLID = { "@ball": "大圆球", "@cube": "正方体积木", "@cylinder": "圆柱体积木", "@cone": "圆锥体积木", "@box3": "长方体积木", "@pyramid": "金字塔积木" };
const MAK = ["huo", "shu", "qiu", "chan", "xiang", "wen", "ku", "ni", "bing", "ke", "shi", "hei", "cao"], ammoOf = (t) => {
  const k = kind(t);
  return k === "clk" ? ["闹钟", "个"] : k === "shp" ? ["飞盘", "个"] : k === "buy" ? ["金币", "枚", "d_coin"] : MINI[WAR[t].k].a;
};
[...new Set(WORLD.ma.it.flat())].forEach((t, j) => {
  const k = kind(t), m = nums(t), o = ops(t), C = m.map(zhCnt), s = k === "clk" ? "ke" : k === "shp" ? "xiang" : MAK[(j * 5 + (j / 39 | 0)) % MAK.length], N = MINI[s].n, g = MINI[s].q || "个", [A, q] = MINI[s].a;
  WAR[t] = { k: s, n: k === "num" ? m[0] : 1 };
  if (k === "num") {
    WAR[t].line = "RN_" + s;
    LINES["RN_" + s] = "十个排成一队！数一数，来了多少".concat(N, "？");
  } else LINES["R" + t] = WAR[t].t = k === "add" ? "来了".concat(C[0]).concat(g).concat(N, "，又来了").concat(C[1]).concat(g, "！一个对一个，要几").concat(q).concat(A, "？") : k === "sub" ? "来了".concat(C[0]).concat(g).concat(N, "，跑掉了").concat(C[1]).concat(g, "！还要几").concat(q).concat(A, "？") : k === "tri" ? o[0] === "-" ? "来了".concat(C[0]).concat(g).concat(N, "，跑掉").concat(C[1]).concat(g, "，又跑掉").concat(C[2]).concat(g, "！还要几").concat(q).concat(A, "？") : o[1] === "-" ? "来了".concat(C[0]).concat(g).concat(N, "，又来").concat(C[1]).concat(g, "，跑掉").concat(C[2]).concat(g, "！要几").concat(q).concat(A, "？") : "来了".concat(C[0]).concat(g).concat(N, "，又来").concat(C[1]).concat(g, "，再来").concat(C[2]).concat(g, "！一共要几").concat(q).concat(A, "？") : k === "ten" || k === "gap" ? "".concat(C[1]).concat(g).concat(N, "来啦！已经有").concat(C[0]).concat(q).concat(A, "，还差几").concat(q, "？") : k === "pat" ? "".concat(N, "一排一排来啦！").concat(C[0]).concat(g, "，").concat(C[1]).concat(g, "，").concat(C[2]).concat(g, "，下一排几").concat(g, "？") : k === "buy" ? o[0] === "+" ? "买两样武器！一样".concat(C[0], "元，一样").concat(C[1], "元，一共几元？") : "有".concat(C[0], "元，买武器花掉").concat(C[1], "元！还剩几元？") : k === "mul" ? "来了".concat(C[0], "队").concat(N, "，每队").concat(C[1]).concat(g, "！一共要几").concat(q).concat(A, "？") : k === "div" ? "".concat(C[0]).concat(g).concat(N, "，平均分成").concat(C[1], "队！一队要几").concat(q).concat(A, "？") : k === "clk" ? "一到".concat(clkZ(t), "，瞌睡虫就睡着啦！找一找，哪个钟是").concat(clkZ(t), "？") : "盾牌上有个洞，正好放进".concat(t === "@ball" ? "一个" : "").concat(readT(t), "！找一找，").concat(readT(t), "！");
  LINES["A" + t] = "新武器，".concat(k === "clk" ? clkZ(t) + "的闹钟" : k === "shp" ? SOLID[t] || readT(t) + "飞盘" : k === "buy" ? zhCnt(val(t)) + "枚金币" : val(t) ? zhCnt(val(t)) + q + A : "神奇的" + A, "！");
});
for (const k in MINI) LINES["g_" + k] = MINI[k].n + "来啦！";
const MOVE = { wala: ["大嘴炮", "大嘴怪要放大嘴炮啦！"], dong: ["冰锥雨", "冰棍怪要下冰锥雨啦！"], hong: ["岩浆喷发", "火山怪要喷岩浆啦！"], bobo: ["墨汁喷射", "章鱼怪要喷墨汁啦！"], gun: ["滚滚冲撞", "毛球怪滚过来啦！"], bao: ["火焰吐息", "恐龙怪要喷火啦！"], jia: ["泡泡大炮", "螃蟹怪要放泡泡炮啦！"], ka: ["激光射线", "机器人怪要放激光啦！"], pot: ["种子机关炮", "花盆怪要打种子炮啦！"], pud: ["弹弹压顶", "布丁怪要跳起来压你啦！"], ali: ["飞碟光束", "外星怪叫来飞碟啦！"], xue: ["暴风雪", "雪怪要刮暴风雪啦！"], tuo: ["旋风陀螺", "陀螺怪转过来啦！"], lei: ["雷霆闪电", "雷云怪要放闪电啦！"], ling: ["铃声冲击波", "闹钟怪要放铃声波啦！"], fang: ["积木雨", "积木怪要下积木雨啦！"], dang: ["金币炮", "存钱罐怪要打金币炮啦！"] };
for (const k in MOVE) {
  LINES["mv_" + k] = MOVE[k][1];
  LINES["fm_" + k] = MOVE[k][0] + "！";
}
Object.assign(LINES, {
  sd_go: "快点亮护盾！",
  sd_ma: "算一算，点亮护盾！",
  sd_ok: "挡住啦！还给你！",
  crit: "暴击！太厉害啦！",
  ow: "哎哟，被打中啦！",
  low: "只剩一颗心啦，小心一点！",
  back: "刚才答错了，它打回来啦！",
  back2: "一次都没错，它打不到我们！",
  finb: "它没力气啦！快用绝招打倒它！",
  fail: "哎呀，星甲侠没电啦！这一次，怪兽赢啦！",
  fail2: "没关系，我们先练一练，再打回来！",
  again: "充满电啦！再打一次！",
  str3: "连对三题！",
  str5: "连对五题！太棒啦！",
  wave: "小兵排着队来啦！听到哪个，就打哪个！",
  wave_m: "小兵排着队来啦！算一算，答案在谁身上，就打谁！",
  wave2: "又来了一队！",
  armor: "它穿着厚厚的盔甲！听到哪个，就打掉哪一块！",
  armor_m: "它穿着厚厚的盔甲！算一算，打掉答案那一块！",
  beam: "光线对决！快快答，把光推过去！",
  missed: "刚才答错的，再来一次！",
  chief: "小头目来啦！它比刚才的都厉害！",
  king: "大魔王来啦！它比谁都大，比谁都厉害！",
  king2: "前面学过的，全都要用上！准备好了吗？",
  rage: "它生气啦！变得更厉害啦！",
  kingw: "大魔王被打败啦！你真是大英雄！",
  heart: "奖励一颗心！以后更不怕挨打啦！",
  learn_: "学会它的绝招啦！",
  cup: "大魔王的奖杯，送给你！"
});
Object.assign(ALT, { sd_ok: ["护盾亮啦！打回去！"], crit: ["又快又准！暴击！", "哇，双倍威力！"], ow: ["哎呀，好疼！", "没关系，站起来！"], finb: ["就差最后一下啦！用绝招！"] });
for (const k of ["sd_ok", "crit", "ow", "finb"]) ALT[k].forEach((t, i) => {
  LINES[k + "#" + (i + 1)] = t;
});
const saidIn = (w, t, x) => {
  if (w === "ma") return false;
  const s = WAR[t] ? WAR[t].t + MINI[WAR[t].k].n : "";
  return w === "zh" ? s.includes(x) : GLOSS[x] ? s.includes(GLOSS[x]) : false;
};
