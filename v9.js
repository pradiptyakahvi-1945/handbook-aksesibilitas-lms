/* v9: lapisan penyempurnaan. Mode peninjau (?peninjau=1 atau ?admin=1) menampilkan catatan internal; mode publik menyembunyikannya. */
(function () {
  var H = window.HANDBOOK, B = window.HB, M = /[?&]peninjau=1/.test(location.search);
  window.PENINJAU = M;
  function sc(nos) { return nos.map(function (n) { return { jenis: "Standar", judul: "WCAG 2.2, SC " + n + " " + B.SC[n][0], url: B.U(B.SC[n][1]), ket: "Penjelasan resmi W3C WAI." }; }); }
  function p(t) { return { t: "p", teks: t }; }
  var DISC = "Checklist ini merupakan alat bantu pemeriksaan mandiri berdasarkan sejumlah kriteria aksesibilitas yang dipilih dari WCAG 2.2 dan disesuaikan dengan konteks pembelajaran pada LMS. Hasilnya bukan sertifikasi aksesibilitas dan tidak menyatakan bahwa seluruh persyaratan WCAG 2.2 Level AA telah terpenuhi.";

  /* ---- Sinonim pencarian ---- */
  var SIN = [["alt text", "teks alternatif", "alternatif teks", "alt"], ["caption", "subtitle", "teks tertutup", "takarir"], ["transkrip", "transcript"], ["judul", "heading"], ["kontras", "contrast"], ["pembaca layar", "screen reader", "nvda", "voiceover", "talkback"], ["keyboard", "papan ketik"], ["audiodeskripsi", "audio description", "deskripsi audio"], ["tautan", "link"], ["tombol", "button"], ["formulir", "form", "isian"], ["kuis", "quiz", "ujian"], ["tugas", "assignment"], ["zoom", "meet", "rekaman"]];
  B.varian = function (q) {
    var o = [q];
    SIN.forEach(function (g) { if (g.some(function (s) { return q === s || (q.length > 2 && s.indexOf(q) === 0); })) g.forEach(function (s) { if (o.indexOf(s) < 0) o.push(s); }); });
    return o;
  };

  /* ---- Halaman baru ---- */
  var i0 = H.menu.map(function (b) { return b.id; }).indexOf("pengujian");
  H.menu.splice(i0, 0, { id: "aktivitas-moodle", judul: "Kuis, Forum, Tugas, dan H5P" }, { id: "pengelola", judul: "Panduan untuk Pengelola LMS" });
  B.tandai("aktivitas-moodle"); B.tandai("pengelola");
  H.halaman["aktivitas-moodle"] = { blok: [
    p("Kuis, forum, tugas, H5P, dan rekaman Zoom atau Meet punya risiko aksesibilitas yang berbeda dari materi biasa. Halaman ini memuat prinsip umum yang berlaku di Moodle dan LMS lain. Langkah klik khusus BRONE belum diuji, sehingga tidak dicantumkan."),
    { t: "h2", teks: "Kuis dan tes berbatas waktu" },
    p("Batas waktu yang kaku menyulitkan pengguna pembaca layar, pengguna switch, dan mahasiswa yang membutuhkan waktu lebih (WCAG 2.2.1)."),
    { t: "ul", item: ["Beri waktu yang cukup, dan coba sendiri hanya dengan keyboard.", "Siapkan pengecualian atau perpanjangan waktu per mahasiswa sebelum kuis dimulai.", "Hindari soal yang hanya bisa dijawab dengan menyeret; sediakan cara lain (WCAG 2.5.7)."] },
    { t: "h2", teks: "Forum dan tugas" },
    { t: "ul", item: ["Tulis instruksi sebagai teks biasa: apa yang dikumpulkan, format berkas, dan tenggat (WCAG 3.3.2).", "Sebutkan bila lampiran harus berformat aksesibel, misalnya PDF bertag.", "Jangan meminta mahasiswa mengetik ulang informasi yang sama pada beberapa tahap (WCAG 3.3.7)."] },
    { t: "h2", teks: "H5P dan konten interaktif" },
    { t: "ul", item: ["Coba seluruh interaksi hanya dengan Tab, Enter, Spasi, dan tombol panah.", "Pilih tipe konten yang mendukung keyboard dan pembaca layar; hindari tipe yang tidak mendukungnya.", "Sediakan alternatif teks bila suatu tipe tidak dapat diakses."] },
    { t: "h2", teks: "Rekaman Zoom atau Meet" },
    { t: "ul", item: ["Aktifkan caption langsung selama kuliah bila tersedia.", "Periksa dan perbaiki transkrip otomatis sebelum dibagikan.", "Bagikan transkrip bersama rekaman."] },
    { t: "catatan", judul: "Cara cepat menguji", teks: ["Selesaikan satu kuis, satu tugas, dan satu aktivitas H5P tanpa mouse, lalu putar rekaman tanpa suara dengan caption menyala."] },
    B.rujukan(["2.2.1", "2.5.7", "3.3.7", "3.3.2"], [])
  ], sumber: sc(["2.2.1", "2.5.7", "3.3.7", "3.3.2"]) };
  H.halaman["pengelola"] = { blok: [
    p("Halaman ini merangkum pemeriksaan yang menjadi tanggung jawab pengelola atau pengembang LMS. Dosen tidak perlu mengubah kode; dosen cukup mencatat dan melaporkan temuan lewat checklist."),
    { t: "h2", teks: "Yang diperiksa" },
    { t: "ul", item: ["Keyboard dan fokus: semua fungsi dapat dipakai tanpa mouse, fokus terlihat dan tidak tertutup elemen menempel, tidak ada jebakan keyboard.", "Struktur komponen: tombol, tautan, dan kontrol memakai elemen HTML bawaan; komponen buatan sendiri punya peran, nama, dan status yang benar.", "Label dan formulir: setiap kolom berlabel, galat jelas, autocomplete untuk data pribadi, dan proses masuk tidak bergantung pada hafalan sandi.", "Tata letak: isi menyesuaikan lebar layar, teks dapat diperbesar 200%, target klik minimal 24 × 24 piksel.", "Teknologi bantu: uji dengan pembaca layar (NVDA, VoiceOver, TalkBack) dan pembesar layar.", "Pemutar media, editor teks, template mata kuliah, dan tema yang dipakai dosen."] },
    { t: "rujukan", judul: "Halaman teknis terkait", item: [{ teks: "Stylesheet (CSS)", url: "#/css" }, { teks: "Skrip (JS)", url: "#/js" }, { teks: "Tombol", url: "#/tombol" }, { teks: "Kolom Formulir", url: "#/formulir" }, { teks: "Elemen Kustom", url: "#/elemen-kustom" }] },
    { t: "h2", teks: "Menerima dan menindaklanjuti laporan dosen" },
    { t: "ol", item: ["Terima laporan: halaman, langkah mengulang masalah, dan bukti.", "Tentukan prioritas: hambatan yang menghalangi tugas inti didahulukan.", "Perbaiki di tema, plugin, atau pengaturan LMS; bila berasal dari vendor, laporkan ke vendor.", "Beri tahu pelapor, lalu periksa ulang dengan keyboard dan pembaca layar.", "Catat hasilnya dan perbarui pernyataan aksesibilitas."] },
    { t: "catatan", judul: "Cara cepat menguji", teks: ["Selesaikan satu tugas inti (membuka materi lalu mengumpulkan tugas) hanya dengan keyboard, lalu ulangi dengan pembaca layar."] },
    B.rujukan(["2.1.1", "2.4.7", "2.4.11", "4.1.2", "2.5.8", "3.3.8"], [])
  ], sumber: sc(["2.1.1", "2.4.11", "4.1.2", "2.5.8", "3.3.8"]) };

  /* ---- Pengayaan halaman tipis (Video, PDF, Pengujian, Pernyataan) ---- */
  function tambah(id, bl) { if (H.halaman[id]) H.halaman[id].blok.splice.apply(H.halaman[id].blok, [H.halaman[id].blok.length, 0].concat(bl)); }
  tambah("pengujian", [
    { t: "h2", teks: "Tes keyboard (sekitar 2 menit)" }, { t: "ol", item: ["Mulai dari awal halaman, lalu tekan Tab berulang kali.", "Periksa bahwa urutan fokus masuk akal dan posisi fokus selalu terlihat.", "Aktifkan tombol dengan Enter atau Spasi; tutup dialog dengan Esc.", "Pastikan fokus tidak pernah terjebak pada satu bagian."] },
    { t: "h2", teks: "Tes perbesaran dan kontras" }, { t: "ul", item: ["Perbesar peramban hingga 200%, lalu persempit jendela; isi tidak boleh terpotong atau perlu digulir ke samping.", "Ukur kontras dengan Colour Contrast Analyser atau WebAIM Contrast Checker, bukan dengan perkiraan mata."] },
    { t: "h2", teks: "Alat otomatis" }, { t: "p", teks: "WAVE (ekstensi peramban), axe DevTools, dan Lighthouse pada Chrome dapat dipakai gratis; Moodle juga memiliki Accessibility Toolkit bila diaktifkan. Alat otomatis hanya menangkap sebagian masalah, jadi hasilnya selalu dilengkapi uji manual." },
    { t: "h2", teks: "Pembaca layar" }, { t: "p", teks: "NVDA gratis untuk Windows, VoiceOver tersedia di Mac dan iPhone, dan TalkBack di Android. Cukup uji tugas inti: membuka halaman, membaca judul, mengikuti tautan, dan mengisi formulir." },
    { t: "h2", teks: "Mencatat temuan" }, { t: "p", teks: "Catat halaman, apa yang terjadi, alat yang dipakai, dan bukti (URL atau tangkapan layar). Tuliskan pada kolom catatan di checklist, lalu periksa ulang setelah diperbaiki." }
  ]);
  tambah("pdf-olah", [{ t: "catatan", judul: "Tanpa Adobe Acrobat Pro", teks: ["Acrobat Pro berbayar. Alternatif gratis: perbaiki struktur di dokumen sumber (Word, Google Docs, atau LibreOffice Writer), ekspor ulang sebagai PDF bertag, lalu periksa dengan PAC (PDF Accessibility Checker, untuk Windows). Untuk PDF pindaian, OCR tetap diperlukan agar teks dapat dibaca."] }]);
  tambah("video-caption", [{ t: "catatan", judul: "Cara praktis menyediakan caption", teks: ["Gunakan fitur subtitle pada layanan video yang Anda pakai: buat caption otomatis, koreksi istilah dan nama penutur, lalu terbitkan. Rekaman Zoom atau Meet juga dapat menghasilkan transkrip otomatis yang perlu Anda periksa sebelum dibagikan."] }]);
  tambah("pernyataan-buat", [{ t: "catatan", judul: "Batas klaim pernyataan", teks: [DISC] }]);

  /* ---- Hub bab: ringkasan satu kalimat per subbab ---- */
  var D = { "teks-umum": "bahasa halaman, perbesar teks, jarak teks", judul: "peta dokumen agar mudah dinavigasi", paragraf: "paragraf dan penekanan yang ditandai benar", kutipan: "menandai kutipan sebagai kutipan", daftar: "daftar berbutir dan bernomor sungguhan", tabel: "tabel dengan sel judul dan keterangan", "rujuk-silang": "rujukan ke gambar, tabel, atau bagian lain", tautan: "teks tautan yang menyebut tujuan", rumus: "rumus sebagai teks, bukan gambar", kode: "potongan kode yang terbaca dan dapat disalin", "warna-umum": "warna bukan satu-satunya penanda makna", "kontras-teks": "rasio kontras teks dan latar", "kontras-tombol": "kontras tombol, ikon, dan grafik", "gambar-informatif": "teks alternatif untuk gambar bermakna", "gambar-dekoratif": "menandai gambar hiasan agar dilewati", "audio-format": "rekaman jernih dan tidak putar otomatis", "audio-alternatif": "transkrip untuk audio", "audio-pemutar": "pemutar audio berlabel dan dapat dipakai keyboard", "video-pemutar": "kontrol pemutar video yang ramah semua pengguna", "video-caption": "teks tertutup untuk ucapan dan bunyi penting", "video-audiodeskripsi": "narasi untuk hal yang hanya terlihat", "video-alternatif": "transkrip lengkap ucapan dan deskripsi visual", "video-sematkan": "menyematkan video dari YouTube atau layanan lain", akordeon: "bagian yang dapat dibuka dan ditutup", "gambar-interaktif": "gambar dengan area yang dapat diklik", peta: "peta dengan alamat dan petunjuk tertulis", tombol: "tombol asli dengan nama jelas", formulir: "label, petunjuk, dan pesan galat pada isian", "elemen-kustom": "slider, menu, dan komponen buatan sendiri", jsxgraph: "grafik matematika interaktif", "pdf-ekspor": "membuat PDF bertag dari dokumen sumber", "pdf-olah": "memperbaiki tag, urutan baca, dan OCR", "pdf-periksa": "memeriksa PDF sebelum dibagikan", css: "ukuran huruf, reflow, dan fokus terlihat", js: "keyboard, jebakan fokus, dan pesan status", "pernyataan-buat": "menyusun pernyataan aksesibilitas", "pernyataan-ubah": "menjaga pernyataan tetap mutakhir" };
  H.menu.forEach(function (b) {
    var h = H.halaman[b.id]; if (!b.anak || !h) return;
    h.blok = h.blok.filter(function (x) { return !(x.t === "ul" || (x.t === "h2" && x.teks === "Isi bab ini") || (x.t === "p" && /^Pilih subbab/.test(x.teks)) || (x.t === "rujukan" && x.judul === "Halaman dalam bab ini")); });
    b.anak.forEach(function (a) { if (H.halaman[a[0]]) H.halaman[a[0]].ringkas = D[a[0]] || ""; });
    h.blok.push({ t: "hub", id: b.id });
  });

  /* ---- Penanggung jawab, tindak lanjut, dan butir checklist terkait ---- */
  var ROLE = { D: "judul paragraf kutipan daftar tabel rujuk-silang tautan rumus kode warna-umum gambar-informatif gambar-dekoratif audio-format audio-alternatif video-caption video-audiodeskripsi video-alternatif video-sematkan pdf-ekspor pdf-olah pdf-periksa pernyataan-buat pernyataan-ubah", B: "teks-umum kontras-teks kontras-tombol audio-pemutar video-pemutar akordeon gambar-interaktif peta formulir pengujian alat-lms", P: "tombol elemen-kustom jsxgraph css js" };
  var RT = { D: "Dosen. Anda dapat memperbaikinya langsung pada materi.", P: "Pengelola atau pengembang LMS. Dosen cukup mencatat dan melaporkan temuan; tidak perlu mengubah kode.", B: "Bersama. Dosen memperbaiki isi materi; pengelola LMS memastikan editor, tema, atau pemutar mendukungnya." };
  var JK = { D: "Perbaiki sesuai langkah di atas, lalu periksa ulang. Bila ragu, hubungi layanan disabilitas (lihat Kontak dan Bantuan).", P: "Catat halaman, langkah mengulang masalah, dan bukti (URL atau tangkapan layar), lalu laporkan ke pengelola LMS lewat Salin laporan di langkah 4 checklist.", B: "Perbaiki bagian isi yang menjadi tanggung jawab Anda. Bila masalah berasal dari editor, tema, atau pemutar, laporkan ke pengelola LMS beserta buktinya." };
  Object.keys(ROLE).forEach(function (r) {
    ROLE[r].split(" ").forEach(function (id) {
      var h = H.halaman[id]; if (!h) return;
      var bt = window.CEKLIS.butirUntuk(id);
      h.blok.unshift({ t: "catatan", judul: "Siapa yang bertanggung jawab", teks: [RT[r]] });
      if (bt.length) h.blok.unshift({ t: "aksi", id: id, ringkas: true });
      h.blok.push({ t: "catatan", judul: "Jika belum sesuai", teks: [JK[r]] });
      h.blok.push({ t: "aksi", id: id });
    });
  });

  /* ---- Rujukan hukum per topik (menggantikan rujukan seragam di tiap halaman) ---- */
  var LAW = { teks: "Pasal 24 (hak memperoleh informasi melalui media yang mudah diakses)", warna: 0, gambar: 0, audio: 0, video: 0, pdf: 0, interaktif: "Pasal 18 (hak atas aksesibilitas)", "tata-letak": "Pasal 18", pengujian: "Pasal 42 ayat (3) dan (4) (Unit Layanan Disabilitas)", pernyataan: "Pasal 42 ayat (3) dan (4)", "aktivitas-moodle": "Pasal 10 (pendidikan inklusif dan akomodasi yang layak)" };
  LAW.warna = LAW.gambar = LAW.audio = LAW.video = LAW.pdf = LAW.teks;
  function induk(id) { var r = id; H.menu.forEach(function (b) { if (b.id === id || (b.anak || []).some(function (a) { return a[0] === id; })) r = b.id; }); return r; }
  Object.keys(H.halaman).forEach(function (id) {
    var h = H.halaman[id], k = induk(id), l = LAW[k]; if (!h.sumber || id === "beranda") return;
    h.sumber = h.sumber.filter(function (s) { return s !== B.UU && s !== B.PLD; });
    if (l) h.sumber.push({ jenis: "Hukum", judul: "UU 8/2016 tentang Penyandang Disabilitas, " + l, url: B.UU.url });
    if (k === "pengujian" || k === "pernyataan") h.sumber.push(B.PLD);
  });

  /* ---- Beranda ---- */
  var br = H.halaman.beranda.blok;
  br.splice(2, 0, { t: "h2", id: "mulai", teks: "Mulai di sini" });
  br.forEach(function (b, k) {
    if (b.t === "ol" && /^Apa yang diperiksa/.test(b.item[0])) b.item = ["Tujuan dan siapa yang bertanggung jawab (dosen, pengelola LMS, atau bersama).", "Mengapa penting dan kelompok pengguna yang terdampak.", "Langkah-langkah, dengan contoh benar dan kurang tepat.", "Cara memeriksa, termasuk cara cepat menguji.", "Jika belum sesuai: tindakan perbaikan atau cara melapor.", "Butir checklist dan kriteria WCAG yang terkait."];
    if (b.t === "catatan" && b.judul === "Catatan kejujuran akademik" && !M) { b.judul = "Catatan tentang dasar hukum"; b.teks = ["Peraturan di atas bersifat umum (hak aksesibilitas, informasi, dan akomodasi yang layak). WCAG dipakai di sini sebagai acuan teknis, bukan sebagai kewajiban hukum yang dikutip dari satu pasal tertentu."]; }
    if (b.t === "kartu" && !M) b.item.forEach(function (c) { delete c.ikon; });
  });
  if (!M) { H.halaman.beranda.blok = br.filter(function (b) { return b.t !== "gambar"; }); var kt = H.halaman.kontak; kt.blok[0].teks = "Hubungi unit berikut bila Anda memerlukan bantuan teknis LMS, pendampingan aksesibilitas, atau ingin melaporkan kendala pada buku panduan ini."; }
  (function r(v) { if (typeof v === "string") return v; if (Array.isArray(v)) { v.forEach(function (x, k) { if (typeof x === "string") v[k] = x.replace("Setiap entri berurutan: alasan, langkah, contoh benar dan kurang tepat, rujukan.", "Setiap halaman berurutan: tujuan dan penanggung jawab, alasan, langkah, contoh, cara memeriksa, tindakan bila belum sesuai, dan butir checklist terkait."); else r(x); }); } else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { if (typeof v[k] === "string") v[k] = v[k].replace("Setiap entri berurutan: alasan, langkah, contoh benar dan kurang tepat, rujukan.", "Setiap halaman berurutan: tujuan dan penanggung jawab, alasan, langkah, contoh, cara memeriksa, tindakan bila belum sesuai, dan butir checklist terkait."); else r(v[k]); }); })(H.halaman["prinsip-ux"]);

  /* ---- Pembersihan tampilan publik ---- */
  function bersih() {
    var m = document.getElementById("konten"); if (!m || M) return;
    [].forEach.call(m.querySelectorAll(".tempat-gambar"), function (e) { var f = e.closest("figure"); if (f) f.remove(); });
    [].forEach.call(m.querySelectorAll(".rujukan li"), function (li) { if (/belum diringkas/.test(li.textContent)) li.remove(); });
    [].forEach.call(m.querySelectorAll(".kartu .remah"), function (e) { if (/^\[IKON:/.test(e.textContent)) e.remove(); });
    [].forEach.call(m.querySelectorAll(".kartu dd"), function (e) { if (e.textContent === "Belum diisi") e.textContent = "Belum tersedia"; });
    [].forEach.call(m.querySelectorAll(".catatan"), function (c) {
      var j = c.querySelector("strong.judul"), q = c.querySelector("p"); if (!j || !q) return;
      if (j.textContent === "Perlu diverifikasi") {
        if (/^(Langkah di BRONE|Bagian ini masih)/.test(q.textContent)) { j.textContent = "Belum diuji di BRONE"; q.textContent = "Langkah khusus BRONE di bagian ini belum diuji pada lingkungan BRONE UB. Gunakan sebagai petunjuk umum dan sesuaikan dengan tampilan editor Anda."; }
        else j.textContent = "Catatan ketersediaan";
      } else if (j.textContent === "Status draf") { j.textContent = "Catatan penggunaan"; q.textContent = "Panduan ini disusun dari WCAG 2.2 dan panduan W3C WAI. Langkah khusus BRONE atau Moodle belum diuji langsung pada BRONE UB."; }
    });
    [].forEach.call(m.querySelectorAll('[role="tab"]'), function (t) { if (t.textContent === "Editor BRONE") t.textContent = "Editor BRONE (belum diuji)"; });
  }
  document.addEventListener("DOMContentLoaded", function () {
    var k = document.getElementById("konten");
    new MutationObserver(bersih).observe(k, { childList: true }); bersih();
    if (/[?&](peninjau|admin)=1/.test(location.search) || EDITOR.aktif()) document.getElementById("tombolMasuk").hidden = false;
  });
})();
