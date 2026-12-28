// Perkiraan per 100 g bahan mentah: kkal, protein g, lemak g, karbo g, serat g, vit A µg, vit C mg, kalsium mg, besi mg
export const N = {
  beras: [360, 6.6, 0.6, 79, 1, 0, 0, 9, 0.8],
  ayam: [120, 22.5, 2.6, 0, 0, 9, 0, 5, 0.4],
  wortel: [41, 0.9, 0.2, 9.6, 2.8, 835, 5.9, 33, 0.3],
  labusiam: [19, 0.8, 0.1, 4.5, 1.7, 0, 7.7, 17, 0.3],
  kentang: [77, 2, 0.1, 17, 2.1, 0, 19.7, 12, 0.8],
  tahu: [76, 8, 4.8, 1.9, 0.3, 0, 0, 120, 1.6],
  tempe: [192, 20.3, 10.8, 7.6, 1.4, 0, 0, 111, 2.7],
  telur: [143, 12.6, 9.5, 0.7, 0, 160, 0, 56, 1.8],
  bayam: [23, 2.9, 0.4, 3.6, 2.2, 469, 28, 99, 2.7],
  oat: [379, 13.2, 6.5, 67.7, 10.1, 0, 0, 52, 4.3],
  susu: [42, 3.4, 1, 5, 0, 58, 0, 125, 0],
  pisang: [89, 1.1, 0.3, 22.8, 2.6, 3, 8.7, 5, 0.3],
  pepaya: [43, 0.5, 0.3, 10.8, 1.7, 47, 61, 20, 0.3],
  nila: [96, 20, 1.7, 0, 0, 0, 0, 10, 0.6],
  labu: [26, 1, 0.1, 6.5, 0.5, 426, 9, 21, 0.8],
  ubi: [86, 1.6, 0.1, 20, 3, 709, 2.4, 30, 0.6],
  roti: [247, 13, 3.4, 41, 7, 0, 0, 107, 2.5],
  madu: [304, 0.3, 0, 82, 0, 0, 0, 6, 0.4],
  bihun: [364, 6, 0.6, 80, 1.6, 0, 0, 18, 0.7],
  nol: [0, 0, 0, 0, 0, 0, 0, 0, 0],
};
export const NUT = [
  ['Kalori', 'kkal', 2150],
  ['Protein', 'g', 60],
  ['Lemak', 'g', 67],
  ['Karbohidrat', 'g', 325],
  ['Serat', 'g', 30],
  ['Vitamin A', 'µg', 600],
  ['Vitamin C', 'mg', 90],
  ['Kalsium', 'mg', 1100],
  ['Zat besi', 'mg', 22],
];
// b: [kunci gizi, gram, nama, takaran]; s: [langkah, menit pewaktu]
export const R = [
  {
    id: 'bubur-ayam',
    n: 'Bubur ayam wortel',
    w: ['sarapan', 'malam'],
    m: 35,
    why: 'Lembut dan rendah lemak, jadi mudah dicerna.',
    b: [
      ['beras', 50, 'Beras', '¼ gelas'],
      ['ayam', 60, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['nol', 0, 'Jahe', '1 iris tipis'],
      ['nol', 0, 'Air', '4 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Cuci beras. Potong wortel kecil-kecil.'],
      ['Rebus ayam dan jahe dalam 4 gelas air sampai ayam matang.', 15],
      ['Angkat ayam, lalu suwir halus. Buang jahenya.'],
      ['Masukkan beras dan wortel ke air rebusan. Masak dengan api kecil sambil sering diaduk.', 20],
      ['Kalau sudah lembut, beri sejumput garam. Taruh ayam suwir di atasnya.'],
    ],
  },
  {
    id: 'oatmeal-pisang',
    n: 'Oatmeal pisang',
    w: ['sarapan'],
    m: 10,
    c: ['susu'],
    why: 'Seratnya tinggi dan rasanya manis alami dari pisang.',
    b: [
      ['oat', 40, 'Oatmeal', '5 sendok makan'],
      ['susu', 200, 'Susu rendah lemak', '1 gelas kecil'],
      ['pisang', 100, 'Pisang matang', '1 buah'],
    ],
    s: [
      ['Tuang oatmeal dan susu ke panci.'],
      ['Masak dengan api kecil sambil diaduk sampai kental.', 5],
      ['Tuang ke mangkuk. Iris pisang dan taruh di atasnya. Tunggu hangat, jangan dimakan panas-panas.'],
    ],
  },
  {
    id: 'roti-pisang',
    n: 'Roti panggang pisang',
    w: ['sarapan', 'camilan'],
    m: 7,
    why: 'Cepat dibuat dan tidak memakai mentega.',
    b: [
      ['roti', 60, 'Roti gandum', '2 lembar'],
      ['pisang', 80, 'Pisang matang', '1 buah kecil'],
      ['madu', 7, 'Madu', '1 sendok teh'],
    ],
    s: [
      ['Panggang roti di wajan tanpa minyak, sebentar di tiap sisi.', 3],
      ['Iris pisang, lalu susun di atas roti.'],
      ['Beri sedikit madu. Kunyah pelan-pelan.'],
    ],
  },
  {
    id: 'tim-ikan',
    n: 'Tim ikan jahe',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Dikukus tanpa minyak, proteinnya tinggi.',
    b: [
      ['nila', 120, 'Fillet ikan nila', '1 potong'],
      ['beras', 60, 'Beras, dimasak jadi nasi lembek', '⅓ gelas'],
      ['wortel', 50, 'Wortel', '½ buah'],
      ['nol', 0, 'Jahe', '2 iris tipis'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Masak nasi dengan air lebih banyak supaya lembek.'],
      ['Taruh ikan di piring tahan panas. Beri garam, irisan jahe, dan wortel tipis.'],
      ['Kukus sampai ikan putih merata dan mudah hancur.', 15],
      ['Singkirkan jahe. Sajikan bersama nasi lembek.'],
    ],
  },
  {
    id: 'sup-ayam',
    n: 'Sup ayam kentang',
    w: ['siang', 'malam'],
    m: 35,
    why: 'Kuahnya bening dan kentangnya mengenyangkan.',
    b: [
      ['ayam', 80, 'Dada ayam tanpa kulit', '1 potong'],
      ['kentang', 150, 'Kentang', '1 buah'],
      ['wortel', 50, 'Wortel', '½ buah'],
      ['beras', 40, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong ayam, kentang, dan wortel seukuran sekali suap.'],
      ['Rebus ayam. Buang busa yang mengapung.', 10],
      ['Masukkan kentang dan wortel. Masak sampai empuk.', 15],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'tim-tahu',
    n: 'Tim tahu telur',
    w: ['sarapan', 'siang', 'malam'],
    m: 25,
    c: ['telur'],
    why: 'Sangat lembut, cocok saat susah makan.',
    b: [
      ['tahu', 120, 'Tahu putih', '1 potong besar'],
      ['telur', 55, 'Telur', '1 butir'],
      ['wortel', 30, 'Wortel parut', '3 sendok makan'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Hancurkan tahu dengan garpu.'],
      ['Campur tahu, telur, wortel parut, dan sejumput garam.'],
      ['Tuang ke mangkuk tahan panas. Kukus sampai padat.', 15],
      ['Tunggu hangat, lalu makan dengan nasi.'],
    ],
  },
  {
    id: 'bening-tempe',
    n: 'Bening bayam dan tempe kukus',
    w: ['siang'],
    m: 25,
    why: 'Tempe dikukus, bukan digoreng.',
    b: [
      ['tempe', 75, 'Tempe', '3 potong'],
      ['bayam', 80, 'Bayam', '1 genggam besar'],
      ['labusiam', 80, 'Labu siam', '½ buah kecil'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['nol', 0, 'Air', '2 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Kukus tempe yang sudah diberi sedikit garam.', 15],
      ['Didihkan air. Masak potongan labu siam sampai empuk.', 8],
      ['Masukkan bayam sebentar saja, lalu matikan api.', 2],
      ['Sajikan sayur, tempe, dan nasi selagi hangat.'],
    ],
  },
  {
    id: 'bihun-ayam',
    n: 'Bihun kuah ayam',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Kuah bening tanpa cabai dan tanpa minyak.',
    b: [
      ['bihun', 50, 'Bihun kering', '1 keping'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['bayam', 30, 'Bayam', 'beberapa helai'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Rebus ayam sampai matang, lalu suwir. Simpan air rebusannya.', 15],
      ['Rendam bihun di air panas sampai lemas, lalu tiriskan.', 5],
      ['Masak wortel di air rebusan ayam sampai empuk.', 5],
      ['Masukkan bayam, bihun, dan ayam. Beri garam, aduk sebentar, lalu sajikan hangat.'],
    ],
  },
  {
    id: 'pepaya',
    n: 'Pepaya potong',
    w: ['camilan'],
    m: 5,
    why: 'Buah manis yang tidak asam.',
    b: [['pepaya', 200, 'Pepaya matang', '1 potong besar']],
    s: [['Cuci pepaya. Kupas dan buang bijinya.'], ['Potong seukuran sekali suap. Makan pelan-pelan.']],
  },
  {
    id: 'ubi-kukus',
    n: 'Ubi kukus',
    w: ['camilan', 'sarapan'],
    m: 25,
    why: 'Mengenyangkan tanpa minyak.',
    b: [['ubi', 150, 'Ubi jalar', '1 buah sedang']],
    s: [
      ['Cuci ubi sampai bersih, lalu potong tebal.'],
      ['Kukus sampai mudah ditusuk garpu.', 20],
      ['Kupas kulitnya. Makan selagi hangat.'],
    ],
  },
  {
    id: 'labu-susu',
    n: 'Bubur labu kuning susu',
    w: ['camilan'],
    m: 20,
    c: ['susu'],
    why: 'Lembut, manis alami, dan tanpa santan.',
    b: [
      ['labu', 150, 'Labu kuning', '1 potong'],
      ['susu', 120, 'Susu rendah lemak', '½ gelas'],
      ['madu', 7, 'Madu', '1 sendok teh'],
    ],
    s: [
      ['Kukus labu sampai empuk.', 15],
      ['Haluskan labu dengan garpu.'],
      ['Campur dengan susu, lalu hangatkan sebentar dengan api kecil.', 3],
      ['Beri sedikit madu. Sajikan hangat.'],
    ],
  },
];
export const MEAL = { sarapan: 'Sarapan', camilan: 'Camilan', siang: 'Makan siang', malam: 'Makan malam' },
  SLOTS = Object.keys(MEAL);
export const F = {
  pedas: 'Pedas',
  kopi: 'Kopi',
  gorengan: 'Gorengan',
  asam: 'Buah asam',
  santan: 'Santan',
  cokelat: 'Cokelat',
  susu: 'Susu',
  telat: 'Telat makan',
};
export const DN = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
  MN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

/** Gizi satu porsi, urutannya sama dengan NUT. */
export function nut(r) {
  const t = NUT.map(() => 0);
  r.b.forEach(([k, g]) => N[k].forEach((v, i) => (t[i] += (v * g) / 100)));
  return t;
}
export const lvl = (v, i) => {
  const p = v / NUT[i][2];
  return p >= 0.3 ? 'tinggi' : p >= 0.15 ? 'sedang' : 'rendah';
};
export const cal = (v) => (v < 200 ? 'ringan' : v < 450 ? 'sedang' : 'mengenyangkan');
