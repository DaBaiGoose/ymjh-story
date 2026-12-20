(function () {
  window.JH = window.JH || {};
  window.JH.STORIES = window.JH.STORIES || [];

  const story1 = {
    id: "wujian",
    shortTitle: "无剑之约",
    title: "无剑之约 · 再梦江湖",
    genre: "情怀群像",
    duration: "6–9 分钟",
    coverBg: "ferry_maple",
    bgm: "jiangnan_night",
    cast: ["qingya", "fangsiming", "muye", "yaojuan", "suzhenxue", "ningning", "yinbuku", "jindaocha", "storyteller"],
    games: ["抽花签", "限时琴", "比酒力", "彩绘灯"],
    summary: "重回无剑小镇，赴山河旧友之约。",
    startNode: "s1_intro_1",
    nodes: {
      s1_intro_1: {
        location: "无剑小镇 · 清晨茶馆",
        bg: "ferry_maple",
        mood: "dawn",
        speakerLabel: "江湖序幕",
        text: "晨光斜斜穿过糊着旧宣纸的窗格，落在你手背上时，竟带着几分久违的暖意。\n\n你一时有些恍惚——耳畔没有塞北呼啸的朔风，也没有金陵闹市的喧嚣，只有巷口铁匠铺远远传来的几声轻响，与茶馆里粗茶滚沸的咕嘟声。半个时辰便能从东头走到西头的青石板路，一如你最初离开那日般宁静。",
        next: "s1_intro_2"
      },
      s1_intro_2: {
        location: "无剑小镇 · 巷尾茶馆",
        bg: "umbrella_shop",
        mood: "dawn",
        speaker: "storyteller",
        characters: [
          { id: "storyteller", mood: "含笑" },
          { id: "ningning", mood: "欢喜" }
        ],
        sfx: "confirm",
        text: "“啪！”半截磨得油亮的醒木轻拍在旧木桌上。茶馆最里头，胡须花白的盲眼说书人听见脚步声，竟准确无误地朝你扬起笑脸。\n\n“哟，这不是当年揣着五彩石弹珠、日日蹲在头排听书的小朵姑娘么？”话音未落，帘后便蹦出个扎着双髻的小姑娘，手里端着刚出笼的桂花糖糕——竟是你昔年总照顾的宁宁！\n\n“小朵姐姐回来啦！”宁宁眼睛弯成月牙，把最甜的那块糖糕塞进你掌心，“老先生早说今夜小镇要迎大人物，我一猜就是你！”",
        affinity: { ningning: 2 },
        next: "s1_choose_sect"
      },
      s1_choose_sect: {
        location: "无剑小镇 · 巷尾茶馆",
        bg: "umbrella_shop",
        mood: "dawn",
        speaker: "storyteller",
        text: "说书人替你斟上一碗冒着热气的清茶，慢悠悠地笑道：“老头子眼睛瞧不见，耳朵倒还灵光。外头茶客都在传，小朵少侠如今武功高强、风采绝伦，只不知——你这一身惊世骇俗的本事，最称手的是哪一门风流？”",
        choices: [
          {
            tag: "门派择定",
            label: "“我习云梦引梦医道，既能提灯济世，亦能拂袖护心上人。”",
            setVars: { sect: "云梦弟子" },
            next: "s1_choose_style"
          },
          {
            tag: "门派择定",
            label: "“我执华山孤峰青锋，一生快意恩仇，剑出便要惊落满城飞雪。”",
            setVars: { sect: "华山剑客" },
            next: "s1_choose_style"
          },
          {
            tag: "门派择定",
            label: "“我承暗香幽谷兰锋，来去如夜风无痕，最擅长出其不意。”",
            setVars: { sect: "暗香幽影" },
            next: "s1_choose_style"
          },
          {
            tag: "门派择定",
            label: "“我修武当八卦剑意，松风入袖、星月同归，万事从容不迫。”",
            setVars: { sect: "武当名宿" },
            next: "s1_choose_style"
          }
        ]
      },
      s1_choose_style: {
        location: "无剑小镇 · 巷尾茶馆",
        bg: "umbrella_shop",
        mood: "dawn",
        speaker: "storyteller",
        text: "“好一个{{sect}}！”盲眼老先生抚掌大笑，旋即神色微敛，从怀里摸出一卷翻卷了毛边的线装书，推到你面前。\n\n“只是老头子今日正犯难呢——我这本《山河少侠卷》，前头写尽了你玄沙舵初逢、明月山庄破雾、关中点亮连生枝、北疆雪中守望……偏偏翻到今夜这一页，竟被人撕了个干净，只夹着一封天机楼火漆残信。少侠素来行走江湖，遇着这等怪事，你待如何？”",
        choices: [
          {
            tag: "直球洒脱",
            label: "“撕我书页？那我便亲自去把藏页的家伙揪出来，看谁敢卖关子！”",
            setVars: { style: "快意直率" },
            next: "s1_letter_reveal"
          },
          {
            tag: "机敏促狭",
            label: "“天机楼的火漆、故意留空的终页……八成是哪几位故人又合伙设局逗我玩呢。”",
            setVars: { style: "机敏促狭" },
            next: "s1_letter_reveal"
          },
          {
            tag: "温润从容",
            label: "“既是有故人捎信，横竖不会害我。我且拆信一观，赴约便是。”",
            setVars: { style: "温润克制" },
            next: "s1_letter_reveal"
          }
        ]
      },
      s1_letter_reveal: {
        location: "无剑小镇 · 启信",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "storyteller",
        sfx: "page_long",
        text: "你以指尖轻挑火漆，信笺上墨迹犹温，字迹竟由数种截然不同的笔锋拼接而成：清崖的洒脱行草、方思明如剑锋般凛冽的瘦金、姚倦龙飞凤舞的花押、还有沐夜工整清雅的小楷。\n\n信上只写了寥寥两行：“旧梦三处，故人候久。须携【踏月灯】、【雪梅佩】、【同频铃】三物归镇，方可补全《少侠卷》今夜之章。”\n\n说书人笑眯眯地把桌上红漆竹筒推过来：“出镇前，先摇一支花签讨个彩头吧。老头子替你瞧瞧，今夜谁家的缘分最先撞上你。”",
        minigame: {
          type: "fortuneStick",
          tag: "卷一游艺 · 其一",
          title: "茶馆竹筒 · 抽生辰花签",
          host: "storyteller",
          introLine: "轻摇竹筒，看看今夜重梦江湖的第一道吉兆落在何处！",
          cta: "摇花签",
          next: "s1_after_fortune"
        }
      },
      s1_after_fortune: {
        location: "无剑小镇 · 镇口木门",
        bg: "ferry_maple",
        mood: "lantern",
        speaker: "storyteller",
        text: "“哟——【{{fortune}}】！”盲眼说书人听完签文，脸上褶子都笑开了花，“好兆头，大大的好兆头！镇口那扇木门已经推开了，门外连着金陵的月、北疆的雪、还有关中的雾。小朵少侠，且凭心意挑第一处去吧！”\n\n你把花签收入袖中，迈出无剑小镇的木门。脚下石板路陡然化作三条流光溢彩的山河长道，各自传来隐约的琴声、雪声与清脆铃音。",
        next: "s1_river_of_memories"
      },
      s1_river_of_memories: {
        location: "山河旧梦 · 星河照影",
        bg: "wp_star_mirror",
        mood: "star",
        speakerLabel: "山河旧梦",
        text: "青石路的尽头竟不是镇外的荒野，而是一片映着星河的静水。你低头，鞋尖旁的倒影里依次掠过屋檐、雪亭与提灯人的衣角，像那些遥远的故人忽然都隔水站到了身旁。\n\n袖里的花签轻轻一暖，三个光点便从纸上浮起。一个像月下的灯，一个像雪中的梅，还有一个晃动着铃穗。它们并未催你，只在水面安静地照亮三个方向。你忽然笑了——原来再远的江湖，也有一条认得你脚步的归路。",
        next: "s1_hub"
      },

      /* ===== 三路自由择序枢纽（全部集齐自动汇入终幕） ===== */
      s1_hub: {
        location: "山河旧梦 · 三途交汇处",
        bg: "jinling_stars",
        mood: "night",
        speakerLabel: "梦境指引",
        text: "夜风拂面，三段山河旧梦在你眼前铺展如画：东面金陵高楼月明如洗，折扇轻摇；北面不闻春大雪纷飞，一抹孤影立于梅枝下；西面关中薄雾袅袅，远晶铃隔雾作响。\n\n你打算先去寻哪一位故人？",
        hubCheck: {
          requiredFlags: ["s1_qingya_done", "s1_fang_done", "s1_muye_done"],
          allDoneNext: "s1_finale_1",
          allDoneLabel: "三件信物已齐 · 重返无剑小镇 ▸"
        },
        choices: [
          {
            tag: "金陵踏月 · 清崖",
            label: "踏轻功跃上金陵观星楼顶——去寻那个总在月下笑看风云的清崖",
            doneFlag: "s1_qingya_done",
            hideIfFlag: "s1_qingya_done",
            next: "s1_qy_1"
          },
          {
            tag: "北疆雪原 · 方思明",
            label: "步入风雪漫天的不闻春郊外——去见那个口嫌体直却总护着你的方思明",
            doneFlag: "s1_fang_done",
            hideIfFlag: "s1_fang_done",
            next: "s1_fsm_1"
          },
          {
            tag: "关中雾铃 · 沐夜与姚倦",
            label: "循着远晶铃清响走进关中夜雾——去会一会沉静深情的沐夜与爱凑热闹的姚倦",
            doneFlag: "s1_muye_done",
            hideIfFlag: "s1_muye_done",
            next: "s1_my_1"
          }
        ]
      },

      /* ===== 路线 A：清崖 · 金陵楼顶观星 ===== */
      s1_qy_1: {
        location: "金陵 · 观星楼顶",
        bg: "jinling_stars",
        bgm: "yueliangchuan",
        mood: "night",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "含笑" }],
        text: "足尖刚点上金陵最高处的琉璃瓦，一阵带着桂花清香的夜风便迎面扑来。一道青衫身影正闲闲倚在飞檐旁，手中折扇轻敲掌心，见你落身，眉眼瞬间弯成一轮新月。\n\n“我还当{{sect}}的轻功有多慢呢，原来小朵少侠一盏茶不到就寻来了。怎么，这么想念在下？”",
        next: "s1_qy_2"
      },
      s1_qy_2: {
        location: "金陵 · 观星楼顶",
        bg: "jinling_stars",
        mood: "night",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "戏谑" }],
        text: "清崖起身朝你走近两步，不动声色地往风口那侧挪了半尺，恰好把高楼上凛冽的夜风替你挡了个严实。他低头瞧着你被风吹乱的一缕额发，语气懒洋洋的，眼底却盛着毫不掩饰的笑意：\n\n“信上说要讨我手里的【踏月长明灯】？行啊——可全金陵的人都知道，找清崖拿东西，总得拿点什么来换。小朵少侠打算拿什么打动我？”",
        choices: [
          {
            tag: "直球反撩",
            label: "“全金陵都知道你风流大方，怎么到了我这儿倒讨起价来？难道清崖公子舍不得？”",
            affinity: { qingya: 2 },
            next: "s1_qy_branch_a"
          },
          {
            tag: "机锋对答",
            label: "“你从玄沙舵救我那日起，我就记着这笔人情。今日你不给灯，我可就赖在这屋顶不走了。”",
            affinity: { qingya: 2 },
            next: "s1_qy_branch_b"
          },
          {
            tag: "温柔试探",
            label: "“方才你悄悄站到上风口替我挡风，我都瞧见了。清崖，你其实早就把灯备好了吧？”",
            affinity: { qingya: 3 },
            next: "s1_qy_branch_c"
          }
        ]
      },
      s1_qy_branch_a: {
        location: "金陵 · 观星楼顶",
        bg: "jinling_stars",
        mood: "lantern",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "耳尖微红" }],
        text: "清崖闻言轻笑出声，难得被你这一记直球说得微微一顿，用折扇骨轻轻抵了抵下巴，眼中流光溢彩：\n\n“好一张利嘴，越来越有几分欺负人的架势了。旁人若是这么问我，我早踏月溜之大吉；可偏偏问话的是小朵少侠——别说一盏灯，你就是想要今晚这整片金陵月色，我也能替你摘下来。”",
        next: "s1_qy_3"
      },
      s1_qy_branch_b: {
        location: "金陵 · 观星楼顶",
        bg: "jinling_stars",
        mood: "lantern",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "温柔" }],
        text: "清崖微微一怔，旋即收起折扇，眸光在月色下显得格外深邃温柔。他轻轻叹了口气，笑得比平日真挚许多：\n\n“玄沙舵那一回，你浑身是伤却还死死护着旁人，我就知道你这丫头将来必成大器。若你真肯赖在这屋顶陪我吹一宿风，那这灯——我倒宁愿晚一点再给你呢。”",
        next: "s1_qy_3"
      },
      s1_qy_branch_c: {
        location: "金陵 · 观星楼顶",
        bg: "jinling_stars",
        mood: "lantern",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "心动" }],
        text: "清崖眸中闪过一丝极淡的错愕，随即失笑摇头，连素来游刃有余的耳尖竟都悄悄染上一抹绯色。\n\n“什么都瞒不过你这双亮晶晶的眼睛。不错，灯确实早点好了——可我还是贪心，想多留小朵少侠在月下多待一会儿。飞檐边我早摆好了一张七弦琴，敢不敢同我合奏一曲《明月归舟》？”",
        next: "s1_qy_3"
      },
      s1_qy_3: {
        location: "金陵 · 暗刀突袭",
        bg: "jinling_stars",
        mood: "night",
        sfx: "back",
        speaker: "jindaocha",
        characters: [
          { id: "jindaocha", mood: "阴狠" },
          { id: "qingya", mood: "冷峻" },
          { id: "suzhenxue", mood: "沉静" }
        ],
        text: "话音未落，瓦檐暗处骤然劈出一道森冷金芒！一名披甲横刀的悍匪踏瓦跃出，竟是当年在玄沙舵为抢“长生圣药”反噬旧主的恶煞——金刀刹！\n\n“哼，踏月留香的清崖，还有当年坏我好事的小丫头，正好一并算账！把那盏藏着天机秘图的【踏月长明灯】交出来！”\n\n“休想伤人！”一声清越女声自侧檐响起，温婉却果决的苏枕雪素手一扬，三枚银针精准封住金刀刹退路；清崖折扇骤转，凌厉罡风将你护在身后，反手一掌便把金刀刹震下琉璃瓦！恶徒见讨不到便宜，狠狠啐了一口隐入夜雾。",
        next: "s1_qy_qin"
      },
      s1_qy_qin: {
        location: "金陵 · 飞檐抚琴",
        bg: "boat_water",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "含笑" },
          { id: "suzhenxue", mood: "温柔" }
        ],
        text: "惊险散去，苏枕雪含笑替你理了理受惊微乱的衣袖：“有清崖在，那金刀刹翻不出什么浪花。倒是方才杀气太重，不如趁月色抚一曲清音定定神？”\n\n清崖拂袖展开案上七弦古琴，眸光温柔望来：“这首《明月清风调》共十二音，须趁这阵桂花夜风未散、在限时内一气弹完。若是实在跟不上节奏——也无妨，交给我便是。”",
        minigame: {
          type: "guqin",
          tag: "卷一游艺 · 其二",
          title: "限时合奏 · 《明月清风调》",
          host: "qingya",
          melody: [5, 6, 7, 6, 5, 3, 5, 6, 5, 3, 2, 1],
          beats: [1, 1, 1.3, 0.8, 1, 1.4, 1, 1, 0.8, 1, 1, 1.6],
          timeLimit: 28,
          introLine: "先点第一弦即开始计时！二十八秒内弹完这首五声清曲——可先点「试听」记一记旋律。",
          cta: "抚七弦",
          rewardAffinity: { qingya: 1, suzhenxue: 2 },
          rewardKeepsake: {
            id: "ks_tayuedeng",
            name: "踏月长明灯",
            from: "清崖",
            desc: "清崖亲手点亮的琉璃袖珍纸灯，灯芯浸过松香，纵使江风骤起亦永不熄灭。"
          },
          failKeepsake: {
            id: "ks_tayuedeng",
            name: "踏月长明灯",
            from: "清崖",
            desc: "清崖手把手替你补完尾声后赠予的琉璃灯，灯柄上还留着他温热的掌温。"
          },
          next: "s1_qy_end",
          failNext: "s1_qy_fail"
        }
      },
      s1_qy_fail: {
        location: "金陵 · 执手补曲",
        bg: "boat_water",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "心动" },
          { id: "suzhenxue", mood: "含笑" }
        ],
        affinity: { suzhenxue: 2 },
        setVars: { s1_qingya_done: true },
        text: "最后一个余音落了拍，你正有些懊恼地咬住唇，身后却悄然笼下一道清冷竹香。清崖没有半点取笑，反而俯身轻轻覆住你的手背，骨节分明的手指带着温热力道，替你拨完了余下几声清越宫商。\n\n苏枕雪见状掩唇一笑，识趣地退去檐角赏月。清崖贴着你耳畔低笑：“别泄气，弹不完才好——不然我哪有借口名正言顺握住小朵少侠的手？”\n\n曲终人静，他将【踏月长明灯】稳稳放进你掌心：“收好它。下回再遇金刀刹那种宵小，摇灯唤我便是。”",
        next: "s1_hub"
      },
      s1_qy_end: {
        location: "金陵 · 观星楼顶",
        bg: "jinling_stars",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "温柔" },
          { id: "suzhenxue", mood: "欢喜" }
        ],
        setVars: { s1_qingya_done: true },
        text: "十二声清音一气呵成、散入秦淮夜色，连檐角的苏枕雪都由衷击节称赞。清崖从袖中取出那盏精巧剔透的琉璃纸灯，稳稳递到你掌心。\n\n“收好了，这盏【踏月长明灯】里藏着我一半轻功心法，照路最稳。去见另外几位等急了的家伙吧——不过小朵，记住啊，今夜最先陪你击退恶徒、又陪你看过月亮的人，是我。”",
        next: "s1_hub"
      },

      /* ===== 路线 B：方思明 · 北疆不闻春雪原 ===== */
      s1_fsm_1: {
        location: "北疆 · 不闻春雪原",
        bg: "bamboo_night",
        bgm: "qingchengshan",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "冷峻" }],
        text: "一步踏出，周遭暖风骤然化作北疆细碎无声的飞雪。苍茫素白的雪地尽头，一道修长挺拔的黑衣身影负剑而立，肩头已落了薄薄一层霜雪，也不知在此站了多久。\n\n听见雪地里的脚步声，方思明甚至未曾回头，便冷淡开口：“路滑，走慢些。还有——别一直盯着白雪看，容易雪盲。”",
        next: "s1_fsm_2"
      },
      s1_fsm_2: {
        location: "北疆 · 寒梅雪亭",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "认真" }],
        text: "他转过身来，狭长的眼眸在你冻得微微泛红的鼻尖停了一瞬，眉头几不可察地蹙了蹙，随即从大氅下取出一只尚且滚烫的青瓷小壶递来。\n\n“鬼市早市还没开，顺手温了壶姜枣茶。”他移开视线，语气硬邦邦的，仿佛只是随手为之，“放了两勺蜂蜜，不辣。喝完再说你的来意。”\n\n你捧过茶壶，指尖立刻被烘得暖融融的——他分明记得你平日嫌姜茶太辛辣，才特意多加了蜜。",
        choices: [
          {
            tag: "戳穿傲娇",
            label: "“方思明，你肩头雪都积了半寸，还加了双倍蜂蜜……你是特意在这儿等我的吧？”",
            affinity: { fangsiming: 2 },
            next: "s1_fsm_branch_a"
          },
          {
            tag: "温柔体贴",
            label: "伸手替他拂去肩头的落雪：“茶很甜。你也别总一个人站在风口里，会着凉的。”",
            affinity: { fangsiming: 3 },
            next: "s1_fsm_branch_b"
          },
          {
            tag: "俏皮逗他",
            label: "“清崖方才还笑说你最不会哄人，我要回去告诉他，你比他细心多啦！”",
            affinity: { fangsiming: 2 },
            next: "s1_fsm_branch_c"
          }
        ]
      },
      s1_fsm_branch_a: {
        location: "北疆 · 寒梅雪亭",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "耳尖微红" }],
        text: "方思明素来冷如寒铁的神情罕见地僵了一瞬，白皙的耳根在黑衣映衬下悄悄泛起一层薄红。他轻咳一声，强作镇定地别过脸去：\n\n“……胡说。我只是顺路查鬼市账目，恰好路过。你若是再盯着我看，茶凉了可别怨我。”可那只垂在身侧的手，却下意识替你挡住了迎面吹来的一阵寒风。",
        next: "s1_fsm_3"
      },
      s1_fsm_branch_b: {
        location: "北疆 · 寒梅雪亭",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "温柔" }],
        text: "你的指尖拂过他肩头落雪的那一刹那，方思明整个人仿佛被定住一般，喉结微动，垂眸看你时，眼底积攒多年的寒冰竟悄然融作一汪深沉的暖意。\n\n“……从前这世上，从未有人担心过我冷不冷。”他声音低得像落雪，却字字沉稳，“小朵，习惯了你这份好，往后我怕是再也改不回去了。”",
        next: "s1_fsm_3"
      },
      s1_fsm_branch_c: {
        location: "北疆 · 寒梅雪亭",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "别扭" }],
        text: "一听见清崖的名字，方思明冷哼一声，眉梢微挑，难得露出一丝带着少年气的胜负欲：\n\n“清崖那厮整日游手好闲，嘴上花言巧语自然多。不过你既然觉得我这壶茶合心意——以后想喝，随时来找我便是，不必理他。”",
        next: "s1_fsm_3"
      },
      s1_fsm_3: {
        location: "北疆 · 雪亭斗酒",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "认真" }],
        text: "暖茶下肚，方思明忽然从炭盆旁拎起一坛封泥刚破的北疆烧刀子，推了两只粗瓷大碗过来，冷峻眉梢难得染上几分少年争强之意：\n\n“光喝甜茶可挡不住不闻春的风雪。小朵，敢不敢同我比一局酒力？先喝完三碗者胜——你赢了，这枚【雪原寒梅佩】双手奉上；若是酒力不支，乖乖认输，听我替你披氅醒酒。”",
        minigame: {
          type: "drinkDuel",
          title: "雪亭斗酒 · 与方思明比酒力",
          host: "fangsiming",
          goalBowls: 3,
          clicksPerBowl: 14,
          timeLimit: 18,
          rivalSpeed: 2.05,
          introLine: "狂点酒碗抢先干完三碗！小心别停手，我的酒量可不弱。",
          cta: "比酒力",
          rewardAffinity: { fangsiming: 2 },
          rewardKeepsake: {
            id: "ks_xuemeipei",
            name: "雪原寒梅佩",
            from: "方思明",
            desc: "一枚以北疆白玉雕就的红梅玉佩，边缘打磨得极光滑，背面极轻地刻着一个“安”字。"
          },
          failKeepsake: {
            id: "ks_xuemeipei",
            name: "雪原寒梅佩",
            from: "方思明",
            desc: "你微醺认输时，方思明亲手替你系在腰间的暖玉梅佩，带着雪夜梅香与他的体温。"
          },
          next: "s1_fsm_win",
          failNext: "s1_fsm_drunk"
        }
      },
      s1_fsm_win: {
        location: "北疆 · 寒梅雪亭",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "耳尖微红" }],
        setVars: { s1_fang_done: true },
        text: "第三只空碗“砰”地扣在石桌上，连向来千杯不醉的方思明都微微挑眉，眸底泛起一丝惊叹与柔和笑意。他取出素帕层层打开，将那枚雕着折枝红梅的【雪原寒梅佩】系在你腰间。\n\n“好酒量……我服输。”他低声道，“当年御七星一战，我总觉得欠天下、欠义父、也欠你一个交代。如今只盼这枚玉佩伴着你，往后每一场风雪，都有人替你挡在前面。去吧，待会儿我也会去小镇找你。”",
        next: "s1_hub"
      },
      s1_fsm_drunk: {
        location: "北疆 · 雪亭微醺",
        bg: "bamboo_night",
        mood: "snow",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "温柔" }],
        affinity: { fangsiming: 3 },
        setVars: { s1_fang_done: true },
        text: "北疆烈酒后劲上来得快，你脸颊浮起两团绯红，脚步微微一晃。方思明眼疾手快伸臂稳稳扶住你，素来冷峻的脸上满是无奈与藏不住的宠溺。\n\n“喝不过还硬撑，真是个小傻瓜。”他解下自己带着松雪气息的大氅披在你肩上，又将温热的【雪原寒梅佩】仔细系好，从怀里摸出一颗酸甜冰梅塞进你嘴里，“含着醒酒。往后想喝酒，只准在我面前喝——别让旁人占了便宜。去吧，我在小镇等你。”",
        next: "s1_hub"
      },

      /* ===== 路线 C：沐夜、姚倦、白水芝 · 关中雾铃 ===== */
      s1_my_1: {
        location: "关中 · 夜雾古道",
        bg: "anxiang_ripple",
        bgm: "dengtianlu",
        mood: "rain",
        speaker: "muye",
        characters: [
          { id: "muye", mood: "温柔" },
          { id: "yaojuan", mood: "戏谑" }
        ],
        sfx: "bell",
        text: "叮铃——叮铃——\n\n浓雾深处，一阵清越熟悉的铃声隔空传来，正是当年在关中地底曾替你挡下百年枯荣真气的“远晶铃”！雾气缓缓散开，清冷沉静的沐夜正提灯而立，而在他身旁，笑面狐狸姚倦正摇着扇子拼命抢镜头。\n\n“小朵少侠可算来啦！”姚倦笑眯眯地抢先一步，“你瞧瞧，沐大人在这儿冻得像块冰雕，硬是不肯先点灯，非说要等你亲手听见铃响才算数呢！”",
        next: "s1_my_2"
      },
      s1_my_2: {
        location: "关中 · 夜雾古道",
        bg: "anxiang_ripple",
        mood: "rain",
        speaker: "muye",
        characters: [
          { id: "muye", mood: "认真" },
          { id: "yaojuan", mood: "含笑" },
          { id: "baishuizhi", mood: "冷艳" }
        ],
        text: "沐夜淡淡瞥了姚倦一眼，并未与他斗嘴，只是向前半步，轻轻晃了晃掌心那枚莹润的远晶铃。铃音清澈，竟把周遭湿冷的雾气震散了几分。\n\n站在石阶旁的白水芝抱着臂冷声补刀：“两个大男人从戌时吵到现在，一个非要送平安铃，一个非要在铃穗里藏赌注红签。小朵，你自个儿决定先理谁吧。”",
        choices: [
          {
            tag: "偏爱沐夜",
            label: "先伸手接住沐夜掌心的远晶铃：“这铃声我认得——沐夜，这次换我来找你了。”",
            affinity: { muye: 3 },
            next: "s1_my_branch_muye"
          },
          {
            tag: "逗趣姚倦",
            label: "笑眼弯弯转向姚倦：“姚师爷往铃穗里藏了什么宝贝？若是不合我心意，今晚可饶不了你！”",
            affinity: { yaojuan: 3, muye: 1 },
            next: "s1_my_branch_yaojuan"
          },
          {
            tag: "雨露均沾",
            label: "“小孩才做选择！沐夜的铃、姚倦的红签、水芝姐的安神囊，今夜我全都要！”",
            affinity: { muye: 2, yaojuan: 2, baishuizhi: 2 },
            next: "s1_my_branch_all"
          }
        ]
      },
      s1_my_branch_muye: {
        location: "关中 · 夜雾古道",
        bg: "anxiang_ripple",
        mood: "lantern",
        speaker: "muye",
        characters: [
          { id: "muye", mood: "心动" },
          { id: "yaojuan", mood: "戏谑" }
        ],
        text: "听见你那句“这次换我来找你”，沐夜微凉的指尖轻轻一颤，素来克制沉静的眸中霎时亮起一层极温柔的光。\n\n“……好。”他低声应着，亲手替你将远晶铃系在腕间，动作轻柔得像在安放一件稀世珍宝，“以前在隐窟里，是我瞒着你替你挡灾；往后不再瞒你任何事。你想去哪儿，摇一声铃，我便陪你去哪儿。”\n\n一旁的姚倦夸张地捂住胸口：“哎哟哟，酸死我啦，水芝姑娘快给我来颗解毒丸！”",
        next: "s1_my_end"
      },
      s1_my_branch_yaojuan: {
        location: "关中 · 夜雾古道",
        bg: "anxiang_ripple",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [
          { id: "yaojuan", mood: "得意" },
          { id: "muye", mood: "含笑" }
        ],
        text: "姚倦顿时眉飞色舞，“啪”地合拢折扇，凑近半步低声笑道：“还是小朵少侠懂行！别人求我姚倦一张红签要花千金，我给你的这张，写着‘关中、洛镇、金陵任意酒楼终身记我账上’——怎么样，是不是比那块闷葫芦的铃铛实用多了？”\n\n沐夜在一旁不疾不徐地把远晶铃放进你另一只手，温声笑道：“账单可以记他的，平安我来护。”两人一唱一和，反倒逗得你笑出声来。",
        next: "s1_my_end"
      },
      s1_my_branch_all: {
        location: "关中 · 夜雾古道",
        bg: "anxiang_ripple",
        mood: "lantern",
        speaker: "baishuizhi",
        characters: [
          { id: "muye", mood: "含笑" },
          { id: "yaojuan", mood: "欢喜" },
          { id: "baishuizhi", mood: "温柔" }
        ],
        text: "白水芝唇角微勾，难得露出一抹极淡却真切的笑意，将一只淡青药囊抛进你怀里：“这才像闯荡江湖的小朵少侠。我惯用蛊毒，这香囊里却只放南疆清心草药——不苦。”\n\n姚倦大笑着把红签塞来，沐夜则含笑替你系紧远晶铃的丝绦：“既然小朵少侠全数笑纳，那咱们三人今夜便一起为你护航。”",
        next: "s1_my_end"
      },
      s1_my_end: {
        location: "关中 · 雾散药香",
        bg: "anxiang_ripple",
        mood: "lantern",
        speaker: "yinbuku",
        characters: [
          { id: "yinbuku", mood: "温柔" },
          { id: "muye", mood: "含笑" }
        ],
        affinity: { yinbuku: 2 },
        keepsake: {
          id: "ks_yuanjingling",
          name: "同频远晶铃",
          from: "沐夜 & 姚倦",
          desc: "一对隔雾同频的温润晶铃，铃穗下还悄悄拴着姚倦的一张“终身免单红签”。"
        },
        setVars: { s1_muye_done: true },
        text: "铃声清越一震，浓雾如潮水般退去。路旁药香袅袅，一位身形停留在少女模样、眼神从容坚毅的女子正提着药篮笑望过来——竟是太阴百草楼主、你素日敬重的不苦师叔！\n\n“小朵少侠，关中雾寒，莫要着凉。”她分明忍着玄阴蛊的蚀骨旧痛，却依然笑得云淡风轻，往你袖里塞了一包油纸包着的琥珀糖块，“我放了三倍百花蜜熬的‘不苦药糖’，一点都不苦。快回无剑小镇吧，大伙儿都在等你呢。”",
        next: "s1_hub"
      },

      /* ===== 终章汇合与生辰惊喜揭晓 ===== */
      s1_finale_1: {
        location: "无剑小镇 · 暮色茶馆",
        bg: "jinling_maple",
        bgm: "qianzhandeng",
        mood: "lantern",
        speaker: "suzhenxue",
        characters: [
          { id: "suzhenxue", mood: "温柔" },
          { id: "storyteller", mood: "欢喜" },
          { id: "ningning", mood: "欢喜" }
        ],
        text: "当你带着【踏月长明灯】、【雪原寒梅佩】与【同频远晶铃】重新跨进无剑小镇木门时，青石板路已挂满绵延数里的红灯笼！宁宁举着窗花欢呼迎上来，温婉的苏枕雪也正立在灯下，案上铺着一盏亲手扎好竹骨的素白孔明灯。\n\n“就像当年在洛镇一样，竹骨烘稳了，松脂也备好了。”苏枕雪递来四支彩墨笔，微笑道，“只是这盏生辰灯须按规矩上色——灯檐点鎏金、灯身染朱砂、花腰涂梅粉、流穗绘月青，四区尽满方可落款放飞！”",
        minigame: {
          type: "inkCanvas",
          mode: "lantern",
          tag: "卷一终幕 · 彩绘天灯",
          title: "分色绘灯 · 补全《少侠生辰卷》",
          host: "suzhenxue",
          introLine: "请选对画笔颜色，将灯檐(鎏金)、灯身(朱砂)、花腰(梅粉)、流穗(月青)四处填满即可落款！",
          cta: "绘天灯",
          rewardAffinity: { suzhenxue: 2 },
          next: "s1_finale_2",
          failNext: "s1_finale_alt"
        }
      },
      s1_finale_alt: {
        location: "无剑小镇 · 众人合绘",
        bg: "jinling_maple",
        bgm: "qianzhandeng",
        mood: "festive",
        speaker: "suzhenxue",
        characters: [
          { id: "suzhenxue", mood: "温柔" },
          { id: "qingya", mood: "含笑" }
        ],
        text: "你放下画笔笑叹着说配色太费眼力，苏枕雪却温柔一笑接过笔杆：“无妨，今日你是寿星，哪能让你累着？”清崖亦顺手沾了朱砂，一左一右替你把灯身与流穗补得流光溢彩，宁宁踮脚盖上那枚鲜红的“朵”字小印！\n\n“好啦，合力而成的生辰天灯，才更有烟火气！”众人一同点燃松脂，送灯入云。",
        next: "s1_finale_2"
      },
      s1_finale_2: {
        location: "无剑小镇 → 金陵千盏灯海",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "festive",
        fireworks: true,
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "温柔" },
          { id: "fangsiming", mood: "含笑" },
          { id: "muye", mood: "欢喜" }
        ],
        text: "笔锋落下的刹那，画纸上的金墨骤然化作千万点流萤冲天而起！\n\n刹那间，无剑小镇的青瓦与金陵城头的灯海在夜空里奇妙重逢，第一簇绚烂烟花轰然绽放！清崖折扇一展，方思明端着暖酒，沐夜轻晃晶铃，姚倦与白水芝笑吟吟自灯火深处步来，齐声举杯——\n\n“小朵少侠，生辰快乐！”\n\n原来书卷从未真的残缺，那张空白页，不过是这群陪你闯过刀光剑影的江湖故人，替你偷偷留白的生辰惊喜：“当年你推开木门，想要一把剑去闯山河；今夜山河万里，都来赴你的生辰之约。”",
        next: "s1_finale_whisper"
      },
      s1_finale_whisper: {
        location: "金陵灯海 · 烟花之下",
        bg: "jinling_stars",
        mood: "festive",
        speakerLabel: "星灯私语",
        text: "漫天烟火映亮每个人的眉眼，喧嚣热闹之中，几道温柔的目光正悄然落在你身上。在放飞今晚最后一盏生辰星灯之前，你想先走到谁身旁，听他低声说一句只属于你的悄悄话？",
        choices: [
          {
            tag: "心动私语 · 清崖",
            label: "走向飞檐下含笑摇扇的清崖",
            affinity: { qingya: 2 },
            next: "s1_end_qy"
          },
          {
            tag: "心动私语 · 方思明",
            label: "走向安静守在灯影旁、手里还替你温着茶的方思明",
            affinity: { fangsiming: 1 },
            next: "s1_end_fsm"
          },
          {
            tag: "心动私语 · 沐夜",
            label: "走向腕间远晶铃微微发亮的沐夜",
            affinity: { muye: 3 },
            next: "s1_end_my"
          },
          {
            tag: "心动私语 · 姚倦",
            label: "走向冲你挤眉弄眼、藏着压轴礼物的姚倦",
            affinity: { yaojuan: 3 },
            next: "s1_end_yj"
          }
        ]
      },
      s1_end_qy: {
        location: "金陵灯海 · 烟花之下",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "温柔" }],
        text: "清崖微微俯身，借着烟花绽放的轰鸣，用只有你听得见的清朗嗓音笑道：“当年我在茶馆听人说，有个小姑娘推开小镇木门想要一把剑。如今剑在手里，江湖在脚下，连我都成了你的裙下之臣——小朵少侠，新的一岁，继续恣意骄傲地往前走吧，我永远在你转身可见的地方。”",
        next: "s1_ending"
      },
      s1_end_fsm: {
        location: "金陵灯海 · 烟花之下",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "温柔" }],
        text: "方思明低头替你把微散的大氅系带重新系好，指节修长而稳当。烟火光影掠过他清冷的眉骨，柔和得不可思议：“我不会说清崖那种漂亮话。但我答应你——往后每一年你过生辰，只要你在，不论我在北疆还是天涯海角，我都会赶来。小朵，生辰快乐。”",
        next: "s1_ending"
      },
      s1_end_my: {
        location: "金陵灯海 · 烟花之下",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "muye",
        characters: [{ id: "muye", mood: "温柔" }],
        text: "沐夜轻轻抬手，让自己的远晶铃与你腕间那枚轻碰了一下，发出一声清越余韵：“这世上所有漫长黑夜，我都替你走过了。从今夜起，小朵少侠的每一岁，只需盛满星灯、花香和好梦。生辰喜乐，岁岁平安。”",
        next: "s1_ending"
      },
      s1_end_yj: {
        location: "金陵灯海 · 烟花之下",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "含笑" }],
        text: "姚倦笑眯眯地递来一串晶莹剔透的糖山楂，眼底难得褪去所有算计，只剩满满的宠溺：“旁人祝你侠名远扬，我偏祝小朵少侠永远有糖吃、有人宠、有钱花、遇见的每个局都是开心局！生辰大喜，我的小寿星。”",
        next: "s1_ending"
      },
      s1_ending: {
        ending: true,
        bg: "jinling_stars",
        lead: "当年你从没有剑的小镇出发，一袭{{sect}}衣袂闯过山河万里；今夜灯火连天，故人齐聚，只为对独一无二的小朵少侠说一声：生辰快乐，愿你永远明媚自由！"
      }
    }
  };

  window.JH.STORIES.push(story1);
})();
