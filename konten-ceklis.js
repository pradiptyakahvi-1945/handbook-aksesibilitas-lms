/* Halaman LMS Checklist. Taruh berkas checklist (HTML mandiri) di folder ceklis/index.html, lalu halaman ini menyematkannya. */
window.HANDBOOK.siap["ceklis"] = true;
window.HANDBOOK.halaman["ceklis"] = {
  judulHalaman: "Checklist Aksesibilitas Konten LMS",
  blok: [{ t: "ceklis" }]
};

window.HANDBOOK.siap["kontak"] = true;
window.HANDBOOK.halaman["kontak"] = { blok: [
  { t: "p", teks: "Hubungi unit berikut bila Anda memerlukan bantuan teknis LMS, pendampingan aksesibilitas, atau ingin melaporkan kendala pada buku panduan ini. Data kontak diisi dan diperbarui oleh admin lewat tombol Edit kontak." },
  { t: "kontak" }
] };

window.HANDBOOK.siap["alat-lms"] = true;
window.HANDBOOK.halaman["alat-lms"] = { blok: [
  { t: "p", teks: "Pemeriksaan manual perlu dilengkapi alat otomatis. LMS berbasis Moodle memiliki Accessibility Toolkit, pemeriksa konten kursus yang dikembangkan bersama Brickfield." },
  { t: "h2", teks: "Apa yang dilakukan toolkit" },
  { t: "p", teks: "Toolkit menganalisis konten pada aktivitas inti Moodle terhadap kaidah aksesibilitas yang umum, lalu menyusun laporan: daftar galat dengan tautan langsung ke lokasinya, rincian per aktivitas, rincian per jenis konten, dan ringkasan. Setelah kursus pernah dianalisis, perubahan berikutnya ikut dianalisis otomatis." },
  { t: "h2", teks: "Cara memakainya sebagai dosen" },
  { t: "ol", item: ["Pastikan admin LMS (DTI UB) telah mengaktifkan toolkit; admin perlu mendaftar ke Brickfield dan mengaktifkan analisis.", "Pada kursus Anda, tambahkan blok Accessibility review.", "Tekan tombol kirim untuk analisis dan tunggu beberapa menit.", "Buka laporan, lalu perbaiki dari daftar galat.", "Ulangi setelah Anda mengubah materi."] },
  { t: "catatan", judul: "Perlu diverifikasi", teks: ["Ketersediaan toolkit di BRONE UB bergantung pada konfigurasi DTI UB. Alat otomatis hanya menangkap sebagian masalah, sehingga pengujian manual pada bab Pengujian Aksesibilitas tetap diperlukan."] },
  { t: "rujukan", judul: "Bacaan lanjutan", item: [
    { teks: "MoodleDocs: Accessibility Toolkit", url: "https://docs.moodle.org/503/en/Accessibility_Toolkit" },
    { teks: "W3C WAI: ATAG untuk pendidikan", url: "https://www.w3.org/WAI/standards-guidelines/atag/education/" },
    { teks: "Docebo: persyaratan LMS (belum diringkas)", url: "https://www.docebo.com/learning-network/blog/lms-requirements/" },
    { teks: "University of Waterloo: panduan aksesibilitas mata kuliah (belum diringkas)", url: "https://uwaterloo.ca/accessible-teaching/sites/default/files/uploads/documents/uwaterloo-course-accessibility-guide-fillable.pdf" }
  ] }
], sumber: [
  { jenis: "Panduan", judul: "Accessibility Toolkit, MoodleDocs", url: "https://docs.moodle.org/503/en/Accessibility_Toolkit" },
  { jenis: "Standar", judul: "W3C WAI: ATAG untuk pendidikan", url: "https://www.w3.org/WAI/standards-guidelines/atag/education/" }
] };

window.MOODLE_LANGKAH = ["Unduh berkas pernyataan (.html) dari langkah 4.", "Buka mata kuliah Anda di BRONE dan aktifkan mode edit.", "Pilih Tambah aktivitas atau sumber daya, lalu pilih Halaman (Page) atau Label.", "Pada editor teks, buka tampilan kode HTML (tombol <>), lalu tempel isi pernyataan tanpa tag html, head, dan body.", "Simpan dan tampilkan, lalu periksa tampilannya memakai keyboard dan pembaca layar.", "Alternatif: unggah berkas .html sebagai sumber daya Berkas (File) dan beri nama yang jelas."];
(function () {
  var H = window.HANDBOOK, pb = H.halaman["pernyataan-buat"].blok;
  pb.push({ t: "h2", teks: "Menyematkan pernyataan di Moodle (BRONE UB)" }, { t: "ol", item: window.MOODLE_LANGKAH }, { t: "catatan", judul: "Status draf", teks: ["Langkah ini masih apa adanya dan perlu diverifikasi pada tampilan BRONE. Pernyataan dapat dibuat otomatis pada mode Checklist, langkah 4."] });
})();
window.HANDBOOK.siap["prinsip-ux"] = true;
window.HANDBOOK.halaman["prinsip-ux"] = { blok: [
  { t: "p", teks: "Buku panduan dan checklist ini dirancang dengan prinsip UI/UX dan desain inklusif. Prinsip yang sama dapat Anda terapkan pada materi kuliah sendiri." },
  { t: "kartu", item: [
    { judul: "Pengenalan, bukan pengingatan", baris: [["Prinsip", "Tampilkan pilihan dan petunjuk di layar agar pengguna tidak perlu mengingatnya."], ["Penerapan di sini", "Checklist memiliki empat langkah bernomor, panduan pengisian, dan tautan Baca di handbook pada setiap butir."]] },
    { judul: "Visibilitas status", baris: [["Prinsip", "Pengguna selalu tahu posisi dan kemajuannya."], ["Penerapan di sini", "Bar kemajuan, hitungan per kelompok, dan penanda halaman aktif pada menu."]] },
    { judul: "Konsistensi", baris: [["Prinsip", "Pola yang sama di setiap tempat mengurangi beban berpikir."], ["Penerapan di sini", "Setiap entri berurutan: alasan, langkah, contoh benar dan kurang tepat, rujukan."]] },
    { judul: "Pencegahan galat dan pemulihan", baris: [["Prinsip", "Cegah kesalahan dan bantu pengguna pulih bila terjadi."], ["Penerapan di sini", "Konfirmasi sebelum menghapus, batas unggahan 500 KB dengan pesan jelas, dan penyimpanan otomatis."]] },
    { judul: "Fleksibilitas dan efisiensi", baris: [["Prinsip", "Melayani pemula dan pengguna mahir."], ["Penerapan di sini", "Pencarian, bilah sisi yang dapat disembunyikan, dan navigasi keyboard."]] },
    { judul: "Desain inklusif: satu untuk banyak", baris: [["Prinsip", "Merancang untuk satu keterbatasan sering menolong banyak orang."], ["Penerapan di sini", "Kontras tinggi, label teks selain warna, dan fokus keyboard yang terlihat."]] }
  ] },
  { t: "rujukan", judul: "Rujukan", item: [
    { teks: "NN/g: 10 Usability Heuristics for User Interface Design", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" },
    { teks: "Inclusive Design Principles", url: "https://inclusivedesignprinciples.info/" },
    { teks: "Microsoft Inclusive Design", url: "https://inclusive.microsoft.design/" }
  ] }
], sumber: [
  { jenis: "UI/UX", judul: "NN/g: 10 Usability Heuristics", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" },
  { jenis: "Desain inklusif", judul: "Inclusive Design Principles", url: "https://inclusivedesignprinciples.info/" }
] };
