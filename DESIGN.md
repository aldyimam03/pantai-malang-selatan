---
name: Tiket Pantai Malang Selatan
description: Sistem tiket kertas di atas latar laut terang untuk membandingkan harga dan fasilitas pantai.
world: tiket-pantai-custom
colors:
  laut-muda: "#e6f3f6"
  kertas: "#fff"
  navy: "#0b2a36"
  navy-2: "#3c5a66"
  laut: "#0f7fa3"
  laut-tua: "#0a6381"
  oranye: "#ff7a2f"
  garis: "#b5d3dc"
  abu: "#76858c"
  oranye-sorot: "#ff9155"
  tanda-perkiraan: "#ffe9dc"
  latar-peringatan: "#fff1e8"
  teks-pengantar: "#234450"
  teks-nihil: "#52666f"
  garis-baris: "#dcebf0"
  laut-sorot: "#d3e8ee"
  garis-3d: "#a9ccd7"
typography:
  display:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "clamp(2.8rem,6.3vw,6rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-.035em"
  headline-babak:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "clamp(2.2rem,4.6vw,4.2rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-.035em"
  judul-sumber:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "clamp(2.5rem,5vw,4rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-.035em"
  headline:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "clamp(2rem,3.6vw,3.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-.022em"
  subjudul-sumber:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "clamp(1.75rem,2.6vw,2.4rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-.022em"
  judul-detail:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: "40px"
    letterSpacing: "-.022em"
  jumlah:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: "32px"
    letterSpacing: "-.01em"
  title:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: "28px"
    letterSpacing: "-.022em"
  subjudul-detail:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: "24px"
    letterSpacing: "-.022em"
  harga:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: "24px"
  judul-filter:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: "24px"
  tombol:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
  kepala-tabel:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: "20px"
  label-tiket:
    fontFamily: "\"Familjen Grotesk\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".8rem"
    fontWeight: 700
    lineHeight: "16px"
    letterSpacing: ".02em"
  pengantar:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "clamp(1.05rem,1.35vw,1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-kartu:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".92rem"
    fontWeight: 400
    lineHeight: "24px"
  asal:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".8rem"
    fontWeight: 400
    lineHeight: "20px"
  cap:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".78rem"
    fontWeight: 600
    lineHeight: "20px"
  nomor-sumber:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".75rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  label: "4px"
  dasar: "8px"
spacing:
  tepi: "clamp(16px,4vw,48px)"
  mikro: "4px"
  rapat: "8px"
  sedang: "16px"
  detail: "24px"
  bagian: "32px"
components:
  tombol-utama:
    backgroundColor: "{colors.laut}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.dasar}"
    padding: "0 24px"
    height: "56px"
  tombol-utama-hover:
    backgroundColor: "{colors.laut-tua}"
  tombol-lihat:
    backgroundColor: "{colors.oranye}"
    textColor: "{colors.navy}"
    typography: "{typography.tombol}"
    rounded: "{rounded.dasar}"
    padding: "0 24px"
    height: "40px"
  tombol-lihat-hover:
    backgroundColor: "{colors.oranye-sorot}"
  tombol-garis:
    textColor: "{colors.navy}"
    typography: "{typography.tombol}"
    rounded: "{rounded.dasar}"
    height: "40px"
  tombol-garis-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.kertas}"
  tombol-tautan:
    textColor: "{colors.laut-tua}"
    typography: "{typography.tombol}"
    rounded: "{rounded.dasar}"
    padding: "0 16px"
    height: "40px"
  tombol-tautan-hover:
    backgroundColor: "{colors.laut-tua}"
    textColor: "{colors.kertas}"
  tombol-ke-atas:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.dasar}"
    size: "48px"
  tombol-ke-atas-hover:
    backgroundColor: "{colors.laut-tua}"
  pengalih-tampilan:
    textColor: "{colors.navy}"
    rounded: "{rounded.dasar}"
    padding: "0 16px"
    height: "40px"
  pengalih-tampilan-terpilih:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.kertas}"
  panel-filter:
    backgroundColor: "{colors.kertas}"
    rounded: "{rounded.dasar}"
    padding: "16px 24px 0"
  tiket:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.navy}"
    rounded: "{rounded.dasar}"
  tag-fasilitas:
    backgroundColor: "{colors.laut-muda}"
    rounded: "{rounded.label}"
    padding: "0 8px"
  cap-perkiraan:
    backgroundColor: "{colors.tanda-perkiraan}"
    typography: "{typography.cap}"
    rounded: "{rounded.label}"
    padding: "0 8px"
  nomor-sumber:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.laut-tua}"
    typography: "{typography.nomor-sumber}"
    rounded: "{rounded.label}"
    padding: "0 4px"
    height: "20px"
  nomor-sumber-hover:
    backgroundColor: "{colors.laut-tua}"
    textColor: "{colors.kertas}"
  tabel:
    backgroundColor: "{colors.kertas}"
    typography: "{typography.body-kartu}"
    rounded: "{rounded.dasar}"
  kotak-peringatan:
    backgroundColor: "{colors.latar-peringatan}"
    rounded: "{rounded.dasar}"
    padding: "16px"
