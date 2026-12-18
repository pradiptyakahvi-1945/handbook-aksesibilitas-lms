/* Bab Konten Teks, bagian 1: landasan bab, informasi umum, judul, paragraf, kutipan, daftar. */
(function () {
  var H = window.HANDBOOK, B = window.HB;

  /* ---------- Landasan bab ---------- */
  B.tandai("teks");
  H.halaman["teks"] = {
    judulHalaman: "Konten Teks",
    blok: [
      { t: "p", teks: "Teks adalah isi paling dominan di LMS: catatan kuliah, instruksi tugas, pengumuman, dan soal. Teks juga paling mudah dibuat aksesibel, asalkan strukturnya dibangun dengan fitur yang tepat, bukan sekadar dibuat terlihat rapi." },
      { t: "p", teks: "Kunci di seluruh bab ini adalah memisahkan isi dari tampilan. Judul harus benar-benar berstatus judul, daftar benar-benar daftar, tabel benar-benar tabel. Dengan begitu pembaca layar, mode baca, dan pengaturan tampilan pengguna dapat bekerja dengan baik, dan dokumen tetap rapi ketika dibuka di perangkat yang berbeda." },
      { t: "catatan", judul: "Tentang langkah per alat", teks: [
        "Langkah pada tab Word, PowerPoint, Google Docs, dan LaTeX disusun dari fitur umum versi terbaru; nama menu bisa berbeda antarversi atau bahasa antarmuka. Langkah di BRONE ditandai karena perlu diverifikasi langsung."
      ]},
      { t: "rujukan", judul: "Halaman dalam bab ini", item: [
        { teks: "Informasi Umum tentang Teks", url: "#/teks-umum" },
        { teks: "Judul (Heading)", url: "#/judul" },
        { teks: "Paragraf", url: "#/paragraf" },
        { teks: "Kutipan", url: "#/kutipan" },
        { teks: "Daftar", url: "#/daftar" },
        { teks: "Tabel", url: "#/tabel" },
        { teks: "Referensi Silang", url: "#/rujuk-silang" },
        { teks: "Tautan", url: "#/tautan" },
        { teks: "Rumus", url: "#/rumus" },
        { teks: "Kode", url: "#/kode" }
      ]},
    ],
    sumber: [ { jenis: "Standar", judul: "WCAG 2.2, Prinsip 1: Dapat dipersepsi (Perceivable)", url: "https://www.w3.org/TR/WCAG22/#perceivable" }, B.UU, B.PLD ]
  };

  /* ---------- Informasi umum ---------- */
  B.tandai("teks-umum");
  H.halaman["teks-umum"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Kognitif", "Pendengaran (pengguna bahasa isyarat)"] },
      { t: "p", teks: "Sebelum membahas elemen tertentu, ada beberapa aturan dasar yang berlaku untuk semua teks: bahasa harus dinyatakan, teks harus bisa diperbesar tanpa merusak halaman, dan kalimatnya mudah dipahami." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "3.1.1", judul: "Bahasa Halaman", p: "paham", pedoman: "Dapat dibaca", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Bahasa utama halaman atau dokumen dinyatakan agar pembaca layar mengucapkannya dengan benar.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Kode",
          detail: [
            { t: "h4", teks: "Mengapa penting" },
            { t: "p", teks: "Pembaca layar memilih mesin suara berdasarkan bahasa yang dinyatakan. Tanpa deklarasi, teks Indonesia bisa dibacakan dengan logat Inggris sehingga sulit dipahami." },
            { t: "h4", teks: "Cara memperbaiki" },
            { t: "ul", item: [
              "Pada HTML, tulis lang=\"id\" pada elemen html.",
              "Pada Word dan Google Docs, atur bahasa pemeriksa ejaan ke Bahasa Indonesia (Review > Language atau File > Language).",
              "Pada PowerPoint, atur bahasa korektor pada seluruh slide.",
              "Pada LaTeX, muat paket bahasa (babel dengan opsi indonesian)."
            ]},
            { t: "kode", label: "Deklarasi bahasa pada HTML dan LaTeX", teks: "<html lang=\"id\">\n\n% LaTeX\n\\usepackage[indonesian]{babel}" }
          ]},
        { no: "3.1.2", judul: "Bahasa Bagian", p: "paham", pedoman: "Dapat dibaca", versi: "2.0, 2.1, 2.2", level: "AA",
          ringkas: "Kata atau kalimat dalam bahasa lain ditandai bahasanya, kecuali istilah yang sudah lazim.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Kode",
          detail: [
            { t: "p", teks: "Kutipan atau frasa berbahasa Inggris, Arab, atau Jawa dalam materi berbahasa Indonesia perlu ditandai agar pembaca layar berganti pengucapan." },
            { t: "kode", label: "Menandai bagian berbahasa lain", teks: "<p>Istilah <span lang=\"en\">screen reader</span> berarti pembaca layar.</p>" },
            { t: "p", teks: "Di Word, pilih frasa lalu atur bahasa pemeriksa untuk bagian itu saja (Review > Language > Set Proofing Language)." }
          ]},
        { no: "1.4.4", judul: "Ubah Ukuran Teks", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.0, 2.1, 2.2", level: "AA",
          ringkas: "Teks dapat diperbesar hingga 200 persen tanpa kehilangan isi atau fungsi.",
          kelompok: ["Penglihatan"], jenis: "Konten dan kode",
          detail: [
            { t: "p", teks: "Mahasiswa dengan penglihatan rendah bergantung pada pembesaran. Pada HTML, pakai satuan relatif (rem atau persen), bukan piksel tetap. Pada dokumen, pakai ukuran huruf paling tidak 12 poin." },
            { t: "ul", item: ["Jangan menaruh teks dalam gambar karena tidak bisa diperbesar tanpa pecah.", "Uji dengan memperbesar tampilan browser hingga 200 persen dan pastikan tidak ada yang terpotong."] }
          ]},
        { no: "1.4.12", judul: "Spasi Teks", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.1, 2.2", level: "AA",
          ringkas: "Pengguna dapat memperlebar jarak baris, paragraf, kata, dan huruf tanpa ada yang terpotong.",
          kelompok: ["Penglihatan", "Kognitif (disleksia)"], jenis: "Kode",
          detail: [
            { t: "p", teks: "Banyak pengguna disleksia dan penglihatan rendah menambah spasi teks lewat ekstensi browser. Kotak dengan tinggi tetap akan memotong teks yang melebar. Gunakan tinggi otomatis (min-height) dan hindari overflow yang menyembunyikan isi." }
          ]}
      ]},
      { t: "gambar", alt: "Perbandingan paragraf dengan spasi baris rapat dan spasi baris yang diperlebar, kedua-duanya tetap terbaca utuh", deskripsi: "contoh paragraf sebelum dan sesudah spasi diperlebar" },
      { t: "catatan", judul: "Bahasa yang mudah dipahami", teks: [
        "Kalimat pendek, istilah dijelaskan saat pertama muncul, dan satu gagasan per paragraf menolong semua mahasiswa, terutama yang memiliki hambatan kognitif atau belajar dalam bahasa kedua. Kriteria level AAA (3.1.3 Kata Tidak Lazim dan 3.1.5 Tingkat Baca) mendorong hal ini sebagai praktik baik."
      ]},
      B.rujukan(["3.1.1", "3.1.2", "1.4.4", "1.4.12", "3.1.3", "3.1.5"], [["Teknik H57: atribut lang pada elemen html", B.K("html", "H57")], ["Teknik H58: atribut lang pada bagian bahasa lain", B.K("html", "H58")]])
    ],
    sumber: B.sumber(["3.1.1", "3.1.2", "1.4.4", "1.4.12"], ["arasid", "campo"], [])
  };

  /* ---------- Judul ---------- */
  B.tandai("judul");
  H.halaman["judul"] = {
    judulHalaman: "Judul (Heading)",
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Gerak (navigasi papan ketik)", "Kognitif"] },
      { t: "p", teks: "Judul adalah peta dokumen. Pengguna pembaca layar sering melompat dari judul ke judul untuk menemukan bagian yang dicari, sama seperti orang lain memindai halaman secara visual. Hal ini hanya bisa terjadi bila judul dibuat dengan fitur judul sungguhan, bukan sekadar teks tebal dan besar." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.3.1", judul: "Info dan Hubungan (Struktur Judul)", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Judul memakai fitur judul sungguhan dengan tingkat yang berurutan, tanpa melompat.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten dan kode",
          detail: [
            { t: "h4", teks: "Aturan dasar" },
            { t: "ul", item: [
              "Gunakan satu judul utama (level 1) per halaman atau dokumen.",
              "Turun satu tingkat sekali: level 2 di bawah level 1, level 3 di bawah level 2.",
              "Jangan memilih level judul karena ukuran hurufnya. Atur ukuran lewat gaya (CSS atau Styles).",
              "Jangan membuat judul dari teks tebal biasa atau baris kosong."
            ]},
            { t: "contoh",
              benar: [{ t: "p", teks: "Bab 1 (level 1) > Latar Belakang (level 2) > Rumusan Masalah (level 2) > Batasan (level 3 bila perlu)." }],
              salah: [{ t: "p", teks: "Teks tebal berukuran 18 poin yang tampak seperti judul, atau loncat dari level 1 langsung ke level 4." }]
            }
          ]},
        { no: "2.4.6", judul: "Judul dan Label Deskriptif", p: "operasi", pedoman: "Dapat dinavigasi", versi: "2.0, 2.1, 2.2", level: "AA",
          ringkas: "Judul menjelaskan isi bagian yang diwakilinya, bukan kata umum yang berulang.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten",
          detail: [
            { t: "p", teks: "Judul seperti \u201CMateri\u201D atau \u201CBagian 2\u201D tidak membantu saat pengguna memindai daftar judul. Pilih judul yang bermakna: \u201CTugas 2: Perancangan Basis Data\u201D, bukan hanya \u201CTugas\u201D." },
            { t: "p", teks: "Untuk halaman LMS, pastikan judul halaman (title) juga unik dan menggambarkan isi. Judul halaman yang sama di semua materi menyulitkan pengguna yang membuka banyak tab." }
          ]}
      ]},
      { t: "gambar", alt: "Panel navigasi judul pada pembaca layar yang menampilkan hierarki judul dokumen", deskripsi: "contoh daftar judul (outline) dokumen yang tersusun rapi" },
      { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: [
        { nama: "Editor BRONE", blok: B.verifBrone(["Pilih teks, lalu gunakan menu format paragraf (mis. Heading 2, Heading 3) pada bilah alat editor.", "Hindari memakai ukuran huruf atau tebal untuk meniru judul.", "Periksa hasilnya dengan melihat struktur halaman pada mode pratinjau."], ["Menu format paragraf pada editor BRONE yang menampilkan pilihan Heading", "tangkapan layar menu format judul di editor BRONE"]) },
        { nama: "Microsoft Word", blok: [{ t: "ol", item: [
          "Pilih baris judul, lalu klik gaya Heading 1, Heading 2, dan seterusnya di tab Home > Styles.",
          "Ubah tampilannya lewat klik kanan pada gaya > Modify, bukan memformat teks satu per satu.",
          "Buka View > Navigation Pane untuk memeriksa hierarki judul."
        ]}]},
        { nama: "PowerPoint", blok: [{ t: "ol", item: [
          "Beri setiap slide judul yang unik pada placeholder judul (Title), jangan memakai kotak teks biasa.",
          "Buka View > Outline View untuk memastikan setiap slide punya judul.",
          "Pakai layout bawaan agar urutan baca tetap benar."
        ]}]},
        { nama: "HTML sendiri", blok: [
          { t: "p", teks: "Pakai elemen h1 sampai h6 sesuai hierarki, dan atur ukurannya dengan CSS." },
          { t: "kode", label: "Contoh struktur judul HTML", teks: "<h1>Basis Data</h1>\n  <h2>Pertemuan 3: Normalisasi</h2>\n    <h3>Bentuk Normal Pertama</h3>\n    <h3>Bentuk Normal Kedua</h3>" }
        ]},
        { nama: "Google Docs", blok: [{ t: "ol", item: [
          "Pilih teks, lalu pilih Heading 1, Heading 2, dan seterusnya dari menu gaya teks di bilah alat.",
          "Buka Tampilan > Tampilkan kerangka dokumen untuk memeriksa hierarki."
        ]}]},
        { nama: "LaTeX", blok: [
          { t: "kode", label: "Struktur judul LaTeX", teks: "\\section{Normalisasi}\n\\subsection{Bentuk Normal Pertama}\n\\subsubsection{Contoh Kasus}" },
          { t: "p", teks: "Struktur ini otomatis menjadi penanda (bookmark) saat dikonversi ke PDF, selama Anda memakai perintah judul asli LaTeX." }
        ]}
      ]},
      B.rujukan(["1.3.1", "2.4.6", "2.4.10", "2.4.2"], [["Teknik H42: memakai elemen h1 sampai h6", B.K("html", "H42")], ["Tutorial W3C WAI: Headings", "https://www.w3.org/WAI/tutorials/page-structure/headings/"]])
    ],
    sumber: B.sumber(["1.3.1", "2.4.6", "2.4.10", "2.4.2"], ["undiksha", "arasid"], [{ jenis: "Panduan", judul: "Tutorial W3C WAI: Headings", url: "https://www.w3.org/WAI/tutorials/page-structure/headings/" }])
  };

  /* ---------- Paragraf ---------- */
  B.tandai("paragraf");
  H.halaman["paragraf"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Kognitif (disleksia, ADHD)"] },
      { t: "p", teks: "Paragraf tampak sepele, tetapi cara menulisnya menentukan seberapa mudah teks dibaca dan dipahami, terutama oleh mahasiswa dengan disleksia, ADHD, atau penglihatan rendah." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.3.1", judul: "Paragraf Sungguhan", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Paragraf dibuat dengan fitur paragraf, bukan dengan menekan Enter berkali-kali atau spasi.",
          kelompok: ["Penglihatan"], jenis: "Konten",
          detail: [
            { t: "p", teks: "Baris kosong tidak dibaca sebagai pemisah oleh teknologi bantu dan bisa membuat pembaca layar menyebut \u201Ckosong\u201D berulang kali. Atur jarak antarparagraf lewat pengaturan spasi paragraf (Paragraph > Spacing), bukan lewat Enter ganda." },
            { t: "ul", item: ["Satu gagasan per paragraf.", "Mulai paragraf dengan kalimat inti.", "Hindari spasi atau tab berulang untuk membuat indentasi."] }
          ]},
        { no: "1.4.8", judul: "Presentasi Visual (Praktik Baik)", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.0, 2.1, 2.2", level: "AAA",
          ringkas: "Teks rata kiri, baris tidak terlalu panjang, dan spasi baris longgar agar nyaman dibaca.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten dan kode",
          detail: [
            { t: "p", teks: "Kriteria ini berlevel AAA sehingga bukan syarat minimum, tetapi sangat membantu pembaca disleksia dan penglihatan rendah:" },
            { t: "ul", item: ["Panjang baris tidak lebih dari sekitar 80 karakter.", "Teks tidak rata kanan-kiri (justified).", "Spasi baris sekitar 1,5 kali ukuran huruf; spasi antarparagraf sekitar 1,5 kali spasi baris.", "Pengguna bisa memilih warna latar dan teks sendiri."] }
          ]},
        { no: "1.4.12", judul: "Spasi Teks", p: "persepsi", pedoman: "Dapat dibedakan", versi: "2.1, 2.2", level: "AA",
          ringkas: "Tata letak tetap utuh ketika pengguna memperlebar jarak baris dan paragraf.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Kode",
          detail: [{ t: "p", teks: "Lihat penjelasannya pada halaman Informasi Umum tentang Teks. Pastikan kotak teks tidak memotong isi ketika spasi diperlebar." }]}
      ]},
      { t: "gambar", alt: "Dua paragraf yang sama: satu dengan teks rata kanan-kiri dan celah putih lebar, satu rata kiri dengan spasi baris longgar", deskripsi: "perbandingan paragraf justified dan rata kiri" },
      B.rujukan(["1.3.1", "1.4.8", "1.4.12"], [["Tutorial W3C WAI: Content Structure", "https://www.w3.org/WAI/tutorials/page-structure/content/"]])
    ],
    sumber: B.sumber(["1.3.1", "1.4.8", "1.4.12"], [], [{ jenis: "Panduan", judul: "Tutorial W3C WAI: Content Structure", url: "https://www.w3.org/WAI/tutorials/page-structure/content/" }])
  };

  /* ---------- Kutipan ---------- */
  B.tandai("kutipan");
  H.halaman["kutipan"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Kognitif"] },
      { t: "p", teks: "Kutipan sering muncul pada materi yang merujuk buku, artikel, atau peraturan. Agar pembaca layar dan pengguna lain tahu bahwa suatu teks adalah kutipan, gunakan format kutipan bawaan, bukan hanya miring atau tanda petik yang diketik manual." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.3.1", judul: "Kutipan Ditandai dengan Benar", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Kutipan memakai format kutipan bawaan dan menyebut sumbernya.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten dan kode",
          detail: [
            { t: "ul", item: [
              "Kutipan panjang memakai gaya Quote (Word, Docs) atau elemen blockquote (HTML).",
              "Kutipan pendek di dalam kalimat cukup memakai tanda petik atau elemen q.",
              "Sebutkan sumbernya (penulis, tahun, atau tautan) agar pembaca bisa menelusuri.",
              "Jangan memakai kutipan hanya untuk mengatur lekukan teks."
            ]},
            { t: "kode", label: "Kutipan di HTML", teks: "<blockquote cite=\"https://peraturan.go.id/files/uu8-2016bt.pdf\">\n  <p>Teks kutipan.</p>\n  <footer>\u2014 UU No. 8 Tahun 2016</footer>\n</blockquote>" },
            { t: "p", teks: "Di Word, gunakan gaya Quote atau Intense Quote pada tab Home > Styles. Di LaTeX, gunakan lingkungan quote atau quotation. Perhatikan hak cipta: kutip secukupnya dan selalu cantumkan sumber." }
          ]}
      ]},
      B.rujukan(["1.3.1"], [["Teknik H49: elemen penanda semantik, termasuk blockquote", B.K("html", "H49")]])
    ],
    sumber: B.sumber(["1.3.1"], [], [])
  };

  /* ---------- Daftar ---------- */
  B.tandai("daftar");
  H.halaman["daftar"] = {
    blok: [
      { t: "kelompok", item: ["Penglihatan", "Kognitif"] },
      { t: "p", teks: "Daftar membantu pembaca memindai dan membandingkan butir. Pembaca layar mengumumkan jumlah butir dan posisinya (\u201Cbutir 2 dari 5\u201D) hanya bila daftar dibuat dengan fitur daftar yang benar." },
      { t: "h2", teks: "Kriteria dari daftar periksa" },
      { t: "kriteria", item: [
        { no: "1.3.1", judul: "Daftar Sungguhan", p: "persepsi", pedoman: "Dapat diadaptasi", versi: "2.0, 2.1, 2.2", level: "A",
          ringkas: "Daftar bernomor dan berpoin dibuat dengan fitur daftar, bukan diketik manual.",
          kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten dan kode",
          detail: [
            { t: "contoh",
              benar: [{ t: "p", teks: "Daftar dibuat dengan tombol Bullets atau Numbering, sehingga setiap butir terstruktur." }],
              salah: [{ t: "p", teks: "Baris yang diawali tanda minus, bintang, atau angka yang diketik sendiri, lalu dipisah dengan Enter." }]
            },
            { t: "ul", item: [
              "Pakai daftar bernomor bila urutan penting (langkah-langkah), dan berpoin bila tidak.",
              "Daftar bersarang memakai tingkat daftar, bukan spasi atau tab.",
              "Satu daftar untuk satu kelompok butir; jangan memecah daftar yang sama dengan paragraf kosong."
            ]}
          ]}
      ]},
      { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: [
        { nama: "Editor BRONE", blok: B.verifBrone(["Gunakan tombol daftar berpoin atau bernomor pada bilah alat editor.", "Jangan mengetik tanda minus atau angka secara manual."], ["Tombol daftar berpoin dan bernomor di editor BRONE", "tangkapan layar tombol daftar pada editor BRONE"]) },
        { nama: "Microsoft Word", blok: [{ t: "ol", item: ["Pilih baris-baris yang akan dijadikan daftar.", "Klik tombol Bullets atau Numbering di tab Home > Paragraph.", "Untuk sarang, tekan Tab pada butir yang ingin diturunkan tingkatnya."] }] },
        { nama: "PowerPoint", blok: [{ t: "ol", item: ["Ketik butir pada placeholder isi, lalu klik Bullets atau Numbering di tab Home.", "Gunakan Tab untuk membuat sub-butir."] }] },
        { nama: "HTML sendiri", blok: [{ t: "kode", label: "Daftar HTML", teks: "<ol>\n  <li>Buka halaman mata kuliah.</li>\n  <li>Pilih materi minggu ini.\n    <ul>\n      <li>Slide</li>\n      <li>Video</li>\n    </ul>\n  </li>\n</ol>" }] },
        { nama: "Google Docs", blok: [{ t: "ol", item: ["Pilih baris, lalu klik ikon daftar berpoin atau bernomor di bilah alat.", "Tekan Tab untuk menurunkan tingkat butir."] }] },
        { nama: "LaTeX", blok: [{ t: "kode", label: "Daftar LaTeX", teks: "\\begin{enumerate}\n  \\item Buka halaman mata kuliah.\n  \\item Pilih materi minggu ini.\n\\end{enumerate}\n\n\\begin{itemize}\n  \\item Slide\n  \\item Video\n\\end{itemize}" }] }
      ]},
      B.rujukan(["1.3.1"], [["Teknik H48: memakai elemen ol, ul, dan dl untuk daftar", B.K("html", "H48")]])
    ],
    sumber: B.sumber(["1.3.1"], [], [])
  };
})();
