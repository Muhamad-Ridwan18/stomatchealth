/**
 * Resep tambahan dalam bentuk teks supaya mudah ditambah. Tiap resep dipisah satu baris kosong:
 *
 *   id | nama | waktu makan | total menit | gambar [warna]
 *   Satu kalimat alasan.
 *   bahan; bahan; bahan
 *   Langkah. @menit pewaktu
 *
 * Waktu makan: P sarapan, C camilan, S makan siang, M makan malam. Jenis gambar ada di KIND (art.js).
 * Bahan: "<kunci gizi di data.js> <gram> <takaran> [= nama lain]", atau "~Nama: takaran" kalau gizinya bisa diabaikan.
 * Singkatan: "nasi 50" (gram beras mentah), garam, jahe, kunyit, kemangi, seledri, daun.
 * Menambah di akhir saja, karena warna dan tata letak gambar mengikuti urutan.
 */
const TEKS = `
bubur-sumsum | Bubur sumsum | PC | 20 | bubur #fffaf0
Halus sekali, dan santannya diganti susu.
tepungberas 40 4 sendok makan; susu 200 1 gelas kecil; gulaaren 15 1 sendok makan, disisir; garam
Aduk tepung beras dengan susu dan sejumput garam sampai tidak bergerindil.
Masak dengan api kecil sambil terus diaduk sampai kental dan meletup. @10
Lelehkan gula aren dengan 3 sendok makan air, lalu tuang di atas bubur. @3

bubur-ketan-hitam | Bubur ketan hitam susu | PC | 75 | bubur #5b3550
Wangi dan mengenyangkan, tanpa santan.
ketanhitam 40 3 sendok makan; susu 100 ½ gelas; gulaaren 15 1 sendok makan, disisir; ~Air: 4 gelas
Rendam ketan hitam semalaman supaya cepat empuk.
Rebus dengan api kecil sampai butirannya pecah dan lembut. Tambah air kalau mulai kering. @60
Masukkan gula aren, aduk sampai larut. @3
Tuang susu hangat di atasnya. Makan porsi kecil dulu karena ketan cukup padat.

bubur-jali | Bubur jali jagung | PM | 60 | bubur #f0e2b8
Biji jali punya lebih banyak protein dan serat daripada beras.
jali 45 4 sendok makan; jagung 50 ⅓ buah, dipipil; ayam 40 1 potong kecil; garam; ~Air: 4 gelas
Rendam jali minimal 4 jam, lalu tiriskan.
Rebus jali dan ayam dengan api kecil sampai jali empuk. @40
Angkat ayam dan suwir halus. Masukkan jagung, lalu masak lagi. @10
Beri sejumput garam, lalu taruh ayam di atasnya.

bubur-sorgum | Bubur sorgum pisang | P | 60 | bubur #e2c3a0
Biji lokal yang kaya serat, manisnya dari pisang.
sorgum 40 3 sendok makan; susu 150 ¾ gelas; pisang 70 1 buah kecil; ~Air: 3 gelas
Rendam sorgum semalaman, lalu tiriskan.
Rebus sorgum sampai benar-benar empuk dan airnya hampir habis. @45
Tuang susu, lalu masak dengan api kecil sambil diaduk. @5
Taruh irisan pisang di atasnya.

bubur-mutiara | Bubur sagu mutiara | C | 30 | bubur #f6d7e2
Kenyal dan lembut, dengan kuah susu sebagai pengganti santan.
mutiara 35 3 sendok makan; susu 150 ¾ gelas; gulaaren 12 2 sendok teh; ~Daun pandan: 1 lembar; ~Air: 3 gelas
Didihkan air dan pandan, lalu masukkan sagu mutiara.
Masak sambil sesekali diaduk sampai butirannya bening. @20
Masukkan gula aren sampai larut. @2
Siram dengan susu hangat.

bubur-manado | Bubur manado | PS | 45 | bubur #f3cf72
Satu mangkuk berisi beras, umbi, dan banyak sayur. Dimakan tanpa sambal.
beras 40 ¼ gelas; labu 80 1 potong; jagung 40 ¼ buah, dipipil; singkong 40 1 potong kecil; bayam 40 ½ genggam; garam; ~Kemangi: beberapa helai; ~Air: 5 gelas
Potong labu dan singkong kecil-kecil.
Rebus beras dan singkong sambil sesekali diaduk. @20
Masukkan labu dan jagung. Masak sampai semuanya empuk. @15
Masukkan bayam, kemangi, dan sejumput garam. Aduk sebentar. @2

bubur-kelor | Bubur kakap daun kelor | PM | 40 | bubur #e6edc6
Daun kelornya sedikit saja, tapi menambah banyak vitamin A.
beras 45 ¼ gelas; kakap 70 1 potong; kelor 15 1 genggam kecil; jahe; garam; ~Air: 5 gelas
Masak beras, jahe, dan air sambil sesekali diaduk sampai jadi bubur. @25
Masukkan potongan ikan tanpa duri. Masak sampai putih merata. @6
Masukkan daun kelor tanpa tangkai dan sejumput garam. @2
Buang jahenya, lalu sajikan hangat.

bubur-merah-telur | Bubur beras merah telur | P | 55 | bubur #c98a78
Lebih kaya serat daripada bubur putih.
berasmerah 45 ¼ gelas; telur 55 1 butir; wortel 40 ½ buah; garam; ~Air: 5 gelas
Rendam beras merah 2 jam supaya cepat empuk.
Masak beras merah dan wortel cincang dengan api kecil sampai jadi bubur. @45
Kocok telur, tuang sambil diaduk cepat, lalu masak sampai matang. @3
Beri sejumput garam.

bubur-udang | Bubur udang brokoli | PM | 40 | bubur #f7e3cf
Udangnya direbus sebentar supaya tetap empuk.
beras 45 ¼ gelas; udang 60 5 ekor, dikupas; brokoli 40 3 kuntum; jahe; garam; ~Air: 5 gelas
Masak beras dan jahe sambil sesekali diaduk sampai jadi bubur. @25
Cincang brokoli, masukkan, lalu masak sampai lunak. @5
Masukkan udang. Masak sampai seluruhnya merah muda. @4
Buang jahenya dan beri sejumput garam.

bubur-jagung | Bubur jagung ayam | PM | 40 | bubur #ffe08a
Manis alami dari jagung, gurih dari ayam.
beras 35 3 sendok makan; jagung 80 ½ buah, dipipil; ayam 50 1 potong kecil; garam; ~Air: 5 gelas
Rebus ayam sampai matang, lalu suwir. Simpan kuahnya. @12
Haluskan separuh jagung dengan sedikit air.
Masak beras, semua jagung, dan kuah ayam sambil diaduk sampai jadi bubur. @25
Beri sejumput garam, lalu taruh ayam di atasnya.

bubur-gabus | Bubur ikan gabus wortel | PM | 40 | bubur #f3e4cc
Ikan gabus tinggi protein dan sangat rendah lemak.
beras 45 ¼ gelas; gabus 80 1 potong; wortel 40 ½ buah, diparut; jahe; garam; ~Air: 5 gelas
Kukus ikan dengan jahe sampai matang. Pisahkan semua durinya. @12
Masak beras sambil sesekali diaduk sampai jadi bubur. @25
Masukkan wortel parut dan ikan. Masak sebentar, lalu beri sejumput garam. @3

bubur-candil | Bubur candil ubi | C | 35 | bubur #a8683a
Biji salak dari ubi, kuahnya pakai susu.
ubikuning 120 1 buah kecil = Ubi kuning; sagu 20 2 sendok makan; gulaaren 15 1 sendok makan; susu 80 5 sendok makan; ~Daun pandan: 1 lembar; ~Air: 2 gelas
Kukus ubi sampai empuk, lalu haluskan. @15
Campur ubi dengan tepung sagu, lalu bentuk bola kecil-kecil.
Didihkan air, pandan, dan gula aren. Masukkan bola ubi, masak sampai mengapung. @8
Sajikan dengan susu hangat.

oatmeal-ubi-ungu | Oatmeal ubi ungu | P | 25 | bubur #a884d0
Warnanya ungu alami, manisnya tanpa gula.
oat 35 4 sendok makan; ubiungu 80 1 potong; susu 200 1 gelas kecil
Kukus ubi ungu sampai empuk, lalu haluskan. @15
Masak oatmeal dan susu dengan api kecil sampai kental. @5
Aduk ubi ungu ke dalamnya. Tunggu hangat sebelum dimakan.

oatmeal-pir-kurma | Oatmeal pir kurma | P | 15 | bubur #eed9b0
Pir dimasak sebentar supaya lembut.
oat 40 5 sendok makan; pir 100 ½ buah; kurma 20 2 butir; ~Air: 1 ½ gelas
Potong kecil pir tanpa kulit dan kurma tanpa biji.
Rebus pir dan kurma sampai lembut. @5
Masukkan oatmeal, lalu masak sambil diaduk sampai kental. @5

oatmeal-telur-bayam | Oatmeal gurih telur bayam | PM | 15 | bubur #e9dcb6
Untuk yang tidak suka oatmeal manis.
oat 40 5 sendok makan; telur 55 1 butir; bayam 40 ½ genggam; garam; ~Air: 2 gelas
Masak oatmeal dengan air sambil diaduk sampai kental. @5
Masukkan bayam cincang, lalu aduk. @2
Tuang telur kocok sambil diaduk cepat. Masak sampai telurnya matang. @3
Beri sejumput garam.

oat-semalam | Oat semalam yogurt melon | P | 10 | bubur #f7f0dc
Disiapkan malam hari, paginya tinggal makan.
oat 40 5 sendok makan; yogurt 120 ½ gelas; susu 60 4 sendok makan; melon 80 1 potong
Campur oatmeal, yogurt tawar, dan susu di wadah tertutup.
Simpan di kulkas semalaman.
Paginya, keluarkan 10 menit supaya tidak terlalu dingin. Taruh potongan melon di atasnya.

bola-oat-kurma | Bola oat kurma | CP | 15 | bola #a9713f
Camilan yang bisa dibawa bepergian.
oat 40 5 sendok makan; kurma 40 4 butir; pisang 40 ½ buah
Sangrai oatmeal di wajan kering dengan api kecil sampai wangi. @4
Buang biji kurma, lalu cincang. Haluskan bersama pisang.
Campur semuanya dan bentuk bola kecil-kecil. Simpan di kulkas, tahan 2 hari.

kue-oat-pisang | Kue oat pisang kukus | PC | 35 | kotak #d9a65c
Empuk tanpa mentega dan tanpa tepung terigu.
oat 45 6 sendok makan; pisang 100 1 buah; telur 55 1 butir; susu 50 3 sendok makan; ~Kayu manis bubuk: sejumput
Haluskan pisang. Campur dengan telur, susu, oatmeal, dan kayu manis.
Tuang ke wadah tahan panas dan diamkan sebentar. @5
Kukus sampai tusuk gigi keluar bersih. @25
Tunggu hangat, lalu potong-potong.

kue-oat-apel | Kue oat apel kukus | PC | 35 | kotak #e3bd7d
Potongan apelnya jadi lembut setelah dikukus.
oat 45 6 sendok makan; apel 80 ½ buah; telur 55 1 butir; madu 10 ½ sendok makan; ~Kayu manis bubuk: sejumput
Kupas apel dan potong kecil-kecil.
Campur semua bahan di wadah tahan panas, lalu diamkan. @5
Kukus sampai padat dan matang. @25

roti-labu-ayam | Roti panggang labu ayam | P | 30 | roti
Labu lembut menggantikan mentega dan saus.
roti 60 2 lembar; labu 80 1 potong; ayam 50 1 potong kecil; garam
Kukus labu dan ayam sampai matang. @18
Haluskan labu dan suwir ayam. Beri sejumput garam.
Oleskan labu ke roti, taruh ayam, lalu tangkupkan.
Panggang di wajan kering dengan api kecil sampai hangat. @4

roti-tuna | Roti isi tuna timun | P | 20 | roti
Pakai tuna segar kukus dan yogurt, tanpa mayones.
roti 60 2 lembar; tuna 60 1 potong kecil; timun 40 beberapa iris; yogurt 20 1 sendok makan; garam
Kukus tuna sampai matang sampai ke tengah. @12
Suwir tuna, lalu campur dengan yogurt tawar dan sejumput garam.
Taruh tuna dan irisan timun di antara dua lembar roti.

roti-tahu | Roti isi tahu kunyit | P | 15 | roti
Isiannya mirip telur orak-arik, tapi dari tahu.
roti 60 2 lembar; tahu 80 1 potong; bayam 30 beberapa helai; kunyit; garam
Hancurkan tahu dengan garpu.
Masak tahu, kunyit, dan 2 sendok makan air di wajan antilengket. @4
Masukkan bayam cincang dan sejumput garam sampai layu. @2
Isikan ke roti.

roti-apel | Roti gulung apel | PC | 20 | gulung #ecc283
Isian apel lembut dengan wangi kayu manis.
roti 60 2 lembar; apel 100 1 buah kecil; madu 7 1 sendok teh; ~Kayu manis bubuk: sejumput
Potong kecil apel tanpa kulit. Masak dengan 3 sendok makan air sampai lembut. @7
Beri madu dan kayu manis.
Pipihkan roti, taruh apel, lalu gulung.
Panggang di wajan kering sambil dibalik. @4

roti-telur-gulung | Roti telur gulung bayam | P | 15 | gulung #f3cf72
Sarapan satu genggam yang tidak berminyak.
roti 60 2 lembar; telur 55 1 butir; bayam 30 beberapa helai; garam
Kocok telur dengan bayam cincang dan sejumput garam.
Dadar di wajan antilengket tanpa minyak sampai matang dua sisi. @5
Pipihkan roti, taruh telur, lalu gulung dan potong dua.

puding-roti | Puding roti pisang kukus | PC | 40 | kotak #f0c987
Cara enak menghabiskan sisa roti.
rotitawar 60 2 lembar; susu 150 ¾ gelas; telur 55 1 butir; pisang 80 1 buah kecil
Sobek roti ke wadah tahan panas dan taruh irisan pisang.
Kocok telur dan susu, tuang ke roti, lalu diamkan sampai meresap. @5
Kukus dengan api kecil sampai padat. @25
Makan selagi hangat.

roti-ubi | Roti selai ubi ungu | PC | 25 | roti
Selai buatan sendiri tanpa gula tambahan.
roti 60 2 lembar; ubiungu 80 1 potong; susu 30 2 sendok makan
Kukus ubi ungu sampai empuk. @15
Haluskan dengan susu sampai mudah dioles.
Oleskan ke roti. Sisa selai tahan 2 hari di kulkas.

dadar-bayam | Telur dadar bayam | PSM | 15 | dadar
Didadar di wajan antilengket, jadi tidak perlu minyak.
telur 110 2 butir; bayam 50 ½ genggam; nasi 50; garam
Cincang bayam, lalu kocok dengan telur dan sejumput garam.
Panaskan wajan antilengket dengan api kecil dan tuang telur.
Tutup wajan sampai bagian atasnya padat, lalu balik. @6
Masak sebentar lagi dan sajikan dengan nasi. @2

telur-air | Telur ceplok air | P | 15 | nasi
Telur ceplok yang dimasak di air, bukan di minyak.
telur 110 2 butir; sawi 60 1 genggam; nasi 60; kecap 5 1 sendok teh
Didihkan air setinggi 5 cm di panci, lalu kecilkan apinya.
Pecahkan telur ke mangkuk, lalu tuang pelan ke air. Masak sampai kuningnya padat. @6
Angkat telur. Rebus sawi di air yang sama. @2
Sajikan dengan nasi dan sedikit kecap.

semur-puyuh | Semur telur puyuh wortel | SM | 30 | nasi #7a3d17
Ukurannya kecil, cocok untuk porsi yang tidak besar.
puyuh 60 6 butir; wortel 60 1 buah kecil; kentang 60 ½ buah; nasi 50; kecap 15 1 sendok makan; jahe; ~Air: 1 ½ gelas
Rebus telur puyuh sampai matang, lalu kupas. @6
Rebus wortel dan kentang bersama jahe sampai hampir empuk. @10
Masukkan telur dan kecap. Masak sampai kuahnya tinggal sedikit. Sajikan dengan nasi. @8

kukus-tahu-telur | Tahu telur kukus wortel | PM | 25 | kotak #ffe9b0
Lembut seperti puding dan tinggi protein.
tahu 120 1 potong besar; telur 55 1 butir; wortel 30 3 sendok makan, diparut; nasi 40; garam
Hancurkan tahu, lalu campur dengan telur, wortel, dan sejumput garam.
Tuang ke wadah tahan panas.
Kukus sampai padat. @18
Sajikan dengan nasi hangat.

telur-kecap | Telur kecap jahe | SM | 25 | nasi #7a3d17
Bumbunya cuma kecap dan jahe, tanpa bawang.
telur 110 2 butir; buncis 60 7 batang; nasi 60; kecap 15 1 sendok makan; jahe; ~Air: 1 gelas
Rebus telur sampai matang, lalu kupas. @10
Didihkan air, kecap, dan jahe. Masukkan telur dan buncis. @10
Balik telur sesekali supaya warnanya rata. Sajikan dengan nasi.

telur-isi | Telur isi ayam | PC | 25 | telur
Kuning telur dicampur ayam dan yogurt.
telur 110 2 butir; ayam 40 1 potong kecil; yogurt 20 1 sendok makan; garam
Rebus telur dan ayam bersama sampai matang. @15
Belah telur, lalu keluarkan kuningnya.
Cincang ayam halus. Campur dengan kuning telur, yogurt tawar, dan sejumput garam.
Isikan kembali ke putih telur.

omelet-kentang | Omelet kentang | PS | 35 | dadar
Mengenyangkan tanpa nasi.
telur 110 2 butir; kentang 150 1 buah; wortel 30 ¼ buah; garam
Potong tipis kentang dan wortel, lalu kukus sampai empuk. @12
Kocok telur dan sejumput garam, lalu campur dengan kentang.
Tuang ke wajan antilengket, tutup, dan masak dengan api kecil. @12
Balik, lalu masak sampai bagian tengahnya matang. @4

tim-gabus | Nasi tim ikan gabus | SM | 55 | tim
Nasi, lauk, dan sayur matang bersama dalam satu mangkuk.
beras 60 ⅓ gelas; gabus 90 1 potong; wortel 40 ½ buah; kecap 5 1 sendok teh; jahe; garam; ~Air: 1 ½ gelas
Taruh beras, air, dan sejumput garam di mangkuk tahan panas.
Taruh ikan tanpa duri, wortel, jahe, dan kecap di atasnya.
Kukus sampai nasinya lembek dan ikannya matang. @45

tim-sapi | Nasi tim sapi jamur | SM | 60 | tim
Dagingnya dicincang supaya empuk.
beras 60 ⅓ gelas; sapi 60 4 sendok makan = Daging sapi cincang tanpa lemak; merang 50 5 buah; kecap 7 1 ½ sendok teh; garam; ~Air: 1 ½ gelas
Masak daging cincang, jamur iris, dan kecap dengan sedikit air. @6
Taruh beras, air, dan sejumput garam di mangkuk tahan panas, lalu taruh daging di atasnya.
Kukus sampai nasinya lembek. @45

lontong-sayur | Lontong kuah labu siam | PS | 35 | kuah #f3c65a
Kuahnya kuning dan gurih, tapi tanpa santan.
beras 55 1 lontong kecil = Lontong, dari beras; labusiam 100 ½ buah; tahu 60 1 potong; telur 55 1 butir; susu 60 4 sendok makan; kunyit; garam; ~Air: 2 gelas
Rebus telur sampai matang, lalu kupas. @10
Potong labu siam seperti korek api. Rebus dengan kunyit sampai empuk. @12
Masukkan tahu dan telur. Kecilkan api, lalu tuang susu. Jangan sampai mendidih. @4
Beri sejumput garam, lalu siramkan ke potongan lontong.

kepal-ayam | Nasi kepal ayam wortel | PC | 25 | kepal
Mudah dibawa dan pas untuk porsi kecil.
nasi 50; ayam 50 1 potong kecil; wortel 30 ¼ buah; rumputlaut 2 1 lembar kecil = Rumput laut kering (nori) tawar; garam
Rebus ayam dan wortel sampai matang. @15
Suwir ayam dan cincang wortel. Campur dengan nasi hangat dan sejumput garam.
Basahi tangan, bentuk segitiga, lalu bungkus dengan nori.

kepal-tuna | Nasi merah kepal tuna | SC | 50 | kepal
Tuna kukus yang rendah lemak di dalam nasi merah.
berasmerah 50 ¼ gelas; tuna 60 1 potong kecil; timun 30 beberapa iris; rumputlaut 2 1 lembar kecil = Rumput laut kering (nori) tawar; garam
Masak beras merah dengan air lebih banyak supaya pulen. @35
Kukus tuna sampai matang, lalu suwir dan beri sejumput garam. @12
Ambil nasi, isi dengan tuna, lalu kepalkan. Bungkus dengan nori dan makan bersama timun.

nasi-jagung | Nasi jagung tongkol kukus | S | 40 | nasi
Jagung menambah serat dan rasa manis.
beras 45 ¼ gelas; jagung 60 ½ buah, dipipil; tongkol 80 1 potong; bayam 50 ½ genggam; garam
Masak beras bersama jagung pipil. @25
Beri ikan sejumput garam, lalu kukus sampai matang. @15
Rebus bayam sebentar, lalu tiriskan.

arem-arem | Arem-arem ayam | PC | 70 | bungkus
Lontong isi yang dikukus, tanpa santan.
beras 50 ¼ gelas; ayam 40 1 potong kecil; wortel 30 ¼ buah; garam; daun
Masak beras dengan air dua kali lipat sampai jadi nasi lembek. @20
Rebus dan cincang ayam bersama wortel, lalu beri sejumput garam. @12
Taruh nasi di daun pisang, isi dengan ayam, gulung, dan sematkan.
Kukus sampai padat. @35

nasi-kuning | Nasi kuning kukus | PS | 50 | nasi #f6c945
Warna dari kunyit dan gurih dari kaldu ayam, bukan santan.
beras 60 ⅓ gelas; ayam 70 1 potong; telur 28 ½ butir; timun 40 beberapa iris; kunyit; garam; ~Daun salam: 1 lembar
Rebus ayam dan telur sampai matang. Simpan kaldunya. @15
Masak beras dengan kaldu, kunyit, daun salam, dan sejumput garam. @25
Suwir ayam dan belah telur. Sajikan dengan timun.

nasi-orak-arik | Nasi orak-arik tanpa minyak | PS | 15 | nasi #ffe08a
Pengganti nasi goreng, dimasak dengan sedikit air.
nasi 60; telur 55 1 butir; wortel 40 ½ buah, diparut; kapri 30 6 polong; kecap 5 1 sendok teh; garam
Masak telur di wajan antilengket sambil diorak-arik sampai kering. @3
Masukkan wortel, kapri iris, dan 3 sendok makan air. @4
Masukkan nasi, kecap, dan sejumput garam. Aduk sampai panas merata. @4

nasi-bungkus-tongkol | Nasi bungkus tongkol kemangi | S | 45 | bungkus
Wangi daun pisang dan kemangi membuatnya sedap tanpa bumbu tajam.
nasi 60; tongkol 80 1 potong; kemangi; garam; kunyit; daun
Kukus ikan sampai matang, lalu suwir dan buang durinya. @15
Campur ikan dengan kunyit, kemangi, dan sejumput garam.
Taruh nasi dan ikan di daun pisang, lalu bungkus.
Kukus lagi sampai wangi. @15

nasi-hainan | Nasi ayam jahe | SM | 45 | nasi
Mirip nasi hainan, tapi tanpa kulit ayam dan bawang.
beras 60 ⅓ gelas; ayam 90 1 potong; timun 50 ¼ buah; jahe; garam; ~Air: 3 gelas
Rebus ayam, jahe, dan sejumput garam dengan api kecil sampai matang. @18
Masak beras memakai kaldu ayamnya. @22
Iris ayam. Sajikan dengan nasi, timun, dan semangkuk kecil kaldu.

nasi-ubi | Nasi ubi ayam kukus | S | 50 | nasi #f7c37a
Ubi dicampur ke nasi supaya seratnya bertambah.
beras 40 ¼ gelas; ubikuning 80 1 potong = Ubi kuning; ayam 80 1 potong; buncis 50 6 batang; garam
Potong dadu ubi, lalu masak bersama beras. @25
Beri ayam sejumput garam. Kukus ayam dan buncis sampai matang. @18

krim-labu | Sup krim labu kuning | PM | 30 | krim #f7a63a
Lembut dan kental tanpa krim atau mentega.
labu 200 1 potong besar; kentang 60 ½ buah; susu 120 ½ gelas; garam; ~Air: 1 ½ gelas
Rebus labu dan kentang sampai empuk. @15
Haluskan bersama airnya sampai lembut.
Panaskan lagi dengan susu dan sejumput garam. Jangan sampai mendidih. @4

krim-jagung | Sup krim jagung | PM | 30 | krim #ffd95e
Kentalnya dari jagung dan sedikit maizena.
jagung 120 1 buah kecil, dipipil; ayam 50 1 potong kecil; susu 120 ½ gelas; maizena 6 2 sendok teh; garam; ~Air: 2 gelas
Rebus ayam dan jagung sampai matang. @15
Angkat ayam dan suwir. Haluskan separuh jagungnya.
Masukkan susu dan maizena yang sudah dilarutkan. Aduk sampai kental. @4
Beri garam, lalu taruh ayam di atasnya.

krim-brokoli | Sup krim brokoli kentang | PM | 25 | krim #a9cf78
Kentang membuatnya kental secara alami.
brokoli 120 7 kuntum; kentang 100 1 buah kecil; susu 120 ½ gelas; garam; ~Air: 1 ½ gelas
Rebus kentang sampai setengah empuk. @8
Masukkan brokoli, lalu masak sampai lunak. @6
Haluskan, tuang susu, beri sejumput garam, lalu hangatkan. @3

krim-jamur | Sup krim jamur ayam | M | 25 | krim #e8d6b8
Rasa gurihnya dari jamur.
merang 100 10 buah; ayam 50 1 potong kecil; susu 150 ¾ gelas; maizena 8 1 sendok makan; garam; ~Air: 1 ½ gelas
Rebus ayam cincang dan jamur iris sampai matang. @12
Larutkan maizena dengan susu dingin, lalu tuang sambil diaduk.
Masak dengan api kecil sampai kental dan beri sejumput garam. @5

misoa-oyong | Misoa ayam oyong | SM | 25 | kuah #f6eacb
Misoa cepat lembut dan mudah ditelan.
misoa 40 1 keping; oyong 100 ½ buah; ayam 60 4 sendok makan = Dada ayam cincang; jahe; garam; ~Air: 3 gelas
Didihkan air dan jahe. Masukkan ayam cincang sedikit demi sedikit. @7
Masukkan oyong, lalu masak sampai lunak. @5
Masukkan misoa dan sejumput garam. Segera matikan api setelah lembut. @2

soun-bola-tahu | Sup soun bola tahu | SM | 35 | kuah #f4ecc9
Bola tahunya lembut dan tidak digoreng.
tahu 100 1 potong; ayam 40 3 sendok makan = Dada ayam cincang; soun 30 ½ keping; wortel 40 ½ buah; maizena 8 1 sendok makan; garam; ~Air: 3 gelas
Haluskan tahu, lalu campur dengan ayam, maizena, dan garam. Bentuk bola.
Didihkan air dan wortel. Masukkan bola tahu, masak sampai mengapung. @12
Masukkan soun yang sudah direndam. Masak sampai bening. @3

bola-ikan-lobak | Sup bola ikan lobak | SM | 35 | kuah #f5efd9
Lobaknya jadi manis setelah direbus.
tenggiri 90 1 potong = Ikan tenggiri giling; lobak 100 ½ buah; maizena 8 1 sendok makan; nasi 50; seledri; garam; ~Air: 3 gelas
Campur ikan giling, maizena, dan garam. Aduk sampai lengket, lalu bentuk bola.
Rebus lobak sampai bening. @10
Masukkan bola ikan, lalu masak sampai mengapung dan matang. @8
Taburi seledri dan sajikan dengan nasi.

bakso-sapi | Bakso sapi rumahan | S | 40 | kuah #ead9ae
Dibuat dari daging tanpa lemak, dimakan tanpa sambal dan saus.
sapi 80 5 sendok makan = Daging sapi giling tanpa lemak; sagu 10 1 sendok makan; mi 30 ½ keping; sawi 50 1 genggam; seledri; garam; ~Air: 4 gelas
Campur daging, tepung sagu, garam, dan 1 sendok makan air es sampai lengket.
Bentuk bola, lalu masukkan ke air panas dengan api kecil. Masak sampai mengapung dan matang. @15
Rebus mi dan sawi di panci lain. @4
Tata di mangkuk, siram dengan kuah, dan taburi seledri.

udang-oyong | Sup udang oyong | SM | 20 | kuah #f7ead0
Segar, ringan, dan cepat dibuat.
udang 90 8 ekor, dikupas; oyong 120 1 buah kecil; nasi 50; jahe; garam; ~Air: 2 ½ gelas
Didihkan air dan jahe, lalu masak oyong sampai lunak. @6
Masukkan udang. Masak sampai seluruhnya merah muda. @4
Beri sejumput garam dan sajikan dengan nasi.

sup-telur-jagung | Sup telur jagung | PM | 20 | kuah #ffe48f
Telurnya jadi serabut halus di kuah yang kental.
telur 55 1 butir; jagung 100 1 buah kecil, dipipil; maizena 8 1 sendok makan; garam; ~Air: 2 ½ gelas
Rebus jagung sampai empuk. @10
Masukkan maizena yang sudah dilarutkan. Aduk sampai agak kental. @2
Tuang telur kocok tipis-tipis sambil diaduk, lalu masak sampai matang. @2
Beri sejumput garam.

sup-kapri | Sup kapri ayam makaroni | S | 30 | kuah #eef0c2
Kaprinya renyah manis dan kaya vitamin C.
kapri 60 12 polong; ayam 70 1 potong kecil; makaroni 30 4 sendok makan; wortel 40 ½ buah; garam; ~Air: 3 gelas
Rebus potongan ayam sampai matang. @10
Masukkan wortel dan makaroni. Masak sampai lembut. @10
Masukkan kapri dan sejumput garam. @3

kacang-merah-sapi | Sup kacang merah sapi | S | 80 | kuah #cf8a5a
Kacangnya direndam dan direbus lama supaya tidak bikin kembung.
merahsegar 50 4 sendok makan; sapi 60 1 potong kecil; wortel 50 ½ buah; nasi 40; seledri; garam; ~Air: 5 gelas
Rendam kacang merah semalaman, lalu buang air rendamannya.
Rebus daging dan kacang dengan api kecil sampai empuk. Buang lemak yang mengapung. @60
Masukkan wortel dan masak sampai lunak. @10
Beri garam dan seledri. Makan porsi kecil dulu kalau kamu mudah kembung. Sajikan dengan nasi.

sup-bit | Sup bit kentang | SM | 40 | krim #c2375f
Warnanya merah cantik, rasanya manis lembut.
bit 100 1 buah kecil; kentang 120 1 buah; ayam 60 1 potong kecil; yogurt 20 1 sendok makan; garam; ~Air: 3 gelas
Rebus ayam, bit, dan kentang sampai empuk. @25
Suwir ayam. Haluskan bit dan kentang bersama kuahnya.
Panaskan lagi dan beri sejumput garam. @3
Taruh ayam dan yogurt tawar di atasnya.

soto-lobak | Soto bening sapi lobak | S | 75 | kuah #eadfb5
Seperti soto bandung, tanpa kacang goreng dan sambal.
sapi 70 1 potong kecil; lobak 100 ½ buah; nasi 50; jahe; seledri; garam; ~Air: 5 gelas
Rebus daging dan jahe dengan api kecil sampai empuk. @50
Buang lemak yang mengapung. Iris tipis dagingnya.
Masukkan lobak, lalu masak sampai bening. @12
Beri garam dan seledri. Sajikan dengan nasi.

gabus-labu-air | Sup gabus labu air | SM | 30 | kuah #f2efcf
Labu air hampir semuanya air, jadi terasa ringan.
gabus 100 1 potong; labuair 150 1 potong besar; nasi 50; jahe; garam; ~Air: 3 gelas
Didihkan air dan jahe, lalu masak ikan sampai matang. @10
Masukkan potongan labu air. Masak sampai bening. @10
Beri sejumput garam. Hati-hati dengan duri ikannya. Sajikan dengan nasi.

dori-wortel | Sup dori kentang | SM | 25 | kuah #f7edc9
Ikan dori lembut dan tidak banyak duri.
dori 100 1 potong = Fillet ikan dori; kentang 100 1 buah kecil; wortel 40 ½ buah; nasi 40; seledri; garam; ~Air: 3 gelas
Rebus kentang dan wortel sampai empuk. @12
Masukkan potongan ikan. Masak dengan api kecil sampai matang. @6
Beri sejumput garam dan seledri. Sajikan dengan nasi.

kimlo | Sup kimlo | SM | 35 | kuah #efdca8
Isinya ramai: ayam, soun, jamur, dan telur puyuh.
ayam 60 1 potong kecil; soun 25 ½ keping; kuping 30 3 lembar; puyuh 40 4 butir; wortel 40 ½ buah; garam; ~Air: 3 gelas
Rebus telur puyuh sampai matang, lalu kupas. @6
Rebus ayam, wortel, dan jamur kuping iris sampai empuk. @15
Masukkan soun yang sudah direndam dan telur puyuh. @3
Beri sejumput garam.

rumput-laut-tahu | Sup rumput laut tahu sutra | M | 15 | kuah #dfe6c4
Ringan untuk makan malam yang tidak terlalu berat.
sutra 150 ½ kotak; rumputlaut 4 2 lembar kecil = Rumput laut kering (nori) tawar; telur 55 1 butir; nasi 40; garam; ~Air: 2 ½ gelas
Didihkan air, lalu masukkan potongan tahu sutra. @4
Tuang telur kocok sambil diaduk pelan. Masak sampai matang. @2
Masukkan sobekan rumput laut dan sejumput garam. Sajikan dengan nasi.

bening-kelor | Sayur bening kelor jagung | SM | 25 | kuah #dfe9b4
Sayur kampung yang kaya vitamin A.
kelor 25 1 genggam; jagung 80 ½ buah; tempe 60 2 potong; nasi 50; garam; ~Air: 3 gelas
Rebus potongan jagung sampai empuk. @12
Masukkan tempe potong dadu. @5
Masukkan daun kelor tanpa tangkai dan sejumput garam. Matikan api setelah layu. Sajikan dengan nasi. @2

katuk-labu | Bening katuk labu kuning | SM | 25 | kuah #f0e6a6
Labunya manis, daun katuknya tinggi protein nabati.
katuk 40 1 genggam; labu 100 1 potong; tahu 80 1 potong; nasi 50; garam; ~Air: 3 gelas
Rebus potongan labu sampai hampir empuk. @8
Masukkan tahu. @3
Masukkan daun katuk dan sejumput garam. Masak sampai layu. Sajikan dengan nasi. @3

lodeh-susu | Sayur lodeh tanpa santan | S | 30 | kuah #f7e6b5
Kuah putihnya dari susu rendah lemak.
labusiam 80 ⅓ buah; kacangpanjang 50 4 batang; tempe 60 2 potong; susu 120 ½ gelas; nasi 50; garam; ~Daun salam: 1 lembar; ~Air: 2 gelas
Rebus tempe dan daun salam. @5
Masukkan labu siam dan kacang panjang. Masak sampai empuk. @12
Kecilkan api, tuang susu, dan beri garam. Aduk dan jangan sampai mendidih. Sajikan dengan nasi. @4

pangsit-kuah | Pangsit rebus ayam | SM | 45 | kuah #f3e8c6
Kulitnya lembut dan pangsitnya direbus, bukan digoreng.
terigu 45 5 sendok makan; ayam 70 5 sendok makan = Dada ayam cincang; wortel 20 2 sendok makan, diparut; sawi 50 1 genggam; garam; ~Air: 3 gelas
Uleni terigu, 2 sendok makan air, dan sejumput garam sampai kalis. Diamkan. @10
Gilas tipis dan potong persegi. Isi dengan campuran ayam dan wortel, lalu lipat.
Rebus pangsit sampai mengapung dan isinya matang. @10
Masukkan sawi sebentar, lalu sajikan dengan kuahnya. @2

cumi-tahu | Sup cumi tahu sutra | SM | 20 | kuah #f2e6d6
Cuminya dimasak sebentar saja supaya tidak alot.
cumi 80 1 ekor sedang; sutra 120 ½ kotak; caisin 50 1 genggam; nasi 50; jahe; garam; ~Air: 2 ½ gelas
Bersihkan cumi, lalu iris cincin tipis.
Didihkan air dan jahe. Masukkan tahu dan caisin. @4
Masukkan cumi. Masak sampai putih. @3
Beri sejumput garam. Sajikan dengan nasi.

semi-kental | Sup jagung semi ayam kental | SM | 25 | kuah #f3e2a4
Kuahnya kental, jadi hangatnya tahan lama.
semi 70 5 buah; ayam 70 1 potong kecil; merang 40 4 buah; maizena 8 1 sendok makan; nasi 40; garam; ~Air: 2 ½ gelas
Rebus potongan ayam sampai matang. @8
Masukkan jagung semi dan jamur. @7
Tuang maizena yang sudah dilarutkan. Aduk sampai kental dan beri garam. Sajikan dengan nasi. @2

kentang-tongkol | Sup tongkol kentang | S | 30 | kuah #ecd9a6
Ikannya dikukus dulu supaya kuahnya tidak amis.
tongkol 80 1 potong; kentang 120 1 buah; buncis 40 5 batang; nasi 40; jahe; garam; ~Air: 3 gelas
Kukus ikan dengan jahe, lalu buang kulit dan durinya. @12
Rebus kentang dan buncis sampai empuk. @12
Masukkan potongan ikan dan sejumput garam. Sajikan dengan nasi. @3

bihun-bola-ikan | Bihun kuah bola ikan | SM | 30 | kuah #f5ecd2
Pilihan berkuah yang tidak berminyak.
bihun 45 1 keping kecil; tenggiri 80 1 potong = Ikan tenggiri giling; maizena 6 2 sendok teh; caisin 50 1 genggam; garam; ~Air: 3 gelas
Campur ikan, maizena, dan garam sampai lengket. Bentuk bola.
Rebus bola ikan sampai mengapung dan matang. @10
Masukkan caisin dan bihun yang sudah direndam. Beri garam. @3

misoa-udang | Misoa kuah udang | PM | 20 | kuah #f9e6d2
Matang cepat untuk hari yang sibuk.
misoa 45 1 keping; udang 70 6 ekor, dikupas; wortel 30 ¼ buah; telur 55 1 butir; garam; ~Air: 3 gelas
Rebus wortel sampai lunak. @6
Masukkan udang, lalu tuang telur kocok sambil diaduk. @4
Masukkan misoa dan sejumput garam sampai lembut. @2

soun-ayam-jamur | Soun kuah ayam jamur | SM | 25 | kuah #efe4c4
Soun terasa ringan dan licin.
soun 40 1 keping; ayam 70 1 potong kecil; jamur 60 1 genggam; sawiputih 50 1 lembar; jahe; garam; ~Air: 3 gelas
Rebus ayam dan jahe, lalu suwir ayamnya. @12
Masukkan jamur suwir dan sawi putih ke kuah. @5
Masukkan soun yang sudah direndam dan sejumput garam. @2

mi-ayam-jamur | Mi ayam jamur | S | 30 | mi #f3d58b
Versi rumahan tanpa minyak bawang.
mi 60 1 keping; ayam 70 5 sendok makan = Dada ayam cincang; merang 50 5 buah; caisin 50 1 genggam; kecap 10 2 sendok teh; ~Air: 1 gelas
Masak ayam, jamur, kecap, dan air sampai kuahnya tinggal sedikit. @12
Rebus mi sampai lembut, lalu tiriskan. @4
Rebus caisin sebentar. @2
Taruh ayam jamur di atas mi.

bihun-kukus | Bihun kukus telur | PS | 35 | kotak #f6e3b0
Seperti skotel, tapi dikukus dan tanpa keju.
bihun 45 1 keping kecil; telur 110 2 butir; wortel 40 ½ buah, diparut; ayam 40 1 potong kecil; susu 50 3 sendok makan; garam
Rendam bihun di air panas sampai lemas, lalu potong-potong. @5
Campur dengan telur, susu, wortel, ayam cincang, dan garam.
Tuang ke wadah tahan panas. Kukus sampai padat dan ayamnya matang. @25

spageti-labu | Spageti saus labu ayam | S | 30 | mi #f9b04a
Saus labu menggantikan saus tomat yang asam.
spageti 160 1 piring, sudah direbus = Spageti matang; labu 120 1 potong; ayam 60 1 potong kecil; susu 60 4 sendok makan; garam
Kukus labu dan ayam sampai empuk. @15
Haluskan labu dengan susu dan sejumput garam. Suwir ayam.
Rebus spageti sampai lembut. @10
Campur semuanya di atas api kecil. @2

spageti-bayam | Spageti saus bayam susu | SM | 25 | mi #a9c97a
Sausnya hijau, lembut, dan tidak berminyak.
spageti 160 1 piring, sudah direbus = Spageti matang; bayam 80 1 genggam besar; susu 100 ½ gelas; ayam 60 1 potong kecil; maizena 5 1 ½ sendok teh; garam
Rebus spageti sampai lembut dan ayam sampai matang. @12
Rebus bayam sebentar, lalu haluskan dengan susu. @2
Masak saus dengan maizena sampai kental. Beri garam, lalu campur dengan spageti dan ayam. @4

spageti-tuna | Spageti tuna brokoli | S | 25 | mi #f3e2b0
Lengkap karbohidrat, protein, dan sayur dalam satu piring.
spageti 160 1 piring, sudah direbus = Spageti matang; tuna 80 1 potong; brokoli 70 4 kuntum; garam; seledri
Rebus spageti sampai lembut. Simpan setengah gelas airnya. @10
Kukus tuna dan brokoli sampai matang. @10
Suwir tuna. Campur semuanya dengan air rebusan spageti, seledri, dan sejumput garam. @2

makaroni-kukus | Makaroni kukus | SC | 45 | kotak #ffdf85
Skotel makaroni yang dikukus dan tidak berminyak.
makaroni 45 6 sendok makan; telur 55 1 butir; susu 120 ½ gelas; ayam 50 3 sendok makan = Dada ayam cincang; wortel 30 3 sendok makan, diparut; garam
Rebus makaroni sampai lembut, lalu tiriskan. @10
Campur dengan ayam, wortel, telur, susu, dan sejumput garam.
Tuang ke wadah tahan panas dan kukus sampai padat. @28

makaroni-kembang-kol | Makaroni saus kembang kol | SM | 25 | mi #fbf1d6
Saus putihnya dari kembang kol, bukan keju.
makaroni 50 7 sendok makan; kembangkol 100 6 kuntum; susu 80 5 sendok makan; ayam 60 1 potong kecil; garam
Rebus makaroni dan ayam sampai matang. @12
Kukus kembang kol sampai sangat lunak. @10
Haluskan kembang kol dengan susu dan garam, lalu campur dengan makaroni dan suwiran ayam.

bihun-tumis-air | Bihun tumis air sayur | S | 20 | mi #f5e5c0
Rasa bihun goreng tanpa setetes minyak.
bihun 50 1 keping kecil; telur 55 1 butir; sawi 50 1 genggam; wortel 40 ½ buah; kecap 10 2 sendok teh; garam
Rendam bihun di air panas sampai lemas. @5
Masak telur orak-arik di wajan antilengket sampai matang. @3
Masukkan wortel, sawi, dan 5 sendok makan air. @5
Masukkan bihun, kecap, dan garam. Aduk sampai airnya meresap. @3

ayam-jahe | Ayam kukus jahe | SM | 30 | nasi
Dikukus supaya tetap lembap tanpa minyak.
ayam 100 1 potong; wortel 50 ½ buah; brokoli 50 3 kuntum; nasi 50; jahe; garam
Iris tipis ayam. Beri garam dan jahe, lalu diamkan. @5
Kukus ayam dan wortel sampai matang. @15
Masukkan brokoli, lalu kukus sebentar lagi. @5
Singkirkan jahenya sebelum disajikan. Sajikan dengan nasi.

ayam-ungkep | Ayam ungkep kunyit | SM | 40 | nasi #f1b93a
Diungkep sampai empuk dan tidak perlu digoreng.
ayam 100 1 potong; labusiam 80 ⅓ buah; nasi 60; kunyit; garam; ~Daun salam: 1 lembar; ~Air: 1 ½ gelas
Masak ayam dengan air, kunyit, daun salam, dan garam di wajan tertutup. @20
Masukkan labu siam. Masak sampai empuk dan kuahnya meresap. Sajikan dengan nasi. @12

ayam-madu | Ayam panggang madu wajan | S | 30 | nasi #e5a23a
Rasa ayam bakar tanpa bagian gosong.
ayam 100 1 potong; madu 10 ½ sendok makan; kecap 5 1 sendok teh; timun 50 ¼ buah; nasi 60; garam
Rebus ayam dengan sejumput garam sampai matang. @15
Olesi dengan campuran madu dan kecap.
Panggang di wajan antilengket dengan api kecil. Balik-balik dan jangan sampai gosong. Sajikan dengan nasi dan timun. @6

ayam-kapri | Ayam tumis air kapri wortel | SM | 20 | nasi
Sayurnya tetap berwarna karena dimasak sebentar.
ayam 90 1 potong; kapri 60 12 polong; wortel 40 ½ buah; nasi 60; garam; ~Air: ½ gelas
Panaskan air di wajan, lalu masak irisan ayam sampai berubah warna. @6
Masukkan wortel. Tutup sebentar. @5
Masukkan kapri dan sejumput garam. Aduk sampai kapri matang. Sajikan dengan nasi. @3

ayam-brokoli | Ayam brokoli kuah kental | SM | 25 | nasi #e9dcae
Sausnya kental dari maizena, bukan saus botolan.
ayam 90 1 potong; brokoli 90 5 kuntum; maizena 6 2 sendok teh; nasi 60; jahe; garam; ~Air: 1 gelas
Rebus potongan ayam dan jahe dengan sedikit garam. @10
Masukkan brokoli dan masak sampai lunak. @5
Tuang maizena yang sudah dilarutkan. Aduk sampai kental. Sajikan dengan nasi. @2

ayam-gulung | Ayam gulung bayam | SM | 45 | iris #f6e0c0
Cantik kalau diiris, dan tetap lembut.
ayam 110 1 potong besar; bayam 50 ½ genggam; wortel 30 ¼ buah; nasi 50; garam
Pipihkan ayam dan beri garam. Rebus bayam dan wortel sebentar. @3
Taruh sayuran di atas ayam, gulung rapat, lalu bungkus dengan daun pisang.
Kukus sampai bagian tengahnya matang. @28
Diamkan sebentar, lalu iris. Sajikan dengan nasi. @5

tahu-ayam-cincang | Tahu sutra ayam cincang | SM | 20 | kuah #d9a05c
Seperti mapo tahu, tapi tidak pedas.
sutra 150 ½ kotak; ayam 60 4 sendok makan = Dada ayam cincang; kecap 10 2 sendok teh; maizena 5 1 ½ sendok teh; nasi 60; jahe; ~Air: 1 gelas
Masak ayam cincang, jahe, kecap, dan air sampai matang. @8
Masukkan potongan tahu sutra pelan-pelan. @4
Kentalkan dengan maizena yang sudah dilarutkan. Sajikan dengan nasi. @2

pepes-ayam | Pepes ayam kemangi | SM | 50 | bungkus
Kemangi memberi wangi tanpa rasa pedas.
ayam 100 1 potong; jamur 40 ½ genggam; nasi 60; kemangi; kunyit; garam; daun
Cincang kasar ayam dan suwir jamur.
Campur dengan kunyit, garam, dan kemangi, lalu bungkus dengan daun pisang.
Kukus sampai matang. Sajikan dengan nasi. @35

ayam-labu-kuning | Ayam masak labu kuning | S | 30 | nasi #f5a637
Labu yang hancur membuat kuahnya kental.
ayam 90 1 potong; labu 130 1 potong besar; buncis 40 5 batang; nasi 50; garam; ~Air: 1 ½ gelas
Rebus potongan ayam sampai setengah matang. @8
Masukkan labu dan buncis. Masak sampai labunya mulai hancur. @15
Aduk pelan dan beri sejumput garam. Sajikan dengan nasi.

ayam-semi | Ayam jagung semi | SM | 20 | nasi
Renyah dan manis, tanpa saus tiram.
ayam 90 1 potong; semi 70 5 buah; caisin 50 1 genggam; nasi 60; kecap 5 1 sendok teh; garam; ~Air: ½ gelas
Masak irisan ayam dengan air sampai berubah warna. @6
Masukkan jagung semi. Tutup wajan. @6
Masukkan caisin, kecap, dan garam. Sajikan dengan nasi. @2

sate-ayam | Sate ayam kecap wajan | S | 30 | sate
Tanpa sambal kacang yang berlemak.
ayam 100 1 potong; kecap 12 1 sendok makan; madu 5 1 sendok teh; timun 60 ⅓ buah; nasi 60; garam
Potong dadu ayam, lalu rendam dengan kecap, madu, dan garam. @10
Tusuk ayam ke tusuk sate.
Masak di wajan antilengket tertutup dengan api kecil. Balik sampai matang, jangan sampai gosong. Sajikan dengan nasi dan timun. @12

nugget-kukus | Nugget ayam kukus | SC | 40 | kotak #f0c376
Tidak digoreng dan bisa disimpan di freezer.
ayam 80 5 sendok makan = Dada ayam cincang; wortel 30 3 sendok makan, diparut; oat 20 2 sendok makan; telur 28 ½ butir; garam
Campur semua bahan, lalu ratakan di wadah tahan panas.
Kukus sampai padat dan matang. @22
Dinginkan sebentar, lalu potong-potong.
Hangatkan di wajan kering kalau suka bagian luarnya agak kering. @4

opor-susu | Opor ayam susu | S | 40 | kuah #f8dc8c
Rasa opor untuk Lebaran, tanpa santan dan bawang.
ayam 100 1 potong; kentang 80 1 buah kecil; susu 150 ¾ gelas; kunyit; jahe; garam; ~Daun salam: 1 lembar; nasi 40; ~Air: 1 ½ gelas
Rebus ayam, kentang, kunyit, jahe, dan daun salam sampai empuk. @25
Kecilkan api, tuang susu, dan beri garam. Aduk pelan tanpa mendidih. Sajikan dengan nasi. @5

galantin | Galantin ayam kukus | SM | 50 | iris #e6b888
Bisa dibuat sekaligus untuk beberapa kali makan.
ayam 90 6 sendok makan = Dada ayam cincang; oat 20 2 sendok makan; telur 28 ½ butir; buncis 50 6 batang; kentang 80 1 buah kecil; kecap 5 1 sendok teh; garam
Campur ayam, oatmeal, telur, dan garam. Gulung dengan daun pisang.
Kukus sampai matang. @30
Rebus kentang dan buncis sampai empuk. @12
Iris galantin. Sajikan dengan sayur dan sedikit kecap encer.

semur-daging | Semur daging kentang | S | 85 | nasi #7a3d17
Dimasak lama dengan api kecil sampai lembut.
sapi 80 1 potong; kentang 100 1 buah kecil; kecap 15 1 sendok makan; nasi 50; jahe; ~Daun salam: 1 lembar; ~Air: 4 gelas
Rebus daging, jahe, dan daun salam sampai empuk. Buang lemak yang mengapung. @55
Masukkan kentang dan kecap. Masak sampai kentang empuk dan kuahnya sedikit. Sajikan dengan nasi. @20

sapi-brokoli | Sapi brokoli | S | 30 | nasi #c98f58
Dagingnya diiris tipis supaya mudah dikunyah.
sapi 80 1 potong kecil; brokoli 90 5 kuntum; nasi 60; kecap 5 1 sendok teh; maizena 4 1 sendok teh; jahe; garam; ~Air: 1 gelas
Iris daging setipis mungkin, melawan serat.
Masak daging, jahe, dan air di wajan tertutup sampai empuk. @15
Masukkan brokoli, kecap, dan sejumput garam. @5
Kentalkan dengan maizena yang sudah dilarutkan. Sajikan dengan nasi. @2

bola-daging | Bola daging kukus wortel | SM | 40 | bola #a56a44
Wortel membuat dagingnya tetap lembap.
sapi 80 5 sendok makan = Daging sapi giling tanpa lemak; wortel 40 ½ buah, diparut; oat 15 2 sendok makan; nasi 50; sawi 50 1 genggam; garam
Campur daging, wortel, oatmeal, dan garam. Bentuk bola.
Kukus sampai bagian tengahnya tidak merah lagi. @22
Kukus sawi sebentar. Sajikan dengan nasi. @3

sapi-kacang-panjang | Oseng sapi kacang panjang | S | 30 | nasi
Dioseng dengan kaldu, bukan minyak.
sapi 70 5 sendok makan = Daging sapi cincang tanpa lemak; kacangpanjang 80 6 batang; kecap 8 2 sendok teh; nasi 60; garam; ~Air: 1 gelas
Masak daging cincang dengan air sampai matang. Buang lemaknya. @10
Masukkan kacang panjang potong pendek dan kecap. @12
Beri sejumput garam dan masak sampai airnya hampir habis. Sajikan dengan nasi.

perkedel-kentang | Perkedel kentang wajan | SC | 40 | cakram #e8bb52
Dipanggang di wajan antilengket, bukan digoreng.
kentang 180 1 buah besar; sapi 40 3 sendok makan = Daging sapi giling tanpa lemak; telur 28 ½ butir; seledri; garam
Kukus kentang sampai empuk, lalu haluskan. @15
Masak daging giling dengan 2 sendok makan air sampai matang. @5
Campur semuanya dan bentuk bulat pipih.
Panggang di wajan antilengket dengan api kecil. Balik setelah agak kering. @10

bistik-jawa | Bistik jawa | S | 75 | nasi #a8652f
Kuah kecap encer dengan sayuran rebus.
sapi 80 1 potong; kentang 120 1 buah; buncis 40 5 batang; wortel 40 ½ buah; kecap 12 1 sendok makan; garam; ~Air: 4 gelas
Rebus daging sampai empuk, lalu iris. Buang lemak yang mengapung. @50
Masak daging dengan kecap dan segelas kaldunya. @8
Rebus kentang, buncis, dan wortel dengan sejumput garam sampai empuk. @12

bandeng-kunyit | Bandeng kukus kunyit | SM | 35 | ikan #f1b93a
Bandeng tanpa duri memudahkan makan dengan tenang.
bandeng 100 1 potong = Bandeng tanpa duri; kacangpanjang 60 5 batang; nasi 60; kunyit; garam; jahe
Lumuri ikan dengan kunyit, garam, dan jahe. Diamkan. @5
Kukus ikan sampai matang. @18
Kukus kacang panjang sampai empuk. Sajikan dengan nasi. @8

tongkol-suwir | Tongkol suwir kemangi | S | 30 | nasi
Versi tidak pedas dari tongkol suwir.
tongkol 100 1 potong; kemangi; labusiam 80 ⅓ buah; nasi 60; kecap 5 1 sendok teh; garam
Kukus ikan dan labu siam sampai matang. @18
Suwir ikan dan buang durinya.
Masak ikan dengan kecap, garam, dan 4 sendok makan air. Masukkan kemangi terakhir. Sajikan dengan nasi. @4

kembung-panggang | Kembung panggang wajan | S | 30 | ikan #e5b04a
Ikan kembung murah dan tinggi protein.
kembung 110 1 ekor sedang; timun 50 ¼ buah; bayam 60 1 genggam; nasi 60; kunyit; garam
Lumuri ikan dengan kunyit dan garam. Diamkan. @5
Panggang di wajan antilengket tertutup dengan api kecil. Balik sekali. @15
Rebus bayam sebentar. Sajikan dengan nasi dan timun. @2

tenggiri-kukus | Tenggiri kukus wortel | SM | 25 | ikan
Dagingnya padat dan durinya mudah dipisah.
tenggiri 100 1 potong; wortel 60 1 buah kecil; kapri 40 8 polong; nasi 60; jahe; garam
Beri ikan garam dan jahe.
Kukus ikan dan wortel sampai matang. @15
Masukkan kapri dan kukus sebentar. Sajikan dengan nasi. @3

otak-otak | Otak-otak tenggiri kukus | SC | 40 | bungkus
Tanpa santan dan dimakan tanpa saus kacang.
tenggiri 90 1 potong = Ikan tenggiri giling; sagu 15 1 ½ sendok makan; telur 28 ½ butir; susu 30 2 sendok makan; garam; daun
Campur ikan, telur, susu, garam, dan tepung sagu sampai lengket.
Bungkus memanjang dengan daun pisang.
Kukus sampai padat dan matang. @22

dori-labu | Dori saus labu | SM | 25 | ikan #f7a63a
Saus labunya manis lembut untuk ikan tawar.
dori 110 1 potong = Fillet ikan dori; labu 100 1 potong; susu 50 3 sendok makan; brokoli 50 3 kuntum; nasi 50; garam
Kukus labu, ikan, dan brokoli sampai matang. @14
Haluskan labu dengan susu dan garam.
Hangatkan sausnya, lalu siramkan ke ikan. Sajikan dengan nasi. @3

pepes-lele | Pepes lele | S | 55 | bungkus
Lele yang tidak digoreng ternyata sangat lembut.
lele 110 1 ekor kecil; nasi 60; kemangi; kunyit; jahe; garam; daun
Bersihkan lele, lalu lumuri dengan kunyit, jahe, dan garam. @5
Taruh kemangi, lalu bungkus dengan daun pisang.
Kukus sampai benar-benar matang. Sajikan dengan nasi. @40

bawal-kecap | Bawal kuah kecap | S | 30 | ikan #8a4f20
Kuahnya encer supaya tidak terlalu manis.
bawal 110 1 potong; kecap 12 1 sendok makan; sawi 60 1 genggam; nasi 60; jahe; ~Air: 1 ½ gelas
Didihkan air, kecap, dan jahe.
Masukkan ikan. Masak dengan api kecil sampai matang. @15
Masukkan sawi sebentar. Sajikan dengan nasi. @3

kerapu-tim | Kerapu tim jamur | M | 30 | ikan
Ikan putih yang sangat rendah lemak.
kerapu 110 1 potong; merang 50 5 buah; sutra 80 ⅓ kotak; nasi 50; jahe; kecap 5 1 sendok teh
Tata tahu, ikan, jamur, dan jahe di piring tahan panas.
Siram dengan kecap dan 3 sendok makan air.
Tim sampai ikan mudah hancur. Sajikan dengan nasi. @18

cakalang-wortel | Cakalang suwir wortel | S | 30 | nasi
Cocok untuk bekal karena tidak berkuah.
cakalang 90 1 potong; wortel 60 1 buah kecil; nasi 60; kemangi; garam
Kukus ikan sampai matang, lalu suwir. @15
Masak wortel iris korek api dengan 5 sendok makan air. @6
Masukkan ikan, kemangi, dan sejumput garam. Aduk rata. Sajikan dengan nasi. @3

teri-tahu | Tahu kukus teri segar | SM | 25 | kotak #fff0cc
Teri segar tinggi kalsium dan tidak asin seperti teri kering.
tahu 120 1 potong besar; teri 50 3 sendok makan = Ikan teri segar; telur 28 ½ butir; nasi 50; seledri; garam
Haluskan tahu, lalu campur dengan teri, telur, seledri, dan sedikit garam.
Tuang ke wadah tahan panas.
Kukus sampai padat dan matang. Sajikan dengan nasi. @18

udang-brokoli | Udang brokoli | SM | 20 | nasi
Matang dalam hitungan menit.
udang 100 9 ekor, dikupas; brokoli 90 5 kuntum; nasi 60; jahe; garam; maizena 4 1 sendok teh; ~Air: 1 gelas
Didihkan air dan jahe, lalu masak brokoli. @5
Masukkan udang. Masak sampai seluruhnya merah muda. @4
Kentalkan dengan maizena yang sudah dilarutkan dan beri garam. Sajikan dengan nasi. @2

udang-tahu-kukus | Tahu kukus isi udang | SM | 30 | kotak #fff3d6
Tahunya jadi wadah untuk isian udang.
tahu 150 2 potong; udang 60 5 ekor, dicincang; wortel 20 2 sendok makan, diparut; nasi 40; maizena 4 1 sendok teh; garam
Keruk sedikit bagian tengah tahu.
Campur udang, wortel, maizena, dan garam. Isikan ke tahu.
Kukus sampai udangnya matang. Sajikan dengan nasi. @15

udang-labu-siam | Labu siam masak udang | S | 25 | nasi #f7e3cf
Labu siam menyerap gurihnya udang.
udang 80 7 ekor, dikupas; labusiam 130 ½ buah; soun 20 ⅓ keping; nasi 40; garam; ~Air: 1 ½ gelas
Potong labu siam seperti korek api. Rebus sampai empuk. @10
Masukkan udang dan soun yang sudah direndam. @5
Beri sejumput garam. Sajikan dengan nasi.

siomay | Siomay ikan kukus | SC | 45 | siomay
Dimakan dengan sedikit kecap, tanpa saus kacang.
tenggiri 80 1 potong = Ikan tenggiri giling; sagu 20 2 sendok makan; labusiam 40 3 sendok makan, diparut; terigu 20 2 sendok makan; kentang 60 ½ buah; garam
Campur ikan, labu siam yang sudah diperas, tepung sagu, dan garam.
Buat kulit dari terigu dan sedikit air, gilas tipis, lalu isi dengan adonan ikan.
Kukus bersama potongan kentang sampai matang. @25

pempek-rebus | Pempek rebus | C | 35 | bola #f3e6d3
Direbus saja dan dimakan tanpa cuko yang asam.
tenggiri 80 1 potong = Ikan tenggiri giling; sagu 35 4 sendok makan; timun 50 ¼ buah; kecap 5 1 sendok teh; garam
Campur ikan, garam, dan 2 sendok makan air. Masukkan tepung sagu, aduk secukupnya saja.
Bentuk lonjong kecil-kecil.
Rebus sampai mengapung dan matang. @15
Sajikan dengan timun dan sedikit kecap.

perkedel-ikan | Perkedel ikan wajan | SM | 30 | cakram #d9a35c
Renyah tipis di luar tanpa minyak.
cakalang 80 1 potong; kentang 100 1 buah kecil; telur 28 ½ butir; seledri; garam; sawi 50 1 genggam
Kukus ikan, kentang, dan sawi sampai matang. @14
Haluskan ikan dan kentang. Campur dengan telur, seledri, dan garam.
Bentuk pipih, lalu panggang di wajan antilengket sampai kedua sisinya kering. @9

tuna-kapri | Steak tuna kapri | S | 20 | ikan
Tuna dimasak sampai matang di tengah, bukan setengah mentah.
tuna 110 1 potong; kapri 60 12 polong; kentang 120 1 buah; garam
Kukus potongan kentang sampai empuk. @12
Beri tuna garam. Panggang di wajan antilengket tertutup sampai matang dua sisi. @8
Kukus kapri di sisa waktu kentang.

tahu-bakso | Tahu bakso kukus | SC | 35 | kotak #e8c07d
Jajanan yang aman karena tidak digoreng.
tahu 150 2 potong; sapi 50 3 sendok makan = Daging sapi giling tanpa lemak; sagu 8 1 sendok makan; garam
Campur daging, tepung sagu, dan garam sampai lengket.
Belah tahu, keruk sedikit, lalu isi dengan adonan daging.
Kukus sampai isinya matang. @22

tahu-isi-sayur | Tahu isi sayur kukus | SC | 30 | kotak #fbe3ae
Isian wortel dan taoge yang direbus matang.
tahu 150 2 potong; wortel 40 ½ buah, diparut; taoge 40 1 genggam; soun 10 sedikit; garam
Rendam soun, lalu potong pendek.
Masak wortel, taoge, soun, garam, dan 3 sendok makan air sampai lunak. @6
Isikan ke tahu, lalu kukus. @12

tempe-bacem | Tempe bacem rebus | SM | 40 | nasi #8a4f20
Manis gurih, berhenti di tahap ungkep tanpa digoreng.
tempe 80 3 potong; gulaaren 10 2 sendok teh; kecap 5 1 sendok teh; bayam 60 1 genggam; nasi 60; garam; ~Daun salam: 1 lembar; ~Air: 1 ½ gelas
Masak tempe dengan air, gula aren, kecap, garam, dan daun salam sampai airnya hampir habis. @28
Rebus bayam sebentar. Sajikan dengan nasi. @2

orek-tempe | Orek tempe basah | S | 20 | nasi
Tidak pedas dan tidak berminyak.
tempe 80 1 papan kecil; buncis 40 5 batang; kecap 12 1 sendok makan; nasi 60; garam; ~Daun salam: 1 lembar; ~Air: ¾ gelas
Potong tempe seperti korek api.
Masak tempe, air, dan daun salam. @7
Masukkan buncis iris, kecap, dan garam. Masak sampai airnya meresap. Sajikan dengan nasi. @8

bola-tempe | Bola tempe kukus | SC | 35 | bola #c99a5a
Tempe tumbuk yang lembut dan mudah dimakan.
tempe 80 3 potong; wortel 30 3 sendok makan, diparut; telur 28 ½ butir; oat 15 2 sendok makan; garam
Kukus tempe supaya tidak langu, lalu haluskan. @8
Campur dengan bahan lain dan bentuk bola.
Kukus lagi sampai padat. @15

steak-tempe | Steak tempe jamur | S | 30 | nasi #a8652f
Lauk nabati yang rasanya seperti steak.
tempe 90 1 potong tebal; merang 60 6 buah; kentang 120 1 buah; kecap 10 2 sendok teh; maizena 4 1 sendok teh; garam; ~Air: 1 gelas
Beri tempe sejumput garam. Kukus bersama kentang sampai empuk. @15
Masak jamur, kecap, dan air. Kentalkan dengan maizena. @7
Panggang tempe sebentar di wajan kering, lalu siram saus jamur. @4

tahu-kecap | Tahu kecap taoge | SM | 20 | nasi #a8652f
Taogenya dimasak sampai matang supaya aman untuk perut.
tahu 130 1 potong besar; taoge 50 1 genggam; kecap 12 1 sendok makan; nasi 60; seledri; ~Air: ¾ gelas
Rebus tahu, lalu potong dadu. @5
Masak kecap, air, dan tahu sampai meresap. @6
Masukkan taoge dan seledri. Masak sampai taogenya layu. Sajikan dengan nasi. @4

pepes-tempe | Pepes tempe jamur | SM | 45 | bungkus
Tempe dan jamur saling melengkapi rasa gurihnya.
tempe 80 3 potong; jamur 60 1 genggam; nasi 60; kemangi; kunyit; garam; daun
Potong dadu tempe dan suwir jamur.
Campur dengan kunyit, garam, dan kemangi, lalu bungkus dengan daun pisang.
Kukus sampai wangi. Sajikan dengan nasi. @30

bola-tahu-bayam | Bola tahu bayam kuah jahe | M | 30 | kuah #e9efc8
Lauk dan sayur jadi satu dalam bola kecil.
tahu 120 1 potong besar; bayam 40 ½ genggam; maizena 10 1 sendok makan; nasi 50; jahe; garam; ~Air: 2 ½ gelas
Rebus bayam sebentar, peras, lalu cincang. @2
Haluskan tahu. Campur dengan bayam, maizena, dan garam, lalu bentuk bola.
Didihkan air, jahe, dan garam. Masak bola tahu sampai mengapung. Sajikan dengan nasi. @10

edamame-tahu | Tumis air edamame tahu | S | 20 | nasi
Dua sumber protein nabati dalam satu piring.
edamame 50 4 sendok makan, tanpa kulit; tahu 100 1 potong; wortel 30 ¼ buah; nasi 60; garam; ~Air: ½ gelas
Rebus edamame sampai empuk. @8
Masak tahu, wortel, dan air di wajan. @6
Masukkan edamame dan sejumput garam. Sajikan dengan nasi. @2

kangkung-air | Kangkung tumis air tempe | S | 20 | nasi
Kangkung tanpa terasi, cabai, dan bawang.
kangkung 100 1 ikat kecil; tempe 60 2 potong; nasi 60; kecap 5 1 sendok teh; garam; ~Air: ½ gelas
Masak tempe potong dadu dengan air sampai matang. @7
Masukkan kangkung, kecap, dan garam. Aduk sampai layu dan lunak. Sajikan dengan nasi. @4

kacang-panjang-telur | Kacang panjang orak-arik telur | PS | 20 | nasi
Telur membalut sayurnya, jadi lebih gurih.
kacangpanjang 90 7 batang; telur 110 2 butir; nasi 60; garam; ~Air: ½ gelas
Iris kacang panjang tipis. Masak dengan air sampai empuk. @9
Tuang telur kocok dan garam. Aduk sampai telurnya matang. Sajikan dengan nasi. @4

bayam-puyuh | Bening bayam telur puyuh | PSM | 20 | kuah #e6eebb
Anak-anak juga biasanya suka.
bayam 80 1 genggam besar; puyuh 50 5 butir; labu 60 1 potong; nasi 50; garam; ~Air: 3 gelas
Rebus telur puyuh sampai matang, lalu kupas. @6
Rebus labu sampai empuk. @8
Masukkan bayam, telur, dan garam. Matikan api setelah bayam layu. Sajikan dengan nasi. @2

sayur-kukus | Sayur kukus telur rebus | SM | 35 | sayur
Piring penuh warna dengan bumbu garam saja.
wortel 60 1 buah kecil; buncis 60 7 batang; labusiam 80 ⅓ buah; telur 110 2 butir; kentang 100 1 buah kecil; garam
Rebus telur sampai matang. @10
Kukus kentang dan wortel. @8
Masukkan buncis dan labu siam. Kukus sampai semuanya empuk. @10
Taburi sejumput garam.

tumbuk-ikan | Kentang tumbuk ikan | SM | 30 | kotak #ffe7a0
Seperti pai ikan, tapi tanpa mentega dan oven.
kentang 200 1 buah besar; kakap 90 1 potong; wortel 40 ½ buah; susu 50 3 sendok makan; garam
Kukus kentang, ikan, dan wortel sampai matang. @17
Tumbuk kentang dengan susu hangat dan garam.
Taruh ikan suwir dan wortel di wadah, tutup dengan kentang, lalu kukus sebentar. @5

kentang-susu | Kentang ayam saus susu | S | 30 | kuah #fbf0d2
Saus putih yang ringan tanpa krim.
kentang 180 1 buah besar; ayam 80 1 potong; susu 120 ½ gelas; maizena 6 2 sendok teh; kapri 30 6 polong; garam; ~Air: 1 gelas
Rebus kentang dan ayam sampai empuk. @15
Masukkan kapri. Kecilkan api. @3
Tuang susu dan maizena yang sudah dilarutkan. Aduk sampai kental dan beri garam. @4

tumbuk-kembang-kol | Kembang kol tumbuk ayam | M | 25 | bubur #fbf3dc
Pengganti nasi yang ringan untuk malam hari.
kembangkol 180 10 kuntum; ayam 90 1 potong; susu 40 2 ½ sendok makan; wortel 30 ¼ buah; garam
Kukus kembang kol, ayam, dan wortel sampai lunak. @18
Tumbuk kembang kol dengan susu dan garam.
Suwir ayam, lalu taruh di atasnya bersama wortel.

labu-madu-isi | Labu madu kukus isi ayam | S | 45 | krim #ff9f2e
Labunya jadi mangkuk yang bisa ikut dimakan.
labumadu 250 ½ buah; ayam 80 5 sendok makan = Dada ayam cincang; bayam 30 beberapa helai; nasi 30; garam
Belah labu madu dan buang bijinya. Kukus sampai setengah empuk. @12
Masak ayam cincang, bayam, dan garam dengan sedikit air. @7
Isikan ayam dan nasi ke labu, lalu kukus sampai labunya empuk. @15

tim-labu-air | Tim labu air ayam | M | 40 | kuah #eef2d0
Sangat ringan, cocok saat perut terasa penuh.
labuair 200 1 potong besar; ayam 80 5 sendok makan = Dada ayam cincang; kuping 20 2 lembar; nasi 40; jahe; garam
Potong labu air tebal dan keruk tengahnya.
Isi dengan campuran ayam, jamur kuping cincang, jahe, dan garam.
Kukus sampai labunya bening dan ayam matang. Kuahnya keluar sendiri. Sajikan dengan nasi. @25

selada-ayam | Selada gulung ayam | SM | 25 | gulung #8fc063
Dibungkus daun selada, bukan kulit goreng.
selada 60 4 lembar; ayam 80 1 potong; soun 25 ½ keping; wortel 30 3 sendok makan, diparut; kecap 5 1 sendok teh
Rebus ayam dan wortel sampai matang, lalu suwir ayam. @14
Rendam soun di air panas sampai lembut. @4
Campur isian dengan kecap, lalu gulung dengan daun selada.

soto-tahu | Soto tahu taoge | S | 25 | kuah #f4cd55
Soto tanpa daging untuk hari yang ringan.
tahu 130 1 potong besar; taoge 40 1 genggam; soun 25 ½ keping; nasi 40; seledri; kunyit; jahe; garam; ~Air: 3 gelas
Didihkan air, kunyit, dan jahe. Masukkan tahu. @8
Masukkan taoge dan sejumput garam, lalu masak sampai matang. @4
Tata nasi dan soun yang sudah direndam. Siram dengan kuah dan taburi seledri.

mi-telur-sayur | Mi rebus telur sayur | PM | 20 | kuah #f3d98f
Pakai bumbu sendiri, bukan bumbu instan.
mi 55 1 keping; telur 55 1 butir; sawiputih 60 2 lembar; wortel 30 ¼ buah; garam; ~Air: 3 gelas
Rebus wortel, lalu masukkan mi. @6
Masukkan sawi putih. @3
Tuang telur kocok dan masak sampai matang. Beri sejumput garam. @2

ubi-pisang | Bola ubi ungu isi pisang | C | 30 | bola #8b5fc0
Kejutan pisang di tengah bola ungu.
ubiungu 130 1 buah kecil; pisang 50 ½ buah; susu 15 1 sendok makan
Kukus ubi ungu sampai empuk. @18
Haluskan dengan susu.
Ambil sedikit adonan, isi dengan sepotong pisang, lalu bulatkan.

getuk | Getuk singkong | C | 40 | kotak #f6e6a8
Jajanan pasar tanpa taburan kelapa.
singkong 130 1 potong besar; gulaaren 15 1 sendok makan, disisir; garam
Kupas singkong sampai lapisan dalam kulitnya terbuang, lalu potong-potong.
Kukus sampai benar-benar empuk. @30
Tumbuk selagi panas bersama gula aren dan sejumput garam.
Padatkan, lalu potong kotak.

nagasari | Nagasari pisang | C | 45 | bungkus
Santannya diganti susu rendah lemak.
tepungberas 35 4 sendok makan; susu 150 ¾ gelas; pisangraja 60 1 buah = Pisang raja; madu 7 1 sendok teh; garam; daun
Masak tepung beras, susu, madu, dan garam sambil diaduk sampai kental. @6
Taruh adonan di daun pisang, beri sepotong pisang, lalu bungkus.
Kukus sampai padat. @25

puding-labu | Puding labu kuning | C | 25 | puding #f9a83c
Manis dan lembut, warnanya dari labu asli.
labu 120 1 potong; susu 150 ¾ gelas; agar 2 ½ sendok teh; madu 10 ½ sendok makan
Kukus labu sampai empuk, lalu haluskan dengan susu. @12
Masak dengan agar-agar sambil diaduk sampai mendidih. @5
Aduk madu, tuang ke cetakan, lalu biarkan mengeras sekitar 1 jam.

puding-jagung | Puding jagung | C | 25 | puding #ffd84f
Rasa jagung manisnya terasa tanpa banyak gula.
jagung 100 1 buah kecil, dipipil; susu 150 ¾ gelas; agar 2 ½ sendok teh; madu 7 1 sendok teh
Rebus jagung sampai empuk. Haluskan dengan susu, lalu saring. @10
Masak dengan agar-agar sampai mendidih. @5
Aduk madu dan tuang ke cetakan. Tunggu mengeras sekitar 1 jam.

agar-melon | Agar-agar melon | C | 15 | puding #bfe58a
Segar, tapi tidak perlu dimakan terlalu dingin.
melon 150 1 potong besar; agar 2 ½ sendok teh; madu 7 1 sendok teh; ~Air: 1 gelas
Haluskan separuh melon. Potong dadu sisanya.
Masak air dan agar-agar sampai mendidih. @5
Masukkan melon halus dan madu. Tuang ke cetakan berisi potongan melon.
Biarkan mengeras sekitar 1 jam.

puding-kedelai | Puding susu kedelai | C | 15 | puding #f6ead0
Pilihan kalau kamu tidak cocok dengan susu sapi.
susukedelai 220 1 gelas = Susu kedelai tawar; agar 2 ½ sendok teh; gulaaren 10 2 sendok teh
Masak susu kedelai dan agar-agar sambil diaduk sampai mendidih. @6
Tuang ke mangkuk dan biarkan mengeras sekitar 1 jam.
Siram dengan gula aren yang dilelehkan dengan sedikit air. @2

puding-ubi-ungu | Puding ubi ungu | C | 30 | puding #9a6be8
Dua sendok sudah terasa mengenyangkan.
ubiungu 90 1 potong; susu 180 1 gelas kecil; agar 2 ½ sendok teh; madu 7 1 sendok teh
Kukus ubi ungu, lalu haluskan dengan susu. @15
Masak dengan agar-agar sampai mendidih. @5
Aduk madu, tuang ke cetakan, dan tunggu mengeras sekitar 1 jam.

puding-naga | Puding buah naga | C | 15 | puding #e0368c
Warnanya merah muda tanpa pewarna.
naga 130 ⅓ buah; susu 120 ½ gelas; agar 2 ½ sendok teh; madu 7 1 sendok teh
Haluskan buah naga.
Masak susu dan agar-agar sampai mendidih, lalu matikan api. @5
Aduk buah naga dan madu. Tuang ke cetakan dan tunggu mengeras sekitar 1 jam.

hunkwe-pisang | Kue hunkwe pisang | C | 25 | kotak #d9f0c0
Kenyal dan lembut, dibuat tanpa santan.
hunkwe 25 3 sendok makan = Tepung hunkwe; susu 200 1 gelas kecil; pisang 60 ½ buah; madu 10 ½ sendok makan; garam
Kukus pisang sebentar, lalu iris. @5
Larutkan hunkwe dengan susu dan garam. Masak sambil terus diaduk sampai kental dan bening. @7
Aduk madu dan pisang, tuang ke wadah, lalu tunggu dingin sebelum dipotong.

kolak-pisang | Kolak pisang susu | C | 25 | kuah #d8a566
Kolak yang tetap gurih tanpa santan.
kepok 100 1 buah besar = Pisang kepok; susu 120 ½ gelas; gulaaren 15 1 sendok makan; ~Daun pandan: 1 lembar; ~Air: 1 gelas
Didihkan air, gula aren, dan pandan. @4
Masukkan potongan pisang. Masak dengan api kecil sampai empuk. @8
Matikan api, tunggu sebentar, lalu tuang susu hangat.

kolak-ubi | Kolak ubi kolang-kaling | C | 35 | kuah #c98a4a
Kolang-kaling memberi rasa kenyal dan hampir tanpa lemak.
ubikuning 100 1 potong = Ubi kuning; kolang 50 5 butir; susu 100 ½ gelas; gulaaren 15 1 sendok makan; ~Daun pandan: 1 lembar; ~Air: 1 ½ gelas
Rebus kolang-kaling sampai empuk. @12
Masukkan ubi, gula aren, dan pandan. Masak sampai ubinya empuk. @12
Matikan api, lalu tuang susu hangat.

setup-pir | Setup pir jahe | C | 20 | kuah #f0dfae
Pir hangat berkuah, enak saat udara dingin.
pir 170 1 buah; madu 7 1 sendok teh; jahe; ~Air: 1 ½ gelas
Kupas pir, lalu potong besar.
Rebus dengan jahe sampai pir lembut. @12
Buang jahenya. Beri madu setelah agak hangat.

smoothie-pisang-oat | Smoothie pisang oat | PC | 10 | gelas #f3dfa8
Sarapan cepat yang bisa diminum.
pisang 100 1 buah; oat 25 3 sendok makan; susu 200 1 gelas kecil
Rendam oatmeal dengan susu hangat supaya lembut. @5
Blender dengan pisang sampai halus. Minum pelan-pelan.

smoothie-pepaya | Smoothie pepaya yogurt | PC | 5 | gelas #ff9f5a
Lembut, manis, dan tidak perlu gula.
pepaya 150 1 potong; yogurt 100 ½ gelas; susu 50 3 sendok makan
Potong pepaya matang.
Blender dengan yogurt tawar dan susu sampai halus. Lewati kalau yogurt membuatmu perih.

smoothie-naga | Smoothie buah naga pisang | PC | 5 | gelas #e0368c
Kental, jadi terasa mengenyangkan.
naga 120 ⅓ buah; pisang 80 1 buah kecil; susu 150 ¾ gelas
Kupas buah naga dan pisang.
Blender dengan susu sampai halus. Minum pelan-pelan.

susu-melon | Susu melon | C | 5 | gelas #cfeaa0
Melon termasuk buah yang rendah asam.
melon 150 1 potong besar; susu 150 ¾ gelas; madu 5 1 sendok teh
Blender semua bahan sampai halus.
Minum sejuk, jangan pakai banyak es.

kedelai-jahe | Susu kedelai jahe | CP | 10 | gelas #f6e7c6
Hangat di perut tanpa susu sapi.
susukedelai 220 1 gelas = Susu kedelai tawar; madu 7 1 sendok teh; jahe
Panaskan susu kedelai dan jahe dengan api kecil. @6
Buang jahenya. Beri madu setelah agak hangat.

susu-kunyit | Susu kunyit madu | C | 10 | gelas #f8cb45
Minuman hangat sore hari. Jangan diminum tepat sebelum tidur.
susu 200 1 gelas kecil; madu 7 1 sendok teh; ~Kunyit bubuk: ¼ sendok teh; ~Kayu manis bubuk: sejumput
Aduk kunyit dan kayu manis ke susu.
Hangatkan dengan api kecil tanpa mendidih. @5
Beri madu setelah agak hangat.

wedang-jahe | Wedang jahe kurma | C | 15 | gelas #d99a48
Jahenya sedikit saja supaya tidak terasa panas di dada.
kurma 30 3 butir; ~Jahe: 3 iris tipis; ~Air: 1 ½ gelas
Buang biji kurma.
Rebus kurma dan jahe dengan api kecil. @10
Saring jahenya. Minum selagi hangat.

kelapa-melon | Air kelapa melon | C | 10 | gelas #eaf5d5
Pengganti minuman bersoda yang bikin begah.
kelapaair 200 1 gelas = Air kelapa muda; melon 80 1 potong; kelapamuda 20 1 sendok makan = Daging kelapa muda
Serut melon dan kelapa muda.
Campur dengan air kelapa. Minum tanpa gula.

jus-wortel-apel | Jus wortel apel kukus | C | 20 | gelas #ff9238
Buahnya dikukus dulu supaya lebih lembut di lambung.
wortel 80 1 buah; apel 100 1 buah kecil; ~Air: 1 gelas
Kukus wortel dan apel tanpa kulit sampai lunak. @12
Blender dengan air matang sampai halus.

jus-timun-melon | Jus timun melon | C | 5 | gelas #bfe58a
Banyak air dan sangat ringan.
timun 100 ½ buah; melon 120 1 potong; ~Air: ½ gelas
Kupas timun dan buang bijinya.
Blender dengan melon dan air matang. Tidak perlu gula.

edamame-rebus | Edamame rebus | C | 15 | sayur
Camilan asin yang tinggi protein.
edamame 80 1 mangkuk kecil; garam
Cuci edamame.
Rebus dengan sejumput garam sampai empuk. @8
Tiriskan dan makan selagi hangat.

jagung-susu | Jagung pipil susu | C | 20 | krim #ffe79a
Seperti jasuke, tanpa keju dan mentega.
jagung 130 1 buah, dipipil; susu 60 4 sendok makan; madu 5 1 sendok teh
Kukus jagung pipil sampai empuk. @13
Aduk dengan susu hangat dan sedikit madu.

bengkuang | Bengkuang dan pepaya potong | C | 10 | buah
Satu renyah, satu lembut.
bengkuang 120 ½ buah; pepaya 120 1 potong
Kupas bengkuang dan pepaya, lalu cuci.
Potong seukuran sekali suap. Makan tanpa bumbu rujak.

sawo | Sawo matang | C | 5 | buah
Manis alami dan tidak asam. Pilih yang benar-benar matang.
sawo 130 2 buah
Cuci sawo, belah, lalu buang bijinya.
Makan dagingnya dengan sendok.

serut-blewah | Blewah serut madu | C | 10 | kuah #ffd3a0
Berair dan rendah kalori.
blewah 200 1 potong besar; madu 7 1 sendok teh; ~Air: ½ gelas
Belah blewah dan buang bijinya. Serut dagingnya.
Campur dengan air matang sejuk dan madu.

kesemek | Kesemek potong | C | 5 | buah
Teksturnya lembut dan rasanya seperti madu.
kesemek 130 1 buah
Pilih kesemek yang matang dan tidak sepat.
Kupas, lalu potong seukuran sekali suap.

srikaya | Srikaya matang | C | 5 | buah
Lembut seperti puding dan tidak asam.
srikaya 120 1 buah kecil
Belah srikaya yang sudah empuk.
Makan dagingnya pelan-pelan dan buang semua bijinya.

lengkeng-melon | Lengkeng dan melon | C | 10 | buah
Dua buah manis dalam satu mangkuk.
lengkeng 80 8 butir; melon 120 1 potong
Kupas lengkeng dan buang bijinya.
Potong melon, lalu campur.

salad-buah | Salad buah yogurt | C | 10 | buah #fffdf8
Saus yogurt menggantikan mayones dan keju.
melon 80 1 potong kecil; pepaya 80 1 potong kecil; apel 50 ¼ buah; pisang 40 ½ buah; yogurt 80 5 sendok makan; madu 5 1 sendok teh
Potong semua buah kecil-kecil. Kupas apelnya.
Campur yogurt tawar dan madu, lalu siramkan.

sup-buah | Sup buah susu | C | 10 | kuah #fde8ee
Tanpa sirup dan soda.
semangka 100 1 potong; melon 100 1 potong; naga 50 1 potong kecil; susu 120 ½ gelas; madu 5 1 sendok teh
Potong buah atau bentuk bulat dengan sendok.
Campur susu dan madu, lalu tuang ke buah. Sajikan sejuk, tidak perlu es.

sukun-kukus | Sukun kukus | CP | 30 | iris #f4e4a0
Umbi bukan, roti bukan, tapi sama mengenyangkannya.
sukun 160 2 potong; garam
Kupas sukun tua, buang bagian tengahnya, lalu potong.
Kukus sampai empuk. @22
Taburi sejumput garam.

tahu-jahe | Kembang tahu jahe | CP | 15 | kuah #d9a860
Tahu sutra lembut dalam kuah jahe manis.
sutra 180 1 kotak kecil; gulaaren 15 1 sendok makan; ~Jahe: 3 iris tipis; ~Daun pandan: 1 lembar; ~Air: 1 gelas
Rebus air, gula aren, jahe, dan pandan. @7
Kukus tahu sutra sampai hangat. @5
Sendokkan tahu tipis-tipis, lalu siram dengan kuah tanpa jahenya.

bolu-pisang | Bolu pisang kukus | C | 45 | kotak #d9a14e
Tanpa mentega dan minyak, manisnya dari pisang matang.
terigu 40 4 ½ sendok makan; pisang 90 1 buah; telur 55 1 butir; susu 30 2 sendok makan; madu 10 ½ sendok makan; ~Baking powder: ½ sendok teh
Kocok telur dan madu sampai berbusa. @5
Masukkan pisang halus dan susu, lalu aduk pelan dengan terigu dan baking powder.
Kukus sampai mengembang dan tusuk gigi keluar bersih. @28

bolu-labu | Bolu labu kukus | C | 50 | kotak #f7a63a
Warna kuningnya asli dari labu.
terigu 40 4 ½ sendok makan; labu 80 1 potong; telur 55 1 butir; madu 12 1 sendok makan; ~Baking powder: ½ sendok teh
Kukus labu, lalu haluskan. @10
Kocok telur dan madu sampai berbusa. @5
Campur dengan labu, terigu, dan baking powder.
Kukus sampai matang. @28

talam-ubi | Talam ubi | C | 45 | lapis #f2913a
Dua lapis lembut, lapisan putihnya dari susu.
ubikuning 100 1 potong = Ubi kuning; tepungberas 25 3 sendok makan; susu 120 ½ gelas; gulaaren 10 2 sendok teh; maizena 5 1 ½ sendok teh; garam
Kukus ubi, lalu haluskan dengan gula aren dan separuh tepung beras. @12
Ratakan di wadah dan kukus. @8
Campur susu, sisa tepung beras, maizena, dan garam. Tuang di atasnya.
Kukus sampai padat, lalu dinginkan sebelum dipotong. @15

dadar-gulung | Dadar gulung pisang | PC | 25 | gulung #b7dd8f
Isi unti kelapa diganti pisang lembut.
terigu 30 3 ½ sendok makan; susu 80 5 sendok makan; telur 28 ½ butir; pisang 90 1 buah; ~Kayu manis bubuk: sejumput
Haluskan pisang. Masak dengan kayu manis dan 1 sendok makan air. @3
Campur terigu, susu, dan telur sampai halus.
Buat dadar tipis di wajan antilengket tanpa minyak. @8
Isi dengan pisang, lalu gulung.

lemper | Lemper ayam tanpa santan | C | 65 | bungkus
Ketannya cukup padat, jadi makan satu saja dan kunyah pelan.
ketan 45 4 sendok makan = Beras ketan putih; ayam 50 1 potong kecil; garam; daun; ~Daun salam: 1 lembar
Rendam ketan minimal 2 jam, lalu kukus sampai lembut. Perciki air panas di tengah waktu. @30
Rebus ayam dengan daun salam dan garam, lalu suwir halus. @14
Isi ketan dengan ayam, gulung, dan bungkus dengan daun pisang.
Kukus lagi supaya wangi. @10

wortel-madu | Wortel kukus madu | C | 20 | sayur
Stik manis untuk mengganti keripik.
wortel 120 1 buah besar; madu 7 1 sendok teh; garam
Potong wortel seperti stik.
Kukus sampai empuk. @14
Aduk dengan madu dan sejumput garam selagi hangat.

pisang-panggang | Pisang panggang wajan | C | 15 | gulung #f0c14b
Karamelnya dari gula alami pisang.
pisangraja 120 2 buah kecil = Pisang raja; ~Kayu manis bubuk: sejumput
Belah pisang memanjang.
Panggang di wajan antilengket kering dengan api kecil. Balik sampai kecokelatan. @8
Taburi kayu manis.

marie-pisang | Biskuit marie isi pisang | C | 5 | cakram #e3bd7d
Camilan darurat saat jam makan masih lama.
marie 24 4 keping = Biskuit marie; pisang 50 ½ buah
Haluskan pisang matang dengan garpu.
Oleskan di antara dua keping biskuit.

yogurt-kurma | Yogurt kurma oat | C | 10 | bubur #fffaf2
Ada yang lembut, ada yang renyah.
yogurt 150 ¾ gelas; kurma 25 2 butir; oat 15 2 sendok makan
Sangrai oatmeal di wajan kering sampai wangi. @4
Cincang kurma tanpa biji.
Taburkan di atas yogurt tawar. Lewati kalau yogurt membuatmu perih.

bola-singkong | Bola singkong isi ayam | C | 50 | bola #f3dc9a
Seperti combro, tapi dikukus dan tidak pedas.
singkong 120 1 potong; ayam 40 3 sendok makan = Dada ayam cincang; wortel 20 2 sendok makan, diparut; garam
Kupas bersih dan parut singkong, lalu beri sejumput garam.
Masak ayam dan wortel dengan sedikit air sampai matang. @6
Isi adonan singkong dengan ayam, lalu bulatkan.
Kukus sampai singkongnya bening dan matang. @28

kentang-yogurt | Kentang kukus saus yogurt | C | 25 | bola #e8bb52
Kentang kecil dengan saus yogurt gurih.
kentang 180 5 buah kecil; yogurt 50 3 sendok makan; seledri; garam
Cuci kentang dan kukus sampai empuk. @18
Campur yogurt tawar, seledri cincang, dan garam.
Belah kentang, lalu beri sausnya.

skotel-ubi | Skotel ubi kukus | PC | 45 | kotak #f28a3a
Lapisan ubi yang lembut dengan telur dan susu.
ubikuning 150 1 buah kecil = Ubi kuning; telur 55 1 butir; susu 80 5 sendok makan; ~Kayu manis bubuk: sejumput
Kukus ubi sampai empuk, lalu haluskan. @15
Campur dengan telur, susu, dan kayu manis.
Tuang ke wadah dan kukus sampai padat. @22

sari-kacang-hijau | Sari kacang hijau | C | 50 | gelas #b9c98a
Disaring supaya lebih lembut di perut.
kacanghijau 30 3 sendok makan; gulaaren 10 2 sendok teh; ~Daun pandan: 1 lembar; ~Air: 4 gelas
Rendam kacang hijau 4 jam, lalu buang airnya.
Rebus dengan pandan sampai pecah. @35
Blender, saring, lalu panaskan lagi dengan gula aren. @5

jali-manis | Jali-jali susu | C | 55 | bubur #fdf4e4
Minuman tradisional yang dibuat tanpa santan.
jali 30 3 sendok makan; susu 150 ¾ gelas; gulaaren 12 2 sendok teh; ~Daun pandan: 1 lembar; ~Air: 3 gelas
Rendam jali minimal 4 jam.
Rebus jali dengan pandan sampai empuk. @40
Masukkan gula aren sampai larut. Siram dengan susu hangat. @3

panekuk-labu | Panekuk labu | P | 30 | panekuk
Labu membuatnya lembap tanpa mentega.
labu 100 1 potong; terigu 30 3 ½ sendok makan; telur 55 1 butir; susu 40 2 ½ sendok makan
Kukus labu, lalu haluskan. @12
Campur semua bahan sampai rata.
Masak sesendok demi sesendok di wajan antilengket tanpa minyak. Balik setelah berlubang. @10

panekuk-kentang | Panekuk kentang wortel | PS | 30 | panekuk
Sarapan gurih dari kentang parut.
kentang 150 1 buah; wortel 40 ½ buah; telur 55 1 butir; maizena 8 1 sendok makan; garam
Parut kentang dan wortel, lalu peras airnya.
Campur dengan telur, maizena, dan garam.
Masak tipis di wajan antilengket tertutup sampai kentangnya matang. Balik sekali. @15

nasi-sorgum | Nasi sorgum ayam buncis | S | 65 | nasi #d8b48a
Mengganti nasi sesekali supaya tidak bosan.
sorgum 50 4 sendok makan; ayam 90 1 potong; buncis 60 7 batang; garam
Rendam sorgum semalaman.
Rebus sorgum sampai empuk, lalu tiriskan. @45
Kukus ayam dan buncis dengan sejumput garam. @18

capcay-udang | Sayur udang jagung semi | SM | 25 | kuah #f5e8c0
Kapri dan jagung semi memberi rasa manis.
udang 80 7 ekor, dikupas; semi 50 4 buah; kapri 40 8 polong; wortel 40 ½ buah; nasi 50; maizena 5 1 ½ sendok teh; garam; ~Air: 1 ½ gelas
Rebus wortel dan jagung semi. @8
Masukkan udang dan kapri. @4
Kentalkan dengan maizena yang sudah dilarutkan. Beri garam. Sajikan dengan nasi. @2

ayam-daun-salam | Ayam kuah daun salam | S | 45 | bungkus
Mirip garang asem, tapi tanpa belimbing wuluh dan cabai.
ayam 100 1 potong; tahu 60 1 potong; nasi 60; ~Daun salam: 2 lembar; jahe; garam; daun
Potong ayam dan tahu.
Taruh di daun pisang bersama daun salam, jahe, garam, dan 5 sendok makan air, lalu bungkus rapat.
Kukus sampai ayamnya empuk. Sajikan dengan nasi. @35

sup-caisin-telur | Sup sawi telur | M | 15 | kuah #e4efc4
Hanya tiga bahan utama, selesai dalam 15 menit.
caisin 80 1 genggam besar; telur 55 1 butir; soun 25 ½ keping; garam; ~Air: 2 ½ gelas
Didihkan air. Masukkan caisin dan soun yang sudah direndam. @4
Tuang telur kocok sambil diaduk. Masak sampai matang. @3
Beri sejumput garam.

selada-tuna | Selada kentang tuna | S | 30 | sayur
Salad hangat dengan saus yogurt.
kentang 150 1 buah; tuna 80 1 potong; buncis 40 5 batang; selada 30 2 lembar; yogurt 40 2 ½ sendok makan; garam
Kukus kentang, tuna, dan buncis sampai matang. @17
Potong kentang dan suwir tuna.
Campur dengan yogurt tawar dan garam, lalu taruh di atas selada.

kentang-bayam | Kentang tumbuk bayam telur | PM | 25 | bubur #dfe5a8
Lembut, hangat, dan mudah ditelan.
kentang 180 1 buah besar; bayam 50 ½ genggam; telur 55 1 butir; susu 40 2 ½ sendok makan; garam
Rebus kentang dan telur sampai matang. @15
Rebus bayam sebentar, lalu cincang. @2
Tumbuk kentang dengan susu dan garam. Aduk bayam, lalu taruh irisan telur.
`;

