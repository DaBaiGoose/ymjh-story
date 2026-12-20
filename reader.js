(() => {
  const $ = id => document.getElementById(id);
  const root = new URL(document.body.dataset.root, location.href);
  const groups = ['章节', '人物', '地点', '设定', '索引'];
  const catalog = (window.JIANGHU_CATALOG?.items || []).map(item => ({
    ...item,
    url: new URL(item.path.split('/').map(encodeURIComponent).join('/'), root),
    key: `${item.title} ${item.code || ''} ${item.summary || ''}`.normalize('NFKC').toLowerCase(),
  }));
  const sitePages = new Set(catalog.map(item => item.url.pathname));
  const home = new URL('index.html', root);
  sitePages.add(home.pathname);
  const rail = $('catalog');
  const railToggle = $('rail-toggle');
  const search = $('search');
  const searchToggle = $('search-toggle');
  const input = $('search-input');
  const searchPopup = $('search-popup');
  const shelf = $('shelf-list');
  const filters = $('filters');
  const narrow = matchMedia('(max-width: 760px)');
  const small = matchMedia('(max-width: 555px)');
  let group = groups.includes(history.state?.shelf) ? history.state.shelf : document.body.dataset.kind;
  if (!groups.includes(group)) group = '章节';
  let shelfLimit = 70;
  let searchLimit = 24;
  let full = false;
  let nativeFull = false;

  const entry = (item, showGroup) => {
    const link = document.createElement('a');
    link.href = item.url.href;
    if (showGroup) {
      const kind = document.createElement('small');
      kind.textContent = item.category;
      link.append(kind);
    }
    const name = document.createElement('span');
    name.textContent = item.title;
    link.append(name);
    return link;
  };
  function empty(message) {
    const el = document.createElement('p');
    el.className = 'empty';
    el.textContent = message;
    return el;
  }
  function syncFilters() {
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.textContent === group));
    });
  }
  function renderShelf(append = false) {
    const items = catalog.filter(item => item.category === group);
    if (!append) shelf.replaceChildren();
    shelf.querySelector('.more')?.remove();
    for (const item of items.slice(append ? shelfLimit - 70 : 0, shelfLimit)) {
      const link = entry(item, false);
      if (item.url.pathname === location.pathname || item.path === document.body.dataset.current) {
        link.setAttribute('aria-current', 'page');
      }
      shelf.append(link);
    }
    if (!items.length) shelf.append(empty('暂无条目'));
    if (shelfLimit < items.length) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'more';
      more.textContent = '更多';
      more.addEventListener('click', () => {
        const firstNew = shelfLimit;
        shelfLimit += 70;
        renderShelf(true);
        shelf.children[firstNew]?.focus();
      });
      shelf.append(more);
    }
  }
  for (const kind of groups) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = kind;
    button.addEventListener('click', () => {
      group = kind;
      try { history.replaceState({ ...history.state, shelf: group }, ''); } catch {}
      shelfLimit = 70;
      syncFilters();
      renderShelf();
      shelf.scrollTop = 0;
    });
    filters.append(button);
  }
  syncFilters();
  renderShelf();

  function closeSearch(restoreFocus = false) {
    searchPopup.hidden = true;
    search.classList.remove('search-open');
    searchToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) (small.matches ? searchToggle : input).focus();
  }
  function renderSearch() {
    const query = input.value.normalize('NFKC').trim().toLowerCase();
    searchPopup.replaceChildren();
    searchPopup.hidden = !query;
    if (!query) return;
    const matches = catalog.filter(item => query.split(/\s+/).every(word => item.key.includes(word)));
    matches.sort((a, b) => Number(b.title.toLowerCase().startsWith(query)) - Number(a.title.toLowerCase().startsWith(query)));
    for (const item of matches.slice(0, searchLimit)) searchPopup.append(entry(item, true));
    if (!matches.length) searchPopup.append(empty('未找到资料'));
    if (searchLimit < matches.length) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'more';
      more.textContent = '更多';
      more.onclick = () => {
        const firstNew = searchLimit;
        searchLimit += 24;
        renderSearch();
        searchPopup.children[firstNew]?.focus();
      };
      searchPopup.append(more);
    }
  }
  input.addEventListener('input', () => { searchLimit = 24; renderSearch(); });
  input.addEventListener('focus', renderSearch);
  search.addEventListener('submit', event => {
    event.preventDefault();
    searchPopup.querySelector('a')?.click();
  });
  searchToggle.addEventListener('click', () => {
    if (search.classList.contains('search-open')) { closeSearch(true); return; }
    setRail(false);
    search.classList.add('search-open');
    searchToggle.setAttribute('aria-expanded', 'true');
    input.focus();
  });

  function setRail(open, focus = false) {
    rail.classList.toggle('rail-open', open);
    railToggle.setAttribute('aria-expanded', String(open));
    if (focus) (open ? filters.querySelector('[aria-pressed=true]') : railToggle)?.focus();
  }
  railToggle.addEventListener('click', () => {
    closeSearch();
    setRail(!rail.classList.contains('rail-open'), true);
  });
  if (narrow.matches && location.hash === '#catalog') setRail(true);
  narrow.addEventListener('change', () => setRail(false));
  small.addEventListener('change', () => closeSearch());
  document.addEventListener('pointerdown', event => {
    if (!search.contains(event.target) && !searchToggle.contains(event.target)) closeSearch();
    if (!rail.contains(event.target) && !railToggle.contains(event.target)) setRail(false);
  });

  const fontTool = $('font-tool');
  const fontToggle = $('font-toggle');
  const fontPanel = $('font-panel');
  const fontSlider = $('font-size');
  const fontValue = $('font-value');
  let preferredSize = null;
  try {
    const saved = new URLSearchParams(location.search).get('font') ?? localStorage.getItem('jianghu-font-size');
    const size = Number(saved);
    if (saved !== null && Number.isInteger(size) && size >= 16 && size <= 28) preferredSize = size;
  } catch {}
  function refreshSize() {
    if (preferredSize === null) document.documentElement.style.removeProperty('--reader-size');
    else document.documentElement.style.setProperty('--reader-size', preferredSize + 'px');
    const size = Math.round(parseFloat(getComputedStyle(document.querySelector('.prose')).fontSize));
    fontSlider.value = String(size);
    fontValue.value = String(size);
  }
  function setSize(size) {
    preferredSize = size;
    refreshSize();
    try {
      if (size === null) localStorage.removeItem('jianghu-font-size');
      else localStorage.setItem('jianghu-font-size', String(size));
    } catch {}
    try {
      const url = new URL(location.href);
      if (size === null) url.searchParams.delete('font');
      else url.searchParams.set('font', String(size));
      history.replaceState(history.state, '', url);
    } catch {}
  }
  function closeFont(restoreFocus = false) {
    fontPanel.hidden = true;
    fontToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) fontToggle.focus();
  }
  refreshSize();
  fontToggle.addEventListener('click', () => {
    const open = fontPanel.hidden;
    closeSearch();
    setRail(false);
    fontPanel.hidden = !open;
    fontToggle.setAttribute('aria-expanded', String(open));
    if (open) { refreshSize(); fontSlider.focus(); }
  });
  fontSlider.addEventListener('input', () => setSize(Number(fontSlider.value)));
  $('font-reset').addEventListener('click', () => setSize(null));
  window.addEventListener('resize', () => { if (preferredSize === null) refreshSize(); });
  document.addEventListener('pointerdown', event => {
    if (!fontTool.contains(event.target)) closeFont();
  });

  const feedback = $('feedback');
  const feedbackDialog = $('feedback-dialog');
  feedback.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeSearch();
    closeFont();
    setRail(false);
    if (!feedbackDialog.open) feedbackDialog.showModal();
  });
  feedbackDialog.addEventListener('close', () => feedback.focus());

  const fullButton = $('full-screen');
  function updateFull(open) {
    full = open;
    document.body.classList.toggle('reading-mode', open);
    fullButton.setAttribute('aria-pressed', String(open));
    fullButton.querySelector('.icon-label').textContent = open ? '退出全屏' : '全屏';
    fullButton.title = open ? '退出全屏' : '全屏阅读';
    setRail(false);
  }
  async function toggleFull() {
    if (document.fullscreenElement) { await document.exitFullscreen().catch(() => {}); return; }
    if (full) { updateFull(false); return; }
    updateFull(true);
    try { await document.documentElement.requestFullscreen?.(); } catch { /* 浏览器不支持时，保留专注布局。 */ }
  }
  fullButton.addEventListener('click', toggleFull);
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) { nativeFull = true; updateFull(true); }
    else if (nativeFull) { nativeFull = false; updateFull(false); }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!fontPanel.hidden) closeFont(true);
    else if (!searchPopup.hidden || search.classList.contains('search-open')) closeSearch(true);
    else if (rail.classList.contains('rail-open')) setRail(false, true);
    else if (full && !document.fullscreenElement) updateFull(false);
  });

  const SCROLL_KEY = 'jianghu:scroll-positions';
  const RESTORE_KEY = 'jianghu:restore-scroll';
  function storageGet(key) {
    try { return sessionStorage.getItem(key); } catch { return null; }
  }
  function storageSet(key, value) {
    try { sessionStorage.setItem(key, value); } catch { /* 隐私模式等无法写入时忽略。 */ }
  }
  function storageRemove(key) {
    try { sessionStorage.removeItem(key); } catch { /* 忽略。 */ }
  }
  function loadPositions() {
    try {
      const data = JSON.parse(storageGet(SCROLL_KEY) || '{}');
      return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    } catch { return {}; }
  }
  function savePosition() {
    const positions = loadPositions();
    positions[location.pathname] = Math.max(0, Math.round(window.scrollY));
    const keys = Object.keys(positions);
    if (keys.length > 120) for (const key of keys.slice(0, keys.length - 120)) delete positions[key];
    storageSet(SCROLL_KEY, JSON.stringify(positions));
  }
  let scrollTimer = 0;
  window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => { scrollTimer = 0; savePosition(); }, 150);
  }, { passive: true });
  window.addEventListener('pagehide', savePosition);
  function restoreScroll(allowSaved = false) {
    let y = null;
    try {
      const pending = JSON.parse(storageGet(RESTORE_KEY) || 'null');
      if (pending && pending.path === location.pathname && Number.isFinite(pending.y)) {
        y = pending.y;
        storageRemove(RESTORE_KEY);
      }
    } catch { /* 忽略损坏的记录。 */ }
    if (y === null && allowSaved) {
      const saved = loadPositions()[location.pathname];
      if (Number.isFinite(saved)) y = saved;
    }
    if (y === null) return;
    const apply = () => { if (window.scrollY !== y) window.scrollTo(0, y); };
    apply();
    requestAnimationFrame(apply);
    setTimeout(apply, 80);
  }
  let navType = '';
  try { navType = performance.getEntriesByType('navigation')[0]?.type || ''; } catch { /* 旧浏览器。 */ }
  restoreScroll(navType === 'back_forward');
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreScroll(true);
  });

  function localPage(url) {
    return url.protocol === root.protocol && url.host === root.host && sitePages.has(url.pathname);
  }
  const back = $('back');
  if (back) {
    const from = new URLSearchParams(location.search).get('from');
    if (from) {
      try {
        const ref = new URL(from, root);
        if (localPage(ref) && ref.pathname !== location.pathname) {
          back.href = ref.href;
          back.addEventListener('click', event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.stopPropagation();
            const saved = loadPositions()[ref.pathname];
            if (Number.isFinite(saved)) {
              storageSet(RESTORE_KEY, JSON.stringify({ path: ref.pathname, y: saved }));
            }
            if (history.length > 1) { event.preventDefault(); history.back(); }
          });
        }
      } catch { /* 无来源时回目录。 */ }
    }
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.id === 'back' || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (!localPage(url) || url.pathname === location.pathname) return;
    const from = location.pathname.slice(root.pathname.length) + location.hash;
    url.searchParams.set('from', from);
    if (preferredSize !== null) url.searchParams.set('font', String(preferredSize));
    event.preventDefault();
    savePosition();
    location.assign(url.href);
  });
})();
