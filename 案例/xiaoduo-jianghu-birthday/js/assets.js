(function () {
  window.JH = window.JH || {};

  const ASSET_ROOT = "assets/jianghu";

  const BACKGROUNDS = {
    lotus: ASSET_ROOT + "/网络搜集/横屏场景/01_江南_曲院风荷_来源称_1920x1018.webp",
    blossom: ASSET_ROOT + "/网络搜集/横屏场景/02_江南_花叶共生_来源称_1920x1018.webp",
    bamboo_night: ASSET_ROOT + "/网络搜集/横屏场景/03_江南_云栖竹径夜景_来源称_1920x1018.webp",
    umbrella_shop: ASSET_ROOT + "/网络搜集/横屏场景/04_江南_油纸伞店_来源称_1920x1018.webp",
    boat_water: ASSET_ROOT + "/网络搜集/横屏场景/05_江南_泛舟水上_来源称_1920x1018.webp",
    jinling_maple: ASSET_ROOT + "/网络搜集/横屏场景/06_金陵_鼓楼大街观枫_来源称_1920x1018.webp",
    jinling_stars: ASSET_ROOT + "/网络搜集/横屏场景/07_金陵_楼顶观星_来源称_1920x1018.webp",
    jinling_dawn: ASSET_ROOT + "/网络搜集/横屏场景/08_金陵_楼顶天亮_来源称_1920x1018.webp",
    ferry_maple: ASSET_ROOT + "/网络搜集/横屏场景/09_风陵渡口_红叶村落_来源称_1920x1018.webp",
    rain_wine: ASSET_ROOT + "/网络搜集/横屏场景/10_雨中_墙角酒坛_来源称_1920x1018.webp",
    anxiang_ripple: ASSET_ROOT + "/网络搜集/横屏场景/11_暗香_水面涟漪_来源称_1480x832.webp",
    wp_snow_terrace: "assets/wallpapers/snow_pines.webp",
    wp_moon_court: "assets/wallpapers/violet_lake.webp",
    wp_moon_blossoms: "assets/wallpapers/moonlit_blossoms.webp",
    wp_star_mirror: "assets/wallpapers/starlit_mirror.webp",
    wp_lantern_festival: "assets/wallpapers/lantern_festival.webp"
  };

  const BGM = {
    qianzhandeng: ASSET_ROOT + "/bgm/qianzhandeng.ogg",
    jiangnan_night: ASSET_ROOT + "/bgm/jiangnan_night.ogg",
    yueliangchuan: ASSET_ROOT + "/bgm/yueliangchuan.ogg",
    qixi: ASSET_ROOT + "/bgm/qixi.ogg",
    qingchengshan: ASSET_ROOT + "/bgm/space_qingchengshan.ogg",
    miaohui: ASSET_ROOT + "/bgm/miaohui.ogg",
    dengtianlu: ASSET_ROOT + "/bgm/dengtianlu.ogg",
    login: ASSET_ROOT + "/bgm/login_theme.ogg",
    yuanxiao: ASSET_ROOT + "/兼容版音频/yuanxiao_2025_浏览器兼容.ogg"
  };

  const SFX = {
    click: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/01_轻点.ogg",
    select: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/02_短促选择.ogg",
    confirm: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/04_确认.ogg",
    big_confirm: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/05_重要确认.ogg",
    back: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/06_返回.ogg",
    pluck: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/07_轻拨.ogg",
    chime: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/08_清脆提示.ogg",
    page: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/10_翻纸短.ogg",
    page_long: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/11_翻纸长.ogg",
    bell: ASSET_ROOT + "/网络搜集/音效/浏览器备选_MP3/15_悦耳铃音.ogg"
  };

  class AudioSystem {
    constructor() {
      this.enabled = true;
      this.bgmEl = new Audio();
      this.bgmEl.loop = true;
      this.bgmEl.volume = 0.36;
      this.currentBgmKey = null;
      this.bgmTracks = new Map();
      this.ctx = null;

      const resumeOnGesture = () => {
        if (!this.enabled) return;
        this.ensureContext();
        if (this.currentBgmKey && this.bgmEl.paused) this.resumeBgm();
      };
      document.addEventListener("pointerdown", resumeOnGesture, { passive: true });
      document.addEventListener("touchend", resumeOnGesture, { passive: true });
      document.addEventListener("keydown", resumeOnGesture);
    }

    resumeBgm() {
      if (!this.enabled || !this.currentBgmKey) return;
      try {
        const p = this.bgmEl.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }

    ensureContext() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.ensureContext();
        this.playBgm(this.currentBgmKey || "yueliangchuan");
        this.playTone(523.25, 0.14, "sine", 0.08);
      } else {
        this.bgmEl.pause();
      }
      return this.enabled;
    }

    // options.restart = true 时强制从头播放（用于进入新故事）
    // 同一首曲子重复调用且未要求 restart：不打断，继续播放（故事内连贯）
    // 切换到另一首曲子：一律从头开始，避免接着上一个故事或上一场景的进度播
    playBgm(key, options) {
      if (!key || !BGM[key]) return;
      const restart = !!(options && options.restart);
      const src = BGM[key];
      let track = this.bgmTracks.get(src);
      if (!track) {
        track = this.bgmTracks.size ? new Audio() : this.bgmEl;
        track.loop = true;
        track.volume = this.bgmEl.volume;
        track.src = src;
        this.bgmTracks.set(src, track);
      }
      const switched = this.bgmEl !== track;
      if (switched) {
        this.bgmEl.pause();
        track.volume = this.bgmEl.volume;
        this.bgmEl = track;
      }
      const sameTrack = !switched && this.currentBgmKey === key;
      this.currentBgmKey = key;

      if (sameTrack && !restart) {
        if (this.enabled && this.bgmEl.paused) this.resumeBgm();
        return;
      }
      // 换曲 / 重播：回到开头再放
      try {
        if (this.bgmEl.currentTime > 0.01) this.bgmEl.currentTime = 0;
      } catch (_) {}
      if (this.enabled) this.resumeBgm();
    }

    playSfx(key) {
      if (!this.enabled) return;
      const src = SFX[key];
      if (!src) return;
      try {
        const el = new Audio(src);
        el.volume = key === "bell" ? 0.5 : 0.38;
        const p = el.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }

    playTone(freq, duration, type, gainVal) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal || 0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.4));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (duration || 0.4) + 0.03);
    }

    playGuqinNote(freq, sustain) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const dur = sustain || 1.75;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.24, now + 0.012);
      master.gain.exponentialRampToValueAtTime(0.08, now + 0.38);
      master.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(680, now + dur * 0.85);
      master.connect(filter);
      filter.connect(ctx.destination);

      // Fundamental + warm octave & fifth harmonic for authentic plucked silk-string guqin tone
      [
        { mult: 0.5, type: "sine", gain: 0.22 },
        { mult: 1.0, type: "triangle", gain: 0.68 },
        { mult: 2.0, type: "sine", gain: 0.22 },
        { mult: 3.0, type: "sine", gain: 0.07 }
      ].forEach((h) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = h.type;
        osc.frequency.setValueAtTime(freq * h.mult, now);
        osc.frequency.exponentialRampToValueAtTime(freq * h.mult * 1.004, now + 0.07);
        osc.frequency.exponentialRampToValueAtTime(freq * h.mult, now + 0.26);
        g.gain.value = h.gain;
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + dur + 0.04);
      });
    }

    playBondChime() {
      if (!this.enabled) return;
      this.playTone(587.33, 0.25, "sine", 0.09);
      setTimeout(() => this.playTone(880, 0.42, "sine", 0.09), 110);
    }

    playLanternPrelude() {
      if (!this.enabled) return;
      [392, 440, 523.25, 440, 587.33, 523.25].forEach((freq, i) => {
        setTimeout(() => {
          if (this.enabled) this.playGuqinNote(freq, 1.8);
        }, 180 + i * 450);
      });
    }

    playFireworkPop() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufferSize = ctx.sampleRate * 0.18;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 900 + Math.random() * 700;
      const gain = ctx.createGain();
      gain.gain.value = 0.09;
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    }
  }

  window.JH.BACKGROUNDS = BACKGROUNDS;
  window.JH.BGM = BGM;
  window.JH.SFX = SFX;
  window.JH.audio = new AudioSystem();

  // 分阶段预加载：首屏素材由页面自身加载；等页面 load 完成后，
  // 再在后台逐张预取其余场景图与 BGM，切场景时不再空白、也不抢首屏带宽。
  window.JH.preloadAssets = function preloadAssets() {
    const firstBg = BACKGROUNDS.jinling_stars;
    const firstBgm = BGM.yueliangchuan;
    const imageUrls = Object.values(BACKGROUNDS).filter(u => u !== firstBg);
    const bgmUrls = [BGM.jiangnan_night, BGM.qianzhandeng, BGM.miaohui]
      .filter(u => u && u !== firstBgm);
    let idx = 0;
    const queue = imageUrls.map(u => ({ type: "img", url: u }))
      .concat(bgmUrls.map(u => ({ type: "bgm", url: u })));

    function next() {
      if (idx >= queue.length) return;
      const item = queue[idx++];
      let done = false;
      const finish = () => { if (done) return; done = true; schedule(); };
      if (item.type === "img") {
        const im = new Image();
        im.onload = im.onerror = finish;
        im.src = item.url;
        setTimeout(finish, 10000);
      } else {
        const a = new Audio();
        a.preload = "auto";
        a.oncanplaythrough = a.onerror = finish;
        a.src = item.url;
        setTimeout(finish, 8000);
      }
    }
    function schedule() {
      if ("requestIdleCallback" in window) {
        requestIdleCallback(next, { timeout: 1200 });
      } else {
        setTimeout(next, 80);
      }
    }
    function start() {
      setTimeout(next, 300);
    }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  };
})();
