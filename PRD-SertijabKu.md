# PRD — SertijabKu
**Versi:** 1.0  
**Tanggal:** 20 Desember 2026  
**Status:** Kebutuhan produk website

## 1. Ringkasan
SertijabKu adalah website bisnis untuk souvenir, merchandise, dan memorabilia serah terima jabatan. Website menjadi kanal pemasaran dan akuisisi prospek yang membantu pengunjung mengenali produk, memahami kustomisasi, melihat dokumentasi, dan menghubungi tim untuk konsultasi.

- **Nama:** SertijabKu
- **Kategori:** Souvenir dan Merchandise Serah Terima Jabatan
- **Positioning:** Premium Souvenir & Memorabilia for Special Moments
- **Tagline:** Mengabadikan Momen, Menghargai Pengabdian.

## 2. Masalah yang Diselesaikan
Panitia sertijab membutuhkan souvenir yang pantas untuk acara resmi, merepresentasikan identitas instansi/organisasi, dapat dipersonalisasi, dan mudah dipesan. Website harus menjawab pertanyaan tentang pilihan produk, opsi personalisasi, proses pemesanan, dokumentasi, serta cara meminta penawaran.

## 3. Tujuan
1. Menghasilkan prospek melalui WhatsApp/formulir.
2. Membangun citra brand yang profesional dan premium.
3. Membantu pengunjung menemukan kategori produk.
4. Menjelaskan personalisasi dan proses pemesanan.
5. Membangun trafik organik melalui SEO, AEO, dan GEO.

**KPI:** klik WhatsApp, pengiriman formulir, jumlah permintaan penawaran, trafik organik, impresi pencarian, dan interaksi halaman layanan/kategori/portofolio. Tetapkan target angka setelah data analitik tersedia.

## 4. Target Pengguna

| Segmen | Kebutuhan |
|---|---|
| Instansi pemerintah | Souvenir resmi dengan identitas instansi |
| TNI/Polri | Cendera mata formal dan berwibawa |
| BUMN/BUMD | Merchandise korporat untuk acara resmi |
| Perusahaan swasta | Gift/memorabilia bagi pimpinan dan manajemen |
| Organisasi/institusi pendidikan | Souvenir pergantian pengurus atau pimpinan |
| EO dan panitia | Vendor komunikatif, katalog, timeline, dan penawaran |

## 5. Kebutuhan Pengguna
Pengunjung harus dapat memahami layanan dalam beberapa detik, menjelajahi kategori, melihat foto produk relevan, mengetahui opsi kustomisasi, memahami alur pemesanan, meninjau portofolio yang valid, membaca artikel bermanfaat, dan menghubungi tim dengan kebutuhan yang jelas.

## 6. Ruang Lingkup

### Termasuk
- Website multi-halaman berbasis Astro.
- Beranda, layanan, kategori, portofolio, tentang, artikel, detail artikel, dan kontak.
- CTA WhatsApp.
- SEO teknis, metadata, canonical, sitemap, robots.txt, Open Graph.
- Structured data sesuai fakta.
- Responsif desktop, tablet, dan mobile.
- Optimasi gambar, performa, dan aksesibilitas dasar.

### Tidak termasuk pada versi pertama
- Checkout/pembayaran online.
- Akun pelanggan dan dashboard.
- Kalkulator harga otomatis.
- Pelacakan produksi/pengiriman.
- Manajemen stok atau CMS kompleks.

## 7. Struktur Halaman

| URL | Tujuan |
|---|---|
| `/` | Memperkenalkan brand, produk unggulan, nilai, CTA |
| `/layanan/` | Menjelaskan layanan dan kustomisasi |
| `/kategori/` | Menjelajahi jenis souvenir |
| `/portofolio/` | Menampilkan proyek/dokumentasi terverifikasi |
| `/tentang/` | Identitas dan pendekatan brand |
| `/artikel/` | Pusat konten edukasi |
| `/artikel/[slug]/` | Artikel detail |
| `/kontak/` | Konsultasi dan permintaan penawaran |

## 8. Persyaratan Fungsional

### FR-01 Navigasi
Header menampilkan wordmark SertijabKu, menu utama, dan CTA konsultasi. Menu aktif mengikuti halaman. Navigasi mobile mudah digunakan.

### FR-02 Beranda
Hero menjelaskan layanan dan nilai utama. Beranda mengarahkan pengunjung ke kategori, layanan, portofolio, artikel, dan kontak. Susunan konten mencakup pengenalan brand, kategori, produk pilihan, personalisasi, proses, portofolio, artikel, FAQ, dan CTA.

### FR-03 Kategori
Setiap kategori memiliki nama, deskripsi singkat, dan foto yang relevan. Contoh kategori dapat berupa plakat, vandel, miniatur, gift set, jam meja, atau frame, tetapi hanya publikasikan produk yang benar-benar ditawarkan.

