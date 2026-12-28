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
const fish = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-72 8C-50-40 40-42 76-4 44 36-46 42-72 8Z" fill="#0002" transform="translate(3 7)"/><path d="M-72 8C-50-40 40-42 76-4 44 36-46 42-72 8Z" fill="#f6e6d6"/><path d="M-72 8C-46 42 44 36 76-4 40 18-40 24-72 8Z" fill="#e3c6ad"/><path d="M-34-18q12 18 0 38M-6-23q12 20 0 44M24-20q12 18 0 34" stroke="#d6b092" stroke-width="3.5" fill="none"/></g>`;
const egg = (x, y, a = 0, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><ellipse cx="3" cy="6" rx="29" ry="23" fill="#0002"/><ellipse rx="29" ry="23" fill="#fff"/><ellipse rx="29" ry="23" fill="none" stroke="#e4dccb" stroke-width="2"/><circle cx="2" r="13" fill="#ffc130"/><circle cx="-2" cy="-4" r="4" fill="#ffe08a"/></g>`;
const bean = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-30 4q30-14 60 0" stroke="#0002" stroke-width="11" fill="none" stroke-linecap="round" transform="translate(2 5)"/><path d="M-30 4q30-14 60 0" stroke="#3f9a4b" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-26 1q26-11 50-1" stroke="#83c983" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const ball = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="3" cy="6" r="25" fill="#0002"/><circle r="25" fill="#d9ad7c"/><circle cx="-4" cy="-5" r="18" fill="#ebc99c"/><path d="M-12-8q5-7 12-6M2 6h5M-8 6h3" stroke="#fbe6c8" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
const cuke = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="2" cy="4" r="19" fill="#0002"/><circle r="19" fill="#2f8f4a"/><circle r="16" fill="#e3f4c8"/><circle r="9" fill="#cfe9ac"/><path d="M0-7v3M6-2l-3 1M4 6L2 3M-4 6l2-3M-6-2l3 1" stroke="#8fbf6a" stroke-width="2.5" stroke-linecap="round"/></g>`;
const mac = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="none" stroke-linecap="round"><path d="M-14 8a15 15 0 0 1 28 0" stroke="#d99f36" stroke-width="13"/><path d="M-14 6a15 15 0 0 1 28 0" stroke="#ffd877" stroke-width="9"/></g>`;
const mush = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-6 0h12l3 24q-9 6-18 0z" fill="#efe2cd"/><path d="M-26 2C-24-26 24-26 26 2 12 9-12 9-26 2Z" fill="#a98a6b"/><path d="M-20-2C-16-18 12-20 18-6" stroke="#cfb497" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const leafWrap = (inner) =>
  `<g transform="rotate(-8 200 150)"><path d="M100 96q100-22 200 0v112q-100 20-200 0z" fill="#0002" transform="translate(3 7)"/><path d="M100 96q100-22 200 0v112q-100 20-200 0z" fill="#3f9a4b"/><path d="M100 118h200M100 140h200M100 164h200M100 186h200" stroke="#2f8f4a" stroke-width="3"/><path d="M100 96q14 56 0 112M300 96q-14 56 0 112" stroke="#1f7239" stroke-width="8" fill="none"/></g>${inner}`;
const wedge = (x, y, a, [rind, pale, flesh], seeds, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-48-14H48A48 48 0 0 1-48-14Z" fill="#0002" transform="translate(3 6)"/><path d="M-48-14H48A48 48 0 0 1-48-14Z" fill="${rind}"/><path d="M-41-14H41A41 41 0 0 1-41-14Z" fill="${pale}"/><path d="M-35-14H35A35 35 0 0 1-35-14Z" fill="${flesh}"/>${seeds ? '<path d="M-16-4l1 4M0 0l0 4M16-4l-1 4M-7 9l1 3M8 9l-1 3" stroke="#3b1b22" stroke-width="4" stroke-linecap="round"/>' : ''}</g>`;
const cob = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><rect x="-78" y="-22" width="160" height="50" rx="25" fill="#0002"/><rect x="-80" y="-27" width="160" height="50" rx="25" fill="#e8a91d"/>${[-17, -4, 9].map((v, j) => `<path d="M${-64 + j * 4} ${v + 2}H66" stroke="#ffd84f" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 13"/>`).join('')}</g>`;
const corn = (q, n) =>
  Array.from(
    { length: n },
    () =>
      `<ellipse cx="${110 + q() * 180}" cy="${65 + q() * 170}" rx="8" ry="6.5" fill="${q() > 0.4 ? '#ffcf3d' : '#f0b01e'}" stroke="#d99512" stroke-width="1"/>`,
  ).join('');
const oats = (q) =>
  Array.from(
    { length: 40 },
    () => `<ellipse cx="${100 + q() * 200}" cy="${50 + q() * 200}" rx="9" ry="6" fill="${q() > 0.5 ? '#d9b98a' : '#f7e7cc'}"/>`,
  ).join('');
const noodles = (q, n) =>
  Array.from({ length: n }, () => {
    const y = 70 + q() * 160,
      x = 90 + q() * 60;
    return `<path d="M${x} ${y}q50 ${(q() - 0.5) * 110} 100 0t90 ${(q() - 0.5) * 50}" stroke="${q() > 0.4 ? '#fffaf0' : '#e2d7bd'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }).join('');
const TOFU = ['#fff7de', '#e6d5a6'],
  POTATO = ['#ffe08a', '#e8bb52'],
  PUMPKIN = ['#ffb63f', '#de8318'],
  CHAYOTE = ['#d9efb4', '#a9cd7c'],
  PAPAYA = ['#ff8f4d', '#e5642a'],
  TEMPE = ['#b9763a', '#8a4f20'],
  MELON = ['#d6f0a0', '#a5cf67'];
const each = (list, f) => list.map(([x, y], i) => f(x, y, i)).join('');
const broc = (x, y, a = 0, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-8 0h16l4 26q-12 7-24 0z" fill="#9ccc74"/><g fill="#2f8f4a"><circle cx="-18" cy="-4" r="14"/><circle cx="18" cy="-4" r="14"/><circle cy="-14" r="18"/></g><g fill="#4fb061"><circle cx="-18" cy="-8" r="7"/><circle cx="16" cy="-9" r="7"/><circle cx="-2" cy="-20" r="9"/></g></g>`;
const caul = (x, y, a = 0, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-8 0h16l4 24q-12 7-24 0z" fill="#d7e8b5"/><g fill="#efe6cb"><circle cx="-17" cy="-3" r="14"/><circle cx="17" cy="-3" r="14"/><circle cy="-13" r="18"/></g><g fill="#fffaf0"><circle cx="-16" cy="-7" r="8"/><circle cx="16" cy="-7" r="8"/><circle cy="-18" r="10"/></g></g>`;
const cabbage = (x, y, a = 0, k = 1, c = ['#cfe6a0', '#f4f8e2']) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-40 6C-44-24-10-34 4-26 30-34 46-8 38 10 24 30-28 30-40 6Z" fill="#0002" transform="translate(3 5)"/><path d="M-40 6C-44-24-10-34 4-26 30-34 46-8 38 10 24 30-28 30-40 6Z" fill="${c[0]}"/><path d="M-34 6Q0-6 34 4M-6 1Q-12-12-16-18M8 0Q12-12 20-18" stroke="${c[1]}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const GREEN = ['#4fa554', '#dff0c0'];
const slices = (x, y, a = -28) =>
  each(
    [
      [x - 24, y - 20],
      [x, y],
      [x + 24, y + 20],
    ],
    (u, v) =>
      `<g transform="translate(${u} ${v}) rotate(${a})"><ellipse cx="3" cy="6" rx="42" ry="16" fill="#0002"/><ellipse rx="42" ry="16" fill="#e7c08e"/><ellipse cy="-3" rx="39" ry="12" fill="#fbe6c8"/></g>`,
  );
const redRice = (q, x, y, r) => rice(q, x, y, r).replaceAll('#fffdf4', '#b5695a').replaceAll('#e6dfc9', '#d9a093');
const yellowNoodles = (q, n) => noodles(q, n).replaceAll('#fffaf0', '#ffdf85').replaceAll('#e2d7bd', '#edbd52');
const pancake = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="10" rx="52" ry="42" fill="#0002"/><ellipse cy="5" rx="52" ry="42" fill="#c98a3c"/><ellipse rx="52" ry="42" fill="#f0c376"/><ellipse rx="41" ry="32" fill="#d99a48"/></g>`;
const root = (x, y, a, [skin, flesh, line], k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><rect x="-50" y="-17" width="106" height="44" rx="19" fill="#0002"/><rect x="-53" y="-23" width="106" height="44" rx="19" fill="${skin}"/><rect x="-47" y="-21" width="94" height="34" rx="16" fill="${flesh}"/><path d="M-34-7H30M-24 3H34" stroke="${line}" stroke-width="4" stroke-linecap="round"/></g>`;
const appleBit = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-34-8C-28 34 28 34 34-8 14 4-14 4-34-8Z" fill="#0002" transform="translate(3 6)"/><path d="M-34-8C-28 34 28 34 34-8 14 4-14 4-34-8Z" fill="#d6304a"/><path d="M-32-8C-24 26 24 26 32-8 14 2-14 2-32-8Z" fill="#fff3cf"/></g>`;
const pearBit = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0-52C18-52 14-22 30-2 46 24 26 48 0 48S-46 24-30-2C-14-22-18-52 0-52Z" fill="#0002" transform="translate(4 7)"/><path d="M0-52C18-52 14-22 30-2 46 24 26 48 0 48S-46 24-30-2C-14-22-18-52 0-52Z" fill="#b9c74a"/><path d="M0-44C12-44 10-18 24 2 36 22 22 40 0 40S-36 22-24 2C-10-18-12-44 0-44Z" fill="#fbf7d6"/><path d="M-4 16v7M4 16v7" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/></g>`;
const dragon = (x, y, a, k = 1) =>
  `<g>${cube(x, y, a, ['#e0368c', '#a81d64'], k)}<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="#3a0d26"><circle cx="-11" cy="-10" r="2"/><circle cx="-1" cy="-13" r="2"/><circle cx="9" cy="-8" r="2"/><circle cx="-6" cy="-1" r="2"/><circle cx="5" cy="1" r="2"/><circle cx="13" cy="0" r="2"/></g></g>`;
const date = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><ellipse cx="3" cy="6" rx="30" ry="17" fill="#0002"/><ellipse rx="30" ry="17" fill="#6b2f17"/><path d="M-20-4Q0-14 20-4M-18 4Q0-4 18 5" stroke="#a65a32" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
const drum = (x, y, a, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M18 8l34 20" stroke="#f3e6cf" stroke-width="13" stroke-linecap="round"/><circle cx="54" cy="24" r="8" fill="#fff6e4"/><circle cx="50" cy="33" r="8" fill="#fff6e4"/><path d="M-44-10C-40-44 10-44 26-14 38 8 24 24 6 24-18 26-48 18-44-10Z" fill="#c9854a"/><path d="M-34-12C-30-32 0-34 12-20" stroke="#efbd85" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
const cinnamon = (q) =>
  Array.from({ length: 26 }, () => `<circle cx="${120 + q() * 160}" cy="${75 + q() * 150}" r="2.4" fill="#8a4a1f"/>`).join('');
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
  'bubur-ikan': (q) => fish(200, 140, -14, 0.85) + coin(142, 190, 0.8) + coin(252, 194, 0.85) + leafs(180, 206, -20, 0.7),
  'bubur-labu': (q) =>
    each(
      [
        [150, 118],
        [246, 112],
        [262, 176],
        [160, 196],
      ],
      (x, y, i) => cube(x, y, i * 25, PUMPKIN, 0.95),
    ) +
    shred(q, 205, 152, 60, 44, 11) +
    leafs(196, 214, -24, 0.6),
  'oatmeal-pepaya': (q) =>
    oats(q) +
    each(
      [
        [158, 116],
        [208, 102],
        [250, 132],
        [176, 160],
        [226, 168],
      ],
      (x, y, i) => cube(x, y, i * 19 - 30, PAPAYA, 1),
    ),
  'kentang-telur': (q) =>
    `<ellipse cx="158" cy="142" rx="56" ry="48" fill="#0002" transform="translate(3 7)"/><ellipse cx="158" cy="142" rx="56" ry="48" fill="#ffe7a0"/><path d="M118 132q18-20 38-4t40-6M122 160q20-18 40-2t34-6" stroke="#eec766" stroke-width="6" fill="none" stroke-linecap="round"/>` +
    egg(250, 112, 20, 0.95) +
    egg(262, 164, -12, 0.95) +
    bean(196, 212, -8) +
    bean(222, 224, 4, 0.9),
  'orak-tahu': (q) =>
    rice(q, 142, 126, 48) +
    each(
      [
        [222, 104],
        [258, 120],
        [232, 142],
        [268, 158],
        [214, 176],
        [246, 188],
      ],
      (x, y, i) => cube(x, y, i * 37, i % 2 ? ['#ffe27a', '#e9b93c'] : TOFU, 0.72),
    ) +
    leafs(196, 146, 10, 0.6) +
    leafs(226, 208, -16, 0.7) +
    leafs(248, 138, 40, 0.5),
  'roti-telur': () =>
    each(
      [
        [150, 150],
        [250, 150],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y}) rotate(${i ? 9 : -9})"><path d="M-44 56L0-62 44 56Z" fill="#0002" transform="translate(3 7)"/><path d="M-44 56L0-62 44 56Z" fill="#a8672c" stroke="#a8672c" stroke-width="8" stroke-linejoin="round"/><path d="M-38 52L0-52 38 52Z" fill="#ecc283"/><path d="M-36 34H36" stroke="#ffd34d" stroke-width="11"/><path d="M-30 20H30" stroke="#5bb05f" stroke-width="6" stroke-linecap="round"/></g>`,
    ) +
    cuke(200, 86, 0.8) +
    cuke(200, 222, 0.8),
  'sup-bola-ayam': () =>
    each(
      [
        [156, 116],
        [222, 102],
        [186, 164],
        [252, 156],
      ],
      (x, y) => ball(x, y),
    ) +
    coin(140, 176, 0.85) +
    coin(222, 204) +
    cube(264, 204, 12, TOFU, 0.7) +
    leafs(164, 212, -14, 0.6),
  'tim-ayam-jamur': (q) =>
    rice(q, 200, 150, 88) +
    mush(152, 128, -24, 1.05) +
    mush(222, 102, 14, 1) +
    mush(236, 176, 40, 0.95) +
    shred(q, 188, 160, 60, 40, 9) +
    leafs(180, 212, -10, 0.7),
  'pepes-tahu': () =>
    leafWrap(
      each(
        [
          [158, 134],
          [206, 124],
          [246, 148],
          [178, 174],
          [224, 182],
        ],
        (x, y, i) => cube(x, y, i * 13 - 20, ['#ffe9a3', '#e3bd5a'], 1.05),
      ) +
        leafs(178, 146, -20, 0.55) +
        leafs(214, 160, 24, 0.5),
    ),
  'pepes-ikan': () =>
    leafWrap(
      `<g style="filter:sepia(.55) saturate(2.2)">${fish(200, 148, -8, 1.05)}</g>` +
        leafs(168, 170, -16, 0.55) +
        leafs(214, 128, 14, 0.5),
    ) +
    cuke(272, 222, 0.8) +
    cuke(240, 234, 0.75),
  'sup-oyong': (q) =>
    noodles(q, 13) +
    each(
      [
        [150, 122],
        [206, 104],
        [252, 140],
        [168, 184],
        [226, 190],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y})"><circle cx="2" cy="5" r="22" fill="#0002"/><path d="M0-24l7 5 9-1 3 9 7 6-4 8 1 9-9 3-6 7-8-4-8 4-6-7-9-3 1-9-4-8 7-6 3-9 9 1z" fill="#5aa84f"/><circle r="17" fill="#eef7d6"/><circle r="8" fill="#dcecb8"/></g>`,
    ) +
    `<path d="M176 146q14-16 30-4t30-6M196 162q16-10 28 2" stroke="#ffd34d" stroke-width="9" fill="none" stroke-linecap="round"/>` +
    coin(262, 184, 0.7) +
    coin(136, 158, 0.7),
  'sup-makaroni': (q) =>
    each(
      [
        [146, 118],
        [190, 98],
        [238, 106],
        [264, 146],
        [216, 146],
        [166, 156],
        [140, 186],
        [196, 194],
        [246, 192],
      ],
      (x, y, i) => mac(x, y, i * 47, 1.05),
    ) +
    coin(180, 128, 0.75) +
    coin(236, 170, 0.75) +
    bean(200, 220, -6, 0.7) +
    bean(268, 118, 60, 0.55),
  'ayam-buncis': (q) =>
    rice(q, 138, 124, 46) +
    each(
      [
        [210, 96],
        [236, 116],
        [262, 138],
      ],
      (x, y) =>
        `<g transform="translate(${x} ${y}) rotate(-28)"><ellipse cx="3" cy="6" rx="44" ry="17" fill="#0002"/><ellipse rx="44" ry="17" fill="#e7c08e"/><ellipse cy="-3" rx="41" ry="13" fill="#fbe6c8"/></g>`,
    ) +
    each(
      [
        [160, 196],
        [186, 206],
        [214, 204],
        [240, 196],
      ],
      (x, y, i) => bean(x, y, -20 + i * 8, 0.95),
    ),
  'sup-ikan': () =>
    each(
      [
        [146, 118],
        [258, 116],
        [150, 186],
        [250, 192],
      ],
      (x, y, i) => cube(x, y, i * 21, CHAYOTE, 0.95),
    ) +
    fish(202, 146, -10, 0.75) +
    coin(196, 96, 0.8) +
    coin(204, 206, 0.85) +
    leafs(222, 186, -28, 0.5),
  'semur-tempe': (q) =>
    rice(q, 140, 122, 44) +
    each(
      [
        [222, 100],
        [264, 134],
        [214, 150],
      ],
      (x, y, i) => cube(x, y, i * 17 - 10, TEMPE, 1.15),
    ) +
    each(
      [
        [176, 196],
        [226, 200],
        [266, 184],
      ],
      (x, y, i) => cube(x, y, i * 29, ['#dba25a', '#a8702f'], 0.95),
    ) +
    leafs(178, 170, 8, 0.5),
  'sup-jagung': (q) =>
    corn(q, 46) +
    each(
      [
        [156, 126],
        [242, 118],
        [204, 192],
      ],
      (x, y, i) => cube(x, y, i * 24, POTATO, 0.95),
    ) +
    shred(q, 202, 150, 56, 34, 9) +
    leafs(236, 190, -24, 0.6),
  'pisang-kukus': () =>
    each(
      [
        [196, 112],
        [204, 182],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y}) rotate(${i ? 6 : -8})"><path d="M-86-8C-50 34 50 34 86-14 84 44-60 60-86-8Z" fill="#0002" transform="translate(3 8)"/><path d="M-86-14C-50 26 50 26 86-20 84 40-60 54-86-14Z" fill="#d9a520"/><path d="M-80-12C-46 20 46 20 80-16 66 22-44 34-80-12Z" fill="#fff0b8"/><path d="M-88-18l10 4M84-24l6-6" stroke="#6b4a1c" stroke-width="8" stroke-linecap="round"/></g>`,
    ),
  'jagung-rebus': () => cob(196, 116, -10) + cob(206, 184, 6),
  melon: () =>
    each(
      [
        [148, 116],
        [200, 100],
        [250, 118],
        [166, 164],
        [218, 154],
        [264, 168],
        [190, 208],
        [238, 208],
      ],
      (x, y, i) => cube(x, y, ((i * 23) % 50) - 20, MELON, 1.15),
    ),
  semangka: () =>
    each(
      [
        [156, 112],
        [252, 146],
        [160, 200],
      ],
      (x, y, i) => wedge(x, y, [-24, 18, 8][i], ['#2f8f4a', '#e6f6d2', '#f2445c'], 1, 1.1),
    ),
  'kacang-hijau': (q) =>
    Array.from(
      { length: 80 },
      () =>
        `<ellipse cx="${100 + q() * 200}" cy="${50 + q() * 200}" rx="8" ry="6" fill="${q() > 0.5 ? '#8c9a3c' : '#a9b356'}" stroke="#66702a" stroke-width="1" transform="rotate(${q() * 60} 200 150)"/>`,
    ).join('') +
    `<path d="M176 128q26-20 50 2" stroke="#f3dfb0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M182 158q18 12 38 0" stroke="#f3dfb0" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  'pisang-oat': (q) =>
    `<circle cx="200" cy="150" r="80" fill="#fff8e2" opacity=".7"/>` +
    ban(168, 134, 0.95) +
    ban(212, 122, 0.95) +
    ban(196, 168, 0.95) +
    Array.from(
      { length: 14 },
      () => `<ellipse cx="${140 + q() * 120}" cy="${95 + q() * 120}" rx="8" ry="5" fill="#d9b98a"/>`,
    ).join(''),
  'bubur-oat-ayam': (q) =>
    oats(q) + shred(q, 190, 138, 90, 50, 14) + coin(256, 126, 0.85) + coin(250, 172, 0.8) + leafs(150, 196, -18, 0.7),
  'oatmeal-apel': (q) => oats(q) + appleBit(160, 118, -20) + appleBit(238, 116, 24) + appleBit(200, 172, 4) + cinnamon(q),
  'oatmeal-naga': (q) =>
    oats(q) +
    each(
      [
        [158, 118],
        [208, 104],
        [250, 134],
        [178, 164],
        [228, 172],
      ],
      (x, y, i) => dragon(x, y, i * 21 - 30, 1),
    ),
  'roti-ayam': (q) =>
    each(
      [
        [176, 166],
        [214, 134],
      ],
      (x, y, i) =>
        (i ? shred(q, 190, 148, 90, 70, 26) + cuke(142, 116, 0.8) + cuke(160, 90, 0.8) : '') +
        `<g transform="translate(${x} ${y}) rotate(12)"><rect x="-54" y="-56" width="116" height="116" rx="16" fill="#0002"/><rect x="-58" y="-62" width="116" height="116" rx="16" fill="#a8672c"/><rect x="-50" y="-54" width="100" height="100" rx="12" fill="#ecc283"/></g>`,
    ) + cuke(150, 222, 0.8),
  'telur-kukus': () =>
    `<path d="M112 140q88-52 176 0" stroke="#ffeeb0" stroke-width="10" fill="none" stroke-linecap="round"/>` +
    coin(170, 172, 0.6) +
    coin(200, 188, 0.6) +
    coin(232, 170, 0.6) +
    leafs(176, 140, -12, 0.75) +
    leafs(204, 146, 18, 0.6),
  'ubi-tumbuk': () =>
    `<path d="M126 158c0-66 148-66 148-6 0 50-108 52-108 8 0-30 68-34 68-2" stroke="#ffc277" stroke-width="15" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="236" cy="112" rx="26" ry="12" fill="#fff8ea" transform="rotate(20 236 112)"/>`,
  'panekuk-pisang': () =>
    pancake(196, 172, 1.35) +
    pancake(204, 152, 1.3) +
    pancake(198, 130, 1.25) +
    ban(178, 118, 0.7) +
    ban(206, 130, 0.75) +
    ban(232, 114, 0.65) +
    leafs(206, 98, -30, 0.5),
  'nasi-merah-telur': (q) =>
    redRice(q, 146, 128, 52) +
    egg(238, 104, 14) +
    egg(258, 154, -12) +
    leafs(136, 206, -14) +
    leafs(176, 214, -4) +
    leafs(214, 208, -20),
  'sup-sapi': () =>
    each(
      [
        [156, 112],
        [226, 104],
        [252, 164],
        [176, 176],
      ],
      (x, y, i) => cube(x, y, i * 27, ['#a65a44', '#743426'], 1),
    ) +
    each(
      [
        [196, 142],
        [138, 160],
        [222, 204],
      ],
      (x, y, i) => cube(x, y, i * 31, POTATO, 0.95),
    ) +
    coin(262, 124, 0.8) +
    coin(166, 214, 0.8) +
    leafs(226, 146, -20, 0.55),
  'sup-brokoli': (q) =>
    broc(150, 116, -12) +
    broc(240, 112, 14) +
    broc(190, 184, 4) +
    shred(q, 206, 142, 50, 34, 8) +
    coin(254, 172, 0.85) +
    coin(138, 176, 0.8),
  capcay: (q) =>
    cabbage(154, 116, -16) +
    cabbage(244, 184, 14) +
    caul(230, 112, 10, 0.95) +
    caul(150, 182, -10, 0.95) +
    coin(196, 146) +
    coin(206, 212, 0.85) +
    shred(q, 206, 166, 40, 20, 5) +
    bean(268, 142, 70, 0.6),
  'sup-sawi-tahu': () =>
    cabbage(148, 124, -20) +
    cabbage(250, 128, 18) +
    cabbage(202, 204, 4) +
    each(
      [
        [200, 108],
        [176, 162],
        [232, 166],
      ],
      (x, y, i) => cube(x, y, i * 23 - 12, TOFU, 1.15),
    ) +
    coin(270, 172, 0.7) +
    coin(134, 172, 0.7),
  'kakap-kukus': (q) =>
    rice(q, 136, 122, 44) +
    `<g style="filter:sepia(.3) saturate(1.3)">${fish(238, 140, -18, 0.95)}</g>` +
    cabbage(170, 206, -8, 0.9, GREEN) +
    cabbage(232, 210, 10, 0.85, GREEN) +
    `<path d="M222 126l30-12M232 144l34-14" stroke="#f1c84b" stroke-width="5" stroke-linecap="round"/>`,
  'kakap-kunyit': () =>
    fish(196, 140, -10, 0.95) +
    coin(146, 190, 0.9) +
    coin(258, 180, 0.9) +
    bean(196, 204, -8, 0.8) +
    bean(254, 112, 30, 0.7) +
    bean(140, 116, -40, 0.7) +
    leafs(214, 172, -14, 0.5),
  'nasi-merah-tempe': (q) =>
    redRice(q, 144, 128, 50) +
    each(
      [
        [232, 100],
        [262, 140],
        [220, 154],
      ],
      (x, y, i) => cube(x, y, i * 19 - 8, ['#dca765', '#a87436'], 1.2),
    ) +
    cuke(166, 210, 0.95) +
    cuke(204, 218, 0.95) +
    cuke(242, 206, 0.95),
  'rolade-tahu': (q) =>
    rice(q, 134, 122, 42) +
    each(
      [
        [214, 108],
        [256, 136],
        [206, 162],
        [250, 186],
      ],
      (x, y) =>
        `<g transform="translate(${x} ${y})"><circle cx="3" cy="6" r="25" fill="#0002"/><circle r="25" fill="#d9ad6c"/><circle r="20" fill="#fff0cc"/><path d="M-9-5h4M4-9h4M6 6h4M-7 8h4M-1 0h3" stroke="#f0772b" stroke-width="5" stroke-linecap="round"/></g>`,
    ) +
    leafs(140, 206, -12, 0.9),
  'ayam-kecap': (q) =>
    rice(q, 138, 122, 44) +
    `<ellipse cx="236" cy="156" rx="58" ry="50" fill="#7a3d17" opacity=".35"/>` +
    each(
      [
        [212, 122],
        [256, 134],
        [222, 172],
        [262, 178],
      ],
      (x, y, i) => cube(x, y, i * 23, ['#b8692e', '#7e4118'], 1),
    ) +
    coin(164, 200) +
    coin(196, 212, 0.9) +
    leafs(226, 146, -12, 0.5),
  'bening-jagung': (q) =>
    corn(q, 22) +
    each(
      [
        [160, 118],
        [240, 128],
        [196, 184],
      ],
      (x, y, i) => cube(x, y, i * 24, TOFU, 1.05),
    ) +
    leafs(176, 144, -14) +
    leafs(214, 100, 20, 0.8) +
    leafs(224, 186, -30, 0.9) +
    leafs(136, 186, 8, 0.8),
  'soto-ayam': (q) =>
    noodles(q, 9) + shred(q, 170, 128, 70, 46, 13) + egg(244, 118, 16) + cabbage(238, 184, 12, 0.85) + leafs(150, 188, -20, 0.7),
  'kentang-ayam': (q) =>
    `<g transform="rotate(-14 200 150)"><ellipse cx="204" cy="158" rx="92" ry="60" fill="#0002"/><ellipse cx="200" cy="150" rx="92" ry="60" fill="#a8743a"/><ellipse cx="200" cy="146" rx="78" ry="44" fill="#ffe7a0"/></g>` +
    shred(q, 200, 142, 80, 34, 12) +
    broc(166, 136, -10, 0.6) +
    broc(222, 154, 10, 0.6) +
    broc(236, 122, 0, 0.5),
  'labu-isi': (q) =>
    each(
      [
        [154, 144],
        [248, 156],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y}) rotate(${i ? 12 : -12})"><path d="M0-66C30-66 46-30 42 14 38 52-38 52-42 14-46-30-30-66 0-66Z" fill="#0002" transform="translate(4 7)"/><path d="M0-66C30-66 46-30 42 14 38 52-38 52-42 14-46-30-30-66 0-66Z" fill="#8fc063"/><path d="M0-56C22-56 36-26 33 12 30 42-30 42-33 12-36-26-22-56 0-56Z" fill="#e6f3c8"/><ellipse cy="4" rx="22" ry="28" fill="#eac898"/><path d="M-10-6h6M4 2h6M-8 14h6M6-14h4" stroke="#f0772b" stroke-width="5" stroke-linecap="round"/></g>`,
    ) + leafs(186, 226, -8, 0.6),
  'mi-ayam-sawi': (q) =>
    yellowNoodles(q, 22) +
    shred(q, 184, 124, 70, 40, 12) +
    cabbage(240, 178, 14, 0.95, GREEN) +
    cabbage(156, 190, -14, 0.8, GREEN),
  'buncis-tempe': (q) =>
    rice(q, 138, 122, 44) +
    each(
      [
        [214, 104],
        [252, 128],
        [210, 158],
        [258, 172],
        [222, 202],
      ],
      (x, y, i) => cube(x, y, i * 33, ['#d9a35c', '#a06c2f'], 0.8),
    ) +
    each(
      [
        [236, 104],
        [226, 134],
        [246, 152],
        [188, 186],
        [240, 192],
      ],
      (x, y, i) => bean(x, y, i * 41 - 30, 0.75),
    ),
  'singkong-kukus': () =>
    root(178, 104, -14, ['#8a5a34', '#fffbe9', '#e8dcb4']) +
    root(224, 156, 10, ['#8a5a34', '#fffbe9', '#e8dcb4']) +
    root(178, 206, -4, ['#8a5a34', '#fffbe9', '#e8dcb4']),
  'talas-kukus': () =>
    each(
      [
        [154, 118],
        [232, 108],
        [188, 184],
        [262, 172],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y}) rotate(${i * 40})"><ellipse cx="4" cy="8" rx="40" ry="34" fill="#0002"/><ellipse rx="40" ry="34" fill="#6d4a35"/><ellipse rx="34" ry="28" fill="#ede3ef"/><path d="M-18-8h5M-4-14h5M10-6h5M-12 6h5M4 8h5M-2-2h4M16 6h4" stroke="#a884b5" stroke-width="4" stroke-linecap="round"/></g>`,
    ),
  'labu-kukus': () =>
    each(
      [
        [186, 98],
        [204, 146],
        [190, 194],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y}) rotate(${[-22, -14, -26][i]})"><path d="M-60-16C-46 40 46 40 60-16 24 4-24 4-60-16Z" fill="#0002" transform="translate(3 8)"/><path d="M-60-16C-46 40 46 40 60-16 24 4-24 4-60-16Z" fill="#3e7d43"/><path d="M-58-16C-42 30 42 30 58-16 24 2-24 2-58-16Z" fill="#ff9f2e"/></g>`,
    ),
  'apel-kukus': (q) =>
    appleBit(150, 114, -24, 1.15) +
    appleBit(238, 104, 12, 1.15) +
    appleBit(180, 168, -6, 1.15) +
    appleBit(256, 178, 30, 1.15) +
    appleBit(176, 218, 10, 1) +
    cinnamon(q),
  pir: () => pearBit(152, 140, -16, 1.05) + pearBit(248, 148, 18, 1.05),
  'buah-naga': () =>
    each(
      [
        [148, 114],
        [200, 100],
        [250, 118],
        [166, 164],
        [218, 154],
        [264, 168],
        [190, 208],
        [238, 208],
      ],
      (x, y, i) => dragon(x, y, ((i * 23) % 50) - 20, 1.15),
    ),
  'puding-susu': () =>
    `<g><ellipse cx="206" cy="186" rx="82" ry="34" fill="#0002"/><path d="M136 112q64-24 128 0l16 66q-80 34-160 0z" fill="#ffe9b0"/><ellipse cx="200" cy="112" rx="64" ry="20" fill="#fff6da"/></g>` +
    ban(176, 108, 0.7) +
    ban(222, 108, 0.7) +
    leafs(192, 88, -30, 0.5),
  'yogurt-pisang': () =>
    ban(150, 128, 0.9) +
    ban(182, 104, 0.9) +
    ban(222, 100, 0.9) +
    ban(170, 164, 0.9) +
    `<path d="M206 196q12-50 26-10t26-30 22-10" stroke="#e8a02c" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  'susu-kurma': () =>
    `<circle cx="200" cy="150" r="82" fill="#fffaf0" opacity=".8"/>` +
    date(170, 126, -20) +
    date(234, 136, 26) +
    date(196, 182, 6),
};
const BASE = {
  'bubur-oat-ayam': '#efdcb4',
  'oatmeal-apel': '#ecd3a8',
  'oatmeal-naga': '#f1d3d3',
  'telur-kukus': '#ffd86b',
  'ubi-tumbuk': '#f2913a',
  'sup-sapi': '#dfa965',
  'sup-brokoli': '#f1e3ac',
  capcay: '#f3e3b0',
  'sup-sawi-tahu': '#f3ebc4',
  'kakap-kunyit': '#f7c23c',
  'bening-jagung': '#eef0c0',
  'soto-ayam': '#f6cd55',
  'mi-ayam-sawi': '#efd596',
  'yogurt-pisang': '#fffdf8',
  'susu-kurma': '#f3e4cd',
  'bubur-ikan': '#fff4da',
  'bubur-labu': '#ffd98a',
  'oatmeal-pepaya': '#ecd3a8',
  'sup-bola-ayam': '#f5da8c',
  'sup-oyong': '#f0e2a8',
  'sup-makaroni': '#f6d488',
  'sup-ikan': '#f1e3ac',
  'sup-jagung': '#f8dc7a',
  'kacang-hijau': '#7c6a34',
  'pisang-oat': '#f7e6bd',
  'bubur-ayam': '#fff4da',
  'oatmeal-pisang': '#ecd3a8',
  'sup-ayam': '#f3cf73',
  'bihun-ayam': '#f0d99a',
  'labu-susu': '#fba42c',
};
const RIM = {
  'bubur-oat-ayam': '#ee5fa7',
  'oatmeal-apel': '#8a55d6',
  'oatmeal-naga': '#ee5fa7',
  'telur-kukus': '#8a55d6',
  'ubi-tumbuk': '#ee5fa7',
  'sup-sapi': '#8a55d6',
  'sup-brokoli': '#ee5fa7',
  capcay: '#8a55d6',
  'sup-sawi-tahu': '#ee5fa7',
  'kakap-kunyit': '#8a55d6',
  'bening-jagung': '#ee5fa7',
  'soto-ayam': '#8a55d6',
  'mi-ayam-sawi': '#ee5fa7',
  'yogurt-pisang': '#8a55d6',
  'susu-kurma': '#ee5fa7',
  pir: '#8a55d6',
  'buah-naga': '#ee5fa7',
  'panekuk-pisang': '#8a55d6',
  'apel-kukus': '#ee5fa7',
  'talas-kukus': '#8a55d6',
  'bubur-ikan': '#ee5fa7',
  'bubur-labu': '#8a55d6',
  'oatmeal-pepaya': '#ee5fa7',
  'sup-bola-ayam': '#ee5fa7',
  'tim-ayam-jamur': '#8a55d6',
  'sup-oyong': '#8a55d6',
  'sup-makaroni': '#ee5fa7',
  'sup-ikan': '#8a55d6',
  'sup-jagung': '#ee5fa7',
  'kacang-hijau': '#ee5fa7',
  'pisang-oat': '#8a55d6',
  melon: '#ee5fa7',
  semangka: '#8a55d6',
  'oatmeal-pisang': '#8a55d6',
  'bihun-ayam': '#ee5fa7',
  'tim-tahu': '#ee5fa7',
  'sup-ayam': '#8a55d6',
  'bubur-ayam': '#8a55d6',
  'labu-susu': '#fff',
  pepaya: '#8a55d6',
};
/* ---------- gambar otomatis untuk resep berbentuk teks (resep.js) ---------- */
const chunk =
  (a, b, k = 0.85) =>
  (x, y, r) =>
    cube(x, y, r, [a, b], k);
const dot =
  (a, b, rx = 15, ry = 11) =>
  (x, y, r) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="2" cy="4" rx="${rx}" ry="${ry}" fill="#0002"/><ellipse rx="${rx}" ry="${ry}" fill="${a}"/><path d="M${-rx * 0.5} ${-ry * 0.35}q${rx * 0.5} ${-ry * 0.4} ${rx} 0" stroke="${b}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
const slab = (x, y, r) => fish(x, y, r, 0.42);
const shrimp = (x, y, r) =>
  `<g transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke-linecap="round"><path d="M-14 12A18 18 0 1 1 16 10" stroke="#0002" stroke-width="13" transform="translate(2 4)"/><path d="M-14 12A18 18 0 1 1 16 10" stroke="#ff9a76" stroke-width="13"/><path d="M-15-1l7 3M-5-13l3 7M9-12l-4 6M17-1l-7 3" stroke="#fff1e6" stroke-width="3"/><path d="M15 12l8 6M15 12l1 10" stroke="#e8694a" stroke-width="5"/></g>`;
const ring = (x, y) =>
  `<g transform="translate(${x} ${y})" fill="none"><circle cx="2" cy="4" r="14" stroke="#0002" stroke-width="9"/><circle r="14" stroke="#fffaf6" stroke-width="9"/><circle r="18" stroke="#e9c9d6" stroke-width="2"/></g>`;
const pod = (x, y, r) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-28 0Q0-22 28 0 0 18-28 0Z" fill="#0002" transform="translate(2 4)"/><path d="M-28 0Q0-22 28 0 0 18-28 0Z" fill="#6cbf55"/><g fill="#9ade7c"><circle cx="-11" cy="-1" r="5"/><circle cx="1" cy="-2" r="5.5"/><circle cx="13" cy="-1" r="5"/></g></g>`;
const babyCorn = (x, y, r) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-26-7H12Q28 0 12 7H-26Z" fill="#0002" transform="translate(2 4)"/><path d="M-26-7H12Q28 0 12 7H-26Z" fill="#ffe07a"/><path d="M-20-2H12M-20 3H12" stroke="#e5b93c" stroke-width="2.5" stroke-dasharray="3 4"/></g>`;
const sprout = (x, y, r) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-18 6q16-16 32-4" stroke="#fffdf2" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="16" cy="3" r="6" fill="#f0dd86"/></g>`;
const kernels = (x, y) =>
  each(
    [
      [-10, -6],
      [4, -10],
      [12, 3],
      [-3, 5],
      [-14, 9],
    ],
    (a, b, i) => `<ellipse cx="${x + a}" cy="${y + b}" rx="7" ry="6" fill="${i % 2 ? '#f0b01e' : '#ffcf3d'}" stroke="#d99512"/>`,
  );
