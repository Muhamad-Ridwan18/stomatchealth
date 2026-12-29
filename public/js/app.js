import { BAHAN, DN, F, MEAL, MN, NUT, QUICK, R, SLOTS, cal, lvl, nut, uses } from './data.js';
import { FI, I, art, ic, piece } from './art.js';
import {
  S,
  ago,
  byId,
  counts,
  dk,
  foodName,
  hasLog,
  hm,
  limit,
  markable,
  nextMeal,
  now,
  p2,
  pastFoods,
  pick,
  plan,
  reload,
  replace,
  save,
  shown,
  suggest,
  suspects,
  today,
  week,
} from './store.js';
import * as reminder from './reminder.js';
import * as personal from './personal.js';
import * as backup from './backup.js';
import { report } from './report.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Nama yang dimakan, siap ditaruh di HTML. Kosong kalau tidak dicatat. */
/** Resep dari alamat layar: resep-<id> atau masak-<id>. */
const recipeAt = (h) => byId(h.match(/^(?:resep|masak)-(.+)$/)?.[1]);
const eaten = (e) => (e.food ? esc(e.food) : byId(e.menu)?.n);
let cat = 'semua', // saringan di Resep
  picks = [], // bahan yang dipilih di Resep
  words = '', // kata yang dicari di Resep
  many = 24, // jumlah kartu yang sudah tampil di Resep
  listY = 0, // posisi gulir Resep sebelum membuka satu resep
  sel = null, // tanggal yang dibuka di Catatan
  span = 28, // rentang laporan, dalam hari
  step = 0, // langkah di mode masak
  tick = null, // penghitung waktu masak
  ends = 0,
  cur = '', // layar yang sedang tampil
  home = 'resep', // layar asal sebelum membuka resep
  busy = false, // pengingat sedang dinyalakan
  installEvent = null; // tawaran pasang dari Android

/* ---------- layar ---------- */
function vToday() {
  const m = nextMeal(),
    k = markable(),
    mine = m && byId(plan()[m]),
    r = mine || pick(m || 'sarapan'),
    d = m ? S.t[m] - now() : 0,
    h = Math.floor(d / 60);
  const when = !m
    ? `Sampai besok, sarapan jam ${hm(S.t.sarapan)}`
    : `Jam ${hm(S.t[m])}, ` + (d > 0 ? `${h ? h + ' jam ' : ''}${d % 60 ? (d % 60) + ' menit ' : ''}lagi` : 'sudah waktunya');
  return `<section class="hero"><div class="brand">${S.me.name ? `${personal.greeting()}, ${esc(S.me.name)}` : 'Stomatchealth'}</div><h1>${m ? MEAL[m] : 'Makan hari ini selesai'}</h1><p class="when">${when}</p>
<button class="dish" data-go="resep-${r.id}">${art(r, 1)}<span class="cap"><span class="grow"><small>${mine ? 'Menu pilihanmu' : m ? 'Saran menu' : 'Saran untuk besok'}</small><b>${r.n}</b></span>${ic(I.go)}</span></button></section>
<div class="duo"><button data-a="eat" ${k ? '' : 'disabled'}>${ic(I.ok, 34)}${k ? 'Sudah makan' : 'Semua tercatat'}</button><button data-a="sick">${ic(I.sick, 34)}Lambung sakit</button></div>
${m ? `<div style="padding:4px 18px 0;text-align:center"><button class="link" style="margin:0" data-slot="${m}">Pilih menu lain</button></div>` : ''}
${sweet(m)}
<div class="remind" style="margin-top:${m ? 14 : 18}px"><button role="switch" aria-checked="${S.remind}" aria-busy="${busy}" data-a="remind">${ic(I.bell, 30)}<span class="grow">${busy ? 'Menyalakan pengingat…' : S.remind ? 'Pengingat makan aktif' : 'Ingatkan saya makan'}</span><span class="sw"></span></button></div>
${canInstall() ? `<div class="remind" style="margin-top:12px"><button data-a="install">${ic(I.phone, 30)}<span class="grow">Pasang di HP<br><span class="small mut">Bisa dibuka seperti aplikasi biasa</span></span><span class="mut">${ic(I.go, 22)}</span></button></div>` : ''}
<section class="sec"><div class="row"><h2>Jadwal hari ini</h2><button class="link" data-a="times">Ubah jam</button></div><div class="slots">${SLOTS.map(
    (s) => {
      const e = today().eat[s],
        n = e ? eaten(e) : byId(plan()[s])?.n;
      return `<button class="${e ? 'ok' : ''}" data-slot="${s}"><i>${e ? ic(I.ok, 20) : ''}</i><span class="grow">${MEAL[s]}<br><span class="small mut">${e ? n || 'Menu tidak dicatat' : n || 'Pilih mau makan apa'}</span></span><time class="mut">${hm(e ? e.t : S.t[s])}</time><span class="go">${ic(I.go)}</span></button>`;
    },
  ).join('')}</div>
<p class="small mut" style="padding-top:12px">${vLimit()}</p>
<button class="plain" style="margin-top:18px" data-a="me">Sapaan dan pesan manis</button></section>
<p class="foot">Catatanmu hanya tersimpan di HP ini. ${S.remind ? 'Pengingat butuh internet dan kadang bisa telat, jadi jangan dijadikan satu-satunya pengingat obat. ' : ''}Aplikasi ini tidak menggantikan saran dokter.</p>`;
}

/** Pesan manis untuk waktu makan ini. */
function sweet(m) {
  const msg = personal.message(dk(new Date()), m || 'malam');
  return msg
    ? `<figure class="sweet">${ic(I.heart, 24)}<blockquote>${esc(msg)}</blockquote>${S.me.from ? `<figcaption>${esc(S.me.from)}</figcaption>` : ''}</figure>`
    : '';
}
const inCat = (r) =>
  cat === 'semua' || r.w.includes(cat) || (cat === 'cepat' && r.m <= QUICK) || (cat === 'favorit' && S.fav.includes(r.id));
/** Semua kata yang dicari harus ada di nama resep atau bahannya. */
const said = (r) => {
  const t = `${r.n} ${r.b.map((b) => b[2]).join(' ')}`.toLowerCase();
  return words
    .toLowerCase()
    .split(/\s+/)
    .every((w) => t.includes(w));
};
const found = () => shown().filter((r) => inCat(r) && uses(r, picks) && said(r));
const PAGE = 24;
const card = (r) =>
  `<button class="card" data-go="resep-${r.id}">${art(r)}${S.fav.includes(r.id) ? `<span class="love">${ic(I.heart)}</span>` : ''}<span class="info"><b>${r.n}</b><span class="mut">${r.m} menit, protein ${lvl(nut(r)[1], 1)}</span></span></button>`;
