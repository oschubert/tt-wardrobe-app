const HERO_FRAMES = [
  { role: 'role_singer',   color: '#e0b23a' },
  { role: 'role_video',    color: '#6f9fd8' },
  { role: 'role_dev',      color: '#4fae95' },
  { role: 'role_painter',  color: '#f08a3e' },
  { role: 'role_creator',  color: '#f7879b' },
  { role: 'role_explorer', color: '#e8674f' },
  { role: 'role_fashion',  color: '#b48ead' },
  { role: 'role_seeker',   color: '#9aa84f' },
  { role: 'role_writer',   color: '#c9a27e' }
];

(function () {
  const portrait = document.getElementById('portrait');
  const zone = document.querySelector('.hero');
  const frames = Array.from(portrait.querySelectorAll('.frame'));
  const dotsWrap = document.getElementById('dots');
  const roleEl = document.getElementById('role');
  const N = Math.min(frames.length, HERO_FRAMES.length);
  const REST = Math.floor((N - 1) / 2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = matchMedia('(hover: none)').matches;

  let target = REST, current = REST, running = false, lastRole = -1;
  let dragging = false, dragStartX = 0, dragStartT = REST;
  let dots = [];

  function buildDots() {
    dotsWrap.innerHTML = '';
    dots = HERO_FRAMES.slice(0, N).map((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot-btn';
      b.setAttribute('aria-label', T('show_role', { role: T(f.role) }));
      b.addEventListener('click', () => go(i));
      dotsWrap.appendChild(b);
      return b;
    });
    dots.forEach((d, i) => d.classList.toggle('on', i === lastRole));
  }

  function setRole(idx) {
    const f = HERO_FRAMES[idx];
    roleEl.style.setProperty('--role', f.color);
    roleEl.textContent = T(f.role);
    roleEl.style.animation = 'none';
    void roleEl.offsetWidth;
    roleEl.style.animation = '';
  }

  function render() {
    frames.forEach((f, i) => {
      const d = i - current, a = Math.abs(d);
      const s = Math.max(0.4, 1 - 0.32 * a);
      const tx = d * 62;
      const ry = -d * 24;
      f.style.transform = `translate3d(${tx}%,0,0) rotateY(${ry}deg) scale(${s})`;
      f.style.opacity = Math.max(0, 1 - 0.6 * a).toFixed(3);
      f.style.zIndex = String(100 - Math.round(a * 10));
      f.style.filter = a > 0.05 ? `blur(${(Math.min(a, 1.5) * 1.6).toFixed(2)}px)` : 'none';
    });
    const idx = Math.round(current);
    if (idx !== lastRole) {
      lastRole = idx;
      setRole(idx);
      dots.forEach((d, i) => d.classList.toggle('on', i === idx));
    }
  }

  function tick() {
    current += (target - current) * 0.14;
    if (Math.abs(target - current) < 0.002) current = target;
    render();
    if (current !== target) requestAnimationFrame(tick); else running = false;
  }

  function go(t) {
    target = Math.min(N - 1, Math.max(0, t));
    if (reduce) { current = target; render(); return; }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function fromX(clientX) {
    const r = zone.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * (N - 1);
  }

  if (!isTouch) {
    zone.addEventListener('pointermove', e => { if (!dragging) go(fromX(e.clientX)); });
    zone.addEventListener('pointerleave', () => { if (!dragging) go(REST); });
  }

  zone.addEventListener('pointerdown', e => {
    dragging = true;
    dragStartX = e.clientX;
    dragStartT = target;
    if (zone.setPointerCapture) zone.setPointerCapture(e.pointerId);
  });
  zone.addEventListener('pointermove', e => {
    if (!dragging) return;
    const r = zone.getBoundingClientRect();
    go(dragStartT + ((e.clientX - dragStartX) / r.width) * (N - 1) * 1.2);
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    if (isTouch) go(REST); else go(Math.round(target));
  };
  zone.addEventListener('pointerup', endDrag);
  zone.addEventListener('pointercancel', endDrag);

  portrait.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(target - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(target + 1); }
  });

  document.addEventListener('langchange', () => {
    buildDots();
    if (lastRole >= 0) setRole(lastRole);
  });

  buildDots();
  go(REST);
  render();
})();

(function () {
  // Universe links are rendered from /apps.json, the same file the launcher
  // uses, so the landing and the apps grid can never drift apart.
  const nav = document.getElementById('links');
  const FALLBACK = [
    { kind: { en: 'App', de: 'App' }, title: { en: 'Wardrobe', de: 'Kleiderschrank' }, desc: { en: 'Outfit planner with your own photos', de: 'Outfitplaner mit eigenen Fotos' }, path: '/wardrobe-app/', cta: { en: 'Open', de: '\u00d6ffnen' }, status: 'live' },
    { kind: { en: 'Video', de: 'Video' }, title: { en: 'YouTube', de: 'YouTube' }, desc: { en: 'Devlogs and behind the scenes', de: 'Devlogs und Blick hinter die Kulissen' }, path: 'https://youtube.com/@yourchannel', external: true, cta: { en: 'Watch', de: 'Ansehen' }, status: 'live' }
  ];
  const SOON = { en: 'soon', de: 'bald' };

  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'en');
  const pick = obj => {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    const l = lang();
    return obj[l] ?? obj.en ?? Object.values(obj)[0] ?? '';
  };

  function render(apps) {
    nav.innerHTML = '';
    for (const app of apps) {
      const soon = app.status === 'soon';
      const a = document.createElement('a');
      a.className = soon ? 'is-soon' : '';
      if (!soon) {
        a.href = app.project || app.path;
        if (app.external) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
      }
      a.innerHTML = '<span class="k"></span><span class="t"></span><span class="desc"></span><span class="go"></span>';
      a.querySelector('.k').textContent = pick(app.kind);
      a.querySelector('.t').textContent = pick(app.title);
      a.querySelector('.desc').textContent = pick(app.desc);
      a.querySelector('.go').textContent = soon ? SOON[lang()] : pick(app.cta) + ' \u2197';
      nav.appendChild(a);
    }
  }

  let cache = null;

  async function build() {
    if (!cache) {
      try {
        const res = await fetch('/apps.json', { cache: 'no-cache' });
        if (res.ok) {
          const data = await res.json();
          cache = Array.isArray(data) ? data : data.apps || FALLBACK;
        }
      } catch (e) { /* offline or file:// — use the fallback */ }
      if (!cache) cache = FALLBACK;
    }
    render(cache);
  }

  build();
  document.addEventListener('langchange', () => { if (cache) render(cache); });
})();

