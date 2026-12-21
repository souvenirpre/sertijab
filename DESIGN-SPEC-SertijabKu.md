# Design Specification — SertijabKu
**Versi:** 1.0  
**Tanggal:** 20 Desember 2026

## 1. Arah Kreatif
SertijabKu harus terasa sebagai brand souvenir premium untuk momen resmi dan bersejarah: elegan, formal, hangat, modern, minimalis, dan berorientasi pada produk.

**Hindari:** tampilan template AI, kartu berulang, gradien mencolok, glassmorphism, bayangan tebal, radius berlebihan, ikon dekoratif, animasi berlebihan, foto stok generik, serta visual produk yang tidak masuk akal.

## 2. Referensi
Pelajari `https://sekata.web.id/` untuk memahami kualitas art direction, ritme layout, whitespace, tipografi, dan penyajian produk. Adaptasi prinsipnya saja. Jangan menyalin identitas, logo, teks, komposisi khas, atau asetnya.

## 3. Identitas
- **Nama:** SertijabKu
- **Kategori:** Souvenir dan Merchandise Serah Terima Jabatan
- **Positioning:** Premium Souvenir & Memorabilia for Special Moments
- **Tagline:** Mengabadikan Momen, Menghargai Pengabdian
- **Karakter:** elegan, profesional, personal, terpercaya.

Gunakan ejaan **SertijabKu** secara konsisten pada logo/wordmark, header, footer, metadata, Open Graph, dan structured data.

## 4. Palet Warna

| Token | Hex | Fungsi |
|---|---|---|
| Deep Navy | `#172B3A` | Header, footer, teks utama |
| Champagne Gold | `#B79A68` | Aksen dan detail premium |
| Warm Ivory | `#F7F6F2` | Latar utama/section alternatif |
| White | `#FFFFFF` | Permukaan bersih |
| Charcoal | `#292D30` | Teks isi |
| Muted Gray | `#777C80` | Teks sekunder |
| Border Gray | `#E6E3DC` | Garis pemisah |

Ivory dan putih menjadi mayoritas. Navy menjadi jangkar visual. Gold hanya aksen, bukan warna dominan. Jaga kontras teks.

## 5. Tipografi
- **Heading:** Playfair Display atau serif editorial sejenis.
- **Body/UI:** DM Sans atau Inter.

| Elemen | Desktop | Mobile |
|---|---:|---:|
| H1 | 56–68 px | 38–44 px |
| H2 | 38–46 px | 30–34 px |
| H3 | 22–28 px | 20–24 px |
| Lead | 18–20 px | 17–18 px |
| Body | 16–17 px | 15–16 px |
| Caption | 12–14 px | 12–13 px |

Body line-height 1.5–1.7. Batasi lebar paragraf dan pertahankan hierarki heading.

## 6. Grid dan Spacing
- Maksimum lebar konten 1200–1280 px.
- Padding desktop 48–64 px; tablet 28–36 px; mobile 20–24 px.
- Jarak section desktop 100–140 px; mobile 64–88 px.
- Gunakan grid 12 kolom bila diperlukan.
- Variasikan split layout, full-bleed image, editorial grid, dan text-led section.
- Jangan mengulang pola dua kolom/kartu pada setiap section.

## 7. Komponen
### Header
Wordmark kiri, navigasi Beranda/Layanan/Kategori/Portofolio/Artikel/Tentang/Kontak, CTA konsultasi di kanan. Mobile memakai menu sederhana dengan area sentuh cukup besar.

### Tombol
- Primary: navy dengan teks putih, radius 3–6 px.
- Secondary: transparan/putih dengan border tipis.
- Link teks memiliki affordance jelas dan hover sederhana.

### Kartu kategori
Foto sebagai fokus utama, judul singkat, deskripsi seperlunya. Hindari ikon besar sebagai pengganti foto.

### Kartu artikel
Gambar editorial, kategori/tanggal kecil, judul dan ringkasan singkat. Tanpa shadow tebal.

### CTA WhatsApp
Konsisten, mudah ditemukan pada hero, bagian penawaran, dan kontak. Jangan menutupi konten mobile. Gunakan nomor resmi.

## 8. Fotografi — Prioritas Tertinggi
Foto adalah bukti visual kualitas produk, bukan sekadar dekorasi.

**Subjek:** plakat, vandel, miniatur, gift set, memorabilia, jam meja/frame jika tersedia, detail ukiran/engraving/cetak, finishing, tekstur, dan kemasan.

**Karakter foto:** fotografi komersial realistis, pencahayaan studio lembut, warna natural, detail tajam, komposisi bersih, latar ivory/abu hangat/kayu gelap/navy. Ambil variasi hero wide, close-up detail, dan sudut 3/4.

**Larangan:** gambar AI dengan tulisan/logo cacat, logo instansi tanpa izin, foto konsep yang diklaim sebagai pesanan, foto piala olahraga generik, gambar tidak sesuai kategori, atau mengulang foto yang sama di banyak section.

**Urutan aset:** foto produk asli SertijabKu → placeholder pengembangan yang jelas → foto stok pendukung suasana bila benar-benar relevan. Jangan jadikan foto stok sebagai bukti produk.

| Penggunaan | Rasio |
|---|---|
| Hero | 4:5/3:4 untuk produk; 16:9 untuk komposisi lebar |
| Kategori | 4:5 |
| Portofolio | 4:3 atau 3:2 |
| Artikel | 16:9 |
| Detail produk | 1:1 atau 4:5 |

