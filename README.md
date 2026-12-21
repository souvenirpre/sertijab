# Website Souvenir Sertijab — Astro

Website multi-halaman untuk layanan souvenir sertijab. Dibangun menggunakan Astro, HTML semantik, CSS responsif, metadata SEO, canonical, Open Graph, sitemap, robots.txt, Organization structured data, dan FAQ structured data pada halaman utama.

## Halaman
- `/` Beranda
- `/layanan/` Layanan
- `/kategori/` Kategori produk
- `/portofolio/` Referensi konsep (ilustrasi, bukan klaim proyek)
- `/tentang/` Tentang
- `/artikel/` Daftar artikel
- `/artikel/memilih-souvenir-sertijab/`
- `/artikel/persiapan-pesan-souvenir-sertijab/`
- `/kontak/` Form konsultasi yang menyusun pesan WhatsApp

## Cara menjalankan
1. Install Node.js versi LTS.
2. Ekstrak project.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Untuk build produksi: `npm run build`, lalu `npm run preview`.

## WAJIB disesuaikan sebelum tayang
Buka `src/data/site.js` dan ganti:
- `brand`
- `domain` dengan domain produksi lengkap, misalnya `https://www.namadomain.id`
- `whatsapp` dengan nomor WhatsApp format internasional tanpa tanda `+`
- `phoneDisplay`, `email`, `location`, dan tautan Instagram.

Ganti `site` di `astro.config.mjs` dan URL sitemap pada `public/robots.txt` sesuai domain final. Isi portofolio saat ini berupa ilustrasi konsep; ganti dengan foto produk/proyek asli dan izin publikasi bila sudah tersedia. Tambahkan foto produk asli dengan alt text deskriptif untuk meningkatkan kepercayaan dan kualitas halaman.

## Catatan SEO / AEO / GEO
- Satu title, meta description, canonical, heading utama, dan struktur konten per halaman.
- HTML semantik, navigasi internal, halaman layanan/kategori/kontak yang terpisah.
- Jawaban langsung untuk pertanyaan umum, FAQ visible dan FAQPage schema.
- Organization schema dengan area layanan Indonesia.
- Sitemap otomatis melalui `@astrojs/sitemap` dan robots.txt.
- Konten dibuat jelas untuk pembaca dan mesin pencari. GEO bukan jaminan muncul di AI Overview; tambahkan bukti pengalaman, alamat bisnis valid, profil penulis, foto proyek asli, ulasan autentik, dan konsistensi data bisnis.

## Catatan teknis
Form kontak membuka WhatsApp dan tidak menyimpan data di server. Nomor WhatsApp masih placeholder. Website belum terhubung ke CMS, CRM, sistem pembayaran, atau dashboard admin.
