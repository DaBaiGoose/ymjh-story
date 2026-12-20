(function () {
  "use strict";
  window.JH = window.JH || {};
  const SVG_NS = "http://www.w3.org/2000/svg";
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const setText = (node, value) => {
    if (node.textContent !== String(value)) node.textContent = String(value);
  };
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(text, secondary) {
    const node = element("button", "fg-action " + (secondary ? "ghost-btn fg-action-secondary" : "primary-btn"), text);
    node.type = "button";
    return node;
  }
  function svgElement(tag, attributes) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attributes || {}).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }
  function sfx(name) {
    if (window.JH.audio && typeof window.JH.audio.playSfx === "function") window.JH.audio.playSfx(name);
  }
  // The host retains one callback; every owned resource belongs to this scope.
  function createScope(api) {
    let disposed = false, settled = false;
    const frames = new Set(), timers = new Set(), removers = [], observers = [], ownedNodes = [], captures = new Map();
    function release(target, pointerId) {
      const ids = captures.get(target);
      if (ids) {
        ids.delete(pointerId);
        if (!ids.size) captures.delete(target);
      }
      try {
        if (target.hasPointerCapture(pointerId)) target.releasePointerCapture(pointerId);
      } catch (_) { /* Capture may have been cancelled by the browser. */ }
    }
    function cleanup() {
      if (disposed) return;
      disposed = true;
      frames.forEach(id => window.cancelAnimationFrame(id));
      timers.forEach(id => window.clearTimeout(id));
      frames.clear(); timers.clear();
      removers.forEach(remove => remove());
      observers.forEach(observer => observer.disconnect());
      captures.forEach((ids, target) => Array.from(ids).forEach(id => release(target, id)));
      captures.clear();
      ownedNodes.forEach(node => node.remove());
    }
    api.registerCleanup(cleanup);
    return {
      get disposed() { return disposed; },
      own(node) { ownedNodes.push(node); return node; },
      listen(target, type, callback, options) {
        const guarded = event => { if (!disposed && !settled) callback(event); };
        target.addEventListener(type, guarded, options);
        removers.push(() => target.removeEventListener(type, guarded, options));
      },
      frame(callback) {
        if (disposed || settled) return null;
        let finished = false, frameId, timerId;
        function deliver(time) {
          if (finished) return;
          finished = true;
          frames.delete(frameId); timers.delete(timerId);
          window.cancelAnimationFrame(frameId); window.clearTimeout(timerId);
          if (!disposed && !settled) callback(time);
        }
        frameId = window.requestAnimationFrame(deliver);
        frames.add(frameId);
        // Embedded views may suspend animation frames while remaining visible.
        timerId = window.setTimeout(() => deliver(window.performance.now()), 80);
        timers.add(timerId);
        return frameId;
      },
      later(callback, delay) {
        if (disposed || settled) return null;
        const id = window.setTimeout(() => {
          timers.delete(id);
          if (!disposed && !settled) callback();
        }, delay);
        timers.add(id);
        return id;
      },
      observe(target, callback) {
        if (typeof window.ResizeObserver !== "function") return;
        const observer = new window.ResizeObserver(() => { if (!disposed && !settled) callback(); });
        observer.observe(target);
        observers.push(observer);
      },
      capture(target, pointerId) {
        try {
          target.setPointerCapture(pointerId);
          if (!captures.has(target)) captures.set(target, new Set());
          captures.get(target).add(pointerId);
        } catch (_) { /* Window pointerup remains a release fallback. */ }
      },
      release,
      complete(result) {
        if (disposed || settled) return;
        settled = true;
        cleanup();
        api.complete(result);
      }
    };
  }

  function runGooseRing(config, api) {
    config = config || {};
    const scope = createScope(api);
    const target = clamp(Math.round(Number(config.goal) || 3), 1, 3);
    const ringCount = clamp(Math.round(Number(config.rings) || 6), target, 30);
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flightDuration = reducedMotion ? 480 : 740;
    const stage = scope.own(element("section", "fg-game fg-goose-game"));
    stage.tabIndex = 0;
    stage.setAttribute("aria-label", "套大鹅。拖环投圈；键盘可用左右方向键、按住空格并松开投圈。");
    stage.innerHTML = `
      <div class="fg-courtyard-wrap">
        <svg class="fg-courtyard" viewBox="0 0 720 430" role="img" aria-label="三只小鹅横向往返，底部手持竹圈可拖动">
          <rect width="720" height="430" rx="16" fill="#172d30"/>
          <path d="M0 0H720V65Q510 104 345 63T0 81Z" fill="#203f40"/>
          <circle cx="597" cy="42" r="21" fill="#f2dfa9" opacity=".8"/>
          <path d="M0 60Q160 14 278 51M720 67Q640 18 510 17" stroke="#718b70" stroke-width="3" fill="none" opacity=".65"/>
          <g fill="#d0a375" opacity=".2"><path d="M0 150H720V152H0ZM0 215H720V217H0ZM0 280H720V282H0Z"/><path d="M90 86V148M270 86V148M450 86V148M630 86V148M180 153V215M360 153V215M540 153V215M90 218V280M270 218V280M450 218V280M630 218V280" stroke="#d0a375"/></g>
          <g fill="#b95143" stroke="#eac384" stroke-width="1.5"><path d="M56 0V24M664 0V24"/><rect x="43" y="23" width="26" height="32" rx="10"/><rect x="651" y="23" width="26" height="32" rx="10"/><path d="M56 55V68M664 55V68"/></g>
          <g class="fg-goose-lanes"></g>
          <path d="M0 310Q180 290 360 310T720 310V430H0Z" fill="#102a2b"/>
          <path d="M0 310Q180 290 360 310T720 310" fill="none" stroke="#b6ac7e" opacity=".35"/>
          <path class="fg-direction-line" d="M360 359L360 293" stroke="#ebd7a5" stroke-width="2" stroke-dasharray="4 6" opacity=".65"/>
          <g class="fg-hand-ring" transform="translate(360 359)">
            <path d="M-32 71L-28 42Q-29 24-21 23Q-15 22-15 37V44L-10 20Q-8 13-3 17L-1 39L7 20Q11 15 16 20L15 43L25 31Q33 27 34 35L25 63L22 71" fill="#cba889" stroke="#a47c5b" stroke-width="2"/>
            <ellipse rx="53" ry="19" fill="none" stroke="#714c2a" stroke-width="11"/>
            <ellipse rx="53" ry="19" fill="none" stroke="#e8c88a" stroke-width="6"/>
            <path d="M-43-9Q-4-27 37-9" fill="none" stroke="#f7e4b4" stroke-width="2" opacity=".8"/>
          </g>
          <g class="fg-flight-ring" visibility="hidden"><ellipse rx="48" ry="17" fill="none" stroke="#6c3825" stroke-width="9"/><ellipse rx="48" ry="17" fill="none" stroke="#f3d38c" stroke-width="5"/></g>
        </svg>
        <div class="fg-drag-zone" role="group" aria-label="拖动竹圈"></div>
      </div>
      <div class="fg-goose-bottom"><div class="fg-ring-stock" role="img" aria-label="剩余竹圈"></div><p class="fg-status" role="status" aria-live="polite"></p></div>
      <details class="fg-instructions"><summary>玩法</summary><p>左右定向，上拖发力，松手投圈</p></details>`;
    api.bodyEl.appendChild(stage);
    const query = selector => stage.querySelector(selector);
    const svg = query(".fg-courtyard"), zone = query(".fg-drag-zone");
    const laneGroup = query(".fg-goose-lanes"), handRing = query(".fg-hand-ring");
    const directionLine = query(".fg-direction-line"), flyingRing = query(".fg-flight-ring");
    const stock = query(".fg-ring-stock"), status = query(".fg-status");
    const retryButton = scope.own(button("再来一局", true));
    const collectButton = scope.own(button("收好稿页"));
    retryButton.hidden = true; collectButton.hidden = true;
    api.footBtns.append(retryButton, collectButton);
    const ringIcons = Array.from({ length: ringCount }, () => {
      const icon = svgElement("svg", { class: "fg-ring-token", viewBox: "0 0 30 20", "aria-hidden": "true" });
      icon.appendChild(svgElement("ellipse", { cx: 15, cy: 10, rx: 11, ry: 6, fill: "none", stroke: "currentColor", "stroke-width": 3 }));
      stock.appendChild(icon);
      return icon;
    });
    let gameTime = 0, lastFrame = null, aimX = 360, power = 0.5;
    let ringsLeft = ringCount, caught = 0, shot = null, drag = null, keyboardCharge = false, chargeStart = 0, ended = false;
    const gooseData = [
      { name: "团团", x: 165, y: 112, speed: 38, direction: 1, scarf: "#c66a57" },
      { name: "圆圆", x: 360, y: 179, speed: 32, direction: -1, scarf: "#69a99e" },
      { name: "满满", x: 555, y: 246, speed: 36, direction: 1, scarf: "#d2aa57" }
    ];
    const geese = gooseData.map((data, index) => {
      const group = svgElement("g", { class: "fg-goose" });
      group.innerHTML = `<ellipse cy="24" rx="39" ry="8" fill="#081b1c" opacity=".3"/>
        <g class="fg-goose-art"><path d="M-16 17l-6 12m25-9l-2 10" stroke="#d9914c" stroke-width="4" stroke-linecap="round"/>
        <path d="M-27-3l-17-9 7 20" fill="#f3e8d0"/><ellipse cy="1" rx="34" ry="22" fill="#fff5df"/>
        <path d="M14 5Q7-15 16-31Q21-42 31-36Q39-30 33-20L27 4" fill="#fff5df"/>
        <path d="M34-31l16 5-16 5" fill="#e3a05d"/><circle cx="30" cy="-29" r="2.6" fill="#263638"/>
        <circle cx="33" cy="-23" r="3" fill="#e4a38c" opacity=".7"/>
        <path d="M-20 0Q-5 18 12 3Q-3 10-11-4" fill="#dfdbc1"/>
        <path d="M15-12l18 2-1 7-19-2zM28-5l10 14-10-2" fill="${data.scarf}"/>
        <rect x="-18" y="-8" width="24" height="20" rx="3" fill="#f5dbac" stroke="#b98951"/><path d="M-13-3h13m-13 5h10m-10 5h12" stroke="#ab7253" stroke-width="1.5"/></g>
        <ellipse class="fg-caught-ring" cy="14" rx="45" ry="17" fill="none" stroke="#f1d08b" stroke-width="5" visibility="hidden"/>`;
      laneGroup.appendChild(group);
      const min = 92, span = 536;
      return { ...data, group, art: group.querySelector(".fg-goose-art"), ring: group.querySelector(".fg-caught-ring"),
        phase: data.direction > 0 ? data.x - min : 2 * span - (data.x - min), caught: false, caughtX: 0, index };
    });
    function position(goose, time) {
      if (goose.caught) return { x: goose.caughtX, direction: 1 };
      const span = 536;
      const distance = (goose.phase + time * goose.speed * (reducedMotion ? 0.55 : 1)) % (2 * span);
      return { x: 92 + (distance <= span ? distance : 2 * span - distance), direction: distance <= span ? 1 : -1 };
    }
    function updateStock() {
      ringIcons.forEach((icon, i) => icon.classList.toggle("fg-ring-used", i >= ringsLeft));
      stock.setAttribute("aria-label", "剩余竹圈 " + ringsLeft);
      api.setProgress(caught + "/" + target);
    }
    function drawHand() {
      const x = 360 + (aimX - 360) * 0.27, y = drag || keyboardCharge ? 350 : 359;
      handRing.setAttribute("transform", "translate(" + x + " " + y + ")");
      handRing.setAttribute("visibility", shot || ended ? "hidden" : "visible");
      // Fixed-length direction only: never encode power, range, landing, or hit prediction.
      const dx = (aimX - 360) / 295 * 0.8, length = Math.hypot(dx, 1);
      directionLine.setAttribute("d", "M" + x + " " + y + "L" + (x + dx / length * 66) + " " + (y - 66 / length));
      directionLine.setAttribute("visibility", shot || ended ? "hidden" : "visible");
      zone.classList.toggle("fg-dragging", !!drag);
      zone.classList.toggle("fg-drag-unavailable", !!shot || ended);
    }
    function cancelInput() {
      keyboardCharge = false;
      if (drag) {
        const id = drag.id;
        drag = null;
        scope.release(zone, id);
      }
      drawHand();
    }
    function launch() {
      if (ended || shot || ringsLeft <= 0 || scope.disposed) return;
      cancelInput();
      ringsLeft--;
      shot = { x: aimX, y: 272 - power * 174, start: window.performance.now() };
      flyingRing.setAttribute("visibility", "visible");
      setText(status, "竹圈飞出");
      updateStock(); drawHand(); sfx("pluck");
    }
    function moveDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x, dy = drag.y - event.clientY;
      drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
      aimX = clamp(360 + dx / (drag.width * 0.36) * 295, 65, 655);
      // A full throw needs only 64–98 CSS px upward, including on small phones.
      power = clamp(dy / clamp(drag.width * 0.28, 64, 98), 0, 1);
      drawHand();
    }
    function releaseDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      event.preventDefault();
      moveDrag(event);
      const shouldThrow = drag.moved >= 8;
      cancelInput();
      if (shouldThrow) launch();
    }
    function land() {
      const hit = geese.find(goose => !goose.caught && Math.abs(position(goose, gameTime).x - shot.x) <= 55 && Math.abs(goose.y - shot.y) <= 27);
      flyingRing.setAttribute("visibility", "hidden");
      if (hit) {
        hit.caughtX = position(hit, gameTime).x; hit.caught = true; caught++;
        hit.group.classList.add("fg-goose-caught"); hit.ring.setAttribute("visibility", "visible");
        setText(status, "收回一页"); sfx("bell");
      } else { setText(status, "投空"); sfx("back"); }
      shot = null;
      ended = caught >= target || ringsLeft <= 0;
      updateStock(); drawHand();
      if (caught >= target) {
        collectButton.hidden = false; retryButton.hidden = false;
        setText(status, target === 3 ? "三页齐了" : "稿页齐了");
        api.setHostLine("稿页收齐，亲手收下吧。");
      } else if (ended) {
        retryButton.hidden = false;
        setText(status, "圈用完了");
        api.setHostLine("再来一局，或先歇歇。");
      }
    }
    function reset() {
      cancelInput(); shot = null; ended = false; caught = 0; ringsLeft = ringCount;
      gameTime = 0; lastFrame = null; aimX = 360; power = 0.5;
      flyingRing.setAttribute("visibility", "hidden");
      geese.forEach(goose => {
        goose.caught = false; goose.ring.setAttribute("visibility", "hidden"); goose.group.classList.remove("fg-goose-caught");
      });
      collectButton.hidden = true; retryButton.hidden = true;
      setText(status, ""); updateStock(); drawHand();
    }
    scope.listen(zone, "pointerdown", event => {
      if (event.button !== 0 || event.isPrimary === false || drag || keyboardCharge || shot || ended) return;
      const bounds = svg.getBoundingClientRect();
      if (!bounds.width) return;
      event.preventDefault();
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, width: bounds.width, moved: 0 };
      aimX = 360; power = 0;
      scope.capture(zone, event.pointerId);
      stage.focus({ preventScroll: true }); drawHand();
    }, { passive: false });
    scope.listen(zone, "pointermove", event => {
      if (drag && event.pointerId === drag.id) { event.preventDefault(); moveDrag(event); }
    }, { passive: false });
    scope.listen(zone, "pointerup", releaseDrag);
    scope.listen(window, "pointerup", releaseDrag);
    scope.listen(zone, "pointercancel", event => { if (drag && drag.id === event.pointerId) cancelInput(); });
    scope.listen(window, "pointercancel", event => { if (drag && drag.id === event.pointerId) cancelInput(); });
    scope.listen(zone, "lostpointercapture", event => { if (drag && drag.id === event.pointerId) cancelInput(); });
    scope.listen(stage, "keydown", event => {
      if (event.target !== stage || shot || ended || drag) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault(); aimX = clamp(aimX + (event.key === "ArrowLeft" ? -14 : 14), 65, 655); drawHand();
      }
      if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        if (!event.repeat && !keyboardCharge) { keyboardCharge = true; chargeStart = window.performance.now(); drawHand(); }
      }
    });
    scope.listen(window, "keyup", event => {
      if ((event.code === "Space" || event.key === " ") && keyboardCharge) {
        event.preventDefault();
        power = clamp((window.performance.now() - chargeStart) / 1000, 0, 1);
        cancelInput(); launch();
      }
    });
    scope.listen(window, "blur", cancelInput);
    scope.listen(document, "visibilitychange", () => { cancelInput(); lastFrame = null; });
    scope.listen(retryButton, "click", reset);
    scope.listen(collectButton, "click", () => {
      if (caught >= target && ended) scope.complete({ won: true, score: caught, ringsUsed: ringCount - ringsLeft });
    });
    function draw(time) {
      const delta = lastFrame === null ? 0 : Math.min((time - lastFrame) / 1000, 0.05);
      lastFrame = time;
      if (!document.hidden && !ended) gameTime += delta;
      geese.forEach(goose => {
        const at = position(goose, gameTime), bob = goose.caught || reducedMotion ? 0 : Math.sin(gameTime * 5 + goose.index * 2) * 1.7;
        goose.group.setAttribute("transform", "translate(" + at.x.toFixed(2) + " " + (goose.y + bob).toFixed(2) + ")");
        goose.art.setAttribute("transform", "scale(" + at.direction + " 1)");
      });
      if (shot) {
        const t = clamp((time - shot.start) / flightDuration, 0, 1);
        const x = 360 + (shot.x - 360) * t, y = 359 + (shot.y - 359) * t - Math.sin(t * Math.PI) * (reducedMotion ? 25 : 112);
        flyingRing.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + (0.68 + t * 0.32) + ") rotate(" + (Math.sin(t * Math.PI) * 16) + ")");
        if (t >= 1) land();
      }
      scope.frame(draw);
    }
    updateStock(); drawHand(); scope.frame(draw);
  }

  function runScratchCard(config, api) {
    const scope = createScope(api);
    // Prize text enters DOM/accessibility only when its own cell has been revealed.
    const prizes = [
      { id: "longevity-noodles", name: "长寿面", desc: "长乐绵绵", color: "#c3824d", kind: "noodles" },
      { id: "birthday-peach", name: "寿桃糕", desc: "岁岁常欢", color: "#bd7278", kind: "peach" },
      { id: "old-friends", name: "故人之约", desc: "灯市留座", color: "#629c95", kind: "letter" }
    ];
    const W = 360, H = 244, SCALE = 2, REVEAL_AT = 0.58;
    const stage = scope.own(element("section", "fg-game fg-scratch-game"));
    stage.setAttribute("aria-label", "生辰彩券");
    stage.innerHTML = `<div class="fg-scratch-grid"></div><div class="fg-ticket-bottom"><span>免费赠券</span><details class="fg-instructions"><summary>玩法</summary><p>轻刮三格，揭晓后收下彩头</p></details></div>`;
    api.bodyEl.appendChild(stage);
    const canvasFont = window.getComputedStyle(stage).fontFamily || '"Songti SC", serif';
    const grid = stage.querySelector(".fg-scratch-grid");
    const assistButton = scope.own(button("代刮", true)), claimButton = scope.own(button("收下彩头"));
    claimButton.disabled = true;
    api.footBtns.append(assistButton, claimButton);
    let revealedCount = 0, measureTimer = null, assisting = null;
    const pendingMeasurements = new Set();
    function paintPrize(ctx, prize) {
      ctx.scale(SCALE, SCALE);
      ctx.fillStyle = "#f4e5c9"; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(W / 2, 110);
      ctx.fillStyle = prize.color; ctx.strokeStyle = prize.color; ctx.lineWidth = 4; ctx.lineCap = "round";
      if (prize.kind === "noodles") {
        ctx.beginPath(); ctx.ellipse(0, 12, 54, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-52, 14); ctx.quadraticCurveTo(-40, 65, 0, 59); ctx.quadraticCurveTo(40, 65, 52, 14); ctx.fill();
        ctx.fillStyle = "#f2d395"; ctx.beginPath(); ctx.ellipse(0, 10, 45, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#f5dc9f";
        [-19, -4, 11].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 7); ctx.bezierCurveTo(x + 13, -8, x - 9, -20, x + 7, -35); ctx.stroke(); });
        ctx.strokeStyle = "#846044"; ctx.beginPath(); ctx.moveTo(18, -43); ctx.lineTo(74, -58); ctx.moveTo(22, -34); ctx.lineTo(78, -49); ctx.stroke();
        ctx.strokeStyle = "#efe1c6"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-39, -18); ctx.quadraticCurveTo(-51, -33, -36, -46); ctx.stroke();
      } else if (prize.kind === "peach") {
        const gradient = ctx.createLinearGradient(0, -24, 0, 63);
        gradient.addColorStop(0, "#d9858c"); gradient.addColorStop(1, "#f0c6af");
        ctx.fillStyle = "#88a17c";
        ctx.beginPath(); ctx.moveTo(0, 44); ctx.quadraticCurveTo(-78, 22, -72, 52); ctx.quadraticCurveTo(-34, 79, 0, 44); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, 44); ctx.quadraticCurveTo(78, 22, 72, 52); ctx.quadraticCurveTo(34, 79, 0, 44); ctx.fill();
        ctx.fillStyle = gradient; ctx.beginPath(); ctx.moveTo(0, -44); ctx.bezierCurveTo(-11, -12, -60, -18, -54, 25); ctx.bezierCurveTo(-47, 72, 39, 71, 53, 29); ctx.bezierCurveTo(65, -10, 12, -15, 0, -44); ctx.fill();
        ctx.strokeStyle = "#b96e78"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -27); ctx.quadraticCurveTo(22, 5, 8, 46); ctx.stroke();
      } else {
        ctx.save(); ctx.rotate(-0.09); ctx.fillStyle = "#6c9b91"; ctx.fillRect(-62, -26, 124, 83);
        ctx.strokeStyle = "#e6d5aa"; ctx.lineWidth = 2; ctx.strokeRect(-56, -20, 112, 71);
        ctx.beginPath(); ctx.moveTo(-60, -23); ctx.lineTo(0, 19); ctx.lineTo(60, -23); ctx.stroke();
        ctx.fillStyle = "#b55d4f"; ctx.beginPath(); ctx.arc(0, 19, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f5dfab"; ctx.font = "15px " + canvasFont; ctx.textAlign = "center"; ctx.fillText("约", 0, 24); ctx.restore();
        ctx.fillStyle = "#d0ab66";
        [[-78, -30], [78, 28], [65, -48]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x + 4, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 4, y); ctx.closePath(); ctx.fill(); });
      }
      ctx.restore();
    }
    function paintCover(ctx) {
      ctx.scale(SCALE, SCALE);
      const gradient = ctx.createLinearGradient(0, 0, W, H);
      gradient.addColorStop(0, "#d4c8ad"); gradient.addColorStop(0.48, "#eee4cb"); gradient.addColorStop(1, "#a8afa0");
      ctx.fillStyle = gradient; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(105,116,99,.15)"; ctx.lineWidth = 1;
      for (let y = -W; y < H + W; y += 18) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + W * 0.45); ctx.stroke(); }
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = "rgba(158,133,92,.4)"; ctx.strokeRect(-44, -44, 88, 88); ctx.restore();
      ctx.textAlign = "center"; ctx.fillStyle = "#766c52"; ctx.font = "bold 31px " + canvasFont; ctx.fillText("刮开", W / 2, H / 2 + 11);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "#000"; ctx.fillStyle = "#000"; ctx.lineCap = "round"; ctx.lineJoin = "round";
    }
    function progress() {
      api.setProgress(revealedCount + "/3");
      claimButton.disabled = revealedCount !== 3;
      assistButton.disabled = !!assisting || revealedCount === 3;
    }
    function reveal(card) {
      if (card.revealed || scope.disposed) return;
      card.revealed = true;
      if (card.pointerId !== null) { const id = card.pointerId; card.pointerId = null; scope.release(card.cover, id); }
      card.cover.hidden = true; card.container.classList.add("fg-prize-revealed");
      card.container.removeAttribute("aria-label");
      card.note.append(element("strong", "", card.prize.name), element("span", "", card.prize.desc));
      card.note.setAttribute("aria-hidden", "false");
      if (assisting && assisting.card === card) assisting = null;
      revealedCount++; sfx("bell"); progress();
    }
    function coverage(card) {
      if (scope.disposed || card.revealed) return;
      const width = card.cover.width, height = card.cover.height, pixels = card.ctx.getImageData(0, 0, width, height).data;
      let transparent = 0, total = 0;
      for (let y = 20; y < height - 20; y += 10) for (let x = 20; x < width - 20; x += 10) {
        total++; if (pixels[(y * width + x) * 4 + 3] < 100) transparent++;
      }
      card.coverage = total ? transparent / total : 0;
      if (card.coverage >= REVEAL_AT) reveal(card);
    }
    function queueCoverage(card) {
      if (card.revealed || scope.disposed) return;
      pendingMeasurements.add(card);
      if (measureTimer !== null) return;
      measureTimer = scope.later(() => { measureTimer = null; pendingMeasurements.forEach(coverage); pendingMeasurements.clear(); }, 32);
    }
    function erase(card, from, to) {
      if (card.revealed || scope.disposed) return;
      const ctx = card.ctx;
      ctx.lineWidth = card.brush * 2 * SCALE;
      ctx.beginPath(); ctx.moveTo(from.x * SCALE, from.y * SCALE); ctx.lineTo(to.x * SCALE, to.y * SCALE); ctx.stroke();
      ctx.beginPath(); ctx.arc(to.x * SCALE, to.y * SCALE, card.brush * SCALE, 0, Math.PI * 2); ctx.fill(); queueCoverage(card);
    }
    const cards = prizes.map(prize => {
      const container = element("article", "fg-scratch-cell");
      container.setAttribute("aria-label", "未揭晓彩格");
      const surface = element("div", "fg-scratch-surface");
      const base = element("canvas", "fg-prize-canvas"), cover = element("canvas", "fg-scratch-cover");
      [base, cover].forEach(canvas => { canvas.width = W * SCALE; canvas.height = H * SCALE; canvas.setAttribute("aria-hidden", "true"); });
      surface.append(base, cover);
      const note = element("div", "fg-prize-note"); note.setAttribute("aria-hidden", "true");
      container.append(surface, note); grid.appendChild(container);
      const card = { prize, container, surface, base, cover, note, ctx: cover.getContext("2d", { willReadFrequently: true }), pointerId: null, last: null, brush: 27, revealed: false, coverage: 0 };
      paintPrize(base.getContext("2d"), prize); paintCover(card.ctx);
      const resize = () => {
        const width = surface.getBoundingClientRect().width;
        card.brush = width > 0 ? clamp(19 * W / width, 23, 40) : 27;
      };
      scope.observe(surface, resize); resize();
      function point(event) {
        const bounds = cover.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return null;
        return { x: clamp((event.clientX - bounds.left) / bounds.width * W, 0, W), y: clamp((event.clientY - bounds.top) / bounds.height * H, 0, H) };
      }
      scope.listen(cover, "pointerdown", event => {
        if (event.button !== 0 || event.isPrimary === false || card.revealed || card.pointerId !== null || assisting) return;
        const at = point(event); if (!at) return;
        event.preventDefault(); card.pointerId = event.pointerId; card.last = at; scope.capture(cover, event.pointerId); erase(card, at, at);
      }, { passive: false });
      scope.listen(cover, "pointermove", event => {
        if (card.pointerId !== event.pointerId || card.revealed) return;
        event.preventDefault();
        const events = typeof event.getCoalescedEvents === "function" ? event.getCoalescedEvents() : [];
        (events.length ? events : [event]).forEach(sample => { const at = point(sample); if (at) { erase(card, card.last, at); card.last = at; } });
      }, { passive: false });
      function endPointer(event) {
        if (event.pointerId !== card.pointerId) return;
        const at = point(event); if (at && event.type === "pointerup") erase(card, card.last, at);
        const id = card.pointerId; card.pointerId = null; card.last = null; scope.release(cover, id); coverage(card);
      }
      scope.listen(cover, "pointerup", endPointer); scope.listen(cover, "pointercancel", endPointer); scope.listen(cover, "lostpointercapture", endPointer);
      return card;
    });
    scope.listen(assistButton, "click", () => {
      if (assisting || scope.disposed) return;
      const card = cards.find(item => !item.revealed); if (!card) return;
      if (card.pointerId !== null) { const id = card.pointerId; card.pointerId = null; scope.release(card.cover, id); }
      const job = { card, started: window.performance.now(), completed: 0 }; assisting = job; assistButton.disabled = true;
      const rows = Math.ceil(H / (card.brush * 1.4)), segments = 10;
      function assistStep() {
        if (assisting !== job || card.revealed) return;
        const count = Math.min(rows * segments, Math.floor((window.performance.now() - job.started) / 850 * rows * segments) + 1);
        while (job.completed < count && !card.revealed) {
          const row = Math.floor(job.completed / segments), segment = job.completed % segments, leftToRight = row % 2 === 0;
          const x0 = W * segment / segments, x1 = W * (segment + 1) / segments, y = (row + 0.5) * H / rows;
          erase(card, { x: leftToRight ? x0 : W - x0, y }, { x: leftToRight ? x1 : W - x1, y }); job.completed++;
        }
        coverage(card);
        if (card.revealed) return;
        if (job.completed >= rows * segments) { assisting = null; progress(); return; }
        scope.later(assistStep, 32);
      }
      assistStep();
    });
    // 把刮开的三格彩图合成一张生辰彩券（2x2：三格彩图 + 一格题签），带回结局页与生辰卡
    function composeTicket(list) {
      try {
        const gap = 12;
        const outW = W * 2 + gap * 3, outH = H * 2 + gap * 3;
        const out = document.createElement("canvas");
        out.width = Math.round(outW * SCALE);
        out.height = Math.round(outH * SCALE);
        const g = out.getContext("2d");
        if (!g) return null;
        g.scale(SCALE, SCALE);
        g.fillStyle = "#f4e5c9"; g.fillRect(0, 0, outW, outH);
        g.strokeStyle = "rgba(201,74,56,.5)"; g.lineWidth = 2;
        g.strokeRect(1, 1, outW - 2, outH - 2);
        const cellAt = (i) => ({ x: gap + (i % 2) * (W + gap), y: gap + Math.floor(i / 2) * (H + gap) });
        list.forEach((card, i) => {
          const { x, y } = cellAt(i);
          g.drawImage(card.base, 0, 0, card.base.width, card.base.height, x, y, W, H);
          g.strokeStyle = "rgba(120,100,70,.35)"; g.lineWidth = 1;
          g.strokeRect(x + 0.5, y + 0.5, W - 1, H - 1);
        });
        // 第四格：题签
        const { x, y } = cellAt(3);
        g.strokeStyle = "rgba(120,100,70,.35)"; g.lineWidth = 1;
        g.strokeRect(x + 0.5, y + 0.5, W - 1, H - 1);
        g.textAlign = "center";
        g.fillStyle = "#b54f3f"; g.font = "bold 40px " + canvasFont;
        g.fillText("生辰彩券", x + W / 2, y + H / 2 - 6);
        g.fillStyle = "#8a6d43"; g.font = "21px " + canvasFont;
        g.fillText("三彩俱全 · 岁岁常欢", x + W / 2, y + H / 2 + 42);
        g.strokeStyle = "rgba(181,93,79,.6)"; g.lineWidth = 2;
        g.beginPath(); g.arc(x + W / 2, y + H / 2 + 92, 26, 0, Math.PI * 2); g.stroke();
        g.fillStyle = "#b55d4f"; g.font = "bold 26px " + canvasFont;
        g.fillText("朵", x + W / 2, y + H / 2 + 102);
        return out.toDataURL("image/jpeg", 0.86);
      } catch (_) {
        return null;
      }
    }
    scope.listen(claimButton, "click", () => {
      if (revealedCount === 3 && !cards.some(card => !card.revealed)) {
        scope.complete({
          won: true,
          prizes: prizes.map(prize => ({ id: prize.id, name: prize.name })),
          drawing: composeTicket(cards)
        });
      }
    });
    scope.listen(window, "blur", () => {
      cards.forEach(card => { if (card.pointerId !== null) { const id = card.pointerId; card.pointerId = null; card.last = null; scope.release(card.cover, id); } });
    });
    progress();
  }
  window.JH.fairGames = { gooseRing: runGooseRing, scratchCard: runScratchCard };
})();
