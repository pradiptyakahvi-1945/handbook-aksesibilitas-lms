/* Bab Warna. Teks ditulis ulang sendiri; angka dalam kurung siku merujuk ke "Sumber dan rujukan" pada halaman yang sama. */
window.HANDBOOK.siap["warna-umum"] = true;
window.HANDBOOK.halaman["warna-umum"] = {
  blok: [
    { t: "kelompok", item: ["Penglihatan (buta warna, penglihatan rendah)", "Kognitif"] },
    { t: "p", teks: "Warna sering dipakai untuk memberi tanda: jawaban benar berwarna hijau, nilai kurang berwarna merah, bagian penting diberi warna biru. Cara ini cepat bagi sebagian orang, tetapi tidak berguna bagi pengguna pembaca layar dan membingungkan bagi pengguna yang sulit membedakan warna tertentu." },
    { t: "p", teks: "Prinsipnya sederhana: warna boleh dipakai sebagai penguat, tidak boleh menjadi satu-satunya pembawa informasi. Setiap makna yang disampaikan lewat warna harus punya penanda kedua yang bisa ditangkap tanpa melihat warna, misalnya kata, simbol, pola, garis bawah, atau cetak tebal [1]." },

    { t: "h2", teks: "Kriteria dari daftar periksa" },
    { t: "kriteria", item: [
      { no: "1.4.1", judul: "Penggunaan Warna", p: "persepsi", pedoman: "Dapat dibedakan",
        versi: "2.0, 2.1, 2.2", level: "A",
        ringkas: "Informasi tidak disampaikan hanya lewat warna. Selalu ada penanda lain yang menyertainya.",
        kelompok: ["Penglihatan", "Kognitif"], jenis: "Konten",
        detail: [
          { t: "h4", teks: "Mengapa penting" },
          { t: "p", teks: "Buta warna bersifat umum, terutama pada laki-laki. Tinjauan sistematis terhadap 56 studi pada anak dan remaja di 21 negara memperkirakan prevalensi global kekurangan penglihatan warna bawaan sekitar 2,59 persen: 4,38 persen pada laki-laki dan 0,64 persen pada perempuan [7]. Artinya, pada kelas berisi puluhan mahasiswa, besar kemungkinan ada yang terdampak." },
          { t: "p", teks: "Pengguna tunanetra yang memakai pembaca layar juga tidak akan mendengar warna sama sekali. Teks \u201Cberwarna merah\u201D hanya terbaca sebagai teks biasa, kecuali artinya ditulis dengan kata-kata." },
          { t: "h4", teks: "Cara memperbaiki" },
          { t: "ul", item: [
            "Tulis maknanya dengan kata: \u201CJawaban salah\u201D, \u201CStatus: lulus\u201D, \u201CTenggat terlewat\u201D.",
            "Tambahkan simbol atau ikon yang berbeda bentuk, bukan hanya berbeda warna (mis. \u2714 dan \u2718).",
            "Pada grafik, bedakan garis dan batang dengan pola atau bentuk penanda, dan beri label langsung pada datanya.",
            "Bedakan tautan di dalam paragraf dengan garis bawah, jangan hanya mengandalkan warna biru.",
            "Jangan menulis instruksi seperti \u201Cklik tombol hijau\u201D atau \u201Cbaca bagian berwarna merah\u201D tanpa menyebut nama atau lokasinya [2]."
          ]},
          { t: "contoh",
            benar: [
              { t: "p", teks: "\u201C\u2714 Lulus\u201D dan \u201C\u2718 Belum lulus\u201D, masing-masing diberi warna hijau dan merah sebagai pelengkap." },
              { t: "p", teks: "\u201CKerjakan soal bagian \u2018Latihan Mandiri\u2019 di akhir bab.\u201D" }
            ],
            salah: [
              { t: "p", teks: "Daftar nilai dengan hanya titik hijau atau merah di samping nama, tanpa kata atau simbol." },
              { t: "p", teks: "\u201CKerjakan soal yang berwarna merah.\u201D" }
            ]
          },
          { t: "gambar", alt: "Tabel nilai dengan kolom status: kata Lulus bertanda centang dan kata Belum lulus bertanda silang, masing-masing diberi warna pelengkap", deskripsi: "contoh tabel status dengan teks dan simbol, bukan hanya warna" },
          { t: "gambar", alt: "Simulasi pandangan buta warna merah-hijau pada grafik batang sebelum dan sesudah diberi pola isian", deskripsi: "perbandingan grafik berwarna saja dan grafik dengan pola, termasuk simulasi buta warna" },
          { t: "catatan", judul: "Cara cepat menguji", teks: [
            "Ubah tampilan layar ke skala abu-abu (grayscale) atau cetak halaman dengan printer hitam putih. Jika masih jelas mana yang benar, mana yang salah, dan mana yang penting, berarti Anda sudah memenuhi kriteria ini."
          ]}
        ]
      }
    ]},


    { t: "tab", judul: "Cara menerapkan di alat yang Anda pakai", tab: [
      { nama: "Editor BRONE", blok: [
        { t: "catatan", judul: "Perlu diverifikasi", teks: [
          "Bagian ini masih berupa kerangka karena tampilan editor pada BRONE belum diverifikasi langsung. Lengkapi langkah dan tangkapan layarnya setelah dicoba pada akun dosen."
        ]},
        { t: "ol", item: [
          "Saat menulis keterangan penting, gunakan tombol tebal atau miring di bilah alat editor, tidak hanya memilih warna teks.",
          "Tulis status dan instruksi dengan kata yang jelas, sehingga tetap bermakna bila warna tidak terlihat.",
          "Untuk tautan, pastikan tautan tampil dengan garis bawah."
        ]},
        { t: "gambar", alt: "Bilah alat editor BRONE dengan tombol tebal dan miring ditandai", deskripsi: "tangkapan layar editor BRONE: tombol tebal/miring dan pemilih warna teks" }
      ]},
      { nama: "Microsoft Word", blok: [
        { t: "ol", item: [
          "Untuk penekanan, tekan Ctrl+B (tebal) atau Ctrl+I (miring) pada teks terpilih. Warna boleh ditambahkan, tetapi bukan satu-satunya penanda.",
          "Untuk status, ketik katanya di dalam sel atau paragraf (mis. \u201CLulus\u201D) alih-alih hanya memberi warna latar.",
          "Pada grafik: klik grafik, buka Format Data Series, lalu pilih isian berpola (Pattern fill), dan tambahkan label data lewat Chart Design > Add Chart Element > Data Labels.",
          "Jalankan Review > Check Accessibility untuk memeriksa dokumen secara keseluruhan."
        ]}
      ]},
      { nama: "PowerPoint", blok: [
        { t: "ol", item: [
          "Pada bagan, beri label langsung pada batang atau garis, dan kurangi ketergantungan pada legenda warna.",
          "Pilih isian berpola (Pattern fill) untuk deret data yang berdekatan, atau bedakan dengan bentuk penanda pada diagram garis.",
          "Pada slide yang menandai poin penting, tambahkan kata kunci tebal atau simbol di samping warna.",
          "Jalankan Review > Check Accessibility sebelum mengunggah."
        ]}
      ]},
      { nama: "HTML sendiri", blok: [
        { t: "p", teks: "Sertakan simbol atau teks di samping warna, dan pastikan tautan di dalam paragraf bergaris bawah." },
        { t: "kode", label: "Contoh HTML dan CSS", teks: "<p class=\"status status-lulus\">\n  <span aria-hidden=\"true\">\u2714</span> Lulus\n</p>\n<p class=\"status status-gagal\">\n  <span aria-hidden=\"true\">\u2718</span> Belum lulus\n</p>\n\n/* CSS */\na { text-decoration: underline; }\n.status-lulus { color: #0B5D1E; }\n.status-gagal { color: #9C1C1C; }" }
      ]},
      { nama: "Google Docs dan Slides", blok: [
        { t: "ol", item: [
          "Gunakan Format > Teks > Tebal atau Miring untuk penekanan, selain warna.",
          "Pada grafik di Google Sheets, buka Sesuaikan > Seri, lalu atur gaya garis putus-putus atau bentuk titik yang berbeda untuk setiap seri, dan aktifkan label data.",
          "Pada tabel status, tuliskan kata statusnya, bukan hanya mewarnai sel."
        ]}
      ]},
      { nama: "LaTeX", blok: [
        { t: "p", teks: "Gunakan perintah penekanan dan bedakan seri grafik dengan gaya garis atau bentuk penanda, bukan hanya warna." },
        { t: "kode", label: "Contoh LaTeX dengan pgfplots", teks: "Kata kunci: \\textbf{penting} atau \\emph{ditekankan}\n\n\\begin{tikzpicture}\n\\begin{axis}[legend pos=north west]\n  \\addplot[color=blue, mark=square*]   coordinates {(1,2) (2,4) (3,5)};\n  \\addplot[color=red, dashed, mark=triangle*] coordinates {(1,1) (2,3) (3,6)};\n  \\legend{Kelas A, Kelas B}\n\\end{axis}\n\\end{tikzpicture}" }
      ]}
    ]},

    { t: "rujukan", judul: "Rujukan WCAG", item: [
      { teks: "WCAG 2.2, Kriteria Keberhasilan 1.4.1 Use of Color", url: "https://www.w3.org/TR/WCAG22/#use-of-color" },
      { teks: "Understanding 1.4.1 Use of Color (penjelasan resmi W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
      { teks: "Teknik G14: informasi dari perbedaan warna juga tersedia dalam teks", url: "https://www.w3.org/WAI/WCAG22/Techniques/general/G14" },
      { teks: "Teknik G182: isyarat visual tambahan saat warna teks dipakai membawa informasi", url: "https://www.w3.org/WAI/WCAG22/Techniques/general/G182" }
    ]},

    { t: "catatan", judul: "Butuh bantuan di UB?", teks: [
      "Unit layanan disabilitas UB menyebut layanan pembuatan materi ajar yang dapat diakses mahasiswa difabel [6]. Dosen dapat berkonsultasi sebelum menyusun materi baru atau saat memperbaiki materi lama."
    ]}
  ],
  sumber: [
    { jenis: "Standar", judul: "Web Content Accessibility Guidelines (WCAG) 2.2, SC 1.4.1", url: "https://www.w3.org/TR/WCAG22/#use-of-color", ket: "Rekomendasi W3C." },
    { jenis: "Panduan", judul: "Understanding Success Criterion 1.4.1: Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", ket: "Penjelasan resmi dan contoh dari W3C WAI." },
    { jenis: "Teknik", judul: "Technique G14", url: "https://www.w3.org/WAI/WCAG22/Techniques/general/G14" },
    { jenis: "Teknik", judul: "Technique G182", url: "https://www.w3.org/WAI/WCAG22/Techniques/general/G182" },
    { jenis: "Hukum", judul: "UU Nomor 8 Tahun 2016, Pasal 24 (hak memperoleh informasi melalui media yang mudah diakses)", url: "https://peraturan.go.id/files/uu8-2016bt.pdf" },
    { jenis: "Unit UB", judul: "Disability Services Subdirectorate, Universitas Brawijaya", url: "https://pld.ub.ac.id/en/", ket: "Mencantumkan layanan pembuatan materi ajar yang aksesibel untuk dosen." },
    { jenis: "Makalah", judul: "Global Prevalence of Congenital Color Vision Deficiency among Children and Adolescents, 1932\u20132022", url: "https://consensus.app/papers/details/w:ded306ef-e820-46eb-b7a0-44ba29058f6b/?utm_source=claude_desktop", ket: "Jeong dkk. (2025), Ophthalmology. Tinjauan sistematis dan meta-analisis." },
  ]
};
