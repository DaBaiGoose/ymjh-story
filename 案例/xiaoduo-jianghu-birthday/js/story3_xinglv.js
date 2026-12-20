(function () {
  window.JH = window.JH || {};
  window.JH.STORIES = window.JH.STORIES || [];

  const story3 = {
    id: "xinglv",
    shortTitle: "浮生星旅",
    title: "浮生星旅 · 今夜星为卿亮",
    genre: "浪漫唯美",
    duration: "6–9 分钟",
    coverBg: "jinling_stars",
    bgm: "qixi",
    cast: ["mowen", "qingya", "suxingwen", "fangsiming", "xiaojutang", "suzhenxue", "afafu", "zhuwengui"],
    games: ["抽星签", "限时琴", "江湖谜", "比酒力", "绘星图"],
    summary: "焚香启浮生星阵，点亮三颗命星。",
    startNode: "s3_intro_1",
    nodes: {
      s3_intro_1: {
        location: "天机楼顶 · 浮生星阵",
        bg: "jinling_stars",
        mood: "star",
        speakerLabel: "星海序幕",
        text: "时人不达星中理，一诀天机直万金。\n\n子夜微凉，天机楼最高处的观星台却温暖如春。三尊青铜错金香炉正袅袅升起檀香、楠香与麝香三缕清烟，脚下丈许方圆的青玉星盘竟缓缓浮起漫天流光，宛如将整条银河摘落在了你足畔。",
        next: "s3_intro_2"
      },
      s3_intro_2: {
        location: "天机楼顶 · 浮生星阵",
        bg: "jinling_stars",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "温柔" }],
        text: "星辉尽头，天机楼主莫问袖手而立。平日里高不可攀、算尽江湖因果的清雅楼主，今夜竟亲手替你拂开飘落的香灰，眸中映着细碎星芒，笑得比月华还温和几分：\n\n“平日开启浮生星阵，照的都是江湖名士的劫难与分岔。可今夜我破例一回——不照前尘苦厄，只照小朵少侠最欢喜的三处人间光景。”",
        next: "s3_intro_3"
      },
      s3_intro_3: {
        location: "天机楼顶 · 星盘启签",
        bg: "jinling_stars",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "含笑" }],
        text: "莫问指尖轻拨星盘，三颗璀璨主星随之明灭：一颗映着江南曲院风荷的温柔灯舟，一颗跳动着北风雪夜里连生枝的暖红火光，还有一颗静静悬在他自己身侧的清茶星案。\n\n“入阵之前，先摇一支天机星签吧。让我看看，今夜的星辉究竟偏爱小朵少侠哪几分。”",
        minigame: {
          type: "fortuneStick",
          tag: "卷三游艺 · 其一",
          title: "浮生星阵 · 摇天机星签",
          host: "mowen",
          introLine: "檀香已燃，星盘既动。摇一支属于你的生辰星签，看看今夜星轨如何为你偏心。",
          cta: "抽星签",
          rewardAffinity: { mowen: 1 },
          next: "s3_star_river"
        }
      },
      s3_star_river: {
        location: "浮生星阵 · 星签入河",
        bg: "wp_star_mirror",
        mood: "star",
        speaker: "mowen",
        text: "花签落定，脚下的青玉纹路忽然向远处铺开，化作一条不见尽头的蓝色星河。天与水之间没有岸，只有无数细小的光缓缓流过你指间。你伸手想捧住一颗，它却轻巧地绕过掌心，在前方点亮一段明亮的轨迹。\n\n莫问的声音自星光里传来：“不必把每颗星都握紧。你走过的路、遇见的人，已各自在你生命里留过光。”三道光轨渐渐分开，你认出荷叶的清香、雪里的暖焰，还有茶盏碰到桌案时的一声轻响。",
        next: "s3_hub"
      },

      /* ===== 三星自由点亮枢纽 ===== */
      s3_hub: {
        location: "浮生星阵 · 择星入梦",
        bg: "jinling_stars",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "含笑" }],
        text: "星签余光映在星盘上，【{{fortune}}】的吉兆化作点点金辉融入星轨。\n\n莫问轻声问你：“三颗生辰命星皆已为你点亮入口，小朵少侠，你想先踏入哪一片星光？”",
        hubCheck: {
          requiredFlags: ["s3_star1_done", "s3_star2_done", "s3_star3_done"],
          allDoneNext: "s3_finale_1",
          allDoneLabel: "三星圆满 · 亲绘生辰命星图 ▸"
        },
        choices: [
          {
            tag: "青衫饮月星 · 清崖 & 萧居棠",
            label: "步入江南曲院风荷——赴清崖月下泛舟、听萧居棠排演生辰贺曲",
            doneFlag: "s3_star1_done",
            hideIfFlag: "s3_star1_done",
            next: "s3_moonlit_landing"
          },
          {
            tag: "霜雪连生星 · 苏星文 & 方思明",
            label: "步入寒夜竹雪深处——看孤傲的苏星文与寡言的方思明为你点亮暖火",
            doneFlag: "s3_star2_done",
            hideIfFlag: "s3_star2_done",
            next: "s3_star2_1"
          },
          {
            tag: "天机问月星 · 莫问",
            label: "留步天机楼顶星案——与莫问煮茶对坐，听他讲一颗星的来去与旧事",
            doneFlag: "s3_star3_done",
            hideIfFlag: "s3_star3_done",
            next: "s3_star3_1"
          }
        ]
      },

      /* ===== 星一：江南曲院风荷（清崖 & 萧居棠） ===== */
      s3_moonlit_landing: {
        location: "青衫饮月星 · 花树水岸",
        bg: "wp_moon_blossoms",
        mood: "lantern",
        speakerLabel: "月下抵岸",
        text: "循着第一道星光走去，脚下已是临水石阶。满月高悬，岸边花树缀满柔紫的光，红色祈愿绸带沿着枝头垂下，远处几盏天灯正慢慢升入云间。小舟停在阶前，船头的人提起灯，像早知道你会从这里来。\n\n你还未踏稳船板，便听见帘内有人急急说“这回可不能再改曲名了”，随即是一声再熟悉不过的轻笑。舟身微晃，灯影在水面相碰，清崖的声音隔着半幅暖帘传来：“小朵少侠慢些，最好的位置还替你留着。”",
        next: "s3_star1_1"
      },
      s3_star1_1: {
        location: "青衫饮月星 · 江南曲院风荷",
        bg: "lotus",
        bgm: "yueliangchuan",
        mood: "lantern",
        speaker: "xiaojutang",
        characters: [
          { id: "qingya", mood: "含笑" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        text: "星雾散去，满池荷香扑面而来。画舫轻摇在水波之上，灯影晃得人心尖软软的。船头正热闹非凡——武当小道长萧居棠怀里抱满一摞宣纸曲谱，正急得和摇着折扇的清崖争辩个不停。\n\n“小朵少侠你来评评理！”萧居棠一见你，眼睛瞬间亮得像两颗小太阳，“我正在参照玉书君当年贺寿的佳话，给你排演一首惊天动地的《生辰清平调》呢！结果清崖前辈非要把曲名改成《月下独赠小朵曲》，还说只准他一个人伴舞！”",
        next: "s3_star1_2"
      },
      s3_star1_2: {
        location: "青衫饮月星 · 荷塘画舫",
        bg: "boat_water",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "戏谑" },
          { id: "xiaojutang", mood: "认真" }
        ],
        text: "清崖悠然一展折扇，偏头朝你眨眼一笑，眉梢眼角尽是风流缱绻：“小道长这可就冤枉我了。我哪是要抢风头？我分明是怕旁人手笨弹走了调，坏了小朵少侠听曲的好兴致。再说了——这荷塘月色这么美，若不趁机讨少侠一个青睐，岂不白来江南一趟？”\n\n一老一少两双期待的眼睛齐刷刷望向你，画舫在水波里轻轻晃动，你笑着开口：",
        choices: [
          {
            tag: "偏心清崖",
            label: "“萧道长别急，曲谱归你写，但月下合奏的头一份偏爱——我先给清崖留个座！”",
            affinity: { qingya: 3, xiaojutang: 1 },
            next: "s3_star1_branch_a"
          },
          {
            tag: "夸赞小棠",
            label: "“小棠熬夜写曲谱多辛苦呀！清崖前辈先靠边站站，今天我先夸咱们武当的小才子！”",
            affinity: { xiaojutang: 3, qingya: 1 },
            next: "s3_star1_branch_b"
          },
          {
            tag: "豪气全收",
            label: "“曲名就叫《山河明月庆生辰》！清崖替我掌灯，小棠替我打拍子，我来亲手弹主弦！”",
            affinity: { qingya: 2, xiaojutang: 2 },
            next: "s3_star1_branch_c"
          }
        ]
      },
      s3_star1_branch_a: {
        location: "青衫饮月星 · 荷塘画舫",
        bg: "boat_water",
        mood: "lantern",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "心动" }],
        text: "清崖眸光骤然一亮，折扇轻合，笑意几乎要从眼底满溢出来。他缓步走到你身旁坐下，衣袖带着清爽竹香轻轻挨着你的肩侧，低声道：\n\n“小朵少侠这一句话，可比金陵十里春风还叫人沉醉。既给了我头座，今夜这曲子，我定陪你弹得惊艳整片荷塘。”\n\n萧居棠在一旁捂着脸哀嚎：“完了完了，我得赶紧记下来，这段对话写进《浪荡剑客》番外保准卖断货！”",
        next: "s3_star1_qin"
      },
      s3_star1_branch_b: {
        location: "青衫饮月星 · 荷塘画舫",
        bg: "boat_water",
        mood: "lantern",
        speaker: "xiaojutang",
        characters: [{ id: "xiaojutang", mood: "欢喜" }],
        text: "萧居棠瞬间乐得差点从船头蹦起来，白净的脸颊微微发红，手里曲谱抱得更紧了：“嘿嘿！听见没有清崖前辈，小朵姐姐夸咱们武当的小才子呢！小朵你放心，以后不管江湖风浪多大，只要你不开心，我就连夜日更一万字把你逗笑！”\n\n清崖失笑摇头，纵容地替你拨开垂落的荷叶：“好好好，今夜你是主角，你夸谁，谁便最风光。”",
        next: "s3_star1_qin"
      },
      s3_star1_branch_c: {
        location: "青衫饮月星 · 荷塘画舫",
        bg: "boat_water",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "温柔" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        text: "“妙啊！”萧居棠击节赞叹，清崖亦抚掌含笑，将一盏莲花纸灯稳稳放在琴案左侧，温暖的烛光霎时洒满你的指尖。\n\n“既是小朵少侠亲自执弦，清崖与小棠自当甘为绿叶。请起音吧，今夜的荷花与明月都在等你。”",
        next: "s3_star1_qin"
      },
      s3_star1_qin: {
        location: "青衫饮月星 · 画舫抚琴",
        bg: "boat_water",
        mood: "lantern",
        speaker: "suzhenxue",
        characters: [
          { id: "suzhenxue", mood: "温柔" },
          { id: "qingya", mood: "含笑" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        text: "画舫暖帘轻掀，温婉如兰的苏枕雪竟也提着一盏白莲花灯走了出来，笑道：“听闻你们在此替小朵排演贺曲，我特意带了洛镇新酿的桂花酿来当评委。”\n\n清崖笑着拂正琴弦：“既请来苏姑娘评鉴，这曲《沧海荷月调》便须在二十八秒内弹得清越动人；若一时跟不上拍子，大可交给在下与小棠替你合奏收尾！”",
        minigame: {
          type: "guqin",
          tag: "卷三游艺 · 其二",
          title: "限时抚琴 · 《沧海荷月调》",
          host: "qingya",
          melody: [3, 5, 6, 7, 6, 5, 3, 2, 3, 5, 3, 1],
          beats: [1, 1, 1, 1.3, 0.9, 1.4, 1, 1, 0.9, 1.1, 1, 1.6],
          timeLimit: 28,
          introLine: "二十八秒内弹完这首十二音《沧海荷月调》！可先「试听」，实在过不了可「放弃」走另一段四手联弹剧情。",
          cta: "奏贺曲",
          rewardAffinity: { qingya: 2, xiaojutang: 2, suzhenxue: 1 },
          rewardKeepsake: {
            id: "ks_heyuepu",
            name: "青衫荷月曲谱",
            from: "清崖 & 萧居棠",
            desc: "萧居棠工整誊抄的生辰贺曲手稿，卷尾留着清崖亲笔题的“岁岁如此夜”。"
          },
          failKeepsake: {
            id: "ks_heyuepu",
            name: "四手荷月曲谱",
            from: "清崖 & 苏枕雪",
            desc: "清崖与你四手联弹、苏枕雪含笑批注的江南荷月特版曲谱。"
          },
          next: "s3_star1_end",
          failNext: "s3_star1_fail"
        }
      },
      s3_star1_fail: {
        location: "青衫饮月星 · 四手联弹",
        bg: "lotus",
        mood: "star",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "温柔" },
          { id: "suzhenxue", mood: "含笑" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        affinity: { qingya: 2, suzhenxue: 2 },
        setVars: { s3_star1_done: true },
        text: "曲速太急落了一拍，萧居棠正急得直挠头，苏枕雪却端着桂花酿柔声笑道：“江南赏月本该自在，何必拘泥拍子？”\n\n清崖索性坐到你左手边，笑吟吟起指替你拨响低音宫商：“你弹高音，我应低弦——咱俩四手联弹，把这首曲子改成独一无二的《小朵随心调》！”满船笑语随着琴声荡开十里荷塘，【青衫饮月星】亦随之大亮。",
        next: "s3_hub"
      },
      s3_star1_end: {
        location: "青衫饮月星 · 荷香满袖",
        bg: "lotus",
        mood: "star",
        speaker: "xiaojutang",
        characters: [
          { id: "qingya", mood: "含笑" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        setVars: { s3_star1_done: true },
        text: "一曲终了，满池荷花仿佛都在清音里悄然舒展。清崖将【青衫荷月曲谱】收入锦囊交到你手中，萧居棠挥着笔高声笑道：“小朵少侠快去点亮另外两颗星吧，压轴的星河大赏咱们在楼顶等你汇合！”",
        next: "s3_hub"
      },

      /* ===== 星二：寒夜连生枝（苏星文 & 方思明） ===== */
      s3_star2_1: {
        location: "霜雪连生星 · 云栖寒竹林",
        bg: "bamboo_night",
        bgm: "qingchengshan",
        mood: "snow",
        speaker: "suxingwen",
        characters: [
          { id: "suxingwen", mood: "孤傲" },
          { id: "fangsiming", mood: "冷峻" }
        ],
        text: "第二颗星光将你引至一片覆着薄雪的幽静竹径。令你意想不到的是，竹亭火盆旁竟然同时站着两位平日最难凑到一处的孤傲强人——无明宗宗主苏星文，与黑衣负剑的方思明。\n\n苏星文正以指尖漫不经心地转着一截隐隐生光的“连生枝”，听见脚步声，抬眼朝你勾起一抹桀骜却唯独对你柔和几分的笑意：“终于肯来了？我还当小朵少侠贪恋江南温柔乡，忘了塞外风雪呢。”",
        next: "s3_star2_2"
      },
      s3_star2_2: {
        location: "霜雪连生星 · 寒竹暖火",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [
          { id: "suxingwen", mood: "含笑" },
          { id: "fangsiming", mood: "别扭" }
        ],
        text: "方思明冷哼一声，不动声色地把火盆往你脚边拨近了半寸，又顺手将一件烘得暖烘烘的银狐皮披风搭到你肩上，语气硬得像石头，动作却轻柔得不可思议：\n\n“苏宗主方才非说要在这儿替你点一截连生枝，嫌关中地底那回太仓促，没来得及好好谢你。可这竹林夜里冷得要命——披好，别冻着。”\n\n苏星文闻言挑眉轻笑：“方大侠倒是手快。怎么，连递件披风都要抢在我前头？”",
        choices: [
          {
            tag: "偏爱苏星文",
            label: "望向苏星文手里的连生枝笑道：“能劳驾无明宗主亲自翻山折枝，这排场全江湖也就我独一份吧？”",
            affinity: { suxingwen: 3, fangsiming: 1 },
            next: "s3_star2_branch_a"
          },
          {
            tag: "偏爱方思明",
            label: "裹紧暖融融的披风朝方思明弯眼：“还是方思明最懂我怕冷——披风真暖和，谢谢你。”",
            affinity: { fangsiming: 3, suxingwen: 1 },
            next: "s3_star2_branch_b"
          },
          {
            tag: "促狭打趣",
            label: "“哎呀，江湖两大高冷剑客今夜居然联手替我烤火折枝，这画面传出去天机楼都得加印三万册！”",
            affinity: { suxingwen: 2, fangsiming: 2 },
            next: "s3_star2_branch_c"
          }
        ]
      },
      s3_star2_branch_a: {
        location: "霜雪连生星 · 寒竹暖火",
        bg: "bamboo_night",
        mood: "lantern",
        speaker: "suxingwen",
        characters: [{ id: "suxingwen", mood: "温柔" }],
        text: "苏星文低笑一声，眼底冷傲的霜雪霎时融化，化作一抹滚烫而专注的火光。他迈步上前，将连生枝与火折一并放进你掌心，修长手指轻轻覆过你的手背，借着微光点燃了枝头第一簇金红暖焰：\n\n“不错，全天下只有你配。当年在关中隐窟，众人都在为长生果拼得你死我活，唯独你一把火烧出个干干净净。小朵，世人祝你温顺安稳，我偏祝你永远像这簇火——炽烈、锋利、自由无羁，谁也休想折断你的羽翼。”",
        next: "s3_star2_end"
      },
      s3_star2_branch_b: {
        location: "霜雪连生星 · 寒竹暖火",
        bg: "bamboo_night",
        mood: "lantern",
        speaker: "fangsiming",
        characters: [
          { id: "fangsiming", mood: "耳尖微红" },
          { id: "suxingwen", mood: "戏谑" }
        ],
        text: "方思明眸光一柔，微不可察地抿了抿唇，耳根悄悄爬上一抹暖红，顺手替你理正衣领：“……暖和就好。披风你留着，北疆风硬。”\n\n苏星文在一旁嗤笑一声，却也颇为大度地把点燃的连生枝递到你面前，暖光照亮竹林飞雪：“行吧，披风算他的，可这束不灭的星火归我。小朵，拿着它，往后不管走多黑的夜路，都有火替你照着。”",
        next: "s3_star2_end"
      },
      s3_star2_branch_c: {
        location: "霜雪连生星 · 寒竹暖火",
        bg: "bamboo_night",
        mood: "lantern",
        speaker: "suxingwen",
        characters: [
          { id: "suxingwen", mood: "含笑" },
          { id: "fangsiming", mood: "含笑" }
        ],
        text: "苏星文闻言朗声大笑，连向来不苟言笑的方思明唇角也极浅地弯起一道弧度。二人难得默契地相视一眼，一左一右将燃着金红微光的连生枝递到你手边：\n\n“别人求我们联手尚且求之不得，偏你小朵少侠，一句话就能让我们两个乖乖在这儿守夜。”苏星文挑眉，“记住这份面子——新岁里，谁敢欺负你，报我们俩的名字便是。”",
        next: "s3_star2_end"
      },
      s3_star2_end: {
        location: "霜雪连生星 · 黑雾袭林与清风破幻",
        bg: "bamboo_night",
        mood: "night",
        sfx: "bell",
        speaker: "afafu",
        characters: [
          { id: "afafu", mood: "欢喜" },
          { id: "zhuwengui", mood: "阴鸷" },
          { id: "suxingwen", mood: "冷峻" }
        ],
        text: "就在连生枝刚刚亮起的一瞬，寒竹林深处骤然卷起一阵腥臭黑风！毒皇朱文圭的一缕“缚影残煞”竟潜入星梦，嘶声狂笑：“苏星文、方思明，想护着这丫头燃火？休想！”\n\n叮铃铃——千钧一发之际，一阵带着大漠暖阳气息的清风骤然掠过，将漫天黑雾吹得七零八落！半空里回荡起那声你永生难忘的清脆少女笑语：\n\n“坏家伙滚远点！化作清风的阿法芙在此——少侠，我是不是好厉害？快答出属于咱们与关中的两道星谜，彻底锁死连生枝的暖火吧！”",
        affinity: { afafu: 3 },
        minigame: {
          type: "storyRiddle",
          title: "清风星谜 · 唤起阿法芙与关中旧忆",
          host: "afafu",
          riddleIds: ["zhanfengduo", "lianshengzhi"],
          introLine: "小朵少侠，答出这两道旧梦谜题彻底驱散黑雾！错满三次便可点「揭晓」看答案哦。",
          cta: "答星谜",
          rewardAffinity: { afafu: 2, suxingwen: 1 },
          next: "s3_star2_drink",
          failNext: "s3_star2_drink"
        }
      },
      s3_star2_drink: {
        location: "霜雪连生星 · 寒林温酒",
        bg: "bamboo_night",
        mood: "lantern",
        speaker: "suxingwen",
        characters: [
          { id: "suxingwen", mood: "孤傲" },
          { id: "fangsiming", mood: "含笑" }
        ],
        text: "随着阿法芙的清风吹散最后一点残煞，连生枝绽放出耀眼金红星火！苏星文畅快大笑，扬手抄起炭火旁烫得滚热的关中烧酒：“黑雾既散，岂能无酒助兴？小朵少侠，敢不敢同我苏星文比三碗酒力？赢了我，连生星火归你；输了……就老实坐着让方思明替你醒酒！”",
        minigame: {
          type: "drinkDuel",
          title: "星火斗酒 · 与苏星文比酒力",
          host: "suxingwen",
          goalBowls: 3,
          clicksPerBowl: 14,
          timeLimit: 18,
          rivalSpeed: 2.25,
          introLine: "无明宗主可不会放水！疯狂点击酒碗抢先喝完三碗，赢过我！",
          cta: "斗酒力",
          rewardAffinity: { suxingwen: 2, fangsiming: 1 },
          rewardKeepsake: {
            id: "ks_lianshengzhi",
            name: "星火连生枝",
            from: "苏星文 & 方思明",
            desc: "一截燃着不烫手暖金色星火的奇异花枝，带着雪夜梅香与最炽烈的守护心意。"
          },
          failKeepsake: {
            id: "ks_lianshengzhi",
            name: "微醺连生枝",
            from: "苏星文 & 方思明",
            desc: "你微醺认输后，苏星文大笑着插在你鬓侧、方思明替你挡风护住的暖火花枝。"
          },
          next: "s3_star2_done_win",
          failNext: "s3_star2_done_drunk"
        }
      },
      s3_star2_done_win: {
        location: "霜雪连生星 · 暖焰融雪",
        bg: "bamboo_night",
        mood: "star",
        speaker: "suxingwen",
        characters: [
          { id: "suxingwen", mood: "欢喜" },
          { id: "fangsiming", mood: "温柔" }
        ],
        setVars: { s3_star2_done: true },
        text: "你连干三碗面不改色，苏星文看得拍案大笑，眼底满是欣赏：“哈哈哈，痛快！全关中都没几个喝得过你的！这截【星火连生枝】你拿稳了！”\n\n方思明虽没多言，却悄悄替你拂开火星，温声叮嘱：“莫问还在星台等你，去吧。”",
        next: "s3_hub"
      },
      s3_star2_done_drunk: {
        location: "霜雪连生星 · 雪夜醒酒",
        bg: "bamboo_night",
        mood: "star",
        speaker: "fangsiming",
        characters: [
          { id: "fangsiming", mood: "温柔" },
          { id: "suxingwen", mood: "含笑" }
        ],
        affinity: { fangsiming: 2, suxingwen: 1 },
        setVars: { s3_star2_done: true },
        text: "关中烈酒实在霸道，你刚喝完两碗便双颊微烫、笑得软绵绵的。苏星文连忙止住笑，顺手替你挡住夜风，把燃着暖火的【星火连生枝】递进你怀里；方思明已利落端来一盏温热酸梅醒酒汤，低声嗔道：“明知苏星文酒烈还敢硬拼——慢点喝，喝完再去寻莫问。”",
        next: "s3_hub"
      },

      /* ===== 星三：天机问月星（莫问独处煮茶） ===== */
      s3_star3_1: {
        location: "天机问月星 · 云端茶案",
        bg: "jinling_dawn",
        bgm: "jiangnan_night",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "温柔" }],
        text: "星辉流转，你回到了天机楼顶一处清幽茶席。云海在脚下翻涌如银浪，莫问正执一只白瓷茶壶，动作行云流水地为你斟上一盏热气氤氲的明前雪芽。\n\n“前两颗星里，清崖的风流、小棠的热闹、苏宗主与方大侠的护短，我都替你瞧见了。”莫问抬眸看你，清雅的嗓音含着几分欣然，“绕了一圈，总算轮到在下与小朵少侠安安静静喝盏茶了。”",
        next: "s3_star3_2"
      },
      s3_star3_2: {
        location: "天机问月星 · 云端茶案",
        bg: "jinling_dawn",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "认真" }],
        text: "他将青玉茶盏轻轻推至你手边，又从袖中取出一枚玲珑剔透的银丝小星盘。星盘上的指针平时总稳稳指向命理定数，此刻却在靠近你掌心时欢快地打起了转。\n\n莫问看着那枚不听使唤的指针，轻轻笑了一声：“天机楼掌天下因果，可我推演过你三次命格，三次指针都偏了轨。小朵少侠，你知道为何么？”",
        choices: [
          {
            tag: "笑问天机",
            label: "“难道是天机楼主推演命盘时，算到了什么连自己都没料到的变数？”",
            affinity: { mowen: 3 },
            next: "s3_star3_branch_a"
          },
          {
            tag: "洒脱回答",
            label: "“因为我的命向来握在自己手里，星轨若敢框我，我便一剑挑开新路！”",
            affinity: { mowen: 3 },
            next: "s3_star3_branch_b"
          },
          {
            tag: "知己共鸣",
            label: "“大概是星辰也觉得，这趟江湖该留点惊喜，才不算辜负这一路同行。”",
            affinity: { mowen: 3 },
            next: "s3_star3_branch_c"
          }
        ]
      },
      s3_star3_branch_a: {
        location: "天机问月星 · 云端茶案",
        bg: "jinling_dawn",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "颔首" }],
        text: "向来宠辱不惊、仿若谪仙的天机楼主，闻言指尖微微一顿，清俊如画的眉眼掠过一抹了然的笑意。\n\n“……确实被你言中了。”他轻轻垂眸，嗓音清润如落入耳畔的星风，“执掌天机多年，我算尽旁人的命数，唯独算不准你这般一剑挑开新路的心性。今夜这盏茶、这片星海，便算我替天下人谢你——谢你让这江湖，多了几分算筹之外的热闹与明亮。”",
        next: "s3_star3_end"
      },
      s3_star3_branch_b: {
        location: "天机问月星 · 云端茶案",
        bg: "jinling_dawn",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "赞许" }],
        text: "莫问眸中星辉大盛，由衷赞叹道：“好一句‘一剑挑开新路’！世人皆畏天命，唯独你敢向苍穹讨自由。难怪这一路上，最难驯服的孤狼、最冷峻的剑客、最潇洒的浪子，都愿与你并肩——因为你本就耀眼得叫星辰都愿为你让路。”",
        next: "s3_star3_end"
      },
      s3_star3_branch_c: {
        location: "天机问月星 · 云端茶案",
        bg: "jinling_dawn",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "温柔" }],
        text: "莫问闻言轻笑，眼中满是欣然：“说得极是。既然天机不可算尽，那我这楼主便不再替你推演未来——只愿以故友之名，看你一步步走遍自己选的江湖，把春风与花海都收入眼底。”",
        next: "s3_star3_end"
      },
      s3_star3_end: {
        location: "天机问月星 · 星盘授礼",
        bg: "jinling_stars",
        mood: "star",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "温柔" }],
        keepsake: {
          id: "ks_xingpan",
          name: "改道星辰盘",
          from: "莫问",
          desc: "天机楼主亲手赠予的银丝袖珍星盘，指针永远指向顺遂、惊喜与好梦所在。"
        },
        setVars: { s3_star3_done: true },
        text: "莫问将那枚【改道星辰盘】轻轻放进你掌心，温润的银丝在星辉下泛着柔光。此刻，三颗命星已在夜空中彼此呼应、熠熠生辉。\n\n“这茶席归故友叙旧，可今夜星台檐外，还有一位不爱讨赏的北镇抚司大人，比我早站了半个时辰。”莫问含笑起身，袖袍轻拂间已优雅退入云霭，“小朵少侠，莫要让他等太久。”",
        next: "s3_star3_muye_1"
      },

      s3_star3_muye_1: {
        location: "天机问月星 · 檐下守夜人",
        bg: "jinling_stars",
        bgm: "yueliangchuan",
        mood: "star",
        sfx: "bell",
        speaker: "muye",
        characters: [{ id: "muye", mood: "温柔" }],
        text: "你顺着莫问指的方向绕过观星柱，果然看见飞檐微暗的风口处，一袭玄衣的沐夜正静静负手而立。听见你的脚步声，他转过身来，腰间那枚远晶铃恰好随之轻轻一颤，发出一声极清浅的余响。\n\n他不似旁人那般会说巧话，只从手边温热的铜炉上端起一只素白瓷盏递来，指节修长沉稳：“星台夜深风硬。莫楼主说今夜星光太盛，怕久坐吹风着凉，我便顺道带了一盏姜枣汤。”",
        next: "s3_star3_muye_2"
      },
      s3_star3_muye_2: {
        location: "天机问月星 · 檐下守夜人",
        bg: "jinling_stars",
        mood: "star",
        speaker: "muye",
        characters: [{ id: "muye", mood: "认真" }],
        text: "星辉落在他素来克制的眉宇间，柔和了那身北镇抚司公务染就的冷意。你捧着温热茶盏，才发现他披风肩头已落了一层夜露——显然如莫问所言，早早便守在这里替你挡着北风。\n\n你想说些什么？",
        choices: [
          {
            tag: "轻摇远晶铃",
            label: "故意抬手晃了晃腕间那枚铃铛笑道：“难怪方才星盘刚亮，这铃就一直发烫——原来沐大人就在近处。”",
            affinity: { muye: 3 },
            next: "s3_star3_muye_react"
          },
          {
            tag: "心疼嘱咐",
            label: "“北镇抚司的事本就够忙了，好不容易歇一夜，怎么又一个人站在风口里吹冷风？”",
            affinity: { muye: 3 },
            next: "s3_star3_muye_react"
          },
          {
            tag: "邀他同行",
            label: "“莫大哥说星河已经改了道——走吧，别只在檐下站着，一起去等大家汇合！”",
            affinity: { muye: 2 },
            next: "s3_star3_muye_react"
          }
        ]
      },
      s3_star3_muye_react: {
        location: "天机问月星 · 同频星夜",
        bg: "jinling_stars",
        mood: "star",
        speaker: "muye",
        characters: [{ id: "muye", mood: "心动" }],
        affinity: { muye: 2 },
        text: "沐夜垂眸望着你，沉静如深水的眼底悄然浮起一层极浅的暖意。他没有靠近越礼，却认真应得比谁都重：\n\n“从前总站在暗处看着旁人热闹，久了便觉夜太长。可只要你在光里，哪怕只远远守这一盏茶的功夫，我也觉得值得。”他微微侧身替你引路，“走吧，小朵少侠，其余人该等急了。”",
        next: "s3_hub"
      },

      /* ===== 终幕：亲绘命星图与星海贺寿 ===== */
      s3_finale_1: {
        location: "天机楼顶 · 生辰星河大阵",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "star",
        speaker: "mowen",
        characters: [
          { id: "mowen", mood: "含笑" },
          { id: "qingya", mood: "温柔" },
          { id: "suxingwen", mood: "含笑" }
        ],
        text: "【青衫饮月】、【霜雪连生】、【天机问月】三颗命星齐齐亮起！清崖、苏星文、方思明、萧居棠与苏枕雪循着星辉缓步走来，与莫问并肩立于星阵四周。\n\n莫问微笑着递上四支星尘彩笔：“最后一步，请小朵少侠按天机星色亲手点亮命星图——明月染鎏金、星河涂月青、梅星点梅粉、朱印覆朱砂。四象圆满落款之时，漫天银河皆为你贺寿！”",
        minigame: {
          type: "inkCanvas",
          mode: "star",
          tag: "卷三终幕 · 绘命星图",
          title: "星河落墨 · 分色点亮小朵命星图",
          host: "mowen",
          introLine: "请按区选对颜色填满明月(鎏金)、星河(月青)、梅星(梅粉)、朱印(朱砂)，四区尽满即可落款！",
          cta: "绘星图",
          rewardAffinity: { mowen: 2 },
          next: "s3_finale_2",
          failNext: "s3_finale_alt"
        }
      },
      s3_finale_alt: {
        location: "天机楼顶 · 并肩补星",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "festive",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "温柔" }],
        affinity: { mowen: 2 },
        text: "你笑着放下笔杆说星象太考眼力，莫问却含笑走上前，取过一支干净的星尘笔，就着你的构图，替你把最后一抹鎏金与月青轻轻补上，缓缓补全了整条星河。\n\n“天机楼破例替你补一笔，可莫要告诉外人。”他含笑说道，星图瞬间大放光明！",
        next: "s3_finale_2"
      },
      s3_finale_2: {
        location: "天机楼顶 · 星河烟花盛典",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "festive",
        fireworks: true,
        speaker: "mowen",
        characters: [
          { id: "mowen", mood: "温柔" },
          { id: "fangsiming", mood: "含笑" },
          { id: "muye", mood: "温柔" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        text: "你的最后一笔落下，星盘轰然化作万丈流光冲入苍穹，整片夜空的星辰竟真的依着你的画卷缓缓排列、绽放出漫天璀璨烟火！\n\n莫问轻声宣读星盘判词：“天机楼批注：小朵少侠生辰星象大吉——【星河改道，万事胜意，故友皆在身侧，岁岁常明媚】！”\n\n身旁沐夜、清崖、苏星文、方思明与萧居棠齐声举杯笑道：“小朵少侠，生辰快乐！愿今夜每一颗星星，都替我们守着你的好梦！”",
        next: "s3_ending"
      },
      s3_ending: {
        ending: true,
        bg: "jinling_stars",
        lead: "一星一逆旅，一梦一浮生。莫问为你破例启阵，清崖、苏星文、方思明、沐夜与萧居棠跨越山海齐聚星台——今夜万千星辰只为小朵少侠而亮，祝你生辰快乐，永远自由闪耀！"
      }
    }
  };

  window.JH.STORIES.push(story3);
})();
