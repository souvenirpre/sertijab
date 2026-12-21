// Data identitas resmi SertijabKu (bagian dari Saka Souvenir — CV. Saudagar Kaya Abadi).
// Nomor telepon/WhatsApp, alamat Google Maps, legal name, dan jam operasional sudah dikonfirmasi pemilik bisnis.
// Masih perlu dikonfirmasi sebelum tayang: `domain`, `email`, hari buka spesifik, dan akun Instagram resmi.
export const site = {
  brand: 'SertijabKu',
  parentBrand: 'Saka Souvenir',
  legalName: 'CV. Saudagar Kaya Abadi',
  category: 'Souvenir dan Merchandise Serah Terima Jabatan',
  positioning: 'Premium Souvenir & Memorabilia for Special Moments',
  tagline: 'Mengabadikan Momen, Menghargai Pengabdian.',
  domain: 'https://www.domain-anda.com', // TODO: ganti dengan domain produksi resmi (dan samakan di astro.config.mjs, public/robots.txt, public/llms.txt)
  whatsapp: '6282131087971',
  phoneDisplay: '0821-3108-7971',
  phoneE164: '+6282131087971',
  streetAddress: 'Jl. Bandara Palmerah No. D3-35B, Cemorokandang, Kec. Kedungkandang',
  addressLocality: 'Kota Malang',
  addressRegion: 'Jawa Timur',
  postalCode: '65138',
  location: 'Jl. Bandara Palmerah No. D3-35B, Cemorokandang, Kec. Kedungkandang, Kota Malang, Jawa Timur 65138',
  locationShort: 'Cemorokandang, Kota Malang, Jawa Timur',
  mapsUrl: 'https://maps.app.goo.gl/oXPfn5FRnS6KG6Ru8',
  hoursDisplay: '08:00–17:00 WIB',
  hoursOpens: '08:00',
  hoursCloses: '17:00',
  geo: {
    latitude: -7.9907544,
    longitude: 112.6804383,
  },
  serviceArea: 'Melayani pengiriman ke seluruh Indonesia',
  instagram: '', // TODO: isi URL Instagram resmi bila sudah tersedia
};

export const waLink = (
  message = 'Halo SertijabKu, saya ingin konsultasi kebutuhan souvenir serah terima jabatan.'
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/layanan/' },
  { label: 'Kategori', href: '/kategori/' },
  { label: 'Portofolio', href: '/portofolio/' },
  { label: 'Tentang Kami', href: '/tentang/' },
  { label: 'Artikel', href: '/artikel/' },
  { label: 'Kontak', href: '/kontak/' },
];

export const whyChooseUs = [
  {
    number: '01',
    title: 'Pilihan produk yang beragam',
    desc: 'Mulai dari plakat, trophy, miniatur, gift set, aksesori meja, hingga konsep custom yang relevan dengan kebutuhan acara resmi.',
  },
  {
    number: '02',
    title: 'Konsep desain dapat disesuaikan',
    desc: 'Opsi personalisasi logo, nama, jabatan, tanggal, warna, dan pesan penghormatan dibahas mengikuti identitas lembaga.',
  },
  {
    number: '03',
    title: 'Konsultasi berdasarkan kebutuhan acara',
    desc: 'Setiap rekomendasi disusun dari pemahaman terhadap profil penerima, jumlah kebutuhan, anggaran, dan jadwal acara.',
  },
  {
    number: '04',
    title: 'Pilihan untuk berbagai karakter institusi',
    desc: 'Melayani instansi pemerintah, TNI/Polri, BUMN/BUMD, perusahaan swasta, organisasi profesional, serta institusi pendidikan.',
  },
];

export const personalisationOptions = [
  { label: 'Logo resmi instansi atau perusahaan', note: 'Disesuaikan proporsinya dengan format file resmi yang diberikan.' },
  { label: 'Nama, gelar, dan jabatan', note: 'Diperiksa bersama sebelum proses persetujuan desain final.' },
  { label: 'Tanggal & momentum acara', note: 'Masa bakti, tanggal serah terima, atau keterangan kegiatan.' },
  { label: 'Warna aksen & nuansa kemasan', note: 'Mengikuti karakter formal acara maupun panduan visual lembaga.' },
  { label: 'Pesan apresiasi khusus', note: 'Kalimat penghormatan singkat pada produk maupun kartu ucapan.' },
];

export const orderProcess = [
  {
    number: '01',
    title: 'Konsultasi kebutuhan',
    desc: 'Ceritakan jenis acara, profil penerima, perkiraan jumlah, anggaran, serta batas waktu penerimaan.',
  },
  {
    number: '02',
    title: 'Pemilihan produk dan konsep',
    desc: 'Diskusikan opsi produk, arah visual, personalisasi, dan kemasan yang sesuai karakter instansi.',
  },
  {
    number: '03',
    title: 'Persetujuan desain dan penawaran',
    desc: 'Periksa rancangan desain, ejaan nama, spesifikasi teknis, biaya, serta jadwal sebelum dilanjutkan.',
  },
  {
    number: '04',
    title: 'Produksi dan pengiriman',
    desc: 'Pengerjaan dilakukan setelah konfirmasi final, dilanjutkan pengecekan hasil dan pengiriman sesuai kesepakatan.',
  },
];

export const homepageFaqs = [
  {
    question: 'Apakah produk bisa custom?',
    answer:
      'Opsi penyesuaian desain seperti logo instansi, nama, gelar, jabatan, tanggal acara, pesan apresiasi, maupun warna aksen dapat dikonsultasikan. Ketersediaan teknis bergantung pada jenis produk yang dipilih.',
  },
  {
    question: 'Apakah bisa memesan dalam jumlah banyak?',
    answer:
      'Kebutuhan satuan maupun jumlah lebih banyak dapat didiskusikan sejak awal. Mohon sampaikan perkiraan jumlah dan jadwal acara agar ketersediaan kapasitas dapat dikonfirmasi oleh tim kami.',
  },
  {
    question: 'Apakah bisa konsultasi desain terlebih dahulu?',
    answer:
      'Tentu. Anda dapat menyampaikan konsep awal, referensi visual, atau kebutuhan identitas lembaga. Tim kami akan membantu memetakan opsi produk dan arah desain sebelum penawaran disepakati.',
  },
  {
    question: 'Berapa lama proses produksi?',
    answer:
      'Waktu pengerjaan berbeda-beda tergantung jenis produk, tingkat kustomisasi, jumlah pesanan, dan jadwal antrean produksi. Sampaikan tanggal acara Anda agar estimasi yang realistis dapat dikonfirmasi.',
  },
  {
    question: 'Apakah melayani pengiriman ke luar kota?',
    answer:
      'Kebutuhan pengiriman antar kota dapat dikonsultasikan dengan menyertakan kota tujuan, jumlah paket, dan tenggat penerimaan agar opsi pengemasan pengaman dan pengiriman dapat diperiksa.',
  },
];
