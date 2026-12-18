/* v9.1: navigasi berdasarkan aktivitas, bagian peran (pop-up), halaman WCAG sederhana. */
(function () {
  var H = window.HANDBOOK, B = window.HB;
  function p(t) { return { t: "p", teks: t }; }
  /* ---- Halaman aktivitas ---- */
  var AK = [
    ["a-teks", "Membuat materi teks", "Judul, paragraf, tabel, tautan.", "doc", "judul", "Materi teks yang rapi, mudah dinavigasi, dan terbaca pembaca layar.", [["judul", "Susun judul dan subjudul"], ["paragraf", "Tulis paragraf dan penekanan"], ["daftar", "Pakai daftar sungguhan"], ["tabel", "Buat tabel dengan sel judul"], ["tautan", "Tulis teks tautan yang jelas"], ["kontras-teks", "Pastikan teks terbaca jelas"], ["warna-umum", "Jangan hanya mengandalkan warna"]], "Buka daftar judul (Navigasi atau Outline) dan pastikan strukturnya urut dan bermakna."],
    ["a-gambar", "Menggunakan gambar", "Alt text, grafik, ilustrasi.", "gambar", "gambar-informatif", "Gambar yang pesannya tetap sampai bagi yang tidak dapat melihatnya.", [["gambar-informatif", "Tulis teks alternatif untuk gambar bermakna"], ["gambar-dekoratif", "Tandai gambar hiasan"], ["kontras-tombol", "Cek kontras grafik dan ikon"], ["gambar-interaktif", "Beri padanan teks pada gambar interaktif"]], "Baca teks alternatifnya saja. Apakah pesan gambar tetap sampai?"],
    ["a-video", "Mengunggah video", "Caption, transkrip, pemutar.", "video", "video-caption", "Video yang dapat diikuti tanpa suara maupun tanpa gambar.", [["video-caption", "Sediakan caption yang akurat"], ["video-audiodeskripsi", "Jelaskan informasi yang hanya terlihat"], ["video-alternatif", "Sediakan transkrip lengkap"], ["video-sematkan", "Sematkan video dengan judul iframe"], ["video-pemutar", "Pastikan pemutar dapat dipakai keyboard"]], "Putar tanpa suara dengan caption menyala. Apakah semua informasi tetap terpahami?"],
    ["a-audio", "Menyiapkan audio", "Rekaman, podcast, transkrip.", "audio", "audio-alternatif", "Audio yang jelas dan tersedia dalam bentuk teks.", [["audio-format", "Rekam dengan jernih dan tanpa putar otomatis"], ["audio-alternatif", "Sediakan transkrip"], ["audio-pemutar", "Pastikan pemutar berlabel dan dapat dipakai keyboard"]], "Baca transkrip saja. Apakah isinya setara dengan rekaman?"],
    ["a-pdf", "Membuat PDF", "Struktur dokumen dan pemeriksaan.", "pdf", "pdf-ekspor", "PDF bertag yang dapat dibaca pembaca layar.", [["pdf-ekspor", "Ekspor dari dokumen sumber dengan tag"], ["pdf-olah", "Perbaiki urutan baca, teks alternatif, dan OCR"], ["pdf-periksa", "Periksa sebelum dibagikan"]], "Coba blok teks pada PDF. Bila tidak bisa terblok, berkas masih berupa gambar."],
    ["a-kuis", "Kuis, forum, tugas, dan H5P", "Aktivitas Moodle dan rekaman kuliah.", "kuis", "aktivitas-moodle", "Aktivitas yang dapat dikerjakan semua mahasiswa dengan keyboard dan waktu yang wajar.", [["aktivitas-moodle", "Atur waktu, instruksi, dan alternatif seret-lepas"], ["formulir", "Periksa label dan pesan galat"], ["video-caption", "Beri caption pada rekaman kuliah"]], "Selesaikan satu kuis atau tugas hanya dengan keyboard."]
  ];
  var J = {}; H.menu.forEach(function (b) { J[b.id] = b.judul; (b.anak || []).forEach(function (a) { J[a[0]] = a[1]; }); });
  J["aktivitas-moodle"] = "Kuis, Forum, Tugas, dan H5P";
  var anak = [];
  AK.forEach(function (a) {
    anak.push([a[0], a[1]]); B.tandai(a[0]);
    H.halaman[a[0]] = { blok: [
      { t: "aksi", id: a[0], ke: a[4], ringkas: true },
      p("Tujuan: " + a[5] + " Ikuti urutan di bawah; setiap langkah membuka panduan rinci untuk kegiatan itu."),
      { t: "rujukan", judul: "Urutan kerja yang disarankan", item: a[6].map(function (s, i) { return { teks: (i + 1) + ". " + s[1] + " (" + (J[s[0]] || s[0]) + ")", url: "#/" + s[0] }; }) },
      { t: "catatan", judul: "Cara cepat menguji", teks: [a[7]] },
      { t: "aksi", id: a[0], ke: a[4] }
    ] };
  });
  var UB = AK.map(function (a) { return { judul: a[1], ket: a[2], ikon: a[3], url: "#/" + a[0] }; });
  UB.push({ judul: "Memeriksa aksesibilitas", ket: "Mulai checklist mata kuliah.", ikon: "periksa", url: "#/ceklis" }, { judul: "Mencari bantuan", ket: "Kontak dan panduan penggunaan.", ikon: "bantuan", url: "#/kontak" });
  B.tandai("aktivitas");
  H.halaman["aktivitas"] = { blok: [p("Pilih apa yang sedang Anda kerjakan. Anda tidak perlu tahu nama kategori teknisnya."), { t: "pintasan", item: UB }] };

  /* ---- WCAG dalam bahasa sederhana ---- */
  var W = [
    ["1.1.1 Konten Nonteks (A)", "Gambar yang bermakna punya teks pengganti; gambar hiasan ditandai agar dilewati.", "Baca teks alternatifnya; apakah pesan gambar tetap sampai?"],
    ["1.2.1 Hanya Audio atau Hanya Video (A)", "Audio saja punya transkrip; video tanpa suara punya teks atau audio pengganti.", "Baca transkrip tanpa mendengar."],
    ["1.2.2 Caption (A)", "Video yang bersuara punya caption.", "Putar tanpa suara dengan caption menyala."],
    ["1.2.3 Audiodeskripsi atau Alternatif Media (A)", "Hal yang hanya terlihat di video dijelaskan lewat narasi atau transkrip lengkap.", "Baca transkrip; apakah isi visualnya ada?"],
    ["1.2.4 Caption Langsung (AA)", "Siaran atau kuliah langsung punya caption.", "Nyalakan caption saat sesi langsung."],
    ["1.2.5 Audiodeskripsi (AA)", "Video punya narasi untuk informasi yang hanya terlihat.", "Dengarkan tanpa melihat layar."],
    ["1.3.1 Info dan Hubungan (A)", "Judul, daftar, dan tabel dibuat dengan fitur sungguhan, bukan hanya tampilan.", "Buka daftar judul atau pakai pembaca layar."],
    ["1.3.2 Urutan Bermakna (A)", "Urutan baca masuk akal.", "Baca isi tanpa gaya tampilan atau tekan Tab berurutan."],
    ["1.3.3 Karakteristik Sensorik (A)", "Instruksi tidak hanya bergantung pada bentuk, warna, atau posisi.", "Baca instruksi; apakah masih jelas tanpa melihat?"],
    ["1.3.5 Tujuan Input (AA)", "Kolom data pribadi dapat terisi otomatis.", "Coba isi otomatis dari peramban."],
    ["1.4.1 Penggunaan Warna (A)", "Warna bukan satu-satunya penanda makna.", "Lihat dalam tampilan abu-abu."],
    ["1.4.2 Kontrol Audio (A)", "Suara otomatis lebih dari 3 detik dapat dihentikan.", "Buka halaman; adakah suara yang berbunyi sendiri?"],
    ["1.4.3 Kontras Minimum (AA)", "Teks cukup kontras dengan latarnya (4,5:1; teks besar 3:1).", "Ukur dengan Colour Contrast Analyser."],
    ["1.4.4 Ubah Ukuran Teks (AA)", "Teks dapat diperbesar 200% tanpa kehilangan isi.", "Perbesar peramban dengan Ctrl dan +."],
    ["1.4.5 Teks dalam Gambar (AA)", "Gunakan teks asli, bukan gambar berisi tulisan.", "Coba blok teks pada gambar."],
    ["1.4.10 Reflow (AA)", "Di layar sempit atau zoom besar, isi tidak perlu digulir ke samping.", "Perbesar 400% pada jendela biasa."],
    ["1.4.11 Kontras Nonteks (AA)", "Batas tombol, kolom, dan ikon bermakna cukup kontras (3:1).", "Ukur dengan alat kontras."],
    ["1.4.12 Jarak Teks (AA)", "Jarak huruf dan baris dapat diperlebar tanpa teks terpotong.", "Pakai ekstensi pengubah jarak teks."],
    ["1.4.13 Konten saat Sorot atau Fokus (AA)", "Tooltip dapat ditutup dan tidak hilang saat disorot.", "Sorot tooltip, tekan Esc."],
    ["2.1.1 Keyboard (A)", "Semua fungsi dapat dipakai tanpa mouse.", "Kerjakan tugas hanya dengan keyboard."],
    ["2.1.2 Tanpa Jebakan Keyboard (A)", "Fokus keyboard tidak terkunci di satu bagian.", "Tekan Tab dan Shift+Tab di seluruh halaman."],
    ["2.2.1 Waktu Dapat Diatur (A)", "Batas waktu dapat diperpanjang atau dimatikan.", "Cari opsi perpanjangan waktu pada kuis."],
    ["2.2.2 Jeda, Henti, Sembunyi (A)", "Gerakan atau pembaruan otomatis lebih dari 5 detik dapat dijeda.", "Cari carousel atau animasi otomatis."],
    ["2.3.1 Tiga Kilatan (A)", "Tidak ada kilatan lebih dari tiga kali per detik.", "Putar animasi atau video."],
    ["2.4.2 Judul Halaman (A)", "Halaman punya judul yang menjelaskan isinya.", "Lihat judul pada tab peramban."],
    ["2.4.3 Urutan Fokus (A)", "Urutan fokus keyboard masuk akal.", "Tekan Tab berulang kali."],
    ["2.4.4 Tujuan Tautan (A)", "Teks tautan menjelaskan tujuannya.", "Baca daftar tautan; hindari “klik di sini”."],
    ["2.4.6 Judul dan Label (AA)", "Judul dan label menjelaskan topik atau tujuannya.", "Baca daftar judul."],
    ["2.4.7 Fokus Terlihat (AA)", "Posisi fokus keyboard terlihat jelas.", "Tekan Tab dan lihat penanda fokus."],
    ["2.4.11 Fokus Tidak Tertutup (AA)", "Elemen yang terfokus tidak tertutup header atau banner yang menempel.", "Tekan Tab pada halaman panjang."],
    ["2.5.3 Label dalam Nama (A)", "Nama tombol yang dibaca perangkat memuat teks yang terlihat.", "Bandingkan teks tombol dengan namanya di Inspect."],
    ["2.5.7 Gerakan Menyeret (AA)", "Aksi yang memakai seret punya cara lain.", "Coba selesaikan tanpa menyeret."],
    ["2.5.8 Ukuran Target (AA)", "Target klik minimal 24 × 24 piksel atau cukup berjarak.", "Ukur dengan Inspect."],
    ["3.1.1 Bahasa Halaman (A)", "Bahasa halaman diatur dengan benar.", "Periksa atribut bahasa atau properti dokumen."],
    ["3.1.2 Bahasa Bagian (AA)", "Bagian berbahasa lain ditandai.", "Cari kutipan berbahasa asing."],
    ["3.2.2 Saat Input (A)", "Mengisi kolom tidak memicu perubahan mendadak.", "Pilih opsi dan lihat apakah halaman berpindah sendiri."],
    ["3.2.6 Bantuan Konsisten (A)", "Bantuan atau kontak berada di tempat yang sama pada tiap halaman.", "Bandingkan tiga halaman."],
    ["3.3.1 Identifikasi Galat (A)", "Kesalahan isian disebutkan dengan jelas.", "Kirim formulir dengan sengaja salah."],
    ["3.3.2 Label atau Instruksi (A)", "Setiap kolom berlabel dan punya petunjuk.", "Lihat apakah label tetap tampak saat mengetik."],
    ["3.3.4 Pencegahan Galat (AA)", "Pengiriman penting dapat dicek, diperbaiki, atau dibatalkan.", "Coba kirim jawaban kuis."],
    ["3.3.7 Entri Berulang (A)", "Informasi yang sama tidak diminta berulang dalam satu proses.", "Ikuti alur sampai selesai."],
    ["3.3.8 Autentikasi Aksesibel (AA)", "Masuk tidak bergantung pada hafalan atau menyalin sandi.", "Coba tempel sandi dan pakai pengelola sandi."],
    ["4.1.2 Nama, Peran, Nilai (A)", "Komponen diumumkan dengan nama, jenis, dan keadaannya.", "Uji dengan pembaca layar."],
    ["4.1.3 Pesan Status (AA)", "Pesan status diumumkan tanpa memindahkan fokus.", "Simpan jawaban dengan pembaca layar aktif."]
  ];
  B.tandai("wcag-sederhana");
  H.halaman["wcag-sederhana"] = { blok: [
    p("Halaman ini meringkas kriteria WCAG 2.2 yang dipakai di checklist dalam bahasa sehari-hari. Ringkasan ini ditulis untuk keperluan buku panduan; untuk bunyi resmi kriteria, buka tautan WCAG pada tiap butir checklist."),
    { t: "h2", teks: "Istilah yang sering muncul" },
    { t: "ul", item: ["SC (Success Criterion): satu butir syarat dalam WCAG, bernomor seperti 1.4.3.", "Level A dan AA: tingkat syarat. Checklist ini berfokus pada Level A dan AA.", "POUR: empat prinsip WCAG, yaitu dapat dipersepsi, dapat dioperasikan, dapat dipahami, dan kokoh.", "Teks alternatif (alt text): teks pengganti gambar yang dibacakan pembaca layar.", "Pembaca layar: perangkat lunak yang membacakan isi layar, misalnya NVDA, VoiceOver, dan TalkBack.", "ARIA: penanda tambahan untuk komponen buatan sendiri. Dosen jarang perlu menyentuhnya; ini urusan pengelola LMS."] },
    { t: "tabel", judul: "Kriteria WCAG 2.2 pada checklist, dalam bahasa sederhana", kepala: ["Kriteria (level)", "Intinya", "Cara uji cepat"], baris: W },
    { t: "rujukan", judul: "Bacaan lanjutan", item: [{ teks: "Simple WCAG: kriteria WCAG 2.2 dalam bahasa sederhana (bahasa Inggris)", url: "https://simplewcag.org/" }] }
  ], sumber: [{ jenis: "Standar", judul: "Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/", ket: "Rekomendasi resmi W3C." }, { jenis: "Rujukan", judul: "Simple WCAG", url: "https://simplewcag.org/", ket: "Penjelasan WCAG 2.2 dalam bahasa sederhana oleh Thiago Piacentini." }] };

  /* ---- Menu ---- */
  var i = H.menu.map(function (b) { return b.id; }).indexOf("beranda");
  H.menu.splice(i + 1, 0, { id: "aktivitas", judul: "Mulai dari Aktivitas", anak: anak }, { id: "wcag-sederhana", judul: "WCAG dalam Bahasa Sederhana" });

  /* ---- Beranda: tombol aktivitas dan bagian peran ---- */
  var R = [
    { kode: "dosen", filter: "D", judul: "Dosen", ringkas: "Membuat dan memperbaiki materi serta aktivitas.", peran: "Pembuat dan pengelola materi mata kuliah.", tanggung: ["Struktur dan isi materi: judul, teks alternatif, caption, PDF.", "Instruksi dan pengaturan aktivitas yang dapat Anda ubah, misalnya waktu kuis.", "Mencatat dan melaporkan temuan yang berasal dari sistem LMS."], langkah: ["Pilih tugas yang akan Anda kerjakan pada bagian Apa yang ingin Anda lakukan.", "Ikuti langkah dan contoh pada panduan.", "Periksa hasilnya di checklist (peran Dosen).", "Laporkan temuan sistem ke pengelola LMS.", "Pasang pernyataan aksesibilitas pada mata kuliah."] },
    { kode: "pengelola", filter: "P", judul: "Pengelola LMS", ringkas: "Memastikan sistem, tema, dan fitur LMS mendukung aksesibilitas.", peran: "Tim yang mengelola LMS, tema, plugin, editor, dan pemutar media.", tanggung: ["Keyboard, fokus, label, dan peran komponen.", "Tata letak responsif, ukuran target, dan proses masuk.", "Menerima dan menindaklanjuti laporan dosen."], langkah: ["Buka Panduan untuk Pengelola LMS.", "Periksa butir checklist berlabel Pengelola LMS.", "Uji dengan keyboard dan pembaca layar.", "Prioritaskan dan perbaiki laporan dosen, lalu beri tahu pelapor.", "Perbarui pernyataan aksesibilitas."] },
    { kode: "bersama", filter: "semua", judul: "Bersama", ringkas: "Hal yang memerlukan kerja sama dosen dan pengelola.", peran: "Area yang tanggung jawabnya terbagi: pemutar video, editor teks, templat mata kuliah, serta kuis dan H5P.", tanggung: ["Dosen: isi dan pengaturan pada materinya.", "Pengelola LMS: dukungan pada editor, tema, dan pemutar."], langkah: ["Dosen memeriksa bagian isinya.", "Bila masalah berasal dari editor atau pemutar, catat bukti (URL atau tangkapan layar).", "Kirim laporan lewat langkah 4 checklist.", "Pengelola memperbaiki dan memberi tahu pelapor.", "Dosen memeriksa ulang."] }
  ];
  var bl = H.halaman.beranda.blok, k = bl.map(function (b) { return b.id; }).indexOf("mulai");
  bl.splice(k, 1,
    { t: "h2", id: "mulai", teks: "Apa yang ingin Anda lakukan?" },
    p("Pilih kegiatan yang sedang Anda kerjakan. Panduan akan menuntun langkah demi langkah, dan checklist menyesuaikan."),
    { t: "pintasan", item: UB },
    { t: "h3", teks: "Mulai dalam 5 menit (untuk dosen)" },
    { t: "ol", item: ["Pakai gaya Judul (Heading) sungguhan, bukan teks tebal.", "Beri teks alternatif pada gambar yang bermakna.", "Sediakan caption untuk video dan transkrip untuk audio.", "Pastikan teks terbaca jelas dan warna bukan satu-satunya penanda.", "Ekspor PDF bertag; jangan memakai Print to PDF atau foto halaman."] },
    { t: "h2", id: "peran", teks: "Pilih peran Anda" },
    p("Klik salah satu peran untuk melihat tanggung jawab dan langkah yang perlu dilakukan."),
    { t: "peran", item: R });
})();
