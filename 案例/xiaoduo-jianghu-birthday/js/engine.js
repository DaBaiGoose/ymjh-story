(function () {
  window.JH = window.JH || {};
  window.JH.STORIES = window.JH.STORIES || [];

  const STORAGE_KEY = "xiaoduo_jianghu_birthday_v2";

  const defaultPersist = () => ({
    completed: {},
    affinity: {
      qingya: 1,
      fangsiming: 1,
      yaojuan: 1,
      muye: 1,
      suxingwen: 1,
      mowen: 1,
      xiaojutang: 1,
      caijucheng: 1,
      suzhenxue: 1,
      afafu: 1,
      ningning: 1,
      yinbuku: 1,
      baishuizhi: 1
    },
    keepsakes: [],
    drawings: [],
    wishes: [],
    saves: {}
  });

  function loadPersist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersist();
      const parsed = JSON.parse(raw);
      const base = defaultPersist();
      return { ...base, ...parsed, affinity: { ...base.affinity, ...(parsed.affinity || {}) } };
    } catch (_) {
      return defaultPersist();
    }
  }

  function savePersist(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  /* ===== Ambient Particles & Fireworks ===== */
  function startAmbientCanvas() {
    const canvas = document.getElementById("ambientCanvas");
    const ctx = canvas.getContext("2d");
    const app = document.getElementById("app");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.22 - Math.random() * 0.42,
      alpha: 0.25 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2
    }));

    let lastFrame = 0;
    function tick(ts) {
      requestAnimationFrame(tick);
      if (document.hidden || ts - lastFrame < 33) return;
      lastFrame = ts;
      ctx.clearRect(0, 0, w, h);
      const mood = app.dataset.mood || "night";
      particles.forEach((p) => {
        p.phase += 0.035;
        if (mood === "snow") {
          p.y += Math.abs(p.vy) * 1.4;
          p.x += Math.sin(p.phase) * 0.55;
        } else if (mood === "rain") {
          p.y += 4.6;
          p.x -= 0.7;
        } else {
          p.y += p.vy;
          p.x += Math.sin(p.phase) * 0.42 + p.vx;
        }

        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        if (mood === "rain") {
          ctx.strokeStyle = "rgba(182, 214, 240, 0.26)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3, p.y + 12);
          ctx.stroke();
        } else {
          const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
          const rgb = mood === "snow" ? "226, 242, 255" : mood === "star" ? "176, 198, 255" : "248, 212, 138";
          ctx.fillStyle = `rgba(${rgb}, ${a * 0.22})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${rgb}, ${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
    requestAnimationFrame(tick);
  }

  function createFireworksController() {
    const canvas = document.getElementById("fireworksCanvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const sparks = [];
    const colors = ["#f8dfa5", "#eb9da8", "#78c2d4", "#ff9d6e", "#b5f2d8", "#fff4d2"];
    let running = false;

    function burst(cx, cy) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 40; i++) {
        const ang = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.14;
        const spd = 1.7 + Math.random() * 4.2;
        sparks.push({
          x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          life: 1, decay: 0.013 + Math.random() * 0.012, color, size: 1.8 + Math.random() * 2.1
        });
      }
      window.JH.audio.playFireworkPop();
      if (!running) { running = true; loop(); }
    }

    function celebrate(count) {
      const n = count || 6;
      for (let i = 0; i < n; i++) {
        setTimeout(() => burst(w * (0.18 + Math.random() * 0.64), h * (0.14 + Math.random() * 0.34)), i * 310);
      }
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.044; s.vx *= 0.985; s.life -= s.decay;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = s.life * 0.3;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = s.life;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (sparks.length > 0) requestAnimationFrame(loop);
      else running = false;
    }

    return { burst, celebrate };
  }

  /* ===== Main AVG Engine ===== */
  function initEngine() {
    const persist = loadPersist();
    const fireworks = createFireworksController();
    startAmbientCanvas();

    const el = {
      app: document.getElementById("app"),
      bgCurrent: document.getElementById("bgCurrent"),
      bgNext: document.getElementById("bgNext"),
      countdownView: document.getElementById("countdownView"),
      cdDays: document.getElementById("cdDays"),
      cdHours: document.getElementById("cdHours"),
      cdMins: document.getElementById("cdMins"),
      cdSecs: document.getElementById("cdSecs"),
      cdWhisper: document.getElementById("cdWhisper"),
      btnEnterBirthday: document.getElementById("btnEnterBirthday"),
      btnSecretPreview: document.getElementById("btnSecretPreview"),
      unlockOverlay: document.getElementById("unlockOverlay"),
      dreamSky: document.getElementById("dreamSky"),
      btnSkipOpening: document.getElementById("btnSkipOpening"),
      hubView: document.getElementById("hubView"),
      storyView: document.getElementById("storyView"),
      finaleView: document.getElementById("finaleView"),
      letterEnvelopeStage: document.getElementById("letterEnvelopeStage"),
      envelopeWrap: document.getElementById("envelopeWrap"),
      btnOpenEnvelope: document.getElementById("btnOpenEnvelope"),
      envelopeTip: document.getElementById("envelopeTip"),
      finaleStage: document.getElementById("finaleStage"),
      distantWishes: document.getElementById("distantWishes"),
      scrollGrid: document.getElementById("scrollGrid"),
      btnBrand: document.getElementById("btnBrand"),
      brandTitle: document.getElementById("brandTitle"),
      btnAudio: document.getElementById("btnAudio"),
      audioLabel: document.getElementById("audioLabel"),
      btnMenu: document.getElementById("btnMenu"),
      toastStack: document.getElementById("toastStack"),
      sceneLocation: document.getElementById("sceneLocation"),
      presenceBar: document.getElementById("presenceBar"),
      choicePanel: document.getElementById("choicePanel"),
      dialogueCard: document.getElementById("dialogueCard"),
      dialogueFoot: document.getElementById("dialogueFoot"),
      speakerSeal: document.getElementById("speakerSeal"),
      speakerName: document.getElementById("speakerName"),
      speakerTitle: document.getElementById("speakerTitle"),
      speakerMood: document.getElementById("speakerMood"),
      dialogueText: document.getElementById("dialogueText"),
      btnNext: document.getElementById("btnNext"),
      finaleLead: document.getElementById("finaleLead"),
      finaleHeroLetter: document.getElementById("finaleHeroLetter"),
      finaleTabs: document.getElementById("finaleTabs"),
      finaleBlessingSpot: document.getElementById("finaleBlessingSpot"),
      finaleShowcase: document.getElementById("finaleShowcase"),
      wishInput: document.getElementById("wishInput"),
      btnReleaseLantern: document.getElementById("btnReleaseLantern"),
      wishEcho: document.getElementById("wishEcho"),
      btnDownloadCard: document.getElementById("btnDownloadCard"),
      btnMoreFireworks: document.getElementById("btnMoreFireworks"),
      btnNextScroll: document.getElementById("btnNextScroll"),
      btnFinaleHome: document.getElementById("btnFinaleHome"),
      drawerModal: document.getElementById("drawerModal"),
      drawerTitle: document.getElementById("drawerTitle"),
      drawerNav: document.getElementById("drawerNav"),
      drawerBody: document.getElementById("drawerBody"),
      btnCloseDrawer: document.getElementById("btnCloseDrawer")
    };

    const DISTANT_POSTCARDS = [
      { id: "qingya", from: "金陵 · 飞檐月下", text: "风起秦淮，灯火万家，只待小朵少侠提灯归来。生辰吉乐！" },
      { id: "fangsiming", from: "北疆 · 不闻春雪原", text: "雪原寒梅已开，我替你温着姜枣茶。新岁风雪，皆有我挡。" },
      { id: "suzhenxue", from: "洛镇 · 孔明灯畔", text: "愿你的每一盏天灯都乘风直上，岁岁安宁，喜乐常伴。" },
      { id: "afafu", from: "西域 · 大漠清风", text: "占风铎又响啦！小朵少侠，化作清风的我也在为你欢呼生辰快乐！" },
      { id: "yinbuku", from: "紫微山 · 百草楼", text: "我熬了三倍蜜糖的不苦药糖，愿你新岁百病不侵、无苦无忧。" },
      { id: "ningning", from: "无剑小镇 · 青石巷", text: "姐姐快回来看我剪的生辰红窗花！小镇的桂花糖糕永远给你留着！" },
      { id: "mowen", from: "天机楼 · 星灯下", text: "星盘偶有偏轨，天机楼的茶却永远替你留温。新岁多见山水，少遇风波。" },
      { id: "xiaojutang", from: "武当金顶 · 书案前", text: "小朵姐姐生辰快乐！明年《浪荡剑客》再写三百回，头号女侠还留给你！" }
    ];

    let countdownTimer = null;
    let previewUnlocked = false;
    let secretTapCount = 0;

    function getBirthdayTarget() {
      const now = new Date();
      // Target: Dec 8 00:00:00 of the current year (stays unlocked on & after Dec 8!)
      return new Date(now.getFullYear(), 11, 8, 0, 0, 0);
    }

    function isPreviewDirect() {
      if (window.JH_PREVIEW_DIRECT) return true;
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get("direct") === "1" || params.get("test") === "1") return true;
        if (window.location.hash && /preview|test|direct/i.test(window.location.hash)) return true;
      } catch (_) {}
      return false;
    }

    function isBirthdayUnlocked() {
      if (previewUnlocked || isPreviewDirect()) return true;
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get("preview") === "1" || params.get("unlock") === "1") return true;
      } catch (_) {}
      return Date.now() >= getBirthdayTarget().getTime();
    }

    let finishUnlock = null;

    function playUnlockTransition(afterFn) {
      if (finishUnlock) return;
      const ov = el.unlockOverlay;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timers = [];
      let revealed = false;
      let finished = false;
      const previousFocus = document.activeElement;
      const views = [el.countdownView, el.hubView, el.storyView, el.finaleView];
      const inertBefore = views.map(view => view.inert);
      views.forEach(view => { view.inert = true; });

      function reveal() {
        if (revealed) return;
        revealed = true;
        if (afterFn) afterFn();
        el.hubView.classList.add("cinematic-reveal");
      }

      function finish() {
        if (finished) return;
        finished = true;
        timers.forEach(clearTimeout);
        reveal();
        ov.hidden = true;
        ov.classList.remove("active", "phase-clear");
        document.body.classList.remove("dream-playing");
        el.hubView.classList.remove("cinematic-reveal");
        views.forEach((view, i) => { view.inert = inertBefore[i]; });
        document.removeEventListener("keydown", onOpeningKey);
        el.btnSkipOpening.onclick = null;
        finishUnlock = null;
        const focusTarget = !el.hubView.hidden ? el.hubView.querySelector("button") : previousFocus;
        if (focusTarget) focusTarget.focus({ preventScroll: true });
      }

      function onOpeningKey(e) {
        if (e.key === "Escape") { e.preventDefault(); finish(); }
      }

      finishUnlock = finish;
      ov.classList.remove("active", "phase-clear");
      ov.querySelector(".dream-scenery").style.backgroundImage = `url("${window.JH.BACKGROUNDS.jinling_stars}")`;
      el.dreamSky.replaceChildren();
      if (!reducedMotion) {
        const mobile = window.innerWidth <= 640;
        const lanternCount = mobile ? 42 : 60;
        const nearCount = mobile ? 6 : 10;
        const middleCount = mobile ? 14 : 20;
        for (let i = 0; i < lanternCount + 28; i++) {
          const item = document.createElement("i");
          const lantern = i < lanternCount;
          const near = lantern && i < nearCount;
          const middle = lantern && !near && i < nearCount + middleCount;
          item.className = lantern ? "dream-far-lantern" : "dream-star";
          const x = near
            ? (i % 2 === 0 ? 2 + Math.random() * 18 : 80 + Math.random() * 18)
            : 2 + ((i * 0.61803398875) % 1) * 96;
          item.style.setProperty("--x", `${x}%`);
          item.style.setProperty("--y", `${near ? 84 + Math.random() * 22 : middle ? 53 + Math.random() * 50 : lantern ? 12 + Math.random() * 78 : 5 + Math.random() * 88}%`);
          item.style.setProperty("--size", `${near ? (mobile ? 26 : 40) + Math.random() * 22 : middle ? 12 + Math.random() * 14 : 4 + Math.random() * 6}px`);
          item.style.setProperty("--rise", `${near ? -118 : middle ? -83 : -45}vh`);
          item.style.setProperty("--drift", `${(x < 50 ? 1 : -1) * (near ? 5 : 2)}vw`);
          item.style.setProperty("--glow", near ? ".88" : middle ? ".76" : ".58");
          item.style.setProperty("--delay", `${Math.random() * (near ? 1.1 : 0.7)}s`);
          el.dreamSky.appendChild(item);
        }
      }
      ov.hidden = false;
      document.body.classList.add("dream-playing");
      void ov.offsetWidth;
      ov.classList.add("active");
      window.JH.audio.playBgm("yueliangchuan");
      el.btnSkipOpening.onclick = finish;
      el.btnSkipOpening.focus({ preventScroll: true });
      document.addEventListener("keydown", onOpeningKey);
      timers.push(setTimeout(() => {
        reveal();
        ov.classList.add("phase-clear");
      }, reducedMotion ? 650 : 5200));
      timers.push(setTimeout(finish, reducedMotion ? 1000 : 6450));
    }

    function renderCountdownGate() {
      currentStory = null;
      currentNodeId = null;
      el.countdownView.hidden = false;
      el.hubView.hidden = true;
      el.storyView.hidden = true;
      el.finaleView.hidden = true;
      el.brandTitle.textContent = "江湖一梦";
      setBg("jinling_stars", "star");
      window.JH.audio.playBgm("yueliangchuan");

      function updateClock() {
        const target = getBirthdayTarget();
        const diff = target.getTime() - Date.now();
        const unlocked = isBirthdayUnlocked();

        if (diff <= 0 || unlocked) {
          el.cdDays.textContent = "00";
          el.cdHours.textContent = "00";
          el.cdMins.textContent = "00";
          el.cdSecs.textContent = "00";
          el.btnEnterBirthday.disabled = false;
          el.btnEnterBirthday.textContent = "启封赴约";
          el.cdWhisper.textContent = diff <= 0
            ? "约期已至，那封未拆的来信正等你亲启。"
            : "来信已可启封，故人正在金陵等你。";
          if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
          return;
        }

        const totalSec = Math.floor(diff / 1000);
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        const pad = (n) => String(n).padStart(2, "0");
        el.cdDays.textContent = pad(days);
        el.cdHours.textContent = pad(hours);
        el.cdMins.textContent = pad(mins);
        el.cdSecs.textContent = pad(secs);
        el.btnEnterBirthday.disabled = true;
        el.btnEnterBirthday.textContent = "尚待启封";
      }

      if (countdownTimer) clearInterval(countdownTimer);
      updateClock();
      countdownTimer = setInterval(updateClock, 1000);

      el.btnEnterBirthday.onclick = () => {
        if (!isBirthdayUnlocked()) return;
        if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
        playUnlockTransition(() => renderHub());
      };

      el.btnSecretPreview.onclick = () => {
        secretTapCount++;
        window.JH.audio.playSfx("click");
        if (secretTapCount >= 5) {
          previewUnlocked = true;
          secretTapCount = 0;
          toast("✦ 试阅印已启", "keepsake");
          window.JH.audio.playBondChime();
          updateClock();
        }
      };
    }

    let currentStory = null;
    let currentNodeId = null;
    let session = null;
    let bgKeyActive = null;
    let typewriterTimer = null;
    let typewriterFull = "";
    let typewriterOnDone = null;
    let isTyping = false;
    let instantTextMode = false;

    const CN_NUM = ["一", "二", "三", "四"];

    function toast(msg, variant) {
      const item = document.createElement("div");
      item.className = "toast-item " + (variant || "");
      item.textContent = msg;
      el.toastStack.appendChild(item);
      setTimeout(() => item.remove(), 2900);
    }

    function setBg(bgKey, mood) {
      if (mood) el.app.dataset.mood = mood;
      const url = window.JH.BACKGROUNDS[bgKey];
      if (!url || bgKeyActive === bgKey) return;
      bgKeyActive = bgKey;
      el.bgNext.style.backgroundImage = `url("${url}")`;
      el.bgNext.style.opacity = "1";
      setTimeout(() => {
        el.bgCurrent.style.backgroundImage = `url("${url}")`;
        el.bgNext.style.opacity = "0";
      }, 650);
    }

    function addAffinity(charId, delta) {
      if (!charId || !delta) return;
      persist.affinity[charId] = (persist.affinity[charId] || 0) + delta;
      if (session) session.storyAffinity[charId] = (session.storyAffinity[charId] || 0) + delta;
      savePersist(persist);
      const c = window.JH.CHARACTERS[charId];
      if (c && delta > 0) {
        toast(`♥ ${c.name} +${delta}`, "bond");
        window.JH.audio.playBondChime();
      }
    }

    function addKeepsake(ks) {
      if (!ks || !ks.id) return;
      if (!persist.keepsakes.some(k => k.id === ks.id)) {
        persist.keepsakes.push(ks);
        savePersist(persist);
      }
      if (session && !session.keepsakes.some(k => k.id === ks.id)) {
        session.keepsakes.push(ks);
      }
      toast(`✦ 得「${ks.name}」`, "keepsake");
      window.JH.audio.playSfx("bell");
    }

    function getTopHero(scopeAffinity) {
      const map = scopeAffinity || persist.affinity;
      const males = Object.values(window.JH.CHARACTERS).filter(c => c.isMaleLead);
      males.sort((a, b) => (map[b.id] || 0) - (map[a.id] || 0));
      return males[0];
    }

    // 并列第一：返回所有与最高分相同的男主，供结局让玩家亲选，避免数组顺序默认截胡
    function getTopHeroTies(scopeAffinity) {
      const map = scopeAffinity || persist.affinity;
      const males = Object.values(window.JH.CHARACTERS).filter(c => c.isMaleLead);
      const max = Math.max(0, ...males.map(c => map[c.id] || 0));
      return males.filter(c => (map[c.id] || 0) === max);
    }

    function interpolate(str) {
      if (!str) return "";
      const vars = (session && session.vars) || {};
      const topHero = getTopHero(session ? session.storyAffinity : persist.affinity);
      const dict = {
        sect: vars.sect || "江湖游侠",
        style: vars.style || "快意潇洒",
        fortune: vars.lastFortune || "上上吉签",
        topChar: topHero ? topHero.name : "清崖"
      };
      return String(str).replace(/\{\{(\w+)\}\}/g, (_, k) => dict[k] || "");
    }

    /* ===== Hub Rendering (≤15-char summary, ≤4-char buttons) ===== */
    function renderHub() {
      currentStory = null;
      currentNodeId = null;
      el.countdownView.hidden = true;
      el.hubView.hidden = false;
      el.storyView.hidden = true;
      el.finaleView.hidden = true;
      el.brandTitle.textContent = "江湖一梦";
      setBg("jinling_stars", "lantern");
      window.JH.audio.playBgm("yueliangchuan");

      el.scrollGrid.innerHTML = "";
      window.JH.STORIES.forEach((story, idx) => {
        const done = !!persist.completed[story.id];
        const hasSave = !!(persist.saves[story.id] && persist.saves[story.id].nodeId && !done);
        const castLine = story.cast
          .map(cid => window.JH.CHARACTERS[cid] && window.JH.CHARACTERS[cid].name)
          .filter(Boolean)
          .slice(0, 4)
          .join(" · ");

        const card = document.createElement("article");
        card.className = "scroll-card";
        card.style.backgroundImage = `url('${window.JH.BACKGROUNDS[story.coverBg] || ""}')`;
        card.innerHTML = `
          <div class="scroll-card-top">
            <span class="scroll-num">卷${CN_NUM[idx] || idx + 1}</span>
            <span class="scroll-cast-hint">${castLine}</span>
            ${done ? `<span class="scroll-done-dot">已圆满</span>` : ""}
          </div>
          <div class="scroll-card-bottom">
            <div class="scroll-card-text">
              <h2>${story.shortTitle}</h2>
              <p class="scroll-line">${story.summary}</p>
            </div>
            <div class="scroll-card-actions">
              ${hasSave ? `<button class="ghost-btn sm btn-resume" type="button">续梦</button>` : ""}
              <button class="primary-btn sm btn-start" type="button">${done ? "重游" : "启卷"}</button>
            </div>
          </div>
        `;
        card.onclick = (e) => {
          if (e.target.closest("button")) return;
          window.JH.audio.playSfx("page_long");
          startStory(story.id, hasSave);
        };
        card.querySelector(".btn-start").onclick = () => {
          window.JH.audio.playSfx("page_long");
          startStory(story.id, false);
        };
        const resumeBtn = card.querySelector(".btn-resume");
        if (resumeBtn) {
          resumeBtn.onclick = () => {
            window.JH.audio.playSfx("confirm");
            startStory(story.id, true);
          };
        }
        el.scrollGrid.appendChild(card);
      });
    }

    function startStory(storyId, resume) {
      const story = window.JH.STORIES.find(s => s.id === storyId);
      if (!story) return;
      currentStory = story;

      const saved = resume && persist.saves[storyId];
      if (saved && story.nodes[saved.nodeId]) {
        session = {
          vars: saved.vars || {},
          visited: saved.visited || {},
          log: saved.log || [],
          storyAffinity: saved.storyAffinity || {},
          keepsakes: saved.keepsakes || []
        };
        currentNodeId = saved.nodeId;
      } else {
        session = { vars: {}, visited: {}, log: [], storyAffinity: {}, keepsakes: [] };
        currentNodeId = story.startNode;
      }

      el.hubView.hidden = true;
      el.finaleView.hidden = true;
      el.storyView.hidden = false;
      el.brandTitle.textContent = story.shortTitle;
      // 进入新故事：即使与上个故事是同一首曲子，也从开头重新播放
      window.JH.audio.playBgm(story.bgm || "jiangnan_night", { restart: true });
      renderNode(currentNodeId);
    }

    function persistCurrentSession() {
      if (!currentStory || !session || !currentNodeId) return;
      persist.saves[currentStory.id] = {
        nodeId: currentNodeId,
        vars: session.vars,
        visited: session.visited,
        log: session.log.slice(-60),
        storyAffinity: session.storyAffinity,
        keepsakes: session.keepsakes
      };
      savePersist(persist);
    }

    function renderPresence(node) {
      el.presenceBar.innerHTML = "";
      let list = [];
      if (Array.isArray(node.characters) && node.characters.length) {
        list = node.characters;
      } else if (node.speaker && window.JH.CHARACTERS[node.speaker]) {
        list = [{ id: node.speaker }];
      }
      if (list.length <= 1) return; // Single speaker already shown cleanly on dialogue nameplate

      list.slice(0, 4).forEach((entry) => {
        const cid = typeof entry === "string" ? entry : entry.id;
        const c = window.JH.CHARACTERS[cid];
        if (!c) return;
        const tag = document.createElement("span");
        tag.className = "presence-tag" + (cid === node.speaker ? " active" : "");
        tag.style.setProperty("--tag-accent", c.accent || "#e6bd72");
        tag.innerHTML = `<span class="presence-dot"></span>${c.name}`;
        el.presenceBar.appendChild(tag);
      });
    }

    function typeText(text, onDone) {
      if (typewriterTimer) clearInterval(typewriterTimer);
      typewriterFull = text;
      typewriterOnDone = onDone || null;
      if (instantTextMode) {
        el.dialogueText.textContent = text;
        isTyping = false;
        if (typewriterOnDone) { const fn = typewriterOnDone; typewriterOnDone = null; fn(); }
        return;
      }
      isTyping = true;
      el.dialogueText.textContent = "";
      let idx = 0;
      typewriterTimer = setInterval(() => {
        idx += 2;
        el.dialogueText.textContent = text.slice(0, idx);
        if (idx >= text.length) {
          clearInterval(typewriterTimer);
          typewriterTimer = null;
          isTyping = false;
          if (typewriterOnDone) { const fn = typewriterOnDone; typewriterOnDone = null; fn(); }
        }
      }, 20);
    }

    function finishTypingImmediately() {
      if (!isTyping) return false;
      if (typewriterTimer) clearInterval(typewriterTimer);
      typewriterTimer = null;
      el.dialogueText.textContent = typewriterFull;
      isTyping = false;
      if (typewriterOnDone) { const fn = typewriterOnDone; typewriterOnDone = null; fn(); }
      return true;
    }

    function renderNode(nodeId) {
      const node = currentStory.nodes[nodeId];
      if (!node) { renderFinale(); return; }
      currentNodeId = nodeId;
      const firstVisit = !session.visited[nodeId];
      session.visited[nodeId] = true;

      if (node.bg || node.mood) setBg(node.bg || currentStory.coverBg, node.mood);
      if (node.bgm) window.JH.audio.playBgm(node.bgm);
      if (node.sfx) window.JH.audio.playSfx(node.sfx);
      if (node.fireworks) fireworks.celebrate(4);

      if (firstVisit) {
        if (node.setVars) Object.assign(session.vars, node.setVars);
        if (node.affinity) Object.entries(node.affinity).forEach(([cid, v]) => addAffinity(cid, v));
        if (node.keepsake) addKeepsake(node.keepsake);
      }

      if (node.ending) {
        persistCurrentSession();
        renderFinale(node);
        return;
      }

      el.sceneLocation.textContent = interpolate(node.location || currentStory.shortTitle);
      renderPresence(node);

      const sp = node.speaker && window.JH.CHARACTERS[node.speaker];
      const accent = (sp && sp.accent) || "#e6bd72";
      el.dialogueCard.style.setProperty("--speaker-accent", accent);

      if (sp) {
        el.speakerSeal.hidden = false;
        el.speakerSeal.textContent = sp.seal || sp.name[0];
        el.speakerName.textContent = sp.name;
        el.speakerTitle.hidden = false;
        el.speakerTitle.textContent = sp.title;
      } else {
        el.speakerSeal.hidden = true;
        el.speakerName.textContent = node.speakerLabel || "旁白";
        el.speakerTitle.hidden = true;
      }

      const activeCharEntry = Array.isArray(node.characters)
        ? node.characters.find(c => (typeof c === "string" ? c : c.id) === node.speaker)
        : null;
      const moodLabel = (activeCharEntry && activeCharEntry.mood) || "";
      if (moodLabel) {
        el.speakerMood.hidden = false;
        el.speakerMood.textContent = moodLabel;
      } else {
        el.speakerMood.hidden = true;
      }

      const fullText = interpolate(node.text || "");
      session.log.push({ speaker: el.speakerName.textContent, text: fullText });

      el.choicePanel.hidden = true;
      el.choicePanel.innerHTML = "";
      el.dialogueFoot.hidden = true;

      persistCurrentSession();

      function showActionsAfterText() {
        if (node.hubCheck) {
          const allDone = node.hubCheck.requiredFlags.every(f => !!session.vars[f]);
          if (allDone && node.hubCheck.allDoneNext) {
            el.dialogueFoot.hidden = false;
            el.btnNext.textContent = "赴终约";
            el.btnNext.onclick = () => {
              window.JH.audio.playSfx("confirm");
              renderNode(node.hubCheck.allDoneNext);
            };
            return;
          }
        }

        if (node.minigame) {
          el.dialogueFoot.hidden = false;
          el.btnNext.textContent = node.minigame.cta || "入局";
          el.btnNext.onclick = () => {
            window.JH.audio.playSfx("confirm");
            window.JH.minigames.mount(node.minigame, (res) => {
              const failed = !!(res && res.won === false);
              if (res && res.fortune) session.vars.lastFortune = res.fortune.rank;
              if (res && res.drawing) {
                persist.drawings.push({ title: currentStory.shortTitle, dataUrl: res.drawing });
                if (persist.drawings.length > 8) persist.drawings.splice(0, persist.drawings.length - 8);
                session.vars.latestDrawing = res.drawing;
                savePersist(persist);
              }
              if (!failed && node.minigame.rewardAffinity) {
                Object.entries(node.minigame.rewardAffinity).forEach(([cid, v]) => addAffinity(cid, v));
              }
              if (!failed && node.minigame.rewardKeepsake) addKeepsake(node.minigame.rewardKeepsake);
              if (failed && node.minigame.failKeepsake) addKeepsake(node.minigame.failKeepsake);
              const nextTarget = failed && node.minigame.failNext
                ? node.minigame.failNext
                : (node.minigame.next || node.next);
              renderNode(nextTarget);
            });
          };
          return;
        }

        if (Array.isArray(node.choices) && node.choices.length) {
          const visible = node.choices.filter(ch => {
            if (ch.requireFlag && !session.vars[ch.requireFlag]) return false;
            if (ch.hideIfFlag && session.vars[ch.hideIfFlag]) return false;
            return true;
          });
          if (visible.length) {
            el.choicePanel.hidden = false;
            el.dialogueFoot.hidden = true;
            el.choicePanel.innerHTML = "";
            visible.forEach((ch, idx) => {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "choice-btn";
              const isCharm = ch.tag && /撩|心动|温柔|偏爱|直球|傲娇/.test(ch.tag);
              btn.innerHTML = `
                <span class="choice-index">0${idx + 1}</span>
                <span class="choice-text">${interpolate(ch.label)}</span>
                ${ch.tag ? `<span class="choice-tag ${isCharm ? "charm" : ""}">${ch.tag}</span>` : ""}
              `;
              btn.onclick = (e) => {
                e.stopPropagation();
                window.JH.audio.playSfx("select");
                if (ch.setVars) Object.assign(session.vars, ch.setVars);
                if (ch.affinity) Object.entries(ch.affinity).forEach(([cid, v]) => addAffinity(cid, v));
                if (ch.keepsake) addKeepsake(ch.keepsake);
                renderNode(ch.next);
              };
              el.choicePanel.appendChild(btn);
            });
            el.choicePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            return;
          }
        }

        el.dialogueFoot.hidden = false;
        el.btnNext.textContent = "继续";
        el.btnNext.onclick = () => {
          window.JH.audio.playSfx("click");
          renderNode(node.next);
        };
      }

      typeText(fullText, showActionsAfterText);

      el.dialogueCard.onclick = (e) => {
        if (e.target.closest("button")) return;
        if (finishTypingImmediately()) return;
        if (!el.dialogueFoot.hidden) el.btnNext.click();
      };
    }

    function renderFinale(endingNode) {
      persist.completed[currentStory.id] = true;
      delete persist.saves[currentStory.id];
      savePersist(persist);

      el.storyView.hidden = true;
      el.hubView.hidden = true;
      el.countdownView.hidden = true;
      el.finaleView.hidden = false;
      setBg(endingNode && endingNode.bg ? endingNode.bg : "jinling_stars", "festive");
      window.JH.audio.playBgm("qianzhandeng");

      // Phase 1: Sealed red-wax birthday letter animation
      el.letterEnvelopeStage.hidden = false;
      el.envelopeWrap.classList.remove("opened");
      el.envelopeTip.textContent = "轻触火漆 · 拆封远方生辰来信";
      el.finaleStage.hidden = true;
      el.finaleStage.classList.remove("unfolding");
      el.distantWishes.innerHTML = "";

      const finaleAffinity = session.storyAffinity && Object.keys(session.storyAffinity).length ? session.storyAffinity : persist.affinity;
      let topHero = getTopHero(finaleAffinity);
      el.finaleLead.textContent = interpolate((endingNode && endingNode.lead) || "山河万里，今夜为你停驻。");

      // 并列第一：拆封前让玩家亲手挑最想拆的那封信，避免按数组顺序默认截胡
      const tiedHeroes = getTopHeroTies(finaleAffinity);
      let winnerChosen = tiedHeroes.length === 1;
      if (!winnerChosen) {
        el.envelopeTip.textContent = "✦ 并列心动 · 今夜先拆哪一封火漆？";
        const pickBar = document.createElement("div");
        pickBar.className = "finale-tie-picker";
        pickBar.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px;";
        tiedHeroes.forEach(c => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = `${c.seal} · ${c.name}`;
          btn.style.cssText = "padding:8px 16px;border-radius:999px;border:1px solid " + c.accent + ";background:rgba(255,255,255,.85);color:#4a3b2c;font-size:14px;cursor:pointer;";
          btn.onclick = () => {
            topHero = c;
            winnerChosen = true;
            pickBar.remove();
            el.btnOpenEnvelope.click();
          };
          pickBar.appendChild(btn);
        });
        el.envelopeTip.parentNode.insertBefore(pickBar, el.envelopeTip.nextSibling);
      }

      el.btnOpenEnvelope.onclick = () => {
        if (!winnerChosen) return;
        if (el.envelopeWrap.classList.contains("opened")) return;
        el.envelopeWrap.classList.add("opened");
        el.envelopeTip.textContent = "火漆已启 · 远方星信正展开……";
        window.JH.audio.playSfx("page_long");
        window.JH.audio.playBondChime();

        setTimeout(() => {
          el.letterEnvelopeStage.hidden = true;
          el.finaleStage.hidden = false;
          el.finaleStage.classList.add("unfolding");
          fireworks.celebrate(8);

          // Float in heartfelt distant wishes one by one like an RPG ending credits sequence
          el.distantWishes.innerHTML = "";
          DISTANT_POSTCARDS.forEach((card, i) => {
            const c = window.JH.CHARACTERS[card.id] || { name: "江湖故人", accent: "#e6bd72" };
            const item = document.createElement("div");
            item.className = "distant-wish-item";
            item.style.setProperty("--wish-accent", c.accent);
            item.style.animationDelay = `${i * 0.42}s`;
            item.innerHTML = `
              <div class="distant-wish-head"><strong>${c.name}</strong><span>${card.from}</span></div>
              <p class="distant-wish-text">${card.text}</p>
            `;
            el.distantWishes.appendChild(item);
            if (i > 0 && i < 4) {
              setTimeout(() => window.JH.audio.playSfx("bell"), i * 420);
            }
          });
        }, 950);
      };

      el.finaleHeroLetter.innerHTML = `
        <div class="hero-letter-head">
          <span class="seal-badge" style="background:${topHero.accent}">${topHero.seal}</span>
          <h3>${topHero.name} · 私藏生辰信</h3>
        </div>
        <p>${topHero.finaleLetter.replace(/\n/g, "<br>")}</p>
      `;

      const ensemble = (currentStory.cast || ["qingya", "fangsiming", "yaojuan", "muye"])
        .filter(cid => cid !== topHero.id && window.JH.CHARACTERS[cid])
        .slice(0, 4);

      el.finaleTabs.innerHTML = "";
      function selectTab(cid) {
        const c = window.JH.CHARACTERS[cid];
        el.finaleTabs.querySelectorAll(".tab-chip").forEach(b => b.classList.toggle("active", b.dataset.cid === cid));
        el.finaleBlessingSpot.textContent = `${c.name}：${c.whisper}`;
      }
      ensemble.forEach((cid, i) => {
        const c = window.JH.CHARACTERS[cid];
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "tab-chip" + (i === 0 ? " active" : "");
        chip.dataset.cid = cid;
        chip.textContent = c.name;
        chip.onclick = () => selectTab(cid);
        el.finaleTabs.appendChild(chip);
      });
      if (ensemble.length) selectTab(ensemble[0]);

      // 只展示本卷亲手绘制的作品：没玩过绘画小游戏的卷（如卷二、卷四）不显示
      const latestDraw = session.vars.latestDrawing || null;
      const drawLabel = { wujian: "彩绘天灯", dangpu: "彩绘寿糕", xinglv: "命星图", yuegao: "生辰彩券" }[currentStory.id] || "生辰画作";
      const drawNote = currentStory.id === "yuegao" ? "刮开的三彩" : "亲笔";
      el.finaleShowcase.innerHTML = `
        ${session.keepsakes.map(k => `<span class="keepsake-pill">✦ ${k.name}</span>`).join("")}
        ${latestDraw ? `<figure class="drawing-frame"><img class="drawing-preview" src="${latestDraw}" alt="${drawLabel}"><figcaption>${drawLabel} · ${drawNote}</figcaption></figure>` : ""}
      `;

      el.wishInput.value = "";
      el.wishEcho.hidden = true;
      el.btnReleaseLantern.onclick = () => {
        const wish = el.wishInput.value.trim() || "岁岁安澜，万事胜意";
        persist.wishes.push(wish);
        savePersist(persist);
        el.wishEcho.hidden = false;
        el.wishEcho.textContent = `✦ 星灯已升：「${wish}」`;
        window.JH.audio.playSfx("bell");
        fireworks.celebrate(7);
      };

      el.btnMoreFireworks.onclick = () => fireworks.celebrate(6);
      el.btnDownloadCard.onclick = () => downloadBirthdayCard(currentStory, topHero, el.wishInput.value.trim(), latestDraw);

      const curIdx = window.JH.STORIES.findIndex(s => s.id === currentStory.id);
      const nextStory = window.JH.STORIES[(curIdx + 1) % window.JH.STORIES.length];
      el.btnNextScroll.onclick = () => { window.JH.audio.playSfx("page_long"); startStory(nextStory.id, false); };
      el.btnFinaleHome.onclick = () => { window.JH.audio.playSfx("back"); renderHub(); };
    }

    function escapeXml(s) {
      return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&apos;" }[m]));
    }

    async function downloadBirthdayCard(story, hero, wish, drawingDataUrl) {
      if (el.btnDownloadCard.disabled) return;
      el.btnDownloadCard.disabled = true;
      el.btnDownloadCard.textContent = "制卡中";
      let imageUrl = null;
      try {
        const wishText = wish || "岁岁安澜，自由明媚";
        const keepsakeText = (session.keepsakes || []).map(k => k.name).join(" · ") || "江湖吉印";
        const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#13192b"/><stop offset="100%" stop-color="#271928"/></linearGradient></defs>
  <rect width="900" height="560" rx="24" fill="url(#g)"/>
  <rect x="22" y="22" width="856" height="516" rx="16" fill="none" stroke="#e6bd72" stroke-opacity="0.5" stroke-width="2"/>
  <rect x="772" y="48" width="64" height="64" rx="10" fill="#c94a38"/>
  <text x="804" y="76" text-anchor="middle" fill="#fff5e0" font-size="18" font-family="serif" font-weight="bold">生辰</text>
  <text x="804" y="100" text-anchor="middle" fill="#fff5e0" font-size="18" font-family="serif" font-weight="bold">吉乐</text>
  <text x="64" y="88" fill="#e6bd72" font-size="18" font-family="serif" letter-spacing="4">江湖一梦 · ${escapeXml(story.shortTitle)}</text>
  <text x="64" y="148" fill="#fff4d6" font-size="40" font-family="serif" font-weight="bold">小朵少侠，生辰快乐</text>
  <text x="64" y="218" fill="#f3c6cf" font-size="20" font-family="serif" font-weight="bold">${escapeXml(hero.name)} 寄语</text>
  <text x="64" y="256" fill="#f4ecdc" font-size="18" font-family="serif">${escapeXml(hero.whisper.slice(0, 34))}</text>
  <text x="64" y="288" fill="#f4ecdc" font-size="18" font-family="serif">${escapeXml(hero.whisper.slice(34))}</text>
  <text x="64" y="366" fill="#a8e8dc" font-size="17" font-family="serif">信物：${escapeXml(keepsakeText)}</text>
  <text x="64" y="414" fill="#f8dfa5" font-size="19" font-family="serif">星愿：「${escapeXml(wishText)}」</text>
  ${drawingDataUrl ? `<image href="${drawingDataUrl}" x="560" y="320" width="276" height="145" preserveAspectRatio="xMidYMid meet"/>` : ""}
  <text x="64" y="502" fill="#b9b1a1" font-size="14" font-family="serif">今夜山河，为你停驻</text>
</svg>`;
        imageUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
        const image = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error("Birthday card image could not be loaded."));
          img.src = imageUrl;
        });
        const canvas = document.createElement("canvas");
        canvas.width = 1800;
        canvas.height = 1120;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Birthday card canvas is unavailable.");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const png = await new Promise((resolve, reject) => {
          canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Birthday card PNG could not be created.")), "image/png");
        });
        const url = URL.createObjectURL(png);
        const a = document.createElement("a");
        a.href = url;
        a.download = `小朵生辰卡_${story.id}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        toast("✦ 生辰卡已生成", "keepsake");
      } catch (error) {
        console.error("Birthday card export failed:", error);
        toast("制卡未成，请重试");
      } finally {
        if (imageUrl) URL.revokeObjectURL(imageUrl);
        el.btnDownloadCard.disabled = false;
        el.btnDownloadCard.textContent = "存卡";
      }
    }

    /* ===== Unified Hidden-by-default Drawer (卷匣) ===== */
    function openDrawer(tabMode) {
      el.drawerModal.hidden = false;
      window.JH.audio.playSfx("page");

      const tabs = [
        { id: "affinity", label: "羁绊" },
        { id: "keepsakes", label: "行囊" },
        { id: "arcade", label: "游艺" }
      ];
      if (currentStory) {
        tabs.push({ id: "log", label: "行笺" });
        tabs.push({ id: "speed", label: instantTextMode ? "逐字" : "瞬显" });
        tabs.push({ id: "home", label: "卷首" });
      } else if (el.countdownView.hidden) {
        tabs.push({ id: "replay_door", label: "重映" });
        tabs.push({ id: "lock", label: "封缄" });
      }

      el.drawerNav.innerHTML = "";
      tabs.forEach((t) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tab-chip" + (t.id === tabMode ? " active" : "");
        b.textContent = t.label;
        b.onclick = () => {
          if (t.id === "speed") {
            instantTextMode = !instantTextMode;
            if (instantTextMode) finishTypingImmediately();
            openDrawer(tabMode);
            return;
          }
          if (t.id === "home") {
            el.drawerModal.hidden = true;
            renderHub();
            return;
          }
          if (t.id === "replay_door") {
            el.drawerModal.hidden = true;
            playUnlockTransition(() => renderHub());
            return;
          }
          if (t.id === "lock") {
            el.drawerModal.hidden = true;
            previewUnlocked = false;
            renderCountdownGate();
            return;
          }
          openDrawer(t.id);
        };
        el.drawerNav.appendChild(b);
      });

      el.drawerBody.innerHTML = "";

      if (tabMode === "affinity") {
        el.drawerTitle.textContent = "羁绊";
        const grid = document.createElement("div");
        grid.className = "bond-grid";
        Object.values(window.JH.CHARACTERS)
          .filter(c => c.isMaleLead || c.inCodex)
          .forEach((c) => {
            const val = persist.affinity[c.id] || 0;
            const pct = Math.min(100, val * 12);
            const unlocked = val >= (c.whisperUnlock || 3);
            const card = document.createElement("div");
            card.className = "bond-card";
            card.style.setProperty("--card-accent", c.accent);
            card.innerHTML = `
              <div class="bond-card-top">
                <span class="seal-badge" style="background:${c.accent}">${c.seal}</span>
                <div style="flex:1;">
                  <strong style="color:var(--gold-bright);">${c.name}</strong>
                  <span style="color:var(--muted);font-size:0.78rem;margin-left:6px;">♥ ${val}</span>
                  <div class="bond-bar"><div class="bond-bar-fill" style="width:${pct}%"></div></div>
                </div>
              </div>
              <p class="bond-whisper">${unlocked ? c.whisper : c.bio}</p>
            `;
            grid.appendChild(card);
          });
        el.drawerBody.appendChild(grid);
      } else if (tabMode === "keepsakes") {
        el.drawerTitle.textContent = "行囊";
        if (!persist.keepsakes.length && !persist.drawings.length) {
          el.drawerBody.innerHTML = `<p style="color:var(--muted);margin:0;">行囊尚空，启卷即得信物。</p>`;
        } else {
          if (persist.keepsakes.length) {
            const grid = document.createElement("div");
            grid.className = "bond-grid";
            persist.keepsakes.forEach((k) => {
              const card = document.createElement("div");
              card.className = "bond-card";
              card.innerHTML = `<strong style="color:#a8efe3;">✦ ${k.name}</strong><p class="bond-whisper">${k.desc || ""}</p>`;
              grid.appendChild(card);
            });
            el.drawerBody.appendChild(grid);
          }
          if (persist.drawings.length) {
            const row = document.createElement("div");
            row.className = "finale-showcase";
            persist.drawings.slice(-4).forEach((d) => {
              const img = document.createElement("img");
              img.src = d.dataUrl;
              img.alt = d.title;
              img.className = "drawing-preview";
              row.appendChild(img);
            });
            el.drawerBody.appendChild(row);
          }
        }
      } else if (tabMode === "arcade") {
        el.drawerTitle.textContent = "游艺";
        const grid = document.createElement("div");
        grid.className = "arcade-grid";
        window.JH.MINI_CATALOG.forEach((item) => {
          const c = window.JH.CHARACTERS[item.host];
          const card = document.createElement("div");
          card.className = "arcade-card";
          card.innerHTML = `<h3>${item.title}</h3><p>${item.desc}</p><button type="button" class="primary-btn sm">试玩</button>`;
          card.querySelector("button").onclick = () => {
            el.drawerModal.hidden = true;
            window.JH.minigames.mount(
              { type: item.id, title: item.title, host: item.host, introLine: `${c.name}奉陪到底。` },
              (res) => {
                if (res && res.drawing) {
                  persist.drawings.push({ title: "游艺墨宝", dataUrl: res.drawing });
                  if (persist.drawings.length > 8) persist.drawings.splice(0, persist.drawings.length - 8);
                  savePersist(persist);
                }
                addAffinity(item.host, 1);
              }
            );
          };
          grid.appendChild(card);
        });
        el.drawerBody.appendChild(grid);
      } else if (tabMode === "log") {
        el.drawerTitle.textContent = "行笺";
        const logs = (session && session.log) || [];
        if (!logs.length) {
          el.drawerBody.innerHTML = `<p style="color:var(--muted);margin:0;">暂无记录。</p>`;
        } else {
          logs.slice().reverse().forEach((entry) => {
            const div = document.createElement("div");
            div.className = "log-item";
            div.innerHTML = `<strong>${entry.speaker}</strong><p>${entry.text}</p>`;
            el.drawerBody.appendChild(div);
          });
        }
      }
    }

    el.btnAudio.setAttribute("aria-pressed", String(window.JH.audio.enabled));
    el.audioLabel.textContent = window.JH.audio.enabled ? "静音" : "启乐";
    el.btnAudio.onclick = () => {
      const on = window.JH.audio.toggle();
      el.btnAudio.setAttribute("aria-pressed", String(on));
      el.audioLabel.textContent = on ? "静音" : "启乐";
    };
    el.btnBrand.onclick = () => {
      window.JH.minigames.cleanup();
      document.getElementById("minigameModal").hidden = true;
      if (isBirthdayUnlocked()) renderHub();
      else renderCountdownGate();
    };
    el.btnMenu.onclick = () => {
      if (!isBirthdayUnlocked() && !el.countdownView.hidden) {
        toast("十二月初八启封后可开卷匣", "bond");
        return;
      }
      openDrawer("affinity");
    };
    el.btnCloseDrawer.onclick = () => { el.drawerModal.hidden = true; };
    el.drawerModal.onclick = (e) => { if (e.target === el.drawerModal) el.drawerModal.hidden = true; };

    window.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.code === "Space" || e.code === "Enter") {
        if (!el.storyView.hidden && document.getElementById("minigameModal").hidden && el.drawerModal.hidden) {
          e.preventDefault();
          if (finishTypingImmediately()) return;
          if (!el.dialogueFoot.hidden) el.btnNext.click();
        }
      }
    });

    // Test / direct preview entry skips countdown lock immediately; normal entry greets with Dec 8 gate
    if (isPreviewDirect()) {
      previewUnlocked = true;
      renderHub();
    } else {
      renderCountdownGate();
    }

    // 优化版：首屏就绪后，后台串行预取其余场景图与关键BGM，切场景不空白
    if (window.JH.preloadAssets) window.JH.preloadAssets();
  }

  document.addEventListener("DOMContentLoaded", initEngine);
})();
