'use strict';
// The icons and the small animation helpers.
// This file is loaded before app.js and only defines things; app.js starts the page.
// Text is always added with textContent (through h()). The only innerHTML here is our own
// fixed icon drawings, never anything a visitor typed.

const LINKS = {
  site: 'https://github.com/creatorint360-dot/novo-care',
  app: 'https://github.com/creatorint360-dot/novo-care-mobile',
  apk: 'https://expo.dev/accounts/samuelsd/projects/novo-staff-mobile/builds/d99be163-f177-4dfc-9b30-030426357ef6',
};

// ---------------------------------------------------------------- icons
const ICONS = {
  shield: '<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M17 6l3 3M14 9l2 2"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 010 6M18 14c1.9.7 3 2.5 3 5"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  notes: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  db: '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  logout: '<path d="M9 21H5a1 1 0 01-1-1V4a1 1 0 011-1h4M16 17l5-5-5-5M21 12H9"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  flask: '<path d="M9 3h6M10 3v6l-5.2 9.2A2 2 0 006.5 21h11a2 2 0 001.7-2.8L14 9V3"/><path d="M7.5 15h9"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
  tooth: '<path d="M8 3.5c-2.4 0-4 1.8-4 4.2 0 2 .9 3.4 1.4 5.2.6 2.3.7 6.6 2.1 6.600s1.2-3.8 4.5-3.8 3.1 3.8 4.5 3.8 1.5-4.3 2.1-6.600c.5-1.8 1.4-3.2 1.4-5.2 0-2.4-1.6-4.2-4-4.2-1.5 0-2.4.8-4 .8S9.5 3.5 8 3.500z"/>',
  pill: '<path d="M10.5 20.500a4.950 4.950 0 01-7-7l10-10a4.950 4.950 0 017 7l-10 10zM8.5 8.500l7 7"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7M10 8h.01M14 8h.01"/>',
  ambulance: '<path d="M2 17V7h12v10M14 10h4l4 4v3h-3"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/><path d="M8 9v4M6 11h4"/>',
  steth: '<path d="M6 3v6a4 4 0 008 0V3M10 13v2a4 4 0 008 0v-2"/><circle cx="18" cy="11" r="2"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  call: '<path d="M5 4h4l2 5-2.5 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 7l9 6 9-6"/>',
};

function icon(name, cls) {
  const el = document.createElement('span');
  el.className = 'ico' + (cls ? ' ' + cls : '');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
  return el;
}

// One heartbeat line, drawn by the browser. Used as a decoration in several places.
function ecg(cls) {
  const el = document.createElement('span');
  el.className = 'ecg ' + (cls || '');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="0 0 600 80" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path class="ecg-base" pathLength="1000" d="M0 40h140l14-10 12 10h36l10 6 14-34 16 62 14-48 10 24h44l12-8 12 8h90l14-10 12 10h36l10 6 14-34 16 62 14-48 10 24h44"/><path class="ecg-live" pathLength="1000" d="M0 40h140l14-10 12 10h36l10 6 14-34 16 62 14-48 10 24h44l12-8 12 8h90l14-10 12 10h36l10 6 14-34 16 62 14-48 10 24h44"/></svg>';
  return el;
}

// The countdown ring on the home page card (an SVG has to be made as markup, not with h()).
function ringEl() {
  const el = document.createElement('span');
  el.className = 'ring';
  el.innerHTML = '<svg viewBox="0 0 44 44" width="56" height="56"><circle class="rg-bg" cx="22" cy="22" r="18"/><circle class="rg-fg" cx="22" cy="22" r="18"/></svg>';
  return el;
}

// ---------------------------------------------------------------- small helpers
const prefersStill = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const stillAttached = (el) => document.body.contains(el);

// Fades things in as they scroll into view. Without JavaScript or with "reduce motion"
// everything is simply visible.
function watchReveals(scope) {
  const items = scope.querySelectorAll('.rv');
  if (prefersStill() || !('IntersectionObserver' in window)) { items.forEach((n) => n.classList.add('in')); return; }
  document.documentElement.classList.add('js-anim');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll('.count').forEach(countUp);
      if (en.target.classList.contains('count')) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.18 });
  items.forEach((n) => io.observe(n));
}

function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = Number(el.dataset.to);
  if (!Number.isFinite(to)) return;
  if (prefersStill()) { el.textContent = to.toLocaleString('en-US'); return; }
  const t0 = performance.now();
  const dur = 1300;
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(to * eased).toLocaleString('en-US');
    if (k < 1 && stillAttached(el)) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
