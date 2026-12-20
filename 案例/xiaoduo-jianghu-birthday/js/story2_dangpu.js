(function () {
  window.JH = window.JH || {};
  window.JH.STORIES = window.JH.STORIES || [];

  const story2 = {
    id: "dangpu",
    shortTitle: "天下当铺",
    title: "天下当铺 · 今夜不收银",
    genre: "悬疑机锋",
    duration: "6–9 分钟",
    coverBg: "jinling_maple",
    bgm: "dengtianlu",
    cast: ["mowen", "yaojuan", "baishuizhi", "qingya", "fangsiming", "liangmama", "caijucheng", "zhuwengui"],
    games: ["掷骰局", "江湖谜", "捉墨影", "江湖拳", "彩绘寿糕"],
    summary: "持无名当票闯三阁，赎无价偏爱。",
    startNode: "s2_intro_1",
    nodes: {
      s2_intro_1: {
        location: "锦城 · 十二月市子夜",
        bg: "rain_wine",
        mood: "night",
        speakerLabel: "锦城夜幕",
        text: "更鼓三响，锦城喧嚣一整日的十二月市渐渐归于寂静。街角茶摊早已收了幌子，唯有巷子深处那座朱漆高门的“天下当铺”，今晚竟反常地挑起一盏通红透亮的走马宫灯。\n\n檐角风铃轻颤，一袭星纹青袍的天机楼主莫问正负手立于灯下，指尖夹着一张泛着淡淡檀香的朱砂当票，含笑望向踏夜而来的你。",
        next: "s2_intro_2"
      },
      s2_intro_2: {
        location: "锦城 · 天下当铺门前",
        bg: "rain_wine",
        mood: "lantern",
        speaker: "mowen",
        characters: [
          { id: "mowen", mood: "含笑" },
          { id: "liangmama", mood: "精明" },
          { id: "caijucheng", mood: "傲慢" }
        ],
        sfx: "page",
        text: "正说着，巷口却传来一阵清脆算盘声。竟是随年底商队来锦城对账的金陵点香阁梁妈妈，摇着团扇路过；身后跟着个只着单薄灰布夹衣、神色阴郁却偏要昂着下巴的身影——落魄旧客蔡居诚。\n\n“哎哟，莫楼主也在呀！”梁妈妈笑得眉眼精明，“我趁着岁末来锦城跟姚师爷结笔货账，顺道把点香阁死当库里那件旧袍转契到了天下当铺——蔡大侠，你嘴上说着不要，可赎期只到今夜子时，过了可就真成绝当啦！”\n\n蔡居诚冷哼一声，瞥见你时眼底闪过一丝不甘却强撑体面：“哼……谁稀罕那件破衣裳？我蔡居诚身无长物，剑法照样胜过江湖大半庸才，用不着你这丫头看笑话！”说完他别扭地甩袖先一步踏进偏门。莫问失笑摇头，将朱砂当票递进你掌心：“连金陵的老熟人都被卷进这夜色里，倒是热闹。只是当票上只留了一行字：‘赎期仅限今夜子时，唯小朵少侠亲至可赎。’”",
        next: "s2_moon_courtyard"
      },
      s2_moon_courtyard: {
        location: "天下当铺 · 月下前院",
        bg: "wp_moon_court",
        mood: "night",
        speaker: "mowen",
        text: "莫问带你穿过门后的庭院。临水的古树托着层层灯影，月色从枝叶间漏下来，把曲桥照得像一段尚未展开的素绢。前厅算盘声远远传来，你却先察觉到桥边一盏灯笼换过了新穗，穗尾用极小的字写着一个“朵”。\n\n你刚要细看，莫问已含笑替你拂开垂枝：“当铺的规矩可以慢慢问，桥上的风却凉。先进去，别让掌柜把茶喝冷了。”他说得从容，目光却在那根红穗上停了一瞬，随即若无其事地移开。",
        next: "s2_choose_approach"
      },
      s2_choose_approach: {
        location: "锦城 · 天下当铺门前",
        bg: "rain_wine",
        mood: "lantern",
        speaker: "mowen",
        characters: [{ id: "mowen", mood: "温柔" }],
        text: "莫问微微俯身，嗓音低雅如玉石相击：“更有趣的是，今夜坐镇当铺三层的三位掌柜，全是你再熟悉不过的故人——一楼笑面狐狸姚倦、二楼素衣医者白水芝、三楼抱剑守门的方思明。若要集齐三枚朱印开匣，小朵少侠打算以何种架势入局？”",
        choices: [
          {
            tag: "舌灿莲花",
            label: "“论嘴上机锋，我还没怕过姚倦！今夜我要把他们仨全聊得服服帖帖。”",
            setVars: { style: "舌灿莲花" },
            affinity: { mowen: 1, yaojuan: 1 },
            next: "s2_enter_f1"
          },
          {
            tag: "明察秋毫",
            label: "“他们仨凑到一处准没安好心——我倒要一层一层把破绽全看穿！”",
            setVars: { style: "明察秋毫" },
            affinity: { mowen: 2 },
            next: "s2_enter_f1"
          },
          {
            tag: "以撩破局",
            label: "“既然都是熟人，那我便专挑他们的软肋逗一逗，看看谁最先破功！”",
            setVars: { style: "撩人于无形" },
            affinity: { mowen: 2, fangsiming: 1 },
            next: "s2_enter_f1"
          }
        ]
      },
      s2_enter_f1: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        bgm: "miaohui",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "戏谑" }],
        text: "莫问含笑替你推开雕花木门，自己则优雅退后半步：“我在楼外替你观星望风——祝小朵少侠旗开得胜。”\n\n刚踏入一层前厅，便见柜台后的红木太师椅上，姚倦正翘着二郎腿拨弄一只紫檀算盘。见你进来，他“哗”地抖开折扇，眼尾一挑，笑得像只偷到鸡的红狐狸：\n\n“哟！贵客临门！小朵少侠要赎秘库宝贝？规矩你懂的——死当活赎，一万两黄金，概不赊账！”",
        next: "s2_f1_banter"
      },
      s2_f1_banter: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "含笑" }],
        text: "他故意把算盘珠子拨得噼啪作响，一双桃花眼却直勾勾盯着你瞧，显然等着看你跳脚。你扫了一眼柜台上明明写着“今夜不收银”却被他用茶碗压住的木牌，心中瞬间有了主意：",
        choices: [
          {
            tag: "揭穿破绽",
            label: "一把端起他的茶碗，指着木牌笑道：“姚师爷，牌子上明明白白写着‘今夜不收银’，你想私吞我的私房钱？”",
            affinity: { yaojuan: 2 },
            next: "s2_f1_react_a"
          },
          {
            tag: "反撩狐狸",
            label: "倾身撑在柜台上冲他眨眼：“一万两没有，要不我把姚师爷连人带扇子一并当在这里抵债，如何？”",
            affinity: { yaojuan: 3 },
            next: "s2_f1_react_b"
          },
          {
            tag: "豪爽接招",
            label: "“少拿算盘唬我！有本事掏出骰盅，咱们三局两胜，赢了盖印，输了请你吃十碗锦城担担面！”",
            affinity: { yaojuan: 2 },
            next: "s2_f1_react_c"
          }
        ]
      },
      s2_f1_react_a: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "戏谑" }],
        text: "姚倦哈哈大笑，干脆把算盘往旁边一推，掌心一翻变出一只漆金骰盅：“不愧是{{style}}的小朵少侠，这都被你一眼抓包！既然银子免了，那就拿运气来抵——陪我掷三局骰子，赢了我，头一枚朱印双手奉上！”",
        next: "s2_f1_dice"
      },
      s2_f1_react_b: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "耳尖微红" }],
        text: "你骤然凑近，向来游刃有余的笑面狐狸竟被撩得折扇一歪，耳根悄悄透出一点红意，连忙轻咳一声往后靠了半寸，眸光却亮得惊人：\n\n“小朵少侠可别乱开这种玩笑……我这人经不住逗，万一真把自己打包抵给你，你可别嫌我粘人。行行行，银子不要了，陪我掷三局骰子解解闷，赢了我立刻盖印放行！”",
        next: "s2_f1_dice"
      },
      s2_f1_react_c: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "欢喜" }],
        text: "姚倦拍案叫绝：“痛快！我就爱跟小朵少侠这样爽利的人打交道！不过担担面可得加双份红油——来吧，骰盅在此，让本师爷见识见识你今晚的寿星鸿运！”",
        next: "s2_f1_dice"
      },
      s2_f1_dice: {
        location: "天下当铺 · 紫檀骰局",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "含笑" }],
        text: "漆金骰盅“笃”地落在柜台上。姚倦支着下巴笑吟吟望着你：“三局两胜，规则简单得很——不过偷偷提醒你一句，若是对着我眨眼讨彩头，我手一软，说不定就给你摇出个最小点哦。”",
        minigame: {
          type: "diceDuel",
          tag: "卷二游艺 · 其一",
          title: "天下当铺 · 与姚倦掷骰对赌",
          host: "yaojuan",
          introLine: "来吧小朵少侠，看看是我的千术高，还是你的福星运更旺！",
          cta: "掷骰局",
          rewardAffinity: { yaojuan: 2 },
          rewardKeepsake: {
            id: "ks_huyingyin",
            name: "狐影朱印当票",
            from: "姚倦",
            desc: "姚倦愿赌服输盖下的第一枚朱印，印边还歪歪扭扭多画了一只笑眯眯的小狐狸。"
          },
          failKeepsake: {
            id: "ks_huyingyin",
            name: "狐影欠条朱印",
            from: "姚倦",
            desc: "你惜败骰局后，姚倦趁机哄你画押“明年再逛十二月市”换来的狐狸朱印。"
          },
          next: "s2_f1_clear",
          failNext: "s2_f1_lose"
        }
      },
      s2_f1_lose: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "得意" }],
        affinity: { yaojuan: 2 },
        text: "姚倦得意地摇了摇折扇，桃花眼笑得弯成了月牙：“哎呀，承让承让！全锦城能赢我姚倦的人本来就屈指可数——不过今夜你是寿星，我哪舍得卡你的印？”\n\n他提笔飞快写了一张红笺推过来，狡黠眨眼：“拿这张‘明年今夜必须再陪姚师爷逛一遍十二月市’的欠条抵债，我就给你盖第一枚朱印！盖好了——快上楼吧，二楼那位可比我严厉多啦！”",
        next: "s2_f2_1"
      },
      s2_f1_clear: {
        location: "天下当铺 · 一层账房前厅",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "温柔" }],
        text: "“啪！”一声清脆印响，第一枚殷红朱印稳稳落在你的当票上。姚倦收起骰盅，难得正色朝你弯了弯眼：\n\n“小朵，二楼的白水芝姑娘可没我这么好说话，三楼那位冷面煞神更不好糊弄——不过你放心，他们啊，嘴上硬着呢，心里其实都盼着你早点上楼。去吧，我在楼下替你守着酒坛子！”",
        next: "s2_f2_1"
      },

      /* ===== 第二层：白水芝的药香秘阁 + 清崖助阵打地鼠 ===== */
      s2_f2_1: {
        location: "天下当铺 · 二层药香秘阁",
        bg: "lotus",
        bgm: "jiangnan_night",
        mood: "night",
        speaker: "baishuizhi",
        characters: [{ id: "baishuizhi", mood: "冷艳" }],
        text: "沿着吱呀作响的雕花木梯登上二层，一股清苦却令人心神安宁的草药香气扑面而来。素衣绝尘的白水芝正立在博古架前，桌面摆着三只青瓷药瓶与一张被朱笔涂改过的旧药契。\n\n她抬眸看你，声音清冷如玉：“姚倦放你上来了？那只狐狸向来没原则。不过到我这儿，想盖第二枚印，得先答对一道题。”",
        next: "s2_f2_riddle"
      },
      s2_f2_riddle: {
        location: "天下当铺 · 二层药香秘阁",
        bg: "lotus",
        mood: "night",
        speaker: "baishuizhi",
        characters: [{ id: "baishuizhi", mood: "认真" }],
        text: "白水芝修长指尖依次点过三只青瓷瓶：“这三瓶药里，一瓶是关中传闻的烈药，一瓶是甜腻的桂花蜜露，一瓶是我专为今夜调的‘长乐安神汤’。旧契上留了一句谜语——‘苦尽甘来非蜜糖，清风入枕梦无霜，赠与夜行人不老方’。小朵，哪一瓶才是真正要留给你的？”",
        choices: [
          {
            tag: "细腻推敲",
            label: "“‘苦尽甘来’又‘梦无霜’，定是你亲手调的那瓶【长乐安神汤】——水芝姐，你其实在叮嘱我别太劳累吧？”",
            affinity: { baishuizhi: 3 },
            next: "s2_f2_right"
          },
          {
            tag: "嘴甜哄她",
            label: "“桂花蜜露甜，可安神汤最见心意。水芝姐表面冷冷的，其实最护短，我选【长乐安神汤】！”",
            affinity: { baishuizhi: 3 },
            next: "s2_f2_right"
          },
          {
            tag: "好奇试探",
            label: "“我先闻闻桂花蜜露——哎呀，里面混了安神草的香气！你把两瓶的心意合在一处了吧？”",
            affinity: { baishuizhi: 2 },
            next: "s2_f2_right"
          }
        ]
      },
      s2_f2_right: {
        location: "天下当铺 · 毒雾暗袭",
        bg: "lotus",
        mood: "night",
        sfx: "back",
        speaker: "zhuwengui",
        characters: [
          { id: "zhuwengui", mood: "阴鸷" },
          { id: "baishuizhi", mood: "冷艳" }
        ],
        text: "白水芝眼底寒意顷刻消散，正要盖下第二枚朱印，窗棂外骤然涌入一缕幽紫寒雾！一道嘶哑阴冷的传音裹着毒蛛丝线直逼秘阁——竟是万圣阁“毒皇”朱文圭遣来的缚影暗探！\n\n“桀桀……万圣阁岂容白水芝你私藏异宝？今夜子时，把天下当铺秘库钥匙交出来，否则整座阁楼皆成毒窟！”\n\n白水芝神色骤冷，甩袖撒出一把避毒金粉护住你：“朱文圭这疯子，连我给小朵留生辰印都要掺一脚！小朵，那毒雾上刻着两道江湖旧事暗锁，你速速答出谜底破开阵眼，我来替你压住毒蛛！”",
        minigame: {
          type: "storyRiddle",
          title: "破毒解谜 · 识破万圣阁暗锁",
          host: "baishuizhi",
          riddleIds: ["zibuyu", "dianxiangge"],
          introLine: "结合江湖旧事填出谜底，破开朱文圭的毒雾暗锁！若三次未中，可点「揭晓」看答案。",
          cta: "破暗谜",
          rewardAffinity: { baishuizhi: 2 },
          next: "s2_f2_riddle_win",
          failNext: "s2_f2_riddle_reveal"
        }
      },
      s2_f2_riddle_win: {
        location: "天下当铺 · 二层药香秘阁",
        bg: "lotus",
        mood: "lantern",
        speaker: "baishuizhi",
        characters: [{ id: "baishuizhi", mood: "温柔" }],
        text: "你句句命中要害，两道暗锁应声碎裂，幽紫毒雾瞬间被白水芝的金粉荡清！白水芝唇角微勾：“果然没看错你，连朱文圭当年旧案都记得一清二楚。”\n\n话音未落，几只漏网的漆黑“缚影墨傀”竟蹿上博古架，直扑你手里的朱砂当票！",
        next: "s2_f2_qingya_arrive"
      },
      s2_f2_riddle_reveal: {
        location: "天下当铺 · 二层药香秘阁",
        bg: "lotus",
        mood: "lantern",
        speaker: "baishuizhi",
        characters: [{ id: "baishuizhi", mood: "含笑" }],
        text: "白水芝轻轻替你点破谜底，素手一震便将幽紫毒雾逼退窗外：“记不住那些晦气旧事反倒是福气，往后这些脏东西有我替你挡着。”\n\n可话音刚落，几只漏网的“缚影墨傀”仍不死心地顺着药柜蹿了出来，直奔你手中的当票！",
        next: "s2_f2_qingya_arrive"
      },
      s2_f2_qingya_arrive: {
        location: "天下当铺 · 二层药香秘阁",
        bg: "lotus",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "含笑" },
          { id: "baishuizhi", mood: "冷艳" }
        ],
        text: "说时迟那时快，一道潇洒青影自月光里翻窗而入，折扇轻挥便拍飞了领头的缚影傀儡！清崖稳稳落在你身侧，回头对你眨眼一笑：\n\n“朱文圭手下那群不长眼的傀儡，也敢扰小朵少侠的兴致？来，咱俩联手把这十只捣蛋影傀全按回去——小心别误敲了桌角那盏生辰红灯！”",
        minigame: {
          type: "whackMischief",
          tag: "卷二游艺 · 其三",
          title: "秘阁镇影 · 击退朱文圭缚影傀",
          host: "qingya",
          goal: 10,
          timeLimit: 22,
          targets: [
            { emoji: "🕷️", label: "毒蛛影" },
            { emoji: "🐾", label: "缚影傀" },
            { emoji: "📜", label: "暗毒契" },
            { emoji: "💨", label: "黑雾偶" }
          ],
          decoy: { emoji: "🏮", label: "生辰红灯(别敲!)" },
          introLine: "二十二秒内拦下十只缚影傀！注意敲坏红灯笼会扣分哦。",
          cta: "镇缚影",
          rewardAffinity: { qingya: 2, baishuizhi: 1 },
          rewardKeepsake: {
            id: "ks_suxueyin",
            name: "素雪安神玉印",
            from: "白水芝 & 清崖",
            desc: "盖满淡淡草药清香的第二枚朱印，清崖还在背面偷偷添了一行小诗。"
          },
          failKeepsake: {
            id: "ks_suxueyin",
            name: "素雪护身玉印",
            from: "白水芝 & 清崖",
            desc: "清崖替你兜底击退余寇后，与白水芝共同盖下的第二枚朱印。"
          },
          next: "s2_f2_clear",
          failNext: "s2_f2_fail"
        }
      },
      s2_f2_fail: {
        location: "天下当铺 · 二层楼梯口",
        bg: "lotus",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "温柔" },
          { id: "baishuizhi", mood: "含笑" }
        ],
        affinity: { qingya: 2 },
        text: "一只狡猾的缚影傀差点扑到你眼前，清崖长臂一揽将你护进怀侧，折扇凌空画弧，刹那间漫天青风便把残余墨影震得烟消云散！\n\n“哎呀，没拦全也无妨——这不还有我在么？”清崖低头替你掸去肩头灰尘，眸光笑意融融。白水芝利落盖下第二枚朱印：“三楼那位怕是早听见动静急坏了，快上去吧。”",
        next: "s2_cai_1"
      },
      s2_f2_clear: {
        location: "天下当铺 · 二层楼梯口",
        bg: "lotus",
        mood: "lantern",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "温柔" }],
        text: "捣蛋的墨影一扫而空，白水芝利落盖下第二枚朱印。清崖替你轻轻理了理方才折腾微乱的袖口，俯身在你耳畔压低声音笑道：\n\n“小朵少侠身手越来越漂亮了。三楼那位正抱着剑装严肃呢，其实他半个时辰前就在屋顶偷看你走到哪一层了——待会儿上去了，别怕他板着脸，尽管逗他！”",
        next: "s2_cai_1"
      },

      /* ===== 楼梯间：蔡居诚的旧道袍（专属戏） ===== */
      s2_cai_1: {
        location: "天下当铺 · 二三层楼梯间",
        bg: "jinling_maple",
        bgm: "qingchengshan",
        mood: "lantern",
        speaker: "caijucheng",
        characters: [{ id: "caijucheng", mood: "别扭" }],
        text: "拾级而上的转角偏柜旁，梁妈妈正收起契纸准备下楼，柜台里叠着一件洗得极干净、却磨去了武当云纹徽记的旧青袍。蔡居诚只着一身单薄灰布夹衣站在风口里，手指攥着半吊铜钱，脸色铁青却死咬着牙不肯低头。\n\n梁妈妈摇着团扇笑道：“哟，小朵少侠来得正好！这件旧袍是他早年落魄时押在点香阁的，今天他嘴上说着不要，一路跟来锦城不还是想赎回去？偏巧当铺今晚规矩是‘只验旧情、不收银钱’，这不卡住了么？”\n\n蔡居诚耳根瞬间烧红，硬邦邦地把铜钱塞回袖里：“谁说我要穿它了？我只是……嫌它留在外头碍眼，想拿回去烧了罢了！用不着你这丫头多看一眼。”",
        next: "s2_cai_2"
      },
      s2_cai_2: {
        location: "天下当铺 · 二三层楼梯间",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "caijucheng",
        characters: [{ id: "caijucheng", mood: "傲慢" }],
        text: "风从楼窗灌进来，他下意识拢了拢单薄的中衣，却仍死死端着那副不肯服软的架子。梁妈妈把玉算盘一收，笑眯眯等着看戏。\n\n你望着这张嘴硬到发僵的脸——分明冷得指尖泛白，偏要说半句软话都算输。该如何替他解这个围？",
        choices: [
          {
            tag: "当我面赎袍",
            label: "“梁妈妈，这笔账记我头上，旧袍这就还他——故人旧袍总该回到自己手里，总不能冻死在我生辰夜。”",
            affinity: { caijucheng: 3 },
            next: "s2_cai_react"
          },
          {
            tag: "激将护短",
            label: "“武当第一人冻成这样，传出去可丢面子。这袍我替你赎了，就当你欠我一个人情。”",
            affinity: { caijucheng: 3 },
            next: "s2_cai_react"
          },
          {
            tag: "默默披衣",
            label: "什么也不说，解下自己的外袍披在他肩上，转头对梁妈妈点头：“账，我来结。”",
            affinity: { caijucheng: 3 },
            next: "s2_cai_react"
          }
        ]
      },
      s2_cai_react: {
        location: "天下当铺 · 二三层楼梯间",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "caijucheng",
        characters: [{ id: "caijucheng", mood: "别扭" }],
        setVars: { s2_cai_done: true },
        text: "梁妈妈爽快收了人情账，笑吟吟把那件洗得发白的旧青袍递进蔡居诚怀里，摆摆手下楼找姚倦喝茶去了。蔡居诚低头捧着那件被洗得发白的旧衣，指节攥得微微发白，好半晌才闷声别过头去：\n\n“……我可没求你可怜我。只是今夜是你生辰，我不便当场甩脸子罢了。”他喉结微动，声音低得几乎被风吹散，耳尖却红了个透，“这笔人情我蔡居诚记下了——上楼去吧，上面那个臭小子等得不耐烦了。”\n\n说完他抱着旧袍转身隐入楼梯暗影，临走前却悄悄把身侧那扇透风的木窗替你掩严实了半寸。",
        next: "s2_f3_1"
      },

      /* ===== 第三层：方思明的顶楼星台 ===== */
      s2_f3_1: {
        location: "天下当铺 · 三层顶楼星台",
        bg: "jinling_stars",
        bgm: "qixi",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "冷峻" }],
        text: "推开三楼雕栏，整片锦城璀璨夜空豁然展开。月华正中，一张红木长案上静静放着一只贴满金封的朱漆锦匣，而方思明正抱剑立于锦匣之前，黑衣猎猎，神情冷峭得宛若绝壁孤松。\n\n听见你登楼的动静，他垂眸看来，薄唇轻启：“两枚朱印这么快就拿齐了？姚倦和清崖果然靠不住，放水放得毫无遮掩。”",
        next: "s2_f3_2"
      },
      s2_f3_2: {
        location: "天下当铺 · 三层顶楼星台",
        bg: "jinling_stars",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "认真" }],
        text: "他指节轻轻叩在剑柄上，步履沉稳地向你走近一步。星光落在他深邃的眼睫下，隐约藏着几分极难察觉的紧张与温柔：“想从我手里拿第三枚印，打开这只锦匣——可没那么容易。小朵，你打算怎么过我这一关？”",
        choices: [
          {
            tag: "直球拆台",
            label: "“清崖刚告诉我，你半个时辰前就在檐边偷看我上楼啦！方思明，你其实巴不得早点把匣子给我吧？”",
            affinity: { fangsiming: 3 },
            next: "s2_f3_react_a"
          },
          {
            tag: "温柔相邀",
            label: "“今夜星色这么好，我不想跟你动刀剑。不如咱们用江湖猜拳定胜负，赢了你给我盖印，好不好？”",
            affinity: { fangsiming: 3 },
            next: "s2_f3_react_b"
          },
          {
            tag: "俏皮挑衅",
            label: "“方大侠这么护着锦匣，莫非里面藏着你写给我的情诗？来过三招，看我赢给你看！”",
            affinity: { fangsiming: 3 },
            next: "s2_f3_react_c"
          }
        ]
      },
      s2_f3_react_a: {
        location: "天下当铺 · 三层顶楼星台",
        bg: "jinling_stars",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "耳尖微红" }],
        text: "方思明眸光一凛，恨不得现在就下去找清崖算账，耳尖却不受控制地红透了，嘴上依旧死鸭子嘴硬：“……我只是在确认阁楼有没有外人靠近！少听清崖胡说八道。既是比试，刀剑无眼伤着你不好——便依江湖规矩，以【剑气、掌风、折扇】猜拳过三招！”",
        next: "s2_f3_rps"
      },
      s2_f3_react_b: {
        location: "天下当铺 · 三层顶楼星台",
        bg: "jinling_stars",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "温柔" }],
        text: "听见你软语相商，方思明紧绷的肩线悄然松弛下来，眼底浮现一丝极浅的纵容笑意：“……好。不拔剑，陪你玩三局猜拳。不过我可提前说好，你得看仔细我的起手式。”",
        next: "s2_f3_rps"
      },
      s2_f3_react_c: {
        location: "天下当铺 · 三层顶楼星台",
        bg: "jinling_stars",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "别扭" }],
        text: "“……谁写那种酸腐东西。”方思明呼吸微微一乱，眼睫垂下避开你促狭的视线，声音却莫名软了几分，“想知道匣子里是什么，就先赢过我这三招猜拳再说。”",
        next: "s2_f3_rps"
      },
      s2_f3_rps: {
        location: "天下当铺 · 星台过招",
        bg: "jinling_stars",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "认真" }],
        text: "星风掠过栏杆，方思明抬手起势。你忽然发现，这位冷面大侠虽然极力绷着脸，每次出招前的指尖微动作却老实得可爱——",
        minigame: {
          type: "fingerGuess",
          tag: "卷二游艺 · 其三",
          title: "星台三招 · 与方思明江湖猜拳",
          host: "fangsiming",
          introLine: "剑气破折扇，折扇御掌风，掌风化剑气。看准我的起手势，出招吧，小朵。",
          cta: "江湖拳",
          rewardAffinity: { fangsiming: 2 },
          rewardKeepsake: {
            id: "ks_hanrenyin",
            name: "寒刃朱砂金印",
            from: "方思明",
            desc: "方思明亲手盖下的第三枚朱印，印泥里掺了极细的鎏金粉，在夜色下微微闪烁。"
          },
          failKeepsake: {
            id: "ks_hanrenyin",
            name: "寒刃偏爱金印",
            from: "方思明",
            desc: "方思明难得赢你半招后，仍主动盖下交予你的鎏金朱印。"
          },
          next: "s2_finale_1",
          failNext: "s2_f3_lose"
        }
      },
      s2_f3_lose: {
        location: "天下当铺 · 三层顶楼星台",
        bg: "jinling_stars",
        mood: "star",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "温柔" }],
        affinity: { fangsiming: 2 },
        text: "三招落定，方思明凭一记虚招险胜半筹。他垂眸看着你微鼓的脸颊，冷峻眉眼竟罕见地漾开一抹极浅的笑意，旋即抬手利落盖下第三枚鎏金朱印，将红木锦匣推到你面前。\n\n“赢你一回便够了——这匣子本就是为你备的，岂有扣下的道理？快打开看看吧，小朵。”",
        next: "s2_finale_1"
      },

      /* ===== 终章揭晓：无价当票 ===== */
      s2_finale_1: {
        location: "天下当铺 · 秘库开匣",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "festive",
        sfx: "big_confirm",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "温柔" }],
        text: "三枚朱印齐齐盖上当票，方思明侧身让开一步，亲自替你掀开了红木锦匣的金封。\n\n匣盖开启的刹那，并没有想象中的稀世金银或武林秘籍——里面静静躺着一张足有两尺长的洒金大红当票，上面密密麻麻盖满了全江湖故人的私印！",
        next: "s2_finale_2"
      },
      s2_finale_2: {
        location: "天下当铺 · 满城灯火",
        bg: "jinling_stars",
        mood: "festive",
        fireworks: true,
        speaker: "mowen",
        characters: [
          { id: "mowen", mood: "含笑" },
          { id: "yaojuan", mood: "欢喜" },
          { id: "qingya", mood: "温柔" }
        ],
        text: "你展开那张洒金红票，只见上面工工整整写着：\n\n【典当物】：全江湖故人偷藏了一整年的偏爱、惦念，与今夜整片锦城烟火。\n【赎金】：分文不取，只须小朵少侠许下一个新岁心愿，笑纳这满堂祝福。\n\n话音未落，星台四周的屏风轰然撤开！莫问手持星灯，姚倦捧着长寿面，清崖挑着红灯笼，白水芝端着温好的蜜茶，与身旁的方思明齐齐含笑望来——就连不远处的廊柱阴影旁，已换回那件整洁旧青袍的蔡居诚也抱臂靠在栏边，默默抬了抬下巴：\n\n“天下当铺今夜不收银，只贺小朵少侠——生辰快乐！”",
        next: "s2_finale_pick"
      },
      s2_finale_pick: {
        location: "天下当铺 · 顶楼庆生宴",
        bg: "jinling_stars",
        mood: "festive",
        speakerLabel: "星台贺礼",
        text: "漫天烟花在锦城夜空轰然盛开，桌案上摆满美酒佳肴。大侠们各自藏着一份压轴心意，你想先伸手收下哪一位递来的生辰偏爱？",
        choices: [
          {
            tag: "偏向方思明",
            label: "接过方思明一直藏在袖中、还带着体温的红梅玉簪",
            affinity: { fangsiming: 2 },
            next: "s2_cake"
          },
          {
            tag: "偏向姚倦",
            label: "接过姚倦笑眯眯递来的“终生包场锦城夜市金令牌”",
            affinity: { yaojuan: 2 },
            next: "s2_cake"
          },
          {
            tag: "偏向清崖",
            label: "接过清崖在灯下替你折好的那支鎏金桂花枝",
            affinity: { qingya: 2 },
            next: "s2_cake"
          },
          {
            tag: "偏向蔡居诚",
            label: "走去廊柱阴影旁，把一碗热腾腾的桂花圆子塞进独自站着的蔡居诚手里",
            affinity: { caijucheng: 3 },
            next: "s2_cake"
          }
        ]
      },
      s2_cake: {
        location: "天下当铺 · 顶楼庆生宴",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "liangmama",
        characters: [
          { id: "liangmama", mood: "含笑" },
          { id: "yaojuan", mood: "戏谑" }
        ],
        text: "礼物收进袖里，梁妈妈才拍手唤人抬上食盒。盒盖一揭，一方蒸得雪白松软的寿糕摆在案心，热气还袅袅地冒。\n\n“当铺做的是旧物买卖，今夜偏要添一样新东西。”她把四支彩糖笔搁在糕边，笑吟吟道，“下层刷金、奶霜点梅、上层朱砂、三烛月青——四处点齐了，才许小寿星许愿切糕，这可是老规矩。”姚倦在旁边摇扇起哄：“小朵少侠，我这三局骰子都输给你了，画糕总该赢我一回吧？”",
        minigame: {
          type: "inkCanvas",
          mode: "cake",
          tag: "卷二终幕 · 彩绘寿糕",
          title: "点色寿糕 · 补全小朵生辰糕",
          host: "liangmama",
          introLine: "请按区选对糖色：下层(鎏金)、奶霜(梅粉)、上层(朱砂)、三烛(月青)，四处点满即可切糕许愿！",
          cta: "绘寿糕",
          rewardAffinity: { yaojuan: 1 },
          next: "s2_end_note",
          failNext: "s2_cake_alt"
        }
      },
      s2_cake_alt: {
        location: "天下当铺 · 顶楼庆生宴",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "yaojuan",
        characters: [
          { id: "yaojuan", mood: "戏谑" },
          { id: "liangmama", mood: "含笑" }
        ],
        affinity: { yaojuan: 1 },
        text: "你笑着把糖笔一推，直说这活儿太考手稳。姚倦立刻挽袖接了过去：“行行行，寿星只管坐着收礼。”他三两下替你点了个歪歪扭扭的“寿”字，还理直气壮：“这叫手写体，有性情。”满堂笑声里，梁妈妈已经利落地替你切下了第一块糕。",
        next: "s2_end_note"
      },
      s2_end_note: {
        location: "天下当铺 · 顶楼庆生宴",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "caijucheng",
        characters: [
          { id: "caijucheng", mood: "别扭" },
          { id: "fangsiming", mood: "温柔" },
          { id: "yaojuan", mood: "欢喜" }
        ],
        keepsake: {
          id: "ks_caijian_sui",
          name: "旧岁青锋剑穗",
          from: "蔡居诚",
          desc: "蔡居诚当年意气风发时束在剑上的旧剑穗，边角已磨得发白，却被他珍藏至今，终在生辰夜郑重交到了你手里。"
        },
        text: "笑声与烟花交织在锦城夜色里。方思明虽嘴上说“太吵”，却默默替你夹了满满一碗爱吃的菜；姚倦举杯高呼“今夜谁也不许提前溜”；清崖遥遥举杯，莫问在星灯下含笑颔首。\n\n临下楼前，方才一直站在廊柱旁的蔡居诚忽然叫住你。夜风吹动他重新穿回身上的旧青袍，他别过脸，将一枚缠得工整、边角却已磨得发白的剑穗抛进你掌心，耳尖微红：“袍子算我欠你的。至于这个——当年下山后就再没挂在剑上，留在我这儿也是蒙尘。你若留着，就当……替我见一回干净江湖。生辰顺遂。”",
        next: "s2_city_of_lanterns"
      },
      s2_city_of_lanterns: {
        location: "天下当铺 · 凭栏望灯市",
        bg: "wp_lantern_festival",
        mood: "festive",
        speaker: "yaojuan",
        text: "酒过半巡，姚倦领你到栏边。楼下灯市红绸如浪，临街的台前还围着不肯散去的游人，有孩子踩着父亲的鞋尖去够一盏小灯。刚才看起来价值连城的金令牌，到了这一刻，忽然只是让你多留在人间烟火里的一点借口。\n\n“你瞧，”他收起折扇，语气少见地认真，“好日子才不该有赎期。以后想来就来，想走便走。若哪天只想找个人陪着逛一条街，也记得叫我。”夜风吹动红绸，身后的故人仍在笑着替你留座。",
        next: "s2_ending"
      },
      s2_ending: {
        ending: true,
        bg: "jinling_stars",
        lead: "走过天下当铺的三层机锋，你亲手赎回了全江湖最贵重的典当物——那是莫问、姚倦、清崖、方思明与白水芝藏了一整年的温柔偏爱；更替那位嘴硬心高的落魄剑客，把丢在旧岁里的体面与剑穗悄悄赎了回来。愿小朵少侠岁岁无忧，所求皆得！"
      }
    }
  };

  window.JH.STORIES.push(story2);
})();
