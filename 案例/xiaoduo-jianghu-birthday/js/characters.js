(function () {
  window.JH = window.JH || {};

  const CHARACTERS = {
    /* ===== 男性主角（isMaleLead，可触发私藏生辰信与羁绊耳语） ===== */
    qingya: {
      id: "qingya",
      name: "清崖",
      seal: "崖",
      title: "踏月留香",
      isMaleLead: true,
      accent: "#78c2d4",
      bio: "来去如风的风流侠客，总爱在金陵月色下笑着等她回头。",
      whisperUnlock: 3,
      whisper: "“全江湖都以为我闲云野鹤，其实每年入秋后，我只惦记金陵檐下那盏生辰灯。小朵，今夜月亮归天下人，我归你差遣。”",
      finaleLetter: "小朵少侠亲启：\n    这一年你跑遍塞北、关中与蜀中，信鸽都追不上你的轻功。原本想着你既爱闯，我远远看着便好——可真到了你生辰这一夜，到底还是替你占了金陵城头风景最好的一角琉璃瓦。\n    往后江湖仍大，只要你回头喊一声，清崖随时踏月而来。生辰顺遂，长乐未央。"
    },
    fangsiming: {
      id: "fangsiming",
      name: "方思明",
      seal: "明",
      title: "雪中守望",
      isMaleLead: true,
      accent: "#c9d9ee",
      bio: "锋芒冷峻却唯独对她破例，总在风雪里悄悄温好甜茶。",
      whisperUnlock: 3,
      whisper: "“我从不擅长说祝寿的吉利话。但若这世间非要有一个人无病无灾、自在活过每一岁——小朵，我希望永远是你。”",
      finaleLetter: "小朵：\n    别笑我字写得太硬，平日里握刀比握笔久。北疆的雪下了一整夜，我顺手替你温了壶姜枣茶，记得你嫌姜辣，多放了两勺蜜。\n    是你让我第一次想做个自在活着的方思明。新的一岁不必事事逞强，天塌下来，我还能替你多顶片刻。生辰安康。"
    },
    yaojuan: {
      id: "yaojuan",
      name: "姚倦",
      seal: "倦",
      title: "笑面狐狸",
      isMaleLead: true,
      accent: "#e89464",
      bio: "摇扇设局的笑面狐狸，每次遇上小朵少侠总情愿输掉筹码。",
      whisperUnlock: 3,
      whisper: "“旁人找我谈买卖，少说剥三层皮；唯独小朵少侠冲我眨一眨眼，我连骰子都情愿摇出最小的点——输给你，算我赚了。”",
      finaleLetter: "致最难缠的小朵少侠：\n    写信前我算了三遍账：今年为你赔掉的赌注、包下整条灯街的银子，简直血本无归。可换你今夜眉眼弯弯笑上一场，这笔买卖天下头一号划算。\n    新岁愿你手气常旺，遇见的局全是温柔局，逢着的狐狸都只向你摇尾巴。生辰大喜！"
    },
    muye: {
      id: "muye",
      name: "沐夜",
      seal: "夜",
      title: "远晶双铃",
      isMaleLead: true,
      accent: "#7ec8bd",
      bio: "沉静克制的暗夜守灯人，借一对远晶铃把安稳留给她。",
      whisperUnlock: 3,
      whisper: "“远晶铃本是一对，此铃一响，彼铃同频。以后不止遇险时，你开心或想看星星时，都可以轻轻摇响它。”",
      finaleLetter: "小朵少侠：\n    远晶铃方才在我案头轻震了一下，想必此刻你正笑得很开心。从前我总觉得自己活在暗影里，直到见你提着火折照亮那座地底隐窟。\n    往后岁岁年年，愿你脚下皆是坦途。只要铃声未断，沐夜常在。生辰喜乐。"
    },
    suxingwen: {
      id: "suxingwen",
      name: "苏星文",
      seal: "星",
      title: "星火连生",
      isMaleLead: true,
      accent: "#d67a8a",
      bio: "冷冽孤傲的无明宗主，只记得那一夜她点燃的不灭暖火。",
      whisperUnlock: 3,
      whisper: "“世俗贺词尽是庸语。小朵，你本就不是笼中雀——我祝你手中剑常利，眼中火不熄，想去何处便踏破山海去何处。”",
      finaleLetter: "小朵：\n    别把这截新折的连生枝当成寻常花草，它不惧寒霜，正配你这股谁也压不住的劲头。\n    若有人敢坏你今夜生辰的兴致，不必亲自动手，报我的名字便是。新岁尽兴，莫负长风。"
    },
    caijucheng: {
      id: "caijucheng",
      name: "蔡居诚",
      seal: "诚",
      title: "落魄剑客",
      isMaleLead: true,
      accent: "#9aa5b8",
      bio: "昔年武当金顶意气风发的「居」字辈弟子，因心魔叛门后陷身点香阁债局，依旧嘴硬心高。",
      whisperUnlock: 3,
      whisper: "“哼，谁要替你写什么祝寿的话……不过是你生辰这夜，我恰好路过，顺手替你把檐下那盏灯点亮罢了。收着，别到处声张。”",
      finaleLetter: "小朵：\n    写这封信时我犹豫了很久——我蔡居诚向来说话不留情面，偏生到你这儿，句句都成了违心话。\n    那笔抬不起头的旧债，是你替我赎的；我却连一句软话都不肯给你。今夜借着酒意说一句：这些年，多亏有你。\n    新的一岁，愿你不必再替谁操心，也愿我有朝一日，能堂堂正正站在你身侧。生辰安康。"
    },

    /* ===== 江湖挚友（inCodex；含少年与长辈故人，非恋爱对象） ===== */
    suzhenxue: {
      id: "suzhenxue",
      name: "苏枕雪",
      seal: "雪",
      title: "松脂放灯",
      isMaleLead: false,
      inCodex: true,
      accent: "#a9d6e5",
      bio: "暗香前掌门嫡传大弟子、温婉出尘的师姐，曾细心教你削竹糊纸放孔明灯。",
      whisperUnlock: 2,
      whisper: "“竹骨要烘弯、松脂要放稳。小朵，江湖风露重，记得时时照顾好自己，愿这盏灯把你来年的烦忧都带去云外。”",
      finaleLetter: "愿小朵少侠岁岁灯明，心境澄澈如雪。"
    },
    afafu: {
      id: "afafu",
      name: "阿法芙",
      seal: "芙",
      title: "楼兰清风",
      isMaleLead: false,
      inCodex: true,
      accent: "#f4d092",
      bio: "走出黄金乡的楼兰小公主，化作清风与占风铎常伴少侠左右。",
      whisperUnlock: 2,
      whisper: "“少侠你听，风吹过占风铎的声音就是我在给你唱生日歌呀——我一直化作清风，陪你看遍中原山水呢！”",
      finaleLetter: "风声响起时，阿法芙就在替少侠鼓掌欢呼。"
    },
    ningning: {
      id: "ningning",
      name: "宁宁",
      seal: "宁",
      title: "暗香甜椒",
      isMaleLead: false,
      inCodex: true,
      accent: "#f2a6b3",
      bio: "当年暗香榻边嫌你浑身脏兮兮的古灵精怪小姑娘，如今最爱替你跑腿凑热闹。",
      whisperUnlock: 2,
      whisper: "“嘻嘻，大姐姐今天香喷喷的，比暗香谷的兰花还好看！谁敢欺负你，我跟蔓薇半夜去剪他胡子！”",
      finaleLetter: "大姐姐生辰快乐，天天都要像糖葫芦一样甜！"
    },
    yinbuku: {
      id: "yinbuku",
      name: "阴不苦",
      seal: "苦",
      title: "太阴百草",
      isMaleLead: false,
      inCodex: true,
      accent: "#c3a6e0",
      bio: "执掌太阴百草楼的师叔，强忍玄阴蛊刀尖痛却从不喊苦，温柔护持后辈。",
      whisperUnlock: 2,
      whisper: "“百草楼的药向来苦口，唯有今天给小朵熬的桂圆茯苓糖是甜的。不苦不喊苦，可我希望你连苦都不必尝。”",
      finaleLetter: "愿你身康体健，一生不必尝人间疾苦。"
    },
    mowen: {
      id: "mowen",
      name: "莫问",
      seal: "问",
      title: "天机星盘",
      isMaleLead: false,
      inCodex: true,
      accent: "#9daef2",
      bio: "执掌星阵的天机楼主，算尽江湖因果，唯愿替少侠把漫天星辰擦得更亮。",
      whisperUnlock: 2,
      whisper: "“天机楼有训，不可私改星象。可若只是在你的生辰夜里，悄悄挪走几片遮月的云——想必苍天也不会怪罪。”",
      finaleLetter: "小朵少侠雅鉴：\n    天机楼收录奇闻十万卷，唯独写你的那一卷最叫我爱不释手。你的每一步选择都不落俗套，连浮生星阵也为你偏出了最明媚的星轨。\n    新的一岁，愿你所求皆有回响，天机楼顶的清茶与星月永远为你留席。"
    },
    xiaojutang: {
      id: "xiaojutang",
      name: "萧居棠",
      seal: "棠",
      title: "金顶笔仙",
      isMaleLead: false,
      inCodex: true,
      accent: "#f2c66d",
      bio: "武当掌门萧疏寒的亲生爱子、金顶明朗少年，立志把小朵写进最快乐的江湖传奇。",
      whisperUnlock: 2,
      whisper: "“写给小朵少侠的生辰特别篇，别说日更一万，日更十万我都精神抖擞！你永远是我书里最闪亮的大主角！”",
      finaleLetter: "致天下第一可爱的小朵少侠：\n    哈哈，是不是被这次的紧急约稿吓了一跳？其实大侠们私底下全偷偷塞纸条让我多写好听的祝寿词呢！\n    愿你新的一岁吃嘛嘛香、奇遇不断，每天都有讲不完的开心故事！下回请你吃金陵最大碗的糖芋苗！"
    },

    /* ===== 特色群像与亦正亦邪 / 反派张力角色 ===== */
    baishuizhi: {
      id: "baishuizhi",
      name: "白水芝",
      seal: "芝",
      title: "南疆素衣",
      isMaleLead: false,
      inCodex: true,
      accent: "#88c9b8",
      bio: "关中无明宗蛊母、南疆药人死局唯一幸存者；善使蛊毒，却偏对小朵留一线温情。",
      whisperUnlock: 2,
      whisper: "“我手里的蛛丝能催命，也能挡箭。今夜不谈正邪，这枚安神香囊里没放毒，收着吧。”",
      finaleLetter: "小朵少侠，今夜既无毒也无债，只管安心过生辰。"
    },
    liangmama: {
      id: "liangmama",
      name: "梁妈妈",
      seal: "梁",
      title: "点香阁主",
      isMaleLead: false,
      accent: "#e58872",
      bio: "金陵秦淮点香阁八面玲珑的老板娘，手里一把玉算盘算尽江湖风月与债账。"
    },
    jindaocha: {
      id: "jindaocha",
      name: "金刀刹",
      seal: "刹",
      title: "黄陵悍匪",
      isMaleLead: false,
      isVillain: true,
      accent: "#d9534f",
      bio: "玄沙舵血案元凶，贪求长生圣药、信奉弱肉强食的凶悍刀客。"
    },
    zhuwengui: {
      id: "zhuwengui",
      name: "朱文圭",
      seal: "毒",
      title: "万圣毒皇",
      isMaleLead: false,
      isVillain: true,
      accent: "#a64d79",
      bio: "紫禁余烬里走出的万圣阁主，擅奇毒“子不语”，执念玉玺与天命的一代枭雄。"
    },
    storyteller: {
      id: "storyteller",
      name: "盲眼说书人",
      seal: "书",
      title: "无剑小镇",
      isMaleLead: false,
      accent: "#d8b47c",
      bio: "无剑小镇茶馆里的醒木先生，最初的江湖引路人。"
    }
  };

  window.JH.CHARACTERS = CHARACTERS;
})();