(function () {
  const thoughts = {
    en: [
      'Progress counts, even when it is slow.',
      'A finished imperfect song beats a perfect one that stays in your folder.',
      "You don't need permission to make things.",
      'Start before you feel ready. Readiness usually comes after the first step.',
      'Every bug you fix teaches you something you will need later.',
      'Small, steady work adds up to a whole universe.',
      'Write the bad first draft. The good one lives inside it.',
      'Make the thing you would want to find.'
    ],
    de: [
      'Fortschritt zählt, auch wenn er langsam ist.',
      'Ein fertiges, unperfektes Lied ist besser als ein perfektes, das im Ordner bleibt.',
      'Du brauchst keine Erlaubnis, um Dinge zu machen.',
      'Fang an, bevor du dich bereit fühlst. Bereitschaft kommt meist nach dem ersten Schritt.',
      'Jeder Bug, den du behebst, lehrt dich etwas, das du später brauchst.',
      'Kleine, stetige Arbeit ergibt irgendwann ein ganzes Universum.',
      'Schreib den schlechten ersten Entwurf. Der gute steckt darin.',
      'Mach das, was du selbst finden würdest.'
    ]
  };
  const index = Math.floor(Math.random() * thoughts.en.length);
  const quote = document.getElementById('quote');

  function show() {
    quote.textContent = thoughts[currentLang()][index];
  }

  show();
  document.addEventListener('langchange', show);
})();

document.getElementById('year').textContent = new Date().getFullYear();
