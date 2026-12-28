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
};
const BASE = {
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
