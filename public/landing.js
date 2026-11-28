'use strict';
// The public hospital website (one page), its pictures, the icons and the animation helpers.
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


// ---------------------------------------------------------------- site details (edit these)
// The contact details are placeholders for the demonstration. Put the real ones here.
const SITE = {
  name: 'Novo Care Hospital',
  emergency: '+233 (0)00 000 0000',
  phone: '+233 (0)00 000 0000',
  email: 'info@novocare.example',
  address: 'Your street, Your town, Ghana',
};

// ---------------------------------------------------------------- the pictures
// Every picture on the site is drawn here as an SVG, so there are no image files to
// download and nothing a visitor can tamper with. To use a real photograph instead, put
// a file called hero-1.jpg, hero-2.jpg or hero-3.jpg in public/img/ (see HERO_PHOTOS).
const HERO_PHOTOS = ['/img/hero-1.jpg', '/img/hero-2.jpg', '/img/hero-3.jpg'];

function art(inner, viewBox, cls, slice) {
  const el = document.createElement('span');
  el.className = 'art ' + (cls || '');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="' + viewBox + '" preserveAspectRatio="' + (slice ? 'xMidYMid slice' : 'xMidYMid meet') + '">' + inner + '</svg>';
  return el;
}

// A grid of windows. Some of them are "lit" and softly blink.
function windows(x0, y0, cols, rows, w, hgt, gx, gy, seed) {
  let s = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = ((r * 7 + c * 3 + seed) % 5) === 0;
      s += '<rect x="' + (x0 + c * gx) + '" y="' + (y0 + r * gy) + '" width="' + w + '" height="' + hgt + '" rx="4" fill="' + (lit ? '#ffe9a8' : '#c4e7ee') + '"' + (lit ? ' class="lit"' : '') + '/>';
    }
  }
  return s;
}

// A simple flat person, standing at (x, y) where y is the bottom of the coat.
function person(x, y, skin, hair, coat, accent, tilt) {
  const t = tilt || 0;
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + t + ')">' +
    '<rect x="-96" y="-182" width="34" height="132" rx="17" fill="' + coat + '"/>' +
    '<rect x="62" y="-182" width="34" height="132" rx="17" fill="' + coat + '"/>' +
    '<path d="M-74 0 L-66 -168 Q0 -214 66 -168 L74 0 Z" fill="' + coat + '"/>' +
    '<path d="M-30 -190 L0 -140 L30 -190 Q0 -176 -30 -190Z" fill="' + accent + '"/>' +
    '<rect x="-12" y="-216" width="24" height="30" rx="8" fill="' + skin + '"/>' +
    '<circle cx="0" cy="-254" r="44" fill="' + skin + '"/>' +
    '<path d="M-46 -256 A46 46 0 0 1 46 -256 Q22 -290 -4 -280 Q-30 -274 -46 -256Z" fill="' + hair + '"/>' +
    '<circle cx="-15" cy="-252" r="3.4" fill="#25313a"/><circle cx="15" cy="-252" r="3.4" fill="#25313a"/>' +
    '<path d="M-12 -236 Q0 -226 12 -236" stroke="#25313a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M-26 -192 Q0 -118 26 -192" stroke="#2c3e48" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="0" cy="-122" r="10" fill="#f2b134"/>' +
    '</g>';
}

