// Membangun tiket-pantai.html dari web/template.html. Jalankan: node build_tiket.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const baca = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const b64 = (f, jenis) => `data:${jenis};base64,${fs.readFileSync(path.join(__dirname, f), 'base64')}`;
const json = f => JSON.parse(baca(f));
const aman = o => JSON.stringify(o).replace(/</g, '\\u003c');
const skrip = s => `<script>${s.replace(/\/\/# sourceMappingURL=.*/g, '').replace(/<\/script/gi, '<\\/script')}</script>`;

const gmaps = fs.existsSync(path.join(__dirname, 'data/gmaps.json')) ? json('data/gmaps.json') : {};
// Tanpa maps.local.json key kosong: halaman tetap jadi, hanya foto Google yang tidak tampil.
const kunciMaps = fs.existsSync(path.join(__dirname, 'maps.local.json')) ? json('maps.local.json').key || '' : '';

const isi = {
  LEAFLET_CSS: `<style>${baca('lib/leaflet.css').replace(/url\((images\/|#default)[^)]*\)/g, 'none')}</style>`,
  FONT: `<style>@font-face{font-family:"Familjen Grotesk";font-weight:400 700;font-display:swap;src:url(${b64('lib/familjen-grotesk-latin.woff2', 'font/woff2')}) format("woff2")}.logo-google{background-image:url(${b64('lib/logo-google.png', 'image/png')})}</style>`,
  LEAFLET_JS: skrip(baca('lib/leaflet.js')),
  GSAP: skrip(baca('lib/gsap.min.js')) + skrip(baca('lib/ScrollTrigger.min.js')),
  LENIS: skrip(baca('lib/lenis.min.js')),
  THREE: `<script>window.__THREE_SRC=${aman(baca('lib/three.module.min.js'))}</script>`,
  DATA: `<script>window.PANTAI=${aman(JSON.parse(baca('data/pantai.json')))};window.BERKEMAH=${aman(json('data/berkemah.json'))};window.GARIS=${aman(JSON.parse(baca('data/garis-pantai.json')))};window.GMAPS=${aman(gmaps)};window.GMAPS_KEY=${aman(kunciMaps)}</script>`,
  // Rating hanya dari data/rating.json bila file itu ada. Dari API Google, halaman hanya memanggil foto dan ulasan.
  BMKG: `<script>window.BMKG=${aman(json('data/bmkg.json'))};window.RATING=${aman(fs.existsSync(path.join(__dirname, 'data/rating.json')) ? json('data/rating.json') : {})}</script>`,
};
let html = baca('web/template.html');
for (const [k, v] of Object.entries(isi)) {
  const tanda = `<!--INLINE_${k}-->`;
  assert.equal(html.split(tanda).length, 2, `penanda ${tanda} harus ada tepat satu`);
  html = html.replace(tanda, () => v);
}

// Pemeriksaan: sintaks tiap script, sumber daya eksternal, dan logika filter.
const blok = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
blok.forEach(s => new vm.Script(s));
const templat = baca('web/template.html');
assert(!/<(script|img|iframe|source)[^>]+src=["']?(https?:)?\/\//i.test(templat) && !/<link[^>]+href=["']?https?:/i.test(templat) && !/url\(["']?https?:/i.test(html), 'ada sumber daya eksternal');

const uji = vm.runInNewContext(/<script id="logika">([\s\S]*?)<\/script>/.exec(templat)[1] + ';({atribusiAman,isiUlasan,isiJam,jarakKm,urlFoto,rentang,kelasHarga,cocok,pecahSumber,kumpulkanSumber,nomori,isiCamp,isiMasuk,bertaut,tabelCuaca,ubahBmkg,ikonCuaca,JALUR})');
const sama = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));
sama(uji.rentang('Rp 10.000 - Rp 15.000'), [10000, 15000]);
sama(uji.rentang('5-10 ribu'), [5000, 10000]);
sama([null, 0, 5000, 10000, 20000, 25000].map(uji.kelasHarga), [['nihil'], ['gratis'], ['bawah'], ['tengah'], ['tengah'], ['atas']]);
const p = { kec: 'Bantur', tipe: 'beach', fasilitas: { toilet: true, camp: null }, tiket_masuk: { harga: null } };
const f = o => ({ kec: [], tipe: [], fas: [], harga: [], ...o });
sama([f({}), f({ kec: ['Bantur', 'Gedangan'] }), f({ kec: ['Gedangan'] }), f({ fas: ['toilet'] }), f({ fas: ['toilet', 'camp'] }), f({ harga: ['nihil'] }), f({ harga: ['gratis'] })].map(x => uji.cocok(p, x)), [true, true, false, true, false, true, false]);
assert(!JSON.stringify(uji.pecahSumber('"><img src=x onerror=1>')).includes('http'));
assert(uji.isiMasuk({ harga: null }).includes('Belum diketahui') && uji.isiCamp(null).includes('Belum diketahui'));
assert(uji.isiMasuk({ harga: 20000, satuan: 'per orang' }).includes('<em>/ orang</em>') && uji.isiMasuk({ harga: 0, satuan: 'per orang' }).includes('Gratis</span>'));
assert(uji.isiCamp({ tersedia: false }).includes('Tidak boleh') && uji.isiCamp({ tersedia: true, harga: 0 }).includes('Gratis'));
assert(/Biaya camp.*Belum diketahui.*Sewa tenda.*150\.000/s.test(uji.isiCamp({ tersedia: true, harga: 150000 }, { jenis: 'tenda', satuan: 'tenda' }, true)));

