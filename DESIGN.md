---
name: Tiket Pantai Malang Selatan
description: Sistem tiket kertas putih di atas latar buih hangat untuk membandingkan harga dan fasilitas pantai.
world: tiket-pantai-custom
colors:
  buih: "#fbfaf6"
  kertas: "#ffffff"
  pasir: "#f4ead6"
  mint: "#d9ece7"
  garis: "#e4ddcf"
  perforasi: "#cbbfa8"
  tinta: "#17303a"
  tinta-2: "#465a61"
  laut: "#0c5366"
  karang: "#e86f3c"
  tinta-tombol: "#0e2229"
  peta: "#0f7fa3"
  abu: "#76858c"
  merah: "#b3261e"
  kuning: "#ffd54a"
  daun: "#d3e2b6"
  lembayung: "#e3dcee"
  karang-sorot: "#f08557"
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
    lineHeight: "32px"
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
  baris-kartu:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".8125rem"
    fontWeight: 400
    lineHeight: "16px"
  asal:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".8rem"
    fontWeight: 400
    lineHeight: "20px"
  cap:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".78rem"
    fontWeight: 600
    lineHeight: "18px"
  keterangan:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: ".82rem"
    fontWeight: 400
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
    backgroundColor: "{colors.karang}"
    textColor: "{colors.tinta-tombol}"
    rounded: "{rounded.dasar}"
    padding: "0 24px"
    height: "56px"
  tombol-utama-hover:
    backgroundColor: "{colors.karang-sorot}"
  tombol-lihat:
    backgroundColor: "{colors.karang}"
    textColor: "{colors.tinta-tombol}"
    typography: "{typography.tombol}"
    rounded: "{rounded.dasar}"
    padding: "0 24px"
    height: "40px"
  tombol-lihat-hover:
    backgroundColor: "{colors.karang-sorot}"
  tombol-garis:
    textColor: "{colors.tinta}"
    typography: "{typography.tombol}"
    rounded: "{rounded.dasar}"
    height: "40px"
  tombol-garis-hover:
    backgroundColor: "{colors.mint}"
  tombol-tautan:
    textColor: "{colors.laut}"
    typography: "{typography.tombol}"
    rounded: "{rounded.dasar}"
    padding: "0 16px"
    height: "40px"
  tombol-tautan-hover:
    backgroundColor: "{colors.mint}"
  tombol-ke-atas:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.dasar}"
    size: "48px"
  tombol-ke-atas-hover:
    backgroundColor: "{colors.mint}"
  pengalih-tampilan:
    backgroundColor: "{colors.pasir}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.dasar}"
    padding: "0 16px"
    height: "40px"
  pengalih-tampilan-terpilih:
    backgroundColor: "{colors.mint}"
  baris-filter-terpilih:
    backgroundColor: "{colors.mint}"
  panel-filter:
    backgroundColor: "{colors.kertas}"
    rounded: "{rounded.dasar}"
    padding: "16px 24px 0"
  tiket:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.dasar}"
  tag-fasilitas:
    backgroundColor: "{colors.pasir}"
    typography: "{typography.keterangan}"
    rounded: "{rounded.label}"
    padding: "0 8px"
  tag-fasilitas-toilet:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.tinta}"
  tag-fasilitas-warung:
    backgroundColor: "{colors.karang}"
    textColor: "{colors.tinta-tombol}"
  tag-fasilitas-mushola:
    backgroundColor: "{colors.laut}"
    textColor: "{colors.kertas}"
  tag-fasilitas-parkir:
    backgroundColor: "{colors.pasir}"
    textColor: "{colors.tinta}"
  tag-fasilitas-camp:
    backgroundColor: "{colors.daun}"
    textColor: "{colors.tinta}"
  tag-fasilitas-penginapan:
    backgroundColor: "{colors.lembayung}"
    textColor: "{colors.tinta}"
  cap-perkiraan:
    backgroundColor: "{colors.pasir}"
    typography: "{typography.cap}"
    rounded: "{rounded.label}"
    padding: "0 7px"
  nomor-sumber:
    backgroundColor: "{colors.pasir}"
    textColor: "{colors.tinta}"
    typography: "{typography.nomor-sumber}"
    rounded: "{rounded.label}"
    padding: "0 4px"
    height: "20px"
  nomor-sumber-hover:
    backgroundColor: "{colors.mint}"
  tabel:
    backgroundColor: "{colors.kertas}"
    typography: "{typography.body-kartu}"
    rounded: "{rounded.dasar}"
  kepala-tabel:
    backgroundColor: "{colors.pasir}"
    typography: "{typography.kepala-tabel}"
    padding: "8px 16px"
  kotak-peringatan-larangan:
    backgroundColor: "{colors.merah}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.dasar}"
    padding: "16px"
  tanda-kartu-larangan:
    backgroundColor: "{colors.merah}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.label}"
    padding: "8px"
  kotak-peringatan-hati:
    backgroundColor: "{colors.kuning}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.dasar}"
    padding: "16px"
  tanda-kartu-hati:
    backgroundColor: "{colors.kuning}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.label}"
    padding: "8px"
