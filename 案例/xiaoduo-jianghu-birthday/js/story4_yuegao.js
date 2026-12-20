(function () {
  window.JH = window.JH || {};
  window.JH.STORIES = window.JH.STORIES || [];

  const story4 = {
    id: "yuegao",
    shortTitle: "紧急约稿",
    title: "萧居棠的紧急约稿！江湖生辰大作战",
    genre: "爆笑团宠",
    duration: "6–9 分钟",
    coverBg: "blossom",
    bgm: "yuanxiao",
    cast: ["xiaojutang", "qingya", "fangsiming", "yaojuan", "suxingwen", "muye", "liangmama", "ningning", "caijucheng", "yinbuku", "jindaocha"],
    games: ["套大鹅", "江湖谜", "江湖拳", "生辰刮彩"],
    summary: "大侠齐聚抢戏改稿，欢乐生辰局。",
    startNode: "s4_intro_1",
    nodes: {
      s4_intro_1: {
        location: "金陵 · 醉仙楼二楼雅间",
        bg: "blossom",
        mood: "lantern",
        speaker: "xiaojutang",
        characters: [{ id: "xiaojutang", mood: "焦急" }],
        sfx: "page_long",
        text: "“救命啊——小朵少侠快救救我！！”\n\n你才刚踏进金陵醉仙楼二楼，武当少年道长萧居棠便抱着一摞足有半人高、还沾着墨点的手稿风一样冲到你面前。这位平日号称“日更一万从不卡文”的畅销话本作者，此刻道冠都歪了半寸，眼巴巴扯住你的衣袖：\n\n“大事不好啦！天机楼催着我明早交出《一梦风云录·小朵少侠特别篇》终稿，可谁知风声走漏，清崖前辈、方大侠、姚师爷、苏宗主全杀来雅间抢戏改剧本——现在里头已经快拆房顶了！”",
        next: "s4_draft_recollection"
      },
      s4_draft_recollection: {
        location: "话本画稿 · 雪山晨光",
        bg: "wp_snow_terrace",
        bgm: "qingchengshan",
        mood: "dawn",
        speaker: "xiaojutang",
        text: "一张画稿从纸堆里滑出，你伸手接住：雪覆长廊，山色被晨光染成暖金，空空的栏边摆着一张等人落座的小案。萧居棠忙凑过来：“这是我清早赶的扉页！本来想写小朵少侠翻山越岭赴一场大约，结果觉得——怎么又让你辛苦赶路呢？”\n\n他把画稿小心抚平，忽然有些不好意思：“后来我改了。让大家到你身边来，路上的风雪交给我们，坐下便能喝到热茶，多好。”隔壁适时传来一声争辩，他顿时又急起来：“所以现在得先把这几位吵架的大侠管住！”",
        next: "s4_intro_2"
      },
      s4_intro_2: {
        location: "金陵 · 醉仙楼二楼雅间",
        bg: "blossom",
        bgm: "yuanxiao",
        mood: "lantern",
        speaker: "xiaojutang",
        characters: [{ id: "xiaojutang", mood: "认真" }],
        text: "萧居棠飞快把一卷红绳系着的【总导演大印】塞进你掌心，眼神亮晶晶的像只摇尾巴的小金毛：\n\n“清崖前辈坚持要加十页‘月下为小朵折花’的慢镜头；方大侠冷着脸把我写的深情台词全划掉了，说太肉麻，结果自己偷偷把出场顺序改到了第一页；姚师爷往里面硬塞了一座红灯笼赌坊；苏宗主更绝，放话不给他写够三页耍帅戏份就拿火折烧我手稿！小朵少侠，现在全江湖只有你镇得住他们——你来做总导演，怎么治他们？”",
        choices: [
          {
            tag: "霸气总导演",
            label: "“拍案！我的特别篇我说了算——谁敢私改台词，今晚戏份全改成跑龙套端茶倒水！”",
            setVars: { style: "铁腕大导演" },
            affinity: { xiaojutang: 2 },
            next: "s4_act1_1"
          },
          {
            tag: "乐子人看戏",
            label: "“哇，这修罗场听着太精彩了！快推门，我要亲眼看他们互相拆台顺便夸我！”",
            setVars: { style: "看热闹不嫌大" },
            affinity: { xiaojutang: 2, yaojuan: 1 },
            next: "s4_act1_1"
          },
          {
            tag: "温柔端水大师",
            label: "“别怕小棠，人人都有高光戏份！不过得先听我指挥，谁最乖就把谁写得最帅！”",
            setVars: { style: "端水大师" },
            affinity: { xiaojutang: 3 },
            next: "s4_act1_1"
          }
        ]
      },

      /* ===== 第一幕：推门救场 & 套鹅救稿 ===== */
      s4_act1_1: {
        location: "醉仙楼 · 排戏修罗场",
        bg: "jinling_maple",
        bgm: "miaohui",
        mood: "lantern",
        speaker: "qingya",
        characters: [
          { id: "qingya", mood: "戏谑" },
          { id: "fangsiming", mood: "冷峻" },
          { id: "suxingwen", mood: "孤傲" }
        ],
        text: "雕花屏风一推开，雅间里简直热闹得像开了锅！\n\n清崖正踩在长凳上摇扇吟诗，方思明手执朱笔冷着脸在稿纸上“刷刷”划杠，苏星文斜倚窗棂把玩着火折，姚倦还在桌子底下偷偷摸骰子。一听见门响，四位平日威震江湖的大侠齐刷刷一僵，瞬间齐声摆出最风度翩翩的微笑——\n\n清崖轻咳：“咳，小朵少侠来了？我们只是在帮小道长……润色文采。”\n方思明面不改色把朱笔藏进袖子：“嗯，错别字太多。”",
        next: "s4_act1_bicker"
      },
      s4_act1_bicker: {
        location: "醉仙楼 · 互相拆台现场",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [
          { id: "yaojuan", mood: "戏谑" },
          { id: "fangsiming", mood: "别扭" },
          { id: "qingya", mood: "含笑" }
        ],
        text: "“哎哟，方大侠这话说得可太亏心了！”姚倦立刻笑嘻嘻地从桌底钻出来，拎起一叠涂得满是红杠的草稿纸晃了晃，“小朵少侠你瞧——他哪是改错别字？凡是清崖牵你手、我请你喝酒、苏宗主替你挡风的段落，全被他拿朱笔划成了‘删，太浮夸’！唯独他自己那段‘风雪中默默递暖茶’，他在旁边批注了三个字：‘可加长’！”\n\n方思明冷眼扫过去，耳根却极快地烧起一片红：“……茶要慢慢温，一笔带过不合常理。”\n清崖忍俊不禁，摇扇笑道：“原来如此。那照方大侠的意思，我踏月折花也该写上整整三回才合情理？”\n\n几人正争得起劲，门外忽然传来三声响亮的“嘎——”。萧居棠脸色一变：“糟了，我借来排乡野戏的那三位……不会也来抢戏了吧？”",
        next: "s4_act1_whack"
      },
      s4_act1_whack: {
        location: "醉仙楼 · 稿纸保卫战",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "xiaojutang",
        characters: [
          { id: "xiaojutang", mood: "欢喜" },
          { id: "ningning", mood: "欢喜" },
          { id: "liangmama", mood: "精明" }
        ],
        text: "门帘再掀，梁妈妈拨着玉算盘迈步进来：“萧道长，我出的刊印银子可不能打水漂！”宁宁抱着一捆软藤圈跟在后头，才要喊开拍，三只雪白大鹅便从她脚边摇摇摆摆钻进来，一鹅叼走一张排戏草稿，转身冲进屏风后的空地！\n\n方思明刚抬手，宁宁忙护住鹅：“不许拔剑！它们是借来演戏的小演员，不能吓着！”清崖收了扇，替你拉好隔栏，笑着递来软圈：“看来，还是得请总导演亲自叫它们收工。”\n\n萧居棠眼巴巴看着你：“六只软圈，套住三位鹅大侠，就能换回稿纸！抓住竹圈，左右挪着瞄准、往上拖着使劲，松手就投——不赶时间，咱们慢慢找手感。”",
        minigame: {
          type: "gooseRing",
          tag: "卷四游艺 · 其一",
          title: "套大鹅",
          host: "xiaojutang",
          goal: 3,
          rings: 6,
          introLine: "三位鹅侠，等小朵总导演喊收工。",
          cta: "套鹅救稿",
          rewardAffinity: { xiaojutang: 2, ningning: 2, qingya: 1 },
          rewardKeepsake: {
            id: "ks_daoyanyin",
            name: "江湖总导演红印",
            from: "萧居棠",
            desc: "武当小道长连夜刻的木头大印，盖下此印，全江湖大侠皆须乖乖听小朵少侠安排。"
          },
          failKeepsake: {
            id: "ks_daoyanyin",
            name: "乱炖剧组红印",
            from: "萧居棠 & 宁宁",
            desc: "尽管片场一度乱成一锅粥，宁宁还是把总导演红印稳稳塞进了你手里。"
          },
          next: "s4_act2_1",
          failNext: "s4_act2_chaos"
        }
      },
      s4_act2_chaos: {
        location: "醉仙楼 · 爆笑试镜乱入",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "caijucheng",
        characters: [
          { id: "caijucheng", mood: "傲慢" },
          { id: "liangmama", mood: "精明" },
          { id: "yinbuku", mood: "温柔" }
        ],
        affinity: { yinbuku: 2, ningning: 1, caijucheng: 1 },
        text: "你把软圈一放，宁宁立刻抱来青菜接班：“小朵姐姐歇会儿，我来哄它们！”还没收工的鹅大侠们一路昂首朝门口走去，恰好围住被梁妈妈拎来充数的蔡居诚。他一伸手想捞草稿，三声“嘎”便齐齐回了过去。\n\n蔡居诚端着架子冷哼：“你们这群……鹅，也敢抢本大侠的反派戏份？”不料鹅嘴一松，草稿正好飘到他脸上，逗得全雅间哄堂大笑。宁宁趁机用青菜领回三只小演员，稿纸也总算一张不落地收齐。\n\n她把总导演红印塞回你掌心。蔡居诚冷着脸把差点被鹅叼烂的剧本按在桌上，指尖扫过一行蹩脚剑招台词，嫌弃地蹙眉：“‘剑尖微颤、心意难平’？小朵少侠出剑何时这么拖泥带水？重写，待会儿剑戏的词我替你顺一遍。”\n\n太阴百草楼主阴不苦恰好端着桂花甘草茶走来，含笑解围：“救稿的、护人的、顺台词的，都来喝一盏不苦甜茶歇歇吧。”",
        next: "s4_act2_riddle"
      },

      /* ===== 第二幕：魔改名场面《谁偷吃了长寿面》 ===== */
      s4_act2_1: {
        location: "醉仙楼 · 后台茶歇间",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "yinbuku",
        characters: [
          { id: "yinbuku", mood: "温柔" },
          { id: "xiaojutang", mood: "得意" },
          { id: "qingya", mood: "含笑" }
        ],
        affinity: { yinbuku: 2 },
        text: "三只软圈稳稳落定，鹅大侠们终于肯停下来，宁宁捧着青菜一一换回草稿，又把它们领回竹栏休息。清崖带头鼓掌：“总导演一出手，连鹅都肯听戏了。”萧居棠郑重在稿边盖下那枚红印，四位大侠这才老老实实排排坐好。\n\n太阴百草楼主阴不苦提着暖壶走来，温和地替你斟了一盏桂花甘草茶：“小朵总导演指挥辛苦了，这茶半点不苦，喝一口润润嗓。”\n\n萧居棠悄悄伏在耳边汇报：“清崖前辈刚偷偷塞给我一两碎银，问能不能加一句‘月色虽美，不及小朵回头一笑’——”清崖隔空举盏：“真心话可是免费送小朵少侠的。”",
        next: "s4_act2_riddle"
      },
      s4_act2_riddle: {
        location: "醉仙楼 · 金主考剧组",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "liangmama",
        characters: [
          { id: "liangmama", mood: "精明" },
          { id: "caijucheng", mood: "别扭" }
        ],
        text: "梁妈妈把玉算盘“噼啪”一响，摇着团扇笑盈盈考起剧组功底：“开拍第二幕前，总得验验各位对江湖典故熟不熟吧？免得印出来被读者挑错！小朵总导演，答出这两道江湖话本谜题，我立刻追加一百两庆功宵夜银子！”\n\n连缩在墙角喝茶的蔡居诚都竖起了耳朵。",
        minigame: {
          type: "storyRiddle",
          title: "剧组大考 · 江湖旧事猜谜",
          host: "liangmama",
          riddleIds: ["langdangjianke", "yinbuku"],
          introLine: "答出这两道江湖典故，梁妈妈立刻加拨一百两宵夜费！错三次可点「揭晓」看答案。",
          cta: "答剧谜",
          rewardAffinity: { xiaojutang: 1, yinbuku: 1 },
          next: "s4_act2_2",
          failNext: "s4_act2_2"
        }
      },
      s4_act2_2: {
        location: "醉仙楼 · 第二幕排演",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "xiaojutang",
        characters: [
          { id: "xiaojutang", mood: "欢喜" },
          { id: "fangsiming", mood: "别扭" },
          { id: "suxingwen", mood: "戏谑" },
          { id: "caijucheng", mood: "傲慢" }
        ],
        text: "萧居棠拍拍手，把第二幕的剧本发到每人手里：“好了各位大侠！下面排演全书最爆笑的悬疑对峙戏——【绝情谷紧急审问：到底是谁偷吃了小朵少侠碗里的荷包蛋】！规则只有一条：严格照着剧本念台词，不许笑场、不许互相拆台！”\n\n方思明低头扫了一眼手里的台词，素来冷峻的眉峰微不可察地跳了两下；苏星文挑眉轻笑，竟颇有兴致地摩挲起下巴；清崖早已摇扇摆好了姿势；连原本缩在柱旁的蔡居诚，手里也不知何时抓着刚改顺的剑戏纸页，硬绷着脸装作无事。萧居棠亮着眼睛望向你：“总导演，这一幕的【头号深情对手戏】，你点名让哪位大侠来领衔主演？”",
        choices: [
          {
            tag: "点名方思明",
            label: "“我要看高冷的方大侠演‘偷尝一口只为试毒怕烫着小朵’的傲娇戏份！”",
            affinity: { fangsiming: 3 },
            next: "s4_act2_fsm"
          },
          {
            tag: "点名苏星文",
            label: "“我要看霸气的苏宗主演‘全金陵的面馆我都包了，谁敢抢小朵的蛋’！”",
            affinity: { suxingwen: 3 },
            next: "s4_act2_sxw"
          },
          {
            tag: "点名清崖",
            label: "“我要看风流的清崖演‘踏月来偷面，结果反被小朵少侠一眼抓包’！”",
            affinity: { qingya: 3 },
            next: "s4_act2_qy"
          },
          {
            tag: "点名蔡居诚",
            label: "“蔡少侠刚才嫌剧本不够洒脱——不如亲自演一段‘冷面剑客替小朵守着热面不许旁人碰’？”",
            affinity: { caijucheng: 3 },
            next: "s4_act2_cjc"
          }
        ]
      },
      s4_act2_fsm: {
        location: "醉仙楼 · 第二幕高光",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "fangsiming",
        characters: [{ id: "fangsiming", mood: "耳尖微红" }],
        text: "全场瞬间安静，所有人都憋着笑看方思明。黑衣剑客沉默了足足三息，在众目睽睽下慢慢抬起眼望向你，明明耳尖红得快滴血，嗓音却低沉认真得令人心头一颤：\n\n“……面汤太烫，我替你吹凉了。荷包蛋没动，全留给你。”他顿了顿，竟脱稿添了一句真话，“若你想吃，以后每天我都替你看着火候。行了——萧居棠，别笑了！”\n\n雅间里瞬间响起一片起哄的掌声，连你自己都忍不住笑弯了眉眼。",
        next: "s4_act2_rps"
      },
      s4_act2_sxw: {
        location: "醉仙楼 · 第二幕高光",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "suxingwen",
        characters: [{ id: "suxingwen", mood: "得意" }],
        text: "苏星文把台词纸随手一折，大步迈到你桌前单手撑案，孤傲眉眼带着几分纵容的笑意俯身望来，气场瞬间拉满：\n\n“偷吃？我无明宗主还不至于寒酸到抢一颗蛋。不过——谁若敢动小朵碗里半根面条，明日关中到金陵的厨子全归你调遣，我管够！”\n\n他指尖轻点你桌边茶盏，声音压低半度：“怎么样，总导演，我这戏演得可还合你心意？”",
        next: "s4_act2_rps"
      },
      s4_act2_qy: {
        location: "醉仙楼 · 第二幕高光",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "qingya",
        characters: [{ id: "qingya", mood: "含笑" }],
        text: "清崖“哗”地展开折扇半遮唇角，眼波流转间自带三分委屈七分撩人，竟真像被抓现行般朝你微微拱手：\n\n“哎呀，踏月半生从未失手，偏偏今夜栽在小朵少侠的火眼金睛下。只是小朵可错怪我了——我哪里是来偷面的？我是怕面冷了，顺道想偷看某位姑娘笑起来的样子罢了。”\n\n姚倦在旁边拍桌子大喊：“犯规！清崖你这是公然假戏真做啊！”",
        next: "s4_act2_rps"
      },
      s4_act2_cjc: {
        location: "醉仙楼 · 第二幕高光",
        bg: "jinling_maple",
        bgm: "dengtianlu",
        mood: "lantern",
        speaker: "caijucheng",
        characters: [{ id: "caijucheng", mood: "耳尖微红" }],
        text: "全场视线“唰”地聚焦过去。蔡居诚先是一愣，随即耳尖以肉眼可见的速度泛红，却还是硬撑着那副骄傲架子踏前一步。\n\n他清了清嗓子，本想照本宣科敷衍过去，目光触及你含笑的眼睛时却顿了半息，竟将话本上那句肉麻的“江湖万里，唯愿卿面热汤温、剑不蒙尘”，用极认真、极冷峭的声线念得字字铿锵！\n\n念完，他“啪”地把纸拍回萧居棠怀里，别过脸闷声丢下一句：“……谁抢她的吃食，我剑不长眼。下不为例！”满屋瞬间爆出轰堂喝彩。",
        next: "s4_act2_rps"
      },
      s4_act2_rps: {
        location: "醉仙楼 · 猜拳定终稿",
        bg: "jinling_maple",
        mood: "lantern",
        speaker: "suxingwen",
        characters: [
          { id: "suxingwen", mood: "含笑" },
          { id: "xiaojutang", mood: "欢喜" }
        ],
        text: "第二幕演完笑声震天，可大侠们又开始争谁能上特刊的【封底单人彩页】！萧居棠机灵地一拍手：“别吵啦！由苏宗主代表大家和小朵总导演来三局江湖猜拳——小朵赢了，彩页画全员给小朵端蛋糕庆生的大合照！”",
        minigame: {
          type: "fingerGuess",
          tag: "卷四游艺 · 其二",
          title: "江湖猜拳 · 决战特刊彩页！",
          host: "suxingwen",
          introLine: "来吧小朵总导演，三招剑掌扇——赢了我，今晚连我都乖乖配合你摆姿势画合照！",
          cta: "猜拳定稿",
          rewardAffinity: { suxingwen: 2, fangsiming: 1 },
          next: "s4_act3_1",
          failNext: "s4_act3_1_alt"
        }
      },
      s4_act3_1_alt: {
        location: "醉仙楼 · 幕间悄悄话",
        bg: "umbrella_shop",
        bgm: "yuanxiao",
        mood: "lantern",
        speaker: "suxingwen",
        characters: [
          { id: "suxingwen", mood: "得意" },
          { id: "yaojuan", mood: "戏谑" }
        ],
        affinity: { suxingwen: 2 },
        text: "苏星文虚晃一枪赢了半招，唇角扬起一抹桀骜却纵容的笑：“呵，看来总导演也有失算的时候。不过封底彩页嘛——我决定还是画全员给你庆生，只不过我站离你最近的位置，没意见吧？”\n\n方思明冷冷扫他一眼，姚倦趁机摇扇凑到你身侧压低嗓音：“小朵少侠，这几位平时见了面就剑拔弩张，今天怎么一个个这么听小棠的话？”",
        choices: [
          {
            tag: "聪明反问",
            label: "“我早就看出来啦！你们几个一定在瞒着我搞什么生辰大密谋！”",
            affinity: { yaojuan: 2, xiaojutang: 1 },
            next: "s4_act3_2"
          },
          {
            tag: "假装上钩",
            label: "“哦？姚师爷莫非想拿秘密换条件？先说好，今晚我可不掏银子！”",
            affinity: { yaojuan: 3 },
            next: "s4_act3_2"
          }
        ]
      },

      /* ===== 第三幕：姚倦的生辰刮彩与沐夜揭破真相 ===== */
      s4_act3_1: {
        location: "醉仙楼 · 幕间悄悄话",
        bg: "umbrella_shop",
        bgm: "yuanxiao",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [
          { id: "yaojuan", mood: "戏谑" },
          { id: "xiaojutang", mood: "含笑" }
        ],
        text: "苏星文爽快认输，转身抱臂笑道：“行，全听总导演安排，画合照时我站你左边。”方思明立刻冷冷补了一句：“左边归我。”\n\n趁着两人用眼神无声较劲，一直按兵不动的姚倦摇着折扇笑吟吟溜到你身侧，神秘兮兮压低嗓音：“小朵少侠，你有没有觉得奇怪——这几位平日见了面不是拔剑就是冷笑，今天怎么一个个这么听小棠的话，连念肉麻台词都不掀桌子？”",
        choices: [
          {
            tag: "聪明反问",
            label: "“我早就看出来啦！萧道长平时赶稿哪有这么大面子，你们几个一定在瞒着我搞什么大事！”",
            affinity: { yaojuan: 2, xiaojutang: 1 },
            next: "s4_act3_2"
          },
          {
            tag: "假装上钩",
            label: "“哦？姚师爷莫非想拿这个秘密跟我做交易？先说好，我今晚可不掏银子！”",
            affinity: { yaojuan: 3 },
            next: "s4_act3_2"
          }
        ]
      },
      s4_act3_2: {
        location: "醉仙楼 · 生辰刮彩",
        bg: "umbrella_shop",
        mood: "lantern",
        speaker: "yaojuan",
        characters: [{ id: "yaojuan", mood: "含笑" }],
        text: "姚倦拍扇大笑，从袖里摸出一张鎏金小券：“放心，今晚不摆输赢局，也不收小寿星半文银子。压轴第三幕，送你一张【生辰刮刮彩】！”\n\n券上并排覆着三格银粉，他又递来一枚圆润铜钱：“刮开三格，长寿面、寿桃糕，还有一份故人之约，样样都给你。等你收下彩头，我就把他们藏了一整晚的大秘密全抖出来——这回，手气不用争，偏心都是你的。”",
        minigame: {
          type: "scratchCard",
          tag: "卷四游艺 · 其三",
          title: "生辰刮彩",
          host: "yaojuan",
          introLine: "这回不论手气，只论偏心。",
          cta: "刮开彩头",
          rewardAffinity: { yaojuan: 2 },
          next: "s4_twist_1",
          failNext: "s4_twist_1_alt"
        }
      },
      s4_twist_1_alt: {
        location: "醉仙楼 · 彩头先送",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "festive",
        sfx: "bell",
        speaker: "yaojuan",
        characters: [
          { id: "yaojuan", mood: "得意" },
          { id: "muye", mood: "温柔" }
        ],
        affinity: { yaojuan: 2, muye: 1 },
        text: "你把尚未收好的彩券往桌上一放，姚倦已经笑着替你拂净余下银粉，将小券妥帖折好：“不急着刮也成，彩头给你留着。长寿面、寿桃糕，还有往后年年的故人之约——少一样都不算我姚某人的生辰礼。”\n\n他朝门外轻轻一合折扇：“至于秘密，也不拿它吊你胃口了。天机楼哪有什么催稿？是大家偷偷凑了润笔费，请小棠攒这一场热闹，专为哄你开心。”\n\n叮铃一声，雅间木门缓缓推开，沐夜端着热气腾腾的桂花长寿面与点满烛光的生辰寿桃糕走进来，温声道：“彩头到了，小寿星请入席。”",
        next: "s4_twist_1b"
      },

      /* ===== 温暖反转：原来全员密谋只为逗你一笑 ===== */
      s4_twist_1: {
        location: "醉仙楼 · 谜底揭晓",
        bg: "jinling_stars",
        bgm: "qianzhandeng",
        mood: "festive",
        sfx: "bell",
        speaker: "muye",
        characters: [
          { id: "muye", mood: "温柔" },
          { id: "xiaojutang", mood: "欢喜" },
          { id: "yaojuan", mood: "得意" }
        ],
        text: "叮铃——\n\n你收好刮开的三格彩头，姚倦笑着一合折扇：“长寿面、寿桃糕、故人之约，一样都不会少。接下来，就请你验收今夜的惊喜。”雅间木门应声被轻轻推开。沐夜端着一只热气腾腾的青花大碗缓步走入，碗里是金黄诱人的桂花长寿面，一旁还放着点满烛光的生辰寿桃糕！\n\n沐夜唇角含笑，将长寿面稳稳放在你面前，低声道：“后厨盯着火候刚煮好的，没让任何人偷尝。”\n\n姚倦高声宣布：“秘密揭晓！天机楼压根没有催什么稿——这哪是什么抢戏闹剧，分明是这群平日背着刀剑恩怨、拉不下脸正经说肉麻话的大侠们，偷偷凑了润笔费拜托小棠攒的局，就想让小朵少侠今夜痛痛快快笑上一场！”",
        next: "s4_twist_1b"
      },
      s4_twist_1b: {
        location: "醉仙楼 · 真情流露",
        bg: "jinling_stars",
        mood: "festive",
        speaker: "xiaojutang",
        characters: [
          { id: "xiaojutang", mood: "温柔" },
          { id: "muye", mood: "温柔" },
          { id: "suxingwen", mood: "含笑" }
        ],
        text: "“哈哈，其实大家筹备了整整半个月呢！”萧居棠终于憋不住，眉飞色舞地逐一爆料，“清崖前辈跑遍金陵挑了最好听的琴谱；方大侠嘴上嫌幼稚，却亲自盯了三回长寿面的荷包蛋火候；苏宗主包下了整条街的烟花爆竹；沐大人替你亲手点亮了满院灯笼；姚师爷把醉仙楼最棒的观景雅间留给了你；就连蔡居诚——昨晚还偷偷把全本里写你出剑的段落挨个润色了一遍，硬是不准我署他的名！至于我嘛，当然负责把小朵少侠今夜最灿烂的笑容写进书里！”\n\n蔡居诚在角落里猛咳一声，耳根红透却一句话也辩驳不出。",
        next: "s4_twist_2"
      },
      s4_twist_2: {
        location: "醉仙楼 · 鎏金特刊揭幕",
        bg: "jinling_stars",
        mood: "festive",
        fireworks: true,
        speaker: "xiaojutang",
        characters: [
          { id: "xiaojutang", mood: "温柔" },
          { id: "qingya", mood: "温柔" },
          { id: "fangsiming", mood: "含笑" },
          { id: "caijucheng", mood: "别扭" }
        ],
        keepsake: {
          id: "ks_shengchentekan",
          name: "《小朵少侠生辰别传》鎏金特刊",
          from: "全员联名",
          desc: "萧居棠主笔、七位江湖故人偷偷塞满真心祝寿词的孤本鎏金话本，扉页题着“岁岁常欢愉”。"
        },
        text: "萧居棠不好意思地挠挠头，从怀里掏出一本早已装帧妥帖、烫着金字红封的精装特刊双手奉上——书名赫然写着：《献给天下第一可爱的小朵少侠 · 生辰别传》！\n\n原来翻开里面根本没有什么乱七八糟的抢戏草稿，每一页都工工整整贴着大侠们私下写给你的生日祝福纸条：\n\n清崖笑着举杯：“江湖喧嚣，唯愿你笑颜常在。”\n方思明轻推长寿面：“趁热吃，加了双份荷包蛋。”\n沐夜轻晃晶铃：“岁岁平安，无忧无虑。”\n苏星文扬眉：“新岁尽兴，万事由你！”\n蔡居诚别过脸闷声道：“剑路别荒废了……生辰顺遂。”\n姚倦与萧居棠齐声大喊：“小朵总导演——生辰快乐！！”",
        next: "s4_festival_illustration"
      },
      s4_festival_illustration: {
        location: "生辰别传 · 灯市彩页",
        bg: "wp_lantern_festival",
        mood: "festive",
        speaker: "xiaojutang",
        text: "你翻过最后一张祝词，一幅铺满双页的灯市彩绘忽然展开：红绸穿街，楼阁亮着层层暖灯，台前挤着看热闹的人。画里的大侠们总算不争出场顺序，都围着一张留给你的席位，有人端茶，有人递糕，还有一只袖口可疑地藏着骰盅。\n\n萧居棠压着笑问：“彩页过关吗？我特意没把结尾画满，等明年再添一回新的。”你指尖轻轻划过纸上那盏小灯，忽然觉得，这本别传最动人的地方，原来是每个人都认真想过还要陪你过很久。",
        next: "s4_twist_choice"
      },
      s4_twist_choice: {
        location: "醉仙楼 · 烟花窗畔",
        bg: "jinling_stars",
        mood: "festive",
        speakerLabel: "总导演谢幕",
        text: "窗外金陵城头骤然绽开漫天绚烂烟花，满桌佳肴香气四溢，七位故人齐刷刷眼带笑意望着你。作为今夜独一无二的主角兼总导演，你要为这场《生辰别传》喊出怎样的杀青词？",
        choices: [
          {
            tag: "团宠宣言",
            label: "“全员演技满分！本导演宣布——明年、后年、往后每一年，你们都得继续来给我当主演！”",
            affinity: { xiaojutang: 2, qingya: 1, fangsiming: 1, yaojuan: 1, suxingwen: 1, muye: 1, caijucheng: 1 },
            next: "s4_ending"
          },
          {
            tag: "温暖告白",
            label: "“谢谢你们笨拙又热闹的心意！有你们这群人在，这趟一梦江湖真是太值啦！”",
            affinity: { xiaojutang: 2, muye: 2, fangsiming: 2, caijucheng: 2 },
            next: "s4_ending"
          },
          {
            tag: "干饭优先",
            label: "“话本回头再夸——现在立刻举杯吃长寿面！谁也别想抢我的荷包蛋！”",
            affinity: { yaojuan: 2, qingya: 2, suxingwen: 2 },
            next: "s4_ending"
          }
        ]
      },
      s4_ending: {
        ending: true,
        bg: "jinling_stars",
        lead: "一场鸡飞狗跳的“紧急约稿”，藏着萧居棠、清崖、方思明、姚倦、苏星文、沐夜与蔡居诚最真挚热闹的团宠偏爱！愿小朵少侠新的一岁天天笑口常开，故事永远精彩，永远做最闪耀的主角！"
      }
    }
  };

  window.JH.STORIES.push(story4);
})();