const nori = (x, y, r) =>
  `<rect x="${x - 15}" y="${y - 11}" width="30" height="22" rx="3" fill="#24463a" transform="rotate(${r} ${x} ${y})"/>`;
const leaf = (k) => (x, y, r) => leafs(x - 22 * k, y, r, k);
const greens = (k, c) => (x, y, r) => cabbage(x, y, r, k, c);
const white = (x, y, r) =>
  coin(x, y, 0.95).replace('#e8701a', '#dfe6cf').replace('#ff9238', '#fbfdf4').replace('#ffb469', '#eef3e2') + (r > 0 ? '' : '');
/** Sepotong bahan di piring: (x, y, putaran). Bahan yang tidak ada di sini tidak digambar. */
const BIT = {
  ayam: chunk('#f3d3a2', '#d3a467'),
  sapi: chunk('#a65a44', '#743426'),
  tahu: chunk(...TOFU, 1),
  sutra: chunk('#fffdf3', '#ece2c8', 1.05),
  tempe: chunk('#dca765', '#a87436'),
  telur: (x, y, r) => egg(x, y, r / 3, 0.85),
  puyuh: (x, y, r) => egg(x, y, r / 3, 0.55),
  wortel: (x, y) => coin(x, y, 0.9),
  kentang: chunk(...POTATO),
  labu: chunk(...PUMPKIN, 0.9),
  labumadu: chunk(...PUMPKIN, 0.9),
  ubikuning: chunk('#ffa94d', '#d97a1f'),
  ubiungu: chunk('#9465cf', '#6a3fa6'),
  singkong: chunk('#fffbe9', '#e0d2a2'),
  jagung: kernels,
  semi: babyCorn,
  buncis: (x, y, r) => bean(x, y, r, 0.72),
  kacangpanjang: (x, y, r) => bean(x, y, r, 0.6),
  kapri: pod,
  edamame: dot('#8fce5f', '#c8ee9f', 14, 11),
  merahsegar: dot('#8f2f35', '#c4686c', 13, 9),
  bayam: leaf(0.8),
  kangkung: leaf(0.95),
  katuk: leaf(0.6),
  kelor: leaf(0.45),
  caisin: greens(0.7, ['#5fb35f', '#e3f4c8']),
  sawi: greens(0.72, GREEN),
  selada: greens(0.85, ['#8fd06a', '#e6f8cf']),
  sawiputih: greens(0.75),
  brokoli: (x, y, r) => broc(x, y, r / 3, 0.75),
  kembangkol: (x, y, r) => caul(x, y, r / 3, 0.8),
  oyong: chunk('#cfe8b0', '#7fb557', 0.85),
  labusiam: chunk(...CHAYOTE, 0.85),
  labuair: chunk('#eef7d8', '#b9d797', 0.95),
  lobak: white,
  bit: chunk('#b3244f', '#7d1236'),
  timun: (x, y) => cuke(x, y, 0.85),
  jamur: (x, y, r) => mush(x, y, r / 2, 0.75),
  merang: (x, y, r) => mush(x, y, r / 2, 0.68),
  kuping: dot('#5a4038', '#8a6a5e', 17, 11),
  taoge: sprout,
  rumputlaut: nori,
  udang: shrimp,
  cumi: ring,
  teri: (x, y, r) => fish(x, y, r, 0.26),
  ...Object.fromEntries(
    [
      'nila',
      'kakap',
      'gabus',
      'tuna',
      'tongkol',
      'tenggiri',
      'dori',
      'bandeng',
      'kembung',
      'lele',
      'bawal',
      'kerapu',
      'cakalang',
    ].map((k) => [k, slab]),
  ),
  pisang: (x, y) => ban(x, y, 0.8),
  kepok: (x, y) => ban(x, y, 0.85),
  pisangraja: (x, y) => ban(x, y, 0.85),
  apel: (x, y, r) => appleBit(x, y, r / 2, 0.8),
  pir: (x, y, r) => pearBit(x, y, r / 2, 0.55),
  naga: (x, y, r) => dragon(x, y, r, 0.9),
  melon: chunk(...MELON, 0.9),
  pepaya: chunk(...PAPAYA, 0.9),
  semangka: chunk('#f2445c', '#bf2740', 0.9),
  blewah: chunk('#ffb27a', '#e58a4a', 0.8),
  bengkuang: chunk('#fffef6', '#dcd6c2', 0.95),
  kesemek: chunk('#ff8f2b', '#d9660f', 1),
  sawo: (x, y, r) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="3" cy="5" rx="34" ry="27" fill="#0002"/><ellipse rx="34" ry="27" fill="#7a4a2a"/><ellipse rx="28" ry="21" fill="#c98a58"/><path d="M-9 0h7M4 0h7" stroke="#3b2013" stroke-width="7" stroke-linecap="round"/></g>`,
  srikaya: (x, y, r) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><circle cx="3" cy="6" r="36" fill="#0002"/><circle r="36" fill="#7fb06a"/><circle r="28" fill="#fdf9e8"/><path d="M-14-8v6M0-16v6M13-6v6M-8 10v6M8 11v6" stroke="#3a2b20" stroke-width="5" stroke-linecap="round"/></g>`,
  lengkeng: dot('#fbf6ea', '#ffffff', 15, 14),
  kurma: (x, y, r) => date(x, y, r, 0.65),
  kolang: dot('#f4f7f2', '#ffffff', 16, 10),
  oat: dot('#d9b98a', '#f0dcb8', 9, 6),
  kelapamuda: dot('#ffffff', '#eef3ea', 18, 6),
};
/** Bahan yang digambar, yang pertama adalah bahan utama menurut urutan di resep. */
const bits = (r, skip = []) => r.b.map((b) => b[0]).filter((k) => BIT[k] && !skip.includes(k));
const put = (q, keys, spots) =>
  keys.length
    ? each(spots, (x, y, i) => BIT[keys[i % keys.length]](x + (q() - 0.5) * 12, y + (q() - 0.5) * 10, (q() - 0.5) * 80))
    : '';