### FR-04 Layanan
Jelaskan opsi personalisasi seperti logo, nama, jabatan, tanggal, warna, dan pesan khusus. Jelaskan konsultasi, konsep desain, persetujuan, produksi, dan pengiriman hanya sesuai proses operasional sebenarnya. Jangan mengarang MOQ, harga, material, atau waktu pengerjaan.

### FR-05 Portofolio
Tampilkan hanya pekerjaan asli dengan izin publikasi. Jangan membuat nama klien, logo, testimoni, atau proyek palsu. Visual konsep harus diberi label “Inspirasi” atau “Contoh Konsep”.

### FR-06 Artikel
Indeks menampilkan judul, ringkasan, tanggal, dan gambar. Artikel detail memakai heading terstruktur, daftar isi bila berguna, internal link kontekstual, dan CTA relevan.

### FR-07 Kontak
WhatsApp memakai nomor resmi yang telah dikonfirmasi. Pesan awal dapat memuat konteks halaman/produk. Formulir harus memiliki label, validasi, dan status pengiriman. Jangan publikasikan placeholder kontak.

### FR-08 SEO
Setiap halaman memiliki title dan meta description unik, canonical benar, heading semantik, alt text deskriptif, sitemap, robots.txt, dan structured data yang tidak mengandung klaim palsu.

## 9. Persyaratan Nonfungsional
- Responsif mulai lebar 360 px hingga desktop.
- Gambar terkompresi dan lazy-load di bawah fold.
- Kontras teks memadai dan fokus keyboard terlihat.
- Tidak mengekspos API key/secret di sisi klien.
- Komponen dan data mudah diperbarui.
- Tidak ada tautan rusak atau duplikasi URL yang tidak disengaja.
- Mendukung browser modern.

## 10. Alur Pengguna
**Pengunjung mencari produk:** masuk dari Google → memahami layanan → melihat kategori/foto → membaca personalisasi dan proses → klik WhatsApp → konsultasi.

**Panitia meminta penawaran:** membuka layanan/kontak → menyiapkan jenis acara, produk, jumlah, tenggat, dan detail personalisasi → menghubungi tim → tim menindaklanjuti berdasarkan informasi operasional yang valid.

## 11. Aset dan Data yang Dibutuhkan
- Logo resmi SertijabKu.
- Foto produk asli dan foto detail material/finishing.
- Daftar produk, material, ukuran, dan opsi personalisasi yang benar.
- Nomor WhatsApp, email, alamat, dan jam operasional yang boleh dipublikasikan.
- Profil usaha dan alur pemesanan yang disetujui.
- Portofolio dan izin publikasi.
- Artikel yang telah diperiksa fakta.

Jika aset belum tersedia, gunakan placeholder pengembangan yang jelas. Jangan menyamarkan placeholder sebagai hasil produksi nyata.

## 12. Analitik
Lacak page view, klik WhatsApp, klik telepon/email, pengiriman formulir, sumber trafik, landing page, dan performa organik. Nama event yang disarankan: `whatsapp_click`, `contact_form_submit`, `portfolio_item_view`.

## 13. Kriteria Penerimaan
- Semua halaman utama dapat diakses.
- Navigasi dan CTA bekerja.
- Tidak ada horizontal overflow pada mobile.
- Foto relevan, tajam, dan tidak tampak seperti visual AI generik.
- Tidak ada placeholder pada halaman publik.
- Tidak ada klaim, testimoni, atau portofolio palsu.
- Metadata, canonical, sitemap, dan robots.txt benar.
- Tidak ada error console yang mengganggu.
- `npm run build` berhasil.
- Pemeriksaan visual dilakukan pada desktop dan mobile.

## 14. Risiko

| Risiko | Mitigasi |
|---|---|
| Foto produk belum tersedia | Lakukan sesi foto; gunakan placeholder saat development |
| Spesifikasi belum lengkap | Konfirmasi sebelum publikasi |
| Portofolio tanpa izin | Publikasikan hanya aset yang disetujui |
| CTA tidak jelas | Letakkan CTA kontekstual pada titik keputusan |
| Desain terasa seperti template | Variasikan layout dan lakukan audit visual |
| SEO duplikat | Audit slug, title, canonical, dan internal link |

## 15. Prioritas
- **P0:** identitas brand, beranda, layanan, kategori, kontak, WhatsApp, responsif, SEO dasar, build sukses.
- **P1:** portofolio asli, artikel, structured data, analitik.
- **P2:** filter kategori/portofolio, CMS, formulir penawaran lanjutan, studi kasus.

## 16. Hal yang Harus Dikonfirmasi
Nomor WhatsApp, alamat/wilayah layanan, produk yang tersedia, spesifikasi, MOQ/harga, waktu produksi, kebijakan revisi, alur pemesanan, foto, portofolio, dan izin publikasi.

**Prinsip produk:** bangun kepercayaan melalui kejelasan produk, kualitas visual, dan informasi yang dapat diverifikasi—bukan klaim berlebihan.
