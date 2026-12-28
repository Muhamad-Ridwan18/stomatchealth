import { TAMBAHAN } from './resep.js';

// Per 100 g bahan mentah: kkal, protein g, lemak g, karbo g, serat g, vit A µg (RAE), vit C mg, kalsium mg, besi mg
// Sumber: Data Komposisi Pangan Indonesia, https://www.panganku.org, diambil 28 Desember 2026. Kode pangan ada di tiap baris.
// Situsnya membulatkan ke bawah, jadi nilai di bawah 1 tertulis 0.
export const N = {
  beras: [359, 8, 0, 80, 1, 0, 0, 4, 0], // AR0001 Beras giling, mentah; serat di sumber 6 g, terlalu tinggi untuk beras putih, dipakai perkiraan 1 g
  ayam: [153, 19, 8, 0, 0, 18, 3, 6, 0], // FR0043 Ayam, daging, bagian dada, segar
  wortel: [41, 1, 0, 7, 3, 757, 18, 45, 1], // DR0166 Wortel, segar
  labusiam: [30, 0, 0, 6, 6, 2, 18, 14, 0], // DR0123 Labu siam, segar
  kentang: [67, 2, 0, 12, 2, 0, 23, 12, 0], // BR0013 Kentang, segar
  tahu: [89, 10, 4, 0, 0, 0, 0, 223, 3], // CP0061 Tahu, mentah
  tempe: [201, 20, 8, 13, 1, 0, 0, 52, 4], // CP0077 Tempe kedelai murni, mentah
  telur: [154, 12, 10, 0, 0, 328, 0, 86, 3], // HR0002 Telur ayam ras, segar
  bayam: [18, 0, 0, 2, 0, 253, 41, 166, 3], // DR0008 Bayam, segar
  oat: [398, 11, 9, 67, 13, 0, 0, 44, 3], // AP0350 Sereal (quakers oat/oatmeal/oat milk mix berries/havermout/ dll)
  susu: [48.5, 3, 1.5, 4.5, 0, 17.5, 1, 133, 0.5], // rendah lemak: rata-rata JR0006 Susu sapi, segar dan JP0010 Susu skim, segar
  pisang: [108, 1, 0, 24, 5, 5, 9, 20, 0], // ER0074 Pisang ambon, segar
  pepaya: [51, 0, 0, 12, 2, 48, 78, 23, 1], // ER0073 Pepaya, segar
  nila: [87, 19, 1, 0, 0, 2, 0, 51, 0], // GR0164 Ikan nila/kamboja/nila merah, segar
  labu: [32, 1, 0, 6, 0, 245, 52, 45, 1], // DR0124 Labu waluh/labu kuning/labu parang/sambiki, segar
  ubi: [151, 1, 0, 35, 4, 3, 11, 29, 0], // BR0030 Ubi jalar merah, segar
  roti: [310, 8, 7, 51, 7, 71, 1, 42, 1], // AP0346 Roti, gandum (wholemeal); serat di sumber kosong, dipakai perkiraan 7 g
  madu: [294, 0, 0, 79, 0, 0, 4, 5, 0], // MP0010 Madu
  bihun: [348, 4, 0, 82, 1, 0, 0, 6, 1], // AP0006 Bihun, mentah
  buncis: [41, 2, 0, 7, 1, 37, 11, 101, 0], // DR0013 Buncis, segar
  oyong: [21, 0, 0, 4, 1, 4, 8, 19, 0], // DR0083 Gambas/oyong/blustru, segar
  gulaaren: [368, 0, 0, 92, 0, 0, 0, 75, 3], // MP0005 Gula aren
  jagung: [97, 2, 0, 19, 2, 6, 6, 43, 0], // AR0022 Jagung manis, segar; serat di sumber 9 g, janggal dibanding jagung muda (1 g), dipakai perkiraan 2 g
  jamur: [30, 1, 0, 5, 3, 0, 0, 9, 0], // DR0090 Jamur tiram, segar
  timun: [8, 0, 0, 1, 0, 0, 1, 29, 0], // DR0109 Ketimun/lepang, segar
  makaroni: [353, 8, 0, 78, 4, 0, 0, 20, 0], // AP0020 Makaroni, mentah
  kecap: [71, 5, 1, 9, 0, 0, 0, 123, 5], // NP0005 Kecap; dipakai untuk kecap manis, jadi gulanya sedikit lebih rendah dari aslinya
  melon: [37, 0, 0, 7, 1, 8, 0, 12, 0], // ER0067 Melon, segar
  semangka: [31, 0, 0, 6, 0, 53, 6, 7, 0], // ER0105 Semangka, segar
  kepok: [109, 0, 0, 26, 5, 34, 9, 10, 0], // ER0081 Pisang kepok, segar
  kacanghijau: [323, 22, 1, 56, 7, 15, 10, 223, 7], // CR0061 Kacang hijau, kering, mentah
  berasmerah: [360, 8, 2, 76, 5, 0, 0, 9, 0], // AR0033 Beras merah, mentah
  singkong: [154, 1, 0, 36, 0, 0, 31, 77, 1], // BR0016 Ketela pohon/singkong, segar
  sawiputih: [11, 1, 0, 1, 2, 74, 3, 56, 1], // DR0142 Sawi putih/pecai, segar
  sawi: [28, 2, 0, 4, 2, 158, 102, 220, 2], // DR0141 Sawi, segar
  brokoli: [37, 4, 0, 3, 3, 58, 95, 53, 0], // DR0177 Brokoli, segar
  kembangkol: [31, 2, 0, 4, 1, 1, 69, 22, 1], // DR0113 Kembang Kol
  kakap: [92, 20, 0, 0, 0, 9, 0, 20, 1], // GR0030 Ikan kakap, segar
  sapi: [174, 19, 10, 0, 0, 0, 0, 11, 2], // FR0025 Sapi, daging, rendah lemak, segar
  mi: [339, 10, 1, 69, 0, 0, 0, 31, 3], // AP0022 Mi kering
  yogurt: [52, 3, 2, 4, 0, 32, 0, 120, 0], // JP0011 Yoghurt, segar
  apel: [58, 0, 0, 14, 2, 3, 5, 6, 0], // ER0116 Apel merah, segar
  pir: [50, 0, 0, 11, 1, 2, 3, 1, 0], // ER0158 Pir kuning
  naga: [71, 1, 3, 9, 3, 3, 1, 13, 0], // ER0012 Buah naga merah, segar
  kurma: [128, 1, 0, 28, 4, 13, 4, 24, 0], // ER0145 Kurma
  agar: [330, 0, 0, 81, 79, 0, 0, 120, 7], // MP0020 Agar-agar, bubuk
  talas: [108, 1, 0, 25, 0, 2, 4, 47, 0], // BR0025 Talas bogor, segar
  bandeng: [123, 20, 4, 0, 0, 26, 0, 20, 2], // GR0007 Ikan bandeng, segar
  bawal: [91, 19, 1, 0, 0, 45, 0, 20, 2], // GR0012 Ikan bawal/petruk, segar
  bengkuang: [42, 1, 0, 8, 4, 0, 27, 12, 0], // BR0005 Bengkuang, segar
  bit: [34, 1, 0, 5, 2, 0, 10, 27, 1], // DR0010 Bit, segar
  blewah: [15, 0, 0, 3, 0, 91, 36, 6, 0], // ER0129 Garbis/blewah
  caisin: [24, 1, 0, 3, 1, 8, 3, 123, 1], // DR0016 Caisin, segar
  cakalang: [107, 19, 0, 5, 0, 386, 0, 23, 2], // GR0019 Ikan, cakalang, segar
  cumi: [75, 16, 0, 0, 0, 6, 0, 32, 1], // GR0003 Cumi-cumi, segar
  dori: [97, 19, 1, 0, 0, 7, 1, 14, 0], // GR0145 Ikan dori
  edamame: [132, 12, 0, 19, 5, 26, 6, 86, 2], // CR0079 Edamame, mentah; serat di sumber 20 g, janggal, dipakai perkiraan 5 g
  gabus: [80, 16, 0, 2, 0, 337, 0, 170, 0], // GR0025 Ikan gabus/kotok, segar
  hunkwe: [364, 4, 1, 83, 1, 5, 0, 50, 1], // CP0084 Tepung hunkwe (pati kacang ijo); serat di sumber 16 g, janggal untuk pati, dipakai perkiraan 1 g
  jali: [324, 11, 4, 61, 3, 6, 0, 213, 11], // AR0019 Jali, mentah
  kacangpanjang: [31, 2, 0, 5, 2, 97, 46, 60, 0], // DR0097 Kacang panjang, segar
  kangkung: [35, 3, 0, 3, 2, 378, 17, 67, 2], // DR0100 Kangkung, segar
  kapri: [51, 3, 0, 9, 1, 33, 49, 51, 1], // DR0102 Kapri muda, segar
  katuk: [74, 6, 1, 9, 1, 439, 164, 233, 3], // DR0035 Daun katuk/cangko manis/simani/cekuh, segar
  kelapaair: [16, 0, 0, 3, 0, 0, 1, 15, 0], // QR0001 Kelapa muda, air, segar
  kelapamuda: [68, 1, 0, 14, 0, 0, 4, 7, 1], // ER0046 Kelapa muda, daging, segar
  kelor: [92, 5, 1, 14, 8, 541, 22, 1077, 6], // DR0038 Daun kelor/barungge, segar
  kembung: [125, 21, 3, 2, 0, 27, 0, 136, 0], // GR0050 Ikan oci/kembung/boto-boto, segar
  kerapu: [82, 18, 0, 0, 0, 43, 0, 54, 0], // GR0174 Ikan kerapu/kerapu pasir
  kesemek: [86, 0, 0, 20, 0, 81, 11, 6, 0], // ER0048 Kesemek, segar
  ketan: [361, 7, 0, 78, 0, 0, 0, 13, 3], // AR0008 Beras ketan putih tumbuk, mentah
  ketanhitam: [360, 8, 2, 74, 1, 0, 0, 10, 6], // AR0007 Beras ketan hitam tumbuk, mentah
  kolang: [27, 0, 0, 6, 1, 0, 0, 91, 0], // ER0142 Kolang kaling/buah atap/buah atep
  kuping: [24, 3, 0, 0, 5, 0, 5, 3, 1], // DR0088 Jamur kuping, segar
  labuair: [19, 0, 0, 3, 0, 1, 10, 12, 0], // DR0121 Labu air, segar
  labumadu: [51, 1, 0, 10, 4, 723, 2, 40, 0], // DR0122 Labu madu/labu mentega, segar
  lele: [112, 20, 2, 2, 0, 13, 0, 18, 0], // GR0312 Lele, segar
  lengkeng: [77, 1, 0, 17, 1, 2, 68, 7, 0], // ER0147 Lengkeng/kelengkeng
  lobak: [21, 0, 0, 4, 1, 0, 32, 35, 0], // DR0126 Lobak, segar
  maizena: [341, 0, 0, 85, 7, 0, 0, 20, 1], // AP0376 Tepung maizena
  marie: [406, 7, 10, 70, 3, 1, 0, 0, 0], // AP0171 Biskuit marie
  merahsegar: [171, 11, 2, 28, 2, 0, 6, 293, 3], // CR0027 Kacang merah, segar
  merang: [30, 3, 0, 4, 2, 0, 0, 14, 1], // DR0089 Jamur merang, segar
  misoa: [345, 8, 2, 78, 0, 0, 0, 52, 8], // AP0023 Misoa, kering
  mutiara: [347, 0, 0, 85, 4, 0, 0, 30, 0], // BP0169 Sagu mutiara, kering, mentah
  pisangraja: [133, 1, 0, 31, 5, 43, 10, 10, 0], // ER0089 Pisang raja, segar
  puyuh: [116, 10, 7, 1, 0, 1064, 0, 65, 3], // HR0011 Telur burung puyuh, segar
  rotitawar: [312, 10, 7, 51, 0, 69, 2, 66, 2], // AP0345 Roti tawar
  rumputlaut: [198, 11, 1, 35, 20, 0, 0, 378, 8], // DR0316 Rumput laut kering/nori/seaweed
  sagu: [347, 0, 0, 85, 4, 0, 0, 30, 0], // BP0198 Tepung sagu
  sawo: [92, 0, 1, 22, 9, 0, 21, 25, 1], // ER0196 Sawo, segar
  selada: [18, 1, 0, 2, 1, 128, 8, 22, 0], // DR0145 Selada/daun salad, segar
  semi: [39, 2, 0, 7, 1, 1, 8, 7, 0], // DR0085 Jagung muda/semi, segar
  sorgum: [380, 13, 2, 77, 7, 0, 0, 13, 2], // AR0034 Sorgum
  soun: [356, 0, 0, 87, 4, 0, 0, 20, 0], // AP0360 Soun, kering, mentah
  spageti: [139, 7, 2, 22, 1, 0, 0, 109, 4], // AP0106 Spaghetti
  srikaya: [113, 1, 0, 25, 2, 4, 22, 27, 0], // ER0015 Buah nona / srikaya, segar
  sukun: [106, 1, 0, 24, 1, 84, 58, 37, 1], // ER0110 Sukun tua, segar
  susukedelai: [56, 3, 2, 5, 0, 8, 2, 50, 0], // CP0060 Susu kedelai
  sutra: [63, 6, 3, 0, 2, 0, 0, 28, 1], // CP0160 Tahu sutra/tahu jepang/tahu cina
  taoge: [34, 3, 0, 4, 1, 3, 5, 166, 0], // DR0148 Taoge, segar
  tenggiri: [119, 21.3, 3.6, 0.4, 0, 7, 0, 10, 0], // GR0334 Tenggiri
  tepungberas: [353, 7, 0, 80, 2, 0, 0, 5, 0], // AP0004 Tepung beras, mentah
  teri: [74, 10, 1, 4, 0, 14, 0, 972, 3], // GR0068 Ikan teri, segar
  terigu: [333, 9, 1, 77, 0, 0, 0, 22, 5], // AP0025 Tepung terigu
  tongkol: [100, 13, 1, 8, 0, 181, 4, 92, 1], // GR0070 Ikan tongkol, segar
  tuna: [115, 23, 1, 0, 0, 8, 2, 5, 0], // GR0203 Ikan marylin/tuna
  ubikuning: [106, 0, 0, 25, 4, 2, 21, 30, 0], // BR0028 Ubi jalar, kuning, segar
  ubiungu: [147, 3, 0, 31, 5, 0, 4, 28, 0], // BR0045 Ubi jalar ungu, mentah
  udang: [91, 21, 0, 0, 0, 18, 0, 136, 8], // GR0084 Udang, segar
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
const DASAR = [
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
  {
    id: 'bubur-ikan',
    n: 'Bubur ikan jahe',
    w: ['sarapan', 'malam'],
    m: 35,
    why: 'Lembut, hangat, dan ikannya tidak berlemak.',
    b: [
      ['beras', 50, 'Beras', '¼ gelas'],
      ['nila', 70, 'Fillet ikan nila', '1 potong kecil'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['nol', 0, 'Jahe', '2 iris tipis'],
      ['nol', 0, 'Air', '4 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Cuci beras. Potong wortel kecil-kecil. Pastikan ikan bersih dari duri.'],
      ['Masak beras, wortel, dan jahe dalam 4 gelas air dengan api kecil sambil sering diaduk.', 25],
      ['Potong ikan kecil-kecil, masukkan ke bubur, dan masak sampai ikan putih merata.', 7],
      ['Buang jahenya. Beri sejumput garam, lalu sajikan hangat.'],
    ],
  },
  {
    id: 'bubur-labu',
    n: 'Bubur labu kuning ayam',
    w: ['sarapan', 'malam'],
    m: 40,
    why: 'Manis alami dari labu dan mudah ditelan.',
    b: [
      ['beras', 50, 'Beras', '¼ gelas'],
      ['labu', 100, 'Labu kuning', '1 potong'],
      ['ayam', 50, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['nol', 0, 'Air', '4 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Cuci beras. Potong labu kecil-kecil.'],
      ['Rebus ayam dalam 4 gelas air sampai matang.', 15],
      ['Angkat ayam, lalu suwir halus.'],
      ['Masukkan beras dan labu ke air rebusan. Masak dengan api kecil sambil sering diaduk sampai lembut.', 20],
      ['Beri sejumput garam. Taruh ayam suwir di atasnya.'],
    ],
  },
  {
    id: 'oatmeal-pepaya',
    n: 'Oatmeal pepaya',
    w: ['sarapan'],
    m: 10,
    why: 'Tanpa susu, cocok kalau susu bikin perut tidak nyaman.',
    b: [
      ['oat', 40, 'Oatmeal', '5 sendok makan'],
      ['pepaya', 120, 'Pepaya matang', '1 potong'],
      ['madu', 7, 'Madu', '1 sendok teh'],
      ['nol', 0, 'Air', '1 gelas'],
    ],
    s: [
      ['Tuang oatmeal dan air ke panci.'],
      ['Masak dengan api kecil sambil diaduk sampai kental.', 5],
      ['Potong pepaya kecil-kecil, taruh di atas oatmeal, lalu beri sedikit madu.'],
    ],
  },
  {
    id: 'kentang-telur',
    n: 'Kentang tumbuk telur',
    w: ['sarapan', 'siang'],
    m: 25,
    c: ['telur'],
    why: 'Mengenyangkan, tanpa mentega dan tanpa santan.',
    b: [
      ['kentang', 200, 'Kentang', '2 buah kecil'],
      ['telur', 55, 'Telur', '1 butir'],
      ['buncis', 40, 'Buncis', '5 batang'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Kupas kentang dan potong besar. Potong buncis pendek-pendek.'],
      ['Rebus kentang dan telur dalam satu panci.', 12],
      ['Masukkan buncis, lalu rebus lagi sampai semuanya empuk.', 5],
      ['Tumbuk kentang dengan garpu, beri sejumput garam dan sedikit air rebusan supaya lembut.'],
      ['Kupas telur, belah dua, lalu sajikan bersama kentang dan buncis.'],
    ],
  },
  {
    id: 'orak-tahu',
    n: 'Orak-arik tahu bayam',
    w: ['sarapan', 'siang'],
    m: 15,
    c: ['telur'],
    why: 'Dimasak dengan sedikit air, bukan minyak.',
    b: [
      ['tahu', 100, 'Tahu putih', '1 potong'],
      ['telur', 55, 'Telur', '1 butir'],
      ['bayam', 40, 'Bayam', '1 genggam'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Hancurkan tahu dengan garpu. Iris bayam.'],
      ['Panaskan 3 sendok makan air di wajan antilengket. Masak tahu sambil diaduk.', 3],
      ['Masukkan telur dan sejumput garam. Aduk sampai telur matang seluruhnya.', 3],
      ['Tambahkan bayam, aduk sampai layu.', 1],
      ['Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'roti-telur',
    n: 'Roti isi telur timun',
    w: ['sarapan', 'camilan'],
    m: 15,
    c: ['telur'],
    why: 'Praktis dibawa, tanpa mayones dan tanpa saus.',
    b: [
      ['roti', 60, 'Roti gandum', '2 lembar'],
      ['telur', 55, 'Telur', '1 butir'],
      ['timun', 50, 'Timun', '¼ buah'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Rebus telur sampai matang.', 10],
      ['Kupas telur, lalu hancurkan dengan garpu. Beri sejumput garam.'],
      ['Iris timun tipis-tipis.'],
      ['Taruh telur dan timun di antara dua lembar roti, lalu potong dua.'],
    ],
  },
  {
    id: 'sup-bola-ayam',
    n: 'Sup bola ayam tahu',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Bolanya empuk dan kuahnya bening.',
    b: [
      ['ayam', 70, 'Dada ayam tanpa kulit, dicincang', '1 potong kecil'],
      ['tahu', 60, 'Tahu putih', '½ potong'],
      ['wortel', 50, 'Wortel', '½ buah'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Cincang ayam sampai halus. Campur dengan tahu yang sudah dihancurkan dan sejumput garam.'],
      ['Bentuk bola-bola kecil dengan dua sendok.'],
      ['Didihkan air. Masak wortel sampai agak empuk.', 5],
      ['Masukkan bola ayam. Masak sampai mengapung dan bagian dalamnya tidak merah muda lagi.', 10],
      ['Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'tim-ayam-jamur',
    n: 'Nasi tim ayam jamur',
    w: ['siang', 'malam'],
    m: 45,
    why: 'Nasinya lembut dan gurih dari jamur, bukan dari penyedap.',
    b: [
      ['beras', 60, 'Beras', '⅓ gelas'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['jamur', 50, 'Jamur tiram', '1 genggam'],
      ['kecap', 5, 'Kecap manis', '1 sendok teh'],
      ['nol', 0, 'Jahe', '1 iris tipis'],
      ['nol', 0, 'Air', '1 ½ gelas'],
    ],
    s: [
      ['Cuci beras. Potong ayam dan jamur kecil-kecil.'],
      ['Masak ayam, jamur, jahe, dan kecap dengan sedikit air sampai ayam berubah warna.', 5],
      ['Taruh ayam dan jamur di mangkuk tahan panas. Tambahkan beras dan 1 ½ gelas air.'],
      ['Kukus sampai nasi lembut dan ayam matang.', 35],
      ['Buang jahenya. Sajikan hangat.'],
    ],
  },
  {
    id: 'pepes-tahu',
    n: 'Pepes tahu kemangi',
    w: ['siang', 'malam'],
    m: 35,
    c: ['telur'],
    why: 'Wangi kemangi, dikukus tanpa cabai dan minyak.',
    b: [
      ['tahu', 150, 'Tahu putih', '1 ½ potong'],
      ['telur', 55, 'Telur', '1 butir'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Kemangi', '1 genggam kecil'],
      ['nol', 0, 'Kunyit bubuk', '¼ sendok teh'],
      ['nol', 0, 'Garam', 'sejumput'],
      ['nol', 0, 'Daun pisang', '2 lembar'],
    ],
    s: [
      ['Hancurkan tahu, lalu campur dengan telur, kunyit, dan garam.'],
      ['Tambahkan daun kemangi, aduk pelan.'],
      ['Bungkus dengan daun pisang. Kalau tidak ada, pakai mangkuk tahan panas.'],
      ['Kukus sampai padat dan matang.', 25],
      ['Buka bungkusnya, lalu sajikan dengan nasi.'],
    ],
  },
  {
    id: 'pepes-ikan',
    n: 'Pepes ikan kunyit',
    w: ['siang', 'malam'],
    m: 35,
    why: 'Rasa khas rumahan, tanpa cabai dan tomat.',
    b: [
      ['nila', 120, 'Fillet ikan nila', '1 potong'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['timun', 50, 'Timun', '¼ buah'],
      ['nol', 0, 'Kunyit bubuk', '½ sendok teh'],
      ['nol', 0, 'Kemangi', '1 genggam kecil'],
      ['nol', 0, 'Garam', 'sejumput'],
      ['nol', 0, 'Daun pisang', '2 lembar'],
    ],
    s: [
      ['Lumuri ikan dengan kunyit dan garam.'],
      ['Taruh ikan dan kemangi di daun pisang, lalu bungkus. Kalau tidak ada, pakai piring tahan panas.'],
      ['Kukus sampai ikan putih merata dan mudah hancur.', 20],
      ['Iris timun. Sajikan ikan dengan nasi dan timun.'],
    ],
  },
  {
    id: 'sup-oyong',
    n: 'Sup oyong telur bihun',
    w: ['siang', 'malam'],
    m: 20,
    c: ['telur'],
    why: 'Sayurnya lembut dan kuahnya ringan.',
    b: [
      ['oyong', 120, 'Oyong', '1 buah kecil'],
      ['bihun', 40, 'Bihun kering', '1 keping kecil'],
      ['telur', 55, 'Telur', '1 butir'],
      ['wortel', 30, 'Wortel', '¼ buah'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Kupas oyong, lalu iris. Iris wortel tipis. Rendam bihun di air panas sampai lemas.'],
      ['Didihkan air. Masak wortel sampai empuk.', 5],
      ['Masukkan oyong dan masak sampai lembut.', 4],
      ['Tuang telur kocok sambil diaduk. Tunggu sampai telur matang.', 2],
      ['Masukkan bihun dan sejumput garam. Sajikan hangat.'],
    ],
  },
  {
    id: 'sup-makaroni',
    n: 'Sup makaroni ayam',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Hangat dan disukai anak-anak juga.',
    b: [
      ['makaroni', 50, 'Makaroni', '½ gelas'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['wortel', 50, 'Wortel', '½ buah'],
      ['buncis', 40, 'Buncis', '5 batang'],
      ['nol', 0, 'Air', '4 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong ayam, wortel, dan buncis kecil-kecil.'],
      ['Rebus ayam sampai matang. Buang busa yang mengapung.', 10],
      ['Masukkan makaroni, wortel, dan buncis. Masak sampai empuk.', 12],
      ['Beri sejumput garam. Sajikan hangat.'],
    ],
  },
  {
    id: 'ayam-buncis',
    n: 'Ayam kukus jahe dan buncis',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Dikukus, jadi tetap empuk tanpa minyak.',
    b: [
      ['ayam', 90, 'Dada ayam tanpa kulit', '1 potong'],
      ['buncis', 80, 'Buncis', '10 batang'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['nol', 0, 'Jahe', '3 iris tipis'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Iris ayam tipis-tipis. Beri garam dan jahe, lalu diamkan sebentar.', 5],
      ['Kukus ayam sampai matang dan bagian dalamnya tidak merah muda lagi.', 15],
      ['Taruh buncis di samping ayam, lalu kukus lagi sampai empuk.', 5],
      ['Singkirkan jahe. Sajikan dengan nasi.'],
    ],
  },
  {
    id: 'sup-ikan',
    n: 'Sup ikan labu siam',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Bening dan segar tanpa jeruk atau tomat.',
    b: [
      ['nila', 100, 'Fillet ikan nila', '1 potong'],
      ['labusiam', 100, 'Labu siam', '½ buah'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['nol', 0, 'Jahe', '3 iris tipis'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong ikan, labu siam, dan wortel seukuran sekali suap.'],
      ['Didihkan air dan jahe. Masak labu siam dan wortel sampai empuk.', 10],
      ['Masukkan ikan. Masak dengan api kecil sampai putih merata.', 6],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'semur-tempe',
    n: 'Semur tempe kentang',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Manis gurih, direbus dan bukan digoreng.',
    b: [
      ['tempe', 75, 'Tempe', '3 potong'],
      ['kentang', 120, 'Kentang', '1 buah'],
      ['beras', 40, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['kecap', 15, 'Kecap manis', '1 sendok makan'],
      ['nol', 0, 'Jahe', '1 iris tipis'],
      ['nol', 0, 'Air', '2 gelas'],
    ],
    s: [
      ['Potong tempe dan kentang seukuran sekali suap.'],
      ['Rebus kentang dan jahe dalam 2 gelas air sampai setengah empuk.', 8],
      ['Masukkan tempe dan kecap. Masak dengan api kecil sampai kuahnya mengental.', 12],
      ['Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'sup-jagung',
    n: 'Sup jagung ayam',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Manis alami dan kuahnya mengental tanpa krim.',
    b: [
      ['jagung', 100, 'Jagung manis pipil', '1 buah kecil'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['kentang', 100, 'Kentang', '1 buah kecil'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Pipil jagung. Potong ayam dan kentang kecil-kecil.'],
      ['Rebus ayam sampai matang. Buang busa yang mengapung.', 10],
      ['Masukkan jagung dan kentang. Masak sampai empuk.', 12],
      ['Tumbuk sebagian kentang di dalam panci supaya kuahnya kental.'],
      ['Beri sejumput garam. Sajikan hangat.'],
    ],
  },
  {
    id: 'pisang-kukus',
    n: 'Pisang kukus',
    w: ['camilan', 'sarapan'],
    m: 15,
    why: 'Pengganti pisang goreng yang lebih ramah lambung.',
    b: [['kepok', 150, 'Pisang kepok matang', '2 buah']],
    s: [
      ['Cuci pisang. Biarkan kulitnya tetap ada.'],
      ['Kukus sampai kulitnya merekah.', 12],
      ['Kupas, lalu makan selagi hangat.'],
    ],
  },
  {
    id: 'jagung-rebus',
    n: 'Jagung rebus',
    w: ['camilan'],
    m: 20,
    why: 'Camilan murah tanpa mentega. Kunyah sampai halus.',
    b: [
      ['jagung', 120, 'Jagung manis', '1 buah'],
      ['nol', 0, 'Air', 'secukupnya'],
    ],
    s: [['Kupas dan cuci jagung.'], ['Rebus sampai empuk.', 15], ['Tiriskan. Tunggu hangat, lalu makan pelan-pelan.']],
  },
  {
    id: 'melon',
    n: 'Melon potong',
    w: ['camilan'],
    m: 5,
    why: 'Buah segar yang rendah asam dan banyak airnya.',
    b: [['melon', 200, 'Melon matang', '1 potong besar']],
    s: [['Cuci melon. Buang kulit dan bijinya.'], ['Potong seukuran sekali suap. Makan pelan-pelan.']],
  },
  {
    id: 'semangka',
    n: 'Semangka potong',
    w: ['camilan'],
    m: 5,
    why: 'Ringan, segar, dan banyak airnya.',
    b: [['semangka', 200, 'Semangka', '1 potong besar']],
    s: [['Cuci semangka, lalu potong seukuran sekali suap.'], ['Buang bijinya. Makan pelan-pelan, jangan terlalu dingin.']],
  },
  {
    id: 'kacang-hijau',
    n: 'Bubur kacang hijau jahe',
    w: ['camilan', 'sarapan'],
    m: 50,
    why: 'Tanpa santan. Mulai dari porsi kecil kalau perutmu mudah kembung.',
    b: [
      ['kacanghijau', 40, 'Kacang hijau', '4 sendok makan'],
      ['gulaaren', 15, 'Gula aren', '1 potong kecil'],
      ['nol', 0, 'Jahe', '2 iris tipis'],
      ['nol', 0, 'Air', '4 gelas'],
    ],
    s: [
      ['Cuci kacang hijau. Kalau sempat, rendam semalaman supaya cepat empuk.'],
      ['Rebus kacang hijau dan jahe dengan api kecil sampai pecah dan empuk. Tambah air kalau mulai kering.', 40],
      ['Masukkan gula aren, aduk sampai larut.', 3],
      ['Buang jahenya. Sajikan hangat.'],
    ],
  },
  {
    id: 'pisang-oat',
    n: 'Minuman pisang oat',
    w: ['camilan', 'sarapan'],
    m: 5,
    c: ['susu'],
    why: 'Tinggal diblender, pas saat tidak sempat masak.',
    b: [
      ['pisang', 100, 'Pisang matang', '1 buah'],
      ['oat', 20, 'Oatmeal instan', '2 ½ sendok makan'],
      ['susu', 200, 'Susu rendah lemak', '1 gelas kecil'],
    ],
    s: [['Masukkan pisang, oatmeal, dan susu ke blender.'], ['Blender sampai halus. Minum segera, sedikit demi sedikit.']],
  },
  {
    id: 'bubur-oat-ayam',
    n: 'Bubur oat ayam',
    w: ['sarapan', 'malam'],
    m: 25,
    why: 'Gurih seperti bubur ayam, tapi seratnya lebih banyak.',
    b: [
      ['oat', 40, 'Oatmeal', '5 sendok makan'],
      ['ayam', 60, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong wortel kecil-kecil.'],
      ['Rebus ayam dan wortel dalam 3 gelas air sampai ayam matang.', 15],
      ['Angkat ayam, lalu suwir halus.'],
      ['Masukkan oatmeal ke air rebusan. Masak dengan api kecil sambil diaduk sampai kental.', 5],
      ['Beri sejumput garam. Taruh ayam suwir di atasnya.'],
    ],
  },
  {
    id: 'oatmeal-apel',
    n: 'Oatmeal apel kayu manis',
    w: ['sarapan'],
    m: 15,
    why: 'Apel dimasak dulu supaya lembut dan tidak terlalu asam.',
    b: [
      ['oat', 40, 'Oatmeal', '5 sendok makan'],
      ['apel', 100, 'Apel merah manis', '1 buah kecil'],
      ['madu', 7, 'Madu', '1 sendok teh'],
      ['nol', 0, 'Kayu manis bubuk', 'sejumput'],
      ['nol', 0, 'Air', '1 ½ gelas'],
    ],
    s: [
      ['Kupas apel, lalu potong kecil-kecil.'],
      ['Masak apel dan kayu manis dalam air sampai empuk.', 6],
      ['Masukkan oatmeal. Aduk dengan api kecil sampai kental.', 5],
      ['Tuang ke mangkuk, beri sedikit madu, dan makan selagi hangat.'],
    ],
  },
  {
    id: 'oatmeal-naga',
    n: 'Oatmeal buah naga',
    w: ['sarapan'],
    m: 10,
    c: ['susu'],
    why: 'Warnanya cantik dan buahnya tidak asam.',
    b: [
      ['oat', 40, 'Oatmeal', '5 sendok makan'],
      ['susu', 200, 'Susu rendah lemak', '1 gelas kecil'],
      ['naga', 100, 'Buah naga merah', '½ buah kecil'],
    ],
    s: [
      ['Tuang oatmeal dan susu ke panci.'],
      ['Masak dengan api kecil sambil diaduk sampai kental.', 5],
      ['Potong buah naga, lalu taruh di atas oatmeal. Tunggu hangat sebelum dimakan.'],
    ],
  },
  {
    id: 'roti-ayam',
    n: 'Roti isi ayam suwir',
    w: ['sarapan', 'camilan'],
    m: 20,
    why: 'Mengenyangkan, tanpa mayones dan saus sambal.',
    b: [
      ['roti', 60, 'Roti gandum', '2 lembar'],
      ['ayam', 50, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['timun', 40, 'Timun', 'beberapa iris'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Rebus ayam dengan sejumput garam sampai matang.', 15],
      ['Suwir ayam halus-halus. Iris timun tipis.'],
      ['Taruh ayam dan timun di antara dua lembar roti, lalu potong dua.'],
    ],
  },
  {
    id: 'telur-kukus',
    n: 'Telur kukus lembut',
    w: ['sarapan', 'malam'],
    m: 20,
    c: ['telur'],
    why: 'Selembut puding, cocok saat perut sedang tidak enak.',
    b: [
      ['telur', 110, 'Telur', '2 butir'],
      ['wortel', 20, 'Wortel parut', '2 sendok makan'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Air hangat', '1 gelas kecil'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Kocok telur pelan dengan air hangat dan sejumput garam.'],
      ['Saring ke mangkuk tahan panas, lalu taburkan wortel parut.'],
      ['Tutup mangkuk. Kukus dengan api kecil sampai seluruhnya padat.', 15],
      ['Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'ubi-tumbuk',
    n: 'Ubi tumbuk susu',
    w: ['sarapan', 'camilan'],
    m: 25,
    c: ['susu'],
    why: 'Manis alami, jadi tidak perlu gula.',
    b: [
      ['ubi', 150, 'Ubi jalar', '1 buah sedang'],
      ['susu', 80, 'Susu rendah lemak', '5 sendok makan'],
    ],
    s: [
      ['Cuci ubi, kupas, lalu potong-potong.'],
      ['Kukus sampai empuk.', 15],
      ['Tumbuk dengan garpu sambil dituangi susu hangat sedikit demi sedikit.'],
      ['Sajikan hangat.'],
    ],
  },
  {
    id: 'panekuk-pisang',
    n: 'Panekuk pisang oat',
    w: ['sarapan', 'camilan'],
    m: 15,
    c: ['telur'],
    why: 'Tanpa tepung terigu, gula, dan mentega.',
    b: [
      ['pisang', 100, 'Pisang matang', '1 buah'],
      ['oat', 30, 'Oatmeal instan', '4 sendok makan'],
      ['telur', 55, 'Telur', '1 butir'],
    ],
    s: [
      ['Haluskan pisang dengan garpu. Campur dengan telur dan oatmeal.'],
      ['Diamkan adonan supaya oatmealnya lembut.', 3],
      ['Panaskan wajan antilengket tanpa minyak dengan api kecil. Tuang adonan kecil-kecil.'],
      ['Masak sampai pinggirnya kering, balik, lalu masak sampai matang.', 6],
    ],
  },
  {
    id: 'nasi-merah-telur',
    n: 'Nasi merah telur dan bayam',
    w: ['sarapan', 'siang'],
    m: 50,
    c: ['telur'],
    why: 'Seratnya lebih banyak dari nasi putih.',
    b: [
      ['berasmerah', 60, 'Beras merah', '⅓ gelas'],
      ['telur', 55, 'Telur', '1 butir'],
      ['bayam', 80, 'Bayam', '1 genggam besar'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Masak beras merah dengan air lebih banyak supaya empuk.', 35],
      ['Sambil menunggu, rebus telur sampai matang.', 10],
      ['Rebus bayam sebentar dengan sejumput garam, lalu tiriskan.', 2],
      ['Kupas telur dan belah dua. Sajikan dengan nasi merah dan bayam.'],
    ],
  },
  {
    id: 'sup-sapi',
    n: 'Sup daging sapi kentang',
    w: ['siang', 'malam'],
    m: 75,
    why: 'Pakai daging tanpa lemak, direbus sampai benar-benar empuk.',
    b: [
      ['sapi', 70, 'Daging sapi tanpa lemak', '1 potong kecil'],
      ['kentang', 120, 'Kentang', '1 buah'],
      ['wortel', 50, 'Wortel', '½ buah'],
      ['beras', 40, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Air', '5 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong daging kecil-kecil dan buang lemaknya.'],
      ['Rebus daging dengan api kecil sampai empuk. Buang busa dan minyak yang mengapung.', 50],
      ['Masukkan kentang dan wortel. Masak sampai empuk.', 15],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'sup-brokoli',
    n: 'Sup brokoli ayam',
    w: ['siang', 'malam'],
    m: 30,
    why: 'Brokolinya dimasak sampai lunak supaya mudah dicerna.',
    b: [
      ['brokoli', 80, 'Brokoli', '5 kuntum'],
      ['ayam', 80, 'Dada ayam tanpa kulit', '1 potong'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong ayam, brokoli, dan wortel seukuran sekali suap.'],
      ['Rebus ayam. Buang busa yang mengapung.', 10],
      ['Masukkan wortel dan masak sebentar.', 5],
      ['Masukkan brokoli. Masak sampai lunak.', 5],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'capcay',
    n: 'Capcay kuah bening',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Banyak sayur, tanpa bawang goreng dan saus.',
    b: [
      ['sawiputih', 80, 'Sawi putih', '2 lembar'],
      ['kembangkol', 50, 'Kembang kol', '4 kuntum'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['nol', 0, 'Air', '2 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Iris ayam tipis. Potong semua sayuran.'],
      ['Didihkan air, lalu masak ayam sampai berubah warna.', 5],
      ['Masukkan wortel dan kembang kol. Masak sampai empuk.', 8],
      ['Masukkan sawi putih, masak sampai layu.', 3],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'sup-sawi-tahu',
    n: 'Sup sawi putih tahu',
    w: ['siang', 'malam'],
    m: 20,
    why: 'Ringan dan cepat, pas untuk makan malam.',
    b: [
      ['tahu', 120, 'Tahu putih', '1 potong besar'],
      ['sawiputih', 100, 'Sawi putih', '3 lembar'],
      ['wortel', 30, 'Wortel', '¼ buah'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Jahe', '1 iris tipis'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong tahu, sawi, dan wortel.'],
      ['Didihkan air dan jahe. Masak wortel sampai empuk.', 6],
      ['Masukkan tahu dan sawi putih. Masak sampai sawinya layu.', 5],
      ['Buang jahenya, beri sejumput garam, lalu sajikan dengan nasi.'],
    ],
  },
  {
    id: 'kakap-kukus',
    n: 'Kakap kukus kecap jahe',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Ikan putih yang rendah lemak dan tinggi protein.',
    b: [
      ['kakap', 120, 'Fillet ikan kakap', '1 potong'],
      ['sawi', 80, 'Sawi hijau', '1 genggam'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['kecap', 5, 'Kecap manis', '1 sendok teh'],
      ['nol', 0, 'Jahe', '3 iris tipis'],
    ],
    s: [
      ['Taruh ikan di piring tahan panas. Beri jahe dan kecap.'],
      ['Kukus sampai ikan putih merata dan mudah hancur.', 12],
      ['Taruh sawi di samping ikan, lalu kukus lagi sampai layu.', 3],
      ['Singkirkan jahe. Sajikan dengan nasi.'],
    ],
  },
  {
    id: 'kakap-kunyit',
    n: 'Kakap kuah kunyit',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Kuning seperti gulai, tapi tanpa santan dan cabai.',
    b: [
      ['kakap', 110, 'Fillet ikan kakap', '1 potong'],
      ['buncis', 50, 'Buncis', '6 batang'],
      ['wortel', 40, 'Wortel', '½ buah'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['nol', 0, 'Kunyit bubuk', '½ sendok teh'],
      ['nol', 0, 'Air', '2 ½ gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Potong ikan dan sayuran seukuran sekali suap.'],
      ['Didihkan air dengan kunyit. Masak wortel dan buncis sampai empuk.', 10],
      ['Masukkan ikan. Masak dengan api kecil sampai putih merata.', 7],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'nasi-merah-tempe',
    n: 'Nasi merah tempe kukus',
    w: ['siang'],
    m: 50,
    why: 'Protein dan serat dari tempe, tanpa digoreng.',
    b: [
      ['berasmerah', 60, 'Beras merah', '⅓ gelas'],
      ['tempe', 75, 'Tempe', '3 potong'],
      ['timun', 50, 'Timun', '¼ buah'],
      ['kecap', 5, 'Kecap manis', '1 sendok teh'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Masak beras merah dengan air lebih banyak supaya empuk.', 35],
      ['Olesi tempe dengan garam dan kecap. Kukus sampai matang.', 15],
      ['Iris timun. Sajikan semuanya bersama.'],
    ],
  },
  {
    id: 'rolade-tahu',
    n: 'Rolade tahu ayam kukus',
    w: ['siang', 'malam'],
    m: 40,
    c: ['telur'],
    why: 'Bisa dibuat banyak, lalu dihangatkan lagi dengan dikukus.',
    b: [
      ['tahu', 100, 'Tahu putih', '1 potong'],
      ['ayam', 60, 'Dada ayam cincang', '3 sendok makan'],
      ['telur', 28, 'Telur', '½ butir'],
      ['wortel', 30, 'Wortel parut', '3 sendok makan'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Hancurkan tahu. Campur dengan ayam cincang, telur, wortel, dan garam.'],
      ['Bentuk memanjang dan bungkus dengan daun pisang, atau taruh di wadah tahan panas.'],
      ['Kukus sampai padat dan bagian dalamnya matang.', 25],
      ['Tunggu hangat, lalu potong-potong. Sajikan dengan nasi.'],
    ],
  },
  {
    id: 'ayam-kecap',
    n: 'Ayam kecap rebus',
    w: ['siang', 'malam'],
    m: 35,
    why: 'Rasa ayam kecap tanpa ditumis minyak.',
    b: [
      ['ayam', 90, 'Dada ayam tanpa kulit', '1 potong'],
      ['wortel', 50, 'Wortel', '½ buah'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['kecap', 15, 'Kecap manis', '1 sendok makan'],
      ['nol', 0, 'Jahe', '2 iris tipis'],
      ['nol', 0, 'Air', '1 ½ gelas'],
    ],
    s: [
      ['Potong ayam dan wortel seukuran sekali suap.'],
      ['Rebus ayam dan jahe dalam air.', 10],
      ['Masukkan wortel dan kecap. Masak dengan api kecil sampai kuahnya tinggal sedikit.', 15],
      ['Singkirkan jahe. Sajikan dengan nasi.'],
    ],
  },
  {
    id: 'bening-jagung',
    n: 'Bening bayam jagung tahu',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Sayur rumahan yang manis dari jagung.',
    b: [
      ['bayam', 80, 'Bayam', '1 genggam besar'],
      ['jagung', 70, 'Jagung manis', '½ buah'],
      ['tahu', 100, 'Tahu putih', '1 potong'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Pipil jagung. Potong tahu kecil-kecil.'],
      ['Didihkan air, lalu masak jagung sampai empuk.', 10],
      ['Masukkan tahu.', 3],
      ['Masukkan bayam sebentar saja, lalu matikan api.', 2],
      ['Beri sejumput garam. Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'soto-ayam',
    n: 'Soto ayam kuah bening',
    w: ['siang', 'malam'],
    m: 35,
    c: ['telur'],
    why: 'Kuning dari kunyit, tanpa santan, sambal, dan jeruk nipis.',
    b: [
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['bihun', 30, 'Bihun kering', '½ keping'],
      ['telur', 28, 'Telur rebus', '½ butir'],
      ['sawiputih', 40, 'Sawi putih', '1 lembar'],
      ['beras', 30, 'Beras, dimasak jadi nasi', '3 sendok makan'],
      ['nol', 0, 'Kunyit bubuk', '½ sendok teh'],
      ['nol', 0, 'Jahe', '2 iris tipis'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Rebus ayam dan telur dengan kunyit dan jahe sampai matang.', 15],
      ['Angkat ayam dan telur. Suwir ayam, kupas telur, lalu belah dua.'],
      ['Rendam bihun di air panas sampai lemas. Iris sawi putih.', 5],
      ['Masak sawi di kuah sampai layu. Buang jahenya, lalu beri garam.', 3],
      ['Tata nasi, bihun, ayam, dan telur di mangkuk. Siram dengan kuah panas.'],
    ],
  },
  {
    id: 'kentang-ayam',
    n: 'Kentang kukus isi ayam',
    w: ['siang', 'malam'],
    m: 50,
    why: 'Pengganti nasi yang lembut dan mengenyangkan.',
    b: [
      ['kentang', 250, 'Kentang besar', '1 buah'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['brokoli', 40, 'Brokoli', '3 kuntum'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Cuci kentang dan tusuk-tusuk dengan garpu. Kukus sampai empuk.', 30],
      ['Sambil menunggu, rebus ayam sampai matang.', 15],
      ['Rebus brokoli sampai lunak, lalu cincang.', 5],
      ['Suwir ayam. Campur dengan brokoli dan sejumput garam.'],
      ['Belah kentang, lalu isi dengan ayam dan brokoli.'],
    ],
  },
  {
    id: 'labu-isi',
    n: 'Labu siam isi ayam',
    w: ['siang', 'malam'],
    m: 45,
    why: 'Labunya jadi mangkuk, isinya lembut dan gurih.',
    b: [
      ['labusiam', 200, 'Labu siam', '1 buah'],
      ['ayam', 70, 'Dada ayam cincang', '4 sendok makan'],
      ['wortel', 30, 'Wortel parut', '3 sendok makan'],
      ['beras', 50, 'Beras, dimasak jadi nasi', '¼ gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Belah labu siam, buang bijinya, lalu keruk sedikit tengahnya.'],
      ['Campur ayam cincang, wortel, dan garam. Isikan ke labu.'],
      ['Kukus sampai labu empuk dan ayam matang.', 30],
      ['Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'mi-ayam-sawi',
    n: 'Mi kuah ayam sawi',
    w: ['siang', 'malam'],
    m: 25,
    why: 'Pengganti mi instan, tanpa bumbu pedas dan minyak.',
    b: [
      ['mi', 60, 'Mi kering', '1 keping'],
      ['ayam', 70, 'Dada ayam tanpa kulit', '1 potong kecil'],
      ['sawi', 60, 'Sawi hijau', '1 genggam'],
      ['nol', 0, 'Air', '3 gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Rebus ayam sampai matang, lalu suwir. Simpan air rebusannya.', 15],
      ['Rebus mi di panci lain sampai lembut, lalu tiriskan.', 4],
      ['Masak sawi di air rebusan ayam sampai layu. Beri sejumput garam.', 2],
      ['Taruh mi dan ayam di mangkuk, lalu siram dengan kuahnya.'],
    ],
  },
  {
    id: 'buncis-tempe',
    n: 'Tumis air buncis tempe',
    w: ['siang', 'malam'],
    m: 20,
    why: 'Ditumis dengan air, jadi tidak berminyak.',
    b: [
      ['buncis', 100, 'Buncis', '12 batang'],
      ['tempe', 75, 'Tempe', '3 potong'],
      ['beras', 60, 'Beras, dimasak jadi nasi', '⅓ gelas'],
      ['kecap', 10, 'Kecap manis', '2 sendok teh'],
      ['nol', 0, 'Air', '½ gelas'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Iris buncis tipis. Potong tempe kecil-kecil.'],
      ['Panaskan setengah gelas air di wajan. Masak tempe sambil diaduk.', 5],
      ['Masukkan buncis, kecap, dan sejumput garam. Tutup wajan sampai buncis empuk.', 7],
      ['Sajikan hangat dengan nasi.'],
    ],
  },
  {
    id: 'singkong-kukus',
    n: 'Singkong kukus',
    w: ['camilan', 'sarapan'],
    m: 35,
    why: 'Camilan tradisional tanpa digoreng.',
    b: [
      ['singkong', 150, 'Singkong', '1 potong besar'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Kupas singkong sampai lapisan dalam kulitnya ikut terbuang. Cuci bersih, lalu potong-potong.'],
      ['Kukus sampai benar-benar empuk dan merekah.', 30],
      ['Beri sejumput garam. Makan selagi hangat.'],
    ],
  },
  {
    id: 'talas-kukus',
    n: 'Talas kukus',
    w: ['camilan', 'sarapan'],
    m: 35,
    why: 'Pulen, mengenyangkan, dan rasanya lembut.',
    b: [
      ['talas', 150, 'Talas', '1 potong besar'],
      ['nol', 0, 'Garam', 'sejumput'],
    ],
    s: [
      ['Pakai sarung tangan supaya tidak gatal. Kupas talas, cuci dengan air garam, lalu potong.'],
      ['Kukus sampai benar-benar empuk. Talas yang kurang matang bisa membuat mulut gatal.', 30],
      ['Sajikan hangat.'],
    ],
  },
  {
    id: 'labu-kukus',
    n: 'Labu kuning kukus',
    w: ['camilan', 'sarapan'],
    m: 20,
    why: 'Manis, lembut, dan rendah kalori.',
    b: [['labu', 200, 'Labu kuning', '1 potong besar']],
    s: [
      ['Cuci labu. Buang bijinya, lalu potong-potong.'],
      ['Kukus sampai mudah ditusuk garpu.', 15],
      ['Makan selagi hangat, tanpa perlu gula.'],
    ],
  },
  {
    id: 'apel-kukus',
    n: 'Apel kukus kayu manis',
    w: ['camilan'],
    m: 20,
    why: 'Lebih lembut di perut daripada apel mentah.',
    b: [
      ['apel', 150, 'Apel merah manis', '1 buah'],
      ['madu', 7, 'Madu', '1 sendok teh'],
      ['nol', 0, 'Kayu manis bubuk', 'sejumput'],
    ],
    s: [
      ['Kupas apel, buang bagian tengahnya, lalu potong-potong.'],
      ['Taruh di mangkuk tahan panas dan beri kayu manis. Kukus sampai empuk.', 12],
      ['Beri sedikit madu. Makan selagi hangat.'],
    ],
  },
  {
    id: 'pir',
    n: 'Pir potong',
    w: ['camilan'],
    m: 5,
    why: 'Buah manis yang berair dan tidak tajam asamnya.',
    b: [['pir', 180, 'Pir matang', '1 buah']],
    s: [['Cuci dan kupas pir. Buang bagian tengahnya.'], ['Potong seukuran sekali suap. Makan pelan-pelan.']],
  },
  {
    id: 'buah-naga',
    n: 'Buah naga potong',
    w: ['camilan'],
    m: 5,
    why: 'Banyak serat dan airnya, rasanya lembut.',
    b: [['naga', 200, 'Buah naga merah', '1 buah kecil']],
    s: [
      ['Belah buah naga, lalu lepaskan dari kulitnya.'],
      ['Potong seukuran sekali suap. Jangan kaget kalau besoknya BAK atau BAB agak merah, itu dari warna buahnya.'],
    ],
  },
  {
    id: 'puding-susu',
    n: 'Puding susu pisang',
    w: ['camilan'],
    m: 20,
    c: ['susu'],
    why: 'Lembut dan dingin sejuk, manisnya dari pisang.',
    b: [
      ['susu', 200, 'Susu rendah lemak', '1 gelas kecil'],
      ['pisang', 80, 'Pisang matang', '1 buah kecil'],
      ['agar', 2, 'Agar-agar bubuk', '½ sendok teh'],
      ['madu', 7, 'Madu', '1 sendok teh'],
    ],
    s: [
      ['Blender atau haluskan pisang bersama susu.'],
      ['Tuang ke panci dan masukkan agar-agar. Masak sambil diaduk sampai mendidih.', 6],
      ['Matikan api, aduk madu, lalu tuang ke mangkuk.'],
      ['Biarkan sampai mengeras, sekitar 1 jam. Makan sejuk, jangan terlalu dingin.'],
    ],
  },
  {
    id: 'yogurt-pisang',
    n: 'Yogurt pisang',
    w: ['camilan'],
    m: 5,
    c: ['susu'],
    why: 'Pilih yogurt tawar rendah lemak. Lewati kalau yogurt membuatmu perih.',
    b: [
      ['yogurt', 120, 'Yogurt tawar rendah lemak', '½ gelas'],
      ['pisang', 80, 'Pisang matang', '1 buah kecil'],
      ['madu', 7, 'Madu', '1 sendok teh'],
    ],
    s: [['Tuang yogurt ke mangkuk.'], ['Iris pisang di atasnya dan beri sedikit madu. Makan pelan-pelan.']],
  },
  {
    id: 'susu-kurma',
    n: 'Susu kurma hangat',
    w: ['camilan'],
    m: 10,
    c: ['susu'],
    why: 'Manis alami untuk mengganjal perut di antara jam makan.',
    b: [
      ['susu', 200, 'Susu rendah lemak', '1 gelas kecil'],
      ['kurma', 30, 'Kurma', '3 butir'],
    ],
    s: [
      ['Buang biji kurma, lalu potong kecil-kecil.'],
      ['Hangatkan susu dan kurma dengan api kecil. Jangan sampai mendidih.', 5],
      ['Haluskan kurma dengan sendok atau blender. Minum selagi hangat.'],
    ],
  },
];
export const R = [...DASAR, ...TAMBAHAN];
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

/** Bahan untuk saringan di layar Resep: [nama, kunci gizi yang termasuk]. Gambarnya di art.js. */
export const BAHAN = {
  ayam: ['Ayam', ['ayam']],
  ikan: [
    'Ikan',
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
      'teri',
    ],
  ],
  udang: ['Udang dan cumi', ['udang', 'cumi']],
  sapi: ['Daging sapi', ['sapi']],
  telur: ['Telur', ['telur', 'puyuh']],
  tahu: ['Tahu', ['tahu', 'sutra']],
  tempe: ['Tempe', ['tempe']],
  kacang: ['Kacang', ['kacanghijau', 'merahsegar', 'edamame']],
  wortel: ['Wortel', ['wortel']],
  kentang: ['Kentang', ['kentang']],
  bayam: ['Bayam dan kangkung', ['bayam', 'kangkung', 'kelor', 'katuk']],
  sawi: ['Sawi', ['sawi', 'sawiputih', 'caisin']],
  buncis: ['Buncis dan kapri', ['buncis', 'kacangpanjang', 'kapri']],
  labu: ['Labu kuning', ['labu', 'labumadu']],
  labusiam: ['Labu siam dan oyong', ['labusiam', 'labuair', 'oyong']],
  brokoli: ['Brokoli', ['brokoli', 'kembangkol']],
  jagung: ['Jagung', ['jagung', 'semi']],
  jamur: ['Jamur', ['jamur', 'merang', 'kuping']],
  lobak: ['Lobak dan bit', ['lobak', 'bit']],
  timun: ['Timun', ['timun']],
  umbi: ['Ubi dan singkong', ['ubi', 'ubikuning', 'ubiungu', 'singkong', 'talas', 'sukun']],
  nasi: ['Beras', ['beras', 'berasmerah', 'ketan', 'ketanhitam', 'sorgum', 'jali']],
  mi: ['Mi dan bihun', ['mi', 'bihun', 'makaroni', 'misoa', 'soun', 'spageti']],
  oat: ['Oatmeal', ['oat']],
  roti: ['Roti', ['roti', 'rotitawar', 'marie']],
  tepung: ['Tepung', ['terigu', 'tepungberas', 'sagu', 'mutiara', 'hunkwe']],
  pisang: ['Pisang', ['pisang', 'kepok', 'pisangraja']],
  buah: [
    'Buah lain',
    [
      'pepaya',
      'melon',
      'semangka',
      'apel',
      'pir',
      'naga',
      'kurma',
      'blewah',
      'sawo',
      'kesemek',
      'srikaya',
      'lengkeng',
      'bengkuang',
      'kelapaair',
    ],
  ],
  susu: ['Susu dan yogurt', ['susu', 'yogurt', 'susukedelai']],
};
/** Apakah resep memakai semua bahan yang dipilih. */
export const uses = (r, picks) => picks.every((k) => r.b.some((b) => BAHAN[k][1].includes(b[0])));
/** Resep yang waktunya paling lama segini (menit) disebut cepat. */
export const QUICK = 15;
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
