/* v9.2: penyimpanan online (Supabase REST), pembersih HTML, dan editor visual berbasis blok. */
(function () {
  "use strict";
  var H = window.HANDBOOK, B = window.HB, C = window.HB_CFG || {}, E = null, ULANG = null, SES = "hb-sesi";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function h(t, a, k) {
    var e = document.createElement(t); a = a || {};
    Object.keys(a).forEach(function (n) { if (n === "teks") e.textContent = a[n]; else if (a[n] !== false && a[n] != null) e.setAttribute(n, a[n] === true ? "" : a[n]); });
    (k || []).forEach(function (c) { e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return e;
  }
  function klon(x) { return JSON.parse(JSON.stringify(x)); }
  function slug(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "halaman"; }

  /* ---------- Penyimpanan ---------- */
  var DB = {
    ada: function () { return !!(C.url && C.anonKey); },
    api: function (path, o) {
      o = o || {}; var ac = new AbortController(), t = setTimeout(function () { ac.abort(); }, o.timeout || 20000);
      var hd = Object.assign({ apikey: C.anonKey }, (o.token || /^eyJ/.test(C.anonKey)) ? { Authorization: "Bearer " + (o.token || C.anonKey) } : {}, o.headers || {});
      return fetch(C.url.replace(/\/$/, "") + path, { method: o.method || "GET", headers: hd, body: o.body, signal: ac.signal }).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
    },
    bacaSemua: function () { return DB.api("/rest/v1/konten?id=in.(handbook,ceklis)&select=id,data,updated_at", { timeout: 6000 }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); },
    baca: function () { return DB.bacaSemua().then(function (a) { return a.filter(function (x) { return x.id === "handbook"; })[0] || null; }); },
    admGet: function (path) { return DB.token().then(function (t) { return DB.api(path, { token: t }); }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); },
    simpanHasil: function (p) { return DB.api("/rest/v1/hasil", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(p) }).then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error("HTTP " + r.status + " " + x.slice(0, 100)); }); }); },
    ambilHasil: function (kode) { return DB.api("/rest/v1/rpc/ambil_hasil", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kode: kode }) }).then(function (r) { if (!r.ok) throw new Error("Kode hasil tidak valid."); return r.json(); }).then(function (j) { if (!j) throw new Error("Hasil dengan kode itu tidak ditemukan."); return j; }); },
    daftarHasil: function () { return DB.admGet("/rest/v1/hasil?select=id,created_at,info,ringkas&order=created_at.desc&limit=200"); },
    detailHasil: function (id) { return DB.admGet("/rest/v1/hasil?id=eq." + encodeURIComponent(id) + "&select=*").then(function (a) { return a[0]; }); },
    hapusHasil: function (id) { return DB.token().then(function (t) { return DB.api("/rest/v1/hasil?id=eq." + encodeURIComponent(id), { method: "DELETE", token: t }); }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); }); },
    daftarCadangan: function () { return DB.admGet("/rest/v1/konten?id=like.cadangan-*&select=id,updated_at&order=id.desc&limit=30"); },
    bacaCadangan: function (id) { return DB.admGet("/rest/v1/konten?id=eq." + encodeURIComponent(id) + "&select=data").then(function (a) { return a[0] && a[0].data; }); },
    sesi: function () { try { return JSON.parse(sessionStorage.getItem(SES) || "null"); } catch (e) { return null; } },
    aktif: function () { return !!DB.sesi(); },
    simpanSesi: function (r) {
      if (!r.ok) throw new Error("Username atau password salah.");
      return r.json().then(function (j) { sessionStorage.setItem(SES, JSON.stringify({ a: j.access_token, r: j.refresh_token, e: Date.now() + (j.expires_in - 60) * 1000 })); });
    },
    masuk: function (u, p) {
      if (String(u).trim().toLowerCase() !== "admin") return Promise.reject(new Error("Username atau password salah."));
      return DB.api("/auth/v1/token?grant_type=password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: C.adminEmail, password: p + (C.sandiTambahan || "") }) }).then(DB.simpanSesi);
    },
    token: function () {
      var s = DB.sesi(); if (!s) return Promise.reject(new Error("Sesi admin berakhir. Masuk lagi."));
      if (Date.now() < s.e) return Promise.resolve(s.a);
      return DB.api("/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: s.r }) }).then(DB.simpanSesi).then(DB.token, function () { sessionStorage.removeItem(SES); throw new Error("Sesi admin berakhir. Masuk lagi."); });
    },
    tulisId: function (id, data) {
      return DB.token().then(function (t) { return DB.api("/rest/v1/konten?on_conflict=id", { method: "POST", token: t, headers: { "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify([{ id: id, data: data, updated_at: new Date().toISOString() }]) }); })
        .then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error("Gagal menyimpan (HTTP " + r.status + "). " + x.slice(0, 120)); }); });
    },
    tulis: function (doc) { return DB.tulisId("handbook", doc); },
    unggah: function (blob, nama) {
      return DB.token().then(function (t) { return DB.api("/storage/v1/object/gambar/" + encodeURIComponent(nama), { method: "POST", token: t, headers: { "Content-Type": blob.type || "application/octet-stream", "x-upsert": "false" }, body: blob }); })
        .then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error("Unggah gagal (HTTP " + r.status + "). " + x.slice(0, 100)); }); return C.url.replace(/\/$/, "") + "/storage/v1/object/public/gambar/" + encodeURIComponent(nama); });
    },
    hapusObj: function (nama) { return DB.token().then(function (t) { return DB.api("/storage/v1/object/gambar/" + encodeURIComponent(nama), { method: "DELETE", token: t }); }); }
  };
  window.DB = DB;

  /* ---------- Pembersih HTML dan YouTube ---------- */
  var OK = { P: 1, H2: 1, H3: 1, H4: 1, STRONG: 1, B: 1, EM: 1, I: 1, U: 1, UL: 1, OL: 1, LI: 1, A: 1, BLOCKQUOTE: 1, TABLE: 1, CAPTION: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, DIV: 1, BR: 1 };
  var BUANG = { SCRIPT: 1, STYLE: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, SVG: 1, TEMPLATE: 1 };
  var KELAS = { "catatan": 1, "catatan kotak-info": 1, "catatan kotak-peringatan": 1 };
  function bersih(html) {
    var src = new DOMParser().parseFromString("<body>" + html, "text/html").body, f = document.createDocumentFragment();
    (function w(s, d) {
      [].forEach.call(s.childNodes, function (n) {
        if (n.nodeType === 3) { d.appendChild(document.createTextNode(n.nodeValue)); return; }
        if (n.nodeType !== 1 || BUANG[n.tagName]) return;
        if (!OK[n.tagName]) { w(n, d); return; }
        var t = n.tagName.toLowerCase(), c = document.createElement(t);
        if (t === "a") { var u = n.getAttribute("href") || ""; if (/^(https?:|mailto:|#\/)/i.test(u)) { c.setAttribute("href", u); if (/^https?:/i.test(u)) c.setAttribute("rel", "noopener"); } }
        if (t === "div") { var k = (n.getAttribute("class") || "").trim(); if (KELAS[k]) { c.className = k; c.setAttribute("role", "note"); } }
        if ((t === "th" || t === "td") && /^(col|row)$/.test(n.getAttribute("scope") || "")) c.setAttribute("scope", n.getAttribute("scope"));
        w(n, c);
        if (t === "table") { var g = document.createElement("div"), cp = c.querySelector("caption"); g.className = "tabel-gulir"; g.tabIndex = 0; g.setAttribute("role", "region"); g.setAttribute("aria-label", cp ? cp.textContent : "Tabel"); g.appendChild(c); d.appendChild(g); } else d.appendChild(c);
      });
    })(src, f); return f;
  }
  function serial(html) { var d = document.createElement("div"); d.appendChild(bersih(html)); return d.innerHTML; }
  B.bersih = bersih;
  function ytId(u) { u = (u || "").trim(); var m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(u) ? u : null); }
  function ytEmbed(id, judul) { return h("iframe", { src: "https://www.youtube-nocookie.com/embed/" + id, title: "Video: " + (judul || "YouTube"), allow: "encrypted-media; picture-in-picture", allowfullscreen: true, loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin" }); }
  B.ytEmbed = ytEmbed;

  /* ---------- UI dasar ---------- */
  var tt = null;
  function toast(m, gagal) {
    var t = document.getElementById("toast"); if (!t) { t = h("div", { id: "toast", "class": "toast", role: "status", "aria-live": "polite" }); document.body.appendChild(t); }
    t.textContent = m; t.className = "toast" + (gagal ? " gagal" : ""); t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, gagal ? 9000 : 4000);
  }
  function dlg(judul, isi, tombol, lebar) {
    var d = h("dialog", { "class": "dlg dlg-editor", "aria-labelledby": "dlg-j" }), bt = h("div", { "class": "dlg-aksi" });
    d.appendChild(h("h2", { id: "dlg-j", teks: judul })); d.appendChild(isi);
    (tombol || []).concat([["Tutup", null]]).forEach(function (x, i, a) {
      var b = h("button", { type: "button", "class": i === a.length - 1 ? "btn-batal" : "btn-admin", teks: x[0] });
      b.addEventListener("click", function () { if (!x[1] || x[1](d) !== false) d.close(); }); bt.appendChild(b);
    });
    d.appendChild(bt); d.addEventListener("close", function () { d.remove(); }); document.body.appendChild(d); d.showModal(); return d;
  }
  function lbl(teks, input, id) { input.id = id; var w = h("div", { "class": "ed-fld" }); w.appendChild(h("label", { "for": id, teks: teks })); w.appendChild(input); return w; }

  /* ---------- Masuk, keluar, status ---------- */
  function masuk(sesudah) {
    var f = h("div"), u = h("input", { type: "text", "class": "fld", autocomplete: "username" }), p = h("input", { type: "password", "class": "fld", autocomplete: "current-password" }), er = h("p", { role: "alert", "class": "galat" });
    f.appendChild(lbl("Username", u, "lg-u")); f.appendChild(lbl("Kata sandi", p, "lg-p")); f.appendChild(er);
    if (!DB.ada()) er.textContent = "Penyimpanan online belum dikonfigurasi (js/config.js). Lihat PANDUAN-SETUP.md.";
    var d = dlg("Masuk admin", f, [["Masuk", function (dd) {
      er.textContent = "Memeriksa…"; DB.masuk(u.value, p.value).then(function () { dd.close(); toast("Berhasil masuk sebagai admin."); if (sesudah) sesudah(); if (window.HB_STATUS === "kosong") tawarImpor(); }, function (e) { er.textContent = e.message === "Failed to fetch" ? "Tidak dapat terhubung ke penyimpanan online." : e.message; }); return false;
    }]]);
    p.addEventListener("keydown", function (e) { if (e.key === "Enter") d.querySelector(".btn-admin").click(); });
  }
  function keluar() { sessionStorage.removeItem(SES); if (E) selesai(); }
  function status() { return { online: "Konten: online", kosong: "Konten online: kosong", luring: "Konten: bawaan (gagal terhubung)", "tanpa-konfigurasi": "Konten: bawaan (belum dikonfigurasi)" }[window.HB_STATUS] || "Konten: bawaan"; }
  function tawarImpor() { dlg("Penyimpanan online masih kosong", h("p", { teks: "Impor konten awal v9.2 ke penyimpanan online agar dapat diedit dan tersedia di semua perangkat." }), [["Impor sekarang", function () { impor(); return false; }]]); }

  /* ---------- Simpan seluruh dokumen ---------- */
  function dokumen() { return { versi: "9.2.2", diubah: new Date().toISOString(), menu: H.menu, halaman: H.halaman, kontak: H.kontak || null }; }
  function simpanDoc(muatUlang) {
    if (!DB.ada()) { toast("Belum terhubung ke penyimpanan online (js/config.js).", true); return Promise.reject(); }
    toast("Menyimpan…"); var d = dokumen();
    return DB.tulis(d).then(function () {
      DB.tulisId("cadangan-" + new Date().toISOString().slice(0, 10), d).catch(function () { });
      window.HB_STATUS = "online"; toast("Tersimpan di penyimpanan online. " + new Date().toLocaleTimeString("id-ID"));
      if (muatUlang) { sessionStorage.setItem("hb-toast", "Perubahan tersimpan."); location.reload(); }
    }, function (e) { toast(e && e.message ? e.message : "Gagal menyimpan.", true); throw e; });
  }
  function impor() {
    var b = JSON.parse(window.HB_BAWAAN); H.menu = b.menu; H.halaman = b.halaman; return simpanDoc(true);
  }

  /* ---------- Editor halaman ---------- */
  function keHtml(b) {
    var t = b.t;
    if (/^h[234]$/.test(t)) return "<" + t + ">" + esc(b.teks) + "</" + t + ">";
    if (t === "p") return "<p>" + esc(b.teks) + "</p>";
    if (t === "ul" || t === "ol") return "<" + t + ">" + b.item.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + t + ">";
    if (t === "catatan") return '<div class="catatan"><strong>' + esc(b.judul || "Catatan") + "</strong>" + [].concat(b.teks || []).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "</div>";
    if (t === "tabel" && b.kepala && b.baris) return "<table>" + (b.judul ? "<caption>" + esc(b.judul) + "</caption>" : "") + "<thead><tr>" + b.kepala.map(function (x) { return '<th scope="col">' + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" + b.baris.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
    return null;
  }
  function konversi(bl) {
    var o = [];
    bl.forEach(function (b) { var x = keHtml(b); if (x === null) { o.push(b); return; } var l = o[o.length - 1]; if (l && l.t === "html") l.html += x; else o.push({ t: "html", html: x }); });
    return o;
  }
  function edit(id) {
    if (id === "ceklis") { toast("Kriteria checklist diatur pada Tahap 2.", true); return; }
    if (E) selesai();
    var asli = H.halaman[id], j = (H.menu.concat([].concat.apply([], H.menu.map(function (m) { return (m.anak || []).map(function (a) { return { id: a[0], judul: a[1] }; }); })))).filter(function (m) { return m.id === id; })[0];
    E = { id: id, asli: asli, kerja: asli ? klon(asli) : { blok: [] }, dirty: false, menuJudul: j ? j.judul : id };
    E.kerja.blok = konversi(E.kerja.blok); E.hash = location.hash; tampil();
  }
  function selesai() { if (E) { if (E.asli) H.halaman[E.id] = E.asli; else delete H.halaman[E.id]; } E = null; }
  function kotor() { E.dirty = true; var c = document.getElementById("ed-status"); if (c) { c.textContent = "Belum disimpan"; c.className = "chip ed-belum"; } }
  var UID = 0; function uid() { return "f" + (++UID); }
  var NAMA = { html: "Teks", foto2: "Gambar", yt: "Video YouTube", kriteria: "Kartu kriteria WCAG", tab: "Tab per alat", kartu: "Kartu panduan", rujukan: "Daftar rujukan", kelompok: "Kelompok terdampak", contoh: "Contoh benar dan salah", kode: "Contoh kode", gambar: "Gambar (tempat ilustrasi)", pintasan: "Pintasan aktivitas", peran: "Pilihan peran", aksi: "Langkah berikutnya", hub: "Daftar subbab otomatis", kontak: "Daftar kontak", ceklis: "Checklist" };
  var LBL = { judul: "Judul", teks: "Teks", url: "Tautan (URL)", item: "Daftar", baris: "Baris", kepala: "Kepala kolom", ikon: "Ikon (doc, gambar, video, audio, pdf, kuis, periksa, bantuan)", ket: "Keterangan", nama: "Nama", no: "Nomor kriteria", p: "Prinsip (persepsi, operasi, paham, kokoh)", pedoman: "Pedoman", versi: "Versi WCAG", level: "Level (A, AA, AAA)", ringkas: "Ringkasan", kelompok: "Kelompok terdampak", jenis: "Jenis", detail: "Isi detail", tab: "Tab", blok: "Isi tab", label: "Label", alt: "Teks alternatif", deskripsi: "Deskripsi", benar: "Contoh benar", salah: "Contoh kurang tepat", kode: "Kode peran (teknis, jangan diubah)", filter: "Filter checklist (teknis, jangan diubah)", peran: "Peran", tanggung: "Tanggung jawab", langkah: "Langkah", id: "Halaman", ke: "Butir checklist yang dituju (halaman)" };
  var PANJANG = { teks: 1, ringkas: 1, deskripsi: 1, peran: 1, ket: 1 };
  function semuaHalaman() { var o = []; H.menu.forEach(function (m) { o.push({ id: m.id, judul: m.judul }); (m.anak || []).forEach(function (a) { o.push({ id: a[0], judul: "\u2003" + a[1] }); }); }); return o; }
  function kosong(x) { if (typeof x === "string") return ""; if (typeof x === "boolean") return false; if (typeof x === "number") return 0; if (Array.isArray(x)) return []; if (x && typeof x === "object") { var o = {}; Object.keys(x).forEach(function (k) { o[k] = kosong(x[k]); }); return o; } return ""; }
  function grup(lb) { return h("fieldset", { "class": "ed-grup" }, [h("legend", { teks: lb })]); }
  function tbtn(t, f) { var b = h("button", { type: "button", "class": "ed-btn", teks: t }); b.addEventListener("click", f); return b; }
  function ctl(li, arr, i, ulang, nm) {
    var s = h("span", { "class": "ed-ctl" });
    [["Naik", function () { if (i > 0) { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); kotor(); ulang(i - 1); } }], ["Turun", function () { if (i < arr.length - 1) { arr.splice(i + 1, 0, arr.splice(i, 1)[0]); kotor(); ulang(i + 1); } }], ["Hapus", function () { arr.splice(i, 1); kotor(); ulang(); }]].forEach(function (x) { var b = h("button", { type: "button", "class": "ed-ikon", "aria-label": x[0] + " " + nm + " " + (i + 1), teks: x[0] }); b.addEventListener("click", x[1]); s.appendChild(b); });
    li.appendChild(s);
  }
  function daftarStr(o, k, lb) {
    var fs = grup(lb), ul = h("ul", { "class": "ed-baris" });
    function gb(f) { ul.textContent = ""; o[k].forEach(function (s, i) { var li = h("li"), x = h("input", { type: "text", "class": "fld", value: s, "aria-label": lb + " " + (i + 1) }); x.addEventListener("input", function () { o[k][i] = x.value; kotor(); }); li.appendChild(x); ctl(li, o[k], i, gb, lb); ul.appendChild(li); }); if (f != null && ul.children[f]) ul.children[f].querySelector("input").focus(); }
    fs.appendChild(ul); fs.appendChild(tbtn("+ Tambah", function () { o[k].push(""); kotor(); gb(o[k].length - 1); })); gb(); return fs;
  }
  function daftarTuple(o, k, lb) {
    var fs = grup(lb), ul = h("ul", { "class": "ed-baris" });
    function gb() { ul.textContent = ""; o[k].forEach(function (r, i) { var li = h("li", { "class": "ed-tuple" }); r.forEach(function (c, j) {
      var arr = Array.isArray(c), x = arr ? h("textarea", { "class": "fld", rows: 3 }) : h("input", { type: "text", "class": "fld" }); x.value = arr ? c.join("\n") : c;
      x.addEventListener("input", function () { r[j] = arr ? x.value.split("\n").filter(function (t) { return t.trim(); }) : x.value; kotor(); });
      li.appendChild(lbl(lb + " " + (i + 1) + ", kolom " + (j + 1) + (arr ? " (satu butir per baris)" : ""), x, uid())); });
      ctl(li, o[k], i, gb, lb); ul.appendChild(li); }); }
    fs.appendChild(ul); fs.appendChild(tbtn("+ Tambah baris", function () { o[k].push(o[k].length ? kosong(o[k][0]) : ["", ""]); kotor(); gb(); })); gb(); return fs;
  }
  function daftarObj(o, k, lb, ctx) {
    var fs = grup(lb), ul = h("ul", { "class": "ed-baris" });
    function gb() { ul.textContent = ""; o[k].forEach(function (it, i) { var li = h("li", { "class": "ed-item" }), g = grup(lb + " " + (i + 1)); Object.keys(it).forEach(function (kk) { var m = medan(it, kk, ctx); if (m) g.appendChild(m); }); li.appendChild(g); ctl(li, o[k], i, gb, lb); ul.appendChild(li); }); }
    fs.appendChild(ul); fs.appendChild(tbtn("+ Tambah", function () { o[k].push(o[k].length ? kosong(o[k][0]) : {}); kotor(); gb(); })); gb(); return fs;
  }
  function medan(o, k, ctx) {
    var v = o[k], lb = typeof v === "boolean" ? "Versi ringkas (hanya tautan Kembali ke checklist)" : (LBL[k] || k.charAt(0).toUpperCase() + k.slice(1));
    if (typeof v === "boolean") { var c = h("input", { type: "checkbox" }); c.checked = v; c.addEventListener("change", function () { o[k] = c.checked; kotor(); }); return h("label", { "class": "rad" }, [c, " " + lb]); }
    if ((k === "id" || k === "ke") && (ctx === "aksi" || ctx === "hub")) { var s = h("select", { "class": "fld" }); semuaHalaman().forEach(function (p) { var op = h("option", { value: p.id, teks: p.judul }); if (p.id === v) op.selected = true; s.appendChild(op); }); s.addEventListener("change", function () { o[k] = s.value; kotor(); }); return lbl(lb, s, uid()); }
    if (typeof v === "string" || typeof v === "number") { var kd = ctx === "kode" && k === "teks", pj = kd || PANJANG[k] || String(v).length > 70 || /\n/.test(v), x = pj ? h("textarea", { "class": "fld" + (kd ? " kode-ed" : ""), rows: kd ? 8 : 3 }) : h("input", { type: "text", "class": "fld" }); x.value = v; x.addEventListener("input", function () { o[k] = x.value; kotor(); }); return lbl(lb, x, uid()); }
    if (Array.isArray(v)) {
      if (k === "detail" || k === "blok") { o[k] = konversi(v); var g = grup(lb); g.appendChild(editorBlok(o[k])); return g; }
      if (v.every(function (x) { return typeof x === "string"; })) return daftarStr(o, k, lb);
      if (v.every(Array.isArray)) return daftarTuple(o, k, lb);
      return daftarObj(o, k, lb, ctx);
    }
    if (v && typeof v === "object") { var g2 = grup(lb); Object.keys(v).forEach(function (kk) { var m = medan(v, kk, ctx); if (m) g2.appendChild(m); }); return g2; }
    return null;
  }
  function edUmum(b) {
    var w = h("div", { "class": "ed-umum" }), ks = Object.keys(b).filter(function (x) { return x !== "t"; });
    if (!ks.length) w.appendChild(h("p", { "class": "bantu", teks: "Isi blok ini dibuat otomatis dan tidak memiliki bagian yang dapat diubah. Blok dapat dipindah atau dihapus." }));
    ks.forEach(function (x) { var f = medan(b, x, b.t); if (f) w.appendChild(f); }); return w;
  }
  function tabelHtml(k, r) {
    var s = "<table><caption>Judul tabel</caption><thead><tr>"; for (var i = 1; i <= k; i++) s += '<th scope="col">Kolom ' + i + "</th>"; s += "</tr></thead><tbody>";
    for (var j = 0; j < r; j++) { s += "<tr>"; for (i = 0; i < k; i++) s += "<td>Isi</td>"; s += "</tr>"; } return s + "</tbody></table><p></p>";
  }
  function kotak(k, j) { return '<div class="catatan ' + k + '"><strong>' + j + ':</strong><p>Tulis isi di sini.</p></div><p></p>'; }
  var TAMBAH = [["Teks", function () { return { t: "html", html: "<p></p>" }; }], ["Heading", function () { return { t: "html", html: "<h2>Judul bagian</h2><p></p>" }; }], ["Daftar", function () { return { t: "html", html: "<ul><li></li></ul>" }; }], ["Gambar", function () { return { t: "foto2", url: "", alt: "", caption: "", ukuran: "sedang", posisi: "tengah" }; }], ["YouTube", function () { return { t: "yt", id: "", url: "", judul: "", deskripsi: "", transkrip: "" }; }], ["Tabel", function () { return { t: "html", html: tabelHtml(3, 3) }; }], ["Kotak info", function () { return { t: "html", html: kotak("kotak-info", "Info") }; }],
    ["Kartu panduan", function () { return { t: "kartu", item: [{ judul: "Judul kartu", baris: [["Label", "Isi"]] }] }; }], ["Daftar rujukan", function () { return { t: "rujukan", judul: "Rujukan", item: [{ teks: "Judul tautan", url: "https://" }] }; }], ["Contoh benar/salah", function () { return { t: "contoh", benar: ["Contoh benar"], salah: ["Contoh kurang tepat"] }; }], ["Kode", function () { return { t: "kode", label: "Contoh kode", teks: "" }; }], ["Kartu kriteria WCAG", function () { return { t: "kriteria", item: [{ no: "1.1.1", judul: "Judul kriteria", p: "persepsi", pedoman: "", versi: "2.0, 2.1, 2.2", level: "A", ringkas: "", kelompok: [], jenis: "Konten", detail: [{ t: "html", html: "<p></p>" }] }] }; }], ["Tab per alat", function () { return { t: "tab", judul: "Cara menerapkan", tab: [{ nama: "Alat 1", blok: [{ t: "html", html: "<p></p>" }] }] }; }]];
  function editorBlok(arr) {
    var w = h("div"), ol = h("ol", { "class": "ed-daftar" }), tb = h("div", { "class": "ed-tambah", role: "toolbar", "aria-label": "Tambah blok" });
    TAMBAH.forEach(function (x) { tb.appendChild(tbtn(x[0], function () { arr.push(x[1]()); kotor(); gb(arr.length - 1); })); });
    function geser(i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; arr.splice(j, 0, arr.splice(i, 1)[0]); kotor(); gb(j); }
    function gb(fokus) {
      ol.textContent = ""; if (!arr.length) ol.appendChild(h("li", { "class": "ed-kosong", teks: "Belum ada blok. Tambahkan dengan tombol di atas." }));
      arr.forEach(function (b, i) {
        var li = h("li", { "class": "ed-blok" }), nm = NAMA[b.t] || "Blok (" + b.t + ")", hd = h("div", { "class": "ed-blok-kepala" }), gp = h("button", { type: "button", "class": "ed-ikon", "aria-label": "Seret untuk memindahkan blok " + (i + 1), teks: "\u2807" });
        hd.appendChild(gp); hd.appendChild(h("strong", { teks: "Blok " + (i + 1) + ": " + nm }));
        [["Naik", function () { geser(i, -1); }], ["Turun", function () { geser(i, 1); }], ["Hapus", function () { if (confirm("Hapus blok ini?")) { arr.splice(i, 1); kotor(); gb(); } }]].forEach(function (x) { var bt = h("button", { type: "button", "class": "ed-ikon", "aria-label": x[0] + " blok " + (i + 1), teks: x[0] }); bt.addEventListener("click", x[1]); hd.appendChild(bt); });
        li.appendChild(hd);
        gp.addEventListener("mousedown", function () { li.draggable = true; }); li.addEventListener("dragend", function (e) { e.stopPropagation(); li.draggable = false; li.classList.remove("seret"); });
        li.addEventListener("dragstart", function (e) { e.stopPropagation(); e.dataTransfer.setData("text/plain", String(i)); li.classList.add("seret"); });
        li.addEventListener("dragover", function (e) { e.preventDefault(); e.stopPropagation(); });
        li.addEventListener("drop", function (e) { e.preventDefault(); e.stopPropagation(); var a = +e.dataTransfer.getData("text/plain"); if (a !== i && !isNaN(a) && arr[a]) { arr.splice(i, 0, arr.splice(a, 1)[0]); kotor(); gb(i); } });
        li.appendChild(b.t === "html" ? edHtml(b, uid()) : b.t === "foto2" ? edFoto(b, uid()) : b.t === "yt" ? edYt(b, uid()) : edUmum(b));
        ol.appendChild(li);
      });
      if (fokus != null) { var f = ol.children[fokus] && ol.children[fokus].querySelector(".ed-ikon"); if (f) f.focus(); }
    }
    w.appendChild(tb); w.appendChild(ol); gb(); return w;
  }
  function tampil() {
    var m = document.getElementById("konten"); m.textContent = ""; window.scrollTo(0, 0);
    var kartu = h("section", { "class": "ed", "aria-labelledby": "ed-h1" }), hd = h("div", { "class": "ed-kepala" });
    hd.appendChild(h("p", { "class": "ed-mode", teks: "Mode Editor Handbook" }));
    hd.appendChild(h("span", { id: "ed-status", "class": "chip", teks: E.dirty ? "Belum disimpan" : "Tersimpan" }));
    kartu.appendChild(hd); kartu.appendChild(h("h1", { id: "ed-h1", teks: "Edit halaman: " + E.menuJudul }));
    var jd = h("input", { type: "text", "class": "fld", value: E.kerja.judulHalaman || E.menuJudul });
    jd.addEventListener("input", function () { E.kerja.judulHalaman = jd.value; kotor(); }); kartu.appendChild(lbl("Judul halaman", jd, "ed-judul"));
    var rg = h("input", { type: "text", "class": "fld", value: E.kerja.ringkas || "" });
    rg.addEventListener("input", function () { E.kerja.ringkas = rg.value; kotor(); }); kartu.appendChild(lbl("Ringkasan satu kalimat (tampil pada daftar subbab di halaman induk)", rg, "ed-ringkas"));
    kartu.appendChild(h("h2", { teks: "Isi halaman" })); kartu.appendChild(editorBlok(E.kerja.blok));
    var ak = h("div", { "class": "ed-aksi" });
    [["Simpan", "btn-admin", simpan], ["Pratinjau", "btn-admin", pratinjau], ["Batal", "btn-batal", function () { if (E.dirty && !confirm("Buang perubahan yang belum disimpan?")) return; selesai(); ULANG(); }]].forEach(function (x) { var b = h("button", { type: "button", "class": x[1], teks: x[0] }); b.addEventListener("click", x[2]); ak.appendChild(b); });
    kartu.appendChild(ak); m.appendChild(kartu);
  }
  function edHtml(b, i) {
    var w = h("div"), tl = h("div", { "class": "ed-tool", role: "toolbar", "aria-label": "Format teks" });
    var ar = h("div", { "class": "isi-html ed-area", contenteditable: "true", role: "textbox", "aria-multiline": "true", "aria-label": "Isi teks" });
    ar.innerHTML = serial(b.html) || "<p></p>";
    function cmd(c, v) { ar.focus(); document.execCommand(c, false, v || null); b.html = ar.innerHTML; kotor(); }
    function sisip(x) { ar.focus(); document.execCommand("insertHTML", false, x); b.html = ar.innerHTML; kotor(); }
    var T = [["Paragraf", function () { cmd("formatBlock", "<p>"); }], ["H2", function () { cmd("formatBlock", "<h2>"); }], ["H3", function () { cmd("formatBlock", "<h3>"); }], ["H4", function () { cmd("formatBlock", "<h4>"); }], ["Tebal", function () { cmd("bold"); }], ["Miring", function () { cmd("italic"); }], ["Garis bawah", function () { cmd("underline"); }], ["Daftar butir", function () { cmd("insertUnorderedList"); }], ["Daftar nomor", function () { cmd("insertOrderedList"); }],
      ["Tautan", function () { var u = prompt("Alamat tautan (https://... atau #/halaman):", "https://"); if (u && /^(https?:|mailto:|#\/)/i.test(u)) cmd("createLink", u); else if (u) toast("Alamat tautan tidak valid.", true); }],
      ["Tabel", function () { var v = (prompt("Jumlah kolom x baris isi (mis. 3x4):", "3x3") || "").match(/^(\d+)\s*[x×]\s*(\d+)$/i); if (v) sisip(tabelHtml(Math.min(6, +v[1]), Math.min(20, +v[2]))); }],
      ["+ Baris", function () { var s = getSelection(), n = s.anchorNode, tr = n && (n.nodeType === 1 ? n : n.parentNode).closest("tr"); if (!tr || !ar.contains(tr)) { toast("Letakkan kursor di dalam sel tabel dahulu.", true); return; } var nb = tr.cloneNode(true); [].forEach.call(nb.cells, function (c) { c.textContent = ""; if (c.tagName === "TH") { var d = document.createElement("td"); d.textContent = ""; c.replaceWith(d); } }); (tr.parentNode.tagName === "THEAD" ? tr.parentNode.nextElementSibling : tr.parentNode).insertBefore(nb, tr.parentNode.tagName === "THEAD" ? tr.parentNode.nextElementSibling.firstChild : tr.nextSibling); b.html = ar.innerHTML; kotor(); }],
      ["Kutipan", function () { cmd("formatBlock", "<blockquote>"); }], ["Info", function () { sisip(kotak("kotak-info", "Info")); }], ["Catatan", function () { sisip(kotak("", "Catatan").replace('catatan "', 'catatan"').replace("catatan ", "catatan")); }], ["Peringatan", function () { sisip(kotak("kotak-peringatan", "Peringatan")); }], ["Urungkan", function () { cmd("undo"); }], ["Ulangi", function () { cmd("redo"); }]];
    T.forEach(function (x) { var bt = h("button", { type: "button", "class": "ed-btn", teks: x[0] }); bt.addEventListener("mousedown", function (e) { e.preventDefault(); }); bt.addEventListener("click", x[1]); tl.appendChild(bt); });
    ar.addEventListener("input", function () { b.html = ar.innerHTML; kotor(); });
    w.appendChild(tl); w.appendChild(ar); return w;
  }
  function kecilkan(file) {
    return new Promise(function (ok) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { ok(file); return; }
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { var s = Math.min(1, 1600 / im.width), c = document.createElement("canvas"); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (x) { ok(x && x.size < file.size ? x : file); }, file.type === "image/png" ? "image/png" : "image/webp", 0.85); };
      im.onerror = function () { ok(file); }; im.src = u;
    });
  }
  function edFoto(b, i) {
    var w = h("div", { "class": "ed-gambar" }), pv = h("div", { "class": "ed-pv" }), ps = null;
    function lihat() { pv.textContent = ""; var u = ps ? URL.createObjectURL(ps) : b.url; if (u) { pv.appendChild(h("img", { src: u, alt: b.dekoratif ? "" : b.alt || "Pratinjau gambar" })); pv.appendChild(h("p", { "class": "bantu", teks: ps ? "Pratinjau (belum diunggah). Klik Unggah dan pakai." : "Gambar tersimpan online." })); } else pv.appendChild(h("p", { "class": "bantu", teks: "Belum ada gambar. Pilih berkas dari perangkat Anda." })); }
    var fl = h("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml", "class": "fld" });
    fl.addEventListener("change", function () { var f = fl.files[0]; if (!f) return; if (f.size > 10 * 1024 * 1024) { toast("Ukuran " + (f.size / 1048576).toFixed(1) + " MB melebihi batas 10 MB. Kecilkan dahulu atau pilih gambar lain.", true); fl.value = ""; return; } ps = f; lihat(); });
    var up = h("button", { type: "button", "class": "btn-admin", teks: "Unggah dan pakai gambar ini" });
    up.addEventListener("click", function () {
      if (!ps) { toast("Pilih gambar terlebih dahulu.", true); return; }
      toast("Mengunggah gambar…"); kecilkan(ps).then(function (bl) { var ex = { "image/webp": "webp", "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/svg+xml": "svg" }[bl.type] || "bin"; return DB.unggah(bl, Date.now() + "-" + slug(ps.name.replace(/\.[^.]+$/, "")) + "." + ex).then(function (u) { b.url = u; toast("Gambar terunggah (" + Math.round(bl.size / 1024) + " KB). Jangan lupa Simpan."); ps = null; fl.value = ""; kotor(); lihat(); }); }, function () { }).catch(function (e) { toast(e.message || "Unggah gagal.", true); });
    });
    var hp = h("button", { type: "button", "class": "btn-batal", teks: "Hapus gambar" }); hp.addEventListener("click", function () { b.url = ""; ps = null; kotor(); lihat(); });
    var alt = h("input", { type: "text", "class": "fld", value: b.alt || "" }), dk = h("input", { type: "checkbox" }), cp = h("input", { type: "text", "class": "fld", value: b.caption || "" });
    dk.checked = !!b.dekoratif; alt.disabled = dk.checked;
    alt.addEventListener("input", function () { b.alt = alt.value; kotor(); }); cp.addEventListener("input", function () { b.caption = cp.value; kotor(); });
    dk.addEventListener("change", function () { b.dekoratif = dk.checked; alt.disabled = dk.checked; kotor(); });
    function pil(nama, ops, k, id) { var s = h("select", { "class": "fld" }); ops.forEach(function (o) { var op = h("option", { value: o[0], teks: o[1] }); if ((b[k] || ops[1][0]) === o[0]) op.selected = true; s.appendChild(op); }); s.addEventListener("change", function () { b[k] = s.value; kotor(); }); return lbl(nama, s, id); }
    w.appendChild(pv); w.appendChild(lbl("Pilih gambar (maks. 10 MB; otomatis dikecilkan ke lebar 1600 px)", fl, "gb-f" + i)); w.appendChild(up); w.appendChild(hp);
    w.appendChild(lbl("Teks alternatif (jelaskan isi dan fungsi gambar)", alt, "gb-a" + i));
    var dw = h("label", { "class": "rad" }, [dk, " Gambar hanya hiasan (tanpa teks alternatif)"]); w.appendChild(dw);
    w.appendChild(lbl("Keterangan gambar (caption, opsional)", cp, "gb-c" + i));
    w.appendChild(pil("Ukuran", [["kecil", "Kecil"], ["sedang", "Sedang"], ["besar", "Besar"], ["penuh", "Penuh"]], "ukuran", "gb-u" + i)); w.appendChild(pil("Posisi", [["kiri", "Kiri"], ["tengah", "Tengah"], ["kanan", "Kanan"]], "posisi", "gb-p" + i));
    lihat(); return w;
  }
  function edYt(b, i) {
    var w = h("div", { "class": "ed-gambar" }), pv = h("div", { "class": "ed-pv" }), er = h("p", { role: "alert", "class": "galat" });
    function lihat() { pv.textContent = ""; if (b.id) { var r = h("div", { "class": "rasio" }); r.appendChild(ytEmbed(b.id, b.judul)); pv.appendChild(r); } }
    function fld(n, k, id) { var x = h("input", { type: "text", "class": "fld", value: b[k] || "" }); x.addEventListener("input", function () { b[k] = x.value; kotor(); lihat2(); }); return lbl(n, x, id); }
    function lihat2() { }
    var u = h("input", { type: "url", "class": "fld", value: b.url || "" });
    u.addEventListener("input", function () { b.url = u.value; var d = ytId(u.value); b.id = d || ""; er.textContent = u.value && !d ? "Tautan YouTube tidak dikenali." : ""; kotor(); lihat(); });
    w.appendChild(lbl("Tempel tautan video YouTube", u, "yt-u" + i)); w.appendChild(er); w.appendChild(pv);
    w.appendChild(fld("Judul video (wajib)", "judul", "yt-j" + i)); w.appendChild(fld("Deskripsi singkat", "deskripsi", "yt-d" + i)); w.appendChild(fld("Tautan transkrip atau caption (opsional)", "transkrip", "yt-t" + i));
    lihat(); return w;
  }
  function cek() {
    for (var i = 0; i < E.kerja.blok.length; i++) {
      var b = E.kerja.blok[i];
      if (b.t === "foto2" && b.url && !b.dekoratif && !(b.alt || "").trim()) return "Gambar pada blok " + (i + 1) + " belum memiliki teks alternatif. Isi atau tandai sebagai hiasan.";
      if (b.t === "yt" && (!b.id || !(b.judul || "").trim())) return "Video pada blok " + (i + 1) + " memerlukan tautan YouTube yang valid dan judul.";
    }
    return "";
  }
  function terapkan() { E.kerja.blok.forEach(function (b) { if (b.t === "html") b.html = serial(b.html); }); H.halaman[E.id] = klon(E.kerja); if (!H.siap[E.id]) H.siap[E.id] = true; }
  function simpan() {
    var s = cek(); if (s) { toast(s, true); return; }
    terapkan(); simpanDoc().then(function () { E.asli = H.halaman[E.id]; E.dirty = false; var c = document.getElementById("ed-status"); if (c) { c.textContent = "Tersimpan"; c.className = "chip"; } }, function () { });
  }
  function pratinjau() {
    var s = cek(); if (s) { toast(s, true); return; }
    var kerja = klon(E.kerja); kerja.blok.forEach(function (b) { if (b.t === "html") b.html = serial(b.html); }); H.halaman[E.id] = kerja; ULANG();
    var m = document.getElementById("konten"), bn = h("div", { "class": "ed-pratinjau", role: "region", "aria-label": "Pratinjau" });
    bn.appendChild(h("strong", { teks: "Pratinjau. Perubahan belum diterbitkan." }));
    var k = h("button", { type: "button", "class": "btn-admin", teks: "Kembali ke editor" }), t = h("button", { type: "button", "class": "btn-admin", teks: "Simpan dan terbitkan" });
    k.addEventListener("click", function () { if (E.asli) H.halaman[E.id] = E.asli; else delete H.halaman[E.id]; tampil(); }); t.addEventListener("click", function () { if (E.asli) H.halaman[E.id] = E.asli; simpan(); tampil(); });
    bn.appendChild(k); bn.appendChild(t); m.insertBefore(bn, m.firstChild); window.scrollTo(0, 0);
  }

  /* ---------- Kelola halaman dan menu ---------- */
  function kelola() {
    if (E && E.dirty && !confirm("Perubahan halaman yang belum disimpan akan hilang. Lanjutkan?")) return; if (E) { selesai(); ULANG(); }
    var M = klon(H.menu), hapusId = [], baru = [], w = h("div", { "class": "kelola" });
    function induk(id) { for (var i = 0; i < M.length; i++) if ((M[i].anak || []).some(function (a) { return a[0] === id; })) return M[i]; return null; }
    function pindah(arr, i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; arr.splice(j, 0, arr.splice(i, 1)[0]); gambar(); }
    function baris(arr, i, anak, par) {
      var it = arr[i], id = anak ? it[0] : it.id, li = h("li", { "class": "kl-baris" + (anak ? " kl-anak" : ""), draggable: false }), inp = h("input", { type: "text", "class": "fld", value: anak ? it[1] : it.judul });
      inp.addEventListener("input", function () { if (anak) it[1] = inp.value; else it.judul = inp.value; });
      li.appendChild(lbl("Nama menu (" + id + ")", inp, "kl-" + id));
      var ak = h("div", { "class": "kl-aksi" });
      function bt(t, f, aria) { var b = h("button", { type: "button", "class": "ed-ikon", "aria-label": aria || t + " " + (anak ? it[1] : it.judul), teks: t }); b.addEventListener("click", f); ak.appendChild(b); }
      bt("Naik", function () { pindah(arr, i, -1); }); bt("Turun", function () { pindah(arr, i, 1); });
      if (anak || !(it.anak && it.anak.length)) {
        var sl = h("select", { "class": "fld", "aria-label": "Pindahkan " + (anak ? it[1] : it.judul) + " ke" }); sl.appendChild(h("option", { value: "", teks: "Tingkat atas" }));
        M.forEach(function (m) { if (m.id !== id) { var o = h("option", { value: m.id, teks: "Di bawah: " + m.judul }); if (par && par.id === m.id) o.selected = true; sl.appendChild(o); } });
        sl.addEventListener("change", function () { var item = anak ? arr.splice(i, 1)[0] : (arr.splice(i, 1)[0]); var nm = anak ? item[1] : item.judul; if (!anak && item.anak) delete item.anak; if (sl.value === "") M.push({ id: id, judul: nm }); else { var p = M.filter(function (m) { return m.id === sl.value; })[0]; (p.anak = p.anak || []).push([id, nm]); } M.forEach(function (m) { if (m.anak && !m.anak.length) delete m.anak; }); gambar(); });
        ak.appendChild(sl);
      }
      bt("Edit isi", function () { d.close(); selesaiLalu(id); }, "Edit isi " + (anak ? it[1] : it.judul));
      if (id !== "beranda") bt("Hapus", function () { if (!anak && it.anak && it.anak.length) { toast("Pindahkan atau hapus subhalaman dahulu.", true); return; } if (confirm("Hapus halaman ini? Tautan ke halaman ini akan rusak.")) { arr.splice(i, 1); hapusId.push(id); M.forEach(function (m) { if (m.anak && !m.anak.length) delete m.anak; }); gambar(); } });
      li.appendChild(ak);
      li.addEventListener("dragover", function (e) { e.preventDefault(); }); li.addEventListener("drop", function (e) { e.preventDefault(); e.stopPropagation(); var a = +e.dataTransfer.getData("text/plain"); if (!isNaN(a) && e.dataTransfer.getData("application/x-lv") === (anak ? "a" + (par ? par.id : "") : "t")) { arr.splice(i, 0, arr.splice(a, 1)[0]); gambar(); } });
      var g = h("button", { type: "button", "class": "ed-ikon", "aria-label": "Seret " + (anak ? it[1] : it.judul), teks: "\u2807" }); g.addEventListener("mousedown", function () { li.draggable = true; });
      li.addEventListener("dragstart", function (e) { e.stopPropagation(); e.dataTransfer.setData("text/plain", String(i)); e.dataTransfer.setData("application/x-lv", anak ? "a" + (par ? par.id : "") : "t"); }); li.addEventListener("dragend", function () { li.draggable = false; });
      ak.insertBefore(g, ak.firstChild); return li;
    }
    var ul = h("ul", { "class": "kl-daftar" });
    function gambar() {
      ul.textContent = "";
      M.forEach(function (m, i) { var li = baris(M, i, false, null); if (m.anak) { var u2 = h("ul", { "class": "kl-daftar" }); m.anak.forEach(function (a, j) { u2.appendChild(baris(m.anak, j, true, m)); }); li.appendChild(u2); } ul.appendChild(li); });
    }
    w.appendChild(h("p", { "class": "bantu", teks: "Ubah nama menu, urutan (tombol Naik/Turun atau seret), dan susunan induk. Klik Simpan menu untuk menerapkan." })); w.appendChild(ul);
    var nj = h("input", { type: "text", "class": "fld" }), np = h("select", { "class": "fld" });
    np.appendChild(h("option", { value: "", teks: "Tingkat atas" })); M.forEach(function (m) { np.appendChild(h("option", { value: m.id, teks: "Di bawah: " + m.judul })); });
    var tb = h("button", { type: "button", "class": "btn-admin", teks: "Tambah halaman" });
    tb.addEventListener("click", function () {
      var t = nj.value.trim(); if (!t) { toast("Isi judul halaman baru.", true); return; } var id = slug(t), n = 2, ada = function (x) { return H.halaman[x] || M.some(function (m) { return m.id === x || (m.anak || []).some(function (a) { return a[0] === x; }); }); }; while (ada(id)) id = slug(t) + "-" + n++;
      if (np.value === "") M.push({ id: id, judul: t }); else { var p = M.filter(function (m) { return m.id === np.value; })[0]; (p.anak = p.anak || []).push([id, t]); } baru.push(id); nj.value = ""; gambar(); toast("Halaman ditambahkan ke daftar. Klik Simpan menu.");
    });
    w.appendChild(h("h3", { teks: "Tambah halaman baru" })); w.appendChild(lbl("Judul halaman", nj, "kl-nj")); w.appendChild(lbl("Letakkan", np, "kl-np")); w.appendChild(tb);
    gambar();
    var d = dlg("Kelola halaman dan menu", w, [["Simpan menu", function () {
      H.menu.length = 0; M.forEach(function (m) { H.menu.push(m); });
      hapusId.forEach(function (x) { delete H.halaman[x]; }); baru.forEach(function (x) { H.halaman[x] = { blok: [{ t: "html", html: "<p>Tulis isi halaman di sini.</p>" }] }; H.siap[x] = true; });
      simpanDoc(true); return false;
    }]]);
  }
  function selesaiLalu(id) { location.hash = "#/" + id; setTimeout(function () { edit(id); }, 50); }

  /* ---------- Cadangan, uji koneksi, petunjuk ---------- */
  function cadangan() {
    var w = h("div"), log = h("ul", { "class": "daftar", role: "status" });
    function tambah(t, ok) { log.appendChild(h("li", { teks: (ok ? "\u2713 " : "\u2717 ") + t })); }
    function btn(t, f) { var b = h("button", { type: "button", "class": "btn-admin", teks: t }); b.addEventListener("click", f); w.appendChild(b); w.appendChild(document.createTextNode(" ")); }
    w.appendChild(h("p", { teks: status() + (window.HB_DIUBAH ? ". Terakhir diperbarui " + new Date(window.HB_DIUBAH).toLocaleString("id-ID") : "") + "." }));
    btn("Uji koneksi", function () {
      log.textContent = ""; if (!DB.ada()) { tambah("js/config.js belum diisi.", false); return; }
      DB.baca().then(function () { tambah("Membaca database", true); return DB.token(); }).then(function () { tambah("Sesi admin valid", true); return DB.daftarHasil().then(function () { tambah("Tabel hasil pemeriksaan (SQL Tahap 2)", true); }); }).then(function () { var png = new Blob([Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="), function (c) { return c.charCodeAt(0); })], { type: "image/png" }), n = "tes-" + Date.now() + ".png"; return DB.unggah(png, n).then(function () { tambah("Unggah gambar ke Storage", true); return DB.hapusObj(n); }); }).then(function () { tambah("Hapus berkas uji", true); }).catch(function (e) { tambah((e && e.message) || "Gagal", false); });
    });
    btn("Versi harian tersimpan", function () { log.textContent = ""; DB.daftarCadangan().then(function (a) { if (!a.length) tambah("Belum ada versi harian.", false); a.forEach(function (r) { var tg = r.id.replace("cadangan-", ""), li = h("li"), b = h("button", { type: "button", "class": "ed-btn", teks: "Pulihkan versi " + tg }); b.addEventListener("click", function () { if (!confirm("Pulihkan versi " + tg + "? Konten saat ini akan ditimpa.")) return; DB.bacaCadangan(r.id).then(function (d) { H.menu = d.menu; H.halaman = d.halaman; if (d.kontak) H.kontak = d.kontak; return simpanDoc(true); }).catch(function (e) { toast((e && e.message) || "Gagal memulihkan.", true); }); }); li.appendChild(b); log.appendChild(li); }); }, function (e) { tambah(e.message, false); }); });
    btn("Unduh cadangan (.json)", function () { var a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(dokumen())], { type: "application/json" })), download: "cadangan-handbook-" + new Date().toISOString().slice(0, 10) + ".json" }); a.click(); });
    var fl = h("input", { type: "file", accept: "application/json", "class": "fld" }); fl.addEventListener("change", function () { var f = fl.files[0]; if (!f || !confirm("Pulihkan dari cadangan? Konten online saat ini akan ditimpa.")) return; f.text().then(function (t) { var j = JSON.parse(t); if (!j.menu || !j.halaman) throw new Error("Berkas bukan cadangan handbook."); H.menu = j.menu; H.halaman = j.halaman; if (j.kontak) H.kontak = j.kontak; return simpanDoc(true); }).catch(function (e) { toast(e.message, true); }); });
    btn("Impor konten awal v9.2 (menimpa semua)", function () { if (confirm("Semua perubahan online akan diganti dengan konten bawaan. Lanjutkan?")) impor(); });
    w.appendChild(lbl("Pulihkan dari berkas cadangan", fl, "cd-f")); w.appendChild(log); dlg("Cadangan dan koneksi", w, []);
  }
  function petunjuk() {
    var o = h("ol", { "class": "daftar" }); ["Masuk: tambahkan ?admin=1 pada alamat situs, klik Masuk admin, lalu isi username dan password.", "Buka halaman yang ingin diubah, klik Edit halaman ini. Ketik dan format teks dengan toolbar; tambahkan Gambar atau YouTube dengan tombol di atas daftar blok.", "Ubah urutan blok dengan tombol Naik/Turun atau seret ikon di kiri judul blok.", "Klik Pratinjau untuk melihat hasilnya, lalu Simpan dan terbitkan. Tunggu pesan Tersimpan.", "Kelola halaman dan menu: tambah, hapus, ganti nama, dan ubah urutan halaman.", "Cadangan dan koneksi: Uji koneksi, unduh cadangan, atau pulihkan. Unduh cadangan sebelum presentasi."].forEach(function (t) { o.appendChild(h("li", { teks: t })); });
    dlg("Petunjuk admin", o, []);
  }

  /* ---------- Tahap 2: kriteria checklist, hasil, kontak ---------- */
  var STL = { "": "Belum diperiksa", y: "Terpenuhi", n: "Belum terpenuhi", na: "Tidak berlaku" };
  function tgl(x) { return new Date(x).toLocaleString("id-ID"); }
  function unduhCsv(rows, nama) { var t = "\ufeff" + rows.map(function (r) { return r.map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n"); h("a", { href: URL.createObjectURL(new Blob([t], { type: "text/csv" })), download: nama }).click(); }
  function tabel(kepala, baris) {
    var t = h("table", { "class": "tabel" }), th = h("thead"), tr = h("tr"), tb = h("tbody");
    kepala.forEach(function (k) { tr.appendChild(h("th", { scope: "col", teks: k })); }); th.appendChild(tr); t.appendChild(th);
    baris.forEach(function (r) { var x = h("tr"); r.forEach(function (c) { x.appendChild(h("td", {}, [typeof c === "string" ? document.createTextNode(c) : c])); }); tb.appendChild(x); }); t.appendChild(tb);
    return h("div", { "class": "tabel-gulir", tabindex: "0", role: "region", "aria-label": "Tabel" }, [t]);
  }
  function kriteria() {
    if (E && E.dirty && !confirm("Perubahan halaman yang belum disimpan akan hilang. Lanjutkan?")) return; if (E) { selesai(); ULANG(); }
    var G = CEKLIS.ambil(), jn = CEKLIS.jenis(), w = h("div", { "class": "kelola" }), wr = h("div");
    var scs = Object.keys(B.SC).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
    function pil(lb, ops, v, f) { var s = h("select", { "class": "fld" }); ops.forEach(function (o) { var op = h("option", { value: o[0], teks: o[1] }); if (o[0] === v) op.selected = true; s.appendChild(op); }); s.addEventListener("change", function () { f(s.value); }); return lbl(lb, s, uid()); }
    function tks(lb, v, f, n) { var x = n ? h("textarea", { "class": "fld", rows: n }) : h("input", { type: "text", "class": "fld" }); x.value = v || ""; x.addEventListener("input", function () { f(x.value); }); return lbl(lb, x, uid()); }
    function gb() {
      wr.textContent = "";
      G.forEach(function (g, i) {
        var fs = grup("Kelompok " + (i + 1) + ": " + g.nama), ul = h("ul", { "class": "ed-baris" });
        fs.appendChild(tks("Nama kelompok", g.nama, function (v) { g.nama = v; }));
        fs.appendChild(pil("Tampil bila jenis konten ini dipilih pengguna", [["", "Selalu tampil"]].concat(jn), g.jenis || "", function (v) { g.jenis = v; }));
        g.butir.forEach(function (b, j) {
          var li = h("li", { "class": "ed-item" }), f2 = grup("Butir " + (j + 1));
          f2.appendChild(tks("Teks butir (kalimat yang dapat dinilai sendiri)", b.teks, function (v) { b.teks = v; }, 2));
          f2.appendChild(pil("Kriteria WCAG", [["", "(tanpa kriteria WCAG)"]].concat(scs.map(function (x) { return [x, x + " " + B.SC[x][0]]; })), b.sc, function (v) { b.sc = v; }));
          f2.appendChild(pil("Halaman handbook terkait", [["", "(tidak ada)"]].concat(semuaHalaman().map(function (p) { return [p.id, p.judul]; })), b.hal, function (v) { b.hal = v; }));
          f2.appendChild(pil("Penanggung jawab", [["D", "Dosen"], ["P", "Pengelola LMS"], ["B", "Bersama"]], b.peran, function (v) { b.peran = v; }));
          f2.appendChild(tks("Cara cepat menguji (opsional)", b.uji, function (v) { b.uji = v; }, 2));
          li.appendChild(f2); ctl(li, g.butir, j, gb, "butir"); ul.appendChild(li);
        });
        fs.appendChild(ul);
        fs.appendChild(tbtn("+ Tambah butir", function () { g.butir.push({ id: "n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), teks: "", sc: "", hal: "", peran: "D", uji: "" }); gb(); }));
        var c = h("div"); ctl(c, G, i, gb, "kelompok"); fs.appendChild(c); wr.appendChild(fs);
      });
    }
    w.appendChild(h("p", { "class": "bantu", teks: "Tambah, ubah, atau hapus butir. Status pengguna yang sudah tersimpan tetap terkait ke butir yang sama." })); w.appendChild(wr);
    w.appendChild(tbtn("+ Tambah kelompok", function () { G.push({ nama: "Kelompok baru", jenis: "", butir: [] }); gb(); })); gb();
    dlg("Kelola kriteria checklist", w, [["Simpan kriteria", function () {
      for (var i = 0; i < G.length; i++) for (var j = 0; j < G[i].butir.length; j++) if (!(G[i].butir[j].teks || "").trim()) { toast("Kelompok " + (i + 1) + ", butir " + (j + 1) + " belum berteks.", true); return false; }
      CEKLIS.setG(G); toast("Menyimpan…");
      DB.tulisId("ceklis", { versi: "9.2.2", diubah: new Date().toISOString(), grup: G }).then(function () { sessionStorage.setItem("hb-toast", "Kriteria checklist tersimpan."); location.reload(); }, function (e) { toast(e.message || "Gagal menyimpan.", true); }); return false;
    }]]);
  }
  function hasil() {
    var w = h("div"), info = h("p", { role: "status", teks: "Memuat…" }), tw = h("div"), data = [];
    w.appendChild(info); w.appendChild(tw);
    function muat() {
      DB.daftarHasil().then(function (a) {
        data = a; info.textContent = a.length + " hasil pemeriksaan tersimpan."; tw.textContent = ""; if (!a.length) return;
        tw.appendChild(tabel(["Tanggal", "Mata kuliah", "Prodi", "Penanggung jawab", "Terpenuhi", "Aksi"], a.map(function (r) {
          var i = r.info || {}, g = r.ringkas || {}, ak = h("span"), lh = h("button", { type: "button", "class": "ed-btn", "aria-label": "Lihat hasil " + (i.nama || r.id), teks: "Lihat" }), hp = h("button", { type: "button", "class": "ed-btn", "aria-label": "Hapus hasil " + (i.nama || r.id), teks: "Hapus" });
          lh.addEventListener("click", function () { lihat(r.id); }); hp.addEventListener("click", function () { if (confirm("Hapus hasil ini secara permanen?")) DB.hapusHasil(r.id).then(function () { toast("Hasil dihapus."); muat(); }, function (e) { toast(e.message, true); }); });
          ak.appendChild(lh); ak.appendChild(hp);
          return [tgl(r.created_at), ((i.kode ? i.kode + " " : "") + (i.nama || "-")), i.prodi || "-", i.pjNama || "-", (g.y || 0) + " dari " + ((g.y || 0) + (g.n || 0)) + " (" + (g.p || 0) + "%)", ak];
        })));
      }, function (e) { info.textContent = "Gagal memuat hasil: " + e.message + ". Pastikan SQL Tahap 2 sudah dijalankan."; });
    }
    function lihat(id) {
      DB.detailHasil(id).then(function (r) {
        var i = r.info || {}, g = r.ringkas || {}, d = r.data || {}, x = h("div");
        x.appendChild(h("p", { teks: tgl(r.created_at) + ". Penanggung jawab: " + (i.pjNama || "-") + ". Cakupan: " + (g.cov || 0) + "% butir relevan diperiksa; " + (g.y || 0) + " terpenuhi, " + (g.n || 0) + " belum terpenuhi, " + (g.na || 0) + " tidak berlaku, " + (g.k || 0) + " belum diperiksa." }));
        x.appendChild(tabel(["Kelompok", "Butir", "Status", "Catatan atau bukti"], (d.rincian || []).map(function (z) { return [z.g, z.t, STL[z.s || ""], z.c || ""]; })));
        dlg("Rincian hasil: " + (i.nama || "-"), x, [["Buka di checklist", function () { CEKLIS.pakai({ info: r.info, cek: d.cek, cat: d.cat, pilih: d.pilih, peran: d.peran }); location.hash = "#/ceklis"; location.reload(); return false; }], ["Unduh CSV", function () { unduhCsv([["Kelompok", "Butir", "Status", "Catatan atau bukti"]].concat((d.rincian || []).map(function (z) { return [z.g, z.t, STL[z.s || ""], z.c || ""]; })), "hasil-" + id.slice(0, 8) + ".csv"); return false; }]]);
      }, function (e) { toast(e.message, true); });
    }
    dlg("Hasil pemeriksaan", w, [["Unduh ringkasan (.csv)", function () { unduhCsv([["Tanggal", "Mata kuliah", "Prodi", "Penanggung jawab", "Terpenuhi", "Belum terpenuhi", "Tidak berlaku", "Belum diperiksa", "Persen terpenuhi"]].concat(data.map(function (r) { var i = r.info || {}, g = r.ringkas || {}; return [tgl(r.created_at), (i.kode ? i.kode + " " : "") + (i.nama || ""), i.prodi || "", i.pjNama || "", g.y, g.n, g.na, g.k, g.p]; })), "ringkasan-hasil.csv"); return false; }]]); muat();
  }
  function kontak() {
    var K = klon((H.kontak && H.kontak.length) ? H.kontak : window.ADMIN.kontak()), w = h("div"), wr = h("div");
    function gb() { wr.textContent = ""; K.forEach(function (c, i) { var fs = grup("Kontak " + (i + 1)); [["Nama unit", "nama"], ["Peran", "peran"], ["Email", "email"], ["Telepon", "telepon"], ["Jam layanan", "jam"]].forEach(function (f) { var x = h("input", { type: f[1] === "email" ? "email" : "text", "class": "fld", value: c[f[1]] || "" }); x.addEventListener("input", function () { c[f[1]] = x.value; }); fs.appendChild(lbl(f[0], x, uid())); }); var d = h("div"); ctl(d, K, i, gb, "kontak"); fs.appendChild(d); wr.appendChild(fs); }); }
    w.appendChild(wr); w.appendChild(tbtn("+ Tambah kontak", function () { K.push({ nama: "", peran: "", email: "", telepon: "", jam: "" }); gb(); })); gb();
    dlg("Edit kontak", w, [["Simpan", function () { H.kontak = K.filter(function (c) { return (c.nama || "").trim(); }); simpanDoc(true); return false; }]]);
  }

  window.addEventListener("hashchange", function () { if (E && location.hash !== E.hash) selesai(); });
  window.addEventListener("beforeunload", function (e) { if (E && E.dirty) { e.preventDefault(); e.returnValue = ""; } });
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[href^='#/']"); if (E && a && !e.defaultPrevented) { if (E.dirty && !confirm("Perubahan belum disimpan. Tinggalkan halaman ini?")) { e.preventDefault(); e.stopPropagation(); return; } selesai(); } }, true);
  window.addEventListener("DOMContentLoaded", function () { var t = sessionStorage.getItem("hb-toast"); if (t) { sessionStorage.removeItem("hb-toast"); setTimeout(function () { toast(t); }, 300); } });
  window.EDITOR = { aktif: DB.aktif, masuk: masuk, keluar: keluar, status: status, edit: edit, kelola: kelola, hasil: hasil, kriteria: kriteria, kontak: kontak, cadangan: cadangan, petunjuk: petunjuk, hubung: function (a) { ULANG = a.ulang; } };
})();