function sceneHospital() {
  return '<defs>' +
    '<linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc7d0"/><stop offset=".62" stop-color="#d4f0ee"/><stop offset="1" stop-color="#f6fbf8"/></linearGradient>' +
    '<radialGradient id="sunA"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd978" stop-opacity=".8"/><stop offset="1" stop-color="#ffd978" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect width="1600" height="800" fill="url(#skyA)"/>' +
    '<g class="px1"><circle class="sun-glow" cx="1330" cy="170" r="210" fill="url(#sunA)"/><circle cx="1330" cy="170" r="54" fill="#ffe08a"/>' +
    '<g class="cloud c1"><ellipse cx="330" cy="170" rx="96" ry="28" fill="#fff" opacity=".92"/><ellipse cx="386" cy="148" rx="62" ry="32" fill="#fff" opacity=".92"/><ellipse cx="276" cy="156" rx="52" ry="26" fill="#fff" opacity=".92"/></g>' +
    '<g class="cloud c2"><ellipse cx="900" cy="96" rx="80" ry="22" fill="#fff" opacity=".85"/><ellipse cx="946" cy="78" rx="50" ry="26" fill="#fff" opacity=".85"/></g>' +
    '<g class="cloud c3"><ellipse cx="1500" cy="300" rx="70" ry="20" fill="#fff" opacity=".8"/><ellipse cx="1540" cy="284" rx="44" ry="22" fill="#fff" opacity=".8"/></g></g>' +
    '<path d="M0 520 Q260 420 540 500 T1100 480 T1600 520 V800 H0Z" fill="#a9ddd5"/>' +
    '<path d="M0 600 Q320 520 640 580 T1240 570 T1600 590 V800 H0Z" fill="#84cdbf"/>' +
    '<g class="px2">' +
    '<rect x="690" y="440" width="140" height="220" fill="#e4f1ef"/><rect x="1290" y="440" width="140" height="220" fill="#e4f1ef"/>' +
    '<rect x="690" y="428" width="140" height="16" fill="#0e7c86"/><rect x="1290" y="428" width="140" height="16" fill="#0e7c86"/>' +
    windows(712, 466, 2, 3, 40, 34, 56, 60, 1) + windows(1312, 466, 2, 3, 40, 34, 56, 60, 3) +
    '<rect x="820" y="330" width="480" height="330" fill="#f7fcfb"/><rect x="1180" y="330" width="120" height="330" fill="#dcecea"/>' +
    '<rect x="810" y="314" width="500" height="22" rx="4" fill="#0e7c86"/>' +
    '<rect x="990" y="240" width="140" height="80" fill="#eef7f6"/><rect x="982" y="228" width="156" height="18" rx="4" fill="#0a5560"/>' +
    '<circle class="cross-ring" cx="1060" cy="170" r="62" fill="#fff" stroke="#f2b134" stroke-width="6"/><circle cx="1060" cy="170" r="48" fill="#0e7c86"/>' +
    '<rect x="1052" y="148" width="16" height="44" rx="3" fill="#fff"/><rect x="1038" y="162" width="44" height="16" rx="3" fill="#fff"/>' +
    '<rect x="1056" y="108" width="8" height="0" fill="#0a5560"/>' +
    windows(848, 358, 7, 4, 44, 36, 60, 66, 0) +
    '<rect x="1000" y="260" width="120" height="44" rx="4" fill="#c4e7ee"/>' +
    '<rect x="940" y="590" width="240" height="16" rx="5" fill="#0e7c86"/><rect x="954" y="606" width="12" height="54" fill="#cfe3e0"/><rect x="1154" y="606" width="12" height="54" fill="#cfe3e0"/>' +
    '<rect x="1000" y="612" width="120" height="48" rx="6" fill="#9fd5dd"/><rect x="1058" y="612" width="4" height="48" fill="#f7fcfb"/>' +
    '</g>' +
    '<rect y="660" width="1600" height="140" fill="#8fd3a8"/>' +
    '<rect y="706" width="1600" height="84" fill="#3e5a63"/><rect y="700" width="1600" height="8" fill="#cfe3e0"/>' +
    '<g fill="#fff"><rect x="40" y="746" width="90" height="8" rx="4"/><rect x="260" y="746" width="90" height="8" rx="4"/><rect x="480" y="746" width="90" height="8" rx="4"/><rect x="700" y="746" width="90" height="8" rx="4"/><rect x="920" y="746" width="90" height="8" rx="4"/><rect x="1140" y="746" width="90" height="8" rx="4"/><rect x="1360" y="746" width="90" height="8" rx="4"/></g>' +
    '<g class="amb"><rect x="0" y="672" width="190" height="66" rx="10" fill="#fff"/><path d="M190 690 H224 L246 716 V738 H190Z" fill="#fff"/><rect x="198" y="696" width="28" height="18" rx="3" fill="#9fd5dd"/>' +
    '<rect x="0" y="708" width="246" height="10" fill="#0e7c86"/><rect x="82" y="684" width="12" height="32" rx="2" fill="#d7263d"/><rect x="72" y="694" width="32" height="12" rx="2" fill="#d7263d"/>' +
    '<circle class="siren" cx="108" cy="666" r="9" fill="#d7263d"/>' +
    '<circle cx="48" cy="740" r="17" fill="#22343b"/><circle cx="48" cy="740" r="7" fill="#cfe3e0"/><circle cx="188" cy="740" r="17" fill="#22343b"/><circle cx="188" cy="740" r="7" fill="#cfe3e0"/></g>' +
    '<g class="px3">' +
    '<g class="tree"><rect x="200" y="540" width="18" height="130" fill="#7a5a3a"/><circle cx="209" cy="520" r="74" fill="#3fae8a"/><circle cx="160" cy="568" r="44" fill="#4cc19b"/><circle cx="262" cy="566" r="46" fill="#38a07f"/></g>' +
    '<g class="tree t2"><rect x="1500" y="560" width="16" height="110" fill="#7a5a3a"/><circle cx="1508" cy="540" r="62" fill="#3fae8a"/><circle cx="1464" cy="584" r="36" fill="#4cc19b"/></g>' +
    '<ellipse cx="520" cy="690" rx="90" ry="26" fill="#58bf93"/><ellipse cx="1330" cy="692" rx="110" ry="28" fill="#58bf93"/></g>';
}

function sceneSecurity() {
  let spark = '';
  for (let i = 0; i < 18; i++) {
    spark += '<circle class="tw" cx="' + (700 + ((i * 197) % 860)) + '" cy="' + (90 + ((i * 131) % 640)) + '" r="' + (2 + (i % 3)) + '" fill="#9ff0df"/>';
  }
  return '<defs>' +
    '<linearGradient id="bgB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#04222a"/><stop offset=".6" stop-color="#083e4a"/><stop offset="1" stop-color="#0e7c86"/></linearGradient>' +
    '<linearGradient id="shB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe0cc"/><stop offset="1" stop-color="#0e7c86"/></linearGradient>' +
    '</defs>' +
    '<rect width="1600" height="800" fill="url(#bgB)"/>' + spark +
    '<g class="px1" fill="none" stroke="#7fe3d0">' +
    '<circle class="spin s1" cx="1120" cy="400" r="270" stroke-opacity=".28" stroke-dasharray="6 16"/>' +
    '<circle class="spin s2" cx="1120" cy="400" r="350" stroke-opacity=".2" stroke-dasharray="40 24"/>' +
    '<circle cx="1120" cy="400" r="430" stroke-opacity=".1"/></g>' +
    '<g class="px2">' +
    '<path d="M1120 170 L1300 240 V420 C1300 540 1220 610 1120 640 C1020 610 940 540 940 420 V240 Z" fill="url(#shB)" stroke="#bff7ec" stroke-width="5"/>' +
    '<path d="M1120 200 L1272 258 V420 C1272 520 1204 580 1120 608 C1036 580 968 520 968 420 V258 Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>' +
    '<path class="shackle" d="M1084 396 V362 a36 36 0 0 1 72 0 V396" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>' +
    '<rect x="1060" y="392" width="120" height="96" rx="18" fill="#fff"/><circle cx="1120" cy="428" r="13" fill="#0e7c86"/><rect x="1115" y="434" width="10" height="28" rx="4" fill="#0e7c86"/>' +
    '</g>' +
    '<g class="px3">' +
    '<g class="float f1"><rect x="700" y="200" width="210" height="120" rx="16" fill="#fff" opacity=".96"/><rect x="722" y="224" width="90" height="12" rx="6" fill="#0e7c86"/><rect x="722" y="250" width="160" height="9" rx="4" fill="#cfe3e0"/><rect x="722" y="270" width="130" height="9" rx="4" fill="#cfe3e0"/><circle cx="880" cy="230" r="10" fill="#f2b134"/></g>' +
    '<g class="float f2"><rect x="1330" y="300" width="210" height="120" rx="16" fill="#fff" opacity=".96"/><rect x="1352" y="324" width="80" height="12" rx="6" fill="#0e7c86"/><rect x="1352" y="350" width="150" height="9" rx="4" fill="#cfe3e0"/><rect x="1352" y="370" width="110" height="9" rx="4" fill="#cfe3e0"/><circle cx="1510" cy="330" r="10" fill="#3ddc97"/></g>' +
    '<g class="float f3"><rect x="760" y="520" width="240" height="64" rx="14" fill="#04222a" stroke="#5fe0cc" stroke-opacity=".6"/><text x="780" y="560" font-family="monospace" font-size="20" fill="#9ff0df">c41e 08ab 77f9 2d10 \u2026</text></g>' +
    '<g class="float f4"><circle cx="1400" cy="560" r="44" fill="#f2b134"/><path d="M1380 560 l14 14 l28 -30" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
    '</g>';
}

