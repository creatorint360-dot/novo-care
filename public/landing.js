'use strict';
// The public home page, the icons and the small animation helpers.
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

// ---------------------------------------------------------------- the home page
function viewLanding() {
  const parts = String(L.tagline || '').split(/,\s+/);
  const headA = parts.length > 1 ? parts[0] + ',' : String(L.tagline);
  const headB = parts.length > 1 ? parts.slice(1).join(', ') : '';
  const roleKeys = ['inputter', 'manager', 'admin', 'administrator'];
  const toLogin = () => viewLogin();

  // ---- top bar
  const links = h('nav', { class: 'lnav-links', id: 'lnav-links' },
    h('a', { href: '#protection' }, 'Protection'),
    h('a', { href: '#features' }, 'Features'),
    h('a', { href: '#roles' }, 'Roles'),
    h('a', { href: '#app' }, 'Mobile app'),
    h('a', { href: '/report' }, 'Report'));
  const burger = h('button', { class: 'burger', type: 'button', 'aria-label': 'Open menu', 'aria-expanded': 'false' }, icon('menu'));
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.replaceChildren(icon(open ? 'close' : 'menu'));
  });
  links.addEventListener('click', (e) => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.replaceChildren(icon('menu')); } });
  const nav = h('header', { class: 'lnav' },
    h('div', { class: 'wrap lnav-in' },
      h('a', { class: 'brand', href: '#top' }, h('span', { class: 'brand-mark' }, 'N'), L.appName),
      links,
      h('div', { class: 'lnav-cta' },
        h('button', { class: 'btn sm', type: 'button', onclick: toLogin }, 'Staff sign in'),
        burger)));

  // ---- hero
  const digits = [0, 1, 2, 3, 4, 5].map(() => h('em', { class: 'dg' }, '0'));
  const newCode = () => digits.forEach((d) => { d.textContent = String(Math.floor(Math.random() * 10)); });
  newCode();
  const stage = h('div', { class: 'stage', 'aria-hidden': 'true' },
    h('div', { class: 'sc sc-login', 'data-z': '1' },
      h('div', { class: 'sc-head' }, h('span', { class: 'av' }, 'A'), h('div', {}, h('b', {}, 'Ama M.'), h('small', {}, roleName('inputter') + ' - example'))),
      h('label', { class: 'sc-lab' }, 'Password'),
      h('div', { class: 'dots' }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(() => h('i'))),
      h('label', { class: 'sc-lab' }, '6-digit code'),
      h('div', { class: 'code-row' }, digits),
      h('div', { class: 'ok-chip' }, icon('check'), 'Signed in securely')),
    h('div', { class: 'sc sc-hash', 'data-z': '2' },
      h('div', { class: 'sc-title' }, icon('flask'), 'What the database keeps'),
      h('div', { class: 'hl' }, h('span', {}, 'salt'), h('code', {}, '9f3c a17e 52d0')),
      h('div', { class: 'hl' }, h('span', {}, '+ pepper'), h('code', {}, '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022')),
      h('div', { class: 'bar' }, h('i')),
      h('div', { class: 'hl res' }, h('span', {}, 'hash'), h('code', {}, 'c41e 08ab 77f9 \u2026'))),
    h('div', { class: 'sc sc-audit', 'data-z': '3' },
      h('div', { class: 'sc-title' }, icon('clock'), 'Audit log'),
      h('div', { class: 'au' }, h('i', { class: 'g' }), 'sign-in verified', h('small', {}, '09:41')),
      h('div', { class: 'au' }, h('i', { class: 'v' }), 'note saved (encrypted)', h('small', {}, '09:43')),
      h('div', { class: 'au' }, h('i', { class: 'c' }), 'backup created', h('small', {}, '09:50')),
      ecg('mini')),
    h('div', { class: 'sc sc-ring', 'data-z': '4' }, ringEl(), h('small', {}, 'code changes every 30 s')));

  const hero = h('section', { class: 'hero', id: 'top' },
    h('div', { class: 'hero-bg', 'aria-hidden': 'true' }, h('i', { class: 'blob b1' }), h('i', { class: 'blob b2' }), h('i', { class: 'blob b3' }), ecg('wide')),
    h('div', { class: 'wrap hero-grid' },
      h('div', { class: 'hero-copy' },
        h('span', { class: 'pill-eyebrow rv' }, h('i'), 'Computer Security project - PBIT 309 / PBSE 309'),
        h('h1', { class: 'rv d1' }, headA + ' ', headB ? h('span', { class: 'grad' }, headB) : null),
        h('p', { class: 'lead rv d2' }, L.intro),
        h('div', { class: 'hero-actions rv d3' },
          h('button', { class: 'btn lg', type: 'button', onclick: toLogin }, 'Staff sign in', icon('arrow')),
          h('a', { class: 'btn lg ghost-light', href: '/report' }, 'Read the project report')),
        h('ul', { class: 'trust rv d4' }, L.pills.map((t) => h('li', {}, icon('check'), t)))),
      stage));

  // ---- ticker
  const tickItems = ['Salt + pepper', 'PBKDF2 \u00d7 600,000', 'Two-step sign-in', 'AES-256-GCM', 'Role-based access', 'Audit log', 'Backup and restore', 'Android app'];
  const tickRow = () => h('div', { class: 'tick-row' }, tickItems.map((t) => h('span', {}, h('i'), t)));
  const ticker = h('section', { class: 'ticker', 'aria-hidden': 'true' }, h('div', { class: 'tick-track' }, tickRow(), tickRow()));

  // ---- how a password is protected + live demo
  const flow = [
    ['key', 'Password', 'What the person types. It is never saved.'],
    ['sparkle', '+ Salt', '16 random bytes, new for every user.'],
    ['flask', '+ Pepper', 'One secret kept outside the database.'],
    ['clock', 'PBKDF2 \u00d7 600,000', 'Slow on purpose, so guessing is slow.'],
    ['db', 'Hash stored', 'The only thing the database keeps.'],
  ];
  const pipeline = h('ol', { class: 'pipe rv' }, flow.map((f, i) =>
    h('li', { class: 'pipe-step', 'data-i': String(i) }, h('span', { class: 'pipe-ico' }, icon(f[0])), h('b', {}, f[1]), h('small', {}, f[2]))));

  const demoIn = h('input', { id: 'demo-pass', type: 'text', value: 'MyStr0ng!Pass', maxlength: 40, autocomplete: 'off', spellcheck: 'false', 'aria-label': 'A password to try' });
  const demoOut = h('div', { class: 'demo-out' }, h('p', { class: 'muted' }, 'Press "Protect it" to watch a password turn into a hash. You will see the random salt, the pepper, the two joined, and the result.'));
  const demoBtn = h('button', { class: 'btn', type: 'button' }, 'Protect it');
  const row = (k, v, cls) => h('div', { class: 'drow ' + (cls || '') }, h('span', {}, k), h('code', {}, v));
  demoBtn.addEventListener('click', async () => {
    const pw = demoIn.value;
    if (!pw) { demoOut.replaceChildren(h('p', { class: 'muted' }, 'Type any password first.')); return; }
    if (!(window.crypto && crypto.subtle)) { demoOut.replaceChildren(h('p', { class: 'muted' }, 'This browser cannot run the demo.')); return; }
    demoBtn.disabled = true;
    demoOut.replaceChildren(h('p', { class: 'muted' }, 'Hashing 600,000 times\u2026'));
    try {
      const saltBytes = crypto.getRandomValues(new Uint8Array(16));
      const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      const salt = hex(saltBytes);
      const pepper = 'demo-pepper-not-the-real-one';
      const joined = salt + pepper;
      const enc = new TextEncoder();
      const t0 = performance.now();
      const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(joined), iterations: 600000 }, key, 256);
      const ms = Math.round(performance.now() - t0);
      const rows = [row('1. salt (random)', salt), row('2. pepper (demo value)', pepper), row('3. salt + pepper', joined), row('4. hash', hex(bits), 'res'),
        h('p', { class: 'muted small' }, 'Took ' + ms + ' ms. Try again: the salt changes, so the hash changes even for the same password.')];
      demoOut.replaceChildren(...rows);
      rows.forEach((r, i) => { r.classList.add('drow-in'); r.style.setProperty('--i', String(i)); });
    } catch (e) { demoOut.replaceChildren(h('p', { class: 'muted' }, 'The demo could not run here.')); }
    demoBtn.disabled = false;
  });

  const protection = h('section', { class: 'sec', id: 'protection' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Password protection'),
    h('h2', { class: 'rv d1' }, 'Nobody can read a password, not even us.'),
    h('p', { class: 'sec-lead rv d2' }, 'Every password is mixed with a random salt and a secret pepper, then hashed 600,000 times. This is the part of the course the whole system is built around.'),
    pipeline,
    h('div', { class: 'demo rv' },
      h('div', { class: 'demo-l' },
        h('h3', {}, 'Try it yourself'),
        h('p', { class: 'muted' }, 'This runs in your browser with a demo pepper. The real pepper is a secret on the server and never reaches the page.'),
        h('label', { for: 'demo-pass' }, 'Any password'), demoIn, demoBtn),
      demoOut)));

  // ---- features
  const feat = [
    ['shield', 'Two-step sign-in', 'A password and a 6-digit code from an authenticator app. Five wrong tries lock the account for 15 minutes.'],
    ['users', 'Role-based access', 'Every request is checked on the server, so a hidden button is never the only protection.'],
    ['lock', 'Encrypted ' + L.records, 'Details are encrypted with AES-256-GCM before they reach the database.'],
    ['clock', 'A full audit trail', 'Sign-ins, failures, changes, backups and restores are recorded with who and when.'],
    ['db', 'Backup, restore, reset', 'One button saves an encrypted snapshot. The Administrator can go back to any of them.'],
    ['phone', 'Website and phone app', 'Install the site from the browser, or use the Android app. Both share one account.'],
  ];
  const features = h('section', { class: 'sec alt', id: 'features' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Features'),
    h('h2', { class: 'rv d1' }, 'Everything a clinic needs, nothing it does not.'),
    h('div', { class: 'fgrid' }, feat.map((f, i) =>
      h('article', { class: 'fcard rv d' + ((i % 3) + 1) }, h('span', { class: 'fico' }, icon(f[0])), h('h3', {}, f[1]), h('p', {}, f[2]))))));

  // ---- roles (tabs)
  const fallbackAbilities = ['Sign in with two-step verification', 'Work with the ' + L.records + ' this role may see'];
  const panel = h('div', { class: 'role-panel' });
  const tabs = h('div', { class: 'tabs', role: 'tablist' });
  function showRole(key) {
    const list = (L.abilities && L.abilities[key] && L.abilities[key].length) ? L.abilities[key] : fallbackAbilities;
    const level = roleKeys.indexOf(key) + 1;
    panel.replaceChildren(
      h('div', { class: 'role-l' },
        h('h3', {}, roleName(key)),
        h('ul', { class: 'ticks' }, list.map((t) => h('li', {}, icon('check'), t)))),
      h('div', { class: 'role-r' },
        h('small', {}, 'Level of access'),
        h('div', { class: 'meter' }, [1, 2, 3, 4].map((n) => h('i', { class: n <= level ? 'on' : '' }))),
        h('p', { class: 'muted' }, level === 4 ? 'Full control, protected by a password check for risky actions.' : level === 1 ? 'Works only with their own entries.' : 'Wider access, never more than the role allows.')));
    tabs.querySelectorAll('button').forEach((b) => { b.setAttribute('aria-selected', b.dataset.k === key ? 'true' : 'false'); });
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  }
  roleKeys.forEach((k) => {
    const b = h('button', { type: 'button', role: 'tab', 'data-k': k, 'aria-selected': 'false' }, roleName(k));
    b.addEventListener('click', () => showRole(k));
    tabs.append(b);
  });
  const roles = h('section', { class: 'sec', id: 'roles' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Roles'),
    h('h2', { class: 'rv d1' }, 'Four roles. Each one sees only its own part.'),
    h('div', { class: 'rv d2' }, tabs, panel)));
  showRole('inputter');

  // ---- numbers
  const nums = [[600000, 'hash rounds for every password'], [256, 'bit AES encryption for records'], [5, 'wrong tries before a lockout'], [102, 'automated checks, all passing']];
  const stats = h('section', { class: 'stats' }, h('div', { class: 'wrap sgrid' }, nums.map((n, i) =>
    h('div', { class: 'snum rv d' + (i + 1) }, h('b', { class: 'count', 'data-to': String(n[0]) }, '0'), h('span', {}, n[1])))));

  // ---- phone app
  const appSec = h('section', { class: 'sec alt', id: 'app' }, h('div', { class: 'wrap app-grid' },
    h('div', { class: 'app-copy' },
      h('p', { class: 'kicker rv' }, 'Mobile app'),
      h('h2', { class: 'rv d1' }, 'The same account, in your pocket.'),
      h('p', { class: 'sec-lead rv d2' }, 'The Android app has the same screens as the website and keeps its sign-in token in the phone\'s secure storage. On an iPhone, open this site and choose Add to Home Screen.'),
      h('div', { class: 'hero-actions rv d3' },
        h('a', { class: 'btn', href: LINKS.apk, target: '_blank', rel: 'noopener' }, 'Download the Android app', icon('ext')),
        h('a', { class: 'btn ghost', href: LINKS.app, target: '_blank', rel: 'noopener' }, 'App source code'))),
    h('div', { class: 'phone rv d2', 'aria-hidden': 'true' },
      h('div', { class: 'ph-top' }, h('i')),
      h('div', { class: 'ph-hello' }, h('small', {}, 'Good morning'), h('b', {}, 'Dashboard')),
      h('div', { class: 'ph-stats' }, h('div', {}, h('b', {}, '12'), h('small', {}, 'notes')), h('div', {}, h('b', {}, '4'), h('small', {}, 'staff'))),
      h('div', { class: 'ph-bars' }, [60, 85, 45, 95, 70, 55, 80].map((n) => h('i', { class: 'h' + n }))),
      h('div', { class: 'ph-row' }, h('span'), h('span'), h('span')),
      h('div', { class: 'ph-nav' }, h('i'), h('i'), h('i'), h('i')))));

  // ---- call to action + footer
  const cta = h('section', { class: 'cta' }, h('div', { class: 'wrap cta-in rv' },
    h('div', {}, h('h2', {}, 'See it for yourself.'), h('p', {}, 'Sign in with the account you were given, or read how it was built.')),
    h('div', { class: 'hero-actions' },
      h('button', { class: 'btn lg light', type: 'button', onclick: toLogin }, 'Staff sign in', icon('arrow')),
      h('a', { class: 'btn lg ghost-light', href: '/report' }, 'Project report'))));
  const footer = h('footer', { class: 'lfoot' }, h('div', { class: 'wrap foot-in' },
    h('div', {}, h('a', { class: 'brand', href: '#top' }, h('span', { class: 'brand-mark' }, 'N'), L.appName), h('p', {}, 'Salted, peppered and checked on the server.')),
    h('div', { class: 'foot-links' },
      h('a', { href: '/report' }, 'Project report'),
      h('a', { href: LINKS.site, target: '_blank', rel: 'noopener' }, 'Website code'),
      h('a', { href: LINKS.app, target: '_blank', rel: 'noopener' }, 'App code'),
      h('button', { type: 'button', onclick: toLogin }, 'Staff sign in'))),
    h('div', { class: 'wrap foot-end' }, h('small', {}, L.appName + ' - Samuel Dzenenya - PBIT 309 / PBSE 309 Computer Security')));

  const page = h('div', { class: 'landing' }, nav, hero, ticker, protection, features, roles, stats, appSec, cta, footer);
  mount(page);
  window.scrollTo(0, 0);

  // ---- life: scroll effects, code ticker, mouse tilt
  watchReveals(page);
  const onScroll = () => { if (!stillAttached(nav)) return window.removeEventListener('scroll', onScroll); nav.classList.toggle('solid', window.scrollY > 24); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (!prefersStill()) {
    const timer = setInterval(() => { if (!stillAttached(stage)) return clearInterval(timer); newCode(); }, 4000);
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      stage.style.setProperty('--rx', (((e.clientY - r.top) / r.height - 0.5) * -6).toFixed(2));
      stage.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2));
    });
  }
}
