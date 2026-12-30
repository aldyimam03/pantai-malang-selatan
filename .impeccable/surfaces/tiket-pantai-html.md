---
version: 1
slug: "tiket-pantai-html"
primary_target: "tiket-pantai.html"
related_targets: []
---

# Surface brief: halaman tiket pantai (Malang Selatan)

Scope: satu halaman web, satu file HTML (tiket-pantai.html). Mode: persuade. Platform: web.
Audience: wisatawan yang merencanakan kunjungan ke pantai di Kabupaten Malang selatan.
Job: menemukan pantai yang sesuai (harga tiket masuk, parkir, camp, fasilitas, lokasi) dalam beberapa menit.
Proof: 92 pantai dari CSV; setiap harga menyebut sumber dan tanggal, ditandai perkiraan.
Constraints: tanpa foto Google (ilustrasi buatan sendiri), rating dikosongkan, bahasa Indonesia, three.js untuk hero dan scroll, Leaflet untuk peta 2D, GSAP untuk animasi scroll.

## Direction contract

THESIS: Setiap pantai adalah tiket. Harga masuk, parkir, dan camp terlihat di sobekannya. Menolak default kartu pantai dengan foto stok di atas grid.

OWN-WORLD: Biru laut muda (#e6f3f6) sebagai latar, kertas putih (#ffffff), tinta navy (#0b2a36), biru laut (#0f7fa3) sebagai aksen utama, oranye (#ff7a2f) hanya untuk tombol Lihat dan penanda perhatian. Komponen: tiket dengan takik setengah lingkaran dan garis putus-putus perforasi, angka harga tabular, label kecil huruf kapital. Tidak gelap, tidak neon.

STORY: Dalam lima detik pengunjung paham bahwa setiap pantai punya tiket masuk, parkir, dan camp. Mereka memfilter (kecamatan, tipe, fasilitas, harga, rating), membuka tiket pantai, lalu melihat sumber dan tanggal setiap harga.

FIRST VIEWPORT: Hero three.js di sisi kanan: tiket-tiket pantai melayang tertiup angin laut di atas ombak yang bergerak pelan. Judul besar "Pilih pantai seperti memilih tiket" di kiri, subjudul satu baris, tombol utama "Cari pantai" yang menggulir ke filter. Di bawah hero, peta dan daftar tiket.

FORM: pick (kartu IMPECCABLE'S PICK, dipilih pengguna). Persuade. seed:284c6ed36e208c84.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
