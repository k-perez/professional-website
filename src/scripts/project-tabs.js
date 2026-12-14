const browser = document.querySelector('.project-browser');

if (browser instanceof HTMLElement) {
  const tabs = [...browser.querySelectorAll('.project-tablist > [role="tab"]')];
  const panels = [...browser.querySelectorAll('[role="tabpanel"]')];
  const filters = [...browser.querySelectorAll('[data-project-focus]')];
  const visibleTabs = () => tabs.filter((tab) => !tab.hidden);

  const idOf = (tab) => {
    const href = tab.getAttribute('href') || '';
    return decodeURIComponent(href.split('#').pop() || '');
  };

  const membersOf = (tab) => (tab.dataset.members || '').split(/\s+/).filter(Boolean);

  const tabFor = (panelId) =>
    tabs.find((tab) => idOf(tab) === panelId || membersOf(tab).includes(panelId));

  const rawHash = () => decodeURIComponent(location.hash.replace(/^#/, ''));

  const panelFor = (id) => {
    if (panels.some((panel) => panel.id === id)) return id;
    const owner = id ? document.getElementById(id)?.closest('[role="tabpanel"]') : null;
    if (owner instanceof HTMLElement && panels.some((panel) => panel.id === owner.id)) return owner.id;
    return panels[0]?.id;
  };

  const hashId = () => panelFor(rawHash());

  const headerOffset = () => {
    const header = document.querySelector('.site-header');
    return header instanceof HTMLElement ? header.getBoundingClientRect().height + 16 : 16;
  };

  const showTabs = () => {
    const top = browser.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo(0, Math.max(0, top));
  };

  const alignSubtabs = (id) => {
    const rows = [...browser.querySelectorAll('.project-subtabs')];
    rows.forEach((row) => {
      const on = row.dataset.parent === id;
      row.classList.toggle('is-current', on);
      if (!on) {
        row.style.marginLeft = '';
        row.style.paddingLeft = '';
        row.style.maxWidth = '';
        row.style.flexWrap = '';
      }
    });
    const row = rows.find((item) => item.dataset.parent === id);
    const tab = tabs.find((item) => idOf(item) === id);
    if (!(row instanceof HTMLElement) || !(tab instanceof HTMLElement)) return;
    const host = row.parentElement;
    if (!(host instanceof HTMLElement)) return;
    row.style.marginLeft = '0px';
    row.style.paddingLeft = '0px';
    row.style.maxWidth = '';
    row.style.flexWrap = 'nowrap';
    const chips = [...row.querySelectorAll('.project-subtab')];
    const rowStyle = getComputedStyle(row);
    const gap = parseFloat(rowStyle.columnGap) || 0;
    const padRight = parseFloat(rowStyle.paddingRight) || 0;
    const minInset = 0.65 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    const natural = chips.reduce((sum, chip) => sum + chip.getBoundingClientRect().width, 0) + gap * Math.max(0, chips.length - 1);
    const desired = tab.getBoundingClientRect().left - host.getBoundingClientRect().left;
    const room = host.clientWidth - padRight - 1;
    const fits = natural + minInset <= room;
    const left = fits ? Math.max(minInset, Math.min(desired, room - natural)) : minInset;
    row.style.paddingLeft = `${left}px`;
    row.style.flexWrap = fits ? 'nowrap' : 'wrap';
  };

  const activateSub = (panel, subId) => {
    if (!panel.classList.contains('has-subtabs')) return;
    const sections = [...panel.querySelectorAll(':scope > .project-subpanel')];
    const active = sections.find((section) => section.dataset.subpanel === subId) || sections[0];
    sections.forEach((section) => {
      const on = section === active;
      section.classList.toggle('is-active', on);
      if (!on) section.querySelectorAll('video').forEach((video) => video.pause());
    });
    browser.querySelectorAll(`.project-subtabs[data-parent="${panel.id}"] .project-subtab`).forEach((tab) => {
      const on = idOf(tab) === active?.dataset.subpanel;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      tab.classList.toggle('is-current', on);
    });
  };

  const select = (id, { focus = false, sub = null } = {}) => {
    browser.classList.add('tabs-ready');
    const activeTab = tabFor(id) || tabs[0];
    tabs.forEach((tab) => {
      const on = tab === activeTab;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('aria-controls', on ? id : idOf(tab));
      tab.tabIndex = on ? 0 : -1;
      tab.classList.toggle('is-current', on);
      if (on && focus) tab.focus();
    });
    panels.forEach((panel) => {
      const on = panel.id === id;
      panel.classList.toggle('is-active', on);
      if (on) activateSub(panel, sub || id);
    });
    alignSubtabs(id);
  };

  const open = (id, { focus = false, replace = false, hash = null } = {}) => {
    const next = `#${hash || id}`;
    if (location.hash !== next) {
      if (replace) history.replaceState(null, '', next);
      else history.pushState(null, '', next);
    }
    select(id, { focus, sub: hash || id });
  };

  const applyFocus = (focus) => {
    filters.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.projectFocus === focus ? 'true' : 'false');
    });
    tabs.forEach((tab) => {
      const group = tab.dataset.focus || '';
      tab.hidden = focus !== 'all' && group !== focus;
    });
    if (!visibleTabs().some((tab) => tab.getAttribute('aria-selected') === 'true')) {
      const first = visibleTabs()[0];
      if (first) open(idOf(first));
    }
  };

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      applyFocus(button.dataset.projectFocus || 'all');
      showTabs();
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', (event) => {
      event.preventDefault();
      open(idOf(tab));
      showTabs();
    });

    tab.addEventListener('keydown', (event) => {
      const visible = visibleTabs();
      const index = visible.indexOf(tab);
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key) || index < 0) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % visible.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + visible.length) % visible.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = visible.length - 1;
      open(idOf(visible[next]), { focus: true });
      showTabs();
    });
  });

  browser.querySelectorAll('.project-back').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      open(idOf(link));
      showTabs();
    });
  });

  browser.querySelectorAll('.project-subtab').forEach((tab) => {
    tab.addEventListener('click', (event) => {
      event.preventDefault();
      const parent = tab.closest('.project-subtabs')?.dataset.parent;
      if (!parent) return;
      open(parent, { hash: idOf(tab) });
      showTabs();
    });

    tab.addEventListener('keydown', (event) => {
      const list = [...tab.parentElement.querySelectorAll('.project-subtab')];
      const index = list.indexOf(tab);
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key) || index < 0) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % list.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + list.length) % list.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = list.length - 1;
      list[next].click();
      list[next].focus();
    });
  });

  window.addEventListener('popstate', () => {
    select(hashId(), { sub: rawHash() });
    if (location.hash) showTabs();
  });

  window.addEventListener('hashchange', () => {
    select(hashId(), { sub: rawHash() });
    if (location.hash) showTabs();
  });

  const initial = hashId();
  const hashNamesThisPage = panelFor(rawHash()) === rawHash() || panelFor(rawHash()) !== panels[0]?.id;
  if (!location.hash) open(initial, { replace: true });
  else select(initial, { sub: rawHash() });

  const realign = () => {
    const current = tabs.find((tab) => tab.classList.contains('is-current'));
    if (current) alignSubtabs(idOf(current));
  };

  window.addEventListener('resize', realign);
  document.fonts?.ready.then(realign);

  if (hashNamesThisPage) {
    const settle = () => showTabs();
    requestAnimationFrame(() => requestAnimationFrame(settle));
    window.addEventListener('load', settle, { once: true });
    window.setTimeout(settle, 60);
  }
}

