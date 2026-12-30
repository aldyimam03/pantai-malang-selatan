# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Satu file HTML tunggal. Three.js untuk hero dan scene 3D, GSAP dengan ScrollTrigger untuk animasi scroll, dan Leaflet untuk peta. Pilihan ini berasal dari permintaan pengguna.

## Users

Wisatawan yang merencanakan kunjungan ke pantai-pantai di Kabupaten Malang bagian selatan.

## Product Purpose

Membantu wisatawan menemukan pantai yang sesuai dengan kebutuhan mereka: harga tiket masuk, tiket parkir, tiket camp, fasilitas, dan lokasi. Halaman ini juga memberi gambaran sebaran 92 pantai di wilayah tersebut.

Keberhasilan: pengguna menemukan pantai yang sesuai dalam beberapa menit.

## Positioning

Setiap angka harga dan fasilitas menyebut sumber dan tanggal artikelnya, dan ditandai sebagai perkiraan. Tidak ada rating Google yang dikarang.

## Operating Context

Berupa satu file HTML yang dibuka langsung di browser. Desktop dan mobile sama pentingnya, dan keduanya diperiksa bersamaan.

## Capabilities and Constraints

- Data utama: 107 pantai di `data/pantai.json` (92 dari `pantai_malang_selatan.csv` dan 15 dari Google Maps). 99 punya koordinat dan tampil di peta. 8 tanpa koordinat tampil di daftar saja.
- Rating Google: kosong. Ditampilkan sebagai "belum tersedia".
- Foto: ilustrasi buatan sendiri, bukan foto Google.
- Harga tiket masuk, parkir, camp, dan fasilitas: dari artikel web, yang sering berbeda antarsumber. Ditampilkan dengan sumber dan tanggal, ditandai perkiraan.
- Bahasa tampilan: Indonesia.
- Peta sebaran tetap 2D dengan Leaflet. Three.js hanya untuk hero dan bagian scroll.
- Belum dikonfirmasi: fitur tambahan di luar lima filter.

## Brand Commitments

- Sumber data wajib tampil di setiap detail pantai.
- Harga ditandai sebagai perkiraan, tidak diklaim sebagai harga resmi.

## Evidence on Hand

- `pantai_malang_selatan.csv`: 92 baris, dengan kolom koordinat, kecamatan, sumber data, dan catatan.
- `visualisasi_pantai_malang_selatan.html`: versi visualisasi sebelumnya.
- Sumber data: OpenStreetMap (ODbL) dan artikel web yang tercantum di detail pantai.
- Tidak tersedia: harga resmi, rating Google, dan foto asli.

## Product Principles

1. Setiap angka menyebut sumber dan tanggalnya.
2. Tidak ada rating atau foto yang dikarang.
3. Pengguna menemukan pantai yang tepat lewat filter, tanpa harus membaca semua detail.