---

# Design System: Tiket Pantai Malang Selatan

## Overview

**Creative North Star: "Loket di Tepi Laut"**

Antarmuka ini bekerja seperti loket: benda utamanya adalah selembar tiket kertas putih, dan semua yang lain melayani tiket itu. Latar biru laut pucat membuat kertas tampak sebagai benda, sementara takik, garis putus-putus, dan tepi bergerigi memberi tahu pembaca bahwa informasi terbagi menjadi bagian yang bisa disobek.

Suasananya terang, siang hari, dan ramah. Ilustrasi pantai digambar sebagai bidang warna datar, ombak tersusun berlapis, dan huruf judul tebal memberi suara yang percaya diri. Kejujuran data ikut menjadi bagian visual: cap perkiraan, nomor sumber, tanggal terbit, dan kekosongan data masing-masing punya bentuk tetap. Rincian sumbernya dikumpulkan di satu halaman, supaya tiket tetap bersih.

**Key Characteristics:**
- Tiket putih dengan takik setengah lingkaran, perforasi putus-putus, dan tepi luar bergerigi.
- Latar biru laut terang, teks navy, satu aksen oranye yang dijatah ketat.
- Familjen Grotesk tebal untuk judul, tombol, label, dan harga; huruf sistem untuk isi.
- Ikon garis dan ilustrasi datar buatan sendiri; setiap gambar pantai diberi keterangan bahwa itu bukan foto.
- Data kosong ditulis apa adanya, tidak disembunyikan.

## Colors

Palet siang hari di pesisir: biru laut dari pucat ke pekat, kertas putih, tinta navy, dan satu oranye pelampung.