function sceneTeam() {
  return '<defs>' +
    '<linearGradient id="bgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe5a8"/><stop offset=".55" stop-color="#fdf1d6"/><stop offset="1" stop-color="#dff1ee"/></linearGradient>' +
    '</defs>' +
    '<rect width="1600" height="800" fill="url(#bgC)"/>' +
    '<g class="px1"><circle cx="1300" cy="200" r="150" fill="#fff" opacity=".35"/><circle cx="780" cy="120" r="60" fill="#fff" opacity=".4"/>' +
    '<g class="plus p1"><rect x="880" y="180" width="18" height="54" rx="5" fill="#0e7c86" opacity=".55"/><rect x="862" y="198" width="54" height="18" rx="5" fill="#0e7c86" opacity=".55"/></g>' +
    '<g class="plus p2"><rect x="1450" y="420" width="14" height="42" rx="4" fill="#d7263d" opacity=".5"/><rect x="1436" y="434" width="42" height="14" rx="4" fill="#d7263d" opacity=".5"/></g>' +
    '<g class="plus p3"><rect x="720" y="470" width="12" height="36" rx="4" fill="#f2b134" opacity=".8"/><rect x="708" y="482" width="36" height="12" rx="4" fill="#f2b134" opacity=".8"/></g></g>' +
    '<g class="px2"><rect x="760" y="250" width="760" height="330" rx="26" fill="#fff" opacity=".55"/>' +
    '<rect x="790" y="280" width="200" height="270" rx="14" fill="#bfe6ee"/><rect x="1020" y="280" width="200" height="270" rx="14" fill="#bfe6ee"/><rect x="1250" y="280" width="240" height="270" rx="14" fill="#bfe6ee"/>' +
    '<path d="M790 450 Q890 380 990 450 V550 H790Z" fill="#9fd5dd"/><path d="M1020 430 Q1120 360 1220 430 V550 H1020Z" fill="#9fd5dd"/>' +
    '<path d="M0 0" /></g>' +
    '<rect y="640" width="1600" height="160" fill="#cfe9e4"/><rect y="640" width="1600" height="10" fill="#b5d9d2"/>' +
    '<g class="px3">' +
    '<g class="bob b1">' + person(1010, 700, '#8d5a3b', '#1d1a1a', '#ffffff', '#0e7c86', 0) + '</g>' +
    '<g class="bob b2">' + person(1190, 720, '#f1c9a5', '#6b3b1e', '#0e7c86', '#ffffff', 0) + '</g>' +
    '<g class="bob b3">' + person(1370, 700, '#c98b5e', '#2b1d12', '#f4f8f8', '#f2b134', 0) + '</g>' +
    '<g transform="translate(1140 568)"><rect width="104" height="70" rx="8" fill="#22343b" transform="rotate(-8)"/><rect x="8" y="8" width="88" height="54" rx="4" fill="#9ff0df" transform="rotate(-8)"/></g>' +
    '<g fill="#3fae8a"><ellipse cx="660" cy="640" rx="34" ry="64"/><ellipse cx="716" cy="652" rx="26" ry="52"/><ellipse cx="610" cy="654" rx="24" ry="48"/></g><rect x="632" y="650" width="70" height="90" rx="10" fill="#f2b134"/></g>' +
    '<path class="beat" d="M0 770 H400 L430 740 L460 790 L490 700 L520 800 L550 770 H1600" fill="none" stroke="#0e7c86" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>';
}

// The picture beside "Who we are": a doctor in an arched frame.
function sceneWelcome() {
  return '<defs><clipPath id="arch"><path d="M0 560V240a240 240 0 0 1 480 0V560z"/></clipPath>' +
    '<linearGradient id="bgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfeeea"/><stop offset="1" stop-color="#f2faf8"/></linearGradient></defs>' +
    '<g clip-path="url(#arch)"><rect width="480" height="560" fill="url(#bgW)"/>' +
    '<circle cx="380" cy="120" r="70" fill="#fff" opacity=".7"/><rect x="50" y="120" width="120" height="150" rx="12" fill="#bfe6ee"/><rect x="108" y="120" width="4" height="150" fill="#fff"/><rect x="50" y="192" width="120" height="4" fill="#fff"/>' +
    '<g fill="#3fae8a"><ellipse cx="410" cy="440" rx="28" ry="60"/><ellipse cx="452" cy="452" rx="22" ry="46"/></g>' +
    '<rect y="470" width="480" height="90" fill="#0e7c86"/><rect y="466" width="480" height="10" fill="#0a5560"/>' +
    '<g class="bob b1">' + person(240, 506, '#8d5a3b', '#1d1a1a', '#ffffff', '#0e7c86', 0) + '</g>' +
    '<rect x="60" y="440" width="120" height="60" rx="8" fill="#fff"/><rect x="74" y="454" width="60" height="8" rx="4" fill="#cfe3e0"/><rect x="74" y="472" width="86" height="8" rx="4" fill="#cfe3e0"/></g>' +
    '<path d="M0 560V240a240 240 0 0 1 480 0V560z" fill="none" stroke="#f2b134" stroke-width="6"/>';
}