/** Kartu ditampilkan bertahap supaya daftar panjang tetap ringan di HP. */
function vCards() {
  const l = found();
  return `<p class="count mut" role="status">${l.length ? `${l.length} resep` : 'Belum ada resep yang cocok. Coba kata lain atau kurangi pilihannya.'}</p>
${l.slice(0, many).map(card).join('')}
${l.length > many ? '<button class="plain more" data-a="more">Tampilkan lebih banyak</button>' : ''}`;
}
const near = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && more(), { rootMargin: '600px' });
function watchEnd() {
  near.disconnect();
  const b = $('.more');
  if (b) near.observe(b);
}
function more() {
  const b = $('.more'),
    l = found();
  if (!b) return;
  b.insertAdjacentHTML(
    'beforebegin',
    l
      .slice(many, many + PAGE)
      .map(card)
      .join(''),
  );
  many += PAGE;
  if (many >= l.length) b.remove();
  watchEnd();
}
/** Perbarui hasil saja, supaya kotak cari tidak kehilangan fokus saat mengetik. */
function refind() {
  many = PAGE;
  $('#hasil').innerHTML = vCards();
  watchEnd();
}
function vList() {
  if (cat === 'favorit' && !S.fav.length) cat = 'semua';
  return `<header class="head"><h1>Resep ramah lambung</h1><p style="margin-top:6px">Semua tanpa cabai, santan, gorengan, tomat, dan jeruk.</p></header>
<label class="find">${ic(I.find, 24)}<input id="cari" type="search" enterkeyhint="search" autocomplete="off" placeholder="Cari resep atau bahan" aria-label="Cari resep atau bahan" value="${esc(words)}"></label>
<div class="chips" role="group" aria-label="Saring resep">${[['semua', 'Semua'], ...(S.fav.length ? [['favorit', 'Favorit']] : []), ['cepat', 'Cepat'], ...Object.entries(MEAL)].map(([k, n]) => `<button aria-pressed="${cat === k}" data-cat="${k}">${n}</button>`).join('')}</div>
<div class="by"><button data-a="bahan" aria-pressed="${picks.length > 0}">${ic(I.bowl, 24)}Pilih bahan</button>${picks.map((k) => `<button class="on" data-unpick="${k}" aria-label="Hapus ${BAHAN[k][0]}">${piece(k)}${BAHAN[k][0]}${ic(I.x, 18)}</button>`).join('')}</div>
<div id="hasil">${vCards()}</div>
${S.hide.length ? `<p class="foot" style="padding-top:0">Resep yang mengandung ${S.hide.map((h) => F[h].toLowerCase()).join(' dan ')} sedang disembunyikan. Bisa diubah di Catatan.</p>` : ''}`;
}

/** Pilih bahan dengan mengetuk gambar. Bahan yang tidak punya resep bersama pilihan tadi diredupkan. */
function ingredients() {
  const pool = shown().filter((r) => inCat(r) && said(r));
  const draw = () => {
    const y = D.open ? D.scrollTop : 0,
      n = found().length;
    sheet(`<div><h2 id="dlgt" tabindex="-1" autofocus>Mau masak pakai apa?</h2><p class="mut">Ketuk bahan yang kamu punya. Boleh lebih dari satu.</p></div>
<div class="foods parts">${Object.entries(BAHAN)
      .map(([k, [name]]) => {
        const on = picks.includes(k),
          dead = !on && !pool.some((r) => uses(r, [...picks, k]));
        return `<button data-k="${k}" aria-pressed="${on}" ${dead ? 'disabled' : ''}>${piece(k)}${name}</button>`;
      })
      .join('')}</div>
<div class="done"><button class="main" data-a="close">${picks.length ? `Lihat ${n} resep` : 'Tutup'}</button>${picks.length ? '<button class="mut" data-a="clear">Hapus pilihan</button>' : ''}</div>`);
    D.scrollTop = y;
  };
  draw();
  D.onclick = (ev) => {
    const b = ev.target.closest('button'),
      k = b?.dataset.k;
    if (k) {
      picks = picks.includes(k) ? picks.filter((x) => x !== k) : [...picks, k];
      many = PAGE;
      draw();
      D.querySelector(`[data-k=${k}]`).focus({ preventScroll: true });
    } else if (b?.dataset.a === 'clear') {
      picks = [];
      draw();
    } else if (b || ev.target === D) {
      $('#main').scrollTop = 0;
      D.close();
    }
  };
}

const fmt = (v, i) => (v < 10 && i ? v.toFixed(1).replace('.', ',') : Math.round(v).toLocaleString('id')) + ' ' + NUT[i][1];
const slotOf = (r) => SLOTS.find((m) => plan()[m] === r.id && !today().eat[m]);
function vRecipe(r) {
  const t = nut(r),
    pl = slotOf(r);
  return `<header class="head" style="padding-bottom:0"><div class="row"><button class="back" data-a="back">${ic(I.back)}Kembali</button><span class="grow"></span><button class="fav" data-a="fav" aria-pressed="${S.fav.includes(r.id)}">${ic(I.heart)}Favorit</button></div><h1 style="margin-top:4px">${r.n}</h1><p>${r.m} menit, untuk 1 orang${pl ? `. Pilihanmu untuk ${MEAL[pl].toLowerCase()}.` : ''}</p><div class="dish" style="margin-top:4px">${art(r, 1)}</div></header>
<div class="pad"><p>${r.why}</p></div>
<section style="padding:0 18px"><ul class="giz"><li>Kalori<b>${cal(t[0])}</b></li><li>Protein<b>${lvl(t[1], 1)}</b></li><li>Lemak<b>${lvl(t[2], 2)}</b></li><li>Serat<b>${lvl(t[4], 4)}</b></li><li>Vitamin A<b>${lvl(t[5], 5)}</b></li><li>Vitamin C<b>${lvl(t[6], 6)}</b></li></ul>
<details id="gizi"><summary>Lihat angka lengkap</summary><ul class="kv">${t.map((v, i) => `<li>${NUT[i][0]}<b>${fmt(v, i)}</b></li>`).join('')}</ul><p class="small mut" style="padding-bottom:12px">Perkiraan untuk 1 porsi, dihitung dari bahan mentah dengan Data Komposisi Pangan Indonesia (panganku.org). Vitamin C berkurang saat dimasak.</p></details></section>
<section class="pad"><h2>Bahan</h2><ul class="kv" style="margin-top:6px">${r.b.map((b) => `<li>${b[2]}<b>${b[3]}</b></li>`).join('')}</ul></section>
<section class="pad" style="padding-top:4px"><h2>Cara membuat</h2><ol class="how">${r.s.map((x) => `<li><span>${x[0]}${x[1] ? `<br><span class="small mut">Sekitar ${x[1]} menit</span>` : ''}</span></li>`).join('')}</ol></section>`;
}

function vCook(r) {
  const n = r.s.length,
    done = step >= n,
    s = r.s[step];
  return `<div class="cook"><div class="row"><button class="back" data-go="resep-${r.id}">${ic(I.back)}Tutup</button><span class="grow" style="text-align:right;font-weight:700">${done ? 'Selesai' : `Langkah ${step + 1} dari ${n}`}</span></div><div class="prog">${r.s.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>
<div class="mid">${done ? `<div style="margin:0 -18px">${art(r, 1)}</div><p class="big">Selamat makan! Kunyah pelan-pelan, dan jangan langsung berbaring.</p>` : `<p class="big">${s[0]}</p>${s[1] ? `<button class="timer" data-a="timer">${ic(I.clock, 28)}<span id="tm">Hitung ${s[1]} menit</span></button>` : ''}`}</div>
<div class="two"><button data-a="prev" ${step ? '' : 'style="visibility:hidden"'}>Kembali</button>${done ? `<button class="main" data-a="ate">Sudah makan</button>` : `<button class="main" data-a="next">${step === n - 1 ? 'Selesai' : 'Lanjut'}</button>`}</div></div>`;
}

