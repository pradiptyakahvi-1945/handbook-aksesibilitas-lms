(function () {
  "use strict";
  var H = window.HANDBOOK;
  ADMIN.terapkan(H);
  var $ = function (s) { return document.querySelector(s); };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "teks") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  /* ---------- Daftar datar untuk navigasi sebelumnya/berikutnya ---------- */
  var datar = [];
  H.menu.forEach(function (b) {
    datar.push({ id: b.id, judul: b.judul, induk: null });
    (b.anak || []).forEach(function (a) {
      datar.push({ id: a[0], judul: a[1], induk: b });
    });
  });
  function cari(id) { return datar.filter(function (x) { return x.id === id; })[0] || (id === "ceklis" ? { id: "ceklis", judul: "Checklist LMS", induk: null } : undefined); }

  /* ---------- Menu samping ---------- */
  function bangunMenu() {
    var nav = $("#navUtama");
    var ul = el("ul");
    H.menu.forEach(function (b) {
      var li = el("li");
      var baris = el("div", { "class": "baris" });
      baris.appendChild(tautanBab(b.id, b.judul));
      if (b.anak) {
        var sub = el("ul", { id: "sub-" + b.id, hidden: "" });
        b.anak.forEach(function (a) { sub.appendChild(el("li", {}, [tautanBab(a[0], a[1])])); });
        var tb = el("button", {
          "class": "lipat", type: "button", "aria-expanded": "false", "aria-controls": "sub-" + b.id,
          "aria-label": "Buka atau tutup submenu " + b.judul
        }, [el("span", { "class": "panah", "aria-hidden": "true", teks: "▶" })]);
        tb.addEventListener("click", function () { aturLipat(tb, sub, tb.getAttribute("aria-expanded") !== "true"); });
        baris.appendChild(tb);
        li.appendChild(baris); li.appendChild(sub);
      } else li.appendChild(baris);
      ul.appendChild(li);
    });
    nav.appendChild(ul);
  }
  function tautanBab(id, judul) {
    var a = el("a", { "class": "tautan-bab", href: "#/" + id, "data-id": id }, [judul]);
    if (ADMIN.segera(id, H.siap[id])) a.appendChild(el("span", { "class": "label-segera", teks: "segera" }));
    return a;
  }
  function aturLipat(tb, sub, buka) {
    tb.setAttribute("aria-expanded", String(buka));
    if (buka) sub.removeAttribute("hidden"); else sub.setAttribute("hidden", "");
  }
  var terakhirHB = "beranda";
  function tandaiAktif(id) {
    var ck = id === "ceklis"; if (!ck) terakhirHB = id;
    document.body.classList.toggle("mode-ceklis", ck);
    if (ck) CEKLIS.samping($("#navCeklis"));
    $(".judul-bar").textContent = ck ? "Checklist Aksesibilitas Konten LMS" : "Buku Panduan Aksesibilitas Konten LMS";
    $("#modeHB").setAttribute("aria-pressed", String(!ck)); $("#modeCK").setAttribute("aria-pressed", String(ck));
    document.querySelectorAll("#navUtama a").forEach(function (a) {
      if (a.getAttribute("data-id") === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var item = cari(id);
    var induk = item && item.induk;
    if (induk) {
      var tb = document.querySelector('button[aria-controls="sub-' + induk.id + '"]');
      var sub = document.getElementById("sub-" + induk.id);
      if (tb && sub) aturLipat(tb, sub, true);
    } else if (item) {
      var tb2 = document.querySelector('button[aria-controls="sub-' + id + '"]');
      var sub2 = document.getElementById("sub-" + id);
      if (tb2 && sub2) aturLipat(tb2, sub2, true);
    }
  }

  /* ---------- Penyaji blok isi ---------- */
  var seq = 0;
  var PRINSIP = { persepsi: "Dapat dipersepsi", operasi: "Dapat dioperasikan", paham: "Dapat dipahami", andal: "Andal" };

  function isiBlok(wadah, blocks, ctx) {
    blocks.forEach(function (b) { if (penyaji[b.t]) wadah.appendChild(penyaji[b.t](b, ctx)); });
  }

  var penyaji = {
    h2: function (b) { return el("h2", b.id ? { id: b.id } : {}, [b.teks]); },
    h3: function (b) { return el("h3", {}, [b.teks]); },
    h4: function (b) { return el("h4", {}, [b.teks]); },
    p: function (b) { return el("p", {}, [b.teks]); },
    ul: function (b) { return el("ul", { "class": "daftar" }, b.item.map(function (t) { return el("li", {}, [t]); })); },
    ol: function (b) { return el("ol", { "class": "daftar" }, b.item.map(function (t) { return el("li", {}, [t]); })); },
    catatan: function (b) {
      var d = el("div", { "class": "catatan" });
      if (b.judul) d.appendChild(el("strong", { "class": "judul", teks: b.judul }));
      [].concat(b.teks).forEach(function (t) { d.appendChild(el("p", {}, [t])); });
      return d;
    },
    foto: function (b) {
      var f = el("figure", { "class": "gambar" }), u = ADMIN.foto(b.ref);
      if (u) { f.appendChild(el("img", { src: u, alt: b.alt, "class": "foto" })); f.appendChild(el("figcaption", {}, [b.alt])); }
      else f.appendChild(el("p", {}, ["[Gambar tidak ditemukan]"]));
      return f;
    },
    kontak: function () {
      var g = el("div", { "class": "kartu-grup" });
      ADMIN.kontak().forEach(function (c) {
        var k = el("section", { "class": "kartu" }), dl = el("dl");
        k.appendChild(el("h3", {}, [c.nama])); k.appendChild(el("p", { "class": "remah" }, [c.peran || ""]));
        [["Email", c.email], ["Telepon", c.telepon], ["Jam layanan", c.jam]].forEach(function (r) {
          dl.appendChild(el("dt", {}, [r[0]]));
          dl.appendChild(el("dd", {}, [r[0] === "Email" && r[1] && r[1].indexOf("@") > 0 ? el("a", { href: "mailto:" + r[1] }, [r[1]]) : (r[1] || "Belum diisi")]));
        });
        k.appendChild(dl); g.appendChild(k);
      });
      return g;
    },
    ceklis: function () { return CEKLIS.render(); },
    kosong: function () { return document.createDocumentFragment(); },
    iframe: function (b) {
      var f = el("figure", { "class": "gambar" });
      f.appendChild(el("iframe", { src: b.src, title: b.judul || "Konten tersemat", "class": "sematan", loading: "lazy" }));
      f.appendChild(el("figcaption", {}, [el("a", { href: b.src, rel: "noopener" }, ["Buka di halaman terpisah"])]));
      return f;
    },
    gambar: function (b, ctx) {
      var f = el("figure", { "class": "gambar" });
      var k = ADMIN.kunci(ctx.id), g = ADMIN.gambarTersimpan(k);
      if (g) {
        f.appendChild(el("img", { src: g, alt: b.alt, "class": "foto" }));
        f.appendChild(el("figcaption", {}, [b.deskripsi || b.alt]));
      } else {
        if (!ADMIN.zonaGambar(f, k, "[GAMBAR: " + b.deskripsi + "]")) f.appendChild(el("div", { "class": "tempat-gambar", role: "img", "aria-label": "Tempat gambar: " + b.alt }, ["[GAMBAR: " + b.deskripsi + "]"]));
        f.appendChild(el("figcaption", {}, ["Teks alternatif yang disarankan: \u201C" + b.alt + "\u201D"]));
      }
      ADMIN.kontrol(f, k);
      return f;
    },
    kartu: function (b) {
      var g = el("div", { "class": "kartu-grup" });
      b.item.forEach(function (k) {
        var kar = el("section", { "class": "kartu" });
        kar.appendChild(el("h3", {}, [k.judul]));
        if (k.ikon) kar.appendChild(el("p", { "class": "remah" }, ["[IKON: " + k.ikon + "]"]));
        var dl = el("dl");
        k.baris.forEach(function (r) {
          dl.appendChild(el("dt", {}, [r[0]]));
          var dd = el("dd");
          if (Array.isArray(r[1])) dd.appendChild(el("ul", { "class": "daftar" }, r[1].map(function (t) { return el("li", {}, [t]); })));
          else dd.appendChild(document.createTextNode(r[1]));
          dl.appendChild(dd);
        });
        kar.appendChild(dl);
        g.appendChild(kar);
      });
      return g;
    },
    kelompok: function (b) {
      var d = el("p", { "class": "kelompok" });
      d.appendChild(el("span", { "class": "kelompok-label", teks: "Kelompok pengguna terdampak:" }));
      b.item.forEach(function (k) { d.appendChild(el("span", { "class": "chip", teks: k })); });
      return d;
    },
    kode: function (b) {
      var pre = el("pre", { "class": "kode", tabindex: "0", "aria-label": b.label || "Contoh kode" });
      pre.appendChild(el("code", {}, [b.teks]));
      return pre;
    },
    contoh: function (b, ctx) {
      var g = el("div", { "class": "contoh" });
      [["benar", "✔ Benar"], ["salah", "✘ Kurang tepat"]].forEach(function (p) {
        if (!b[p[0]]) return;
        var d = el("div", { "class": "contoh-" + p[0] });
        d.appendChild(el("strong", { "class": "judul", teks: p[1] }));
        isiBlok(d, b[p[0]], ctx);
        g.appendChild(d);
      });
      return g;
    },
    rujukan: function (b) {
      var s = el("section", { "class": "rujukan" });
      s.appendChild(el("h2", {}, [b.judul || "Rujukan WCAG"]));
      s.appendChild(el("ul", { "class": "daftar" }, b.item.map(function (x) {
        return el("li", {}, [el("a", { href: x.url, rel: "noopener" }, [x.teks])]);
      })));
      return s;
    },
    kriteria: function (b, ctx) {
      var w = el("div", { "class": "kriteria-grup", role: "list" });
      b.item.forEach(function (k) {
        var id = "dtl-" + (++seq);
        var kar = el("article", { "class": "kartu-kriteria", role: "listitem" });
        var l1 = el("div", { "class": "lencana-baris" });
        l1.appendChild(el("span", { "class": "lencana prinsip p-" + k.p, teks: PRINSIP[k.p] }));
        if (k.pedoman) l1.appendChild(el("span", { "class": "lencana pedoman p-" + k.p, teks: k.pedoman }));
        kar.appendChild(l1);
        kar.appendChild(el("div", { "class": "lencana-baris" }, [
          el("span", { "class": "kotak-versi", teks: "WCAG " + k.versi + " | Level " + k.level })
        ]));
        kar.appendChild(el("h3", {}, [k.no + " " + k.judul]));
        kar.appendChild(el("p", { "class": "ringkas" }, [k.ringkas]));
        var kaki = el("div", { "class": "kartu-kaki" });
        var chips = el("div", { "class": "chips" });
        (k.kelompok || []).concat([k.jenis || "Konten"]).forEach(function (c) { chips.appendChild(el("span", { "class": "chip", teks: c })); });
        var btn = el("button", { type: "button", "class": "btn-detail", "aria-expanded": "false", "aria-controls": id });
        var tBtn = document.createTextNode("Lihat detail");
        btn.appendChild(tBtn);
        btn.appendChild(el("span", { "class": "sr-saja", teks: " untuk kriteria " + k.no + " " + k.judul }));
        var det = el("div", { id: id, "class": "detail", hidden: "" });
        isiBlok(det, k.detail || [], ctx);
        btn.addEventListener("click", function () {
          var buka = btn.getAttribute("aria-expanded") !== "true";
          btn.setAttribute("aria-expanded", String(buka));
          tBtn.nodeValue = buka ? "Tutup detail" : "Lihat detail";
          if (buka) det.removeAttribute("hidden"); else det.setAttribute("hidden", "");
          kar.classList.toggle("terbuka", buka);
        });
        kaki.appendChild(chips); kaki.appendChild(btn);
        kar.appendChild(kaki); kar.appendChild(det);
        w.appendChild(kar);
      });
      return w;
    },
    tab: function (b, ctx) {
      var w = el("section", { "class": "tab-grup" });
      if (b.judul) w.appendChild(el("h2", {}, [b.judul]));
      var list = el("div", { role: "tablist", "class": "tab-list", "aria-label": b.judul || "Pilihan alat" });
      var tabs = [], panels = [];
      b.tab.forEach(function (t, i) {
        var n = ++seq, tid = "tab-" + n, pid = "pnl-" + n;
        var btn = el("button", { type: "button", role: "tab", id: tid, "class": "tab", "aria-controls": pid, "aria-selected": i === 0 ? "true" : "false", tabindex: i === 0 ? "0" : "-1" }, [t.nama]);
        var pnl = el("div", { role: "tabpanel", id: pid, "class": "tab-panel", "aria-labelledby": tid, tabindex: "0" });
        if (i !== 0) pnl.setAttribute("hidden", "");
        isiBlok(pnl, t.blok, ctx);
        btn.addEventListener("click", function () { pilih(i, false); });
        tabs.push(btn); panels.push(pnl); list.appendChild(btn);
      });
      function pilih(i, fokus) {
        tabs.forEach(function (tb, j) {
          var aktif = j === i;
          tb.setAttribute("aria-selected", String(aktif));
          tb.setAttribute("tabindex", aktif ? "0" : "-1");
          if (aktif) panels[j].removeAttribute("hidden"); else panels[j].setAttribute("hidden", "");
        });
        if (fokus) tabs[i].focus();
      }
      list.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(document.activeElement);
        if (i < 0) return;
        var n = null;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") n = 0;
        else if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); pilih(n, true); }
      });
      w.appendChild(list);
      panels.forEach(function (p) { w.appendChild(p); });
      return w;
    },
    tabel: function (b) {
      var w = el("div", { "class": "gulir-tabel" });
      var t = el("table", { "class": "tabel" });
      t.appendChild(el("caption", {}, [b.judul]));
      var th = el("tr");
      b.kepala.forEach(function (h) { th.appendChild(el("th", { scope: "col" }, [h])); });
      t.appendChild(el("thead", {}, [th]));
      var tb = el("tbody");
      b.baris.forEach(function (r) {
        var tr = el("tr");
        r.forEach(function (c, i) { tr.appendChild(i === 0 ? el("th", { scope: "row" }, [c]) : el("td", {}, [c])); });
        tb.appendChild(tr);
      });
      t.appendChild(tb); w.appendChild(t); return w;
    },
    hub: function (b) {
      var m = H.menu.filter(function (x) { return x.id === b.id; })[0];
      return penyaji.rujukan({ judul: "Pilih subbab", item: ((m && m.anak) || []).map(function (a) { var p = H.halaman[a[0]]; return { teks: a[1] + (p && p.ringkas ? ": " + p.ringkas : ""), url: "#/" + a[0] }; }) });
    },
    html: function (b) { var d = el("div", { "class": "isi-html" }); d.appendChild(HB.bersih(b.html || "")); return d; },
    foto2: function (b) {
      if (!/^https?:/.test(b.url || "")) return el("span");
      var f = el("figure", { "class": "foto2 u-" + (b.ukuran || "sedang") + " p-" + (b.posisi || "tengah") });
      f.appendChild(el("img", { src: b.url, alt: b.dekoratif ? "" : (b.alt || ""), loading: "lazy" }));
      if (b.caption) f.appendChild(el("figcaption", {}, [b.caption]));
      return f;
    },
    yt: function (b) {
      if (!/^[\w-]{11}$/.test(b.id || "")) return el("span");
      var f = el("figure", { "class": "video-yt" }), r = el("div", { "class": "rasio" }), c = el("figcaption");
      r.appendChild(HB.ytEmbed(b.id, b.judul)); f.appendChild(r);
      if (b.judul) c.appendChild(el("strong", {}, [b.judul]));
      if (b.deskripsi) c.appendChild(el("p", {}, [b.deskripsi]));
      if (/^https?:/.test(b.transkrip || "")) c.appendChild(el("a", { href: b.transkrip, rel: "noopener" }, ["Transkrip atau caption video"]));
      f.appendChild(c); return f;
    },
    pintasan: function (b) {
      var IK = { doc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>', gambar: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>', video: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 10l6-3v10l-6-3"/>', audio: '<path d="M4 14v-4M8 17V7M12 20V4M16 17V7M20 14v-4"/>', pdf: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 14h6M9 17h4"/>', kuis: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5"/><circle cx="12" cy="17" r=".6"/>', periksa: '<path d="M4 7l2 2 3-3M4 17l2 2 3-3M12 8h8M12 18h8"/>', bantuan: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5"/><circle cx="12" cy="17" r=".6"/>' };
      var u = el("ul", { "class": "pintasan" });
      b.item.forEach(function (k) {
        var li = el("li"), x = el("a", { href: k.url, "class": "ubin" });
        var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "28"); s.setAttribute("height", "28"); s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "2"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
        s.innerHTML = IK[k.ikon] || IK.doc;
        x.appendChild(s); x.appendChild(el("strong", {}, [k.judul])); x.appendChild(el("span", {}, [k.ket])); li.appendChild(x); u.appendChild(li);
      });
      return u;
    },
    peran: function (b) {
      var g = el("div", { "class": "peran-grup" });
      b.item.forEach(function (r) {
        var d = el("dialog", { "class": "dlg", "aria-labelledby": "dp-" + r.kode }), t = el("button", { type: "button", "class": "ubin" });
        t.appendChild(el("strong", {}, [r.judul])); t.appendChild(el("span", {}, [r.ringkas]));
        t.addEventListener("click", function () { d.showModal(); });
        d.appendChild(el("h2", { id: "dp-" + r.kode }, [r.judul]));
        d.appendChild(el("p", {}, [r.peran]));
        d.appendChild(el("h3", {}, ["Tanggung jawab"]));
        d.appendChild(el("ul", { "class": "daftar" }, r.tanggung.map(function (x) { return el("li", {}, [x]); })));
        d.appendChild(el("h3", {}, ["Yang perlu dilakukan"]));
        d.appendChild(el("ol", { "class": "daftar" }, r.langkah.map(function (x) { return el("li", {}, [x]); })));
        var bt = el("button", { type: "button", "class": "btn-admin" }, ["Buka checklist untuk peran ini"]), tp = el("button", { type: "button", "class": "btn-batal" }, ["Tutup"]);
        bt.addEventListener("click", function () { CEKLIS.setPeran(r.filter); d.close(); location.hash = "#/ceklis"; });
        tp.addEventListener("click", function () { d.close(); });
        d.appendChild(bt); d.appendChild(tp); g.appendChild(t); g.appendChild(d);
      });
      return g;
    },
    aksi: function (b) {
      var ke = b.ke || b.id;
      function ck(t) { var x = el("a", { href: "#/ceklis", "class": "btn-aksi" }, [t]); x.addEventListener("click", function () { CEKLIS.target(ke); }); return x; }
      if (b.ringkas) return el("p", { "class": "aksi-atas" }, [ck("\u2190 Kembali ke checklist")]);
      var n = el("nav", { "class": "aksi", "aria-labelledby": "judul-aksi" });
      n.appendChild(el("h2", { id: "judul-aksi" }, ["Langkah berikutnya"]));
      n.appendChild(el("p", {}, ["Setelah membaca dan mengikuti langkah di halaman ini, lanjutkan pekerjaan Anda:"]));
      var u = el("ul", { "class": "aksi-daftar" }), li = el("li"); li.appendChild(ck("Kembali ke checklist dan isi butir terkait")); u.appendChild(li);
      if (b.id !== "pengujian") { li = el("li"); li.appendChild(el("a", { href: "#/pengujian", "class": "btn-aksi" }, ["Lanjutkan ke langkah pengujian"])); u.appendChild(li); }
      var sc = CEKLIS.scUntuk(b.id);
      if (sc.length) {
        li = el("li"); var d = el("details", { "class": "aksi-wcag" }); d.appendChild(el("summary", {}, ["Lihat kriteria WCAG terkait"]));
        var w = el("ul", { "class": "daftar" });
        sc.forEach(function (c) { var l = el("li"); l.appendChild(el("a", { href: HB.U(HB.SC[c][1]), rel: "noopener" }, ["WCAG " + c + " " + HB.SC[c][0]])); w.appendChild(l); });
        var l2 = el("li"); l2.appendChild(el("a", { href: "#/wcag-sederhana" }, ["Penjelasan sederhana semua kriteria (bahasa Indonesia)"])); w.appendChild(l2);
        d.appendChild(w); li.appendChild(d); u.appendChild(li);
      }
      n.appendChild(u);
      var bt = CEKLIS.butirUntuk(b.id);
      if (bt.length) { n.appendChild(el("h3", {}, ["Butir checklist terkait"])); n.appendChild(el("ul", { "class": "daftar" }, bt.map(function (t) { return el("li", {}, [t]); }))); }
      return n;
    }
  };

  function sumber(daftarSumber) {
    var s = el("section", { "class": "sumber", "aria-labelledby": "judul-sumber" });
    s.appendChild(el("h2", { id: "judul-sumber" }, ["Sumber dan rujukan"]));
    var ol = el("ol");
    daftarSumber.forEach(function (x) {
      var li = el("li");
      li.appendChild(el("span", { "class": "jenis" }, [x.jenis]));
      li.appendChild(el("a", { href: x.url, rel: "noopener" }, [x.judul]));
      if (x.ket) li.appendChild(document.createTextNode(" – " + x.ket));
      ol.appendChild(li);
    });
    s.appendChild(ol); return s;
  }

  /* ---------- Render halaman ---------- */
  function render(id) {
    var item = cari(id) || cari("beranda");
    id = item.id;
    var main = $("#konten");
    main.textContent = ""; ADMIN.reset();
    var data = H.halaman[id];

    if (item.induk) main.appendChild(el("p", { "class": "remah" }, ["Bab: " + item.induk.judul]));
    main.appendChild(el("h1", {}, [data && data.judulHalaman ? data.judulHalaman : item.judul]));
    if (data && ADMIN.segera(id, true)) main.appendChild(el("div", { "class": "catatan" }, [el("p", {}, ["Status: draf, belum divalidasi."])]));

    if (!data) {
      main.appendChild(el("div", { "class": "catatan" }, [
        el("strong", { "class": "judul", teks: "Halaman ini sedang disusun" }),
        el("p", {}, ["Isi halaman ini akan ditambahkan pada tahap berikutnya."])
      ]));
    } else {
      isiBlok(main, data.blok, item);
      if (data.sumber && data.sumber.length) main.appendChild(sumber(data.sumber));
    }

    var idx = datar.indexOf(item);
    var nav = el("nav", { "class": "pindah", "aria-label": "Pindah halaman" });
    nav.appendChild(idx > 0 ? el("a", { href: "#/" + datar[idx - 1].id, rel: "prev" }, ["← " + datar[idx - 1].judul]) : el("span"));
    if (idx < datar.length - 1) nav.appendChild(el("a", { href: "#/" + datar[idx + 1].id, rel: "next" }, [datar[idx + 1].judul + " →"]));
    if (idx >= 0) main.appendChild(nav);

    document.title = id === "ceklis" ? "Checklist Aksesibilitas Konten LMS" : item.judul + " – Buku Panduan Aksesibilitas Konten LMS";
    tandaiAktif(id);
    return main;
  }

  function dariHash() { var m = location.hash.match(/^#\/([\w-]+)/); return m ? m[1] : "beranda"; }
  var pertama = true;
  function arahkan() {
    var m = render(dariHash());
    $("#samping").classList.remove("terbuka");
    if (window.matchMedia("(max-width: 52rem)").matches) { $("#tombolMenu").setAttribute("aria-expanded", "false"); $("#tombolSb").setAttribute("aria-expanded", "false"); }
    if (!pertama) { window.scrollTo(0, 0); m.focus(); $("#pengumuman").textContent = "Membuka halaman " + document.title; }
    pertama = false;
  }

  (function (f) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", f); else f(); })(function () {
    bangunMenu();
    $("#modeHB").addEventListener("click", function () { location.hash = "#/" + terakhirHB; });
    $("#modeCK").addEventListener("click", function () { location.hash = "#/ceklis"; });
    ADMIN.mulai({ id: dariHash, ulang: function () { var y = window.scrollY; render(dariHash()); window.scrollTo(0, y); }, menu: H.menu, cari: cari });
    var tb = $("#tombolMenu"), ts = $("#tombolSb"), mobil = function () { return window.matchMedia("(max-width: 52rem)").matches; };
    function setSb(buka) { [tb, ts].forEach(function (b) { b.setAttribute("aria-expanded", String(buka)); }); ts.setAttribute("aria-label", buka ? "Sembunyikan bilah sisi" : "Tampilkan bilah sisi"); }
    var tutup = false; try { tutup = localStorage.getItem("hb-sb") === "0"; } catch (e) {}
    if (!mobil()) { document.body.classList.toggle("sb-tutup", tutup); setSb(!tutup); } else setSb(false);
    function ganti() {
      var buka = ts.getAttribute("aria-expanded") !== "true";
      if (mobil()) $("#samping").classList.toggle("terbuka", buka);
      else { document.body.classList.toggle("sb-tutup", !buka); try { localStorage.setItem("hb-sb", buka ? "1" : "0"); } catch (e) {} }
      setSb(buka);
    }
    tb.addEventListener("click", ganti); ts.addEventListener("click", ganti);
    window.addEventListener("hashchange", arahkan);
    arahkan();
  });
})();