// A map-like picture for the contact section.
function sceneMap() {
  return '<rect width="640" height="380" fill="#e8f3ef"/>' +
    '<path d="M0 90 H640 M0 250 H640 M130 0 V380 M360 0 V380 M520 0 V380" stroke="#fff" stroke-width="16"/>' +
    '<path d="M0 170 Q220 120 420 200 T640 160" fill="none" stroke="#fff" stroke-width="22"/>' +
    '<rect x="150" y="110" width="60" height="44" rx="8" fill="#cfe3dd"/><rect x="390" y="270" width="90" height="56" rx="8" fill="#cfe3dd"/><rect x="540" y="30" width="70" height="50" rx="8" fill="#cfe3dd"/><rect x="20" y="280" width="80" height="60" rx="8" fill="#b9dfc8"/>' +
    '<circle class="pin-pulse" cx="270" cy="190" r="30" fill="#d7263d" opacity=".25"/>' +
    '<g class="pin"><path d="M270 214 C250 188 246 176 246 166 a24 24 0 0 1 48 0 c0 10 -4 22 -24 48z" fill="#d7263d"/><circle cx="270" cy="166" r="9" fill="#fff"/></g>';
}

// ---------------------------------------------------------------- the sign-in pop-up
// The staff sign-in is a window on top of the website, so the site stays on one page.
let portalEl = null;
let portalReturn = null;

function closePortal() {
  if (portalEl) { portalEl.remove(); portalEl = null; }
  document.body.classList.remove('modal-open');
  if (portalReturn && document.body.contains(portalReturn)) portalReturn.focus();
  portalReturn = null;
}

function openPortal(content) {
  if (!portalEl) {
    portalReturn = document.activeElement;
    const card = h('div', { class: 'modal-card', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Staff sign in' });
    const back = h('div', { class: 'modal-back' });
    back.addEventListener('click', (e) => { if (e.target === back && ME === null) closePortal(); });
    back.append(card);
    portalEl = back;
    document.body.append(back);
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && portalEl === back) closePortal(); });
  }
  const card = portalEl.querySelector('.modal-card');
  card.replaceChildren(
    h('button', { class: 'modal-x', type: 'button', 'aria-label': 'Close', onclick: closePortal }, icon('close')),
    h('div', { class: 'modal-brand' }, h('span', { class: 'brand-mark' }, h('i', { class: 'bm-cross' })), h('div', {}, h('b', {}, SITE.name), h('small', {}, 'Staff portal'))),
    h('div', { class: 'modal-body' }, content));
  card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
}

function ensureLanding() { if (!document.querySelector('.landing')) viewLanding(); }