/** Ringkasan 7 hari terakhir dibanding 7 hari sebelumnya. */
function vWeek() {
  const a = week(),
    b = week(7);
  if (!a.good && !a.bad) return '';
  const diff = b.good + b.bad >= 4 ? a.bad - b.bad : null;
  const note =
    a.bad >= 3
      ? 'Minggu ini cukup sering kambuh. Sebaiknya periksa ke dokter, dan tunjukkan catatan ini.'
      : diff === null
        ? a.bad
          ? 'Istirahat cukup dan makan teratur, ya.'
          : 'Belum ada kambuh. Pertahankan, ya!'
        : diff < 0
          ? `Lebih baik dari minggu sebelumnya, yang kambuh ${b.bad} hari.`
          : diff > 0
            ? `Minggu sebelumnya kambuh ${b.bad} hari. Coba lebih teratur makannya, ya.`
            : a.bad
              ? 'Sama seperti minggu sebelumnya.'
              : 'Dua minggu tanpa kambuh. Hebat!';
  return `<section class="pad" style="padding-bottom:0"><h2>${S.me.name ? `Minggu ${esc(S.me.name)}` : 'Ringkasan minggu ini'}</h2><p class="small mut">7 hari terakhir</p>
<ul class="giz" style="margin-top:10px"><li>Hari baik<b>${a.good}</b></li><li>Hari kambuh<b>${a.bad}</b></li><li>Makan tercatat<b>${a.meals}</b></li></ul><p style="margin-top:10px">${note}</p></section>`;
}
function vLog() {
  const d = new Date(),
    off = (d.getDay() + 6) % 7,
    days = [];
  for (let i = 28 + off; i >= off - 6; i--) days.push(ago(i));
  sel ??= dk(d);
  const st = (k) => {
    const e = S.log[k];
    return !e ? '' : e.sick.length ? 'bad' : Object.keys(e.eat).length ? 'good' : '';
  };
  let g = 0,
    b = 0;
  for (let i = 0; i < 28; i++) {
    const x = st(dk(ago(i)));
    x === 'bad' ? b++ : x === 'good' && g++;
  }
  const sus = suspects().filter(eaten).slice(0, 5),
    c = counts(),
    q = c.find(([f, n]) => n >= 3 && !S.hide.includes(f) && !(S.no[f] >= n)),
    e = S.log[sel],
    sd = new Date(sel + 'T12:00');
  const hit = q ? shown().filter((r) => r.c?.includes(q[0])).length : 0,
    nm = q && F[q[0]];
  return `<header class="head">${hasLog() ? `<h1>${g} hari baik,<br>${b} hari kambuh</h1><p style="margin-top:6px">Dalam 4 minggu terakhir</p>` : '<h1>Belum ada catatan</h1><p style="margin-top:6px">Tekan “Sudah makan” atau “Lambung sakit” di Hari Ini, nanti muncul di sini.</p>'}</header>
${vWeek()}
<section class="pad"><div class="cal">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<span>${DN[i]}</span>`).join('')}${days
    .map((x, i) => {
      const k = dk(x),
        s = st(k),
        f = k > dk(d);
      return `<button class="${s}${k === sel ? ' sel' : ''}" ${f ? 'disabled' : ''} data-day="${k}" aria-label="${x.getDate()} ${MN[x.getMonth()]}${s === 'bad' ? ', kambuh' : s === 'good' ? ', baik' : ''}">${x.getDate()}${s === 'bad' ? '<small>sakit</small>' : i === 0 || x.getDate() === 1 ? `<small>${MN[x.getMonth()]}</small>` : ''}</button>`;
    })
    .join('')}</div>
<div class="day"><h3>${sel === dk(d) ? 'Hari ini' : `${DN[sd.getDay()]}, ${sd.getDate()} ${MN[sd.getMonth()]}`}</h3>${e?.sick.map((s, i) => `<div class="row"><span class="grow">Lambung sakit jam ${hm(s.t)}${s.f.length ? `<br><span class="mut">${s.f.map((f) => F[f]).join(', ')}</span>` : ''}</span><button class="link" data-del="${i}">Hapus</button></div>`).join('') || ''}${
    e && Object.keys(e.eat).length
      ? `<ul class="kv">${SLOTS.filter((m) => e.eat[m])
          .map(
            (m) =>
              `<li><span>${MEAL[m]}<br><span class="small mut">${eaten(e.eat[m]) || 'Menu tidak dicatat'}</span></span><b>${hm(e.eat[m].t)}</b></li>`,
          )
          .join('')}</ul>`
      : '<p class="mut">Belum ada catatan makan</p>'
  }</div></section>
