/* Bab: Beranda (pendahuluan, landasan hukum & standar, ragam hambatan, bukti penelitian).
   Seluruh teks ditulis ulang dengan kalimat sendiri; angka dalam kurung siku merujuk ke daftar "Sumber dan rujukan" di bawah. */
window.HANDBOOK.siap["beranda"] = true;
window.HANDBOOK.halaman["beranda"] = {
  judulHalaman: "Selamat Datang di Buku Panduan",
  blok: [
    { t: "p", teks: "Buku panduan ini ditujukan bagi dosen, pengelola learning management system (LMS), dan siapa pun yang menyiapkan materi kuliah daring di perguruan tinggi. Tujuannya sederhana: memastikan bahan belajar dapat dipakai oleh semua mahasiswa, termasuk mahasiswa penyandang disabilitas, tanpa mereka harus meminta bantuan khusus untuk sekadar membuka materi." },
    { t: "p", teks: "Panduan ini adalah pasangan dari daftar periksa (checklist) aksesibilitas. Daftar periksa memberi tahu apa yang perlu dicek; buku panduan ini menjelaskan mengapa hal itu penting, siapa yang terdampak, dan bagaimana memperbaikinya langkah demi langkah." },
    { t: "catatan", judul: "Cara membaca setiap entri", teks: [
      "Setiap entri pada bab-bab berikutnya disusun dengan urutan yang sama agar mudah dipindai:" ] },
    { t: "ol", item: [
      "Apa yang diperiksa dan kriteria WCAG yang terkait.",
      "Siapa yang terdampak (kelompok pengguna dan teknologi bantu yang mereka pakai).",
      "Cara memperbaiki, lengkap dengan contoh benar dan salah.",
      "Tempat gambar ilustrasi, ditandai [GAMBAR: ...], supaya dapat diisi belakangan.",
      "Sumber rujukan yang terbuka dan dapat diakses publik."
    ]},

    { t: "h2", id: "landasan", teks: "Pedoman dan landasan hukum" },
    { t: "p", teks: "Tolok ukur teknis aksesibilitas konten web yang paling lazim dipakai di Indonesia adalah Web Content Accessibility Guidelines (WCAG) dari W3C [1], dan versi inilah yang dipakai di sini: WCAG 2.2 dengan target level AA." },
    { t: "p", teks: "Landasan hukum nasional yang relevan bagi perguruan tinggi tercantum pada tabel berikut. Ringkasannya ditulis ulang dari teks peraturan; rujuklah naskah resminya saat mengutip dalam karya ilmiah." },
    { t: "tabel", judul: "Landasan hukum yang relevan di Indonesia",
      kepala: ["Peraturan", "Pokok isi", "Kaitan dengan konten LMS"],
      baris: [
        ["UU 8/2016, Pasal 10", "Hak atas pendidikan bermutu secara inklusif, termasuk hak mendapat akomodasi yang layak sebagai peserta didik [5].", "Materi daring yang tidak dapat diakses berarti hak ini belum terpenuhi."],
        ["UU 8/2016, Pasal 18", "Hak atas aksesibilitas untuk memanfaatkan fasilitas publik, dan akomodasi yang layak sebagai bentuk aksesibilitas bagi individu [5].", "Dasar menuntut kemudahan akses, termasuk pada layanan digital kampus."],
        ["UU 8/2016, Pasal 24", "Hak memperoleh informasi dan berkomunikasi melalui media yang mudah diakses [5].", "Dasar paling langsung bagi konten teks, audio, dan video yang aksesibel."],
        ["UU 8/2016, Pasal 42 ayat (3) dan (4)", "Penyelenggara pendidikan tinggi wajib memfasilitasi pembentukan Unit Layanan Disabilitas, yang antara lain mengawasi pelaksanaan akomodasi yang layak [5].", "Unit ini adalah mitra alami bagi pengelola LMS dalam menguji dan memperbaiki konten."],
        ["PP 13/2020", "Akomodasi yang layak untuk peserta didik penyandang disabilitas [6].", "Rujukan pelaksana tentang bentuk akomodasi di lingkungan pendidikan."],
        ["Permendikbudristek 48/2023", "Akomodasi yang layak bagi peserta didik penyandang disabilitas pada pendidikan formal [7].", "Rujukan kebijakan terkini di sektor pendidikan."],
        ["PP 42/2020", "Aksesibilitas terhadap permukiman, pelayanan publik, dan pelindungan dari bencana [8].", "Konteks pelayanan publik; keterkaitannya dengan layanan digital perlu dikaji lebih lanjut."]
      ]
    },
    { t: "catatan", judul: "Catatan kejujuran akademik", teks: [
      "Dalam penelusuran untuk menyusun panduan ini, tidak ditemukan peraturan Indonesia yang secara eksplisit mewajibkan WCAG pada situs atau LMS perguruan tinggi. Kewajiban yang ada bersifat umum (hak aksesibilitas, informasi, dan akomodasi yang layak). Penggunaan WCAG di sini adalah pilihan standar teknis, bukan kewajiban hukum yang dikutip dari satu pasal. Pernyataan ini sebaiknya diverifikasi ulang dan dijadikan salah satu bahan pembahasan pada tesis."
    ]},

    { t: "h2", id: "pour", teks: "Empat prinsip dasar aksesibilitas" },
    { t: "p", teks: "WCAG mengelompokkan seluruh kriteria ke dalam empat prinsip yang sering disingkat POUR [2]. Prinsip ini dipakai sebagai kerangka berpikir di seluruh bab:" },
    { t: "ul", item: [
      "Dapat dipersepsi (Perceivable): informasi harus bisa ditangkap lewat minimal satu indra pengguna, misalnya teks alternatif untuk gambar dan caption untuk video.",
      "Dapat dioperasikan (Operable): semua fungsi harus bisa dipakai, termasuk hanya dengan papan ketik, tanpa tekanan waktu yang tidak perlu.",
      "Dapat dipahami (Understandable): bahasa, tata letak, dan perilaku halaman konsisten serta tidak membingungkan.",
      "Andal (Robust): konten tetap berfungsi pada beragam peramban dan teknologi bantu, termasuk yang baru."
    ]},

    { t: "h2", id: "hambatan", teks: "Ragam hambatan pengguna" },
    { t: "p", teks: "Agar konten benar-benar ramah, kita perlu membayangkan cara orang yang berbeda-beda mengaksesnya. Empat kelompok berikut mewakili hambatan yang paling sering muncul pada materi LMS [3]. Pembagian ini berorientasi pada hambatan akses digital, bukan klasifikasi hukum." },
    { t: "kartu", item: [
      { judul: "Hambatan penglihatan", ikon: "ikon mata atau tongkat putih",
        baris: [
          ["Rentang kondisi", "Penglihatan rendah, tunanetra, dan buta warna."],
          ["Cara mengakses", "Pembaca layar, pembesar layar, perintah suara, papan ketik, dan perangkat braille."],
          ["Hambatan yang sering muncul", ["Teks kecil atau tidak bisa diperbesar.", "Kontras warna rendah.", "Informasi hanya disampaikan lewat gambar atau warna.", "Tombol dan kolom isian tanpa label."]],
          ["Kriteria WCAG terkait", "1.1.1, 1.4.1, 1.4.3, 1.4.4, 1.4.10, 4.1.2"]
        ] },
      { judul: "Hambatan gerak dan fisik", ikon: "ikon tangan atau kursi roda",
        baris: [
          ["Rentang kondisi", "Gerak terbatas, tremor, kelemahan otot, atau tidak adanya anggota gerak tertentu."],
          ["Cara mengakses", "Papan ketik, perintah suara, perangkat switch, dan pelacak mata."],
          ["Hambatan yang sering muncul", ["Fungsi yang hanya bisa dipakai dengan mouse.", "Tombol atau area klik yang terlalu kecil.", "Batas waktu yang kaku.", "Aksi seret-lepas tanpa alternatif."]],
          ["Kriteria WCAG terkait", "2.1.1, 2.2.1, 2.5.7, 2.5.8"]
        ] },
      { judul: "Hambatan pendengaran", ikon: "ikon telinga atau bahasa isyarat",
        baris: [
          ["Rentang kondisi", "Kurang dengar hingga Tuli."],
          ["Cara mengakses", "Mouse dan papan ketik, dengan dukungan teks atau bahasa isyarat."],
          ["Hambatan yang sering muncul", ["Video tanpa caption dan audio tanpa transkrip.", "Latar suara yang berisik.", "Teks panjang yang sulit bagi pengguna yang bahasa pertamanya adalah bahasa isyarat."]],
          ["Kriteria WCAG terkait", "1.2.1, 1.2.2, 1.2.4, 1.2.5, 1.4.2"]
        ] },
      { judul: "Hambatan kognitif dan neurologis", ikon: "ikon kepala atau puzzle",
        baris: [
          ["Rentang kondisi", "Disleksia, ADHD, gangguan belajar, dan epilepsi fotosensitif."],
          ["Cara mengakses", "Mouse dan papan ketik, sering dengan pengaturan tampilan sendiri."],
          ["Hambatan yang sering muncul", ["Teks panjang tanpa visual pendukung.", "Istilah teknis tanpa penjelasan.", "Konten berkedip atau bergerak terus-menerus.", "Navigasi yang rumit atau tidak konsisten."]],
          ["Kriteria WCAG terkait", "2.2.2, 2.3.1, 3.1.5, 3.2.3, 3.3.2"]
        ] }
    ]},
    { t: "gambar", alt: "Empat ikon berdampingan yang mewakili hambatan penglihatan, gerak, pendengaran, dan kognitif", deskripsi: "ilustrasi empat kelompok pengguna dengan teknologi bantu masing-masing" },
    { t: "catatan", judul: "Hambatan tidak selalu permanen", teks: [
      "Pendekatan desain inklusif menekankan bahwa keterbatasan bisa permanen, sementara, atau situasional [4]. Misalnya, pengguna yang lengannya sedang cedera atau sedang menggendong anak sama-sama hanya bisa memakai satu tangan, dan pengguna yang belajar di ruang bising sama-sama membutuhkan caption. Memperbaiki satu hambatan sering menolong banyak orang sekaligus."
    ]},

    { t: "h2", id: "bukti", teks: "Mengapa ini penting: bukti dari penelitian" },
    { t: "p", teks: "Penelitian internasional pada situs perguruan tinggi menunjukkan masalah aksesibilitas yang berulang. Satu tinjauan sistematis atas 42 studi yang mencakup 9.140 universitas di 67 negara menyimpulkan bahwa situs, video YouTube, dan dokumen PDF universitas masih memiliki masalah aksesibilitas penting [9]." },
    { t: "p", teks: "Pola semacam ini adalah alasan bab-bab berikutnya dimulai dari hal mendasar seperti teks, warna, dan gambar sebelum masuk ke elemen yang lebih kompleks." }
  ],
  sumber: [
    { jenis: "Standar", judul: "Web Content Accessibility Guidelines (WCAG) 2.2 – W3C", url: "https://www.w3.org/TR/WCAG22/", ket: "Rekomendasi W3C, terbuka untuk umum." },
    { jenis: "Panduan", judul: "Principles, Standards, and Checks – W3C WAI Curricula", url: "https://www.w3.org/WAI/curricula/foundation-modules/principles-standards-and-checks", ket: "Menyebut empat prinsip POUR secara ringkas; definisi resminya ada pada WCAG [1]." },
    { jenis: "Panduan", judul: "Diverse Abilities and Barriers – W3C WAI", url: "https://www.w3.org/WAI/people-use-web/abilities-barriers/", ket: "Ragam kemampuan dan hambatan pengguna web." },
    { jenis: "Desain inklusif", judul: "Inclusive 101 – Microsoft Inclusive Design", url: "https://inclusive.microsoft.design/articles/inclusive-101-guidebook", ket: "Persona Spectrum: keterbatasan permanen, sementara, dan situasional." },
    { jenis: "Hukum", judul: "Undang-Undang Nomor 8 Tahun 2016 tentang Penyandang Disabilitas", url: "https://peraturan.go.id/files/uu8-2016bt.pdf", ket: "Pasal 10, 18, 24, dan 42." },
    { jenis: "Hukum", judul: "Peraturan Pemerintah Nomor 13 Tahun 2020 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas", url: "https://peraturan.bpk.go.id/Download/123381/PP%20Nomor%2013%20Tahun%202020.pdf" },
    { jenis: "Hukum", judul: "Permendikbudristek Nomor 48 Tahun 2023 tentang Akomodasi yang Layak bagi Peserta Didik Penyandang Disabilitas pada Pendidikan Formal", url: "https://peraturan.bpk.go.id/Details/285711" },
    { jenis: "Hukum", judul: "Peraturan Pemerintah Nomor 42 Tahun 2020 tentang Aksesibilitas terhadap Permukiman, Pelayanan Publik, dan Pelindungan dari Bencana bagi Penyandang Disabilitas", url: "https://peraturan.bpk.go.id/Details/142301/pp-no-42-tahun-2020" },
    { jenis: "Makalah", judul: "Accessibility of university websites worldwide: a systematic literature review", url: "https://consensus.app/papers/details/w:e6aa0199-a1c1-4f6c-8ad6-fcc6d8bfe256/?utm_source=claude_desktop", ket: "Campoverde-Molina dkk. (2021), Universal Access in the Information Society." },
  ]
};