const WAKTU = { P: 'sarapan', C: 'camilan', S: 'siang', M: 'malam' };
/** Nama bahan yang tampil di layar. */
const NAMA = {
  agar: 'Agar-agar bubuk',
  apel: 'Apel merah manis',
  ayam: 'Dada ayam tanpa kulit',
  bawal: 'Ikan bawal',
  berasmerah: 'Beras merah',
  bihun: 'Bihun kering',
  bit: 'Buah bit',
  cakalang: 'Ikan cakalang',
  caisin: 'Caisin',
  cumi: 'Cumi segar',
  gabus: 'Ikan gabus',
  gulaaren: 'Gula aren',
  jagung: 'Jagung manis',
  jali: 'Biji jali',
  jamur: 'Jamur tiram',
  kacanghijau: 'Kacang hijau',
  kacangpanjang: 'Kacang panjang',
  kakap: 'Fillet ikan kakap',
  katuk: 'Daun katuk',
  kecap: 'Kecap manis',
  kelor: 'Daun kelor',
  kembangkol: 'Kembang kol',
  kembung: 'Ikan kembung',
  kerapu: 'Ikan kerapu',
  ketanhitam: 'Beras ketan hitam',
  kolang: 'Kolang-kaling',
  kuping: 'Jamur kuping',
  labu: 'Labu kuning',
  labuair: 'Labu air',
  labumadu: 'Labu madu',
  labusiam: 'Labu siam',
  lele: 'Ikan lele',
  maizena: 'Tepung maizena',
  makaroni: 'Makaroni kering',
  merahsegar: 'Kacang merah',
  merang: 'Jamur merang',
  mi: 'Mi kering',
  misoa: 'Misoa kering',
  mutiara: 'Sagu mutiara',
  naga: 'Buah naga merah',
  oat: 'Oatmeal',
  pepaya: 'Pepaya matang',
  pir: 'Pir matang',
  pisang: 'Pisang matang',
  puyuh: 'Telur puyuh',
  roti: 'Roti gandum',
  rotitawar: 'Roti tawar',
  sagu: 'Tepung sagu',
  sapi: 'Daging sapi tanpa lemak',
  sawi: 'Sawi hijau',
  sawiputih: 'Sawi putih',
  semi: 'Jagung semi',
  soun: 'Soun kering',
  sukun: 'Sukun tua',
  susu: 'Susu rendah lemak',
  sutra: 'Tahu sutra',
  tahu: 'Tahu putih',
  tenggiri: 'Ikan tenggiri',
  tepungberas: 'Tepung beras',
  terigu: 'Tepung terigu',
  tongkol: 'Ikan tongkol',
  tuna: 'Ikan tuna segar',
  ubiungu: 'Ubi ungu',
  yogurt: 'Yogurt tawar rendah lemak',
};
const SINGKAT = {
  garam: ['nol', 0, 'Garam', 'sejumput'],
  jahe: ['nol', 0, 'Jahe', '2 iris tipis'],
  kunyit: ['nol', 0, 'Kunyit bubuk', '½ sendok teh'],
  kemangi: ['nol', 0, 'Kemangi', 'beberapa helai'],
  seledri: ['nol', 0, 'Daun seledri', 'sedikit'],
  daun: ['nol', 0, 'Daun pisang', 'secukupnya'],
};
const kapital = (s) => s[0].toUpperCase() + s.slice(1);
function bahan(s) {
  if (SINGKAT[s]) return SINGKAT[s];
  if (s[0] === '~') {
    const [nama, takaran] = s.slice(1).split(': ');
    return ['nol', 0, nama, takaran];
  }
  const [, k, gram, sisa] = s.match(/^(\w+) (\d+) ?(.*)$/);
  if (k === 'nasi')
    return ['beras', +gram, 'Beras, dimasak jadi nasi', +gram < 40 ? '3 sendok makan' : +gram < 60 ? '¼ gelas' : '⅓ gelas'];
  const [takaran, nama] = sisa.split(' = ');
  return [k, +gram, nama ?? NAMA[k] ?? kapital(k), takaran];
}
function resep(teks) {
  const [kepala, why, isi, ...langkah] = teks.split('\n'),
    [id, n, w, m, gambar] = kepala.split(' | '),
    b = isi.split('; ').map(bahan),
    ada = (...k) => b.some((x) => k.includes(x[0])),
    c = [...(ada('susu', 'yogurt') ? ['susu'] : []), ...(ada('telur', 'puyuh') ? ['telur'] : [])];
  return {
    id,
    n,
    w: [...w].map((x) => WAKTU[x]),
    m: +m,
    ...(c.length ? { c } : {}),
    why,
    b,
    s: langkah.map((l) => {
      const [teksnya, menit] = l.split(' @');
      return menit ? [teksnya, +menit] : [teksnya];
    }),
    g: gambar.split(' '),
  };
}
export const TAMBAHAN = TEKS.trim().split('\n\n').map(resep);