${q ? `<div class="ask"><h2>${nm} sering muncul sebelum kambuh</h2><p style="margin-top:6px">${hit ? `Sembunyikan ${hit} resep yang ada ${nm.toLowerCase()}nya?` : 'Tandai sebagai pemicu kamu? Resep di sini memang sudah tanpa itu.'} Ini baru dugaan, belum tentu penyebabnya.</p><div class="two"><button data-no="${q[0]}" data-n="${q[1]}">Tidak</button><button class="main" data-yes="${q[0]}">Ya</button></div></div>` : ''}
${c.length ? `<section class="sec"><h2>Yang dicatat saat kambuh</h2><ul class="sus" style="margin-top:6px">${c.map(([f, n]) => `<li><div class="row"><span class="grow">${F[f]}</span><b>${n} kali</b></div><div class="t"><i style="width:${(n / c[0][1]) * 100}%"></i></div></li>`).join('')}</ul></section>` : ''}
${sus.length ? `<section class="sec"><h2>Sering dimakan sebelum kambuh</h2><ul class="kv" style="margin-top:6px">${sus.map((x) => `<li><span>${eaten(x)}</span><b>${x.sick} dari ${x.n} kali</b></li>`).join('')}</ul><p class="small mut" style="padding-top:6px">Dihitung kalau lambung sakit dalam 4 jam setelah makan. Ini baru dugaan, belum tentu penyebabnya.</p></section>` : ''}
${S.hide.length ? `<section class="sec"><h2>Pemicu saya</h2>${S.hide.map((f) => `<div class="row"><span class="grow">${F[f]}</span><button class="link" data-un="${f}">Batalkan</button></div>`).join('')}</section>` : ''}
${vKeep()}
<div class="foot"><p>Catatan ini hanya ada di HP ini dan tidak dikirim ke mana pun.</p>${hasLog() ? '<button class="plain" style="margin-top:10px;color:var(--ink);font-size:17px" data-a="reset">Hapus semua catatan</button>' : ''}</div>`;
}

/** Batas makan malam ini, dihitung dari jam tidur. */
function vLimit() {
  const l = limit(),
    late = S.bed < 1200 ? now() < S.bed || now() >= l : now() >= l;
  return late
    ? `Sudah lewat batas makan jam ${hm(l)}. Kalau lapar, pilih yang ringan dan sedikit, lalu tunggu 3 jam sebelum berbaring.`
    : `Batas makan malam ini jam ${hm(l)}, yaitu 3 jam sebelum tidur jam ${hm(S.bed)}.`;
}

/* ---------- laporan untuk dokter dan cadangan ---------- */
const SPAN = { 14: '2 minggu', 28: '4 minggu', 91: '3 bulan' };
const long = (k) => {
  const d = new Date(k + 'T12:00');
  return `${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()}`;
};
const apart = (n) => (n < 60 ? `${n} menit` : `${Math.floor(n / 60)} jam${n % 60 ? ` ${n % 60} menit` : ''}`);
const lines = (l) => `<ul class="kv">${l.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>`;
function vReport() {
  const x = report(S.log, span, S.bed),
    part = (title, html) => `<section class="sec"><h2>${title}</h2>${html}</section>`;
  return `<header class="head"><button class="link back" data-go="catatan">${ic(I.back)}Catatan</button><h1>Laporan untuk dokter</h1><p style="margin-top:6px">${long(x.from)} sampai ${long(x.to)}</p></header>
<div class="chips" role="group" aria-label="Rentang laporan">${Object.entries(SPAN)
    .map(([k, n]) => `<button aria-pressed="${+k === span}" data-span="${k}">${n}</button>`)
    .join('')}</div>
${
  x.good + x.bad
    ? `<div class="paper">
<p class="blank">Nama<i></i></p>
${part(
  'Ringkasan',
  lines([
    ['Hari dengan keluhan lambung', x.bad],
    ['Jumlah keluhan yang dicatat', x.events],
    ['Hari tercatat tanpa keluhan', x.good],
    ['Hari tanpa catatan apa pun', x.empty],
    ...(x.dinners
      ? [[`Makan malam kurang dari 3 jam sebelum tidur (tidur jam ${hm(S.bed)})`, `${x.late} dari ${x.dinners} kali`]]
      : []),
  ]),
)}
${x.parts.length ? part('Waktu keluhan muncul', lines(x.parts.map(([n, c]) => [n, `${c} kali`]))) : ''}
${x.triggers.length ? part('Yang ditandai saat keluhan muncul', lines(x.triggers.map(([f, c]) => [F[f], `${c} kali`]))) : ''}
${x.foods.filter(eaten).length ? part('Makanan yang berulang disusul keluhan dalam 4 jam', lines(x.foods.filter(eaten).map((f) => [eaten(f), `${f.sick} dari ${f.n} kali`]))) : ''}
${
  x.rows.length
    ? part(
        'Rincian tiap keluhan',
        `<ul class="rows">${x.rows
          .map(
            (r) =>
              `<li><b>${long(r.day)}, jam ${hm(r.t)}</b>${r.f.length ? `<br>Ditandai: ${r.f.map((f) => F[f]).join(', ')}` : ''}<br><span class="mut">${r.before.length ? r.before.map((e) => `${eaten(e) || `${MEAL[e.slot]}, menu tidak dicatat`} (${e.gap ? `${apart(e.gap)} sebelumnya` : 'bersamaan'})`).join('; ') : 'Tidak ada catatan makan dalam 4 jam sebelumnya'}</span></li>`,
          )
          .join('')}</ul>`,
      )
    : ''
}
<div class="only-print"><p class="blank">Obat yang sedang diminum<i></i></p><p class="blank">Yang ingin ditanyakan<i></i></p></div>
<p class="foot">Dibuat dari catatan sendiri di aplikasi Stomatchealth. Ini bukan diagnosis, dan urutan kejadian belum tentu berarti penyebab.</p></div>
<div class="acts"><button class="main" data-a="print">Cetak atau simpan PDF</button><button class="plain" data-a="send">Kirim sebagai teks</button></div>`
    : '<p class="pad">Belum ada catatan di rentang ini. Catat makan dan keluhan dulu di Hari Ini, nanti laporannya terisi sendiri.</p>'
}`;
}
/** Isi laporan sebagai teks biasa, diambil dari layar supaya tidak pernah berbeda. */
function reportText() {
  const flat = (e, gap = ' ') => e.innerText.trim().replace(/\s*\n\s*/g, gap);
  const out = ['Laporan lambung', flat($('.head p')), ''];
  for (const s of document.querySelectorAll('.paper .sec')) {
    out.push(flat(s.querySelector('h2')).toUpperCase());
    for (const li of s.querySelectorAll('li')) {
      const [a, b] = li.children;
      out.push('- ' + (li.closest('.kv') ? `${flat(a)}: ${flat(b)}` : flat(li, '. ')));
    }
    out.push('');
  }
  return [...out, flat($('.paper .foot'))].join('\n');
}
async function sendReport() {
  const text = reportText();
  if (navigator.share) {
    try {
      return await navigator.share({ title: 'Laporan lambung', text });
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    toast('Laporan disalin, tinggal ditempel');
  } catch {
    toast('Laporan belum bisa dikirim. Coba tombol cetak, ya.');
  }
}
const monthOld = () => hasLog() && Object.keys(S.log).length >= 14 && (!S.saved || S.saved < dk(ago(30)));
const vKeep = () => `<section class="sec"><h2>Simpan dan tunjukkan</h2>
${hasLog() ? `<button class="plain" data-go="laporan">Laporan untuk dokter</button><button class="plain" data-a="backup">Simpan cadangan</button>` : ''}
<button class="plain" data-a="restore">Pulihkan dari cadangan</button>
<p class="small mut">${S.saved ? `Cadangan terakhir ${long(S.saved)}.` : 'Cadangan berguna kalau ganti HP.'}${monthOld() ? ' Sebaiknya simpan yang baru.' : ''}</p></section>`;

const backupFile = () => new File([backup.pack(S)], `stomatchealth-${dk(new Date())}.txt`, { type: 'text/plain' });
function backupSheet() {
  const file = backupFile(),
    share = !!navigator.canShare?.({ files: [file] }),
    done = () => {
      S.saved = dk(new Date());
      D.close();
    };
  sheet(`<div><h2 id="dlgt">Simpan cadangan</h2><p class="mut">Semua catatan, favorit, dan pesan manis disimpan ke satu berkas. Di HP baru, pilih “Pulihkan dari cadangan”.</p></div>
<p class="warn">Berkasnya berisi catatan kesehatanmu dan tidak dikunci. Simpan di tempat yang hanya kamu yang bisa buka.</p>
${share ? '<button class="main" data-a="share">Kirim atau simpan berkas</button>' : ''}
${share && reminder.isIos ? '' : `<button class="${share ? 'plain' : 'main'}" data-a="down">Unduh ke perangkat ini</button>`}
<button class="mut" data-a="close">Tidak jadi</button>`);
  D.onclick = async (ev) => {
    const a = ev.target.closest('button')?.dataset.a;
    if (a === 'share') {
      try {
        await navigator.share({ files: [file] });
        done();
        toast('Cadangan sudah dibuat');
      } catch (e) {
        if (e.name !== 'AbortError') toast('Belum berhasil. Coba lagi, ya.');
      }
    } else if (a === 'down') {
      const url = URL.createObjectURL(file),
        l = Object.assign(document.createElement('a'), { href: url, download: file.name });
      l.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      done();
      toast('Cadangan ada di folder Unduhan');
    } else if (a || ev.target === D) D.close();
  };
}
function restoreSheet(wrong) {
  sheet(`<div><h2 id="dlgt">Pulihkan dari cadangan</h2><p class="mut">Pilih berkas yang namanya diawali “stomatchealth”.</p></div>
${wrong ? '<p class="warn" role="alert">Berkas itu bukan cadangan Stomatchealth, atau isinya rusak. Coba pilih yang lain.</p>' : ''}
<label class="pickfile">Pilih berkas<input type="file" accept=".txt,.json,text/plain,application/json"></label>
<button class="mut" data-a="close">Tidak jadi</button>`);
  D.querySelector('input').onchange = async (ev) => {
    const [f] = ev.target.files;
    if (!f) return;
    const b = f.size <= backup.MAX_BYTES ? backup.unpack(await f.text().catch(() => '')) : null;
    if (b) confirmRestore(b);
    else restoreSheet(true);
  };
  D.onclick = (ev) => (ev.target === D || ev.target.closest('[data-a]')) && D.close();
}
function confirmRestore(b) {
  const days = Object.keys(b.log).sort();
  sheet(`<div><h2 id="dlgt">Pulihkan cadangan ini?</h2><p class="mut">${days.length ? `Berisi ${days.length} hari catatan, dari ${long(days[0])} sampai ${long(days.at(-1))}.` : 'Tidak ada catatan harian di dalamnya, hanya pengaturan dan favorit.'}${b.at ? ` Disimpan ${long(dk(b.at))}.` : ''}</p></div>
${hasLog() ? '<p>Digabung dengan catatan di HP ini. Yang sudah ada di sini tidak ditimpa.</p>' : ''}
<button class="main" data-a="yes">Pulihkan</button><button class="mut" data-a="close">Tidak jadi</button>`);
  D.onclick = (ev) => {
    const a = ev.target.closest('button')?.dataset.a;
    if (a === 'yes') {
      const old = structuredClone(S);
      replace(backup.merge(S, b));
      personal.mirror();
      toast(
        S.remind ? 'Catatan sudah dipulihkan' : 'Catatan sudah dipulihkan. Pengingat perlu dinyalakan lagi di HP ini.',
        () => {
          replace(old);
          personal.mirror();
        },
      );
    }
    if (a || ev.target === D) D.close();
  };
}

/* ---------- alur ---------- */
const TABS = [
  ['hari-ini', 'Hari Ini', 'home'],
  ['resep', 'Resep', 'bowl'],
  ['catatan', 'Catatan', 'cal'],
];
function render(top) {
  const h = location.hash.slice(1) || 'hari-ini',
    r = recipeAt(h),
    ck = r && h.startsWith('masak-');
  const M = $('#main'),
    y = M.scrollTop;
  if (!ck || h !== cur) {
    clearInterval(tick);
    tick = null;
    ends = 0;
  }
  if (ck && h !== cur) step = 0;
  if (h !== cur && h === 'catatan') sel = null;
  if (r && cur && !recipeAt(cur)) home = cur;
  keepAwake(!!ck);
  if (cur === 'resep' && h !== cur) listY = y;
  const back = h === 'resep' && recipeAt(cur);
  M.innerHTML = ck
    ? vCook(r)
    : r
      ? vRecipe(r)
      : h === 'resep'
        ? vList()
        : h === 'catatan'
          ? vLog()
          : h === 'laporan'
            ? vReport()
            : vToday();
  $('.bar')?.remove();
  if (r && !ck)
    M.insertAdjacentHTML(
      'afterend',
      `<div class="bar"><button class="plain" data-a="ate">Sudah makan</button><button class="main" data-go="masak-${r.id}">Mulai masak</button></div>`,
    );
  $('#nav').hidden = !!r;
  const t = r || h === 'resep' ? 'resep' : h === 'catatan' || h === 'laporan' ? 'catatan' : 'hari-ini';
  $('#nav').innerHTML = TABS.map(
    ([k, n, i]) => `<button data-go="${k}" ${k === t ? 'aria-current="page"' : ''}>${ic(I[i])}${n}</button>`,
  ).join('');
  M.scrollTop = back ? listY : top || h !== cur ? 0 : y;
  watchEnd();
  cur = h;
}
function upd() {
  if (!save()) toast('Catatan tidak bisa disimpan. Penyimpanan HP mungkin penuh.');
  reminder.sync();
  render();
}
let tt;
function toast(msg, undo) {
  const T = $('#toast');
  T.innerHTML = `<div class="row"><span class="grow" style="padding:8px 0">${msg}</span>${undo ? '<button>Batal</button>' : ''}</div>`;
  T.hidden = false;
  if (undo)
    T.querySelector('button').onclick = () => {
      T.hidden = true;
      undo();
      upd();
    };
  clearTimeout(tt);
  tt = setTimeout(() => (T.hidden = true), 6000);
}
function eat(m, menu) {
  if (!m) return toast('Semua jadwal hari ini sudah tercatat');
  const e = today();
  e.eat[m] = { t: now(), menu };
  upd();
  toast(`${MEAL[m]} tercatat`, () => {
    delete e.eat[m];
  });
}
const D = $('#dlg');
function sheet(html) {
  D.innerHTML = `<div class="sheet">${html}</div>`;
  if (!D.open) D.showModal();
  D.scrollTop = 0;
}
function sick() {
  const e = today(),
    s = { t: now(), f: [] };
  e.sick.push(s);
  upd();
  sheet(`<div><h2 id="dlgt">Sudah dicatat. Istirahat dulu, ya.</h2><p class="mut">Duduk tegak dan jangan berbaring dulu.</p></div>
<p class="warn"><b>Segera ke IGD atau telepon 119</b> kalau ada nyeri dada, sesak napas, muntah darah, atau BAB hitam.</p>
<div><h3>Tadi makan apa?</h3><p class="small mut">Boleh dilewati.</p></div>
<div class="foods">${Object.entries(F)
    .map(
      ([k, n]) =>
        `<button aria-pressed="false" data-f="${k}"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">${FI[k]}</svg>${n}</button>`,
    )
    .join('')}</div>
<button class="main" data-a="close">Selesai</button><button data-a="undo" class="mut">Salah tekan, batalkan</button>`);
  D.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (ev.target === D) return D.close();
    if (!b) return;
    const f = b.dataset.f;
    if (f) {
      s.f = s.f.includes(f) ? s.f.filter((x) => x !== f) : [...s.f, f];
      b.setAttribute('aria-pressed', s.f.includes(f));
      save();
    } else {
      if (b.dataset.a === 'undo') e.sick.splice(e.sick.indexOf(s), 1);
      D.close();
    }
  };
}
const FEW = 8;
function choose(m, just, all) {
  const e = today(),
    done = e.eat[m],
    now_ = done ? done.menu : plan()[m],
    nm = MEAL[m].toLowerCase(),
    menus = suggest(m),
    list = all ? menus : [...new Set([...menus.filter((r) => r.id === now_), ...menus])].slice(0, FEW);
  sheet(`<div><h2 id="dlgt">${just ? `${MEAL[m]} tercatat. Tadi makan apa?` : done ? `${MEAL[m]} sudah tercatat` : `Mau ${m === 'siang' || m === 'malam' ? nm : nm === 'camilan' ? 'ngemil' : nm} apa?`}</h2><p class="mut">${just ? 'Boleh dilewati.' : done ? 'Ketuk menu kalau mau menggantinya.' : 'Ketuk satu menu untuk melihat cara membuatnya.'}</p></div>
<button class="plain" data-a="other">${ic(I.pen, 22)}${done ? 'Tulis makanan lain' : 'Sudah makan yang lain? Tulis di sini'}</button>
<div class="menu">${list
    .map(
      (r) =>
        `<button aria-pressed="${r.id === now_}" data-pick="${r.id}">${art(r)}<span class="grow"><b>${r.n}</b><br><span class="small mut">${r.m} menit${S.fav.includes(r.id) ? ', favorit' : ''}</span></span>${done ? '' : `<span class="go">${ic(I.go)}</span>`}</button>`,
    )
    .join('')}</div>
${list.length < menus.length ? `<button class="plain" data-a="all">Lihat semua ${menus.length} menu</button>` : ''}
${done ? `<button class="main" data-a="close">${just ? 'Lewati' : 'Tutup'}</button><button class="mut" data-a="undo">${just ? 'Salah tekan, batalkan' : 'Batalkan catatan ini'}</button>` : ''}`);
  D.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (ev.target === D) return D.close();
    if (!b) return;
    const id = b.dataset.pick,
      a = b.dataset.a;
    if (id && done) {
      done.menu = id;
      delete done.food;
      toast(`${MEAL[m]}: ${byId(id).n}`);
    } else if (id) {
      plan()[m] = id;
      save();
      location.hash = 'resep-' + id;
    } else if (a === 'undo') delete e.eat[m];
    else if (a === 'other') return writeFood(m);
    else if (a === 'all') {
      const y = D.scrollTop;
      choose(m, just, true);
      D.scrollTop = y;
      return;
    }
    D.close();
  };
}
/** Makanan di luar menu. Menulis hanya sekali, setelah itu tinggal diketuk. */
function writeFood(m) {
  const e = today(),
    done = e.eat[m],
    past = pastFoods();
  sheet(`<div><h2 id="dlgt">Makan apa tadi?</h2><p class="mut">Untuk ${MEAL[m].toLowerCase()}.</p></div>
${past.length ? `<div class="past">${past.map((f) => `<button data-food="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}
<form class="write"><input aria-labelledby="dlgt" maxlength="60" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" placeholder="${past.length ? 'Atau tulis yang baru' : 'Misalnya: nasi uduk'}" value="${esc(done?.food ?? '')}"><button class="main">Simpan</button></form>
<button class="mut" type="button" data-a="close">Tidak jadi</button>`);
  const input = D.querySelector('input');
  if (!past.length) input.focus();
  const put = (text) => {
    const food = foodName(text);
    if (!food) return input.focus();
    if (done) {
      done.food = food;
      delete done.menu;
    } else e.eat[m] = { t: now(), food };
    toast(`${MEAL[m]}: ${esc(food)}`, done ? null : () => delete e.eat[m]);
    D.close();
  };
  D.querySelector('form').onsubmit = (ev) => {
    ev.preventDefault();
    put(input.value);
  };
  D.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (b?.dataset.food) put(b.dataset.food);
    else if (ev.target === D || b?.dataset.a) D.close();
  };
}
function times() {
  const draw = () =>
    sheet(
      `<h2 id="dlgt">Ubah jam</h2><div>${SLOTS.map((m) => `<div class="stepper"><span>${MEAL[m]}</span><button data-m="${m}" data-d="-15" aria-label="${MEAL[m]} lebih awal">−</button><b>${hm(S.t[m])}</b><button data-m="${m}" data-d="15" aria-label="${MEAL[m]} lebih lambat">+</button></div>`).join('')}<div class="stepper"><span>Tidur</span><button data-m="tidur" data-d="-15" aria-label="Tidur lebih awal">−</button><b>${hm(S.bed)}</b><button data-m="tidur" data-d="15" aria-label="Tidur lebih lambat">+</button></div></div>
<p class="${S.t.malam > limit() ? 'warn' : 'mut'}">${S.t.malam > limit() ? `Makan malam terlalu dekat dengan tidur. Sebaiknya paling lambat jam ${hm(limit())}.` : `Batas makan jam ${hm(limit())}, yaitu 3 jam sebelum tidur.`}</p>
<div class="remind" style="margin:0"><button role="switch" aria-checked="${S.night}" data-m="batas"><span class="grow">Ingatkan batas makan<br><span class="small mut">${S.remind ? 'Satu notifikasi tiap malam' : 'Berlaku setelah pengingat makan dinyalakan'}</span></span><span class="sw"></span></button></div><button class="main" data-a="close">Selesai</button>`,
    );
  draw();
  D.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (ev.target === D || b?.dataset.a) return D.close();
    if (!b) return;
    const { m, d } = b.dataset;
    if (m === 'batas') {
      S.night = !S.night;
      save();
      draw();
      return D.querySelector('[data-m=batas]').focus();
    }
    if (m === 'tidur') {
      const v = (S.bed + +d + 1440) % 1440;
      if (v >= 1200 || v <= 120) {
        S.bed = v;
        save();
        draw();
        D.querySelector(`[data-m=tidur][data-d="${d}"]`).focus();
      }
      return;
    }
    const i = SLOTS.indexOf(m),
      v = S.t[m] + +d,
      lo = i ? S.t[SLOTS[i - 1]] + 30 : 240,
      hi = i < 3 ? S.t[SLOTS[i + 1]] - 30 : 1410;
    if (v >= lo && v <= hi) {
      S.t[m] = v;
      save();
      draw();
      D.querySelector(`[data-m=${m}][data-d="${d}"]`).focus();
    }
  };
}
function wipe() {
  sheet(`<h2 id="dlgt">Hapus semua catatan?</h2><p>Catatan makan, kambuh, dan pemicu akan hilang dari HP ini. Jam makan dan pengingat tetap ada.</p>
<button class="main red" data-a="yes">Ya, hapus semua</button><button class="plain" data-a="close">Tidak jadi</button>`);
  D.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (b?.dataset.a === 'yes') {
      Object.assign(S, { log: {}, hide: [], no: {} });
      sel = null;
      toast('Semua catatan sudah dihapus');
    }
    if (b || ev.target === D) D.close();
  };
}
D.addEventListener('close', () => upd());
$('#main').addEventListener('input', (ev) => {
  if (ev.target.id !== 'cari') return;
  words = ev.target.value.trim();
  refind();
});

/* ---------- pengingat dan pemasangan ---------- */
const canInstall = () => !reminder.isInstalled() && (reminder.isIos || !!installEvent);
const HELP = {
  pasang: [
    'Pasang dulu di iPhone',
    `<p>Pengingat di iPhone baru bisa jalan setelah aplikasinya dipasang. Cukup sekali saja.</p>
<ol class="how"><li><span>Buka halaman ini di <b>Safari</b>.</span></li><li><span>Ketuk tombol Bagikan ${ic(I.share, 24)}</span></li><li><span>Pilih <b>Tambah ke Layar Utama</b> ${ic(I.plus, 24)}</span></li><li><span>Buka Stomatchealth dari Layar Utama, lalu nyalakan pengingatnya di sana.</span></li></ol>
<p class="small mut">Catatan di aplikasi yang dipasang dimulai dari kosong. Kalau di sini sudah ada catatan, simpan dulu cadangannya di Catatan, lalu pulihkan di aplikasi yang dipasang.</p>`,
  ],
  'ios-lama': [
    'iPhone perlu diperbarui',
    '<p>Pengingat butuh iOS 16.4 atau lebih baru. Buka Pengaturan, Umum, lalu Pembaruan Perangkat Lunak.</p>',
  ],
  browser: ['Browser ini belum bisa mengingatkan', '<p>Buka Stomatchealth lewat Chrome, lalu nyalakan pengingatnya di sana.</p>'],
  izin: [
    'Izin notifikasi masih ditolak',
    reminder.isIos
      ? '<p>Buka Pengaturan, Notifikasi, lalu Stomatchealth. Nyalakan “Izinkan Pemberitahuan” dan coba lagi.</p>'
      : '<p>Buka pengaturan situs atau info aplikasi Stomatchealth, pilih Notifikasi, lalu izinkan. Setelah itu coba lagi.</p>',
  ],
};
function help(k) {
  sheet(`<h2 id="dlgt">${HELP[k][0]}</h2><div>${HELP[k][1]}</div><button class="main" data-a="close">Mengerti</button>`);
  D.onclick = (ev) => (ev.target === D || ev.target.closest('button')) && D.close();
}
async function toggleRemind() {
  if (busy) return;
  if (S.remind) {
    S.remind = false;
    $('#notif').hidden = true;
    upd();
    reminder.turnOff().catch(() => {}); // Langganannya sudah dicabut di HP, jadi server akan membersihkannya sendiri.
    return;
  }
  const why = reminder.blocker();
  if (why) return help(why);
  busy = true;
  render();
  let ok = false;
  try {
    ok = await reminder.turnOn();
    if (ok) toast('Pengingat aktif. Notifikasi percobaan akan muncul sebentar lagi.');
    else if (Notification.permission === 'denied') help('izin');
  } catch {
    toast(
      navigator.onLine
        ? 'Pengingat belum bisa dinyalakan. Coba lagi sebentar, ya.'
        : 'Kamu sedang offline. Sambungkan internet, lalu coba lagi.',
    );
  }
  busy = false;
  S.remind = ok;
  save();
  render();
}
async function install() {
  if (reminder.isIos) return help('pasang');
  const e = installEvent;
  installEvent = null;
  await e?.prompt();
  render();
}
function remindCard(m) {
  const N = $('#notif');
  N.innerHTML = `<div class="row">${ic(I.bell, 30)}<span class="grow"><b>Waktunya ${MEAL[m].toLowerCase()}${S.me.name ? `, ${esc(S.me.name)}` : ''}</b></span></div><div class="two"><button data-nt="later" data-m="${m}">15 menit lagi</button><button class="main" data-nt="${m}">Sudah makan</button></div>`;
  N.hidden = false;
}
/** Tautan dari notifikasi: #sudah-siang-2026-01-31 atau #ingat-siang-2026-01-31 */
function route(hash = location.hash.slice(1)) {
  if (hash.startsWith('untuk-')) {
    const v = personal.decode(hash);
    history.replaceState(null, '', '#hari-ini'); // Supaya isi pesan tidak tertinggal di alamat.
    render(1);
    return v ? receive(v) : toast('Link pesannya tidak lengkap. Minta dikirim ulang, ya.');
  }
  const [, kind, m, date] = hash.match(/^(sudah|ingat)-(\w+)-(\d{4}-\d\d-\d\d)$/) ?? [];
  if (!kind) {
    if (location.hash.slice(1) !== hash) location.hash = hash;
    return render();
  }
  history.replaceState(null, '', '#hari-ini');
  if (D.open) D.close();
  render(1);
  if (!MEAL[m]) return;
  if (date !== dk(new Date())) return toast('Pengingat itu sudah lewat harinya');
  if (today().eat[m]) return toast(`${MEAL[m]} sudah tercatat`);
  if (kind === 'sudah') eat(m, plan()[m]);
  else remindCard(m);
}

/* ---------- sapaan dan pesan manis ---------- */
const field = (id, label, value, hint = '') =>
  `<label class="field">${label}<input id="${id}" maxlength="24" autocomplete="off" autocapitalize="words" value="${esc(value)}" placeholder="${hint}"></label>`;
/** Nama panggilan untuk HP ini, menempel link, dan pintu ke pembuatan pesan. */
function mySheet() {
  const { name, from, msgs } = S.me;
  sheet(`<h2 id="dlgt" tabindex="-1" autofocus>Sapaan dan pesan manis</h2>
<form class="write">${field('me', 'Nama panggilanmu', name, 'Boleh dikosongkan')}<button class="main">Simpan</button></form>
${msgs.length ? `<p class="mut">Ada ${msgs.length} pesan${from ? ` dari ${esc(from)}` : ''}. Muncul di Hari Ini dan di pengingat makan.</p><button class="plain" data-a="drop">Hapus pesannya</button>` : ''}
<button class="plain" data-a="make">${ic(I.heart, 22)}Buat pesan untuk orang tersayang</button>
<button class="plain" data-a="paste">Tempel link pesan yang saya terima</button>
<button class="mut" data-a="close">Tutup</button>`);
  D.querySelector('form').onsubmit = (ev) => {
    ev.preventDefault();
    personal.setMe({ ...S.me, name: $('#me').value });
    toast('Tersimpan');
    D.close();
  };
  D.onclick = (ev) => {
    const a = ev.target.closest('button')?.dataset.a;
    if (a === 'make') return makeSheet();
    if (a === 'paste') return pasteSheet();
    if (a === 'drop') {
      const old = S.me;
      personal.setMe({ name });
      toast('Pesannya dihapus', () => personal.setMe(old));
    }
    if (a || ev.target === D) D.close();
  };
}
function pasteSheet() {
  sheet(`<h2 id="dlgt">Tempel link pesan</h2>
<form class="write"><label class="field">Link yang kamu terima<input id="link" autocomplete="off" inputmode="url"></label><p id="bad" class="warn" role="alert" hidden>Itu bukan link pesan Stomatchealth. Salin lagi seluruh linknya.</p><button class="main">Buka pesannya</button></form>
<button class="mut" data-a="close">Tidak jadi</button>`);
  $('#link').focus();
  D.querySelector('form').onsubmit = (ev) => {
    ev.preventDefault();
    const v = personal.decode($('#link').value);
    if (v) receive(v);
    else $('#bad').hidden = false;
  };
  D.onclick = (ev) => (ev.target === D || ev.target.closest('[data-a]')) && D.close();
}
/** Tidak langsung dipakai, karena siapa pun bisa membuat link seperti ini. */
function receive(v) {
  const outside = reminder.isIos && !reminder.isInstalled();
  sheet(`<div><h2 id="dlgt">Ada pesan${v.from ? ` dari ${esc(v.from)}` : ''}${v.name ? ` untuk ${esc(v.name)}` : ''}</h2><p class="mut">${v.msgs.length ? 'Pesannya akan muncul di aplikasi dan di pengingat makan.' : 'Namamu akan muncul di sapaan.'}</p></div>
${v.msgs.length ? `<figure class="sweet">${ic(I.heart, 24)}<blockquote>${esc(v.msgs[0])}</blockquote></figure>` : ''}
${outside ? '<p>Kalau Stomatchealth sudah dipasang di Layar Utama, salin linknya, lalu buka aplikasinya: Sapaan dan pesan manis, Tempel link pesan.</p><button class="plain" data-a="copy">Salin link</button>' : ''}
<button class="main" data-a="yes">Pakai di HP ini</button><button class="mut" data-a="close">Tidak, terima kasih</button>`);
  D.onclick = async (ev) => {
    const a = ev.target.closest('button')?.dataset.a;
    if (a === 'copy') return copy(linkFor(v));
    if (a === 'yes') {
      personal.setMe(v);
      toast('Pesannya sudah terpasang');
      if (location.hash !== '#hari-ini') location.hash = 'hari-ini';
    }
    if (a || ev.target === D) D.close();
  };
}
const linkFor = (v) => `${location.origin}/#untuk-${personal.encode(v)}`;
async function copy(link) {
  try {
    await navigator.clipboard.writeText(link);
    toast('Link disalin');
    return true;
  } catch {
    prompt('Salin link ini:', link);
  }
}
function makeSheet() {
  sheet(`<div><h2 id="dlgt">Pesan untuk orang tersayang</h2><p class="mut">Kirim linknya ke dia. Pesannya muncul di aplikasinya dan di setiap pengingat makan.</p></div>
<form class="write">${field('to', 'Nama panggilannya', '', 'Misalnya: Sayang')}${field('by', 'Dari siapa', S.me.name, 'Namamu')}
<label class="field">Pesannya, satu baris satu pesan<textarea id="msgs" rows="8" maxlength="1500">${personal.DEFAULTS.join('\n')}</textarea></label>
<button class="main">Bagikan link</button></form>
<p class="small mut">Pesannya tersimpan di dalam link, bukan di server. Siapa pun yang punya linknya bisa membacanya.</p>
<button class="mut" data-a="close">Tidak jadi</button>`);
  D.querySelector('form').onsubmit = async (ev) => {
    ev.preventDefault();
    const v = personal.tidy({ name: $('#to').value, from: $('#by').value, msgs: $('#msgs').value.split('\n') });
    if (!v.name && !v.msgs.length) return $('#to').focus();
    const url = linkFor(v);
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Stomatchealth', text: 'Ada pesan untuk kamu di Stomatchealth', url });
        return D.close();
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }
    if (await copy(url)) D.close();
  };
  D.onclick = (ev) => (ev.target === D || ev.target.closest('[data-a]')) && D.close();
}

/* ---------- mode masak ---------- */
let lock = null;
/** Layar tidak mati selama mode masak. */
async function keepAwake(on) {
  if (!on) {
    lock?.release();
    lock = null;
  } else if (!lock || lock.released) {
    try {
      lock = await navigator.wakeLock?.request('screen');
      if (!cur.startsWith('masak-')) keepAwake(false);
    } catch {
      lock = null; // Misalnya baterai lemah. Tidak apa-apa.
    }
  }
}
let audio;
function beep() {
  navigator.vibrate?.([300, 150, 300]);
  if (!audio) return;
  [0, 0.4, 0.8].forEach((d) => {
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.3, audio.currentTime + d);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + d + 0.3);
    o.connect(g).connect(audio.destination);
    o.start(audio.currentTime + d);
    o.stop(audio.currentTime + d + 0.3);
  });
}
function timer(b, min) {
  if (ends) return;
  // Suara harus disiapkan saat tombol ditekan, kalau tidak HP akan membisukannya.
  const A = window.AudioContext || window.webkitAudioContext;
  audio ??= A && new A();
  audio?.resume();
  ends = Date.now() + min * 6e4;
  const f = () => {
    const l = Math.max(0, Math.ceil((ends - Date.now()) / 1e3)),
      e = $('#tm');
    if (!e) return;
    e.textContent = l ? `${p2(Math.floor(l / 60))}:${p2(l % 60)}` : 'Waktunya habis, cek masakan';
    if (!l) {
      clearInterval(tick);
      beep();
    }
  };
  f();
  tick = setInterval(f, 500);
}
const stopT = () => {
  clearInterval(tick);
  ends = 0;
};