---

# Design System: Tiket Pantai Malang Selatan

## Overview

**Creative North Star: "Loket di Tepi Laut"**

Antarmuka ini bekerja seperti loket: benda utamanya adalah selembar tiket kertas putih, dan semua yang lain melayani tiket itu. Latar buih yang hangat dan hampir putih menjaga kertas tetap paling terang, sementara takik, garis putus-putus, dan tepi bergerigi memberi tahu pembaca bahwa informasi terbagi menjadi bagian yang bisa disobek.

Suasananya terang, siang hari, dan ramah. Birunya laut tinggal di ilustrasi, hero, dan peta; antarmukanya sendiri berwarna kertas, pasir, dan tinta. Ilustrasi pantai digambar sebagai bidang warna datar, ombak tersusun berlapis, dan huruf judul tebal memberi suara yang percaya diri. Kejujuran data ikut menjadi bagian visual: cap perkiraan, nomor sumber, tanggal terbit, dan kekosongan data masing-masing punya bentuk tetap. Rincian sumbernya dikumpulkan di satu halaman, supaya tiket tetap bersih.

**Key Characteristics:**
- Tiket putih dengan takik setengah lingkaran, perforasi putus-putus, dan tepi luar bergerigi.
- Latar buih hangat, teks tinta, judul laut dalam, mint untuk yang aktif, satu aksen karang yang dijatah ketat, warna tetap per jenis fasilitas, dan merah atau kuning hanya untuk peringatan.
- Familjen Grotesk tebal untuk judul, tombol, label, dan harga; huruf sistem untuk isi.
- Ikon garis dan ilustrasi datar buatan sendiri; setiap gambar pantai diberi keterangan bahwa itu bukan foto.
- Data kosong ditulis apa adanya, tidak disembunyikan.

## Colors

Palet tepi pantai di siang hari: buih, kertas, dan pasir sebagai alas, tinta dan laut dalam sebagai suara, mint untuk yang sedang aktif, satu karang untuk melangkah, serta merah dan kuning untuk peringatan.

