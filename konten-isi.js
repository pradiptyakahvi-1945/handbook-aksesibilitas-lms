/* Bab Warna (kontras) dan Gambar. Ditulis ulang dengan pola Amati-Tiru-Modifikasi; rujukan hanya W3C/WAI dan regulasi. */
(function () {
  var B = window.HB, H = window.HANDBOOK;
  function p(t) { return { t: "p", teks: t }; }
  function tab(t) {
    return { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: t.map(function (x) {
      var b = [];
      if (x[3]) b.push({ t: "catatan", judul: "Perlu diverifikasi", teks: ["Langkah di BRONE belum diverifikasi langsung pada akun dosen. Lengkapi dan sertakan tangkapan layar setelah dicoba."] });
      b.push({ t: "ol", item: x[1] });
      if (x[2]) b.push({ t: "kode", label: x[2][0], teks: x[2][1] });
      return { nama: x[0], blok: b };
    }) };
  }
  function isi(id, d) {
    var k = d.k;
    var det = [{ t: "h4", teks: "Mengapa penting" }].concat(k.mengapa.map(p), [
      { t: "h4", teks: "Cara memperbaiki" }, { t: "ul", item: k.cara },
      { t: "contoh", benar: k.benar.map(p), salah: k.salah.map(p) },
      { t: "gambar", alt: k.gambar[0], deskripsi: k.gambar[1] },
      { t: "catatan", judul: "Cara cepat menguji", teks: [k.uji] }]);
    var kar = { no: k.no, judul: k.judul, p: k.p, pedoman: k.pedoman, versi: k.versi || "2.0, 2.1, 2.2", level: k.level, ringkas: k.ringkas, kelompok: d.kel, jenis: "Konten", detail: det };
    H.siap[id] = true;
    H.halaman[id] = { blok: [{ t: "kelompok", item: d.kel }].concat(d.intro.map(p), [
      { t: "h2", teks: "Kriteria dari daftar periksa" }, { t: "kriteria", item: [kar] }, tab(d.tab),
      B.rujukan(d.nos, d.tek || []),
      { t: "catatan", judul: "Butuh bantuan di UB?", teks: ["Unit layanan disabilitas UB menyebut layanan pembuatan materi ajar yang dapat diakses mahasiswa difabel. Dosen dapat berkonsultasi sebelum menyusun materi baru atau saat memperbaiki materi lama."] }]),
      sumber: B.sumber(d.nos, [], []) };
  }
  function bab(id, intro) {
    var m = H.menu.filter(function (x) { return x.id === id; })[0];
    H.siap[id] = true;
    H.halaman[id] = { blok: [p(intro), { t: "h2", teks: "Isi bab ini" }, { t: "ul", item: (m.anak || []).map(function (a) { return a[1]; }) }, p("Pilih subbab pada menu di samping.")] };
  }
  var PEN = ["Penglihatan (tunanetra, penglihatan rendah)", "Kognitif"], WARNA = ["Penglihatan (penglihatan rendah, buta warna)", "Kognitif"];
  var BR = "Editor BRONE", MS = "Microsoft Word dan PowerPoint", GD = "Google Docs dan Slides", HT = "HTML sendiri";

  bab("warna", "Warna memengaruhi keterbacaan bagi semua orang. Bab ini membahas tiga hal: warna tidak boleh menjadi satu-satunya penanda makna, teks harus cukup kontras, dan komponen antarmuka juga harus terlihat jelas.");
  bab("gambar", "Gambar membantu belajar, tetapi tidak semua mahasiswa dapat melihatnya. Bab ini menjelaskan kapan gambar perlu diberi teks alternatif dan kapan cukup ditandai sebagai hiasan.");

  isi("kontras-teks", { kel: WARNA, nos: ["1.4.3"], tek: [["Teknik G18: kontras 4,5:1 antara teks dan latar", B.K("general", "G18")], ["Teknik G145: kontras 3:1 untuk teks besar", B.K("general", "G145")]],
    intro: ["Teks abu-abu muda di atas putih tampak rapi pada laptop yang terang, tetapi hilang di ruang kelas yang silau, di layar ponsel yang redup, atau bagi mahasiswa berpenglihatan rendah. Kontras yang cukup adalah syarat paling dasar agar tulisan terbaca.", "Kontras diukur sebagai rasio kecerahan antara warna teks dan latar, dari 1:1 (tidak ada beda) hingga 21:1 (hitam di atas putih)."],
    k: { no: "1.4.3", judul: "Kontras (Minimum)", p: "persepsi", pedoman: "Dapat dibedakan", level: "AA", ringkas: "Teks biasa memerlukan rasio kontras minimal 4,5:1 terhadap latarnya; teks besar cukup 3:1.",
      mengapa: ["Mahasiswa berpenglihatan rendah atau buta warna sangat bergantung pada kontras, tetapi hambatannya juga menimpa siapa pun dalam kondisi situasional: layar ponsel di bawah terik matahari, proyektor kelas yang pudar, atau mata yang lelah.", "Teks besar berarti sekitar 24 px, atau sekitar 18,7 px bila tebal. Logotipe, teks pada komponen nonaktif, dan teks murni hiasan dikecualikan."],
      cara: ["Pilih teks gelap di atas latar terang, atau sebaliknya; hindari abu-abu muda dan warna pastel untuk teks isi.", "Ukur dengan alat seperti Colour Contrast Analyser atau WebAIM Contrast Checker, bukan dengan perkiraan mata.", "Untuk teks di atas gambar atau gradasi, beri lapisan latar polos atau ukur pada bagian yang paling terang dan paling pekat.", "Periksa juga teks pada tombol, tautan, keterangan grafik, dan placeholder kolom isian.", "Jangan memakai oranye terang atau kuning sebagai teks di atas putih."],
      benar: ["Teks #595959 di atas putih (rasio sekitar 7:1), atau #767676 (sekitar 4,5:1, batas minimum).", "Teks putih di atas biru dongker #0B2A5B (rasio sekitar 14:1)."],
      salah: ["Teks #999999 di atas putih (rasio sekitar 2,8:1).", "Teks putih di atas oranye terang #F28C28 (rasio sekitar 2,5:1)."],
      gambar: ["Dua paragraf berdampingan: abu-abu muda dan abu-abu tua pada latar putih, dengan nilai rasio masing-masing", "perbandingan paragraf berkontras rendah dan memadai, lengkap dengan angka rasio"],
      uji: "Turunkan kecerahan layar hingga separuh atau baca di luar ruangan. Bila teks sulit dibaca, kontrasnya hampir pasti kurang." },
    tab: [[BR, ["Pakai warna teks bawaan editor (hitam atau gelap); jangan mengubah teks isi menjadi abu-abu muda atau pastel.", "Untuk menyorot, pakai cetak tebal dan pilih warna gelap yang pekat.", "Jangan menaruh teks di atas gambar latar tanpa lapisan polos."], null, true],
      [MS, ["Pilih warna dari palet bernama gelap seperti Hitam atau Biru Tua; hindari abu-abu muda untuk teks.", "Pada slide, pakai tema berlatar polos dengan teks berkontras tinggi.", "Jalankan Review > Check Accessibility; peringatan kontras teks menunjukkan bagian yang perlu diperbaiki."]],
      [GD, ["Ambil warna teks dari baris paling gelap pada pemilih warna, atau masukkan kode hex yang sudah Anda ukur.", "Hindari latar slide bergambar ramai di belakang teks.", "Pada tabel berlatar warna, ukur kontras teks terhadap warna selnya."]],
      [HT, ["Tetapkan warna teks dan latar sebagai pasangan yang sudah diukur."], ["Contoh CSS", "body { color: #1A2433; background: #FFFFFF; }\n.catatan { color: #071B3C; background: #FFF1E3; }\n/* hindari: color: #999 pada latar putih */"]],
      ["LaTeX", ["Definisikan warna gelap sendiri dan hindari warna bawaan yang terlalu terang."], ["Contoh LaTeX", "\\usepackage{xcolor}\n\\definecolor{teksgelap}{HTML}{1A2433}\n\\color{teksgelap}"]]] });

  isi("kontras-tombol", { kel: WARNA, nos: ["1.4.11", "2.4.7"], versi: "2.1, 2.2",
    intro: ["Tombol tanpa garis tepi dan berlatar abu-abu sangat muda tampak seperti bagian halaman biasa. Pengguna berpenglihatan rendah tidak tahu bahwa elemen itu dapat diklik. Hal yang sama berlaku bagi kolom isian, ikon, dan grafik.", "Kriteria ini memperluas pemikiran tentang kontras teks ke komponen antarmuka dan bagian grafik."],
    k: { no: "1.4.11", judul: "Kontras Non-teks", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.1, 2.2", level: "AA", ringkas: "Batas komponen antarmuka (tombol, kolom isian, kotak centang) dan bagian grafik yang diperlukan untuk memahami informasi harus berkontras minimal 3:1 terhadap sekitarnya.",
      mengapa: ["Pengguna perlu melihat di mana sebuah kontrol berada, apa statusnya (aktif, terpilih, terfokus), dan bagian mana pada grafik yang membawa makna. Garis tepi pucat dan batang grafik yang nyaris sama dengan latar membuat semuanya hilang.", "Komponen yang nonaktif dan elemen murni hiasan dikecualikan. Indikator fokus papan ketik juga harus terlihat jelas, karena pengguna yang hanya memakai keyboard bergantung padanya."],
      cara: ["Beri tombol garis tepi atau warna isi yang berkontras minimal 3:1 dengan latar sekitarnya.", "Pastikan garis tepi kolom isian dan kotak centang cukup gelap.", "Pertahankan indikator fokus yang jelas, misalnya garis tebal berwarna kontras; jangan menghapus outline bawaan tanpa pengganti.", "Pada grafik, tambahkan garis batas atau label langsung agar pembeda antarbagian tidak hanya bergantung pada selisih warna tipis.", "Ikon yang membawa makna perlu berkontras 3:1 dan sebaiknya disertai teks."],
      benar: ["Tombol biru dongker #0B2A5B dengan teks putih pada halaman putih.", "Kolom isian bergaris tepi 2 px berwarna #595959."],
      salah: ["Tombol abu-abu #EEEEEE tanpa garis tepi pada latar putih.", "Kolom isian bergaris tepi #DDDDDD (rasio sekitar 1,3:1)."],
      gambar: ["Tiga tombol: abu-abu pucat tanpa garis tepi, bergaris tepi jelas, dan berlatar dongker, masing-masing disertai nilai rasio", "perbandingan tombol dan kolom isian berkontras rendah dan memadai"],
      uji: "Tekan Tab berulang kali. Bila Anda tidak dapat melihat posisi fokus tanpa mendekat ke layar, indikatornya perlu diperkuat." },
    tab: [[BR, ["Gunakan tombol dan kotak aktivitas bawaan tanpa mengubah warnanya menjadi pucat.", "Setelah menyisipkan komponen, tekan Tab dan pastikan fokus terlihat."], null, true],
      [MS, ["Pada bentuk atau tombol tautan, beri garis tepi (Shape Outline) berwarna gelap.", "Pada grafik, tambahkan garis tepi pada batang atau garis dan label data."]],
      [GD, ["Pada bentuk atau kotak tombol, atur warna garis tepi yang gelap.", "Pada grafik Sheets, aktifkan label data dan beri garis tepi pada elemen."]],
      [HT, ["Beri kontrol garis tepi yang jelas dan jangan menghapus indikator fokus tanpa pengganti."], ["Contoh CSS", "button { background: #0B2A5B; color: #fff; border: 2px solid #0B2A5B; }\ninput { border: 2px solid #595959; }\n:focus-visible { outline: 3px solid #0B2A5B; outline-offset: 2px; }"]]] });

  isi("gambar-informatif", { kel: PEN, nos: ["1.1.1", "1.4.5"], tek: [["Teknik H37: atribut alt pada elemen img", B.K("html", "H37")]],
    intro: ["Grafik nilai, diagram alur, tangkapan layar, dan foto yang dibahas dalam materi semuanya membawa informasi. Mahasiswa tunanetra hanya dapat menerimanya lewat teks alternatif, yaitu deskripsi singkat yang menggantikan gambar.", "Gambar yang berfungsi sebagai tombol atau tautan juga termasuk di sini; teks alternatifnya menjelaskan aksinya."],
    k: { no: "1.1.1", judul: "Konten Non-teks", p: "persepsi", pedoman: "Alternatif teks", level: "A", ringkas: "Setiap gambar yang membawa informasi atau fungsi harus memiliki alternatif teks yang menyampaikan isi atau fungsinya.",
      mengapa: ["Pembaca layar membacakan teks alternatif sebagai pengganti gambar. Tanpa itu, pengguna hanya mendengar nama berkas seperti IMG_2043.jpg atau tidak mendengar apa pun.", "Teks alternatif juga tampil ketika gambar gagal dimuat, misalnya saat jaringan kampus padat."],
      cara: ["Tanyakan: apa yang ingin disampaikan gambar ini kepada pembaca? Tulislah pesan itu, bukan sekadar nama objek.", "Tulis ringkas, umumnya satu atau dua kalimat, tanpa kata pembuka seperti gambar atau foto.", "Untuk grafik atau diagram kompleks, tulis kesimpulan utama pada alt, lalu sediakan uraian lengkap atau tabel data di dekatnya.", "Untuk gambar yang menjadi tautan atau tombol, tulis tujuan atau aksinya.", "Jangan menaruh teks penting hanya di dalam gambar; bila terpaksa, ulangi teksnya dalam bentuk teks."],
      benar: ["Alt: \u201CGrafik batang nilai rata-rata UTS tiga kelas: A 72, B 78, C 81.\u201D", "Gambar tombol berteks alternatif \u201CUnduh modul minggu 3 (PDF)\u201D."],
      salah: ["Alt: \u201Cgrafik\u201D, \u201Cgambar1.png\u201D, atau dibiarkan kosong.", "Alt: \u201Cklik di sini\u201D pada gambar tombol unduh."],
      gambar: ["Foto papan tulis berisi rumus dengan kotak teks alternatif di sampingnya", "perbandingan teks alternatif yang baik dan kurang baik untuk gambar yang sama"],
      uji: "Matikan gambar di peramban atau baca halaman dengan pembaca layar. Periksa apakah semua informasi penting tetap tersampaikan." },
    tab: [[BR, ["Saat menyisipkan gambar, buka properti gambar dan isi kolom teks alternatif.", "Untuk gambar hiasan, lihat halaman Gambar Dekoratif."], null, true],
      [MS, ["Klik kanan gambar, pilih Lihat Teks Alternatif (View Alt Text), lalu tulis deskripsinya.", "Untuk bagan, ringkas temuan utamanya.", "Review > Check Accessibility menandai gambar yang belum bertulisan alternatif."]],
      [GD, ["Klik kanan gambar, pilih Teks alternatif, lalu isi deskripsinya.", "Cara yang sama berlaku pada Google Slides."]],
      [HT, ["Isi atribut alt pada setiap gambar informatif."], ["Contoh HTML", "<img src=\"grafik-uts.png\" alt=\"Grafik batang nilai rata-rata UTS tiga kelas: A 72, B 78, C 81.\">\n\n<a href=\"modul3.pdf\"><img src=\"unduh.svg\" alt=\"Unduh modul minggu 3 (PDF)\"></a>"]]] });

  isi("gambar-dekoratif", { kel: PEN, nos: ["1.1.1"], tek: [["Teknik H67: alt kosong pada gambar hiasan", B.K("html", "H67")]],
    intro: ["Garis pemisah, foto latar, dan ilustrasi yang hanya mempercantik halaman tidak menambah informasi. Bila pembaca layar membacakannya, pengguna dipaksa mendengar hal yang tidak berguna.", "Gambar hiasan perlu ditandai agar dilewati. Berhati-hatilah: bila gambar menambah makna, ia termasuk gambar informatif."],
    k: { no: "1.1.1", judul: "Konten Non-teks (gambar dekoratif)", p: "persepsi", pedoman: "Alternatif teks", level: "A", ringkas: "Gambar yang murni hiasan ditandai sebagai dekoratif agar teknologi bantu melewatinya.",
      mengapa: ["Pembaca layar membacakan gambar yang tidak ditandai, sering dengan nama berkas. Pengulangan seperti itu menambah beban dan mengganggu alur membaca.", "Menandai gambar sebagai dekoratif adalah keputusan yang disengaja, bukan jalan pintas untuk menghindari menulis teks alternatif."],
      cara: ["Uji: bila gambar dihapus, apakah makna halaman berubah? Jika tidak, gambar itu dekoratif.", "Pada HTML, beri atribut alt kosong (alt=\"\"); jangan menghapus atributnya sama sekali.", "Pada Word dan PowerPoint, centang Tandai sebagai dekoratif (Mark as decorative).", "Google Docs belum menyediakan opsi dekoratif yang jelas (periksa versi terbaru); hindari menyisipkan hiasan atau tulis deskripsi singkat.", "Lebih baik menaruh hiasan sebagai latar lewat CSS daripada sebagai gambar isi."],
      benar: ["<img src=\"garis.png\" alt=\"\"> pada garis pemisah.", "Ilustrasi sampul bab yang hanya memperindah, ditandai dekoratif."],
      salah: ["Atribut alt dihapus total, sehingga pembaca layar membacakan nama berkas.", "Grafik berisi data ditandai dekoratif."],
      gambar: ["Halaman materi dengan garis hias dan sampul bab bertanda dekoratif", "contoh gambar hiasan yang tepat ditandai dekoratif dibandingkan gambar bermakna"],
      uji: "Telusuri halaman dengan pembaca layar. Bila hiasan ikut dibacakan, tandai sebagai dekoratif." },
    tab: [[BR, ["Bila properti gambar menyediakan opsi dekoratif, aktifkan; bila tidak, kosongkan teks alternatif."], null, true],
      [MS, ["Klik kanan gambar > Lihat Teks Alternatif, lalu centang Tandai sebagai dekoratif.", "Review > Check Accessibility membantu memastikan tidak ada gambar yang terlewat."]],
      [HT, ["Beri alt kosong atau pindahkan hiasan ke CSS."], ["Contoh HTML dan CSS", "<img src=\"garis-hias.png\" alt=\"\">\n\n/* atau sebagai latar */\n.sampul { background-image: url(hiasan.png); }"]]] });
})();