/** Tujuh tempat menyebar di mangkuk, diputar supaya tiap resep berbeda. */
const spread = (q, n = 7, R0 = 66) => {
  const a = q() * 6.28;
  return Array.from({ length: n }, (_, i) =>
    i === n - 1
      ? [200, 150]
      : [200 + Math.cos(a + (i * 6.28) / (n - 1)) * R0, 150 + Math.sin(a + (i * 6.28) / (n - 1)) * R0 * 0.92],
  );
};
const sauce = (c, x = 238, y = 146) => (c ? `<ellipse cx="${x}" cy="${y}" rx="66" ry="58" fill="${c}" opacity=".5"/>` : '');
const has = (r, ...k) => r.b.some((b) => k.includes(b[0]));
const herb = (r) =>
  r.b.some((b) => /seledri|kemangi/i.test(b[2])) ? leafs(176, 128, -24, 0.42) + leafs(214, 176, 20, 0.42) : '';
const swirl = (c = '#fff') =>
  `<path d="M132 150c0-56 134-58 134-4 0 44-98 46-98 6 0-26 60-28 60 0" stroke="${c}" stroke-width="9" opacity=".55" fill="none" stroke-linecap="round"/>`;
const log = (x, y, a, c, fill, w = 58) =>
  `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w + 3}" y="-14" width="${w * 2}" height="44" rx="20" fill="#0002"/><rect x="${-w}" y="-20" width="${w * 2}" height="42" rx="20" fill="${c}"/><path d="M${-w + 18}-9H${w - 26}" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/><ellipse cx="${w - 12}" cy="1" rx="13" ry="20" fill="#fff3d8"/><ellipse cx="${w - 12}" cy="1" rx="8" ry="13" fill="${fill}"/></g>`;
