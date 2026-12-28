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