// ---------------------------------------------------------------- the website
function viewLanding() {
  closePortal();
  const toLogin = () => viewLogin();
  const go2 = (id) => () => { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: prefersStill() ? 'auto' : 'smooth', block: 'start' }); };
  const roleKeys = ['inputter', 'manager', 'admin', 'administrator'];

  // ---- top bar (like a real hospital: emergency line first)
  const topbar = h('div', { class: 'topbar' }, h('div', { class: 'wrap topbar-in' },
    h('a', { class: 'tb-emerg', href: 'tel:' + SITE.emergency.replace(/[^+\d]/g, '') }, h('span', { class: 'siren-dot' }), h('span', { class: 'hide-s' }, '24-hour emergency: '), h('span', { class: 'show-s' }, 'Emergency: '), h('b', {}, SITE.emergency)),
    h('div', { class: 'tb-r' },
      h('span', { class: 'tb-i' }, icon('mail'), SITE.email),
      h('span', { class: 'tb-i hide-s' }, icon('pin'), SITE.address),
      h('button', { class: 'tb-link', type: 'button', onclick: toLogin }, icon('lock'), 'Staff sign in'))));

  // ---- navigation
  const navItems = [['about', 'About'], ['departments', 'Departments'], ['team', 'Care team'], ['protection', 'Data protection'], ['news', 'News'], ['contact', 'Contact']];
  const links = h('nav', { class: 'lnav-links', id: 'lnav-links', 'aria-label': 'Main' },
    navItems.map(([id, t]) => h('a', { href: '#' + id, 'data-s': id }, t)));
  const burger = h('button', { class: 'burger', type: 'button', 'aria-label': 'Open menu', 'aria-expanded': 'false' }, icon('menu'));
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.replaceChildren(icon(open ? 'close' : 'menu'));
  });
  links.addEventListener('click', (e) => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.replaceChildren(icon('menu')); } });
  const nav = h('header', { class: 'lnav' }, topbar,
    h('div', { class: 'navbar' }, h('div', { class: 'wrap lnav-in' },
      h('a', { class: 'brand', href: '#top' }, h('span', { class: 'brand-mark' }, h('i', { class: 'bm-cross' })), h('span', { class: 'brand-t' }, h('b', {}, 'Novo Care'), h('small', {}, 'Hospital'))),
      links,
      h('div', { class: 'lnav-cta' },
        h('button', { class: 'btn sm gold', type: 'button', onclick: go2('book') }, icon('calendar'), 'Book', h('span', { class: 'hide-s' }, ' appointment')),
        burger))));

  // ---- hero slider
  const slides = [
    { art: sceneHospital(), eyebrow: 'Welcome to ' + SITE.name, title: ['Health', 'first.', 'Every', 'patient,', 'every', 'record.'],
      text: 'Compassionate clinic care, and a records system that keeps every patient\'s information private and safe.',
      a: ['Book an appointment', 'book'], b: ['Meet our departments', 'departments'] },
    { art: sceneSecurity(), eyebrow: 'Private by design', title: ['Your', 'records', 'are', 'locked,', 'not', 'just', 'stored.'],
      text: 'Passwords are salted, peppered and hashed. Staff sign in with two steps. Patient notes are encrypted before they reach the database.',
      a: ['See how we protect data', 'protection'], b: ['Read the project report', null] },
    { art: sceneTeam(), eyebrow: 'Our care team', title: ['A', 'team', 'for', 'every', 'part', 'of', 'your', 'care.'],
      text: 'Nurses, doctors, records officers and administrators each see only what their role needs, and every action is written to an audit log.',
      a: ['Meet the team', 'team'], b: ['Staff sign in', 'login'] },
  ];
  let cur = 0;
  let timer = null;
  const slideEls = slides.map((s, i) => {
    const photo = h('i', { class: 'photo' });
    const probe = new Image();
    probe.onload = () => { photo.style.setProperty('background-image', 'url("' + HERO_PHOTOS[i] + '")'); photo.parentNode && photo.parentNode.classList.add('has-photo'); };
    probe.src = HERO_PHOTOS[i];
    const bg = h('div', { class: 'slide-bg' }, art(s.art, '0 0 1600 800', 'scene', true), photo);
    const words = s.title.map((w, k) => { const sp = h('span', { class: 'w' }, w + ' '); sp.style.setProperty('--i', String(k)); return sp; });
    const btn = (pair, cls) => pair[1] === null
      ? h('a', { class: 'btn lg ' + cls, href: '/report' }, pair[0])
      : pair[1] === 'login' ? h('button', { class: 'btn lg ' + cls, type: 'button', onclick: toLogin }, pair[0])
        : h('button', { class: 'btn lg ' + cls, type: 'button', onclick: go2(pair[1]) }, pair[0]);
    const copy = h('div', { class: 'slide-copy' },
      h('span', { class: 'eyebrow' }, h('i'), s.eyebrow),
      h('h1', {}, words),
      h('p', { class: 'lead' }, s.text),
      h('div', { class: 'hero-actions' }, btn(s.a, 'gold'), btn(s.b, 'ghost-light')));
    return h('div', { class: 'slide' + (i === 0 ? ' on' : ''), 'aria-hidden': i === 0 ? 'false' : 'true' }, bg, copy);
  });
  const dots = slides.map((s, i) => h('button', { class: 'dot' + (i === 0 ? ' on' : ''), type: 'button', 'aria-label': 'Show slide ' + (i + 1), onclick: () => show(i, true) }));
  const typed = h('span', { class: 'typed-t' });
  const bar = h('i', { class: 'bar-fill' });
  const hero = h('section', { class: 'hero', id: 'top' },
    h('div', { class: 'slides' }, slideEls),
    h('div', { class: 'hero-shade', 'aria-hidden': 'true' }),
    h('div', { class: 'hero-ui wrap' },
      h('div', { class: 'typed' }, h('span', {}, 'We offer'), typed, h('em', { class: 'caret' })),
      h('div', { class: 'hero-nav' },
        h('button', { class: 'arrow', type: 'button', 'aria-label': 'Previous slide', onclick: () => show(cur - 1, true) }, icon('back')),
        h('div', { class: 'dots' }, dots),
        h('button', { class: 'arrow', type: 'button', 'aria-label': 'Next slide', onclick: () => show(cur + 1, true) }, icon('arrow')))),
    h('div', { class: 'hero-bar', 'aria-hidden': 'true' }, bar));
  function show(n, user) {
    cur = (n + slides.length) % slides.length;
    slideEls.forEach((el, i) => { el.classList.toggle('on', i === cur); el.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
    dots.forEach((d, i) => d.classList.toggle('on', i === cur));
    bar.classList.remove('run'); void bar.offsetWidth; if (!prefersStill()) bar.classList.add('run');
    if (user) restart();
  }
  function restart() {
    clearInterval(timer);
    if (prefersStill()) return;
    timer = setInterval(() => { if (!stillAttached(hero)) return clearInterval(timer); if (!hero.matches(':hover') && !hero.contains(document.activeElement)) show(cur + 1); }, 7500);
  }

  // ---- quick access cards
  const quick = h('section', { class: 'quick' }, h('div', { class: 'wrap qgrid' },
    [['ambulance', 'Emergency', 'Open 24 hours, every day.', 'Call now', 'red', () => { window.location.href = 'tel:' + SITE.emergency.replace(/[^+\d]/g, ''); }],
      ['calendar', 'Book an appointment', 'Choose a department and a day.', 'Book now', '', go2('book')],
      ['lock', 'Staff sign in', 'Doctors, nurses and records staff.', 'Open the portal', '', toLogin],
      ['phone', 'Mobile app', 'The same account on Android.', 'Get the app', '', () => window.open(LINKS.apk, '_blank', 'noopener')]]
      .map(([ico, t, d, cta, cls, fn], i) => h('button', { class: 'qcard rv d' + (i + 1) + ' ' + cls, type: 'button', onclick: fn },
        h('span', { class: 'qico' }, icon(ico)), h('b', {}, t), h('small', {}, d), h('span', { class: 'qcta' }, cta, icon('arrow'))))));

  // ---- about + opening hours
  const hoursRows = [['Monday - Friday', '8:00 am - 5:00 pm', [1, 2, 3, 4, 5]], ['Saturday', '8:00 am - 1:00 pm', [6]], ['Sunday', 'Emergency only', [0]]];
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const openNow = (day >= 1 && day <= 5 && mins >= 480 && mins < 1020) || (day === 6 && mins >= 480 && mins < 780);
  const hoursEl = h('div', { class: 'hours' },
    h('div', { class: 'hours-h' }, h('b', {}, 'Opening hours'), h('span', { class: 'openchip ' + (openNow ? 'yes' : 'no') }, h('i'), openNow ? 'Clinic open now' : 'Clinic closed now')),
    hoursRows.map(([d, t, days]) => h('div', { class: 'hrow' + (days.includes(day) ? ' today' : '') }, h('span', {}, d), h('b', {}, t))),
    h('div', { class: 'hrow em' }, h('span', {}, 'Emergency'), h('b', {}, '24 hours')));
  const about = h('section', { class: 'sec', id: 'about' }, h('div', { class: 'wrap about-grid' },
    h('div', { class: 'about-pic rv' },
      art(sceneWelcome(), '0 0 480 560', 'welcome'),
      h('span', { class: 'badge b-a' }, icon('shield'), 'Records protected'),
      h('span', { class: 'badge b-b' }, icon('clock'), 'Open 24 hours')),
    h('div', { class: 'about-copy' },
      h('p', { class: 'kicker rv' }, 'Who we are'),
      h('h2', { class: 'rv d1' }, 'Choose a hospital that protects your care and your privacy.'),
      h('p', { class: 'sec-lead rv d2' }, SITE.name + ' is a clinic built around two promises: good care at the bedside, and patient information that stays confidential. Every patient note is encrypted, every sign-in is checked twice, and every action is recorded.'),
      h('ul', { class: 'ticks rv d3' }, ['General and specialist clinics under one roof', 'Staff accounts secured by password and authenticator app', 'Roles that limit who can see which patient notes'].map((t) => h('li', {}, icon('check'), t))),
      h('div', { class: 'rv d4' }, hoursEl))));

  // ---- numbers
  const nums = [[24, 'hours of emergency cover'], [600000, 'hash rounds on every password'], [256, 'bit encryption on patient notes'], [4, 'staff roles, each with limits']];
  const stats = h('section', { class: 'stats' }, h('div', { class: 'wrap sgrid' }, nums.map((n, i) =>
    h('div', { class: 'snum rv d' + (i + 1) }, h('b', { class: 'count', 'data-to': String(n[0]) }, '0'), h('span', {}, n[1])))));

  // ---- departments (click a card to read about it)
  const depts = [
    ['ambulance', 'Emergency', 'Round-the-clock care for urgent illness and injury.', 'The emergency desk is open every hour of every day. Triage nurses see the most urgent patients first, and the doctor on duty writes the encounter into the patient\'s record.', 'Only staff who are signed in with two steps can open or add emergency notes.'],
    ['steth', 'General outpatient', 'Check-ups, fevers, aches and follow-up visits.', 'Our general physicians see walk-in and booked patients, record vital signs and decide whether a specialist or a test is needed.', 'Nurses add notes; doctors read every note for their patients.'],
    ['flask', 'Laboratory', 'Blood, urine and other tests with clear results.', 'Samples are labelled at the bedside and results go straight to the doctor who ordered them, so nothing is copied by hand.', 'Results are stored as encrypted notes, so a stolen database shows nothing readable.'],
    ['pill', 'Pharmacy', 'Prescriptions filled and explained.', 'The pharmacist checks each prescription against the patient\'s notes and explains how and when to take every medicine.', 'Access is limited by role, and every view is written to the audit log.'],
    ['baby', 'Mother and child', 'Antenatal care, delivery support and child welfare.', 'Regular check-ups for mothers and babies, growth monitoring and immunisation records kept in one place.', 'Sensitive family details are encrypted with AES-256-GCM.'],
    ['tooth', 'Dental', 'Check-ups, cleaning and treatment.', 'Routine dental care and early treatment, with clear notes about what was done and what comes next.', 'The records officer can correct entries; the audit log keeps the history.'],
    ['heart', 'Cardiac clinic', 'Heart checks and long-term care.', 'Blood pressure, heart rhythm and lifestyle advice for patients who need regular monitoring.', 'Long-term notes are backed up in encrypted snapshots that can be restored.'],
    ['notes', 'Records and security', 'Where every patient note is kept safe.', 'The records office keeps notes accurate and private. It is also where this system lives: salted and peppered passwords, two-step sign-in, role-based access and an audit trail.', 'The Administrator can create backups, restore them and review the full audit log.'],
  ];
  const deptDetail = h('div', { class: 'dept-detail' });
  const deptGrid = h('div', { class: 'dgrid' });
  function showDept(i) {
    const d = depts[i];
    deptGrid.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
    deptDetail.replaceChildren(
      h('span', { class: 'dd-ico' }, icon(d[0])),
      h('div', { class: 'dd-body' }, h('h3', {}, d[1]), h('p', {}, d[3]),
        h('div', { class: 'dd-sec' }, icon('shield'), h('span', {}, h('b', {}, 'How we protect it: '), d[4])),
        h('button', { class: 'btn', type: 'button', onclick: () => { const sel = document.getElementById('bk-dept'); if (sel) sel.value = d[1]; go2('book')(); } }, 'Book in ' + d[1], icon('arrow'))));
    deptDetail.classList.remove('swap'); void deptDetail.offsetWidth; deptDetail.classList.add('swap');
  }
  depts.forEach((d, i) => {
    const b = h('button', { class: 'dcard rv d' + ((i % 4) + 1), type: 'button', 'aria-pressed': 'false' }, h('span', { class: 'dico' }, icon(d[0])), h('b', {}, d[1]), h('small', {}, d[2]), h('span', { class: 'dmore' }, 'Read more', icon('arrow')));
    b.addEventListener('click', () => { showDept(i); if (window.innerWidth < 900) deptDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
    deptGrid.append(b);
  });
  const departments = h('section', { class: 'sec alt', id: 'departments' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Our practice areas'),
    h('h2', { class: 'rv d1' }, 'Eight departments, one careful system.'),
    h('p', { class: 'sec-lead rv d2' }, 'Select a department to see what it does and how its patient notes are protected.'),
    deptGrid, deptDetail));
  showDept(0);

  // ---- care team (roles from the real system)
  const peopleStyle = {
    inputter: ['#f1c9a5', '#6b3b1e', '#0e7c86', '#ffffff'],
    manager: ['#8d5a3b', '#1d1a1a', '#ffffff', '#0e7c86'],
    admin: ['#c98b5e', '#2b1d12', '#f4f8f8', '#f2b134'],
    administrator: ['#e0b08a', '#3a2a22', '#0a5560', '#f2b134'],
  };
  const roleBlurb = {
    inputter: 'First contact. Records what happens at the bedside.',
    manager: 'Reviews notes and decides on treatment.',
    admin: 'Keeps the records complete, accurate and private.',
    administrator: 'Looks after staff accounts, backups and security.',
  };
  const fallbackAbilities = ['Sign in with two-step verification', 'Work with the ' + L.records + ' this role may see'];
  const teamGrid = h('div', { class: 'tgrid' }, roleKeys.map((k, i) => {
    const p = peopleStyle[k];
    const list = (L.abilities && L.abilities[k] && L.abilities[k].length) ? L.abilities[k] : fallbackAbilities;
    const more = h('div', { class: 'tmore' }, h('ul', { class: 'ticks' }, list.map((t) => h('li', {}, icon('check'), t))));
    const card = h('article', { class: 'tcard rv d' + (i + 1) },
      h('div', { class: 'tpic' }, art(person(100, 300, p[0], p[1], p[2], p[3], 0), '0 -24 200 324', 'avatar')),
      h('h3', {}, roleName(k)), h('p', {}, roleBlurb[k]),
      h('div', { class: 'meter', 'aria-label': 'Level of access ' + (i + 1) + ' of 4' }, [1, 2, 3, 4].map((n) => h('i', { class: n <= i + 1 ? 'on' : '' }))),
      h('button', { class: 'tbtn', type: 'button', 'aria-expanded': 'false' }, 'What this role can do', icon('arrow')), more);
    card.querySelector('.tbtn').addEventListener('click', (e) => {
      const open = card.classList.toggle('open');
      e.currentTarget.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    return card;
  }));
  const team = h('section', { class: 'sec', id: 'team' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Meet our health experts'),
    h('h2', { class: 'rv d1' }, 'Four roles. Each one sees only its own part.'),
    h('p', { class: 'sec-lead rv d2' }, 'Every request is checked on the server, so a hidden button is never the only protection.'),
    teamGrid));

  // ---- why choose us
  const why = h('section', { class: 'sec alt', id: 'why' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Why choose us'),
    h('h2', { class: 'rv d1' }, 'Care you can trust, privacy you can count on.'),
    h('div', { class: 'fgrid' }, [
      ['heart', 'Quality healthcare', 'Clear notes and joined-up teams mean fewer repeated questions and faster decisions.'],
      ['shield', 'Two-step sign-in', 'A password and a 6-digit authenticator code. Five wrong tries lock the account for 15 minutes.'],
      ['lock', 'Encrypted ' + L.records, 'Details are encrypted with AES-256-GCM before they reach the database.'],
      ['clock', 'A full audit trail', 'Sign-ins, failures, changes, backups and restores are recorded with who and when.'],
      ['db', 'Backup and restore', 'One button saves an encrypted snapshot. The Administrator can go back to any of them.'],
      ['phone', 'Website and phone app', 'Install the site from the browser, or use the Android app. Both share one account.'],
    ].map((f, i) => h('article', { class: 'fcard rv d' + ((i % 3) + 1) }, h('span', { class: 'fico' }, icon(f[0])), h('h3', {}, f[1]), h('p', {}, f[2]))))));

  // ---- data protection (the security lesson, with the live demo)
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
  const demoBtn = h('button', { class: 'btn gold', type: 'button' }, 'Protect it');
  const row = (k, v, cls) => h('div', { class: 'drow ' + (cls || '') }, h('span', {}, k), h('code', {}, v));
  demoBtn.addEventListener('click', async () => {
    const pw = demoIn.value;
    if (!pw) { demoOut.replaceChildren(h('p', { class: 'muted' }, 'Type any password first.')); return; }
    if (!(window.crypto && crypto.subtle)) { demoOut.replaceChildren(h('p', { class: 'muted' }, 'This browser cannot run the demo.')); return; }
    demoBtn.disabled = true;
    demoOut.replaceChildren(h('p', { class: 'muted' }, 'Hashing 600,000 times\u2026'));
    try {
      const salt = Array.from(crypto.getRandomValues(new Uint8Array(16))).map((b) => b.toString(16).padStart(2, '0')).join('');
      const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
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
  const protection = h('section', { class: 'sec dark', id: 'protection' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Data protection'),
    h('h2', { class: 'rv d1' }, 'Nobody can read a password, not even us.'),
    h('p', { class: 'sec-lead rv d2' }, 'Every password is mixed with a random salt and a secret pepper, then hashed 600,000 times. Try it with any password below.'),
    pipeline,
    h('div', { class: 'demo rv' },
      h('div', { class: 'demo-l' },
        h('h3', {}, 'Try it yourself'),
        h('p', { class: 'muted' }, 'This runs in your browser with a demo pepper. The real pepper is a secret on the server and never reaches the page.'),
        h('label', { for: 'demo-pass' }, 'Any password'), demoIn, demoBtn),
      demoOut)));

  // ---- news / notice board
  const news = [
    ['Notice', 'Two-step sign-in is required for every staff account', 'Staff enter a password and a 6-digit code from an authenticator app. After five wrong tries the account is locked for 15 minutes.', 'shield'],
    ['App', 'The Android app is ready to download', 'The app has the same screens as the website and keeps its sign-in token in the phone\'s secure storage.', 'phone'],
    ['Safety', 'Encrypted backups protect patient notes', 'The Administrator can save an encrypted snapshot at any time and restore it if something goes wrong.', 'db'],
  ];
  const newsSec = h('section', { class: 'sec', id: 'news' }, h('div', { class: 'wrap' },
    h('p', { class: 'kicker rv' }, 'Notice board'),
    h('h2', { class: 'rv d1' }, 'Latest from ' + SITE.name),
    h('div', { class: 'ngrid' }, news.map((n, i) => h('article', { class: 'ncard rv d' + (i + 1) },
      h('div', { class: 'nthumb t' + i }, icon(n[3])),
      h('div', { class: 'nbody' }, h('span', { class: 'tag' }, n[0]), h('h3', {}, n[1]), h('p', {}, n[2])))))));

  // ---- appointment form (demonstration only)
  const bkBox = h('div');
  const bkForm = h('form', { class: 'bk-form', autocomplete: 'off', novalidate: true },
    h('div', { class: 'two-f' },
      h('div', {}, h('label', { for: 'bk-name' }, 'Full name'), h('input', { id: 'bk-name', name: 'n', maxlength: 80, required: true })),
      h('div', {}, h('label', { for: 'bk-phone' }, 'Phone'), h('input', { id: 'bk-phone', name: 'p', maxlength: 20, inputmode: 'tel', required: true }))),
    h('div', { class: 'two-f' },
      h('div', {}, h('label', { for: 'bk-dept' }, 'Department'), h('select', { id: 'bk-dept', name: 'd' }, depts.map((d) => h('option', { value: d[1] }, d[1])))),
      h('div', {}, h('label', { for: 'bk-date' }, 'Preferred day'), h('input', { id: 'bk-date', name: 'dt', type: 'date', required: true }))),
    h('button', { class: 'btn gold block', type: 'submit' }, 'Request appointment'));
  bkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = bkForm.querySelector('#bk-name').value.trim();
    const phone = bkForm.querySelector('#bk-phone').value.trim();
    const date = bkForm.querySelector('#bk-date').value;
    if (!name || !phone || !date) { say(bkBox, 'error', 'Please fill in your name, phone and a day.'); return; }
    say(bkBox, 'ok', 'Thank you, ' + name + '. This is a demonstration website, so nothing was sent and nothing was saved.');
    bkForm.reset();
  });
  const book = h('section', { class: 'book', id: 'book' }, h('div', { class: 'wrap book-in' },
    h('div', { class: 'book-copy rv' },
      h('p', { class: 'kicker light' }, 'Book an appointment'),
      h('h2', {}, 'Tell us when, and we will make room.'),
      h('p', {}, 'Choose a department and a day. In a live hospital this would go to the front desk; here it is a demonstration only, and no patient details are stored.'),
      h('ul', { class: 'ticks light' }, ['Free to request', 'Reply within one working day', 'Emergencies: call ' + SITE.emergency].map((t) => h('li', {}, icon('check'), t)))),
    h('div', { class: 'book-card rv d2' }, bkBox, bkForm)));

  // ---- contact
  const contact = h('section', { class: 'sec', id: 'contact' }, h('div', { class: 'wrap contact-grid' },
    h('div', { class: 'contact-copy' },
      h('p', { class: 'kicker rv' }, 'Contact us'),
      h('h2', { class: 'rv d1' }, 'We are here when you need us.'),
      h('ul', { class: 'clist rv d2' },
        h('li', {}, icon('ambulance'), h('div', {}, h('small', {}, 'Emergency, 24 hours'), h('b', {}, SITE.emergency))),
        h('li', {}, icon('call'), h('div', {}, h('small', {}, 'General enquiries'), h('b', {}, SITE.phone))),
        h('li', {}, icon('mail'), h('div', {}, h('small', {}, 'Email'), h('b', {}, SITE.email))),
        h('li', {}, icon('pin'), h('div', {}, h('small', {}, 'Address'), h('b', {}, SITE.address)))),
      h('p', { class: 'muted small rv d3' }, 'These contact details are placeholders for the demonstration. Edit them in the SITE block at the top of landing.js.')),
    h('div', { class: 'map rv d2' }, art(sceneMap(), '0 0 640 380', 'mapart', true))));

  // ---- footer
  const footer = h('footer', { class: 'lfoot' },
    h('div', { class: 'wrap foot-grid' },
      h('div', {}, h('a', { class: 'brand', href: '#top' }, h('span', { class: 'brand-mark' }, h('i', { class: 'bm-cross' })), h('span', { class: 'brand-t' }, h('b', {}, 'Novo Care'), h('small', {}, 'Hospital'))),
        h('p', {}, 'Salted, peppered and checked on the server.')),
      h('div', { class: 'foot-links' }, h('b', {}, 'Explore'), navItems.map(([id, t]) => h('a', { href: '#' + id }, t))),
      h('div', { class: 'foot-links' }, h('b', {}, 'Project'),
        h('a', { href: '/report' }, 'Project report'),
        h('a', { href: LINKS.site, target: '_blank', rel: 'noopener' }, 'Website code'),
        h('a', { href: LINKS.app, target: '_blank', rel: 'noopener' }, 'App code'),
        h('a', { href: LINKS.apk, target: '_blank', rel: 'noopener' }, 'Android app'),
        h('button', { type: 'button', onclick: toLogin }, 'Staff sign in'))),
    h('div', { class: 'wrap foot-end' }, h('small', {}, SITE.name + ' is a demonstration site. Built by Samuel Dzenenya for PBIT 309 / PBSE 309 Computer Security.')));

  const page = h('div', { class: 'landing' }, nav, hero, quick, about, stats, departments, team, why, protection, newsSec, book, contact, footer);
  mount(page);
  window.scrollTo(0, 0);

  // ---- life
  watchReveals(page);
  show(0);
  restart();

  // scroll: solid nav, which link is active
  const spy = navItems.map(([id]) => document.getElementById(id));
  const onScroll = () => {
    if (!stillAttached(nav)) return window.removeEventListener('scroll', onScroll);
    nav.classList.toggle('solid', window.scrollY > 40);
    let active = null;
    spy.forEach((s) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) active = s.id; });
    links.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.dataset.s === active));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!prefersStill()) {
    // headline strapline types itself, one phrase after another
    const phrases = ['24-hour emergency care', 'General and specialist clinics', 'Records locked with two-step sign-in', 'A care team for every need'];
    let pi = 0; let ci = 0; let del = false;
    const tick = () => {
      if (!stillAttached(typed)) return;
      const p = phrases[pi];
      ci += del ? -1 : 1;
      typed.textContent = ' ' + p.slice(0, ci);
      let wait = del ? 28 : 62;
      if (!del && ci === p.length) { del = true; wait = 1700; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 350; }
      setTimeout(tick, wait);
    };
    tick();
    // the picture moves a little with the mouse
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      hero.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    });
  } else {
    typed.textContent = ' 24-hour emergency care';
  }
}