const disc = (x, y, c, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="8" rx="34" ry="29" fill="#0002"/><ellipse cy="4" rx="34" ry="29" fill="${c}"/><ellipse cy="4" rx="34" ry="29" fill="#0002"/><ellipse rx="34" ry="29" fill="${c}"/><path d="M-18-8q16-12 34-2M-12 8h6M6 10h7M-2-1h5" stroke="#fff" opacity=".5" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
const brick = (x, y, c, a = 0, w = 74, h = 50) =>
  `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w / 2 + 4}" y="${-h / 2 + 8}" width="${w}" height="${h + 12}" rx="10" fill="#0002"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h + 14}" rx="10" fill="${c}"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h + 14}" rx="10" fill="#0002"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="${c}"/></g>`;
const toast = (x, y, a) =>
  `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-54" y="-56" width="116" height="116" rx="16" fill="#0002"/><rect x="-58" y="-62" width="116" height="116" rx="16" fill="#a8672c"/><rect x="-50" y="-54" width="100" height="100" rx="12" fill="#ecc283"/></g>`;
const RICE = ['beras', 'berasmerah', 'sorgum', 'ketan', 'ketanhitam', 'jali'];
const NOODLE = ['mi', 'bihun', 'misoa', 'soun', 'spageti'];
const LINE = [
  [214, 104],
  [260, 126],
  [212, 156],
  [258, 176],
  [168, 208],
  [214, 214],
];
/** Jenis gambar. Kunci di sini dipakai di kolom kelima resep.js. */
const KIND = {
  kuah: (r, q) =>
    (has(r, 'mi') ? yellowNoodles(q, 18) : has(r, ...NOODLE) ? noodles(q, 14) : '') +
    put(q, bits(r), spread(q, 9, 72)) +
    (has(r, 'makaroni') ? mac(168, 120, -20) + mac(238, 176, 30) + mac(226, 108, 100) : '') +
    herb(r),
  krim: (r, q, c) =>
    swirl() +
    put(q, bits(r, r.n.includes('Labu madu') ? [] : ['susu']).slice(0, 3), [
      [176, 132],
      [222, 124],
      [236, 166],
      [186, 176],
    ]),
  bubur: (r, q) => {
    const k = bits(r);
    return k.length ? put(q, k, spread(q, 6, 46)) : swirl('#c98a4a');
  },
  nasi: (r, q, c) => {
    const red = has(r, 'berasmerah', 'sorgum'),
      tint = c && /^Nasi/.test(r.n) && !red,
      mound = red
        ? redRice(q, 142, 122, 50)
        : rice(q, 142, 122, 50)
            .replaceAll('#fffdf4', tint ? c : '#fffdf4')
            .replaceAll('#e6dfc9', tint ? '#fff3c4' : '#e6dfc9');
    return (
      sauce(tint ? '' : c) +
      (has(r, ...RICE) ? mound : '') +
      put(q, bits(r), has(r, ...RICE) ? LINE : [...LINE, [146, 104], [140, 152]]) +
      herb(r)
    );
  },
  ikan: (r, q, c) => {
    const k = bits(r).filter((x) => BIT[x] !== slab);
    return (
      (has(r, 'beras') ? rice(q, 134, 112, 42) : '') +
      sauce(c, 222, 150) +
      fish(226, 142, -14, 0.95) +
      put(q, k, [
        [142, 196],
        [184, 212],
        [228, 210],
        [268, 194],
      ])
    );
  },
  mi: (r, q, c) =>
    `<ellipse cx="200" cy="150" rx="92" ry="82" fill="${c}" opacity=".55"/>` +
    (has(r, 'makaroni')
      ? each(
          [
            [140, 120],
            [186, 96],
            [240, 110],
            [264, 154],
            [230, 198],
            [176, 204],
            [132, 170],
            [200, 150],
          ],
          (x, y, i) => mac(x, y, i * 47),
        )
      : yellowNoodles(q, 26)) +
    put(q, bits(r), spread(q, 6, 44)) +
    herb(r),
  tim: (r, q) => rice(q, 200, 150, 84) + put(q, bits(r), spread(q, 6, 42)),
  sayur: (r, q) => put(q, bits(r), [...spread(q, 8, 70), [168, 132], [232, 168]]),
  buah: (r, q) => put(q, bits(r, ['yogurt']), spread(q, bits(r).length === 1 && has(r, 'sawo', 'srikaya') ? 4 : 9, 70)),
  bola: (r, q, c) =>
    each(spread(q, 7, 64), (x, y) =>
      ball(x, y, 0.95)
        .replace('#d9ad7c', c)
        .replace('#ebc99c', c)
        .replace('</g>', '<circle cx="-7" cy="-8" r="9" fill="#fff" opacity=".28"/></g>'),
    ) +
    put(
      q,
      bits(r).filter((k) => ['timun', 'sawi'].includes(k)),
      [
        [126, 214],
        [274, 90],
      ],
    ),
  kotak: (r, q, c) => {
    const isi = bits(r, ['telur', 'oat']),
      k = isi.length ? isi : bits(r);
    return (
      each(
        [
          [150, 112],
          [240, 118],
          [158, 190],
          [248, 196],
        ],
        (x, y, i) => brick(x, y, c, (i % 2 ? 1 : -1) * 4),
      ) +
      put(q, k, [
        [150, 106],
        [240, 112],
        [158, 184],
        [248, 190],
      ]).replace(/^/, '')
    );
  },
  lapis: (r, q, c) =>
    each(
      [
        [150, 116],
        [242, 122],
        [196, 196],
      ],
      (x, y, i) => brick(x, y + 8, c, i * 5 - 5, 80, 48) + brick(x, y - 8, '#fff8ea', i * 5 - 5, 80, 40),
    ),
  iris: (r, q, c) =>
    each(
      [
        [146, 110],
        [204, 96],
        [250, 134],
        [172, 160],
        [226, 182],
      ],
      (x, y) => disc(x, y, c, 0.95),
    ) +
    put(q, bits(r, ['ayam', 'telur']), [
      [132, 206],
      [170, 224],
      [284, 176],
    ]),
  cakram: (r, q, c) =>
    each(
      [
        [154, 114],
        [236, 108],
        [190, 176],
        [262, 178],
      ],
      (x, y) => disc(x, y, c, 1.1),
    ) +
    put(
      q,
      bits(r).filter((k) => ['sawi', 'pisang'].includes(k)),
      [[126, 188]],
    ),
  gulung: (r, q, c) => {
    const w = { roti: '#d9a35c', selada: '#e8c48a', terigu: '#f2cf5e' },
      k = Object.keys(w).find((x) => has(r, x));
    return (
      log(188, 98, -10, c, w[k] || '#ffe08a') +
      log(212, 154, -10, c, w[k] || '#ffe08a') +
      log(190, 210, -10, c, w[k] || '#ffe08a')
    );
  },
  bungkus: (r, q) =>
    leafWrap(
      put(q, bits(r), [
        [150, 134],
        [200, 126],
        [250, 140],
        [174, 172],
        [226, 174],
      ]) || rice(q, 200, 152, 40),
    ),
  roti: (r, q) =>
    toast(172, 168, 10) +
    put(q, bits(r), [
      [132, 120],
      [168, 100],
      [250, 206],
      [196, 214],
    ]) +
    toast(218, 136, 10) +
    (has(r, 'ubiungu') ? '<path d="M184 110q34-16 62 4t10 44q-40 18-72-6t0-42z" fill="#8b5fc0"/>' : ''),
  panekuk: (r, q) =>
    pancake(196, 172, 1.35) +
    pancake(204, 152, 1.3) +
    pancake(198, 130, 1.25) +
    put(q, bits(r, ['telur']), [
      [180, 122],
      [222, 128],
    ]),
  dadar: (r, q) =>
    `<path d="M104 176C96 96 300 84 300 164 270 214 140 224 104 176Z" fill="#0002" transform="translate(3 8)"/><path d="M104 176C96 96 300 84 300 164 270 214 140 224 104 176Z" fill="#ffd25a"/><path d="M118 176q80 34 168-10" stroke="#e5a92f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M130 140q60-34 130-10" stroke="#ffeaa6" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    put(q, bits(r, ['telur']), [
      [158, 146],
      [204, 134],
      [246, 150],
      [196, 172],
    ]),
  telur: () =>
    each(
      [
        [148, 116],
        [234, 108],
        [176, 182],
        [258, 178],
      ],
      (x, y, i) => egg(x, y, i * 24 - 30, 1.35) + shred(rnd(i + 5), x, y, 14, 10, 3),
    ),
  kepal: (r, q) =>
    each(
      [
        [144, 128],
        [242, 118],
        [200, 200],
      ],
      (x, y, i) =>
        `<g transform="translate(${x} ${y}) rotate(${i * 9 - 9})"><path d="M0-48Q12-48 20-34L48 22Q54 40 36 42H-36Q-54 40-48 22L-20-34Q-12-48 0-48Z" fill="#0002" transform="translate(4 7)"/><path d="M0-48Q12-48 20-34L48 22Q54 40 36 42H-36Q-54 40-48 22L-20-34Q-12-48 0-48Z" fill="${has(r, 'berasmerah') ? '#c98a78' : '#fffdf4'}" stroke="#0001" stroke-width="3"/><rect x="-18" y="8" width="36" height="34" rx="3" fill="#24463a"/></g>`,
    ),
  sate: (r, q) =>
    rice(q, 138, 104, 36) +
    each(
      [
        [210, 110],
        [214, 152],
        [206, 194],
      ],
      (x, y) =>
        `<g transform="translate(${x} ${y}) rotate(-6)"><path d="M-78 0H88" stroke="#d9b98a" stroke-width="5" stroke-linecap="round"/>${[-34, 0, 34].map((v) => cube(v, 0, 4, ['#b8692e', '#7e4118'], 0.75)).join('')}</g>`,
    ) +
    cuke(140, 222, 0.8) +
    cuke(270, 82, 0.7),
  siomay: () =>
    each(
      [
        [150, 114],
        [238, 108],
        [148, 190],
        [244, 186],
        [196, 150],
      ],
      (x, y) =>
        `<g transform="translate(${x} ${y})"><circle cx="3" cy="7" r="30" fill="#0002"/><path d="M-30 0Q-26-26 0-28 26-26 30 0 28 28 0 30-28 28-30 0Z" fill="#fbe9b8"/><circle r="19" fill="#eac79a"/><circle cx="1" r="6" fill="#ff9238"/><path d="M-26-8l8 4M-10-25l3 8M12-24l-4 8M26-6l-8 3M22 16l-7-5M-22 16l7-5" stroke="#dcbf7c" stroke-width="3" stroke-linecap="round"/></g>`,
    ),
  puding: (r, q, c) =>
    `<ellipse cx="206" cy="190" rx="84" ry="34" fill="#0002"/><path d="M136 112q64-24 128 0l16 68q-80 34-160 0z" fill="${c}"/><path d="M136 112q64-24 128 0l16 68q-80 34-160 0z" fill="#0001"/><ellipse cx="200" cy="112" rx="64" ry="21" fill="${c}"/><ellipse cx="200" cy="112" rx="64" ry="21" fill="#fff" opacity=".35"/>` +
    put(q, bits(r), [
      [178, 106],
      [220, 108],
    ]),
  gelas: (r, q, c) =>
    `<path d="M150 62H250L238 236H162Z" fill="#0002" transform="translate(6 8)"/><path d="M150 62H250L238 236H162Z" fill="#eaf4fb"/><path d="M155 92H245L235 230H165Z" fill="${c}"/><ellipse cx="200" cy="92" rx="45" ry="8" fill="#fff" opacity=".4"/><path d="M168 108l5 104" stroke="#fff" stroke-width="7" opacity=".55" stroke-linecap="round"/>` +
    put(q, bits(r, ['oat', 'timun']), [
      [122, 196],
      [276, 190],
      [270, 122],
    ]),
};
const auto = (r, q) => KIND[r.g[0]](r, q, r.g[1]);
const WET = ['kuah', 'krim', 'bubur'],
  RIMS = ['#ee5fa7', '#8a55d6', '#ff8cc0', '#a97be8'];
const BG = ['#ffb8dc', '#cdb5ff', '#ffd0e6', '#dcc9ff'];
export function art(r, hero) {
  const i = R.indexOf(r),
    k = 'c' + ++uid,
    b = r.g ? WET.includes(r.g[0]) && r.g[1] : BASE[r.id],
    rim = r.g ? (b || i % 3 === 0 ? RIMS[i % 4] : '#fff') : RIM[r.id] || '#fff',
    q = rnd(i * 991 + 77);
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${hero ? 'none' : BG[i % 4]}"/>
<path d="M-10 236C60 60 300 20 420 40V130C320 110 150 160 40 310H-10Z" fill="#ff7dbd"/><path d="M-10 262C80 100 300 60 420 84V130C320 110 150 160 40 310H-10Z" fill="#9a6be8"/><path d="M70 160l-8 46M130 108l0 56M200 74l10 54M280 56l18 54" stroke="#fff" stroke-width="2.5" opacity=".6"/>
<ellipse cx="208" cy="166" rx="138" ry="134" fill="#0003"/><circle cx="200" cy="150" r="134" fill="${rim}"/><circle cx="200" cy="150" r="134" fill="none" stroke="#0001" stroke-width="4"/><circle cx="200" cy="150" r="118" fill="${b ? '#fff' : '#f1f0ea'}"/><clipPath id="${k}"><circle cx="200" cy="150" r="110"/></clipPath><g clip-path="url(#${k})"><circle cx="200" cy="150" r="110" fill="${b || '#fbfaf5'}"/>${b ? '<path d="M90 150a110 110 0 0 1 220 0a110 98 0 0 0-220 0Z" fill="#0001"/>' : ''}${r.g ? auto(r, q) : TOP[r.id](q)}</g></svg>`;
}
export const ic = (p, s = 26) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
export const I = {
  find: '<path d="M16.5 16.5L21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  heart: '<path d="M12 20C5 15 3 12 3 8.5a4.5 4.5 0 0 1 9-1.5 4.5 4.5 0 0 1 9 1.5C21 12 19 15 12 20z"/>',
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

/** Gambar bahan untuk saringan resep, digambar di kotak 120 x 120. */
const PIECE = {
  udang: () => `<g transform="translate(60 60) scale(2)">${shrimp(0, 0, 0)}</g>`,
  kacang: () =>
    dot('#8f2f35', '#c4686c', 26, 18)(44, 44, -20) +
    dot('#8fce5f', '#c8ee9f', 24, 17)(80, 62, 25) +
    dot('#8f2f35', '#c4686c', 26, 18)(48, 86, 10),
  jamur: () => mush(60, 50, 0, 1.7),
  lobak: () => white(42, 50).replace('scale(0.95)', 'scale(1.7)') + cube(82, 78, 12, ['#b3244f', '#7d1236'], 1.2),
  tepung: () =>
    `<path d="M34 30h52l8 66q-34 12-68 0z" fill="#f6ead2"/><path d="M34 30h52l2 14H32z" fill="#e2cda2"/><path d="M46 62h28M46 74h28" stroke="#c9a96b" stroke-width="5" stroke-linecap="round"/>`,
  ayam: () => drum(52, 54, -8, 1),
  ikan: () => fish(60, 60, -14, 0.72),
  sapi: () =>
    cube(60, 60, -10, ['#b5533f', '#7c2f22'], 1.9) +
    `<path d="M44 46q16 8 30-2M42 60q16 8 32-2" stroke="#f3cdbd" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  telur: () => egg(60, 60, -10, 1.6),
  tahu: () => cube(60, 60, -10, TOFU, 2),
  tempe: () =>
    cube(60, 60, -10, ['#e0b777', '#b98545'], 2) +
    `<path d="M40 46h12M62 42h12M48 60h10M68 58h10" stroke="#f8e2b8" stroke-width="6" stroke-linecap="round"/>`,
  wortel: () =>
    `<g transform="translate(60 62) rotate(40)"><path d="M-8-40q-6-18 0-22M0-40v-24M8-40q6-18 0-22" stroke="#2f8f4a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-20-34q20-14 40 0L4 48q-4 6-8 0z" fill="#f0772b"/><path d="M-12-14h12M2 4h8M-6 20h8" stroke="#c9541a" stroke-width="4" stroke-linecap="round"/></g>`,
  kentang: () =>
    `<ellipse cx="60" cy="62" rx="46" ry="34" fill="#c99a55" transform="rotate(-14 60 62)"/><path d="M34 60h5M58 46h5M76 62h5M52 76h5" stroke="#8f6430" stroke-width="5" stroke-linecap="round"/>`,
  bayam: () => leafs(22, 78, -40, 1.3) + leafs(40, 90, -70, 1.3) + leafs(46, 82, -16, 1.2),
  sawi: () => cabbage(60, 62, -14, 1.25, GREEN),
  buncis: () => bean(60, 44, -18, 1.2) + bean(60, 64, -10, 1.2) + bean(62, 84, -4, 1.2),
  labu: () =>
    `<path d="M60 26q-2-14 8-16" stroke="#3e7d43" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="64" rx="24" ry="34" fill="#e07d14"/><ellipse cx="86" cy="64" rx="24" ry="34" fill="#e07d14"/><ellipse cx="60" cy="64" rx="28" ry="38" fill="#ff9f2e"/>`,
  labusiam: () =>
    `<path d="M60 14C84 14 98 44 94 74 90 104 30 104 26 74 22 44 36 14 60 14Z" fill="#a4cf75"/><path d="M60 26v56M44 40q-6 20 0 40M76 40q6 20 0 40" stroke="#7fb053" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  brokoli: () => broc(60, 60, 0, 1.6),
  jagung: () => cob(60, 60, -40, 0.68),
  timun: () => cuke(44, 48, 1.4) + cuke(76, 74, 1.4),
  umbi: () =>
    `<g transform="translate(60 60) rotate(-24)"><path d="M-50 0C-30-34 30-34 50 0 30 32-30 32-50 0Z" fill="#8d3b57"/><path d="M-28-8q12-8 26-8M4 12q14 0 22-8" stroke="#b96a86" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
  nasi: () => rice(rnd(7), 60, 58, 40),
  mi: () =>
    `<g fill="none" stroke-linecap="round" stroke-width="7"><path d="M20 40q20-22 40 0t40 0" stroke="#edbd52"/><path d="M20 56q20-22 40 0t40 0" stroke="#ffd36b"/><path d="M20 72q20-22 40 0t40 0" stroke="#edbd52"/><path d="M20 88q20-22 40 0t40 0" stroke="#ffd36b"/></g>`,
  oat: () =>
    each(
      [
        [36, 44],
        [64, 36],
        [88, 54],
        [48, 68],
        [74, 76],
        [34, 88],
        [94, 88],
        [60, 96],
      ],
      (x, y, i) =>
        `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="${i % 2 ? '#d9b98a' : '#c79f68'}" transform="rotate(${i * 40} ${x} ${y})"/>`,
    ),
  roti: () =>
    `<path d="M24 34C10 8 110 8 96 34V92Q96 100 88 100H32Q24 100 24 92Z" fill="#a8672c"/><path d="M31 38C20 18 100 18 89 38V88Q89 93 84 93H36Q31 93 31 88Z" fill="#ecc283"/>`,
  pisang: () =>
    `<g transform="translate(60 48) rotate(-14) scale(.62)"><path d="M-80-16C-50 60 50 60 80-20 74 70-60 80-80-16Z" fill="#f2c230" stroke="#d29d17" stroke-width="5" stroke-linejoin="round"/><path d="M-82-20l8 6M80-24l4-8" stroke="#6b4a1c" stroke-width="10" stroke-linecap="round"/></g>`,
  buah: () =>
    wedge(62, 44, 8, ['#2f8f4a', '#e6f6d2', '#f2445c'], 1, 0.95) + cube(44, 88, -12, PAPAYA, 0.9) + cube(84, 90, 14, MELON, 0.9),
  susu: () =>
    `<path d="M36 18h48l-7 86H43z" fill="#d9e8f2" stroke="#7597ad" stroke-width="4" stroke-linejoin="round"/><path d="M40 40h40l-5 60H45z" fill="#fff"/>`,
};
export const piece = (k) => `<svg viewBox="0 0 120 120" width="56" height="56" aria-hidden="true">${PIECE[k]()}</svg>`;