## 9. Struktur Beranda
1. **Header:** wordmark, navigasi, CTA.
2. **Hero:** headline kuat, deskripsi singkat, CTA konsultasi, CTA kategori, foto produk premium.
   - Headline contoh: “Sebuah Momen Penting, Layak Dikenang dengan Istimewa.”
   - Copy contoh: “SertijabKu menghadirkan souvenir dan memorabilia yang dapat dipersonalisasi untuk mengabadikan momen serah terima jabatan.”
3. **Brand introduction:** makna souvenir dalam momen pergantian tanggung jawab.
4. **Kategori pilihan:** 3–6 kategori yang benar-benar tersedia.
5. **Featured collection:** satu produk/koleksi unggulan dengan foto besar.
6. **Personalisasi:** logo, nama, jabatan, tanggal, warna, pesan—hanya opsi yang tersedia.
7. **Craft & details:** foto close-up material dan finishing.
8. **Proses:** konsultasi → pilih produk/detail → setujui desain → produksi/quality check → pengiriman, disesuaikan dengan operasional sebenarnya.
9. **Portofolio:** proyek asli berizin; jika belum ada, tampilkan inspirasi konsep dengan label jelas.
10. **Artikel:** 2–3 artikel relevan.
11. **FAQ:** pertanyaan seputar kustomisasi, persiapan order, logo/nama, approval desain, dan waktu pengerjaan. Jawaban harus faktual.
12. **Final CTA:** ajakan konsultasi dan tombol WhatsApp.
13. **Footer:** brand, navigasi, kontak resmi, informasi legal bila tersedia.

## 10. Desain Halaman
- **`/layanan/`:** hero, layanan, opsi personalisasi, tahapan pemesanan, informasi yang perlu disiapkan, FAQ, CTA.
- **`/kategori/`:** intro, grid kategori berfoto, deskripsi, CTA. Filter hanya jika berguna.
- **`/portofolio/`:** dokumentasi proyek, detail jika tersedia, filter hanya bila jumlah proyek cukup. Labeli konsep secara jujur.
- **`/tentang/`:** cerita brand, filosofi, pendekatan kualitas, foto tim/workshop hanya jika asli.
- **`/artikel/`:** indeks editorial dengan gambar, kategori, tanggal, ringkasan.
- **`/artikel/[slug]/`:** breadcrumb, judul, tanggal/penulis valid, daftar isi bila berguna, heading terstruktur, internal link kontekstual, CTA.
- **`/kontak/`:** headline konsultasi, kanal resmi, formulir ringkas bila diperlukan, CTA WhatsApp.

## 11. Responsif
- **Desktop ≥1024 px:** editorial layout lebar, navigasi horizontal, grid 3 kolom bila sesuai.
- **Tablet 768–1023 px:** padding lebih kecil, grid 2 kolom, heading disesuaikan.
- **Mobile 360–767 px:** satu kolom, menu ringkas, CTA mudah disentuh, tidak ada teks menimpa foto, tidak ada horizontal overflow.

## 12. Motion
Transisi 150–250 ms, hover ringan, animasi masuk section opsional, hormati `prefers-reduced-motion`. Hindari carousel otomatis dan jangan menyembunyikan informasi penting di balik hover.

## 13. Konten UI
Bahasa Indonesia, profesional dan hangat, ringkas, tidak berlebihan. Hindari klaim “terbaik/nomor satu” tanpa bukti. CTA spesifik: “Konsultasikan Kebutuhan” atau “Tanyakan Produk”.

## 14. Design QA
- [ ] Brand SertijabKu konsisten.
- [ ] Layout premium, tidak terasa seperti template.
- [ ] Pola section bervariasi dan whitespace cukup.
- [ ] Hierarki tipografi jelas dan warna gold tidak berlebihan.
- [ ] Foto relevan, tajam, tidak cacat/AI-looking.
- [ ] Tidak ada portofolio, testimoni, atau logo klien palsu.
- [ ] Navigasi, CTA, dan formulir bekerja.
- [ ] Mobile nyaman dan tidak overflow pada 360 px.
- [ ] Alt text, heading semantik, dan tautan benar.
- [ ] Metadata, canonical, sitemap, dan robots.txt valid.
- [ ] `npm run build` berhasil.

## 15. Instruksi Implementasi untuk Antigravity
Baca PRD dan dokumen desain ini sebelum mengubah project Astro.

1. Audit struktur project, halaman, komponen, CSS, dan aset.
2. Pertahankan Astro dan rute yang sudah ditetapkan kecuali ada alasan teknis kuat.
3. Bangun design token terlebih dahulu: warna, tipografi, spacing, container, tombol, dan komponen.
4. Rancang beranda sebagai acuan visual, lalu terapkan sistem yang konsisten ke halaman lain tanpa membuat semua halaman identik.
5. Audit foto satu per satu. Ganti visual yang tidak relevan, generik, buruk, atau tampak AI.
6. Jangan mengarang kontak, alamat, harga, spesifikasi, klien, testimoni, atau klaim bisnis.
7. Tandai placeholder yang membutuhkan data pemilik bisnis dan jangan biarkan placeholder tampil di halaman publik.
8. Uji pada lebar 360, 390, 768, 1024, 1280, dan 1440 px.
9. Jalankan `npm run build`, perbaiki error, dan lakukan pemeriksaan visual semua halaman.
10. Jangan berhenti pada perubahan CSS kecil. Perbaiki art direction, layout, tipografi, fotografi, dan hierarki sampai hasil matang.

**Standar akhir:** SertijabKu harus terlihat sebagai brand spesialis souvenir premium dengan identitas kuat, fotografi produk meyakinkan, navigasi jelas, dan pengalaman pengguna yang matang. Keindahan visual tidak boleh mengalahkan kejelasan informasi dan kemudahan konsultasi.
