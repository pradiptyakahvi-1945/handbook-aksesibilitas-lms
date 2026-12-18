/* Mode admin (id & kata sandi: admin). Data disimpan di localStorage peramban ini saja, bukan di server. */
window.ADMIN = (function () {
  "use strict";
  function kontak0() { return [{ nama: "DTI UB", peran: "Pengelola BRONE UB dan dukungan teknis LMS", email: "", telepon: "", jam: "" }, { nama: "PLD UB (Layanan Disabilitas)", peran: "Pendampingan aksesibilitas dan akomodasi layak", email: "", telepon: "", jam: "" }, { nama: "Admin Handbook", peran: "Pengelola konten buku panduan ini", email: "", telepon: "", jam: "" }]; }
  var KEY = "hb-admin", SES = "hb-masuk", MAKS = 500 * 1024, n = 0, A = null;
  var S = { halaman: {}, judul: {}, baru: [], hapus: [], gambar: {}, logo: "", segera: {}, foto: {}, kontak: kontak0() };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  function simpan() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { alert("Penyimpanan peramban penuh. Ekspor data, lalu hapus gambar yang tidak perlu."); return false; } }
  function admin() { return !!(window.EDITOR && window.EDITOR.aktif()); }
  function $(s) { return document.querySelector(s); }
  function buat(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function segera(id, siap) { return S.segera[id] !== undefined ? S.segera[id] : !siap; }
  function terapkan(H) {
    H.menu = H.menu.filter(function (b) { return S.hapus.indexOf(b.id) < 0; });
    H.menu.forEach(function (b) { if (b.anak) b.anak = b.anak.filter(function (a) { return S.hapus.indexOf(a[0]) < 0; }); });
    S.baru.forEach(function (x) {
      if (S.hapus.indexOf(x.id) > -1) return;
      var b = x.induk && H.menu.filter(function (m) { return m.id === x.induk; })[0];
      if (b) (b.anak = b.anak || []).push([x.id, x.judul]); else H.menu.push({ id: x.id, judul: x.judul });
      H.siap[x.id] = true;
    });
    H.menu.forEach(function (b) {
      if (S.judul[b.id]) b.judul = S.judul[b.id];
      (b.anak || []).forEach(function (a) { if (S.judul[a[0]]) a[1] = S.judul[a[0]]; });
    });
    Object.keys(S.halaman).forEach(function (id) { H.halaman[id] = Object.assign({}, H.halaman[id], S.halaman[id]); H.siap[id] = true; });
  }

  /* ---- blok <-> teks ---- */
  function keTeks(bl) {
    return bl.map(function (b) {
      if (b.t === "h2" && !b.id) return "## " + b.teks;
      if (b.t === "h3") return "### " + b.teks;
      if (b.t === "p") return b.teks;
      if (b.t === "ul") return b.item.map(function (x) { return "- " + x; }).join("\n");
      if (b.t === "ol") return b.item.map(function (x, i) { return (i + 1) + ". " + x; }).join("\n");
      if (b.t === "catatan" && b.judul && [].concat(b.teks).length === 1) return "> " + b.judul + " | " + b.teks;
      if (b.t === "foto") return "!foto " + b.ref + " | " + b.alt;
      if (b.t === "gambar") return "!gambar " + b.alt + " | " + b.deskripsi;
      return "@@ " + JSON.stringify(b);
    }).join("\n\n");
  }
  function dariTeks(t) {
    var o = [], cur = null;
    t.split("\n").forEach(function (l) {
      l = l.trim(); var m;
      if (!l) { cur = null; return; }
      if (l.indexOf("@@ ") === 0) { o.push(JSON.parse(l.slice(3))); cur = null; }
      else if ((m = l.match(/^(###|##) (.*)/))) { o.push({ t: m[1] === "##" ? "h2" : "h3", teks: m[2] }); cur = null; }
      else if ((m = l.match(/^> (.*?) \| (.*)/))) { o.push({ t: "catatan", judul: m[1], teks: [m[2]] }); cur = null; }
      else if ((m = l.match(/^!foto (\S+) \| (.*)/))) { o.push({ t: "foto", ref: m[1], alt: m[2] }); cur = null; }
      else if ((m = l.match(/^!gambar (.*?) \| (.*)/))) { o.push({ t: "gambar", alt: m[1], deskripsi: m[2] }); cur = null; }
      else if ((m = l.match(/^(-|\d+\.) (.*)/))) { var k = m[1] === "-" ? "ul" : "ol"; if (!cur || cur.t !== k) { cur = { t: k, item: [] }; o.push(cur); } cur.item.push(m[2]); }
      else if (cur && cur.t === "p") cur.teks += " " + l;
      else { cur = { t: "p", teks: l }; o.push(cur); }
    });
    return o;
  }

  /* ---- dialog dan zona seret-lepas ---- */
  function dialog(judul, isi, aksi) {
    var d = buat("dialog", "dlg", "<form method=\"dialog\"><h2>" + judul + "</h2><div class=\"dlg-isi\"></div><div class=\"dlg-aksi\"></div></form>");
    d.querySelector(".dlg-isi").appendChild(isi);
    var w = d.querySelector(".dlg-aksi");
    aksi.forEach(function (a) {
      var b = buat("button", "btn-detail", a[0]); b.type = "button";
      b.addEventListener("click", function () { if (a[1]() !== false) d.close(); });
      w.appendChild(b);
    });
    var x = buat("button", "btn-batal", "Batal"); x.type = "button"; x.addEventListener("click", function () { d.close(); }); w.appendChild(x);
    d.addEventListener("close", function () { d.remove(); });
    d.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); });
    document.body.appendChild(d); d.showModal(); return d;
  }
  function zona(onData, judul) {
    var l = buat("label", "zona", "<span>Seret gambar ke sini atau klik untuk memilih (PNG, JPG, WebP, GIF; maks. 500 KB)</span><input type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/gif\" class=\"sr-saja\"><span class=\"zona-pesan\" role=\"alert\"></span>");
    if (judul) { var st = buat("strong"); st.textContent = judul; l.querySelector("span").prepend(st, buat("br")); }
    var inp = l.querySelector("input"), ps = l.querySelector(".zona-pesan");
    function ambil(f) {
      ps.textContent = "";
      if (!f) return;
      if (!/^image\/(png|jpeg|webp|gif)$/.test(f.type)) { ps.textContent = "Format tidak didukung."; return; }
      if (f.size > MAKS) { ps.textContent = "Ukuran " + Math.round(f.size / 1024) + " KB melebihi batas 500 KB."; return; }
      var r = new FileReader(); r.onload = function () { onData(r.result); }; r.readAsDataURL(f);
    }
    inp.addEventListener("change", function () { ambil(inp.files[0]); });
    ["dragenter", "dragover"].forEach(function (ev) { l.addEventListener(ev, function (e) { e.preventDefault(); l.classList.add("seret"); }); });
    ["dragleave", "drop"].forEach(function (ev) { l.addEventListener(ev, function (e) { e.preventDefault(); l.classList.remove("seret"); }); });
    l.addEventListener("drop", function (e) { ambil(e.dataTransfer.files[0]); });
    return l;
  }

  /* ---- gambar halaman ---- */
  function kunci(id) { return id + "#" + (n++); }
  function reset() { n = 0; }
  function gambarTersimpan(k) { return S.gambar[k] || null; }
  function kontrol(f, k) {
    if (!admin()) return;
    if (S.gambar[k]) {
      var b = buat("button", "btn-batal", "Hapus gambar ini"); b.type = "button";
      b.addEventListener("click", function () { delete S.gambar[k]; simpan(); A.ulang(); });
      f.appendChild(b);
    }
  }

  function zonaGambar(f, k, t) { return false; if (!admin() || S.gambar[k]) return false; f.appendChild(zona(function (d) { S.gambar[k] = d; if (simpan()) A.ulang(); }, t)); return true; }

  /* ---- CRUD halaman ---- */
  function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "halaman"; }
  function muatUlang(hash) { if (hash) location.hash = hash; location.reload(); }
  function ubah() {
    var id = A.id(), it = A.cari(id), data = window.HANDBOOK.halaman[id] || { blok: [] };
    var w = buat("div", "", "<label>Judul halaman<input type=\"text\" class=\"fld\" id=\"adJudul\"></label><label>Isi halaman<textarea class=\"fld\" id=\"adIsi\" rows=\"16\" spellcheck=\"false\"></textarea></label><fieldset class=\"kontak-baris\"><legend>Tambah gambar (maks. 500 KB)</legend><label>Teks alternatif gambar<input type=\"text\" class=\"fld\" id=\"adAlt\"></label><div id=\"adZona\"></div></fieldset><details><summary>Panduan penulisan</summary><p><code>## Judul bagian</code>, <code>### Subjudul</code>, <code>- butir</code>, <code>1. butir bernomor</code>, <code>&gt; Judul catatan | isi catatan</code>, <code>!gambar teks alternatif | deskripsi</code> (menghasilkan kotak unggah gambar). Pisahkan paragraf dengan baris kosong. Blok kompleks (tabel, kartu kriteria, tab) tampil sebagai baris <code>@@ {JSON}</code>; ubah isinya dengan hati-hati.</p></details>");
    w.querySelector("#adJudul").value = data.judulHalaman || it.judul;
    w.querySelector("#adIsi").value = keTeks(data.blok || []);
    w.querySelector("#adZona").appendChild(zona(function (d) {
      var alt = w.querySelector("#adAlt").value.trim(); if (!alt) { alert("Isi teks alternatif gambar dahulu, lalu unggah ulang."); return; }
      var ref = "img-" + Date.now().toString(36); S.foto[ref] = d;
      var ta = w.querySelector("#adIsi"); ta.value = ta.value.replace(/\s*$/, "") + "\n\n!foto " + ref + " | " + alt + "\n"; w.querySelector("#adAlt").value = "";
    }));
    dialog("Edit halaman", w, [["Simpan", function () {
      var bl; try { bl = dariTeks(w.querySelector("#adIsi").value); } catch (e) { alert("Baris @@ berisi JSON yang tidak valid: " + e.message); return false; }
      var j = w.querySelector("#adJudul").value.trim() || it.judul;
      S.halaman[id] = { blok: bl, judulHalaman: "" }; S.judul[id] = j;
      if (simpan()) muatUlang();
    }]]);
  }
  function tambah() {
    var opsi = "<option value=\"\">Bab baru (tingkat atas)</option>" + A.menu.map(function (b) { return "<option value=\"" + b.id + "\">Di bawah: " + b.judul + "</option>"; }).join("");
    var w = buat("div", "", "<label>Judul halaman<input type=\"text\" class=\"fld\" id=\"adJ\"></label><label>Letak<select class=\"fld\" id=\"adI\">" + opsi + "</select></label>");
    dialog("Tambah halaman", w, [["Buat", function () {
      var j = w.querySelector("#adJ").value.trim(); if (!j) { alert("Judul wajib diisi."); return false; }
      var id = slug(j) + "-" + Date.now().toString(36).slice(-4);
      S.baru.push({ id: id, judul: j, induk: w.querySelector("#adI").value || null });
      S.halaman[id] = { blok: [{ t: "p", teks: "Tulis isi halaman di sini." }] };
      if (simpan()) muatUlang("#/" + id);
    }]]);
  }
  function hapus() {
    var id = A.id(); if (id === "beranda") { alert("Beranda tidak dapat dihapus."); return; }
    if (!confirm("Hapus halaman \"" + A.cari(id).judul + "\" beserta subhalamannya?")) return;
    S.hapus.push(id); delete S.halaman[id]; if (simpan()) muatUlang("#/beranda");
  }
  function logo() {
    var w = buat("div", "", "<p>Logo tampil di bilah atas. Tambahkan teks alternatif lewat nama merek di sebelahnya; logo diberi alt kosong karena sudah ada teks.</p>");
    var d; w.appendChild(zona(function (u) { S.logo = u; if (simpan()) { pasangLogo(); d.close(); } }));
    d = dialog("Logo situs", w, [["Hapus logo", function () { S.logo = ""; simpan(); pasangLogo(); }]]);
  }
  function pasangLogo() { var i = $("#logoMerek"); if (S.logo) { i.src = S.logo; i.hidden = false; } else i.hidden = true; }
  function ekspor() {
    var a = buat("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = "handbook-data.json"; a.click();
  }
  function impor() {
    var w = buat("div", "", "<label>Berkas JSON hasil ekspor<input type=\"file\" accept=\"application/json\" class=\"fld\"></label>");
    dialog("Impor data", w, [["Impor", function () {
      var f = w.querySelector("input").files[0]; if (!f) return false;
      var r = new FileReader(); r.onload = function () { try { S = Object.assign({ halaman: {}, judul: {}, baru: [], hapus: [], gambar: {}, logo: "", segera: {}, foto: {}, kontak: kontak0() }, JSON.parse(r.result)); if (simpan()) muatUlang(); } catch (e) { alert("Berkas tidak valid."); } }; r.readAsText(f);
    }]]);
  }
  function setel() { if (confirm("Hapus semua perubahan admin (halaman, gambar, logo)?")) { try { localStorage.removeItem(KEY); } catch (e) {} muatUlang(); } }

  function ubahKontak() {
    var w = buat("div");
    function baris(c) {
      var d = buat("fieldset", "kontak-baris", "<legend>Kontak</legend><label>Nama unit<input class=\"fld\" data-f=\"nama\"></label><label>Peran<input class=\"fld\" data-f=\"peran\"></label><label>Email<input class=\"fld\" data-f=\"email\" type=\"email\"></label><label>Telepon<input class=\"fld\" data-f=\"telepon\"></label><label>Jam layanan<input class=\"fld\" data-f=\"jam\"></label>");
      d.querySelectorAll("input").forEach(function (i) { i.value = c[i.getAttribute("data-f")] || ""; });
      w.appendChild(d);
    }
    S.kontak.forEach(baris);
    var t = buat("button", "btn-admin", "Tambah kontak"); t.type = "button"; t.addEventListener("click", function () { baris({}); }); w.appendChild(t);
    dialog("Edit kontak", w, [["Simpan", function () {
      S.kontak = [].map.call(w.querySelectorAll("fieldset"), function (d) { var o = {}; d.querySelectorAll("input").forEach(function (i) { o[i.getAttribute("data-f")] = i.value.trim(); }); return o; }).filter(function (o) { return o.nama; });
      if (simpan()) A.ulang();
    }]]);
  }

  function riwayat() {
    var h = []; try { h = JSON.parse(localStorage.getItem("hb-riwayat") || "[]"); } catch (e) {}
    var w = buat("div", "gulir-tabel", "<p>Riwayat hanya berisi isian dari peramban ini. Mengumpulkan data dari banyak pengguna memerlukan server, misalnya Google Apps Script dengan Spreadsheet.</p>");
    var t = buat("table", "tabel", "<caption>Riwayat pengisian checklist</caption><thead><tr><th scope=\"col\">Waktu</th><th scope=\"col\">Mata kuliah</th><th scope=\"col\">Instansi</th><th scope=\"col\">Fakultas</th><th scope=\"col\">Prodi</th><th scope=\"col\">LMS</th><th scope=\"col\">Kemajuan</th></tr></thead>"), tb = buat("tbody");
    h.slice().reverse().forEach(function (r) { var tr = buat("tr"); [new Date(r.waktu).toLocaleString("id-ID"), r.mk, r.instansi, r.fakultas, r.prodi, r.lms, r.persen + "%"].forEach(function (v) { var td = buat("td"); td.textContent = v == null ? "" : v; tr.appendChild(td); }); tb.appendChild(tr); });
    if (!h.length) tb.innerHTML = "<tr><td colspan=\"7\">Belum ada riwayat.</td></tr>";
    t.appendChild(tb); w.appendChild(t);
    dialog("Riwayat checklist", w, [["Unduh CSV", function () {
      var c = "waktu,mata_kuliah,instansi,fakultas,prodi,lms,kemajuan\n" + h.map(function (r) { return [r.waktu, r.mk, r.instansi, r.fakultas, r.prodi, r.lms, r.persen].map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
      var a = buat("a"); a.href = URL.createObjectURL(new Blob([c], { type: "text/csv" })); a.download = "riwayat-checklist.csv"; a.click(); return false;
    }], ["Hapus semua", function () { if (confirm("Hapus seluruh riwayat?")) { try { localStorage.removeItem("hb-riwayat"); } catch (e) {} } }]]);
  }

  /* ---- masuk/keluar & bilah ---- */
  function bilah() {
    var b = $("#bilahAdmin"), tm = $("#tombolMasuk");
    b.textContent = ""; b.hidden = !admin(); tm.textContent = admin() ? "Keluar admin" : "Masuk admin";
    if (!admin()) return;
    b.appendChild(buat("strong", "", "Mode admin")); b.appendChild(buat("span", "chip", EDITOR.status()));
    var id0 = A.id();
    if (false) {
      var l = buat("label", "cek-segera", "<input type=\"checkbox\"> Tandai \u201Csegera\u201D (belum valid)"), c = l.querySelector("input");
      c.checked = segera(id0, !!window.HANDBOOK.halaman[id0]);
      c.addEventListener("change", function () { S.segera[id0] = c.checked; if (simpan()) muatUlang(); });
      b.appendChild(l);
    }
    [["Edit halaman ini", function () { EDITOR.edit(A.id()); }], ["Kelola halaman dan menu", EDITOR.kelola], ["Cadangan dan koneksi", EDITOR.cadangan], ["Petunjuk admin", EDITOR.petunjuk], ["Hasil pemeriksaan", EDITOR.hasil], ["Kriteria checklist", EDITOR.kriteria], ["Edit kontak", EDITOR.kontak], ["Logo", logo], ["Keluar admin", function () { EDITOR.keluar(); bilah(); A.ulang(); }]].forEach(function (x) {
      var t = buat("button", "btn-admin", x[0]); t.type = "button"; t.addEventListener("click", x[1]); b.appendChild(t);
    });
  }
  function masuk() {
    var w = buat("div", "", "<label>ID<input type=\"text\" class=\"fld\" id=\"adU\" autocomplete=\"username\"></label><label>Kata sandi<input type=\"password\" class=\"fld\" id=\"adP\" autocomplete=\"current-password\"></label><label class=\"cek-segera\"><input type=\"checkbox\" id=\"adR\"> Ingat saya di peramban ini</label><p class=\"zona-pesan\" id=\"adE\" role=\"alert\"></p>");
    dialog("Masuk admin", w, [["Masuk", function () {
      if (w.querySelector("#adU").value === "admin" && w.querySelector("#adP").value === "admin") { try { (w.querySelector("#adR").checked ? localStorage : sessionStorage).setItem(SES, "1"); } catch (e) {} bilah(); A.ulang(); return true; }
      w.querySelector("#adE").textContent = "ID atau kata sandi salah."; return false;
    }]]);
  }
  function mulai(a) {
    A = a; EDITOR.hubung({ ulang: a.ulang }); pasangLogo(); bilah(); window.addEventListener("hashchange", bilah);
    $("#tombolMasuk").addEventListener("click", function () {
      if (admin()) { EDITOR.keluar(); bilah(); A.ulang(); } else EDITOR.masuk(function () { bilah(); A.ulang(); });
    });
  }
  return { segera: segera, terapkan: terapkan, mulai: mulai, kunci: kunci, reset: reset, gambarTersimpan: gambarTersimpan, kontrol: kontrol, zonaGambar: zonaGambar, foto: function (r) { return S.foto[r] || null; }, kontak: function () { var k = window.HANDBOOK.kontak; return (k && k.length) ? k : kontak0(); } };
})();