$('#app').addEventListener('click', (ev) => {
  const b = ev.target.closest('button');
  if (!b || b.closest('#toast')) return;
  const d = b.dataset,
    r = recipeAt(cur);
  if (d.go) {
    if (d.go === cur) $('#main').scrollTop = 0;
    else location.hash = d.go;
  } else if (d.cat) {
    cat = d.cat;
    many = PAGE;
    const x = $('.chips').scrollLeft;
    render(1);
    $('.chips').scrollLeft = x;
  } else if (d.unpick) {
    picks = picks.filter((k) => k !== d.unpick);
    many = PAGE;
    render();
  } else if (d.span) {
    span = +d.span;
    render(1);
  } else if (d.slot) choose(d.slot);
  else if (d.day) {
    sel = d.day;
    render();
  } else if (d.del) {
    const l = S.log[sel].sick,
      [o] = l.splice(+d.del, 1);
    upd();
    toast('Catatan dihapus', () => {
      l.splice(+d.del, 0, o);
    });
  } else if (d.yes) {
    S.hide.push(d.yes);
    upd();
    toast(`${F[d.yes]} ditandai sebagai pemicu`, () => {
      S.hide = S.hide.filter((x) => x !== d.yes);
    });
  } else if (d.no) {
    S.no[d.no] = +d.n;
    upd();
    toast('Baik, tidak diubah', () => {
      delete S.no[d.no];
    });
  } else if (d.un) {
    S.hide = S.hide.filter((x) => x !== d.un);
    S.no[d.un] = (counts().find((c) => c[0] === d.un) || [0, 0])[1];
    upd();
  } else if (d.nt) {
    $('#notif').hidden = true;
    if (d.nt !== 'later') today().eat[d.nt] || eat(d.nt, plan()[d.nt]);
    else
      reminder.snooze(d.m).then(
        () => toast('Oke, diingatkan 15 menit lagi'),
        () => toast('Belum bisa ditunda. Cek internetnya, ya.'),
      );
  } else
    switch (d.a) {
      case 'eat': {
        const m = markable(),
          id = plan()[m];
        if (id) eat(m, id);
        else {
          today().eat[m] = { t: now() };
          upd();
          choose(m, true);
        }
        break;
      }
      case 'sick':
        sick();
        break;
      case 'times':
        times();
        break;
      case 'remind':
        toggleRemind();
        break;
      case 'more':
        more();
        break;
      case 'bahan':
        ingredients();
        break;
      case 'me':
        mySheet();
        break;
      case 'install':
        install();
        break;
      case 'back':
        location.hash = home;
        break;
      case 'fav': {
        const on = S.fav.includes(r.id);
        S.fav = on ? S.fav.filter((x) => x !== r.id) : [...S.fav, r.id];
        upd();
        toast(on ? 'Dihapus dari favorit' : 'Masuk favorit, sekarang muncul paling atas');
        break;
      }
      case 'next':
        step++;
        stopT();
        render(1);
        break;
      case 'prev':
        step--;
        stopT();
        render(1);
        break;
      case 'timer':
        timer(b, r.s[step][1]);
        break;
      case 'ate': {
        const m = slotOf(r) || [nextMeal(), ...SLOTS].find((m) => m && !today().eat[m] && r.w.includes(m)) || markable();
        location.hash = 'hari-ini';
        eat(m, r.id);
        break;
      }
      case 'print':
        window.print();
        break;
      case 'send':
        sendReport();
        break;
      case 'backup':
        backupSheet();
        break;
      case 'restore':
        restoreSheet();
        break;
      case 'reset':
        wipe();
        break;
    }
});
addEventListener('hashchange', () => route());
addEventListener('storage', () => {
  reload();
  if (!D.open) render();
});
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  if (cur === 'hari-ini' && !D.open) render();
});
addEventListener('appinstalled', () => {
  installEvent = null;
  render();
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (cur.startsWith('masak-')) keepAwake(true);
  else if (!D.open) render();
});
setInterval(() => {
  if (!D.open && cur === 'hari-ini') render();
}, 30000);

route();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', (e) => e.data?.hash && route(e.data.hash));
  navigator.serviceWorker.register('/sw.js');
}
if (reminder.isInstalled()) navigator.storage?.persist?.();
if (S.remind && window.Notification?.permission !== 'granted') {
  S.remind = false;
  upd();
  toast('Pengingat mati karena izin notifikasinya dicabut');
}
reminder.sync(0);
personal.mirror();