document.querySelectorAll('.orbit-schematic').forEach((root) => {
  const paths = root.querySelector('.orbit-paths');
  const bodies = root.querySelector('.orbit-bodies');
  if (!(paths instanceof SVGElement) || !(bodies instanceof SVGElement)) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pulsarR = 0.36;
  const companionR = 1.02;
  const starR = 0.28;
  const windR = 0.4;
  const dist = 4.8;
  const elevation = 0.42;
  const px = 260;
  const cx = 160;
  const cy = 92;
  const pos = {
    x: dist * Math.cos(elevation),
    y: 0,
    z: dist * Math.sin(elevation),
  };
  const norm = (v) => {
    const length = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / length, y: v.y / length, z: v.z / length };
  };
  const cross = (a, b) => ({
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  });
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
  const forward = norm({ x: -pos.x, y: -pos.y, z: -pos.z });
  const right = norm(cross({ x: 0, y: 0, z: 1 }, forward));
  const up = cross(forward, right);

  const project = (point) => {
    const rel = sub(point, pos);
    const depth = dot(rel, forward);
    const scale = px / Math.max(0.35, depth);
    return {
      x: cx + dot(rel, right) * scale,
      y: cy - dot(rel, up) * scale,
      depth,
    };
  };
  const onOrbit = (phase, radius) => {
    const angle = phase * Math.PI * 2;
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle), z: 0 };
  };
  const ring = (radius) => {
    const d = Array.from({ length: 96 }, (_, index) => {
      const point = project(onOrbit(index / 96, radius));
      return `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    }).join(' ');
    return `${d} Z`;
  };

    paths.innerHTML = `<path d="${ring(companionR)}" fill="none" stroke="#b0b0aa" stroke-width="1.5" /><path d="${ring(pulsarR)}" fill="none" stroke="#6f6f6b" stroke-width="1.5" />`;

  const draw = (phase) => {
    const pulsar = onOrbit(phase, pulsarR);
    const companion = onOrbit(phase + 0.5, companionR);
    const pulsarScreen = project(pulsar);
    const starScreen = project(companion);
    const bary = project({ x: 0, y: 0, z: 0 });
    const starSize = (starR * px) / Math.max(0.35, starScreen.depth);
    const windSize = (windR * px) / Math.max(0.35, starScreen.depth);
    const covered =
      pulsarScreen.depth > starScreen.depth + 0.02 &&
      Math.hypot(pulsarScreen.x - starScreen.x, pulsarScreen.y - starScreen.y) < starSize * 0.98;
    const star = `<circle cx="${starScreen.x.toFixed(1)}" cy="${starScreen.y.toFixed(1)}" r="${windSize.toFixed(1)}" fill="#e7c4a2" opacity="0.28" /><circle cx="${starScreen.x.toFixed(1)}" cy="${starScreen.y.toFixed(1)}" r="${starSize.toFixed(1)}" fill="#e09a52" /><circle cx="${(starScreen.x - starSize * 0.28).toFixed(1)}" cy="${(starScreen.y - starSize * 0.28).toFixed(1)}" r="${(starSize * 0.32).toFixed(1)}" fill="#f3d3b0" opacity="0.85" />`;
    const pulsarMark = covered
      ? ''
      : `<circle cx="${pulsarScreen.x.toFixed(1)}" cy="${pulsarScreen.y.toFixed(1)}" r="5" fill="#233E80" /><circle cx="${pulsarScreen.x.toFixed(1)}" cy="${pulsarScreen.y.toFixed(1)}" r="1.7" fill="#ffffff" />`;
    const center = `<circle cx="${bary.x.toFixed(1)}" cy="${bary.y.toFixed(1)}" r="3" fill="#171717" />`;
    bodies.innerHTML = [
      { depth: bary.depth, html: center },
      { depth: pulsarScreen.depth, html: pulsarMark },
      { depth: starScreen.depth, html: star },
    ]
      .sort((a, b) => b.depth - a.depth)
      .map((part) => part.html)
      .join('');
  };

  if (reduceMotion.matches) {
    draw(0.25);
    return;
  }

  const tick = (now) => {
    if (root.offsetParent) draw((now / 16000) % 1);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

document.querySelectorAll('.pointing-movie').forEach((fig) => {
  const button = fig.querySelector('.pointing-pause');
  if (!(button instanceof HTMLButtonElement)) return;
  button.addEventListener('click', () => {
    const paused = fig.classList.toggle('is-paused');
    button.textContent = paused ? 'Play' : 'Pause';
    button.setAttribute('aria-pressed', paused ? 'true' : 'false');
  });
});

document.querySelectorAll('.figure-switch').forEach((wrap) => {
  wrap.addEventListener('change', () => {
    const sequence = wrap.querySelector('input[id$="-sequence"]');
    if (sequence instanceof HTMLInputElement && !sequence.checked) {
      wrap.querySelector('video')?.pause();
    }
  });
});