### Primary
- **Biru Laut** (#0f7fa3): tombol pengantar ke pencarian, tombol "Tampilkan" di mobile, titik peta, kotak centang, gagang scrollbar, dan logo. Teks putih di atasnya berkontras 4,58:1, jadi jangan dibuat lebih muda.
- **Biru Laut Tua** (#0a6381): hover tombol utama, tautan, label baris tiket, kepala tabel, ikon, nomor sumber, dan garis tombol tautan.

### Secondary
- **Oranye Pelampung** (#ff7a2f): tombol Lihat, segitiga peringatan, dan bingkai kotak peringatan. Teks di atasnya selalu navy (5,77:1); putih hanya 2,60:1.
- **Oranye Sorot** (#ff9155): khusus hover tombol Lihat.
- **Kertas Cap** (#ffe9dc): latar cap "Perkiraan", di kartu maupun di tiket 3D.
- **Kertas Peringatan** (#fff1e8): latar kotak peringatan. Build juga memakainya untuk menyorot baris sumber yang dituju; lihat "Celah yang tercatat".

### Neutral
- **Laut Muda** (#e6f3f6): latar halaman, panel detail, tag fasilitas, dan ombak terdepan.
- **Kertas** (#fff): tiket, panel filter, tabel, dan kotak hasil kosong.
- **Tinta Navy** (#0b2a36): teks utama, garis tombol sekunder, pilihan aktif pengalih tampilan, tombol ke atas, cincin fokus, dan sorotan teks.
- **Navy Lembut** (#3c5a66): teks pendukung, tanggal terbit, dan satuan harga.
- **Navy Pengantar** (#234450): paragraf pengantar di atas langit hero.
- **Abu Nihil** (#52666f): teks data kosong dan tombol nonaktif.
- **Garis Perforasi** (#b5d3dc): garis putus-putus tiket, kotak nomor sumber, garis bawah kepala tabel, dan tombol nonaktif.
- **Garis Perforasi 3D** (#a9ccd7): perforasi pada tekstur tiket 3D di hero, sedikit lebih pekat daripada versi CSS.
- **Garis Baris** (#dcebf0): garis tipis antarbaris di tabel dan antarkelompok harga.
- **Laut Sorot** (#d3e8ee): alur scrollbar panel dan hover pilihan yang tidak aktif.
- **Abu Titik** (#76858c): titik peta dan ikon untuk status yang belum diketahui. Bukan warna teks.

Warna ilustrasi (langit, pasir, bukit, palem) dipilih acak tetapi tetap per pantai dari lima palet `WARNA`. Warna itu milik gambar, bukan milik antarmuka.

### Warna tanpa variabel
Hanya sembilan warna pertama di frontmatter yang menjadi variabel CSS di `:root`. Delapan sisanya, dari `oranye-sorot` sampai `garis-3d`, ditulis langsung sebagai hex. Warna sekali pakai berikut juga ditulis langsung dan bukan token: pemisah filter #d3e6ec, hover baris tabel #f3f9fb, langit hero #f4fafb, #d9eef4, dan #cbe7ef, dasar peta #cde8f0, dasar gambar #cfeaf2, dan label kecamatan di peta #3f5a45.

### Named Rules
**Aturan Oranye Berjatah.** Oranye hanya berarti dua hal: buka tiket ini, atau berhati-hati. Uji: jika oranye pada layar bukan tombol Lihat, cap perkiraan, tanda peringatan, atau bagian ilustrasi, hapus.

**Aturan Tinta di Atas Oranye.** Teks di atas oranye selalu navy, tidak pernah putih.

## Typography

**Display Font:** Familjen Grotesk (cadangan: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif)
**Body Font:** system-ui (cadangan: -apple-system, "Segoe UI", Roboto, sans-serif)

Familjen Grotesk memberi suara tebal dan lugas pada judul, tombol, nama pantai, harga, label tiket, dan kepala tabel. Huruf sistem menangani kalimat dan keterangan. Skalanya tidak mengikuti rasio tunggal: judul besar memakai `clamp()`, teks kartu dan detail memakai langkah kecil dengan tinggi baris 16px, 20px, atau 24px.

**Lisensi huruf:** Familjen Grotesk berlisensi SIL Open Font License 1.1 (https://openfontlicense.org). Metadata font menyebut "Copyright 2021 The Familjen Grotesk Project Authors" dengan sumber https://github.com/Familjen-Sthlm/Familjen-Grotesk. Halaman menyematkan subset latin variabel (`lib/familjen-grotesk-latin.woff2`) sebagai base64, berat 400 sampai 700, dengan `font-display:swap`. Kredit huruf di halaman Sumber harus tetap ada. Huruf sistem tidak disematkan, jadi rupanya mengikuti perangkat.

### Hierarchy
- **Display** (700, `clamp(2.8rem,6.3vw,6rem)`, .96, -.035em): judul hero, lebar maksimum 7.2em. Di layar sampai 640px menjadi `clamp(2.6rem,12.4vw,3.6rem)`.
- **Headline babak** (700, `clamp(2.2rem,4.6vw,4.2rem)`, 1, -.035em): judul babak kedua hero.
- **Judul sumber** (700, `clamp(2.5rem,5vw,4rem)`, .96) dan **subjudul sumber** (700, `clamp(1.75rem,2.6vw,2.4rem)`, 1.08): halaman Sumber.
- **Headline** (700, `clamp(2rem,3.6vw,3.25rem)`, 1.08, -.022em): judul bagian beranda.
- **Judul detail** (700, 2.25rem, 40px) dan **subjudul detail** (700, 1.35rem, 24px): nama pantai dan bagian di panel detail. Subjudul selalu didahului ikon 24px.
- **Jumlah** (700, 1.5rem, 32px, -.01em, `tabular-nums`): jumlah hasil pencarian.
- **Title** (700, 1.4rem, 28px, -.022em): nama pantai di kartu.
- **Harga** (700, 1.15rem, 24px, `tabular-nums`): angka harga dan status berkemah. Satuan di sebelahnya memakai huruf sistem .92rem dengan berat 400.
- **Judul filter** (700, 1.05rem, 24px): nama kelompok filter.
- **Tombol** (700, 1rem): semua tombol. Tombol utama hero naik ke 1.08rem.
- **Kepala tabel** (700, 1rem, 20px): judul kolom, warna biru laut tua, tanpa kapital.
- **Label tiket** (700, .8rem, 16px, .02em, huruf kapital): nama baris di sobekan. Di detail mobile turun ke .75rem.
- **Pengantar** (400, `clamp(1.05rem,1.35vw,1.25rem)`): satu kalimat di bawah judul hero, maksimum 36em.
- **Body** (400, 1rem, 1.55): teks panjang, maksimum 66ch.
- **Body kartu** (400, .92rem, 24px): lokasi di kartu, filter, dan isi tabel.
- **Asal** (400, .8rem, 20px): tanggal terbit.
- **Cap** (600, .78rem, 20px): badge "Perkiraan".
- **Nomor sumber** (600, .75rem, 1, `tabular-nums`): angka kecil yang menuju halaman Sumber.

### Named Rules
**Aturan Dua Suara.** Familjen Grotesk untuk menamai, mengajak, dan menyebut harga; huruf sistem untuk menjelaskan. Satuan, cap, nomor sumber, tanggal, dan deskripsi selalu memakai huruf sistem.

**Aturan Kapital Terbatas.** Huruf kapital berjarak hanya untuk nama baris data di dalam tiket, tidak pernah sebagai label kecil di atas judul.

## Layout

Wadah selebar maksimum 1328px dengan tepi `clamp(16px,4vw,48px)`. Bagian pencarian memakai dua kolom berjarak 32px: panel filter 288px yang menempel saat digulir (top 16px) dan kolom hasil yang mengisi sisanya. Kolom hasil berurutan: peta (tinggi 328px), keterangan titik, jumlah hasil dengan pengalih Tiket / Tabel lokasi, lalu daftar tiket atau tabel.

Irama jarak berkelipatan 8px (8, 16, 24, 32), dengan 4px hanya di dalam kelompok kecil seperti tag. Jarak antartiket 16px. Antarbagian lebih longgar (`clamp(48px,7vw,96px)`). Panel detail muncul dari kanan selebar `min(608px,100vw)` dengan tepi isi 24px, menjadi 16px di layar sempit.

Perataan mengikuti kolom tetap: label harga 120px, isi mulai di garis yang sama pada setiap baris, dan nomor sumber selalu di awal baris tanggal. Angka jarak, suhu, dan kelembapan di tabel rata kanan.

Titik ubah yang dipakai:
- **1424px ke atas:** tombol ke atas tetap tampil setelah satu layar, karena letaknya di luar kolom isi.
- **1240px sampai 861px:** kolom filter 264px, fasilitas satu kolom, sobekan 352px, gambar tiket pindah ke atas isi.
- **860px ke bawah:** satu kolom; filter menjadi tombol menempel yang membuka panel; peta 288px; baris filter naik ke 44px.
- **640px ke bawah:** sobekan pindah ke bawah badan, tombol Lihat selebar kartu setinggi 48px, tabel lokasi dan tabel sumber menjadi baris bertumpuk.
- **420px ke bawah:** nama situs mengecil ke 1rem.
- **380px ke bawah:** label dan harga bertumpuk, perforasi di detail disembunyikan.

Hero setinggi layar (`100svh`, minimum 600px). Bila gerak diizinkan dan WebGL2 tersedia, hero dipasang tetap selama 170% tinggi layar saat digulir. Tanpa WebGL, hero memakai ombak SVG dan tiga tiket statis.

### Dua tampilan
Beranda dan halaman Sumber (`#sumber`) berada dalam satu file dan bergantian tampil. Tombol "Kembali ke daftar pantai" memulihkan posisi gulir dan detail yang tadi terbuka.

### Scrollbar
Scrollbar halaman disembunyikan. Panel filter, panel detail, dan tabel yang bergulir memakai scrollbar tipis berwarna #0f7fa3 di atas alur #d3e8ee, supaya tetap terlihat bahwa isinya bisa digulir.

## Elevation & Depth

Kedalaman datang dari kertas putih di atas latar biru, dibantu bayangan navy yang lembut. Bayangan tiket harus berupa `filter:drop-shadow` pada pembungkus, karena `box-shadow` pada bagian yang bermasker akan ikut terpotong dan tidak mengikuti takik. Panel filter desktop, tabel, dan lembar harga di detail tidak berbayangan.

### Shadow Vocabulary
- **Tiket diam** (`drop-shadow(0 5px 9px rgba(11,42,54,.1))`): setiap tiket di daftar.
- **Tiket terangkat** (`drop-shadow(0 12px 18px rgba(11,42,54,.17))`): hover tiket.
- **Tiket cadangan** (`drop-shadow(0 12px 16px rgba(11,42,54,.16))`): tiket statis di hero tanpa WebGL.
- **Titik peta** (`0 2px 5px rgba(11,42,54,.4)`): penanda pantai.
- **Tooltip peta** (`0 4px 12px rgba(11,42,54,.2)`): nama pantai di peta.
- **Tombol ke atas** (`0 8px 24px rgba(11,42,54,.28)`): tombol yang melayang di atas isi.
- **Panel melayang** (`0 16px 40px rgba(11,42,54,.25)`): panel filter yang terbuka di mobile.
- **Tirai** (`rgba(11,42,54,.42)`): latar di belakang panel detail.

### Named Rules
**Aturan Bayangan Navy.** Semua bayangan antarmuka memakai navy transparan (11,42,54), kabur, dan jatuh ke bawah. Tidak ada bayangan hitam dan tidak ada bayangan keras bergeser.

## Shapes

Bentuk khasnya adalah kertas berlubang. Dua sudut dipakai berulang: 8px untuk benda (tombol, tiket, panel, tabel, peta, kotak) dan 4px untuk label kecil (cap, tag, nomor sumber, keterangan gambar, gambar di kartu). Tautan lompat dan tiket statis tanpa WebGL memakai 6px, sekali pakai dan bukan token.

Garis putus-putus 2px berarti "bisa dipisah": perforasi tiket, pemisah kelompok filter, dan kotak hasil kosong. Garis utuh 1.5px berarti "bisa ditekan": tombol garis, tombol tautan, pengalih tampilan, dan tombol filter mobile. Garis utuh 1px memisahkan baris data dan membingkai nomor sumber.

### Tiket: takik dan perforasi
- **Dua bagian:** badan (gambar, nama, lokasi, fasilitas, tombol) dan sobekan (masuk, parkir, camp). Kolomnya `minmax(0,1fr) 384px`.
- **Takik:** lubang setengah lingkaran beradius 12px (`--n`) di kedua ujung garis sambung, dibuat dengan `radial-gradient` sebagai masker pada badan dan sobekan. Latar halaman harus terlihat menembusnya, jadi takik tidak boleh digambar sebagai lingkaran berwarna.
- **Perforasi:** garis putus-putus 2px (#b5d3dc) tepat di sambungan, berhenti 16px sebelum kedua ujung supaya tidak menabrak takik.
- **Tepi bergerigi:** lubang beradius 4px yang berulang setiap 13px di sisi luar sobekan, dibulatkan (`round`) agar tidak terpotong di sudut.
- **Orientasi mobile:** di 640px ke bawah, sambungan menjadi mendatar, takik pindah ke sisi kiri dan kanan, dan gerigi pindah ke tepi bawah.
- **Varian detail:** tiga lembar terpisah berjarak 8px dengan takik 8px. Perforasi berada di antara label dan isi: 160px dari kiri di desktop, 132px di mobile. Di mobile jaraknya 12px dari label dan 12px dari harga.
- **Varian 3D:** tekstur 1024 x 460 dengan sambungan di 70% lebar dan perforasi #a9ccd7. Saat digulir, tiket utama terbelah menjadi tiga sobekan yang berbalik dan menampilkan harga, cap, nomor sumber, dan tanggal.

**Aturan Sobekan Bermakna.** Perforasi hanya ditempatkan di antara identitas pantai dan harganya, atau di antara label dan isinya. Jangan memakai takik sebagai hiasan pada panel, tombol, atau peta.

### Ikon
Ikon garis buatan sendiri dalam kotak 24 x 24, tebal garis 1.8, ujung bulat, tanpa isi, mengikuti warna teks. Ukuran 20px di label tiket (18px di detail mobile) dan 24px di subjudul detail serta tabel cuaca. Setnya: tiket, motor, mobil, tenda, ombak, toko, pin, bintang, dan enam ikon cuaca (cerah, cerah berawan, berawan, hujan, petir, kabut). Ikon dari set ini selalu menemani kata, tidak menggantikannya.

## Components

### Buttons
Tegas dan mudah ditekan, dengan huruf judul tebal. Semua beradius 8px.
- **Utama** (Cari pantai): biru laut, teks putih, tinggi minimum 56px, padding 0 24px, ikon panah 18px. Hover menjadi biru laut tua dan naik 2px; saat ditekan kembali ke posisi semula.
- **Lihat:** oranye dengan teks navy, tinggi minimum 40px, padding 0 24px. Hover #ff9155 dan naik 1px.
- **Garis** (hapus filter, tutup, kembali): garis navy 1.5px, tinggi minimum 40px. Hover berbalik menjadi navy dengan teks putih. Nonaktif: garis #b5d3dc dan teks #52666f.
- **Tautan** (Buka halaman Sumber, Baca catatan lengkap): garis dan teks biru laut tua 1.5px, tinggi minimum 40px, padding 0 16px; hover terisi.
- **Ke atas:** kotak navy 48px dengan ikon panah putih 20px, 24px dari sudut kanan bawah (16px di mobile). Muncul setelah satu layar. Di bawah 1424px hanya muncul saat menggulir ke atas, supaya tidak menutupi isi. Hilang saat filter mobile terbuka.
- **Fokus:** garis luar navy 3px berjarak 3px, berlaku untuk semua elemen.

### Pengalih tampilan
Dua tombol menyatu, "Tiket" dan "Tabel lokasi", dalam satu bingkai navy 1.5px. Yang aktif navy dengan teks putih; yang tidak aktif berlatar #d3e8ee saat hover. Statusnya ditulis dengan `aria-pressed`.

### Baris filter
Kotak centang bawaan peramban, berwarna biru laut lewat `accent-color`, dengan nama di kiri dan jumlah pantai rata kanan.
- **Desktop:** kotak 16px, baris 28px, .92rem. Fasilitas dua kolom.
- **Mobile:** kotak 20px, baris 44px, 1rem.
- **Hover:** nama bergaris bawah. **Terpilih:** nama menjadi tebal, selain tanda centangnya.
- **Rating:** bukan filter, hanya kalimat "Rating: belum tersedia".

### Cards / Containers
- **Tiket:** lihat "Tiket: takik dan perforasi". Gambar 192px berjarak 8px dari tepi kertas dengan radius 4px dan keterangan "Ilustrasi, bukan foto" di kiri bawah. Fasilitas yang ada ditulis sebagai tag #e6f3f6.
- **Panel filter:** kertas putih, padding 16px 24px 0. Kelompok dipisah garis putus-putus, dan tombol hapus menempel di bawah.
- **Hasil kosong:** kotak putih dengan garis putus-putus 2px, padding 40px 24px, berisi saran dan tombol hapus filter.

### Tabel
Kertas putih beradius 8px, sel 8px 16px, kepala biru laut tua dengan garis bawah 2px #b5d3dc, dan baris dipisah garis 1px #dcebf0. Keterangan tambahan turun ke baris kecil .82rem di bawah nilainya.
- **Lokasi:** Pantai, Kecamatan, Desa, Koordinat, Jarak, Peta. Nama pantai adalah tombol yang membuka detail. Mengikuti filter yang sama dengan daftar tiket.
- **Lokasi di mobile:** kepala tabel hilang dan setiap pantai menjadi tumpukan baris, dengan nama kolom 96px di kiri nilainya.
- **Fakta di detail:** dua kolom, label 144px (112px di mobile).
- **Cuaca:** tetap berupa tabel di mobile, dengan huruf .82rem.

### Navigation
Kepala halaman transparan di atas hero: logo tiket kecil dengan nama situs dan dua tautan navy berat 600, "Cari pantai" dan "Sumber", yang digarisbawahi saat hover atau aktif. Di 640px ke bawah hanya satu yang tampil: "Sumber" di beranda, "Cari pantai" di halaman Sumber. Tautan lompat ke pencarian muncul saat difokus.

### Peta
Peta Leaflet 2D, radius 8px. Titik 15px: biru penuh untuk kecamatan dari sumber web, cincin putih dengan garis biru 4px untuk yang belum dicek, dan abu untuk yang belum terverifikasi. Hover dan fokus membesarkan titik 1.45 kali. Keterangan bentuk titik selalu tampil di bawah peta.

### Panel detail
Dialog yang masuk dari kanan selama .5s dengan kurva `cubic-bezier(.16,1,.3,1)`. Bilah atas menempel dengan nomor tiket dan tombol tutup. Urutannya: gambar, nama, peringatan, harga, fasilitas, lokasi, cuaca, deskripsi, rating. Fasilitas memakai tiga ikon berbeda bentuk: centang penuh untuk ada, silang bergaris untuk tidak ada, dan lingkaran putus-putus untuk belum diketahui.

### Halaman Sumber
Berisi tabel semua sumber (nomor, media, tanggal terbit, pantai, tautan), catatan per pantai dalam baris yang bisa dibuka, serta lisensi dan merek. Kartu dan detail hanya memuat nomornya, dalam kotak kecil setinggi 20px bergaris #b5d3dc. Menekan nomor membuka halaman ini dan menyorot barisnya.

### Aturan harga
Setiap harga tersusun dari atas ke bawah: angka dengan satuan, badge "Perkiraan" di baris sendiri, lalu nomor sumber dan tanggal terbit.
- **Angka:** `Rp 20.000 / orang`, dengan spasi tak terputus setelah `Rp` dan pemisah ribuan titik. Rentang memakai tanda pisah. Parkir motor dan mobil, serta berkemah, biaya camp, dan sewa tenda, masing-masing satu baris berikon.
- **Badge "Perkiraan"** (#ffe9dc, radius 4px, berat 600): wajib untuk setiap angka harga, termasuk "Gratis". Bila beberapa baris berasal dari sumber yang sama, badge dan asalnya ditulis sekali di baris terakhir.
- **Tanggal:** "Diterbitkan 12 April 2026" dengan bulan ditulis lengkap, atau "Tanggal tidak diketahui".
- **Data kosong:** tulis "Belum diketahui" dengan warna #52666f, tanpa badge.
- **Nilai 0:** tulis "Gratis", tanpa satuan, tetap dengan badge, sumber, dan tanggal.
- **Status berkemah:** "Boleh" atau "Tidak boleh" di baris Berkemah, terpisah dari biayanya. Status tidak memakai badge.

**Aturan Kosong Bukan Gratis.** Data kosong dan nilai 0 adalah dua keadaan berbeda, dan tidak boleh saling menggantikan di kartu, detail, filter, maupun tiket 3D.

### Aturan cuaca
- Prakiraan BMKG berlaku per desa dan tersedia untuk 44 dari 92 pantai. Teksnya selalu menyebut desa, kecamatan, dan "Bukan titik pantai."
- Waktu pengambilan data selalu tampil. Bila prakiraannya sudah lewat, muncul kalimat tebal yang menyarankan mengecek situs BMKG.
- Tanpa data: "Prakiraan belum tersedia, desanya belum dipastikan."
- Atribusi berupa teks "Cuaca: BMKG", tanpa logo.

### Aturan rating
Tulis "Rating belum tersedia" selama datanya kosong, tanpa angka dan tanpa bintang. Logo Google (66 x 24px) hanya menandai asal rating, tidak dipakai di tempat lain.

### Aturan peringatan
- **Di kartu:** ikon segitiga oranye 20px bergaris navy dan satu kalimat pendek berat 700, di bawah lokasi.
- **Di detail:** kotak #fff1e8 dengan garis oranye 2px, radius 8px, padding 16px, dan ikon 24px. Letaknya di antara nama pantai dan harga.
- **Isi:** judul pendek, lalu teks yang bersandar pada sumber, lalu nomor sumbernya.
- **Batas:** peringatan hanya untuk larangan atau bahaya yang disebut sumber. Jangan memakai kotak ini untuk data kosong, promosi, atau catatan umum.

### Aturan kecamatan
Ada tiga keadaan:
- **Dari sumber web:** "Kecamatan" dan namanya, titik biru penuh.
- **Belum dicek:** nama kecamatan dengan keterangan "menurut sumber, belum dicek", titik cincin. Keterangan ini tampil di tabel lokasi, di bawah judul detail, dan di bagian lokasi detail. Kartu tiket hanya menulis nama kecamatannya.
- **Belum terverifikasi:** "Kecamatan belum terverifikasi" tanpa tebakan nama, titik abu.

### Gerak
- **Gulir halus:** Lenis, digerakkan oleh ticker GSAP supaya sejalan dengan ScrollTrigger. Lompatan dari tautan berdurasi 1.2 detik. Lenis berhenti selama panel detail terbuka.
- **Kurva utama:** `cubic-bezier(.16,1,.3,1)` untuk tombol (.5s), titik peta (.35s), dan panel detail (.5s).
- **Perubahan kecil:** .2s untuk warna tombol, .3s untuk bayangan tiket, .25s untuk memudarnya tombol ke atas.
- **Sobekan masuk:** saat tiket pertama kali terlihat, sobekan berayun ke tempatnya selama .9 detik (`expo.out`, jeda antarkartu .07).
- **Gerak dikurangi:** semua transisi dan animasi dimatikan, Lenis tidak dijalankan, hero 3D menjadi gambar diam, dan babak kedua tampil sebagai bagian biasa.

### Celah yang tercatat
Perbedaan antara kontrak, aturan, dan build. Bukan aturan untuk ditiru.
- Kontrak menyebut filter rating. Build tidak punya filter itu karena datanya kosong.
- Baris sumber yang disorot memakai #fff1e8, warna peringatan. Ini tidak lolos uji Aturan Oranye Berjatah.
- Kartu tiket tidak menandai kecamatan yang belum dicek (19 pantai), padahal tabel dan detail menandainya.
- Logo Google tampil di bagian rating walaupun belum ada rating.
- Logo BMKG belum ada.

## Do's and Don'ts

### Do:
- **Do** tulis badge "Perkiraan", nomor sumber, dan tanggal pada setiap harga, termasuk "Gratis".
- **Do** tulis "Belum diketahui" dengan #52666f bila data kosong.
- **Do** taruh rincian sumber di halaman Sumber, dan cukup nomornya di kartu dan detail.
- **Do** buat takik dengan masker dan bayangan dengan `drop-shadow` pada pembungkusnya.
- **Do** pakai teks navy (#0b2a36) di atas oranye (#ff7a2f).
- **Do** beri keterangan ilustrasi pada setiap gambar pantai.
- **Do** bedakan status dengan bentuk atau kata, bukan hanya warna.
- **Do** sebut desa dan "Bukan titik pantai" pada setiap prakiraan cuaca.
- **Do** pertahankan kredit dan lisensi SIL OFL 1.1 untuk Familjen Grotesk.

### Don't:
- **Don't** pakai oranye untuk tombol selain Lihat atau sebagai hiasan antarmuka.
- **Don't** ganti data kosong dengan "Gratis", "Rp 0", atau tanda hubung.
- **Don't** hapus "menurut sumber, belum dicek" dari tabel lokasi dan detail.
- **Don't** tampilkan angka rating atau foto selama datanya tidak ada.
- **Don't** pakai bayangan keras bergeser atau latar gelap.
- **Don't** letakkan label kapital kecil di atas judul bagian.
- **Don't** pakai abu titik (#76858c) sebagai warna teks; kontrasnya di atas putih hanya 3,82:1.
