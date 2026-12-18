/* Daftar menu. Format anak: [id, judul]. Tambahkan 'siap' ke daftar
   HANDBOOK.siap pada file konten-*.js ketika sebuah halaman sudah selesai ditulis. */
window.HANDBOOK = {
  siap: {},
  halaman: {},
  menu: [
    { id: "beranda", judul: "Beranda" },
    { id: "teks", judul: "Konten Teks", anak: [
      ["teks-umum", "Informasi Umum tentang Teks"],
      ["judul", "Judul (Heading)"],
      ["paragraf", "Paragraf"],
      ["kutipan", "Kutipan"],
      ["daftar", "Daftar"],
      ["tabel", "Tabel"],
      ["rujuk-silang", "Referensi Silang"],
      ["tautan", "Tautan"],
      ["rumus", "Rumus"],
      ["kode", "Kode"]
    ]},
    { id: "warna", judul: "Warna", anak: [
      ["warna-umum", "Penggunaan Warna"],
      ["kontras-teks", "Kontras Teks"],
      ["kontras-tombol", "Kontras Tombol dan Grafis"]
    ]},
    { id: "gambar", judul: "Gambar dan Grafis", anak: [
      ["gambar-informatif", "Gambar Informatif dan Fungsional"],
      ["gambar-dekoratif", "Gambar Dekoratif"]
    ]},
    { id: "audio", judul: "Elemen Audio", anak: [
      ["audio-format", "Pemformatan Elemen Audio"],
      ["audio-alternatif", "Alternatif Media untuk Audio"],
      ["audio-pemutar", "Pemutar Media"]
    ]},
    { id: "video", judul: "Video dan Animasi", anak: [
      ["video-pemutar", "Pemutar Video"],
      ["video-caption", "Teks Tertutup (Caption)"],
      ["video-audiodeskripsi", "Audiodeskripsi"],
      ["video-alternatif", "Alternatif Teks Lengkap"],
      ["video-sematkan", "Menyematkan Video"]
    ]},
    { id: "interaktif", judul: "Elemen Interaktif", anak: [
      ["akordeon", "Akordeon"],
      ["gambar-interaktif", "Gambar Interaktif"],
      ["peta", "Peta"],
      ["tombol", "Tombol"],
      ["formulir", "Kolom Formulir"],
      ["elemen-kustom", "Elemen Kustom"],
      ["jsxgraph", "JSXGraph (Grafik Matematika Interaktif)"]
    ]},
    { id: "pdf", judul: "PDF", anak: [
      ["pdf-ekspor", "Ekspor Dokumen PDF"],
      ["pdf-olah", "Pascapemrosesan dengan Adobe Acrobat Pro"],
      ["pdf-periksa", "Pemeriksaan Aksesibilitas"]
    ]},
    { id: "tata-letak", judul: "Tata Letak Mata Kuliah", anak: [
      ["css", "Stylesheet (CSS)"],
      ["js", "Skrip (JS)"]
    ]},
    { id: "pengujian", judul: "Pengujian Aksesibilitas" },
    { id: "pernyataan", judul: "Unggah Pernyataan Aksesibilitas ke LMS", anak: [
      ["pernyataan-buat", "Membuat"],
      ["pernyataan-ubah", "Memperbarui"]
    ]},
    { id: "prinsip-ux", judul: "Prinsip UI/UX dan Desain Inklusif" },
    { id: "alat-lms", judul: "Alat Bantu di LMS" },
    { id: "kontak", judul: "Kontak dan Bantuan" }
  ]
};
