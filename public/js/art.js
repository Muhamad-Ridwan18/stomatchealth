import { R } from './data.js';

/* ---------- gambar ---------- */
let uid = 0;
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const leafs = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0 0C10-20 40-20 54 0 40 20 10 20 0 0Z" fill="#2f8f4a"/><path d="M0 0C10 20 40 20 54 0Z" fill="#1f7239"/><path d="M2 0H48" stroke="#8ccf8f" stroke-width="2"/></g>`;
const coin = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="2" cy="4" r="17" fill="#0002"/><circle r="17" fill="#e8701a"/><circle r="13" fill="#ff9238"/><circle r="5" fill="#ffb469"/></g>`;
const ban = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="3" cy="5" r="23" fill="#0002"/><circle r="23" fill="#f3d36b"/><circle r="19" fill="#fff1bd"/><path d="M0-7L1-1M-6 4L-1 1M6 4L1 1" stroke="#a87b35" stroke-width="3" stroke-linecap="round"/></g>`;
const cube = (x, y, a, c, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><rect x="-17" y="-13" width="40" height="36" rx="7" fill="#0002"/><rect x="-20" y="-18" width="40" height="36" rx="7" fill="${c[1]}"/><rect x="-20" y="-18" width="40" height="28" rx="7" fill="${c[0]}"/></g>`;
const shred = (q, x, y, w, h, n) =>
  Array.from({ length: n }, () => {
    const a = x + (q() - 0.5) * w,
      b = y + (q() - 0.5) * h,
      d = (q() - 0.5) * 50;
    return `<path d="M${a - 20} ${b}q20 ${d} 42 ${d / 4}" stroke="${q() > 0.5 ? '#f7dcb0' : '#dfb47a'}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  }).join('');
const rice = (q, x, y, r) =>
  `<circle cx="${x + 3}" cy="${y + 6}" r="${r}" fill="#0002"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf4"/>` +
  Array.from({ length: 26 }, () => {
    const a = q() * 6.3,
      d = q() * r * 0.86;
    return `<ellipse cx="${x + Math.cos(a) * d}" cy="${y + Math.sin(a) * d}" rx="6" ry="2.6" fill="#e6dfc9" transform="rotate(${q() * 180} ${x + Math.cos(a) * d} ${y + Math.sin(a) * d})"/>`;
  }).join('');
const TOP = {
  'bubur-ayam': (q) =>
    shred(q, 185, 135, 90, 50, 15) +
    coin(262, 120) +
    coin(246, 170, 0.9) +
    coin(278, 158, 0.8) +
    leafs(140, 190, -20, 0.8) +
    leafs(152, 206, -50, 0.6),
  'oatmeal-pisang': (q) =>
    Array.from(
      { length: 40 },
      () => `<ellipse cx="${100 + q() * 200}" cy="${50 + q() * 200}" rx="9" ry="6" fill="${q() > 0.5 ? '#d9b98a' : '#f7e7cc'}"/>`,
    ).join('') +
    ban(150, 120) +
    ban(192, 104) +
    ban(234, 116) +
    ban(258, 152) +
    ban(174, 152, 0.9) +
    ban(216, 158, 0.95),
  'roti-pisang': () =>
    [
      [148, -12],
      [252, 9],
    ]
      .map(
        ([x, a]) =>
          `<g transform="translate(${x} 150) rotate(${a})"><path d="M-44-44C-60-74 60-74 44-44V52Q44 60 36 60H-36Q-44 60-44 52Z" fill="#a8672c"/><path d="M-37-40C-46-62 46-62 37-40V48Q37 53 32 53H-32Q-37 53-37 48Z" fill="#ecc283"/></g>` +
          ban(x - 15, 122, 0.8) +
          ban(x + 18, 138, 0.8) +
          ban(x - 12, 168, 0.8),
      )
      .join(''),
  'tim-ikan': (q) =>
    rice(q, 136, 136, 50) +
    `<g transform="translate(248 158) rotate(-16)"><path d="M-72 8C-50-40 40-42 76-4 44 36-46 42-72 8Z" fill="#0002" transform="translate(3 7)"/><path d="M-72 8C-50-40 40-42 76-4 44 36-46 42-72 8Z" fill="#f6e6d6"/><path d="M-72 8C-46 42 44 36 76-4 40 18-40 24-72 8Z" fill="#e3c6ad"/><path d="M-34-18q12 18 0 38M-6-23q12 20 0 44M24-20q12 18 0 34" stroke="#d6b092" stroke-width="3.5" fill="none"/></g><path d="M224 142l34-12M232 156l36-14" stroke="#f1c84b" stroke-width="6" stroke-linecap="round"/>` +
    coin(190, 212, 0.85) +
    coin(222, 222, 0.8) +
    leafs(200, 84, -12, 0.9),
  'sup-ayam': (q) =>
    cube(150, 122, 12, ['#ffe08a', '#e8bb52'], 1.1) +
    cube(214, 104, -18, ['#ffe08a', '#e8bb52'], 1.1) +
    cube(196, 186, 30, ['#ffe08a', '#e8bb52'], 1.1) +
    shred(q, 254, 158, 50, 44, 9) +
    coin(174, 154) +
    coin(230, 204, 0.9) +
    coin(262, 112, 0.85) +
    leafs(128, 176, 15, 0.7) +
    leafs(206, 142, -30, 0.6),
  'tim-tahu': (q) =>
    cube(156, 120, -8, ['#fff7de', '#e6d5a6'], 1.4) +
    cube(226, 108, 10, ['#fff7de', '#e6d5a6'], 1.4) +
    cube(198, 178, 4, ['#fff7de', '#e6d5a6'], 1.5) +
    coin(262, 166, 0.8) +
    coin(138, 176, 0.8) +
    leafs(230, 146, 35, 0.7),
  'bening-tempe': (q) =>
    rice(q, 142, 120, 46) +
    [
      [232, 98, 10],
      [262, 136, -6],
      [222, 146, 16],
    ]
      .map(
        ([x, y, a]) =>
          `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-27" y="-13" width="58" height="38" rx="6" fill="#0002"/><rect x="-30" y="-19" width="58" height="38" rx="6" fill="#b98545"/><rect x="-30" y="-19" width="58" height="31" rx="6" fill="#e0b777"/><path d="M-18-9h9M0-3h10M-14 3h8M8-11h8" stroke="#f8e2b8" stroke-width="5" stroke-linecap="round"/></g>`,
      )
      .join('') +
    leafs(136, 204, -18) +
    leafs(172, 214, -8) +
    leafs(216, 212, -24) +
    leafs(166, 188, 10, 0.8),
  'bihun-ayam': (q) =>
    Array.from({ length: 22 }, () => {
      const y = 70 + q() * 160,
        x = 90 + q() * 60;
      return `<path d="M${x} ${y}q50 ${(q() - 0.5) * 110} 100 0t90 ${(q() - 0.5) * 50}" stroke="${q() > 0.4 ? '#fffaf0' : '#e2d7bd'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    }).join('') +
    shred(q, 180, 130, 70, 40, 11) +
    coin(248, 132) +
    coin(238, 176, 0.85) +
    leafs(142, 182, -10, 0.8) +
    leafs(166, 196, -32, 0.7),
  pepaya: (q) =>
    [
      [146, 112],
      [196, 96],
      [246, 114],
      [164, 160],
      [214, 150],
      [262, 164],
      [190, 204],
      [238, 204],
    ]
      .map(([x, y], i) => cube(x, y, ((i * 23) % 50) - 20, ['#ff8f4d', '#e5642a'], 1.15))
      .join(''),
  'ubi-kukus': (q) =>
    [
      [152, 122],
      [224, 106],
      [190, 178],
      [260, 166],
    ]
      .map(
        ([x, y], i) =>
          `<g transform="translate(${x} ${y}) rotate(${i * 31})"><ellipse cx="4" cy="8" rx="40" ry="33" fill="#0002"/><ellipse rx="40" ry="33" fill="#8d3b57"/><ellipse rx="34" ry="27" fill="#f79a35"/><path d="M-18-6q18-10 34 2M-14 9q14-6 28 0" stroke="#ffc170" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
      )
      .join(''),
  'labu-susu': () =>
    `<path d="M130 150c0-60 130-60 130-4 0 46-92 48-92 6 0-28 58-30 58-2" stroke="#fff3d9" stroke-width="13" fill="none" stroke-linecap="round"/>` +
    cube(262, 186, 14, ['#ffb63f', '#de8318'], 0.8) +
    cube(228, 212, -14, ['#ffb63f', '#de8318'], 0.8),
};
const BASE = {
  'bubur-ayam': '#fff4da',
  'oatmeal-pisang': '#ecd3a8',
  'sup-ayam': '#f3cf73',
  'bihun-ayam': '#f0d99a',
  'labu-susu': '#fba42c',
};
const RIM = {
  'oatmeal-pisang': '#8a55d6',
  'bihun-ayam': '#ee5fa7',
  'tim-tahu': '#ee5fa7',
  'sup-ayam': '#8a55d6',
  'bubur-ayam': '#8a55d6',
  'labu-susu': '#fff',
  pepaya: '#8a55d6',
};
const BG = ['#ffb8dc', '#cdb5ff', '#ffd0e6', '#dcc9ff'];
export function art(r, hero) {
  const i = R.indexOf(r),
    k = 'c' + ++uid,
    b = BASE[r.id],
    rim = RIM[r.id] || '#fff',
    q = rnd(i * 991 + 77);
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${hero ? 'none' : BG[i % 4]}"/>
<path d="M-10 236C60 60 300 20 420 40V130C320 110 150 160 40 310H-10Z" fill="#ff7dbd"/><path d="M-10 262C80 100 300 60 420 84V130C320 110 150 160 40 310H-10Z" fill="#9a6be8"/><path d="M70 160l-8 46M130 108l0 56M200 74l10 54M280 56l18 54" stroke="#fff" stroke-width="2.5" opacity=".6"/>
<ellipse cx="208" cy="166" rx="138" ry="134" fill="#0003"/><circle cx="200" cy="150" r="134" fill="${rim}"/><circle cx="200" cy="150" r="134" fill="none" stroke="#0001" stroke-width="4"/><circle cx="200" cy="150" r="118" fill="${b ? '#fff' : '#f1f0ea'}"/><clipPath id="${k}"><circle cx="200" cy="150" r="110"/></clipPath><g clip-path="url(#${k})"><circle cx="200" cy="150" r="110" fill="${b || '#fbfaf5'}"/>${b ? '<path d="M90 150a110 110 0 0 1 220 0a110 98 0 0 0-220 0Z" fill="#0001"/>' : ''}${TOP[r.id](q)}</g></svg>`;
}
export const ic = (p, s = 26) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
export const I = {
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 6v8M9 11l3 3 3-3"/>',
  share: '<path d="M12 15V3M8 6l4-4 4 4M7 10H5v11h14V10h-2"/>',
  plus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0zM8 3v4M12 2v5M16 3v4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2v5M16 2v5"/>',
  ok: '<path d="M4 13l5 5L20 6"/>',
  sick: '<path d="M8 2v6c0 3-4 4-4 8a6 6 0 0 0 6 6c6 0 10-4 10-10 0-4-3-6-5-6-3 0-3 3-3 3V2"/><path d="M13 12l-2 3h3l-2 3"/>',
  go: '<path d="M9 5l7 7-7 7"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
export const FI = {
  pedas:
    '<path d="M12 14c10-6 20 2 18 12-2 8-12 12-20 10 8-2 12-6 10-11-1-4-5-6-8-5z" fill="#d8321f"/><path d="M13 15c-2-4-1-8 3-10" stroke="#2f8f4a" stroke-width="4" fill="none" stroke-linecap="round"/>',
  kopi: '<path d="M7 15h22v11a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" fill="#fff" stroke="#6b3f22" stroke-width="2.5"/><path d="M29 18h3a4 4 0 0 1 0 9h-3" fill="none" stroke="#6b3f22" stroke-width="2.5"/><path d="M9 17h18v4H9z" fill="#6b3f22"/><path d="M14 11q-3-3 0-6M21 11q-3-3 0-6" stroke="#a08064" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  gorengan:
    '<path d="M5 26C8 12 28 6 35 22c-2 10-26 14-30 4z" fill="#d98a2b"/><path d="M5 26c6 6 24 4 30-4-2 12-28 14-30 4z" fill="#b0661a"/><circle cx="15" cy="20" r="2" fill="#f6c777"/><circle cx="23" cy="17" r="2" fill="#f6c777"/><circle cx="26" cy="23" r="2" fill="#f6c777"/>',
  asam: '<circle cx="20" cy="21" r="15" fill="#f08a1c"/><circle cx="20" cy="21" r="12" fill="#ffd08a"/><path d="M20 10v22M9 21h22M12 13l16 16M28 13L12 29" stroke="#f08a1c" stroke-width="2.5"/>',
  santan:
    '<circle cx="20" cy="21" r="15" fill="#6b4226"/><circle cx="20" cy="19" r="11" fill="#fff"/><ellipse cx="20" cy="20" rx="7" ry="6" fill="#dfe9e6"/>',
  cokelat:
    '<rect x="8" y="5" width="24" height="31" rx="3" fill="#6b3a20"/><path d="M20 6v29M9 15h22M9 25h22" stroke="#94593a" stroke-width="2.5"/>',
  susu: '<path d="M10 6h20l-3 30H13z" fill="#d9e8f2" stroke="#7597ad" stroke-width="2"/><path d="M12 15h16l-2 19H14z" fill="#fff"/>',
  telat:
    '<circle cx="20" cy="21" r="15" fill="#fff" stroke="#c4301d" stroke-width="3.5"/><path d="M20 12v9l6 5" stroke="#17301f" stroke-width="3" fill="none" stroke-linecap="round"/>',
};
