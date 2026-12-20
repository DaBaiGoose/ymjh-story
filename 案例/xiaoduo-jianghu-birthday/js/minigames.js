(function () {
  window.JH = window.JH || {};

  const FORTUNES = [
    {
      rank: "上上签 · 踏月逢春",
      poem: "月照金陵千盏灯，风摇花影落衣襟。\n今宵莫问前程事，自有清风伴远行。",
      meaning: "贵人常伴，所行之处皆是好风景。",
      reply: "这支签简直像是替你量身写就的——连月色都偏心小朵少侠。"
    },
    {
      rank: "大吉签 · 雪梅映心",
      poem: "寒原独见一枝红，踏雪归来酒尚温。\n莫道江湖霜露重，有人替你挡北风。",
      meaning: "看似冷峻的缘分，藏着最滚烫的偏爱。",
      reply: "……签文倒也没说错。有我在，风雪吹不到你脸上。"
    },
    {
      rank: "玲珑签 · 红灯照狐",
      poem: "琉璃瓦上笑谈棋，骰落满堂皆称奇。\n世间机关千百转，偏教你一语破天机。",
      meaning: "手气常旺，遇局必赢，遇狐必宠。",
      reply: "连签筒都在夸你机灵，看来今晚我注定要认栽啦。"
    },
    {
      rank: "灵犀签 · 双铃同梦",
      poem: "远雾深处一声铃，山海迢遥共此心。\n不用回头寻旧路，微光一直在身旁。",
      meaning: "所念必有回响，归途永有灯火。",
      reply: "双铃相和，心意相通。这一年，换我替你守着安稳。"
    },
    {
      rank: "星河签 · 长风破浪",
      poem: "星盘九转忽停针，今夜苍穹只照君。\n自在人间无拘束，长剑如虹醉青春。",
      meaning: "新岁百无禁忌，万物为你开道。",
      reply: "星轨都肯为你改道，这一岁必定更加耀眼。"
    },
    {
      rank: "鸿运签 · 笔落生花",
      poem: "醒木轻拍满座惊，话本翻开全是晴。\n糖糕美酒皆入梦，岁岁欢愉笑不停。",
      meaning: "烦恼退散，口福与好梦齐来。",
      reply: "太棒了！这支签必须记进话本扉页！"
    }
  ];

  // Authentic Chinese pentatonic tuning (C major / G-A pentatonic range)
  const QIN_STRINGS = [
    { idx: 1, name: "一弦 · 宫", note: "1", freq: 261.63 },
    { idx: 2, name: "二弦 · 商", note: "2", freq: 293.66 },
    { idx: 3, name: "三弦 · 角", note: "3", freq: 329.63 },
    { idx: 4, name: "四弦 · 徵", note: "5", freq: 392.00 },
    { idx: 5, name: "五弦 · 羽", note: "6", freq: 440.00 },
    { idx: 6, name: "六弦 · 清宫", note: "1̇", freq: 523.25 },
    { idx: 7, name: "七弦 · 清商", note: "2̇", freq: 587.33 }
  ];

  // Story-grounded riddle bank from 《一梦江湖故事小说版》
  const RIDDLE_BANK = {
    zibuyu: {
      question: "当年毒皇朱文圭脱困水牢，一夜倾覆明月山庄所用的剧毒奇药叫什么？",
      answers: ["子不语"],
      clues: [
        "提示一：三个字，化用《论语》典故。",
        "提示二：“怪力乱神”前头那三个字——「子＿语」。"
      ],
      lore: "正是奇毒「子不语」——那场血案不仅挑起武当华山两代积怨，也让尚在襁褓的无双公子双目失明。"
    },
    yuanjingling: {
      question: "关中地底隐窟里，沐夜悄悄交予少侠、一对隔雾同频摇晃的双铃叫什么？",
      answers: ["远晶铃", "远晶双铃"],
      clues: [
        "提示一：三个字，末字为「铃」。",
        "提示二：遥远晶莹之意——「远＿铃」。"
      ],
      lore: "正是「远晶铃」——此铃一响，彼铃便隔雾同频，沐夜曾借它默默替少侠承受枯荣真气。"
    },
    zhanfengduo: {
      question: "古楼兰小公主阿法芙走出黄金乡同游临别时，送给少侠的随身小信物叫什么？",
      answers: ["占风铎", "风铎"],
      clues: [
        "提示一：三个字，风吹便会叮当作响的古风铃铛。",
        "提示二：古称檐角测风之铃——「占＿铎」。"
      ],
      lore: "正是「占风铎」——每当清风掠过耳畔，就像阿法芙仍在笑着问：“少侠，我是不是好厉害？”"
    },
    lianshengzhi: {
      question: "关中七月半庆典之夜，少侠用火折当众点燃、替关中燃起不为杀戮火光的那截古树花枝叫什么？",
      answers: ["连生枝", "长生果"],
      clues: [
        "提示一：三个字，折自上古奇树“彼是方生”。",
        "提示二：生生相连之枝——「连＿枝」。"
      ],
      lore: "正是「连生枝」——那簇跳动的火光照亮隐窟，也让孤傲的苏星文记住了少侠的锋芒与慈悲。"
    },
    dianxiangge: {
      question: "金陵十里秦淮，由精明圆滑的梁妈妈执掌、困住落魄蔡居诚陪酒还债的酒楼叫什么？",
      answers: ["点香阁"],
      clues: [
        "提示一：三个字，末字为「阁」。",
        "提示二：燃点沉香之地——「点＿阁」。"
      ],
      lore: "正是「点香阁」——梁妈妈一把玉算盘算得滴水不漏，连武当昔年二师兄蔡居诚都陷进了债局。"
    },
    langdangjianke: {
      question: "武当金顶“日更一万”的少年道长萧居棠，登顶天机楼畅销榜的代表话本叫什么？",
      answers: ["浪荡剑客", "《浪荡剑客》"],
      clues: [
        "提示一：四个字，江湖潇洒剑客之名。",
        "提示二：「浪＿剑客」，风流不羁之意。"
      ],
      lore: "正是《浪荡剑客》——据说连武当同门都偷偷躲在被窝里追更！"
    },
    kongmingdeng: {
      question: "在洛镇替二丫祈福时，温婉的苏枕雪手把手教少侠削竹条、糊宣纸、点松脂放飞的是什么灯？",
      answers: ["孔明灯", "天灯"],
      clues: [
        "提示一：三个字，乘热气升上夜空的祈愿灯。",
        "提示二：相传诸葛亮所创——「孔＿灯」。"
      ],
      lore: "正是「孔明灯」——苏枕雪说，竹骨烘稳、松脂点亮，便能把心愿送往云海明月之间。"
    },
    yinbuku: {
      question: "太阴百草楼里强忍玄阴蛊刀尖痛、“不苦不喊苦”却一心钻研解药的医者长老叫什么？",
      answers: ["阴不苦"],
      clues: [
        "提示一：三个字，太阴「阴」姓，暗含“不喊苦”之意。",
        "提示二：答案就藏在题面那句口诀里——「阴＿＿」。"
      ],
      lore: "正是「阴不苦」——哪怕自己饱受蛊毒折磨，她仍愿替江湖后辈端上一碗不苦的甜药。"
    },
    wujian: {
      question: "初代设定集里，有盲眼说书人与半个时辰走完的青石板路、你梦想出发的故乡叫什么？",
      answers: ["无剑小镇"],
      clues: [
        "提示一：四个字，那里“早已没有了剑”。",
        "提示二：「无＿小镇」。"
      ],
      lore: "正是「无剑小镇」——那天清晨你推开木门，终于知道自己想要一把剑，去赴这趟江湖梦。"
    }
  };

  // Paint-by-region palettes & templates (Strict colored-region completion standard)
  const PALETTE = [
    { id: "gold", name: "鎏金", hex: "#f8dfa5" },
    { id: "red", name: "朱砂", hex: "#c94a38" },
    { id: "pink", name: "梅粉", hex: "#eb9da8" },
    { id: "cyan", name: "月青", hex: "#78c2d4" }
  ];

  const CAKE_CANDLES = [240, 300, 360];

  // 蛋糕模板的「淋面」路径：上缘平直、下缘是一圈圆齿状垂落的奶油
  function dripBandPath(ctx, x0, x1, yTop, yEdge, amp, n) {
    ctx.moveTo(x0, yTop);
    ctx.lineTo(x1, yTop);
    ctx.lineTo(x1, yEdge);
    const w = (x1 - x0) / n;
    for (let i = n; i > 0; i--) {
      const xr = x0 + i * w;
      ctx.quadraticCurveTo(xr - w / 2, yEdge + amp, xr - w, yEdge);
    }
    ctx.closePath();
  }

  const PAINT_TEMPLATES = {
    lantern: {
      bgTop: "#221a28",
      bgBot: "#0d111b",
      regions: [
        {
          id: "cap", label: "灯檐", colorId: "gold",
          hit: (x, y) => x >= 220 && x <= 380 && y >= 28 && y <= 66,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(220, 28, 160, 38, 10); },
          center: [300, 47]
        },
        {
          id: "body", label: "灯身", colorId: "red",
          hit: (x, y) => {
            const dx = (x - 300) / 96, dy = (y - 134) / 68;
            return dx * dx + dy * dy <= 1 && !(y >= 118 && y <= 150);
          },
          drawPath: (ctx) => { ctx.beginPath(); ctx.ellipse(300, 134, 96, 68, 0, 0, Math.PI * 2); },
          center: [300, 92]
        },
        {
          id: "band", label: "花腰", colorId: "pink",
          hit: (x, y) => x >= 210 && x <= 390 && y >= 118 && y <= 150,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(210, 118, 180, 32, 8); },
          center: [300, 134]
        },
        {
          id: "tassel", label: "流穗", colorId: "cyan",
          hit: (x, y) => x >= 262 && x <= 338 && y >= 204 && y <= 248,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(262, 204, 76, 44, 12); },
          center: [300, 226]
        }
      ]
    },
    star: {
      bgTop: "#192344",
      bgBot: "#0b0f1c",
      regions: [
        {
          id: "moon", label: "明月", colorId: "gold",
          hit: (x, y) => (x - 145) ** 2 + (y - 115) ** 2 <= 54 ** 2,
          drawPath: (ctx) => { ctx.beginPath(); ctx.arc(145, 115, 54, 0, Math.PI * 2); },
          center: [145, 115]
        },
        {
          id: "river", label: "星河", colorId: "cyan",
          hit: (x, y) => x >= 215 && x <= 445 && y >= 165 && y <= 228,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(215, 165, 230, 63, 24); },
          center: [330, 196]
        },
        {
          id: "flower", label: "梅星", colorId: "pink",
          hit: (x, y) => (x - 335) ** 2 + (y - 88) ** 2 <= 50 ** 2,
          drawPath: (ctx) => { ctx.beginPath(); ctx.arc(335, 88, 50, 0, Math.PI * 2); },
          center: [335, 88]
        },
        {
          id: "seal", label: "朱印", colorId: "red",
          hit: (x, y) => x >= 468 && x <= 554 && y >= 72 && y <= 158,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(468, 72, 86, 86, 12); },
          center: [511, 115]
        }
      ]
    },
    cake: {
      bgTop: "#2a2320",
      bgBot: "#100e0d",
      regions: [
        {
          id: "bottom", label: "下层", colorId: "gold",
          hit: (x, y) => x >= 116 && x <= 484 && y >= 186 && y <= 224,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(116, 152, 368, 72, 12); },
          center: [300, 208]
        },
        {
          id: "top", label: "上层", colorId: "red",
          hit: (x, y) => x >= 176 && x <= 424 && y >= 122 && y <= 152,
          drawPath: (ctx) => { ctx.beginPath(); ctx.roundRect(176, 88, 248, 64, 10); },
          center: [300, 139]
        },
        {
          id: "cream", label: "奶霜", colorId: "pink",
          hit: (x, y) => (x >= 116 && x <= 484 && y >= 150 && y <= 188) || (x >= 176 && x <= 424 && y >= 86 && y <= 122),
          drawPath: (ctx) => {
            ctx.beginPath();
            dripBandPath(ctx, 116, 484, 152, 168, 17, 7);
            dripBandPath(ctx, 176, 424, 88, 105, 14, 5);
          },
          center: [300, 166]
        },
        {
          id: "candle", label: "三烛", colorId: "cyan",
          hit: (x, y) => CAKE_CANDLES.some((cx) =>
            (Math.abs(x - cx) <= 10 && y >= 48 && y <= 90) ||
            (((x - cx) ** 2) / 81 + ((y - 38) ** 2) / 144 <= 1)
          ),
          drawPath: (ctx) => {
            ctx.beginPath();
            CAKE_CANDLES.forEach((cx) => {
              ctx.rect(cx - 8, 50, 16, 38);
              ctx.moveTo(cx + 7, 38);
              ctx.ellipse(cx, 38, 7, 11, 0, 0, Math.PI * 2);
            });
          },
          center: [300, 12]
        }
      ]
    }
  };

  const MINI_CATALOG = [
    { id: "fortuneStick", title: "抽花签", host: "mowen", desc: "摇竹筒抽一支生辰吉签。" },
    { id: "storyRiddle", title: "江湖谜", host: "baishuizhi", desc: "结合江湖旧事猜谜填词。" },
    { id: "guqin", title: "限时琴", host: "qingya", desc: "限时合奏五声古风清曲。" },
    { id: "drinkDuel", title: "比酒力", host: "suxingwen", desc: "狂点豪饮三碗，斗酒争锋。" },
    { id: "diceDuel", title: "掷骰局", host: "yaojuan", desc: "三局硬核骰局，赢下彩头。" },
    { id: "fingerGuess", title: "江湖拳", host: "fangsiming", desc: "识破虚实起手，三招决胜。" },
    { id: "whackMischief", title: "镇抢戏", host: "xiaojutang", desc: "快手拦截捣蛋，别误伤礼。" },
    { id: "inkCanvas", title: "彩绘灯", host: "suzhenxue", desc: "按区配色填满天灯、寿糕或星图。" },
    { id: "gooseRing", title: "套大鹅", host: "xiaojutang", desc: "拖圈救稿，三鹅收工。" },
    { id: "scratchCard", title: "生辰刮彩", host: "yaojuan", desc: "拂去银砂，刮开生辰好彩。" }
  ];

  function createMiniGameManager() {
    let activeCleanup = null;

    function mount(config, onFinish) {
      cleanup();
      const modal = document.getElementById("minigameModal");
      const titleEl = document.getElementById("mgTitle");
      const progEl = document.getElementById("mgProgress");
      const hostSeal = document.getElementById("mgHostSeal");
      const hostName = document.getElementById("mgHostName");
      const hostLine = document.getElementById("mgHostLine");
      const bodyEl = document.getElementById("mgBody");
      const footBtns = document.getElementById("mgFooterBtns");
      const skipBtn = document.getElementById("mgSkipBtn");

      const hostChar = window.JH.CHARACTERS[config.host || "qingya"] || window.JH.CHARACTERS.qingya;
      titleEl.textContent = config.title || "江湖游艺";
      progEl.textContent = "";
      progEl.classList.remove("urgent");
      hostSeal.textContent = hostChar.seal || hostChar.name[0];
      hostSeal.style.background = hostChar.accent || "#e6bd72";
      hostName.textContent = hostChar.name;
      hostLine.textContent = config.introLine || "来玩一局吧，小朵少侠。";
      bodyEl.innerHTML = "";
      footBtns.innerHTML = "";
      skipBtn.textContent = config.failNext ? "放弃" : "跳过";
      modal.hidden = false;

      const api = {
        bodyEl,
        footBtns,
        setProgress: (txt, urgent) => {
          progEl.textContent = txt;
          progEl.classList.toggle("urgent", !!urgent);
        },
        setHostLine: (txt) => { hostLine.textContent = txt; },
        complete: (result) => {
          cleanup();
          modal.hidden = true;
          window.JH.audio.playSfx(result && result.won === false ? "back" : "big_confirm");
          if (onFinish) onFinish(result || { won: true });
        },
        registerCleanup: (fn) => { activeCleanup = fn; }
      };

      skipBtn.onclick = () => {
        window.JH.audio.playSfx("back");
        api.complete({ won: false, gaveUp: true });
      };

      const runners = {
        fortuneStick: runFortuneStick,
        storyRiddle: runStoryRiddle,
        guqin: runGuqin,
        drinkDuel: runDrinkDuel,
        diceDuel: runDiceDuel,
        fingerGuess: runFingerGuess,
        whackMischief: runWhackMischief,
        inkCanvas: runInkCanvas,
        gooseRing: window.JH.fairGames.gooseRing,
        scratchCard: window.JH.fairGames.scratchCard
      };
      (runners[config.type] || runFortuneStick)(config, api);
    }

    function cleanup() {
      if (typeof activeCleanup === "function") {
        try { activeCleanup(); } catch (_) {}
      }
      activeCleanup = null;
    }

    /* ========== 1. 抽花签 ========== */
    function runFortuneStick(config, api) {
      let drawn = null, drawsLeft = 2;
      const wrap = document.createElement("div");
      wrap.className = "fortune-stage";
      wrap.innerHTML = `
        <div class="bamboo-tube" id="bambooTube" title="轻摇竹筒">
          <svg viewBox="0 0 150 196" xmlns="http://www.w3.org/2000/svg">
            <rect x="44" y="18" width="10" height="72" rx="4" fill="#e8c98a" transform="rotate(-12 49 54)"/>
            <rect x="64" y="10" width="10" height="78" rx="4" fill="#f5deb0" transform="rotate(-3 69 49)"/>
            <rect x="82" y="14" width="10" height="74" rx="4" fill="#dfba74" transform="rotate(8 87 51)"/>
            <rect x="98" y="22" width="10" height="68" rx="4" fill="#ecd092" transform="rotate(16 103 56)"/>
            <rect x="34" y="64" width="82" height="114" rx="14" fill="#7c2822" stroke="#e6bd72" stroke-width="2.5"/>
            <ellipse cx="75" cy="64" rx="41" ry="12" fill="#471512" stroke="#e6bd72" stroke-width="2"/>
            <rect x="52" y="92" width="46" height="58" rx="6" fill="#f5e6c8" stroke="#c94a38" stroke-width="1.5"/>
            <text x="75" y="118" text-anchor="middle" fill="#8b221a" font-size="18" font-weight="700">生辰</text>
            <text x="75" y="140" text-anchor="middle" fill="#8b221a" font-size="18" font-weight="700">花签</text>
          </svg>
        </div>
        <div id="fortuneResult"></div>
      `;
      api.bodyEl.appendChild(wrap);

      const tube = wrap.querySelector("#bambooTube");
      const resBox = wrap.querySelector("#fortuneResult");
      const shakeBtn = document.createElement("button");
      shakeBtn.className = "primary-btn";
      shakeBtn.textContent = "摇签";
      const takeBtn = document.createElement("button");
      takeBtn.className = "ghost-btn";
      takeBtn.textContent = "收签";
      takeBtn.hidden = true;
      api.footBtns.append(shakeBtn, takeBtn);

      function doShake() {
        if (drawsLeft <= 0) return;
        drawsLeft--;
        window.JH.audio.playSfx("bell");
        tube.classList.remove("shaking");
        void tube.offsetWidth;
        tube.classList.add("shaking");
        shakeBtn.disabled = true;
        setTimeout(() => {
          const pool = FORTUNES.filter(f => !drawn || f.rank !== drawn.rank);
          drawn = pool[Math.floor(Math.random() * pool.length)];
          resBox.innerHTML = `
            <div class="fortune-slip-card">
              <span class="fortune-rank">${drawn.rank}</span>
              <p class="fortune-poem">${drawn.poem.replace(/\n/g, "<br>")}</p>
              <p class="fortune-meaning">${drawn.meaning}</p>
            </div>
          `;
          api.setHostLine(config.customReply || drawn.reply);
          takeBtn.hidden = false;
          shakeBtn.disabled = drawsLeft <= 0;
          shakeBtn.textContent = drawsLeft > 0 ? "重摇" : "已得";
          window.JH.audio.playBondChime();
        }, 520);
      }

      tube.onclick = doShake;
      shakeBtn.onclick = doShake;
      takeBtn.onclick = () => api.complete({ won: true, fortune: drawn });
    }

    /* ========== 2. 江湖故事猜谜（3次答错解锁揭晓答案） ========== */
    function runStoryRiddle(config, api) {
      const ids = config.riddleIds && config.riddleIds.length
        ? config.riddleIds
        : Object.keys(RIDDLE_BANK).sort(() => Math.random() - 0.5).slice(0, 2);
      const questions = ids.map(id => RIDDLE_BANK[id]).filter(Boolean);

      let qIdx = 0;
      let wrongs = 0;
      let revealedAny = false;
      let solvedCurrent = false;

      const stage = document.createElement("div");
      stage.className = "riddle-stage";
      stage.innerHTML = `
        <div class="riddle-card">
          <p class="riddle-question" id="riddleQ"></p>
          <p class="riddle-clue" id="riddleClue"></p>
        </div>
        <div class="riddle-input-row">
          <input id="riddleInput" type="text" maxlength="16" placeholder="输入谜底……" autocomplete="off">
          <button type="button" class="primary-btn" id="riddleSubmit">作答</button>
        </div>
        <div class="riddle-feedback" id="riddleFeedback"></div>
      `;
      api.bodyEl.appendChild(stage);

      const qEl = stage.querySelector("#riddleQ");
      const clueEl = stage.querySelector("#riddleClue");
      const inputEl = stage.querySelector("#riddleInput");
      const submitBtn = stage.querySelector("#riddleSubmit");
      const fbEl = stage.querySelector("#riddleFeedback");

      const revealBtn = document.createElement("button");
      revealBtn.className = "ghost-btn";
      revealBtn.textContent = "揭晓";
      revealBtn.hidden = true;

      const nextBtn = document.createElement("button");
      nextBtn.className = "primary-btn";
      nextBtn.textContent = "继续";
      nextBtn.hidden = true;

      api.footBtns.append(revealBtn, nextBtn);

      function loadQuestion() {
        const q = questions[qIdx];
        wrongs = 0;
        solvedCurrent = false;
        api.setProgress(`第 ${qIdx + 1} / ${questions.length} 题`);
        qEl.textContent = q.question;
        clueEl.textContent = "";
        fbEl.textContent = "";
        inputEl.value = "";
        inputEl.disabled = false;
        submitBtn.disabled = false;
        revealBtn.hidden = true;
        nextBtn.hidden = true;
        setTimeout(() => inputEl.focus(), 60);
      }

      function normalize(s) {
        return String(s || "").trim().replace(/[《》「」『』\s，。！？、]/g, "");
      }

      function checkAnswer() {
        if (solvedCurrent) return;
        const q = questions[qIdx];
        const val = normalize(inputEl.value);
        if (!val) {
          fbEl.textContent = "先写下你的答案吧。";
          return;
        }
        const matched = q.answers.some(ans => {
          const n = normalize(ans);
          return val === n || (val.length >= 2 && (val.includes(n) || n.includes(val)));
        });

        if (matched) {
          solvedCurrent = true;
          inputEl.disabled = true;
          submitBtn.disabled = true;
          revealBtn.hidden = true;
          nextBtn.hidden = false;
          nextBtn.textContent = qIdx + 1 < questions.length ? "下题" : "破局";
          fbEl.textContent = `✦ 答对啦！${q.lore}`;
          api.setHostLine("好记性！江湖旧事竟半点没忘。");
          window.JH.audio.playBondChime();
        } else {
          wrongs++;
          window.JH.audio.playSfx("back");
          const clue = q.clues[Math.min(wrongs - 1, q.clues.length - 1)] || "";
          clueEl.textContent = clue;
          if (wrongs >= 3) {
            revealBtn.hidden = false;
            fbEl.textContent = `已错 ${wrongs} 次——仍可继续猜，或点下方「揭晓」看答案。`;
            api.setHostLine("想不起来也无妨，错满三次便可直接揭晓谜底。");
          } else {
            fbEl.textContent = `差了一点点（已错 ${wrongs} / 3 次），再瞧瞧提示吧！`;
            api.setHostLine("别急，再细想一下旧梦里的那段往事。");
          }
        }
      }

      revealBtn.onclick = () => {
        const q = questions[qIdx];
        revealedAny = true;
        solvedCurrent = true;
        inputEl.value = q.answers[0];
        inputEl.disabled = true;
        submitBtn.disabled = true;
        revealBtn.hidden = true;
        nextBtn.hidden = false;
        nextBtn.textContent = qIdx + 1 < questions.length ? "下题" : "继续";
        fbEl.textContent = `谜底为【${q.answers[0]}】——${q.lore}`;
        api.setHostLine("谜底揭晓！记进心里，咱们继续赶路。");
        window.JH.audio.playSfx("chime");
      };

      nextBtn.onclick = () => {
        if (qIdx + 1 < questions.length) {
          qIdx++;
          loadQuestion();
        } else {
          api.complete({ won: !revealedAny, revealed: revealedAny });
        }
      };

      submitBtn.onclick = checkAnswer;
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); checkAnswer(); }
      });

      loadQuestion();
    }

    /* ========== 3. 限时古风五声弹琴（超时/放弃进入另一分支） ========== */
    function runGuqin(config, api) {
      // Melodic 12-note Chinese pentatonic song (default: 《明月清风调》)
      const melody = config.melody || [5, 6, 7, 6, 5, 3, 5, 6, 5, 3, 2, 1];
      const beats = config.beats || [1, 1, 1.4, 0.8, 1, 1.5, 1, 1, 0.8, 1, 1, 1.8];
      const timeLimit = config.timeLimit || 28;

      let step = 0;
      let timeLeft = timeLimit;
      let started = false;
      let ended = false;
      let timerId = null;

      api.setProgress(`限时 ${timeLimit} 秒 · 0/${melody.length}`);

      const stage = document.createElement("div");
      stage.className = "guqin-stage";
      const promptRow = document.createElement("div");
      promptRow.className = "guqin-prompt-row";
      const board = document.createElement("div");
      board.className = "guqin-board";

      const praise = [
        "起音清越，月色微荡。",
        "羽商相生，韵味渐起！",
        "指尖灵动，如玉落银盘。",
        "听得我心神都跟着晃了。",
        "已过半曲，稳住节奏！",
        "清音缭绕，快成曲了！",
        "满堂惊鸿，曲成圆满！"
      ];

      function stopTimer() {
        if (timerId) clearInterval(timerId);
        timerId = null;
      }
      api.registerCleanup(stopTimer);

      function startTimerIfNeeded() {
        if (started || ended) return;
        started = true;
        timerId = setInterval(() => {
          timeLeft--;
          api.setProgress(`余 ${timeLeft} 秒 · ${step}/${melody.length}`, timeLeft <= 7);
          if (timeLeft <= 0) {
            stopTimer();
            ended = true;
            api.setProgress("时限已至", true);
            api.setHostLine("时间到啦——无妨，点「重弹」再来，或「放弃」换我替你收尾！");
            retryBtn.hidden = false;
            giveUpBtn.hidden = false;
            window.JH.audio.playSfx("back");
          }
        }, 1000);
      }

      function renderPrompt() {
        promptRow.innerHTML = melody.map((sIdx, i) => {
          const s = QIN_STRINGS[sIdx - 1];
          const cls = i < step ? "done" : i === step ? "active" : "";
          return `<span class="note-pill ${cls}">${s.name.split(" · ")[1]}</span>`;
        }).join("");
      }

      const stringBtns = QIN_STRINGS.map((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "qin-string-btn";
        btn.innerHTML = `<span>${s.name}</span><span class="qin-string-line"></span><span>${s.idx}</span>`;
        btn.onclick = () => {
          window.JH.audio.playGuqinNote(s.freq, 1.8);
          btn.classList.add("plucked");
          setTimeout(() => btn.classList.remove("plucked"), 200);
          if (ended) return;

          startTimerIfNeeded();

          if (melody[step] === s.idx) {
            step++;
            api.setProgress(`余 ${timeLeft} 秒 · ${step}/${melody.length}`, timeLeft <= 7);
            const pIdx = Math.min(Math.floor((step / melody.length) * praise.length), praise.length - 1);
            api.setHostLine(praise[pIdx]);
            renderPrompt();
            highlightTarget();
            if (step >= melody.length) {
              stopTimer();
              ended = true;
              doneBtn.hidden = false;
              retryBtn.hidden = true;
              giveUpBtn.hidden = true;
              api.setProgress("曲成圆满");
              window.JH.audio.playBondChime();
            }
          } else {
            api.setHostLine(`眼下该拨「${QIN_STRINGS[melody[step] - 1].name}」，跟紧亮起的金弦！`);
          }
        };
        board.appendChild(btn);
        return btn;
      });

      function highlightTarget() {
        stringBtns.forEach((b, i) => b.classList.toggle("target", !ended && melody[step] === i + 1));
      }

      function resetSong() {
        stopTimer();
        step = 0;
        timeLeft = timeLimit;
        started = false;
        ended = false;
        retryBtn.hidden = true;
        giveUpBtn.hidden = true;
        doneBtn.hidden = true;
        api.setProgress(`限时 ${timeLimit} 秒 · 0/${melody.length}`);
        api.setHostLine("再起一局！先点第一弦再开始计时。");
        renderPrompt();
        highlightTarget();
      }

      const demoBtn = document.createElement("button");
      demoBtn.className = "ghost-btn";
      demoBtn.textContent = "试听";
      demoBtn.onclick = () => {
        let offset = 0;
        melody.forEach((sIdx, i) => {
          const dur = (beats[i] || 1) * 320;
          setTimeout(() => {
            window.JH.audio.playGuqinNote(QIN_STRINGS[sIdx - 1].freq, 1.5);
            const btn = stringBtns[sIdx - 1];
            btn.classList.add("plucked");
            setTimeout(() => btn.classList.remove("plucked"), 180);
          }, offset);
          offset += dur;
        });
      };

      const retryBtn = document.createElement("button");
      retryBtn.className = "ghost-btn";
      retryBtn.textContent = "重弹";
      retryBtn.hidden = true;
      retryBtn.onclick = resetSong;

      const giveUpBtn = document.createElement("button");
      giveUpBtn.className = "primary-btn";
      giveUpBtn.textContent = "交给他";
      giveUpBtn.hidden = true;
      giveUpBtn.onclick = () => api.complete({ won: false, gaveUp: true });

      const doneBtn = document.createElement("button");
      doneBtn.className = "primary-btn";
      doneBtn.textContent = "收琴";
      doneBtn.hidden = true;
      doneBtn.onclick = () => api.complete({ won: true });

      stage.append(promptRow, board);
      api.bodyEl.appendChild(stage);
      api.footBtns.append(demoBtn, retryBtn, giveUpBtn, doneBtn);
      renderPrompt();
      highlightTarget();
    }

    /* ========== 4. 比酒力（狂点豪饮 · 支持重试与认输异分支） ========== */
    function runDrinkDuel(config, api) {
      const hostChar = window.JH.CHARACTERS[config.host || "suxingwen"];
      const goalBowls = config.goalBowls || 3;
      const clicksPerBowl = config.clicksPerBowl || 14;
      const timeLimit = config.timeLimit || 18;
      const rivalSpeed = config.rivalSpeed || 2.15;

      let pTotal = 0;
      let rTotal = 0;
      let timeLeft = timeLimit;
      let running = false;
      let ended = false;
      let tickTimer = null;
      let secTimer = null;

      const maxPts = goalBowls * clicksPerBowl;
      api.setProgress(`目标 ${goalBowls} 碗 · ${timeLimit}秒`);

      const stage = document.createElement("div");
      stage.className = "drink-stage";
      stage.innerHTML = `
        <div class="drink-meters">
          <div class="drink-row">
            <span>小朵</span>
            <div class="drink-track"><div class="drink-fill player" id="drinkPFill"></div></div>
            <strong id="drinkPText">0/${goalBowls}碗</strong>
          </div>
          <div class="drink-row">
            <span>${hostChar.name}</span>
            <div class="drink-track"><div class="drink-fill rival" id="drinkRFill"></div></div>
            <strong id="drinkRText">0/${goalBowls}碗</strong>
          </div>
        </div>
        <button type="button" class="drink-bowl-btn" id="drinkBowlBtn">
          <span class="bowl-icon">🍶</span>
          <strong>狂点干杯</strong>
          <small id="drinkSubTip">点一下即开局</small>
        </button>
      `;
      api.bodyEl.appendChild(stage);

      const pFill = stage.querySelector("#drinkPFill");
      const rFill = stage.querySelector("#drinkRFill");
      const pText = stage.querySelector("#drinkPText");
      const rText = stage.querySelector("#drinkRText");
      const bowlBtn = stage.querySelector("#drinkBowlBtn");
      const subTip = stage.querySelector("#drinkSubTip");

      const retryBtn = document.createElement("button");
      retryBtn.className = "ghost-btn";
      retryBtn.textContent = "再战";
      retryBtn.hidden = true;

      const loseBtn = document.createElement("button");
      loseBtn.className = "primary-btn";
      loseBtn.textContent = "认输";
      loseBtn.hidden = true;

      const winBtn = document.createElement("button");
      winBtn.className = "primary-btn";
      winBtn.textContent = "收杯";
      winBtn.hidden = true;

      api.footBtns.append(retryBtn, loseBtn, winBtn);

      function stopAll() {
        running = false;
        if (tickTimer) clearInterval(tickTimer);
        if (secTimer) clearInterval(secTimer);
        tickTimer = null;
        secTimer = null;
      }

      function onKeyDown(e) {
        if (e.code === "Space" && !ended) {
          e.preventDefault();
          gulpOnce();
        }
      }
      window.addEventListener("keydown", onKeyDown);
      api.registerCleanup(() => {
        stopAll();
        window.removeEventListener("keydown", onKeyDown);
      });

      function updateMeters() {
        const pBowls = Math.floor(pTotal / clicksPerBowl);
        const rBowls = Math.floor(rTotal / clicksPerBowl);
        pFill.style.width = `${Math.min(100, (pTotal / maxPts) * 100)}%`;
        rFill.style.width = `${Math.min(100, (rTotal / maxPts) * 100)}%`;
        pText.textContent = `${Math.min(goalBowls, pBowls)}/${goalBowls}碗`;
        rText.textContent = `${Math.min(goalBowls, rBowls)}/${goalBowls}碗`;
      }

      function endRound(won, reason) {
        stopAll();
        ended = true;
        bowlBtn.disabled = true;
        if (won) {
          api.setProgress("豪饮完胜");
          api.setHostLine(reason || `好酒量！三碗下肚面不改色，${hostChar.name}甘拜下风！`);
          winBtn.hidden = false;
          window.JH.audio.playBondChime();
        } else {
          api.setProgress("酒力不支", true);
          api.setHostLine(reason || "脸颊都喝红啦！不服可点「再战」，或点「认输」换我扶你吹风醒酒。");
          retryBtn.hidden = false;
          loseBtn.hidden = false;
          window.JH.audio.playSfx("back");
        }
      }

      function startIfNeeded() {
        if (running || ended) return;
        running = true;
        subTip.textContent = "连点！别停！";
        tickTimer = setInterval(() => {
          if (!running || ended) return;
          rTotal += rivalSpeed * 0.1;
          const bowlStart = Math.floor(pTotal / clicksPerBowl) * clicksPerBowl;
          if (pTotal > bowlStart) pTotal = Math.max(bowlStart, pTotal - 0.08);
          updateMeters();
          if (rTotal >= maxPts) {
            endRound(false, `${hostChar.name}抢先干完第 ${goalBowls} 碗！想翻盘点「再战」，认醉就点「认输」。`);
          }
        }, 100);

        secTimer = setInterval(() => {
          if (!running || ended) return;
          timeLeft--;
          api.setProgress(`余 ${timeLeft} 秒 · ${Math.floor(pTotal / clicksPerBowl)}/${goalBowls}碗`, timeLeft <= 5);
          if (timeLeft <= 0) {
            endRound(pTotal >= maxPts || pTotal > rTotal, pTotal > rTotal
              ? "时辰到，你的酒量竟比我还高半碗！"
              : "时辰到啦！这一局算你微醺，点「再战」或「认输」皆可。");
          }
        }, 1000);
      }

      function gulpOnce() {
        if (ended) return;
        startIfNeeded();
        const prevBowls = Math.floor(pTotal / clicksPerBowl);
        pTotal += 1;
        bowlBtn.classList.add("gulp");
        setTimeout(() => bowlBtn.classList.remove("gulp"), 70);
        const nowBowls = Math.floor(pTotal / clicksPerBowl);
        if (nowBowls > prevBowls) {
          window.JH.audio.playBondChime();
          api.setHostLine(nowBowls === 1 ? "干了一碗！够痛快，继续！" : nowBowls === 2 ? "连干两碗，只差最后一碗！" : "三碗尽干，好海量！");
        } else {
          window.JH.audio.playSfx("click");
        }
        updateMeters();
        if (pTotal >= maxPts) {
          endRound(true);
        }
      }

      function resetDuel() {
        stopAll();
        pTotal = 0;
        rTotal = 0;
        timeLeft = timeLimit;
        ended = false;
        bowlBtn.disabled = false;
        retryBtn.hidden = true;
        loseBtn.hidden = true;
        winBtn.hidden = true;
        subTip.textContent = "点一下即开局";
        api.setProgress(`目标 ${goalBowls} 碗 · ${timeLimit}秒`);
        api.setHostLine("重新斟满！这次可别手软，狂点酒碗抢先喝完三碗！");
        updateMeters();
      }

      bowlBtn.onclick = gulpOnce;
      retryBtn.onclick = resetDuel;
      loseBtn.onclick = () => api.complete({ won: false, gaveUp: true });
      winBtn.onclick = () => api.complete({ won: true });
    }

    /* ========== 5. 掷骰子（提升难度 · 三局硬核博弈 + 重试/认输异分支） ========== */
    function runDiceDuel(config, api) {
      const hostChar = window.JH.CHARACTERS[config.host || "yaojuan"];
      let round = 0, pScore = 0, hScore = 0, rolling = false, charmUsed = false;
      api.setProgress("第 1 / 3 局");

      const arena = document.createElement("div");
      arena.className = "duel-arena";
      arena.innerHTML = `
        <div class="duel-scoreboard">
          <div class="score-side"><div>小朵</div><div class="score-num" id="dicePScore">0</div></div>
          <div style="color:var(--gold);">VS</div>
          <div class="score-side"><div>${hostChar.name}</div><div class="score-num" id="diceHScore">0</div></div>
        </div>
        <div style="display:flex;gap:28px;flex-wrap:wrap;justify-content:center;">
          <div class="dice-row"><div class="die-cube" id="pDie1">?</div><div class="die-cube" id="pDie2">?</div></div>
          <div class="dice-row"><div class="die-cube" id="hDie1">?</div><div class="die-cube" id="hDie2">?</div></div>
        </div>
        <div class="duel-log" id="diceLog">三局决胜，对手骰运正旺，善用唯一一次「讨彩」。</div>
      `;
      api.bodyEl.appendChild(arena);

      const p1 = arena.querySelector("#pDie1"), p2 = arena.querySelector("#pDie2");
      const h1 = arena.querySelector("#hDie1"), h2 = arena.querySelector("#hDie2");
      const logEl = arena.querySelector("#diceLog");
      const psEl = arena.querySelector("#dicePScore"), hsEl = arena.querySelector("#diceHScore");

      const rollBtn = document.createElement("button");
      rollBtn.className = "primary-btn";
      rollBtn.textContent = "掷骰";
      const charmBtn = document.createElement("button");
      charmBtn.className = "ghost-btn";
      charmBtn.textContent = "讨彩";
      const retryBtn = document.createElement("button");
      retryBtn.className = "ghost-btn";
      retryBtn.textContent = "再战";
      retryBtn.hidden = true;
      const loseBtn = document.createElement("button");
      loseBtn.className = "primary-btn";
      loseBtn.textContent = "认输";
      loseBtn.hidden = true;
      const endBtn = document.createElement("button");
      endBtn.className = "primary-btn";
      endBtn.textContent = "收约";
      endBtn.hidden = true;
      api.footBtns.append(charmBtn, rollBtn, retryBtn, loseBtn, endBtn);

      function resetDice() {
        round = 0; pScore = 0; hScore = 0; rolling = false; charmUsed = false;
        psEl.textContent = "0"; hsEl.textContent = "0";
        [p1, p2, h1, h2].forEach(d => { d.textContent = "?"; });
        rollBtn.hidden = false; charmBtn.hidden = false;
        charmBtn.disabled = false; charmBtn.textContent = "讨彩";
        retryBtn.hidden = true; loseBtn.hidden = true; endBtn.hidden = true;
        api.setProgress("第 1 / 3 局");
        logEl.textContent = "重新洗骰！三局两胜，请落骰。";
        api.setHostLine("好气魄，再来一局分高下！");
      }

      function doRoll(useCharm) {
        if (rolling || round >= 3) return;
        rolling = true;
        if (useCharm) { charmUsed = true; charmBtn.disabled = true; charmBtn.textContent = "已用"; }
        window.JH.audio.playSfx("pluck");
        [p1, p2, h1, h2].forEach(d => d.classList.add("rolling"));

        setTimeout(() => {
          [p1, p2, h1, h2].forEach(d => d.classList.remove("rolling"));
          const pd1 = useCharm ? 5 + Math.floor(Math.random() * 2) : 1 + Math.floor(Math.random() * 6);
          const pd2 = useCharm ? 5 + Math.floor(Math.random() * 2) : 1 + Math.floor(Math.random() * 6);
          const hd1 = useCharm ? 2 + Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 4);
          const hd2 = useCharm ? 2 + Math.floor(Math.random() * 3) : 2 + Math.floor(Math.random() * 5);
          p1.textContent = pd1; p2.textContent = pd2; h1.textContent = hd1; h2.textContent = hd2;
          const pSum = pd1 + pd2, hSum = hd1 + hd2;

          if (pSum === hSum) {
            window.JH.audio.playSfx("select");
            logEl.textContent = `同为 ${pSum} 点 — 和局不计，请再掷！`;
            api.setHostLine("竟是平手！这局不算，再来！");
            rolling = false;
            return;
          }

          round++;
          if (pSum > hSum) {
            pScore++;
            window.JH.audio.playBondChime();
            logEl.textContent = `你 ${pSum} 点 · ${hostChar.name} ${hSum} 点 — 小朵胜`;
            api.setHostLine(useCharm ? "犯规！你冲我眨眼，我手一抖全成小点了……这局算你赢！" : "漂亮！硬碰硬赢过我一局。");
          } else {
            hScore++;
            window.JH.audio.playSfx("back");
            logEl.textContent = `你 ${pSum} 点 · ${hostChar.name} ${hSum} 点 — ${hostChar.name}胜`;
            api.setHostLine("承让承让，本座千术可不是摆设，下一把可得留神了！");
          }
          psEl.textContent = pScore; hsEl.textContent = hScore;
          api.setProgress(`第 ${Math.min(round + 1, 3)} / 3 局`);
          rolling = false;

          if (pScore >= 2 || hScore >= 2 || round >= 3) {
            rollBtn.hidden = true; charmBtn.hidden = true;
            const won = pScore > hScore;
            if (won) {
              api.setProgress("赌局大胜");
              api.setHostLine("愿赌服输！小朵少侠好手气，彩头双手奉上。");
              endBtn.hidden = false;
            } else {
              api.setProgress("棋差一招", true);
              api.setHostLine("这回是我赢啦！不服气可点「再战」，或点「认输」乖乖听我提个小条件？");
              retryBtn.hidden = false;
              loseBtn.hidden = false;
            }
          }
        }, 500);
      }

      rollBtn.onclick = () => doRoll(false);
      charmBtn.onclick = () => { if (!charmUsed) doRoll(true); };
      retryBtn.onclick = resetDice;
      loseBtn.onclick = () => api.complete({ won: false, gaveUp: true });
      endBtn.onclick = () => api.complete({ won: true });
    }

    /* ========== 6. 江湖猜拳（增加虚招难度 + 重试/认输异分支） ========== */
    function runFingerGuess(config, api) {
      const hostChar = window.JH.CHARACTERS[config.host || "fangsiming"];
      const moves = [
        { id: "sword", name: "剑气", icon: "⚔️", beats: "fan", desc: "破折扇" },
        { id: "palm", name: "掌风", icon: "🖐️", beats: "sword", desc: "化剑气" },
        { id: "fan", name: "折扇", icon: "🪭", beats: "palm", desc: "御掌风" }
      ];
      const tells = [
        { move: "sword", hint: "他指尖轻抚剑柄，似要出【剑气】……" },
        { move: "fan", hint: "他袖风轻扬，似要展【折扇】……" },
        { move: "palm", hint: "他掌心微抬，似要发【掌风】……" }
      ];
      let round = 0, pScore = 0, hScore = 0, nextTell = tells[0], locked = false;
      api.setProgress("三局净胜 · 0 / 3");

      const arena = document.createElement("div");
      arena.className = "duel-arena";
      arena.innerHTML = `
        <div class="duel-scoreboard">
          <div class="score-side"><div>小朵</div><div class="score-num" id="rpsP">0</div></div>
          <div style="color:var(--gold);">三招决胜</div>
          <div class="score-side"><div>${hostChar.name}</div><div class="score-num" id="rpsH">0</div></div>
        </div>
        <div class="duel-log" id="rpsHint"></div>
        <div class="rps-grid" id="rpsGrid"></div>
      `;
      api.bodyEl.appendChild(arena);

      const hintEl = arena.querySelector("#rpsHint");
      const gridEl = arena.querySelector("#rpsGrid");
      const pEl = arena.querySelector("#rpsP");
      const hEl = arena.querySelector("#rpsH");

      const retryBtn = document.createElement("button");
      retryBtn.className = "ghost-btn";
      retryBtn.textContent = "再战";
      retryBtn.hidden = true;
      const loseBtn = document.createElement("button");
      loseBtn.className = "primary-btn";
      loseBtn.textContent = "认输";
      loseBtn.hidden = true;
      const doneBtn = document.createElement("button");
      doneBtn.className = "primary-btn";
      doneBtn.textContent = "收招";
      doneBtn.hidden = true;
      api.footBtns.append(retryBtn, loseBtn, doneBtn);

      function pickNextTell() {
        nextTell = tells[Math.floor(Math.random() * tells.length)];
        hintEl.textContent = nextTell.hint;
      }

      function resetRps() {
        round = 0; pScore = 0; hScore = 0; locked = false;
        pEl.textContent = "0"; hEl.textContent = "0";
        gridEl.style.pointerEvents = ""; gridEl.style.opacity = "1";
        retryBtn.hidden = true; loseBtn.hidden = true; doneBtn.hidden = true;
        api.setProgress("三局净胜 · 0 / 3");
        api.setHostLine("再过三招——这次留心我的虚实变招！");
        pickNextTell();
      }

      moves.forEach((m) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "rps-card";
        card.innerHTML = `<span class="rps-icon">${m.icon}</span><strong>${m.name}</strong><small style="color:var(--muted)">${m.desc}</small>`;
        card.onclick = () => {
          if (locked || round >= 3) return;
          const hMoveId = Math.random() < 0.68 ? nextTell.move : moves[Math.floor(Math.random() * 3)].id;
          const hMove = moves.find(x => x.id === hMoveId);
          if (m.id === hMove.id) {
            window.JH.audio.playSfx("select");
            hintEl.textContent = `同出【${m.name}】— 势均力敌，重来一招！`;
            api.setHostLine("心有灵犀撞招了，这招重出。");
            setTimeout(pickNextTell, 650);
            return;
          }
          round++;
          if (m.beats === hMove.id) {
            pScore++;
            window.JH.audio.playBondChime();
            hintEl.textContent = `【${m.name}】克【${hMove.name}】— 小朵胜！`;
            api.setHostLine("一眼看穿我的起手式？这招我认栽。");
          } else {
            hScore++;
            window.JH.audio.playSfx("back");
            hintEl.textContent = `他变招【${hMove.name}】克【${m.name}】— 险胜一招`;
            api.setHostLine("虚晃一枪，中计了吧？");
          }
          pEl.textContent = pScore; hEl.textContent = hScore;
          api.setProgress(`三局净胜 · ${round} / 3`);

          if (pScore >= 2 || hScore >= 2 || round >= 3) {
            locked = true;
            gridEl.style.pointerEvents = "none"; gridEl.style.opacity = "0.52";
            if (pScore > hScore) {
              doneBtn.hidden = false;
              api.setProgress("破招完胜");
              api.setHostLine("三招已毕，是我败在小朵少侠手下。");
            } else {
              retryBtn.hidden = false;
              loseBtn.hidden = false;
              api.setProgress("落败半招", true);
              api.setHostLine("这次是我略胜半招。不服可点「再战」，或点「认输」听我发落？");
            }
          } else {
            setTimeout(pickNextTell, 760);
          }
        };
        gridEl.appendChild(card);
      });

      retryBtn.onclick = resetRps;
      loseBtn.onclick = () => api.complete({ won: false, gaveUp: true });
      doneBtn.onclick = () => api.complete({ won: true });
      pickNextTell();
    }

    /* ========== 7. 打地鼠（快节奏挑战 · 误敲扣分 + 重试/认输异分支） ========== */
    function runWhackMischief(config, api) {
      const targetGoal = config.goal || 10;
      const timeLimit = config.timeLimit || 22;
      const goodTargets = config.targets || [
        { emoji: "🪭", label: "抢戏扇" },
        { emoji: "🗡️", label: "删稿剑" },
        { emoji: "🎲", label: "私塞骰" },
        { emoji: "🦊", label: "捣蛋狐" }
      ];
      const decoy = config.decoy || { emoji: "🍜", label: "长寿面" };
      let score = 0, timeLeft = timeLimit, running = false, popTimer = null, secTimer = null;
      api.setProgress(`0 / ${targetGoal} · ${timeLimit}秒`);

      const grid = document.createElement("div");
      grid.className = "whack-grid";
      api.bodyEl.appendChild(grid);

      const holes = [];
      for (let i = 0; i < 9; i++) {
        const hole = document.createElement("button");
        hole.type = "button";
        hole.className = "whack-hole";
        hole.innerHTML = `<div class="whack-target"><span class="whack-emoji"></span><span class="whack-label"></span></div>`;
        hole.onclick = () => {
          if (!running || !hole.classList.contains("up")) return;
          const isDecoy = hole.dataset.decoy === "1";
          hole.classList.remove("up");
          if (isDecoy) {
            score = Math.max(0, score - 1);
            hole.classList.add("oops");
            setTimeout(() => hole.classList.remove("oops"), 220);
            window.JH.audio.playSfx("back");
            api.setProgress(`${score} / ${targetGoal} · ${timeLeft}秒`, timeLeft <= 5);
            api.setHostLine(`哎呀扣一分！别敲坏${decoy.label.replace(/\(.*?\)/g, "")}！`);
          } else {
            score++;
            hole.classList.add("hit");
            setTimeout(() => hole.classList.remove("hit"), 200);
            window.JH.audio.playBondChime();
            api.setProgress(`${score} / ${targetGoal} · ${timeLeft}秒`, timeLeft <= 5);
            if (score === Math.floor(targetGoal / 2)) api.setHostLine("身手漂亮！轻功榜第一也不过如此！");
            if (score >= targetGoal) finishGame(true);
          }
        };
        grid.appendChild(hole);
        holes.push(hole);
      }

      const startBtn = document.createElement("button");
      startBtn.className = "primary-btn";
      startBtn.textContent = "开拍";
      const retryBtn = document.createElement("button");
      retryBtn.className = "ghost-btn";
      retryBtn.textContent = "再战";
      retryBtn.hidden = true;
      const loseBtn = document.createElement("button");
      loseBtn.className = "primary-btn";
      loseBtn.textContent = "认输";
      loseBtn.hidden = true;
      const doneBtn = document.createElement("button");
      doneBtn.className = "primary-btn";
      doneBtn.textContent = "收工";
      doneBtn.hidden = true;
      api.footBtns.append(startBtn, retryBtn, loseBtn, doneBtn);

      function stopTimers() {
        running = false;
        if (popTimer) clearInterval(popTimer);
        if (secTimer) clearInterval(secTimer);
        holes.forEach(h => h.classList.remove("up"));
      }
      api.registerCleanup(stopTimers);

      function finishGame(won) {
        stopTimers();
        startBtn.hidden = true;
        if (won) {
          doneBtn.hidden = false;
          api.setProgress("完胜");
          api.setHostLine("镇压完毕，捣蛋鬼全乖乖退散啦！");
        } else {
          retryBtn.hidden = false;
          loseBtn.hidden = false;
          api.setProgress(`仅拦 ${score}/${targetGoal}`, true);
          api.setHostLine("差一点点！点「再战」再来一局，或点「认输」看看被他们捣蛋后会怎样！");
        }
      }

      function startRun() {
        if (running) return;
        score = 0; timeLeft = timeLimit; running = true;
        startBtn.hidden = false; startBtn.disabled = true; startBtn.textContent = "进行中";
        retryBtn.hidden = true; loseBtn.hidden = true; doneBtn.hidden = true;
        api.setProgress(`0 / ${targetGoal} · ${timeLimit}秒`);
        window.JH.audio.playSfx("confirm");
        popTimer = setInterval(() => {
          if (!running) return;
          const idle = holes.filter(h => !h.classList.contains("up"));
          if (!idle.length) return;
          const hole = idle[Math.floor(Math.random() * idle.length)];
          const isDecoy = Math.random() < 0.24;
          const item = isDecoy ? decoy : goodTargets[Math.floor(Math.random() * goodTargets.length)];
          hole.dataset.decoy = isDecoy ? "1" : "0";
          hole.querySelector(".whack-emoji").textContent = item.emoji;
          hole.querySelector(".whack-label").textContent = item.label.replace(/\(.*?\)/g, "");
          hole.classList.add("up");
          setTimeout(() => hole.classList.remove("up"), 920);
        }, 540);

        secTimer = setInterval(() => {
          timeLeft--;
          api.setProgress(`${score} / ${targetGoal} · ${timeLeft}秒`, timeLeft <= 5);
          if (timeLeft <= 0) finishGame(score >= targetGoal);
        }, 1000);
      }

      startBtn.onclick = startRun;
      retryBtn.onclick = startRun;
      loseBtn.onclick = () => api.complete({ won: false, gaveUp: true, score });
      doneBtn.onclick = () => api.complete({ won: true, score });
    }

    /* ========== 7. 分区域指定配色填满画画（严格达标才能落款） ========== */
    function runInkCanvas(config, api) {
      const mode = config.mode || "lantern";
      const tpl = PAINT_TEMPLATES[mode] || PAINT_TEMPLATES.lantern;
      const COLOR_MAP = Object.fromEntries(PALETTE.map(c => [c.id, c]));

      const stage = document.createElement("div");
      stage.className = "canvas-stage";
      stage.innerHTML = `
        <div class="region-chips" id="regionChips"></div>
        <div class="canvas-toolbar">
          ${PALETTE.map((c, i) => `<button type="button" class="swatch-btn ${i === 0 ? "active" : ""}" data-cid="${c.id}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`).join("")}
          <span class="swatch-label" id="activeColorLabel">鎏金</span>
          <button type="button" class="ghost-btn sm" id="btnClearCanvas">重画</button>
        </div>
        <canvas class="ink-canvas" id="inkCanvas" width="600" height="260"></canvas>
      `;
      api.bodyEl.appendChild(stage);

      const canvas = stage.querySelector("#inkCanvas");
      const ctx = canvas.getContext("2d");
      const chipsEl = stage.querySelector("#regionChips");
      const activeColorLabel = stage.querySelector("#activeColorLabel");

      let activeColor = PALETTE[0];
      let drawing = false;
      let lastPt = null;
      let lastWrongWarnAt = 0;

      // Build sampling points inside each region for real paint-coverage checking
      const regionState = tpl.regions.map((r) => {
        const pts = [];
        for (let x = 16; x < 584; x += 14) {
          for (let y = 16; y < 244; y += 14) {
            if (r.hit(x, y)) pts.push({ x, y, filled: false });
          }
        }
        return { ...r, pts, pct: 0, done: false };
      });

      const finishBtn = document.createElement("button");
      finishBtn.className = "primary-btn";
      finishBtn.textContent = "落款";
      finishBtn.disabled = true;
      api.footBtns.appendChild(finishBtn);

      function renderChips() {
        const doneCount = regionState.filter(r => r.done).length;
        api.setProgress(`已成 ${doneCount} / ${regionState.length} 区`);
        chipsEl.innerHTML = regionState.map((r) => {
          const col = COLOR_MAP[r.colorId];
          return `
            <span class="region-chip ${r.done ? "done" : ""}">
              <span class="region-dot" style="background:${col.hex}"></span>
              ${r.label}·${col.name} ${r.done ? "✓" : r.pct + "%"}
            </span>
          `;
        }).join("");
        finishBtn.disabled = doneCount < regionState.length;
      }

      function drawBaseTemplate() {
        const g = ctx.createRadialGradient(300, 120, 15, 300, 130, 330);
        g.addColorStop(0, tpl.bgTop);
        g.addColorStop(1, tpl.bgBot);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Decorative lantern strings or constellation lines
        ctx.save();
        ctx.strokeStyle = "rgba(248, 223, 165, 0.28)";
        ctx.lineWidth = 2;
        if (mode === "lantern") {
          ctx.beginPath();
          ctx.moveTo(300, 4); ctx.lineTo(300, 28);
          ctx.stroke();
        } else if (mode === "cake") {
          // 青瓷盘沿
          ctx.setLineDash([3, 7]);
          ctx.beginPath();
          ctx.ellipse(300, 236, 208, 16, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.setLineDash([4, 6]);
          ctx.beginPath();
          ctx.moveTo(145, 115); ctx.lineTo(335, 88); ctx.lineTo(511, 115);
          ctx.moveTo(145, 115); ctx.lineTo(330, 196); ctx.lineTo(511, 115);
          ctx.stroke();
        }
        ctx.restore();

        // Draw each target region outline + color prompt
        regionState.forEach((r) => {
          const col = COLOR_MAP[r.colorId];
          ctx.save();
          r.drawPath(ctx);
          ctx.fillStyle = r.done ? col.hex : "rgba(255,255,255,0.04)";
          ctx.globalAlpha = r.done ? 0.84 : 1;
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = col.hex;
          ctx.lineWidth = r.done ? 2.6 : 1.8;
          ctx.setLineDash(r.done ? [] : [6, 5]);
          ctx.stroke();
          ctx.setLineDash([]);
          if (!r.done) {
            ctx.fillStyle = col.hex;
            ctx.font = "bold 14px serif";
            ctx.textAlign = "center";
            ctx.fillText(`${r.label}·${col.name}`, r.center[0], r.center[1] + 5);
          }
          ctx.restore();
        });
      }

      function paintCompletedGlow(r) {
        const col = COLOR_MAP[r.colorId];
        ctx.save();
        r.drawPath(ctx);
        ctx.fillStyle = col.hex;
        // 寿糕是新绘模板：完成区用实色盖住底稿文字，避免残留淡淡的任务字
        ctx.globalAlpha = mode === "cake" ? 1 : 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#fff5d6";
        ctx.lineWidth = 2.4;
        ctx.stroke();
        if (mode === "lantern" && r.id === "band") {
          ctx.fillStyle = "#2b161b";
          ctx.font = "bold 18px serif";
          ctx.textAlign = "center";
          ctx.fillText("小朵生辰吉乐", 300, 140);
        }
        if (mode === "star" && r.id === "seal") {
          ctx.fillStyle = "#fff5e0";
          ctx.font = "bold 34px serif";
          ctx.textAlign = "center";
          ctx.fillText("朵", 511, 127);
        }
        if (mode === "cake" && r.id === "bottom") {
          // 下层糕面题一个朱红「寿」字
          ctx.fillStyle = "#b2402f";
          ctx.font = "bold 30px serif";
          ctx.textAlign = "center";
          ctx.fillText("寿", 300, 213);
        }
        if (mode === "cake" && r.id === "candle") {
          // 烛身染月青后，把火苗重新点成暖金色
          CAKE_CANDLES.forEach((cx) => {
            ctx.beginPath();
            ctx.ellipse(cx, 38, 7, 11, 0, 0, Math.PI * 2);
            ctx.fillStyle = "#f8dfa5";
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(cx, 40, 3.2, 6.4, 0, 0, Math.PI * 2);
            ctx.fillStyle = "#c94a38";
            ctx.fill();
          });
        }
        ctx.restore();
      }

      function resetAll() {
        regionState.forEach((r) => {
          r.pct = 0;
          r.done = false;
          r.pts.forEach(p => { p.filled = false; });
        });
        drawBaseTemplate();
        renderChips();
      }
      resetAll();

      function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: ((cx - rect.left) / rect.width) * canvas.width,
          y: ((cy - rect.top) / rect.height) * canvas.height
        };
      }

      function applyBrushAt(x, y) {
        // Find which region the brush is over (prefer band over body if overlapping)
        const target = [...regionState].reverse().find(r => r.hit(x, y));
        if (!target) {
          // Gentle free stroke outside regions
          ctx.save();
          ctx.fillStyle = activeColor.hex;
          ctx.globalAlpha = 0.25;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          return;
        }

        if (target.done) return;

        if (target.colorId !== activeColor.id) {
          const now = Date.now();
          if (now - lastWrongWarnAt > 900) {
            lastWrongWarnAt = now;
            const need = COLOR_MAP[target.colorId].name;
            api.setHostLine(`「${target.label}」需要用【${need}】来涂哦，换支笔再试！`);
            window.JH.audio.playSfx("back");
          }
          return;
        }

        // Valid matching color stroke clipped inside region
        ctx.save();
        target.drawPath(ctx);
        ctx.clip();
        ctx.fillStyle = activeColor.hex;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Mark covered sample points within brush radius
        let filledCount = 0;
        const R2 = 24 * 24;
        for (const p of target.pts) {
          if (!p.filled && (p.x - x) ** 2 + (p.y - y) ** 2 <= R2) {
            p.filled = true;
          }
          if (p.filled) filledCount++;
        }
        target.pct = Math.min(100, Math.round((filledCount / Math.max(1, target.pts.length)) * 100));

        if (target.pct >= 55 && !target.done) {
          target.done = true;
          target.pct = 100;
          paintCompletedGlow(target);
          window.JH.audio.playBondChime();
          const remaining = regionState.filter(r => !r.done);
          if (remaining.length === 0) {
            // 四区齐全后整卷重绘：底稿上的区域提示字一并清掉，画面干净
            drawBaseTemplate();
            regionState.filter(r => r.done).forEach(paintCompletedGlow);
            api.setHostLine("四区尽染、光彩夺目！快点「落款」封入你的生辰纪念卡吧！");
          } else {
            api.setHostLine(`「${target.label}」上色极美！还差 ${remaining.length} 处就能大功告成。`);
          }
        }
        renderChips();
      }

      function startDraw(e) {
        drawing = true;
        const p = getPos(e);
        lastPt = p;
        applyBrushAt(p.x, p.y);
      }

      function moveDraw(e) {
        if (!drawing) return;
        e.preventDefault();
        const p = getPos(e);
        if (lastPt) {
          const dist = Math.hypot(p.x - lastPt.x, p.y - lastPt.y);
          const steps = Math.max(1, Math.ceil(dist / 10));
          for (let i = 1; i <= steps; i++) {
            applyBrushAt(
              lastPt.x + ((p.x - lastPt.x) * i) / steps,
              lastPt.y + ((p.y - lastPt.y) * i) / steps
            );
          }
        }
        lastPt = p;
      }

      function endDraw() { drawing = false; lastPt = null; }

      canvas.addEventListener("mousedown", startDraw);
      canvas.addEventListener("mousemove", moveDraw);
      window.addEventListener("mouseup", endDraw);
      canvas.addEventListener("touchstart", startDraw, { passive: false });
      canvas.addEventListener("touchmove", moveDraw, { passive: false });
      window.addEventListener("touchend", endDraw);
      api.registerCleanup(() => {
        window.removeEventListener("mouseup", endDraw);
        window.removeEventListener("touchend", endDraw);
      });

      stage.querySelectorAll(".swatch-btn").forEach((btn) => {
        btn.onclick = () => {
          stage.querySelectorAll(".swatch-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          activeColor = COLOR_MAP[btn.dataset.cid] || PALETTE[0];
          activeColorLabel.textContent = activeColor.name;
          window.JH.audio.playSfx("click");
        };
      });

      stage.querySelector("#btnClearCanvas").onclick = () => {
        resetAll();
        window.JH.audio.playSfx("page");
      };

      finishBtn.onclick = () => {
        if (finishBtn.disabled) return;
        // Add final vermilion seal & sparkles
        ctx.save();
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = i % 2 === 0 ? "#f8dfa5" : "#eb9da8";
          ctx.font = "14px serif";
          ctx.fillText("✦", 28 + Math.random() * 540, 26 + Math.random() * 215);
        }
        if (mode !== "star") {
          ctx.fillStyle = "#c94a38";
          ctx.fillRect(canvas.width - 52, canvas.height - 52, 34, 34);
          ctx.fillStyle = "#fff5e0";
          ctx.font = "bold 19px serif";
          ctx.textAlign = "center";
          ctx.fillText("朵", canvas.width - 35, canvas.height - 29);
        }
        ctx.restore();
        api.complete({ won: true, drawing: canvas.toDataURL("image/png") });
      };
    }

    return { mount, cleanup };
  }

  window.JH.RIDDLE_BANK = RIDDLE_BANK;
  window.JH.MINI_CATALOG = MINI_CATALOG;
  window.JH.minigames = createMiniGameManager();
})();