### Primary
- **Laut Dalam** (#0c5366): judul bagian, judul filter, tautan, ikon, kotak centang, tag Mushola, tombol tautan, cincin fokus, garis penanda pilihan aktif, titik peta berbentuk cincin, dan logo. Dipakai sebagai tinta dan garis; sebagai latar hanya untuk bentuk kecil (tag Mushola dan lingkaran ikon "Ada"). Kontrasnya 7,00:1 atau lebih di keempat latar.

### Secondary
- **Karang** (#e86f3c): latar tombol Cari pantai, Lihat, dan Tampilkan, latar tag Warung, serta garis badge "Perkiraan". Teks di atasnya selalu Tinta Tombol (5,29:1); putih hanya 3,10:1.
- **Karang Sorot** (#f08557): hover tombol Cari pantai dan Lihat. Teksnya tetap Tinta Tombol (6,41:1).

### Tertiary
- **Mint** (#d9ece7): keadaan aktif dan hover. Filter terpilih, tampilan terpilih, baris sumber yang disorot, hover tombol garis, hover nomor sumber, dan lingkaran luar cincin fokus, serta latar tag Toilet (teks Tinta).

### Fasilitas
Satu warna tetap per jenis di tag kartu. Nama fasilitas selalu tertulis, jadi warna hanya membantu memindai.
| Jenis | Latar | Teks | Kontras |
|---|---|---|---|
| Toilet | Mint #d9ece7 | #17303a | 11,25:1 |
| Warung | Karang #e86f3c | #0e2229 | 5,29:1 |
| Mushola | Laut Dalam #0c5366 | putih | 8,59:1 |
| Parkir | Pasir #f4ead6 | #17303a | 11,57:1 |
| Camp | Daun (sage) #d3e2b6 | #17303a | 10,08:1 |
| Penginapan | Lembayung #e3dcee | #17303a | 10,35:1 |

### Peringatan
- **Merah Larangan** (#b3261e, variabel `--merah`): larangan. Teks putih (6,54:1).
- **Kuning Hati-hati** (#ffd54a, variabel `--kuning`): bahaya atau imbauan hati-hati. Teks Tinta (9,78:1).

### Neutral
- **Buih** (#fbfaf6): latar halaman, panel detail, dan hover baris tabel lokasi.
- **Kertas** (#ffffff): tiket, panel filter, tabel, catatan, dan tombol tutup, kembali, serta ke atas.
- **Pasir** (#f4ead6): alas kecil yang perlu dibedakan dari kertas. Tag Parkir, nomor sumber, badge "Perkiraan", kepala tabel, pilihan yang tidak aktif, alur scrollbar panel, dan daratan di peta.
- **Garis** (#e4ddcf): garis tipis 1px pada tabel, panel filter, dan antarkelompok harga, serta tombol nonaktif.
- **Perforasi** (#cbbfa8): semua garis putus-putus 2px, termasuk pada tekstur tiket 3D.
- **Tinta** (#17303a): teks utama, garis tombol sekunder, teks di atas kuning peringatan, dan sorotan teks.
- **Tinta Lembut** (#465a61): teks pendukung, label baris tiket, tanggal terbit, satuan harga, data kosong, dan gagang scrollbar panel. Kontras terendahnya 5,91:1, di atas mint.
- **Tinta Tombol** (#0e2229): khusus teks di atas karang.
- **Biru Peta** (#0f7fa3): khusus titik peta dan contohnya di keterangan. Bukan warna teks; di atas buih hanya 4,39:1.
- **Abu Titik** (#76858c): titik peta dan ikon untuk status yang belum diketahui. Bukan warna teks.

Warna ilustrasi (langit, pasir, bukit, palem) dipilih acak tetapi tetap per pantai dari lima palet `WARNA`. Warna itu, juga ombak dan bukit di hero, milik gambar, bukan milik antarmuka.

### Warna tanpa variabel
Tujuh belas warna pertama di frontmatter adalah variabel CSS di `:root`; `karang-sorot` ditulis langsung sebagai hex. SVG, kanvas, dan peta di JavaScript juga menulis token sebagai hex, jadi perubahan warna di `:root` harus diikuti di sana. Warna sekali pakai berikut bukan token: langit hero #f4fafb, #d9eef4, dan #cbe7ef, dasar peta #cde8f0, serta dasar gambar #cfeaf2.

### Pemeriksaan kontras
`build_tiket.js` menggagalkan build bila kontras turun di bawah 4,5. Yang diperiksa tiga belas pasangan: Tinta, Tinta Lembut, dan Laut Dalam di atas Buih, Kertas, Pasir, dan Mint, ditambah Tinta Tombol di atas Karang. Pasangan peringatan, tag Camp, Penginapan, dan Mushola, Karang Sorot, warna hex langsung, dan teks di atas langit hero tidak ikut diperiksa.

### Named Rules
**Aturan Oranye Berjatah.** Oranye karang hanya berarti tiga hal: langkah berikutnya, angka ini perkiraan, atau fasilitas Warung. Peringatan tidak memakai karang; larangan memakai merah dan hati-hati memakai kuning. Uji: jika karang pada antarmuka bukan tombol Cari pantai, Lihat, atau Tampilkan, bukan garis badge "Perkiraan", dan bukan tag Warung, hapus.

**Aturan Tinta di Atas Oranye.** Teks di atas karang selalu Tinta Tombol, tidak pernah putih. Teks putih hanya untuk latar gelap (Laut Dalam dan Merah Larangan); di atas kuning, mint, pasir, daun, dan lembayung teksnya tinta.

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
- **Title** (700, 1.4rem, 32px, -.022em): nama pantai di kartu.
- **Harga** (700, 1.15rem, 24px, `tabular-nums`): angka harga dan status berkemah. Satuan di sebelahnya memakai huruf sistem .92rem dengan berat 400.
- **Judul filter** (700, 1.05rem, 24px): nama kelompok filter.
- **Tombol** (700, 1rem): semua tombol. Tombol utama hero naik ke 1.08rem.
- **Kepala tabel** (700, 1rem, 20px): judul kolom di atas pasir, warna tinta, tanpa kapital.
- **Label tiket** (700, .8rem, 16px, .02em, huruf kapital): nama baris di sobekan. Di detail mobile turun ke .75rem.
- **Pengantar** (400, `clamp(1.05rem,1.35vw,1.25rem)`): satu kalimat di bawah judul hero, maksimum 36em.
- **Body** (400, 1rem, 1.55): teks panjang, maksimum 66ch.
- **Body kartu** (400, .92rem, 24px): lokasi di kartu, filter, dan isi tabel.
- **Baris kartu** (400, .8125rem atau 13px, 16px): kecamatan, keterangan "belum dicek", desa, dan jarak di kartu tiket, berjarak 8px, warna Tinta Lembut.
- **Asal** (400, .8rem, 20px): tanggal terbit.
- **Keterangan** (400, .82rem, tinggi baris 16px, 20px, atau 24px): tag fasilitas, jumlah di filter, dan baris kecil di tabel.
- **Cap** (600, .78rem, 18px): badge "Perkiraan".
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
- **1240px sampai 861px:** kolom filter 264px, fasilitas satu kolom, sobekan 352px, gambar tiket pindah ke atas isi dan memakai komposisi mendatar.
- **860px ke bawah:** satu kolom; filter menjadi tombol menempel yang membuka panel; peta 288px; baris filter naik ke 44px.
- **640px ke bawah:** sobekan pindah ke bawah badan, kutipan deskripsi di kartu disembunyikan, tombol Lihat selebar kartu setinggi 48px, tabel lokasi dan tabel sumber menjadi baris bertumpuk.
- **420px ke bawah:** nama situs mengecil ke 1rem.
- **380px ke bawah:** label dan harga bertumpuk, perforasi di detail disembunyikan.

Hero setinggi layar (`100svh`, minimum 600px). Bila gerak diizinkan dan WebGL2 tersedia, hero dipasang tetap selama 170% tinggi layar saat digulir. Tanpa WebGL, hero memakai ombak SVG dan tiga tiket statis.

### Dua tampilan
Beranda dan halaman Sumber (`#sumber`) berada dalam satu file dan bergantian tampil. Tombol "Kembali ke daftar pantai" memulihkan posisi gulir dan detail yang tadi terbuka.

### Scrollbar
Scrollbar halaman disembunyikan. Panel filter, panel detail, dan tabel yang bergulir memakai scrollbar tipis berwarna #465a61 di atas alur #f4ead6, supaya tetap terlihat bahwa isinya bisa digulir.

## Elevation & Depth

Kertas putih dan latar buih hampir sama terang, jadi kedalaman datang dari bayangan lembut di bawah tiket dan garis tipis di sekeliling panel. Bayangan tiket harus berupa `filter:drop-shadow` pada pembungkus, karena `box-shadow` pada bagian yang bermasker akan ikut terpotong dan tidak mengikuti takik. Panel filter desktop, tabel, dan catatan tidak berbayangan; ketiganya memakai garis 1px #e4ddcf.

### Shadow Vocabulary
- **Tiket diam** (`drop-shadow(0 1px 1px rgba(74,56,24,.16)) drop-shadow(0 6px 10px rgba(74,56,24,.1))`): setiap tiket di daftar.
- **Tiket terangkat** (`drop-shadow(0 1px 1px rgba(74,56,24,.18)) drop-shadow(0 12px 18px rgba(74,56,24,.17))`): hover tiket.
- **Lembar detail** (`drop-shadow(0 1px 1px rgba(74,56,24,.16)) drop-shadow(0 4px 8px rgba(74,56,24,.08))`): tiga lembar harga di panel detail.
- **Tiket cadangan** (`drop-shadow(0 12px 16px rgba(14,34,41,.16))`): tiket statis di hero tanpa WebGL.
- **Titik peta** (`0 2px 5px rgba(14,34,41,.4)`): penanda pantai.
- **Tooltip peta** (`0 4px 12px rgba(14,34,41,.2)`): nama pantai di peta.
- **Tombol ke atas** (`0 8px 24px rgba(14,34,41,.28)`): tombol yang melayang di atas isi.
- **Panel melayang** (`0 16px 40px rgba(14,34,41,.25)`): panel filter yang terbuka di mobile.
- **Tirai** (`rgba(14,34,41,.42)`): latar di belakang panel detail.

### Named Rules
**Aturan Bayangan Navy.** Yang melayang di atas isi memakai bayangan navy pekat transparan (14,34,41); kertas yang tergeletak di halaman memakai bayangan cokelat pasir (74,56,24). Keduanya kabur dan jatuh ke bawah. Tidak ada bayangan hitam murni dan tidak ada bayangan keras bergeser.

## Shapes

Bentuk khasnya adalah kertas berlubang. Dua sudut dipakai berulang: 8px untuk benda (tombol, tiket, panel, tabel, peta, kotak) dan 4px untuk label kecil (cap, tag, peringatan di kartu, nomor sumber, keterangan gambar, gambar di kartu). Tautan lompat dan tiket statis tanpa WebGL memakai 6px, sekali pakai dan bukan token.

Garis putus-putus 2px berarti "bisa dipisah": perforasi tiket, pemisah kelompok filter, dan kotak hasil kosong. Garis utuh 1.5px berarti "bisa ditekan": tombol garis, tombol tautan, pengalih tampilan, dan tombol filter mobile. Garis utuh 1px (#e4ddcf) memisahkan baris data dan membingkai panel filter, tabel, dan catatan.

### Tiket: takik dan perforasi
- **Dua bagian:** badan (gambar, nama, lokasi, fasilitas, tombol) dan sobekan (masuk, parkir, camp). Kolomnya `minmax(0,1fr) 384px`.
- **Takik:** lubang setengah lingkaran beradius 12px (`--n`) di kedua ujung garis sambung, dibuat dengan `radial-gradient` sebagai masker pada badan dan sobekan. Latar halaman harus terlihat menembusnya, jadi takik tidak boleh digambar sebagai lingkaran berwarna.
- **Perforasi:** garis putus-putus 2px (#cbbfa8) tepat di sambungan, berhenti 16px sebelum kedua ujung supaya tidak menabrak takik.
- **Tepi bergerigi:** lubang beradius 4px yang berulang setiap 13px di sisi luar sobekan, dibulatkan (`round`) agar tidak terpotong di sudut.
- **Orientasi mobile:** di 640px ke bawah, sambungan menjadi mendatar, takik pindah ke sisi kiri dan kanan, dan gerigi pindah ke tepi bawah.
- **Varian detail:** tiga lembar terpisah berjarak 8px dengan takik 8px. Perforasi berada di antara label dan isi: 160px dari kiri di desktop, 132px di mobile. Di mobile jaraknya 12px dari label dan 12px dari harga.
- **Varian 3D:** tekstur 1024 x 460 dengan sambungan di 70% lebar dan perforasi #cbbfa8; punggungnya pasir dengan garis ombak putih. Saat digulir, tiket utama terbelah menjadi tiga sobekan yang berbalik dan menampilkan harga, cap, nomor sumber, dan tanggal.

**Aturan Sobekan Bermakna.** Perforasi hanya ditempatkan di antara identitas pantai dan harganya, atau di antara label dan isinya. Jangan memakai takik sebagai hiasan pada panel, tombol, atau peta.

### Ikon
Ikon garis buatan sendiri dalam kotak 24 x 24, tebal garis 1.8, ujung bulat, tanpa isi, berwarna laut dalam (#0c5366). Ukuran 20px di label tiket (18px di detail mobile) dan 24px di subjudul detail serta tabel cuaca. Setnya: tiket, motor, mobil, tenda, ombak, toko, pin, bintang, dan enam ikon cuaca (cerah, cerah berawan, berawan, hujan, petir, kabut). Ikon dari set ini selalu menemani kata, tidak menggantikannya.

## Components

### Buttons
Tegas dan mudah ditekan, dengan huruf judul tebal. Semua beradius 8px.
- **Utama** (Cari pantai): karang dengan teks #0e2229, tinggi minimum 56px, padding 0 24px, ikon panah 18px. Hover #f08557 dan naik 2px; saat ditekan kembali ke posisi semula.
- **Lihat:** karang dengan teks #0e2229, tinggi minimum 40px, padding 0 24px. Hover #f08557 dan naik 1px.
- **Tampilkan** (di panel filter mobile): karang selebar panel, tinggi minimum 48px, menyebut jumlah hasil.
- **Garis** (hapus filter, tutup, kembali): garis tinta 1.5px, tinggi minimum 40px. Hover berlatar mint, teksnya tetap tinta. Nonaktif: garis #e4ddcf dan teks #465a61.
- **Tautan** (Buka halaman Sumber, Baca catatan lengkap, lompatan di halaman Sumber): garis dan teks laut dalam 1.5px, tinggi minimum 40px, padding 0 16px; hover berlatar mint.
- **Ke atas:** kotak kertas 48px bergaris tinta 1.5px dengan ikon panah 20px, 24px dari sudut kanan bawah (16px di mobile). Hover mint. Muncul setelah satu layar. Di bawah 1424px hanya muncul saat menggulir ke atas, supaya tidak menutupi isi. Hilang saat filter mobile terbuka.
- **Fokus:** garis luar laut dalam 3px berjarak 2px, dilingkari mint selebar 8px, supaya terlihat di atas kertas maupun karang. Berlaku untuk semua elemen; pengalih tampilan memakai garis ke dalam 6px tanpa lingkaran mint.

### Pengalih tampilan
Dua tombol menyatu, "Tiket" dan "Tabel lokasi", dalam satu bingkai tinta 1.5px. Yang aktif berlatar mint dengan garis laut dalam 4px di tepi bawah; yang tidak aktif berlatar pasir dan bergaris bawah saat hover. Statusnya ditulis dengan `aria-pressed`.

### Baris filter
Kotak centang bawaan peramban, berwarna laut dalam lewat `accent-color`, dengan nama di kiri dan jumlah pantai rata kanan.
- **Desktop:** kotak 16px, baris 28px, .92rem. Fasilitas dua kolom.
- **Mobile:** kotak 20px, baris 44px, 1rem.
- **Hover:** nama bergaris bawah. **Terpilih:** seluruh baris berlatar mint dan nama menjadi tebal, selain tanda centangnya.
- **Rating:** bukan filter, hanya kalimat "Rating: belum tersedia".

### Cards / Containers
- **Tiket:** lihat "Tiket: takik dan perforasi". Urutan isinya: nama, baris kecil lokasi dan jarak, peringatan bila ada, tag fasilitas, kutipan, tombol Lihat. Gambar 192px berjarak 8px dari tepi kertas dengan radius 4px dan keterangan "Ilustrasi, bukan foto" di kiri bawah. Di atas 1240px gambarnya memakai komposisi tegak 200 x 320, di bawahnya mendatar 400 x 240. Fasilitas yang ada ditulis sebagai tag berwarna per jenis (lihat "Fasilitas"): radius 4px, padding 0 8px, .82rem, baris 24px, jarak 4px.
- **Kutipan di tiket:** deskripsi pantai, bila ada, dipotong tiga baris dengan nomor sumber di kanannya. Tidak tampil di 640px ke bawah.
- **Panel filter:** kertas putih bergaris 1px #e4ddcf, padding 16px 24px 0. Kelompok dipisah garis putus-putus, dan tombol hapus menempel di bawah.
- **Kelompok harga di filter:** berjudul "Harga tiket masuk", pilihannya "Gratis", "< Rp 10.000", "Rp 10.000 - Rp 20.000", "> Rp 20.000", dan "Belum diketahui", dengan spasi tak terputus setelah `Rp`.
- **Hasil kosong:** kotak putih dengan garis putus-putus 2px, padding 40px 24px, berisi saran dan tombol hapus filter.

### Tabel
Kertas putih beradius 8px bergaris 1px #e4ddcf, sel 8px 16px, kepala berlatar pasir, dan baris dipisah garis 1px #e4ddcf. Keterangan tambahan turun ke baris kecil .82rem di bawah nilainya.
- **Lokasi:** Pantai, Kecamatan, Desa, Koordinat, Jarak, Peta. Nama pantai adalah tombol yang membuka detail. Mengikuti filter yang sama dengan daftar tiket.
- **Lokasi di mobile:** kepala tabel hilang dan setiap pantai menjadi tumpukan baris, dengan nama kolom 96px di kiri nilainya.
- **Fakta di detail:** dua kolom, label 144px (112px di mobile).
- **Cuaca:** tetap berupa tabel di mobile, dengan huruf .82rem.

### Navigation
Kepala halaman transparan di atas hero: logo tiket kecil dengan nama situs dan dua tautan tinta berat 600, "Cari pantai" dan "Sumber", yang digarisbawahi saat hover atau aktif. Di 640px ke bawah hanya satu yang tampil: "Sumber" di beranda, "Cari pantai" di halaman Sumber. Tautan lompat ke pencarian muncul saat difokus.

### Peta
Peta Leaflet 2D, radius 8px. Daratan pasir (#f4ead6) digambar dari data tertanam. Peta diperbesar dengan scroll mouse atau tombol Perbesar dan Perkecil di kiri bawah (langkah zoom .5, maksimum 18, tidak bisa lebih jauh dari tampilan awal). Nama kecamatan dan empat pantai acuan tertulis di atas peta dengan halo putih. Ubin OpenStreetMap dimuat di atasnya bila halaman dibuka lewat server, bukan lewat `file://`. Titik 15px: biru penuh (#0f7fa3) untuk kecamatan dari sumber web, cincin putih dengan garis laut dalam 4px untuk yang belum dicek, dan abu untuk yang belum terverifikasi. Hover dan fokus membesarkan titik 1.45 kali. Keterangan bentuk titik selalu tampil di bawah peta.

### Panel detail
Dialog yang masuk dari kanan selama .5s dengan kurva `cubic-bezier(.16,1,.3,1)`. Bilah atas menempel dengan nomor tiket dan tombol tutup. Urutannya: gambar, nama, peringatan, "Tentang pantai ini", "Harga tiket", fasilitas, lokasi, cuaca, rating. Fasilitas memakai tiga ikon berbeda bentuk: centang penuh untuk ada, silang bergaris untuk tidak ada, dan lingkaran putus-putus untuk belum diketahui.

### Halaman Sumber
Berisi tabel semua sumber (nomor, media, tanggal terbit, pantai, tautan), catatan per pantai dalam baris yang bisa dibuka, serta lisensi dan merek. Kartu dan detail hanya memuat nomornya, dalam kotak pasir kecil setinggi 20px dengan area tekan yang lebih luas (kertas bila berada di dalam kotak peringatan). Menekan nomor membuka halaman ini dan menyorot barisnya dengan mint.

### Aturan harga
Setiap harga tersusun dari atas ke bawah: angka dengan satuan, badge "Perkiraan" di kanan atas sejajar angka, lalu nomor sumber dan tanggal terbit.
- **Angka:** `Rp 20.000 / orang`, dengan spasi tak terputus setelah `Rp` dan pemisah ribuan titik. Rentang memakai tanda pisah. Parkir motor dan mobil, serta berkemah, biaya camp, dan sewa tenda, masing-masing satu baris berikon.
- **Badge "Perkiraan"** (pasir dengan garis karang 1.5px, radius 4px, berat 600): wajib untuk setiap angka harga, termasuk "Gratis". Bila beberapa baris berasal dari sumber yang sama, badge ditulis sekali di baris pertama (kanan atas) dan asalnya sekali di baris terakhir.
- **Tanggal:** "Diterbitkan 12 April 2026" dengan bulan ditulis lengkap, atau "Tanggal tidak diketahui".
- **Data kosong:** tulis "Belum diketahui" dengan warna #465a61, tanpa badge.
- **Nilai 0:** tulis "Gratis", tanpa satuan, tetap dengan badge, sumber, dan tanggal.
- **Status berkemah:** "Boleh" atau "Tidak boleh" di baris Berkemah, terpisah dari biayanya. Status tidak memakai badge.

**Aturan Kosong Bukan Gratis.** Data kosong dan nilai 0 adalah dua keadaan berbeda, dan tidak boleh saling menggantikan di kartu, detail, filter, maupun tiket 3D.

### Aturan cuaca
- Prakiraan BMKG berlaku per desa dan tersedia untuk 96 dari 107 pantai. Teksnya selalu menyebut desa, kecamatan, dan "Bukan titik pantai."
- Saat halaman dibuka, prakiraan diambil langsung dari `www.bmkg.go.id/publik/cuaca/{adm4}`, paling sering sekali per desa tiap 30 menit, dan disimpan di `localStorage`. Setelah tiga kegagalan, sisa permintaan dibatalkan sampai putaran berikutnya.
- Bila gagal, tabel memakai data tertanam. Asal datanya selalu tertulis: "Diambil langsung dari BMKG, pukul 14.05 WIB" atau "Data cadangan, diambil 30 Desember 2026".
- Tabel hanya memuat waktu yang belum lewat, paling banyak delapan baris. Bila semuanya sudah lewat, tabel diganti satu kalimat tebal yang menyarankan membuka lagi saat tersambung atau mengecek situs BMKG.
- Tanpa data: "Prakiraan belum tersedia, desanya belum dipastikan."
- Sumber disebut di judul "Cuaca (BMKG)" dan baris waktu pengambilan, tanpa logo.

### Aturan rating
Tulis "Rating belum tersedia" selama datanya kosong, tanpa angka dan tanpa bintang. Angka hanya boleh datang dari `data/rating.json`; berkas itu belum ada, dan halaman tidak memanggil API Google. Logo Google (66 x 24px) hanya menandai asal rating, tidak dipakai di tempat lain.

### Aturan peringatan
- **Jenis:** larangan (latar #b3261e, teks putih) bila teksnya memuat "terlarang", "dilarang", "larangan", atau "tidak dibuka untuk umum"; selain itu hati-hati (latar #ffd54a, teks #17303a).
- **Di kartu:** kotak berwarna jenisnya, radius 4px, padding 8px, ikon segitiga 20 x 24px berwarna teks dengan tanda seru sewarna latar, dan satu kalimat pendek berat 700, di bawah lokasi.
- **Di detail:** kotak berwarna jenisnya tanpa garis tepi, radius 8px, padding 16px, ikon 24px, dan tautan mengikuti warna teks. Letaknya di antara nama pantai dan "Tentang pantai ini".
- **Isi:** judul pendek, lalu teks yang bersandar pada sumber, lalu nomor sumbernya.
- **Batas:** peringatan hanya untuk larangan atau bahaya yang disebut sumber. Jangan memakai kotak ini untuk data kosong, promosi, atau catatan umum.

### Aturan kecamatan
Ada tiga keadaan:
- **Dari sumber web:** "Kecamatan" dan namanya, titik biru penuh.
- **Belum dicek:** nama kecamatan dengan keterangan "menurut sumber, belum dicek", titik cincin. Berlaku untuk 19 pantai. Keterangan ini tampil di tabel lokasi, di bawah judul detail, dan di bagian lokasi detail; di kartu tiket ditulis pada baris sendiri (13px), "Kecamatan menurut sumber, belum dicek".
- **Belum terverifikasi:** "Kecamatan belum terverifikasi" tanpa tebakan nama, titik abu.

### Gerak
- **Gulir halus:** Lenis, digerakkan oleh ticker GSAP supaya sejalan dengan ScrollTrigger. Lompatan dari tautan di halaman yang sama berdurasi 1.2 detik. Lenis berhenti selama panel detail terbuka.
- **Kurva utama:** `cubic-bezier(.16,1,.3,1)` untuk tombol (.5s), titik peta (.35s), dan panel detail (.5s).
- **Perubahan kecil:** .2s untuk warna tombol, .3s untuk bayangan tiket, .25s untuk memudarnya tombol ke atas.
- **Sobekan masuk:** saat tiket pertama kali terlihat, sobekan berayun ke tempatnya selama .9 detik (`expo.out`, jeda antarkartu .07).
- **Gerak dikurangi:** semua transisi dan animasi dimatikan, Lenis tidak dijalankan, hero 3D menjadi gambar diam, dan babak kedua tampil sebagai bagian biasa.

### Celah yang tercatat
Perbedaan antara kontrak, aturan, dan build. Bukan aturan untuk ditiru.
- Kontrak menyebut filter rating. Build tidak punya filter itu karena datanya kosong.
- Kontrak masih menyebut palet lama: latar #e6f3f6, tinta #0b2a36, aksen #0f7fa3, dan oranye #ff7a2f. Build memakai palet di atas. Dari empat warna itu hanya #0f7fa3 (titik peta dan ilustrasi) dan #0b2a36 (lambung perahu di ilustrasi) yang masih ada.
- Kontrak membatasi oranye untuk tombol Lihat dan penanda perhatian. Di build, karang juga dipakai tombol Cari pantai, Tampilkan, dan tag Warung, sedangkan peringatan memakai merah atau kuning.
- Larangan dan hati-hati berikon sama dan tanpa label jenis; pembedanya hanya warna dan isi kalimat.
- `build_tiket.js` belum memeriksa kontras pasangan peringatan dan sebagian tag fasilitas.
- Logo Google tampil di bagian rating walaupun belum ada rating.
- BMKG ditulis sebagai teks; logonya tidak ada.

## Do's and Don'ts

### Do:
- **Do** tulis badge "Perkiraan", nomor sumber, dan tanggal pada setiap harga, termasuk "Gratis".
- **Do** tulis "Belum diketahui" dengan #465a61 bila data kosong.
- **Do** taruh rincian sumber di halaman Sumber, dan cukup nomornya di kartu dan detail.
- **Do** buat takik dengan masker dan bayangan dengan `drop-shadow` pada pembungkusnya.
- **Do** pakai teks tinta tombol (#0e2229) di atas karang (#e86f3c).
- **Do** pakai mint (#d9ece7) untuk keadaan aktif dan hover, disertai tanda lain seperti huruf tebal, garis, atau centang untuk yang aktif.
- **Do** tulis nama fasilitas di setiap tag; warna tidak boleh berdiri sendiri.
- **Do** beri keterangan ilustrasi pada setiap gambar pantai.
- **Do** bedakan status dengan bentuk atau kata, bukan hanya warna.
- **Do** sebut desa, "Bukan titik pantai", dan waktu pengambilan pada setiap prakiraan cuaca.
- **Do** pertahankan kredit dan lisensi SIL OFL 1.1 untuk Familjen Grotesk.

### Don't:
- **Don't** pakai karang (#e86f3c) untuk tombol selain Cari pantai, Lihat, dan Tampilkan, untuk peringatan, atau sebagai hiasan antarmuka (tag Warung satu-satunya pengecualian).
- **Don't** pakai merah (#b3261e) atau kuning (#ffd54a) di luar peringatan.
- **Don't** tukar atau ulang warna fasilitas; satu jenis satu warna.
- **Don't** pakai laut dalam (#0c5366) sebagai latar bidang besar; warnanya untuk judul, ikon, tautan, dan garis.
- **Don't** ganti data kosong dengan "Gratis", "Rp 0", atau tanda hubung.
- **Don't** hapus "menurut sumber, belum dicek" dari kartu, tabel lokasi, dan detail.
- **Don't** tampilkan angka rating atau foto selama datanya tidak ada.
- **Don't** pakai bayangan keras bergeser atau latar gelap.
- **Don't** letakkan label kapital kecil di atas judul bagian.
- **Don't** pakai abu titik (#76858c) atau biru peta (#0f7fa3) sebagai warna teks; di atas buih kontrasnya hanya 3,65:1 dan 4,39:1.
