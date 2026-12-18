/* Bab Konten Teks, bagian 2: tabel, referensi silang, tautan, rumus, kode. */
(function () {
  var H = window.HANDBOOK, B = window.HB;

  /* ---------- Tabel ---------- */
  B.tandai("tabel");
  H.halaman["tabel"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan (pembaca layar)", "Kognitif"] },
      { t: "p", teks: "Tabel berguna untuk data yang memang berbentuk baris dan kolom, misalnya jadwal, rubrik penilaian, atau hasil percobaan. Pengguna pembaca layar menelusuri tabel sel demi sel, dan hanya bila sel header ditandai dengan benar mereka tahu sel itu milik kolom dan baris yang mana." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.3.1", judul: "Header dan Keterangan Tabel", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Baris atau kolom judul ditandai sebagai header, dan tabel diberi judul singkat.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten dan kode",
          detail: [
            { t: "ul", item: [
              "Tandai baris judul (dan kolom judul bila ada) sebagai header, bukan sekadar sel tebal.",
              "Beri judul tabel (caption) yang menjelaskan isinya.",
              "Buat tabel sesederhana mungkin: hindari sel yang digabung dan sel kosong tanpa makna.",
              "Jangan memakai tabel hanya untuk mengatur tata letak halaman.",
              "Jika tabel kompleks, pecah menjadi beberapa tabel sederhana."
            ]},
            { t: "kode", label: "Tabel HTML dengan header dan caption", teks: "<table>\n  <caption>Rubrik Penilaian Tugas 1</caption>\n  <thead>\n    <tr><th scope=\"col\">Aspek</th><th scope=\"col\">Bobot</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">Kelengkapan</th><td>40%</td></tr>\n    <tr><th scope=\"row\">Ketepatan</th><td>60%</td></tr>\n  </tbody>\n</table>" }
          ]},
        { no: "1.3.2", judul: "Urutan Baca Bermakna", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Isi sel terbaca dari kiri ke kanan dan atas ke bawah dengan urutan yang masuk akal.",
          kelompok: ["Penglihatan"], jenis: "Konten",
          detail: [{ t: "p", teks: "Pembaca layar mengikuti urutan sel di dalam berkas, bukan posisi visualnya. Tabel dengan sel digabung atau tata letak bersarang bisa terbaca acak. Uji dengan menekan Tab atau memakai fitur baca (Read Aloud) untuk memeriksa urutannya." }]}
      ]},
      { t: "gambar", alt: "Tabel rubrik dengan baris judul berlatar gelap, kolom judul di kiri, dan keterangan tabel di atasnya", deskripsi: "contoh tabel yang benar: caption, header kolom, dan header baris" },
      { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: [
        { nama: "Editor BRONE", blok: B.verifBrone(["Sisipkan tabel dari bilah alat dan aktifkan opsi baris header bila tersedia.", "Beri judul tabel pada paragraf tepat di atasnya bila editor tidak menyediakan caption."], ["Dialog properti tabel di editor BRONE", "tangkapan layar properti tabel pada editor BRONE"]) },
        { nama: "Microsoft Word", blok: [{ t: "ol", item: ["Sisipkan tabel lewat Insert > Table.", "Pada Table Design, centang Header Row.", "Klik kanan tabel > Table Properties > Row > Repeat as header row at the top of each page, bila tabel melintasi halaman.", "Hindari Merge Cells; gunakan Review > Check Accessibility untuk memeriksa."] }] },
        { nama: "PowerPoint", blok: [{ t: "ol", item: ["Sisipkan tabel lewat Insert > Table.", "Pada Table Design, centang Header Row.", "Jaga agar tabel kecil dan sederhana; pindahkan data besar ke dokumen terpisah."] }] },
        { nama: "HTML sendiri", blok: [{ t: "p", teks: "Gunakan th dengan scope, caption, serta thead dan tbody seperti contoh di atas. Tambahkan gaya CSS agar tabel bisa digulir mendatar di layar kecil tanpa memecah struktur." }] },
        { nama: "Google Docs", blok: [{ t: "ol", item: ["Sisipkan tabel lewat Sisipkan > Tabel.", "Tebalkan baris judul dan tuliskan judul tabel di paragraf tepat di atasnya; fitur header formal terbatas, jadi jaga agar tabel tetap sederhana."] }] },
        { nama: "LaTeX", blok: [{ t: "kode", label: "Tabel LaTeX dengan caption", teks: "\\begin{table}[h]\n  \\caption{Rubrik Penilaian Tugas 1}\n  \\begin{tabular}{lr}\n    \\toprule\n    Aspek & Bobot \\\\\n    \\midrule\n    Kelengkapan & 40\\% \\\\\n    Ketepatan & 60\\% \\\\\n    \\bottomrule\n  \\end{tabular}\n\\end{table}" }, { t: "p", teks: "Catatan: aksesibilitas tabel pada PDF hasil LaTeX membutuhkan PDF bertag. Pertimbangkan ekspor HTML bila tabel kompleks." }] }
      ]},
      B.rujukan(["1.3.1", "1.3.2"], [["Teknik H39: caption pada tabel", B.K("html", "H39")], ["Teknik H63: atribut scope pada sel header", B.K("html", "H63")], ["Tutorial W3C WAI: Tables", "https://www.w3.org/WAI/tutorials/tables/"]])
    ],
    sumber: B.sumber(["1.3.1", "1.3.2"], ["campo"], [{ jenis: "Panduan", judul: "Tutorial W3C WAI: Tables", url: "https://www.w3.org/WAI/tutorials/tables/" }])
  };

  /* ---------- Referensi silang ---------- */
  B.tandai("rujuk-silang");
  H.halaman["rujuk-silang"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Gerak", "Kognitif"] },
      { t: "p", teks: "Referensi silang adalah rujukan ke bagian lain dalam dokumen yang sama, misalnya \u201Clihat Gambar 3\u201D atau \u201Cseperti dijelaskan pada subbab 2.1\u201D. Ia berguna bila pembaca bisa langsung menuju bagian yang dirujuk, dan tidak bergantung pada petunjuk visual." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.3.3", judul: "Tidak Bergantung pada Ciri Indrawi", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Petunjuk tidak hanya menyebut bentuk, posisi, atau warna, tetapi juga nama atau nomor bagiannya.",
          kelompok: ["Penglihatan"], jenis: "Konten",
          detail: [
            { t: "contoh",
              benar: [{ t: "p", teks: "\u201CLihat Gambar 3 pada subbab Arsitektur Sistem.\u201D" }],
              salah: [{ t: "p", teks: "\u201CLihat gambar di sebelah kanan\u201D atau \u201Cklik tombol bulat di atas\u201D." }]
            }
          ]},
        { no: "2.4.4", judul: "Tujuan Tautan (dalam Konteks)", p: "operasi", pedoman: "Dapat dinavigasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Referensi silang dibuat sebagai tautan internal yang teksnya menjelaskan tujuannya.",
          kelompok: ["Penglihatan", "Gerak"], jenis: "Konten dan kode",
          detail: [
            { t: "ul", item: [
              "Jadikan nomor atau judul bagian yang dirujuk sebagai tautan ke bagian itu.",
              "Di Word, pakai Insert > Cross-reference, atau Insert > Link > Place in This Document.",
              "Di HTML, beri id pada target dan tautkan dengan href=\"#id\"."
            ]},
            { t: "kode", label: "Tautan internal di HTML", teks: "<p>Lihat <a href=\"#arsitektur\">Gambar 3: Arsitektur Sistem</a>.</p>\n...\n<figure id=\"arsitektur\"> ... </figure>" }
          ]}
      ]},
      B.rujukan(["1.3.3", "2.4.4"], [])
    ],
    sumber: B.sumber(["1.3.3", "2.4.4"], [], [])
  };

  /* ---------- Tautan ---------- */
  B.tandai("tautan");
  H.halaman["tautan"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Gerak", "Kognitif"] },
      { t: "p", teks: "Pengguna pembaca layar sering menelusuri daftar semua tautan di halaman tanpa membaca teks di sekitarnya. Tautan yang hanya bertuliskan \u201Cklik di sini\u201D atau \u201Cselengkapnya\u201D menjadi tidak bermakna di dalam daftar itu." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "2.4.4", judul: "Tujuan Tautan (dalam Konteks)", p: "operasi", pedoman: "Dapat dinavigasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Teks tautan menjelaskan ke mana tautan itu menuju atau apa yang akan dibuka.",
          kelompok: ["Penglihatan", "Gerak", "Kognitif"], jenis: "Konten",
          detail: [
            { t: "contoh",
              benar: [{ t: "p", teks: "\u201CUnduh panduan praktikum (PDF, 2 MB)\u201D." }, { t: "p", teks: "\u201CBaca pengumuman jadwal UTS.\u201D" }],
              salah: [{ t: "p", teks: "\u201CKlik di sini\u201D, \u201Cselengkapnya\u201D, atau URL panjang yang ditempel mentah." }]
            },
            { t: "ul", item: [
              "Tulis teks tautan yang bermakna bila dibaca sendirian.",
              "Jika tautan membuka berkas, sebutkan jenis dan ukurannya (PDF, DOCX, video).",
              "Hindari dua tautan berbeda dengan teks yang sama menuju tujuan berbeda.",
              "Jika tautan membuka tab atau jendela baru, beri tahu pengguna di dalam teks tautan."
            ]}
          ]},
        { no: "1.4.1", judul: "Tautan Dibedakan Selain dengan Warna", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Tautan di dalam paragraf diberi garis bawah agar tidak hanya dibedakan lewat warna.",
          kelompok: ["Penglihatan"], jenis: "Konten dan kode",
          detail: [{ t: "p", teks: "Lihat halaman Penggunaan Warna. Pastikan garis bawah tetap ada pada tautan di dalam teks." }]}
      ]},
      { t: "gambar", alt: "Daftar tautan di pembaca layar: kiri berisi \u201Cklik di sini\u201D berulang, kanan berisi tautan yang deskriptif", deskripsi: "perbandingan daftar tautan yang tidak jelas dan yang deskriptif" },
      { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: [
        { nama: "Editor BRONE", blok: B.verifBrone(["Pilih teks yang bermakna, lalu klik tombol tautan di bilah alat dan masukkan alamatnya.", "Jangan menempel URL mentah sebagai teks tautan."], ["Dialog sisip tautan di editor BRONE", "tangkapan layar dialog tautan pada editor BRONE"]) },
        { nama: "Microsoft Word", blok: [{ t: "ol", item: ["Pilih teks, lalu tekan Ctrl+K.", "Isi bagian Text to display dengan teks yang bermakna dan Address dengan alamat tujuan.", "Gunakan ScreenTip untuk keterangan tambahan bila perlu."] }] },
        { nama: "PowerPoint", blok: [{ t: "ol", item: ["Pilih teks (bukan bentuk), lalu tekan Ctrl+K.", "Tulis teks tautan yang deskriptif; hindari menaruh tautan pada gambar tanpa teks alternatif."] }] },
        { nama: "HTML sendiri", blok: [{ t: "kode", label: "Tautan deskriptif di HTML", teks: "<a href=\"panduan-praktikum.pdf\">Unduh panduan praktikum (PDF, 2 MB)</a>" }] },
        { nama: "Google Docs", blok: [{ t: "ol", item: ["Pilih teks, lalu tekan Ctrl+K.", "Isi kolom teks dengan kalimat yang bermakna sebelum menempel alamat."] }] },
        { nama: "LaTeX", blok: [{ t: "kode", label: "Tautan dengan hyperref", teks: "\\usepackage{hyperref}\n...\n\\href{https://www.w3.org/TR/WCAG22/}{Pedoman WCAG 2.2}" }] }
      ]},
      B.rujukan(["2.4.4", "2.4.9", "1.4.1"], [["Teknik H30: teks tautan yang menjelaskan tujuan", B.K("html", "H30")]])
    ],
    sumber: B.sumber(["2.4.4", "2.4.9", "1.4.1"], ["fith", "qualita"], [])
  };

  /* ---------- Rumus ---------- */
  B.tandai("rumus");
  H.halaman["rumus"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Kognitif"] },
      { t: "p", teks: "Rumus matematika, kimia, atau statistik sering ditempel sebagai gambar. Gambar rumus tidak bisa dibaca pembaca layar, tidak bisa diperbesar tanpa pecah, dan tidak bisa dicari. Gunakan format rumus yang dapat dibaca mesin, lalu sertakan penjelasan verbal." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.1.1", judul: "Rumus Punya Alternatif Teks", p: "persepsi", pedoman: "Alternatif teks", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Rumus tersedia dalam bentuk teks atau MathML, atau punya deskripsi verbal bila berupa gambar.",
          kelompok: ["Penglihatan"], jenis: "Konten dan kode",
          detail: [
            { t: "ul", item: [
              "Utamakan penulisan rumus dengan editor persamaan atau MathML, bukan tangkapan layar.",
              "Jika terpaksa memakai gambar, beri teks alternatif yang membacakan rumus dalam kata-kata (mis. \u201Cx sama dengan minus b plus minus akar b kuadrat minus 4ac, dibagi 2a\u201D).",
              "Untuk rumus penting, tulis penjelasan singkat tentang maknanya di paragraf berikutnya."
            ]},
            { t: "catatan", judul: "Dukungan pembaca layar bervariasi", teks: ["Dukungan terhadap MathML berbeda antar kombinasi pembaca layar dan browser. Uji dengan alat yang dipakai mahasiswa Anda dan sediakan deskripsi verbal untuk rumus yang krusial."] }
          ]},
        { no: "1.4.5", judul: "Hindari Gambar untuk Teks", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.0, 2.1, 2.2", level: "AA",
          ringkas: "Jangan menyimpan teks atau rumus sebagai gambar bila bisa ditulis sebagai teks.",
          kelompok: ["Penglihatan"], jenis: "Konten",
          detail: [{ t: "p", teks: "Gambar teks tidak bisa menyesuaikan ukuran, warna, atau jarak sesuai kebutuhan pengguna dan tidak bisa dibaca pembaca layar tanpa alternatif teks." }]}
      ]},
      { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: [
        { nama: "Editor BRONE", blok: B.verifBrone(["Periksa apakah editor BRONE menyediakan editor persamaan atau dukungan MathML/LaTeX.", "Bila tidak ada, sisipkan rumus sebagai gambar dengan teks alternatif verbal, atau tautkan ke dokumen yang aksesibel."], ["Fitur sisip rumus pada editor BRONE", "tangkapan layar fitur persamaan di editor BRONE (bila ada)"]) },
        { nama: "Microsoft Word", blok: [{ t: "ol", item: ["Gunakan Insert > Equation untuk menulis rumus, bukan gambar.", "Pada rumus yang krusial, tambahkan penjelasan verbal di bawahnya.", "Jalankan Review > Check Accessibility."] }] },
        { nama: "PowerPoint", blok: [{ t: "ol", item: ["Gunakan Insert > Equation bila tersedia, bukan gambar.", "Jika memakai gambar, beri Alt Text yang membacakan rumus."] }] },
        { nama: "HTML sendiri", blok: [{ t: "kode", label: "Rumus dengan MathML", teks: "<math display=\"block\">\n  <mi>x</mi><mo>=</mo>\n  <mfrac>\n    <mrow><mo>-</mo><mi>b</mi><mo>\u00B1</mo><msqrt><msup><mi>b</mi><mn>2</mn></msup><mo>-</mo><mn>4</mn><mi>a</mi><mi>c</mi></msqrt></mrow>\n    <mrow><mn>2</mn><mi>a</mi></mrow>\n  </mfrac>\n</math>" }, { t: "p", teks: "Pustaka seperti KaTeX dan MathJax dapat menghasilkan keluaran yang dapat dibaca teknologi bantu." }] },
        { nama: "Google Docs", blok: [{ t: "ol", item: ["Gunakan Sisipkan > Persamaan untuk menulis rumus.", "Tambahkan penjelasan verbal untuk rumus penting."] }] },
        { nama: "LaTeX", blok: [{ t: "p", teks: "LaTeX menulis rumus sebagai teks sumber yang kaya makna. Untuk hasil yang dapat dibaca teknologi bantu, pertimbangkan mengonversi dokumen ke HTML dengan MathML (misalnya lewat Pandoc dengan opsi --mathml), selain atau sebagai pengganti PDF biasa." }, { t: "kode", label: "Konversi LaTeX ke HTML dengan MathML (Pandoc)", teks: "pandoc materi.tex -s --mathml -o materi.html" }] }
      ]},
      B.rujukan(["1.1.1", "1.4.5"], [["W3C Math Home (MathML)", "https://www.w3.org/Math/"]])
    ],
    sumber: B.sumber(["1.1.1", "1.4.5"], [], [{ jenis: "Standar", judul: "W3C Math Home: spesifikasi dan sumber MathML", url: "https://www.w3.org/Math/" }])
  };

  /* ---------- Kode ---------- */
  B.tandai("kode");
  H.halaman["kode"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Gerak (papan ketik)", "Kognitif"] },
      { t: "p", teks: "Mata kuliah pemrograman dan basis data banyak memuat potongan kode. Agar kode dapat dipakai semua mahasiswa, tulis sebagai teks yang bisa dipilih dan disalin, bukan tangkapan layar, dan pastikan tampilan sorotan sintaks tidak hanya bergantung pada warna." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.4.5", judul: "Kode sebagai Teks, Bukan Gambar", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.0, 2.1, 2.2", level: "AA",
          ringkas: "Kode ditulis sebagai teks pada blok kode, bukan sebagai tangkapan layar.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten dan kode",
          detail: [
            { t: "ul", item: ["Gunakan elemen pre dan code pada HTML, atau gaya Code pada dokumen.", "Gambar kode tidak bisa diperbesar tanpa pecah, tidak bisa disalin, dan tidak dibaca pembaca layar.", "Sebutkan bahasa pemrograman di dekat blok kode."] },
            { t: "kode", label: "Blok kode di HTML", teks: "<pre><code class=\"language-python\">\ndef halo(nama):\n    return f\"Halo, {nama}\"\n</code></pre>" }
          ]},
        { no: "1.4.3", judul: "Kontras Tema Kode", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.0, 2.1, 2.2", level: "AA",
          ringkas: "Warna teks kode memiliki kontras cukup terhadap latar, termasuk komentar dan kata kunci.",
          kelompok: ["Penglihatan"], jenis: "Kode",
          detail: [{ t: "p", teks: "Komentar kode sering diberi warna abu-abu pucat. Periksa setiap warna sorotan dengan alat pengukur kontras dan pilih tema dengan rasio minimal 4,5 banding 1." }]},
        { no: "2.1.1", judul: "Blok Kode Dapat Digulir dengan Papan Ketik", p: "operasi", pedoman: "Dapat diakses papan ketik", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Blok kode yang lebar bisa difokuskan dan digulir tanpa mouse.",
          kelompok: ["Gerak", "Penglihatan"], jenis: "Kode",
          detail: [
            { t: "p", teks: "Blok kode yang melebihi lebar layar biasanya mendapat bilah gulir. Agar pengguna papan ketik bisa menggulirnya, beri tabindex=\"0\" dan label yang jelas." },
            { t: "kode", label: "Blok kode yang dapat difokuskan", teks: "<pre tabindex=\"0\" aria-label=\"Contoh kode Python\"><code>...</code></pre>" }
          ]}
      ]},
      B.rujukan(["1.4.5", "1.4.3", "2.1.1"], [])
    ],
    sumber: B.sumber(["1.4.5", "1.4.3", "2.1.1"], [], [])
  };
})();
