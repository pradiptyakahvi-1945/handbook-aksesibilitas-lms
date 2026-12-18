/* Mode Checklist: info mata kuliah, butir periksa bertaut ke handbook dan W3C, kemajuan, pencarian. Data disimpan di peramban. */
window.CEKLIS = (function () {
  "use strict";
  var H = window.HANDBOOK, B = window.HB, KEY = "hb-ceklis";
  var FAK = ["Hukum", "Ekonomi dan Bisnis", "Teknik", "Pertanian", "Peternakan", "Perikanan dan Ilmu Kelautan", "Ilmu Administrasi", "Teknologi Pertanian", "Kedokteran", "MIPA", "Ilmu Budaya", "Ilmu Sosial dan Ilmu Politik", "Kedokteran Gigi", "Ilmu Komputer", "Kedokteran Hewan", "Vokasi", "Ilmu Kesehatan", "Sekolah Pascasarjana", "Lainnya"];
  var INFO = [["nama", "Nama mata kuliah", "text"], ["kode", "Kode mata kuliah", "text"], ["semester", "Semester", "radio", ["Ganjil", "Genap", "Antara"]], ["tahun", "Tahun akademik (mis. 2026/2027)", "text"], ["lms", "Platform pembelajaran (LMS)", "select", ["BRONE UB", "Google Classroom", "LMS lain"]], ["lmsLain", "Nama LMS lain", "text"], ["instansi", "Instansi", "radio", ["Universitas Brawijaya", "Bukan Universitas Brawijaya"]], ["instansiLain", "Nama instansi", "text"], ["fakultas", "Fakultas", "datalist"], ["prodi", "Program studi", "text"], ["pjNama", "Penanggung jawab: nama", "text"], ["pjEmail", "Penanggung jawab: email", "email"], ["pjHp", "Penanggung jawab: nomor HP", "tel"]];
  var G = [
    ["Tata letak halaman", [["Teks terbaca jelas di atas latarnya: rasio kontras minimal 4,5:1 (teks besar 3:1).", "1.4.3", "kontras-teks", "B"], ["Teks dapat diperbesar hingga 200% tanpa ada isi atau tombol yang terpotong.", "1.4.4", "css", "P"], ["Isi menyesuaikan lebar jendela yang sempit; tidak perlu menggulir ke samping.", "1.4.10", "css", "P"], ["Batas tombol, kolom isian, dan ikon bermakna cukup jelas (kontras minimal 3:1).", "1.4.11", "kontras-tombol", "B"], ["Jarak baris dan huruf dapat diperlebar tanpa ada teks yang terpotong.", "1.4.12", "css", "P"], ["Posisi fokus keyboard terlihat jelas pada setiap elemen.", "2.4.7", "css", "P"]]],
    ["Kriteria umum", [["Bahasa halaman atau dokumen sudah diatur (Indonesia) agar pembaca layar mengucapkannya dengan benar.", "3.1.1", "teks-umum", "B"], ["Halaman atau dokumen punya judul yang menjelaskan isinya.", "2.4.2", "teks-umum", "D"], ["Urutan isi masuk akal bila dibaca dari atas ke bawah tanpa tampilan visual.", "1.3.2", "teks-umum", "D"], ["Semua fungsi dapat dipakai hanya dengan Tab, Enter, Spasi, dan tombol panah (tanpa mouse).", "2.1.1", "js", "P"], ["Komponen buatan sendiri (menu, slider, tab) diumumkan pembaca layar lengkap dengan nama, jenis, dan keadaannya.", "4.1.2", "elemen-kustom", "P"]]],
    ["Konten teks", [["Judul memakai gaya Heading sungguhan dengan tingkat berurutan.", "1.3.1", "judul", "D"], ["Paragraf dan bagian yang ditonjolkan ditandai dengan benar.", "1.3.1", "paragraf", "D"], ["Daftar berbutir dan bernomor memakai fitur daftar.", "1.3.1", "daftar", "D"], ["Kutipan ditandai sebagai kutipan.", "1.3.1", "kutipan", "D"], ["Tabel memiliki sel judul dan keterangan, dan tidak dipakai untuk tata letak.", "1.3.1", "tabel", "D"], ["Informasi penting tidak hanya berupa tulisan di dalam gambar.", "1.4.5", "teks-umum", "D"], ["Rumus dan kode ditulis sebagai teks (bukan gambar).", "1.4.5", "rumus", "D"], ["Instruksi tidak hanya bergantung pada bentuk, warna, atau posisi (mis. \u201cklik tombol hijau di kanan\u201d).", "1.3.3", "teks-umum", "D", "Baca instruksi tanpa melihat layar; apakah masih jelas apa yang harus dilakukan?"], ["Judul dan label menjelaskan topik atau tujuannya.", "2.4.6", "judul", "D"]]],
    ["Warna dan tautan", [["Informasi tidak hanya disampaikan lewat warna.", "1.4.1", "warna-umum", "D"], ["Teks tautan menyebut tujuannya; tautan unduhan menyebut formatnya.", "2.4.4", "tautan", "D"]]],
    ["Gambar", [["Gambar yang bermakna memiliki teks alternatif yang tepat.", "1.1.1", "gambar-informatif", "D"], ["Gambar hiasan ditandai dekoratif.", "1.1.1", "gambar-dekoratif", "D"], ["Gambar interaktif dan peta dapat dioperasikan dengan keyboard dan punya padanan teks.", "2.1.1", "gambar-interaktif", "B"]]],
    ["Audio dan video", [["Audio memiliki transkrip.", "1.2.1", "audio-alternatif", "D"], ["Video memiliki caption yang akurat.", "1.2.2", "video-caption", "D"], ["Informasi yang hanya terlihat (rumus, grafik) diucapkan atau diberi audiodeskripsi.", "1.2.5", "video-audiodeskripsi", "D"], ["Tersedia alternatif teks lengkap untuk video.", "1.2.3", "video-alternatif", "D"], ["Audio dan video tidak berbunyi otomatis lebih dari tiga detik tanpa kontrol berhenti.", "1.4.2", "audio-pemutar", "B"], ["Setiap tombol pemutar (putar, jeda, volume, caption) punya nama yang terbaca.", "4.1.2", "video-pemutar", "B"], ["Video sematan (iframe) diberi judul yang menjelaskan isinya.", "4.1.2", "video-sematkan", "D"], ["Semua kontrol pemutar dapat dijangkau dan dioperasikan hanya dengan keyboard.", "2.1.1", "video-pemutar", "B"]]],
    ["Formulir dan elemen interaktif", [["Setiap kolom isian memiliki label yang terlihat dan terhubung.", "3.3.2", "formulir", "B"], ["Kolom data pribadi (nama, email) bisa terisi otomatis oleh peramban (atribut autocomplete).", "1.3.5", "formulir", "P"], ["Pesan galat jelas dan menyebut kolom yang bermasalah.", "3.3.1", "formulir", "B"], ["Tombol memakai elemen tombol asli dengan nama yang jelas.", "4.1.2", "tombol", "P"], ["Akordeon memberi tahu keadaan buka dan tutup.", "4.1.2", "akordeon", "B"], ["Slide, animasi, atau pembaruan otomatis yang berjalan lebih dari 5 detik dapat dijeda atau dihentikan.", "2.2.2", "", "B", "Cari carousel atau animasi otomatis; adakah tombol jeda?"], ["Tooltip atau pop-up yang muncul saat disorot dapat ditutup dengan Esc dan tidak hilang saat kursor berpindah ke atasnya.", "1.4.13", "", "P", "Sorot elemen bertooltip, tekan Esc, lalu gerakkan kursor ke tooltipnya."], ["Nama tombol yang dibaca pembaca layar memuat teks yang terlihat pada tombol (agar dapat dikendalikan dengan suara).", "2.5.3", "tombol", "P", "Bandingkan teks tombol di layar dengan namanya pada panel Accessibility di Inspect."]]],
    ["Dokumen PDF", [["PDF diekspor dari dokumen sumber dengan tag struktur, judul, dan bahasa.", "1.3.1", "pdf-ekspor", "D"], ["Urutan baca dan teks alternatif pada PDF sudah diperbaiki.", "1.3.2", "pdf-olah", "D"], ["PDF diperiksa dengan pemeriksa aksesibilitas dan pembaca layar.", "1.3.1", "pdf-periksa", "D"], ["PDF hasil pindaian atau foto halaman sudah di-OCR sehingga teksnya dapat dipilih dan dibaca pembaca layar.", "1.3.1", "pdf-olah", "D", "Coba blok teks di PDF dengan kursor. Bila tidak bisa terblok, berkas masih berupa gambar."]]],
    ["Pengujian dan pernyataan", [["Mata kuliah diuji dengan alat otomatis dan uji manual (keyboard, perbesaran, tampilan abu-abu).", "", "pengujian", "B"], ["Pernyataan aksesibilitas dan kontak bantuan dicantumkan pada mata kuliah.", "", "pernyataan-buat", "D"]]],
    ["Aktivitas Moodle (kuis, forum, tugas, H5P, Zoom/Meet)", [["Kuis atau tes berbatas waktu: waktu dapat diperpanjang atau dinonaktifkan bagi peserta yang membutuhkan.", "2.2.1", "aktivitas-moodle", "D", "Buka pengaturan kuis dan cari opsi perpanjangan waktu per peserta."], ["Instruksi kuis, forum, dan tugas jelas: apa yang dikerjakan, formatnya, dan tenggatnya.", "3.3.2", "aktivitas-moodle", "D", "Minta rekan membaca instruksi, lalu tanyakan apa yang harus dikumpulkan dan kapan."], ["Soal seret-lepas atau mengurutkan dapat diselesaikan tanpa menyeret (ada cara lain).", "2.5.7", "aktivitas-moodle", "B", "Coba selesaikan soal tanpa menyeret; periksa apakah ada tombol atau pilihan pengganti."], ["Konten H5P dapat dioperasikan hanya dengan keyboard.", "2.1.1", "aktivitas-moodle", "B", "Pindah antar elemen H5P hanya dengan Tab, Enter, Spasi, dan tombol panah."], ["Tidak ada konten yang berkedip lebih dari tiga kali per detik.", "2.3.1", "aktivitas-moodle", "D", "Putar video atau animasi; bila ada kilatan cepat, ganti materinya."], ["Rekaman Zoom atau Meet yang dibagikan memiliki caption atau transkrip yang sudah dicek.", "1.2.2", "aktivitas-moodle", "D", "Nyalakan caption lalu bandingkan dengan ucapan pada beberapa menit pertama."], ["Dalam satu proses (mis. pendaftaran, pengumpulan tugas), mahasiswa tidak diminta mengetik ulang informasi yang sama.", "3.3.7", "aktivitas-moodle", "B", "Ikuti alur sampai selesai dan catat isian yang diminta dua kali."], ["Pengiriman jawaban kuis atau tugas dapat diperiksa, diperbaiki, atau dibatalkan sebelum final.", "3.3.4", "aktivitas-moodle", "B", "Coba kirim jawaban; apakah ada langkah konfirmasi atau peninjauan?"], ["Kuliah daring langsung (Zoom/Meet) menyediakan caption langsung.", "1.2.4", "aktivitas-moodle", "D", "Mulai sesi, nyalakan caption langsung, dan pastikan fiturnya tersedia."]]],
    ["Sistem LMS (WCAG 2.2)", [["Target klik (tombol, ikon, tautan) berukuran minimal 24 × 24 piksel atau cukup berjarak.", "2.5.8", "tombol", "P", "Periksa dengan alat Inspect pada peramban, atau uji ketuk di ponsel."], ["Fokus keyboard tidak tertutup elemen lain, misalnya header atau banner yang menempel.", "2.4.11", "css", "P", "Tekan Tab di halaman panjang; pastikan elemen terfokus tidak tersembunyi di balik header."], ["Proses masuk (login) tidak bergantung pada menghafal atau mengetik ulang sandi: tempel sandi atau pengelola sandi diizinkan.", "3.3.8", "", "P", "Coba masuk dengan menempel sandi dan dengan pengelola sandi peramban."], ["Tautan bantuan atau kontak berada di tempat yang sama pada setiap halaman mata kuliah.", "3.2.6", "kontak", "B", "Bandingkan letak tautan bantuan pada tiga halaman berbeda."], ["Pesan status (mis. \u201cjawaban tersimpan\u201d, \u201cwaktu hampir habis\u201d) diumumkan pembaca layar tanpa memindahkan fokus.", "4.1.3", "", "P", "Dengan pembaca layar aktif, simpan jawaban kuis lalu dengarkan apakah ada pengumuman."]]]
  ];
  var JA = { 2: "teks", 3: "teks", 4: "gambar", 5: "media", 6: "interaktif", 7: "pdf", 9: "aktivitas" };
  G.forEach(function (g, i) { g[2] = JA[i] || null; g[1].forEach(function (x, j) { x[5] = i + "." + j; }); });
  var LV = {"1.2.4":"AA","1.3.3":"A","1.4.13":"AA","2.2.2":"A","2.4.6":"AA","2.5.3":"A","3.3.4":"AA","1.1.1":"A","1.2.1":"A","1.2.2":"A","1.2.3":"A","1.2.5":"AA","1.3.1":"A","1.3.2":"A","1.3.5":"AA","1.4.1":"A","1.4.2":"A","1.4.3":"AA","1.4.4":"AA","1.4.5":"AA","1.4.10":"AA","1.4.11":"AA","1.4.12":"AA","2.1.1":"A","2.1.2":"A","2.2.1":"A","2.3.1":"A","2.4.2":"A","2.4.3":"A","2.4.4":"A","2.4.7":"AA","2.4.11":"AA","2.5.7":"AA","2.5.8":"AA","3.1.1":"A","3.1.2":"AA","3.2.2":"A","3.2.6":"A","3.3.1":"A","3.3.2":"A","3.3.7":"A","3.3.8":"AA","4.1.2":"A","4.1.3":"AA"};
  var KOMB = ["1.1.1","1.3.1","1.3.5","1.4.3","1.4.5","1.4.11","2.4.2","2.5.8","3.1.1","3.3.2","4.1.2"];
  var PERAN = { D: "Dosen", P: "Pengelola LMS", B: "Bersama" };
  var STS = [["", "Belum diperiksa"], ["y", "Terpenuhi"], ["n", "Belum terpenuhi"], ["na", "Tidak berlaku"]];
  var DISC = "Checklist ini merupakan alat bantu pemeriksaan mandiri berdasarkan sejumlah kriteria aksesibilitas yang dipilih dari WCAG 2.2 dan disesuaikan dengan konteks pembelajaran pada LMS. Persentase hasil menunjukkan butir yang dinyatakan terpenuhi dari butir yang relevan dan diperiksa. Hasil ini bukan sertifikasi aksesibilitas dan tidak menyatakan bahwa seluruh persyaratan WCAG 2.2 Level AA telah terpenuhi. Temuan yang berkaitan dengan sistem LMS perlu ditindaklanjuti bersama pengelola atau pengembang LMS.";
  var Q = "", T = null;
  function terapkanT() { if (!T) return; G.forEach(function (g, i) { g[1].forEach(function (x) { if (x[2] === T) { var k = kunciG(i); if (k) ST.pilih[k] = true; if (!peranOk(x)) ST.peran = "semua"; } }); }); simpan(); }
  function fokusT() {
    if (!T) return; var li = document.querySelector('li.butir-i[data-p="' + T + '"]'); T = null; if (!li) return;
    [].forEach.call(document.querySelectorAll(".sorot"), function (e) { e.classList.remove("sorot"); });
    li.classList.add("sorot"); li.scrollIntoView({ block: "center" }); var r = li.querySelector("input:checked") || li.querySelector("input"); if (r) r.focus();
  }
  function scUntuk(id) { var o = []; G.forEach(function (g) { g[1].forEach(function (x) { if (x[2] === id && x[1] && B.SC[x[1]] && o.indexOf(x[1]) < 0) o.push(x[1]); }); }); return o; }
  var ST = { info: {}, cek: {}, cat: {}, pilih: { teks: true }, peran: "semua" };
  try { ST = Object.assign(ST, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  Object.keys(ST.cek).forEach(function (k) { if (ST.cek[k] === 1) ST.cek[k] = "y"; });
  if (!ST.cat) ST.cat = {};
  function simpan() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ada(id) { return H.menu.some(function (b) { return b.id === id || (b.anak || []).some(function (a) { return a[0] === id; }); }); }

  var PIL = [["teks", "Teks: judul, paragraf, daftar, tabel, tautan, warna", [2, 3]], ["gambar", "Gambar dan grafik", [4]], ["media", "Audio dan video", [5]], ["interaktif", "Formulir dan elemen interaktif", [6]], ["pdf", "Dokumen PDF", [7]], ["aktivitas", "Aktivitas Moodle: kuis, forum, tugas, H5P, rekaman Zoom/Meet", [9]]];
  function kunciG(i) { return G[i] && G[i][2] || null; }
  function aktif(i) { var k = kunciG(i); return !k || !!ST.pilih[k]; }
  function peranOk(x) { var r = ST.peran || "semua"; return r === "semua" || x[3] === "B" || x[3] === r; }
  function tampil(i, x) { return aktif(i) && peranOk(x); }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function instansi() { var i = ST.info; return i.instansi === "Bukan Universitas Brawijaya" ? (i.instansiLain || "") : (i.instansi ? "Universitas Brawijaya" : ""); }
  function metode(sc) { return KOMB.indexOf(sc) > -1 ? "otomatis + manual" : "manual"; }
  function ringkas() {
    var o = { y: 0, n: 0, na: 0, k: 0, tot: 0, blm: [], tb: [] };
    G.forEach(function (g, i) { g[1].forEach(function (x, j) {
      if (!tampil(i, x)) return;
      var s = ST.cek[x[5]] || "", r = { g: g[0], t: x[0], p: x[3], c: (ST.cat[x[5]] || "").trim() }; o.tot++;
      if (s === "y") o.y++; else if (s === "n") { o.n++; o.blm.push(r); } else if (s === "na") { o.na++; o.tb.push(r); } else o.k++;
    }); });
    o.rel = o.tot - o.na; o.cek = o.y + o.n; o.p = o.cek ? Math.round(o.y / o.cek * 100) : 0; o.cov = o.rel ? Math.round(o.cek / o.rel * 100) : 0;
    return o;
  }
  function hitung() {
    G.forEach(function (g, i) {
      var n = 0, v = 0;
      g[1].forEach(function (x, j) { var on = tampil(i, x), li = document.querySelector('[data-k="' + i + "." + j + '"]'); if (li) li.hidden = !on; if (on) { v++; if (ST.cek[x[5]]) n++; } });
      [].forEach.call(document.querySelectorAll('[data-gi="' + i + '"]'), function (e) { e.hidden = !v; });
      var t = v && n === v ? "\u2713" : n + "/" + v;
      [].forEach.call(document.querySelectorAll('[data-g="' + i + '"]'), function (e) { e.textContent = t; });
    });
    var r = ringkas();
    [].forEach.call(document.querySelectorAll("[data-total]"), function (e) { e.textContent = "Diperiksa " + r.cek + " dari " + r.rel + " butir relevan; " + r.y + " terpenuhi" + (r.cek ? " (" + r.p + "% dari yang diperiksa)" : "") + "."; });
    var bar = document.getElementById("cBar"); if (bar) bar.value = r.cov;
    if (Q) filter(Q, true);
  }

  function simpanRiwayat() {
    var i = ST.info, h = [];
    try { h = JSON.parse(localStorage.getItem("hb-riwayat") || "[]"); } catch (e) {}
    h.push({ waktu: new Date().toISOString(), mk: (i.kode ? i.kode + " " : "") + (i.nama || ""), instansi: instansi(), fakultas: i.fakultas || "", prodi: i.prodi || "", lms: i.lms === "LMS lain" ? (i.lmsLain || "") : (i.lms || ""), persen: ringkas().p });
    try { localStorage.setItem("hb-riwayat", JSON.stringify(h)); return true; } catch (e) { return false; }
  }
  function ambil() { return G.map(function (g) { return { nama: g[0], jenis: g[2] || "", butir: g[1].map(function (x) { return { id: x[5], teks: x[0], sc: x[1] || "", hal: x[2] || "", peran: x[3], uji: x[4] || "" }; }) }; }); }
  function setG(a) { G = a.map(function (g) { return [g.nama, g.butir.map(function (b) { return [b.teks, b.sc, b.hal, b.peran, b.uji || undefined, b.id || ("n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5))]; }), g.jenis || null]; }); }
  function pakai(d) { ST.info = d.info || {}; ST.cek = d.cek || {}; ST.cat = d.cat || {}; ST.pilih = d.pilih || ST.pilih; ST.peran = d.peran || "semua"; simpan(); }
  function uuid() { return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, function (x) { return (x ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> x / 4).toString(16); }); }
  function payload() {
    var r = ringkas(), rin = [];
    G.forEach(function (g, i) { g[1].forEach(function (x) { if (!tampil(i, x)) return; rin.push({ g: g[0], t: x[0], sc: x[1], p: x[3], s: ST.cek[x[5]] || "", c: (ST.cat[x[5]] || "").trim() }); }); });
    return { id: uuid(), info: ST.info, ringkas: { y: r.y, n: r.n, na: r.na, k: r.k, tot: r.tot, p: r.p, cov: r.cov }, data: { cek: ST.cek, cat: ST.cat, pilih: ST.pilih, peran: ST.peran, rincian: rin } };
  }
  function lis(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x.t) + (x.c ? " <em>(catatan: " + esc(x.c) + ")</em>" : "") + "</li>"; }).join("") + "</ul>"; }
  function pernyataan() {
    var i = ST.info, r = ringkas(), per = {}, urut = [];
    var tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    var judul = (i.kode ? i.kode + " " : "") + (i.nama || "Mata kuliah") + (i.semester ? ", semester " + i.semester : "") + (i.tahun ? " " + i.tahun : "");
    var lms = i.lms === "LMS lain" ? (i.lmsLain || "LMS") : (i.lms || "LMS");
    r.blm.forEach(function (b) { if (!per[b.g]) { per[b.g] = []; urut.push(b.g); } per[b.g].push(b); });
    var st = r.cek === 0 ? "Belum ada butir yang selesai diperiksa." : r.n === 0 ? "Seluruh butir yang telah diperiksa terpenuhi." : r.y === 0 ? "Belum ada butir yang terpenuhi di antara butir yang diperiksa." : "Sebagian butir yang diperiksa terpenuhi.";
    var daftar = urut.length ? urut.map(function (g) { return "<h3>" + esc(g) + "</h3>" + lis(per[g]); }).join("") : "<p>Tidak ada butir yang tercatat belum terpenuhi pada pemeriksaan ini.</p>";
    var sis = r.blm.filter(function (b) { return b.p !== "D"; });
    return '<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pernyataan Aksesibilitas: ' + esc(judul) + '</title>\n<style>body{font-family:system-ui,Arial,sans-serif;line-height:1.6;color:#1A2433;max-width:46rem;margin:0 auto;padding:1rem}h1,h2,h3{color:#0B2A5B}a{color:#0B3D91}</style></head><body>\n<h1>Pernyataan Aksesibilitas</h1>\n<p><strong>' + esc(judul) + '</strong><br>' + esc(i.prodi) + (i.fakultas ? ", Fakultas " + esc(i.fakultas) : "") + (instansi() ? ", " + esc(instansi()) : "") + '</p>\n<h2>Tujuan pernyataan</h2><p>Pernyataan ini menjelaskan hasil pemeriksaan mandiri aksesibilitas konten digital mata kuliah pada ' + esc(lms) + ' per ' + tgl + '.</p>\n<h2>Cakupan dan hasil</h2><p>Butir pemeriksaan diadaptasi dari sejumlah kriteria WCAG 2.2. Dari ' + r.rel + ' butir yang relevan, ' + r.cek + ' telah diperiksa: ' + r.y + ' terpenuhi dan ' + r.n + ' belum terpenuhi. Sebanyak ' + r.na + ' butir dinyatakan tidak berlaku dan ' + r.k + ' butir belum diperiksa. ' + st + '</p>\n<p><em>' + esc(DISC) + '</em></p>\n<h2>Butir yang belum terpenuhi</h2>' + daftar + '\n' + (sis.length ? '<h2>Perlu tindak lanjut pengelola LMS</h2>' + lis(sis) + '\n' : '') + '<h2>Umpan balik dan kontak</h2><p>Bila Anda menemui hambatan, hubungi penanggung jawab: ' + esc(i.pjNama) + (i.pjEmail ? ', <a href="mailto:' + esc(i.pjEmail) + '">' + esc(i.pjEmail) + '</a>' : '') + (i.pjHp ? ', ' + esc(i.pjHp) : '') + '.</p>\n</body></html>';
  }
  function csv() {
    var t = new Date().toLocaleDateString("id-ID"), rows = [["Kelompok", "Butir", "SC", "Level", "Untuk", "Metode", "Status", "Catatan atau bukti", "Tanggal"]];
    G.forEach(function (g, i) { g[1].forEach(function (x, j) {
      if (!tampil(i, x)) return; var s = ST.cek[x[5]] || "";
      rows.push([g[0], x[0], x[1], LV[x[1]] || "", PERAN[x[3]], metode(x[1]), STS.filter(function (o) { return o[0] === s; })[0][1], ST.cat[x[5]] || "", t]);
    }); });
    return "\ufeff" + rows.map(function (r) { return r.map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
  }
  function laporan() {
    var i = ST.info, b = ringkas().blm.filter(function (x) { return x.p !== "D"; });
    return "Laporan temuan aksesibilitas untuk pengelola LMS\nMata kuliah: " + ((i.kode ? i.kode + " " : "") + (i.nama || "-")) + "\nTanggal: " + new Date().toLocaleDateString("id-ID") + "\n\n" + (b.length ? b.map(function (x, k) { return (k + 1) + ". " + x.t + (x.c ? "\n   Catatan atau bukti: " + x.c : ""); }).join("\n") : "Tidak ada temuan untuk pengelola LMS yang tercatat.") + "\n\nPelapor: " + (i.pjNama || "-") + (i.pjEmail ? ", " + i.pjEmail : "") + "\nCatatan: hasil ini adalah pemeriksaan mandiri atas butir terpilih, bukan sertifikasi.";
  }
  function ujiDari(id) {
    var r = null;
    (function t(v) { if (r || !v) return; if (Array.isArray(v)) { v.forEach(t); return; } if (typeof v !== "object") return;
      if (v.t === "html" && v.html) { var dd = new DOMParser().parseFromString(v.html, "text/html"); [].forEach.call(dd.querySelectorAll(".catatan"), function (c) { var s = c.querySelector("strong"); if (!r && s && s.textContent.replace(":", "").trim() === "Cara cepat menguji") r = c.textContent.replace(s.textContent, "").trim(); }); return; }
      if (v.t === "catatan" && v.judul === "Cara cepat menguji") { r = [].concat(v.teks).join(" "); return; }
      Object.keys(v).forEach(function (k) { if (k !== "sumber") t(v[k]); }); })(H.halaman[id]);
    return r;
  }
  function butirUntuk(id) { var o = []; G.forEach(function (g) { g[1].forEach(function (x) { if (x[2] === id) o.push(x[0] + (x[1] ? " (WCAG " + x[1] + ")" : "")); }); }); return o; }

  function sec(no, judul, bantu) {
    var s = el("section", "langkah"); s.id = "ls-" + no; s.setAttribute("aria-labelledby", "lh-" + no);
    var h = el("h2", "", "Langkah " + no + " dari 4: " + judul); h.id = "lh-" + no; h.tabIndex = -1; s.appendChild(h);
    s.appendChild(el("p", "bantu", bantu)); return s;
  }
  function lanjut(n, teks) {
    var b = el("button", "btn-detail", teks + " \u2192"); b.type = "button";
    b.addEventListener("click", function () { document.getElementById("ls-" + n).scrollIntoView({ behavior: "smooth" }); document.getElementById("lh-" + n).focus({ preventScroll: true }); });
    return b;
  }
  function info() {
    var s = sec(1, "Info mata kuliah dan kontak", "Isi identitas mata kuliah dan penanggung jawab. Data ini dipakai pada pernyataan aksesibilitas di langkah 4."), g = el("div", "cek-info"), kond = {};
    function tampil() { Object.keys(kond).forEach(function (k) { kond[k][0].hidden = ST.info[kond[k][1]] !== kond[k][2]; }); }
    INFO.forEach(function (f) {
      var wr = el("div", "fld-wr"), k = f[0], id = "ci-" + k;
      if (f[2] === "radio") {
        var fs = el("fieldset"); fs.appendChild(el("legend", "", f[1]));
        f[3].forEach(function (o) {
          var l = el("label", "rad"), i = el("input"); i.type = "radio"; i.name = k; i.value = o; i.checked = ST.info[k] === o;
          i.addEventListener("change", function () { ST.info[k] = o; simpan(); tampil(); });
          l.appendChild(i); l.appendChild(document.createTextNode(" " + o)); fs.appendChild(l);
        });
        wr.appendChild(fs);
      } else {
        var lb = el("label", "", f[1]); lb.setAttribute("for", id);
        var sel = f[2] === "select", i = el(sel ? "select" : "input", "fld"); i.id = id;
        if (sel) { i.appendChild(new Option("Pilih...", "")); f[3].forEach(function (o) { i.appendChild(new Option(o, o)); }); } else { i.type = f[2] === "datalist" ? "text" : f[2]; if (f[2] === "datalist") i.setAttribute("list", "dl-fak"); }
        i.value = ST.info[k] || "";
        i.addEventListener("input", function () { ST.info[k] = i.value; simpan(); tampil(); });
        wr.appendChild(lb); wr.appendChild(i);
      }
      if (k === "lmsLain") kond[k] = [wr, "lms", "LMS lain"];
      if (k === "instansiLain") kond[k] = [wr, "instansi", "Bukan Universitas Brawijaya"];
      g.appendChild(wr);
    });
    var dl = el("datalist"); dl.id = "dl-fak"; FAK.forEach(function (o) { dl.appendChild(new Option(o, o)); }); g.appendChild(dl);
    tampil(); s.appendChild(g); s.appendChild(lanjut(2, "Lanjut ke langkah 2")); return s;
  }
  function pilih() {
    var s = sec(2, "Pilih konten mata kuliah", "Centang jenis konten yang benar-benar Anda pakai. Langkah 3 hanya menampilkan dan menghitung butir yang relevan."), u = el("div", "pilih");
    PIL.forEach(function (p) {
      var l = el("label", "pil"), c = el("input"); c.type = "checkbox"; c.checked = !!ST.pilih[p[0]];
      c.addEventListener("change", function () { ST.pilih[p[0]] = c.checked; simpan(); hitung(); });
      l.appendChild(c); l.appendChild(document.createTextNode(" " + p[1])); u.appendChild(l);
    });
    s.appendChild(u); s.appendChild(el("p", "bantu", "Butir tata letak, kriteria umum, pengujian dan pernyataan, serta sistem LMS selalu ditampilkan. Butir untuk jenis konten yang tidak dicentang disembunyikan dan tidak dihitung.")); s.appendChild(lanjut(3, "Lanjut ke langkah 3")); return s;
  }
  function isi(w) {
    var s = sec(3, "Isi checklist", "Pilih status tiap butir. Pilih Tidak berlaku bila butir tidak relevan dan tulis alasannya. Bila belum yakin maksudnya, buka Cara cepat menguji atau Baca di handbook."), top = el("div", "cek-atas");
    var pr = el("div", "fld-wr"), lp = el("label", "", "Tampilkan butir untuk"); lp.setAttribute("for", "cPeran"); pr.appendChild(lp);
    var sl = el("select", "fld"); sl.id = "cPeran";
    [["semua", "Semua (dosen dan pengelola LMS)"], ["D", "Dosen"], ["P", "Pengelola LMS"]].forEach(function (o) { sl.appendChild(new Option(o[1], o[0])); }); sl.value = ST.peran || "semua";
    sl.addEventListener("change", function () { ST.peran = sl.value; simpan(); hitung(); }); pr.appendChild(sl); s.appendChild(pr);
    s.appendChild(el("p", "bantu", "Butir berlabel Bersama tampil pada kedua pilihan. Butir untuk pengelola LMS yang belum terpenuhi tidak perlu Anda perbaiki sendiri: catat, lalu laporkan pada langkah 4."));
    top.appendChild(el("p", "", "")).setAttribute("data-total", "");
    var bar = el("progress"); bar.id = "cBar"; bar.max = 100; bar.value = 0; bar.setAttribute("aria-label", "Kemajuan pemeriksaan: butir relevan yang sudah diperiksa"); top.appendChild(bar);
    var rb = el("button", "btn-batal", "Atur ulang semua status"); rb.type = "button";
    rb.addEventListener("click", function () { if (confirm("Hapus semua status dan catatan?")) { ST.cek = {}; ST.cat = {}; simpan(); render2(w); } });
    top.appendChild(rb); s.appendChild(top);
    s.appendChild(el("p", "bantu", "Persentase dihitung dari butir yang terpenuhi terhadap butir yang sudah diperiksa. Butir Tidak berlaku dan Belum diperiksa tidak ikut dihitung. Persentase ini bukan tingkat kepatuhan WCAG."));
    var pesan = el("p", "zona-pesan", ""); pesan.id = "cKosong"; pesan.hidden = true; s.appendChild(pesan);
    G.forEach(function (g, i) {
      var d = el("details", "grup"); d.open = true; d.id = "cg-" + i; d.setAttribute("data-gi", i);
      var sm = el("summary"); sm.appendChild(el("span", "", g[0])); var c = el("span", "cnt"); c.setAttribute("data-g", i); sm.appendChild(c); d.appendChild(sm);
      var ul = el("ul", "butir");
      g[1].forEach(function (x, j) {
        var key = x[5], dk = i + "." + j, li = el("li", "butir-i"), fs = el("fieldset", "butir-fs"), rj = el("span", "rujuk");
        li.setAttribute("data-k", dk); li.setAttribute("data-p", x[2]);
        fs.appendChild(el("legend", "", x[0]));
        rj.appendChild(el("span", "chip chip-peran", "Untuk: " + PERAN[x[3]]));
        rj.appendChild(el("span", "chip chip-peran", "Metode: " + metode(x[1])));
        if (x[1] && B.SC[x[1]]) { var a = el("a", "chip", "WCAG " + x[1] + " (Level " + LV[x[1]] + ")"); a.href = B.U(B.SC[x[1]][1]); a.rel = "noopener"; a.title = "Penjelasan resmi W3C: " + B.SC[x[1]][0]; rj.appendChild(a); }
        if (ada(x[2])) { var h = el("a", "chip", "Baca di handbook"); h.href = "#/" + x[2]; rj.appendChild(h); }
        fs.appendChild(rj);
        var rw = el("div", "stat-row"), lb = el("label", "bantu"), ta = el("textarea", "fld"), ci = "cn-" + key;
        function ket() { lb.textContent = ST.cek[key] === "na" ? "Alasan tidak berlaku (wajib diisi)" : "Catatan atau bukti (opsional): URL, nama berkas, lokasi halaman, atau temuan"; }
        STS.forEach(function (o) {
          var l = el("label", "rad"), r = el("input"); r.type = "radio"; r.name = "st-" + key; r.value = o[0]; r.checked = (ST.cek[key] || "") === o[0];
          r.addEventListener("change", function () { if (o[0]) ST.cek[key] = o[0]; else delete ST.cek[key]; simpan(); ket(); hitung(); });
          l.appendChild(r); l.appendChild(document.createTextNode(" " + o[1])); rw.appendChild(l);
        });
        fs.appendChild(rw);
        ta.id = ci; ta.rows = 2; ta.value = ST.cat[key] || ""; lb.setAttribute("for", ci); ket();
        ta.addEventListener("input", function () { ST.cat[key] = ta.value; simpan(); });
        fs.appendChild(lb); fs.appendChild(ta);
        var u = x[4] || ujiDari(x[2]);
        if (u) { var dt = el("details", "uji"); dt.appendChild(el("summary", "", "Cara cepat menguji")); dt.appendChild(el("p", "", u)); fs.appendChild(dt); }
        li.appendChild(fs); li.setAttribute("data-teks", (x[0] + " " + x[1] + " " + g[0] + " " + PERAN[x[3]]).toLowerCase()); ul.appendChild(li);
      });
      d.appendChild(ul); s.appendChild(d);
    });
    s.appendChild(lanjut(4, "Lanjut ke langkah 4")); return s;
  }
  function akhir() {
    var s = sec(4, "Tindak lanjut, unduh hasil, dan pasang pernyataan", "Pernyataan dibuat otomatis dari isian Anda. Butir yang belum diperiksa tidak dinyatakan gagal. Periksa ulang setelah perbaikan."), bt = el("div", "cek-atas");
    var msg = el("p", "bantu", ""); msg.setAttribute("role", "status");
    var pv = el("iframe", "sematan"); pv.title = "Pratinjau pernyataan aksesibilitas"; pv.hidden = true;
    function unduh(isi, tipe, nama) { var a = el("a"); a.href = URL.createObjectURL(new Blob([isi], { type: tipe })); a.download = nama; a.click(); }
    function salin(t, ok) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { msg.textContent = ok; }, function () { msg.textContent = "Penyalinan gagal; gunakan tombol Unduh."; }); }
    function tbl(t, fn) { var b = el("button", "btn-admin", t); b.type = "button"; b.addEventListener("click", fn); bt.appendChild(b); }
    tbl("Unduh pernyataan (.html)", function () { unduh(pernyataan(), "text/html", "pernyataan-aksesibilitas.html"); msg.textContent = "Berkas diunduh."; });
    tbl("Simpan hasil online", function () {
      if (!window.DB || !DB.ada()) { msg.textContent = "Penyimpanan online belum dikonfigurasi oleh admin."; return; }
      var p = payload(); msg.textContent = "Menyimpan hasil…";
      DB.simpanHasil(p).then(function () { var u = location.protocol === "file:" ? location.href.split("?")[0].split("#")[0] : location.origin + location.pathname, t = u + "?hasil=" + p.id; msg.textContent = "Hasil tersimpan. Kode hasil: " + p.id + ". Tautan untuk membukanya kembali (sudah disalin bila diizinkan): " + t; try { navigator.clipboard.writeText(t).catch(function () { }); } catch (e) { } }, function (e) { msg.textContent = "Gagal menyimpan hasil: " + e.message; });
    });
    tbl("Unduh hasil pemeriksaan (.csv)", function () { unduh(csv(), "text/csv", "hasil-pemeriksaan-aksesibilitas.csv"); msg.textContent = "Hasil diunduh. Simpan berkas ini sebagai cadangan."; });
    tbl("Salin laporan untuk pengelola LMS", function () { salin(laporan(), "Laporan disalin. Kirim ke pengelola LMS."); });
    tbl("Salin kode HTML", function () { salin(pernyataan(), "Kode HTML disalin."); });
    tbl("Lihat pratinjau", function () { pv.srcdoc = pernyataan(); pv.hidden = false; });
    tbl("Cetak atau simpan PDF", function () { window.print(); });
    s.appendChild(bt); s.appendChild(msg); s.appendChild(pv);
    var kd = el("input", "fld"), kb = el("button", "btn-admin", "Buka hasil"); kd.type = "text"; kb.type = "button"; kd.id = "cKode";
    var kl = el("label", "bantu", "Punya kode hasil? Tempel di sini untuk membukanya kembali"); kl.setAttribute("for", "cKode");
    kb.addEventListener("click", function () { var k = kd.value.trim(); if (!window.DB || !DB.ada()) { msg.textContent = "Penyimpanan online belum dikonfigurasi."; return; } DB.ambilHasil(k).then(function (r) { pakai({ info: r.info, cek: r.data.cek, cat: r.data.cat, pilih: r.data.pilih, peran: r.data.peran }); location.reload(); }, function (e) { msg.textContent = e.message; }); });
    s.appendChild(kl); s.appendChild(kd); s.appendChild(kb);
    s.appendChild(el("p", "bantu", "Penyimpanan: isian hanya tersimpan di peramban dan perangkat ini. Bila berganti perangkat atau menghapus data peramban, isian hilang. Unduh berkas .csv untuk menyimpan hasil."));
    s.appendChild(el("h3", "", "Bila temuan di luar kewenangan Anda"));
    s.appendChild(el("p", "", "Butir berlabel Pengelola LMS tidak perlu Anda perbaiki sendiri. Salin laporan di atas, kirim ke pengelola LMS (DTI UB untuk BRONE) bersama bukti, lalu periksa ulang setelah diperbaiki."));
    s.appendChild(el("p", "bantu", DISC));
    s.appendChild(el("h3", "", "Cara memasang di Moodle (BRONE UB)"));
    var ol = el("ol"); (window.MOODLE_LANGKAH || []).forEach(function (t) { ol.appendChild(el("li", "", t)); }); s.appendChild(ol);
    s.appendChild(el("p", "bantu", "Langkah ini belum diuji di BRONE UB; sesuaikan dengan tampilan yang Anda pakai.")); return s;
  }
  function render() {
    terapkanT(); var w = el("div", "ceklis"), p = el("details", "grup"), ol = el("ol");
    p.open = true; p.appendChild(el("summary", "", "Panduan mengisi checklist"));
    ["Isi info mata kuliah dan kontak.", "Pilih jenis konten yang Anda pakai.", "Beri status tiap butir (Terpenuhi, Belum terpenuhi, atau Tidak berlaku) dan tulis catatan atau bukti.", "Tindak lanjuti: perbaiki sendiri atau laporkan ke pengelola LMS, unduh hasil, lalu periksa ulang."].forEach(function (t) { ol.appendChild(el("li", "", t)); });
    p.appendChild(ol); p.appendChild(el("p", "bantu", "Jawaban tersimpan otomatis di peramban ini, jadi Anda boleh berhenti dan melanjutkan nanti. Kotak cari di bilah sisi menyaring butir berdasarkan kata atau nomor SC."));
    var ps = el("p", "bantu", "Bingung dengan istilah SC atau Level? "), a1 = el("a", "", "Baca penjelasan sederhana"), a2 = el("a", "", "Simple WCAG (bahasa Inggris)");
    a1.href = "#/wcag-sederhana"; a2.href = "https://simplewcag.org/"; a2.rel = "noopener"; ps.appendChild(a1); ps.appendChild(document.createTextNode(", atau lihat ")); ps.appendChild(a2); ps.appendChild(document.createTextNode(".")); p.appendChild(ps);
    w.appendChild(p); w.appendChild(info()); w.appendChild(pilih()); w.appendChild(isi(w)); w.appendChild(akhir());
    setTimeout(function () { hitung(); fokusT(); }, 0); return w;
  }
  function render2(w) { var p = w.parentNode; p.replaceChild(render(), w); }
  function filter(q, ulang) {
    if (!ulang) Q = (q || "").toLowerCase();
    var vs = Q ? (B.varian ? B.varian(Q) : [Q]) : [], any = false;
    G.forEach(function (g, i) {
      var d = document.getElementById("cg-" + i); if (!d || !aktif(i)) return; var n = 0;
      [].forEach.call(d.querySelectorAll("li.butir-i"), function (li) {
        var x = g[1][+li.getAttribute("data-k").split(".")[1]], t = li.getAttribute("data-teks");
        var ok = tampil(i, x) && (!Q || vs.some(function (v) { return t.indexOf(v) > -1; })); li.hidden = !ok; if (ok) n++;
      });
      d.hidden = n === 0; if (Q && n && !ulang) d.open = true; if (n) any = true;
    });
    var p = document.getElementById("cKosong"); if (p) { p.hidden = any; p.textContent = any ? "" : "Tidak ada butir yang cocok."; }
  }

  function samping(nav) {
    nav.textContent = ""; var t = el("p", "sb-total"); t.setAttribute("data-total", ""); nav.appendChild(t);
    var ul = el("ul");
    G.forEach(function (g, i) {
      var li = el("li"), b = el("button", "sb-grup"); li.setAttribute("data-gi", i); b.type = "button"; b.appendChild(el("span", "", g[0]));
      var c = el("span", "cnt"); c.setAttribute("data-g", i); b.appendChild(c);
      b.addEventListener("click", function () { var d = document.getElementById("cg-" + i); if (d) { d.hidden = false; d.open = true; d.scrollIntoView({ behavior: "smooth" }); d.querySelector("summary").focus({ preventScroll: true }); } });
      li.appendChild(b); ul.appendChild(li);
    });
    nav.appendChild(ul); hitung();
  }
  return { ambil: ambil, setG: setG, pakai: pakai, jenis: function () { return PIL.map(function (p) { return [p[0], p[1]]; }); }, render: render, samping: samping, filter: filter, butirUntuk: butirUntuk, scUntuk: scUntuk, target: function (id) { T = id; }, setPeran: function (r) { ST.peran = r; simpan(); } };
})();