// Lencana Perkiraan hanya menempel pada angka harga, bukan pada baris "Ada" yang sumbernya sama.
assert(/Gratis<\/span><span class="lencana">/.test(uji.isiCamp({ tersedia: true, harga: 0, sumber: 'https://a.id/x' }, { sewa: 'Ada, harga belum diketahui' })));
assert.equal(uji.isiCamp({ tersedia: true, harga: 0, sumber: 'https://a.id/x' }, { sewa: 'Ada, harga belum diketahui' }).split('lencana').length, 2);
const data = JSON.parse(baca('data/pantai.json')), teks = p => [p.catatan, p.catatan_riset, p.deskripsi, p.peringatan?.teks, p.tiket_masuk.catatan, p.parkir.catatan, p.camp.catatan].filter(Boolean).join(' ');
for (const p of data) {
  assert(!/chunk|daftar ini|camp\.sumber|path gambar|geocoding|cek posisi|\(40\d\)|metadata|natural=|status dikosongkan|tampilkan peringatan|\(\d+ pencarian\)/i.test(teks(p)), `teks internal pada ${p.nama}`);
  assert(!/\b\d{4}-\d\d-\d\d\b/.test(uji.bertaut(teks(p)).replace(/href="[^"]*"/g, '')), `tanggal ISO tampil pada ${p.nama}`);
  // Jaring pengaman: larangan atau anjuran bahaya di sumber wajib punya field peringatan.
  if (/dilarang|larangan|terlarang|(tidak|belum) dibuka untuk|tidak (di|me)(sarankan|nyarankan|anjurkan|nganjurkan)|berbahaya|berisiko|memperingatkan/i.test(`${p.catatan_riset} ${p.deskripsi || ''}`)) assert(p.peringatan?.kartu && p.peringatan.teks, `peringatan hilang pada ${p.nama}`);
}
// Setiap sumber di data harus punya nomor di halaman Sumber.
const cuaca = json('data/bmkg.json'), kunci = new Set(uji.nomori(uji.kumpulkanSumber(data, json('data/berkemah.json'), cuaca)).map(e => e.kunci));
for (const p of data) for (const s of [p.tiket_masuk.sumber, p.parkir.sumber, p.camp.sumber, p.fasilitas_sumber, p.deskripsi_sumber, p.peringatan?.sumber, p.sumber]) for (const k of uji.pecahSumber(s)) assert(kunci.has(k.kunci), `sumber tanpa nomor: ${k.kunci}`);
// Cuaca: nama dan wilayah harus cocok dengan data pantai, tiap tabel 8 baris, dan prakiraan lama ditandai.
for (const [nama, c] of Object.entries(cuaca.pantai)) {
  const p = data.find(x => x.nama === nama);
  assert(p && p.kec === c.kecamatan && p.desa.startsWith(c.desa) && c.ramalan.length === 8, `cuaca tidak cocok: ${nama}`);
}
const contohCuaca = Object.values(cuaca.pantai)[0], awal = new Date(cuaca.diambil), baris = t => t.split('<tr>').length - 1;
const cadangan = uji.tabelCuaca(contohCuaca, cuaca.diambil, awal);
assert(baris(cadangan) === 9 && cadangan.includes('Data cadangan, diambil'));
const lewat = uji.tabelCuaca(contohCuaca, cuaca.diambil, new Date(+awal + 9e8));
assert(baris(lewat) === 0 && lewat.includes('sudah lewat'));
// Jawaban BMKG langsung: entri yang lewat dibuang, paling banyak delapan baris, wilayah salah ditolak.
const jam = n => new Date(+awal + n * 36e5 + 7 * 36e5).toISOString().slice(0, 19).replace('T', ' ');
const jawaban = { data: [{ lokasi: { adm4: 'x' }, cuaca: [[-3, 0.5, 3, 6, 9].map(n => ({ local_datetime: jam(n), t: 27, hu: 80, ws: 3.4, wd: 'SE', weather_desc: 'Berawan' })), [12, 15, 18, 21, 24, 27].map(n => ({ local_datetime: jam(n), t: 27, hu: 80, ws: 3.4, wd: 'SE', weather_desc: 'Cerah' }))] }] };
const segar = uji.tabelCuaca(contohCuaca, cuaca.diambil, awal, { ambil: +awal, ramalan: uji.ubahBmkg(jawaban, 'x') });
assert(baris(segar) === 9 && segar.includes('Diambil langsung dari BMKG, pukul'));
assert.throws(() => uji.ubahBmkg(jawaban, 'y')); assert.throws(() => uji.ubahBmkg({ data: [] }, 'x'));
assert(uji.tabelCuaca(undefined).includes('belum tersedia'));
// Key hanya boleh ada di window.GMAPS_KEY, dan endpoint Google API hanya foto dan Maps JavaScript (untuk ulasan).
assert(!/AIza[\w-]{10}/.test(html.replace(`window.GMAPS_KEY=${aman(kunciMaps)}`, '')), 'kunci API ada di luar window.GMAPS_KEY');
assert(!/places\.googleapis|maps\.googleapis\.com\/(?!maps\/api\/(place\/photo|js)\?)/.test(html), 'panggilan API Google selain foto dan ulasan');
assert(uji.urlFoto('a&b', 'k') === 'https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=a%26b&key=k' && uji.urlFoto('a', '') === '');
assert.equal(uji.atribusiAman('<a href="https://maps.google.com/x">A &amp; B</a><img src=x onerror=1>'), '<a href="https://maps.google.com/x" target="_blank" rel="noopener noreferrer">A &amp; B</a>');
assert(!/<(script|img)|javascript:|onclick/i.test(uji.atribusiAman('<a href="javascript:alert(1)" onclick="x">y</a><scr<b>ipt>')));
const ulasanJahat = uji.isiUlasan([{ rating: '5"', text: '<img src=x>', authorAttribution: { displayName: '<b>', uri: 'javascript:alert(1)' } }]);
assert(!/<img|<b>|javascript:/.test(ulasanJahat) && uji.isiUlasan([]).includes('Belum ada ulasan'));
assert(uji.isiJam(Array.from({ length: 7 }, (_, i) => 'H' + i + ': Buka 24 jam')) === 'Setiap hari: Buka 24 jam' && uji.isiJam(['Senin: <b>']).includes('&#60;b') && uji.isiJam(null).includes('belum tersedia'));
assert(uji.cocok({ ...p, nama: 'Pantai Ngliyep' }, f({ q: 'ngli' })) && !uji.cocok({ ...p, nama: 'Pantai Ngliyep' }, f({ q: 'zzz' })));
assert(uji.cocok({ ...p, nama: 'Pantai X' }, f({ q: 'bantur' })));
assert(uji.jarakKm(-8, 112, -8, 112) === 0 && Math.abs(uji.jarakKm(-8, 112, -9, 112) - 111.2) < 0.2);
// Tiket di hero memuat label Camp, jadi semua pantainya harus boleh berkemah.
const hero = [.../const pilihan=\[([^\]]+)\]/.exec(templat)[1].matchAll(/'([^']+)'/g)].map(m => 'Pantai ' + m[1]);
for (const nama of hero) assert.equal(data.find(p => p.nama === nama)?.camp.tersedia, true, `${nama} di hero tidak boleh camp`);
// Filter memakai fasilitas.camp, detail memakai camp.tersedia; keduanya tidak boleh bertentangan.
for (const p of data) assert(p.fasilitas.camp == null || p.camp.tersedia == null || p.fasilitas.camp === p.camp.tersedia, `status camp bertentangan: ${p.nama}`);
// Kontras teks WCAG AA (4,5) untuk pasangan token yang dipakai, dan 3 untuk garis fokus.
const token = Object.fromEntries([...templat.matchAll(/--([\w-]+):(#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
const terang = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const kontras = (a, b) => { const [x, y] = [terang(token[a]), terang(token[b])].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
for (const t of ['tinta', 'tinta-2', 'laut']) for (const l of ['buih', 'kertas', 'pasir', 'mint']) assert(kontras(t, l) >= 4.5, `kontras ${t} di ${l}`);
assert(kontras('tinta-tombol', 'karang') >= 4.5, 'kontras tombol');
const bantur = data.filter(x => uji.cocok(x, f({ kec: ['Bantur'] })));
sama([bantur.length, bantur.filter(x => x.kec_status).length], [27, 0]);

fs.writeFileSync(path.join(__dirname, 'tiket-pantai.html'), html);
console.log(`tiket-pantai.html ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB, ${blok.length} script lolos sintaks, uji logika lolos`);
