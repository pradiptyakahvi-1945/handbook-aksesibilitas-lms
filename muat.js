/* Memuat konten online (handbook, kriteria checklist, kontak, hasil yang dibuka lewat tautan) sebelum aplikasi dimulai. Bila gagal, memakai konten bawaan. */
(function () {
  var H = window.HANDBOOK, m = document.getElementById("konten");
  window.HB_BAWAAN = JSON.stringify({ menu: H.menu, halaman: H.halaman });
  function muat(src) { return new Promise(function (ok) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ok; document.body.appendChild(s); }); }
  function mulai() { muat("js/app.js").then(function () { return muat("js/cari.js"); }); }
  function migrasi() {
    var baw = JSON.parse(window.HB_BAWAAN);
    H.menu.forEach(function (b) {
      var h = H.halaman[b.id]; if (!b.anak || !h || !h.blok) return;
      h.blok = h.blok.map(function (x) { return x.t === "rujukan" && x.judul === "Pilih subbab" ? { t: "hub", id: b.id } : x; });
      b.anak.forEach(function (a) { var p = H.halaman[a[0]], q = baw.halaman[a[0]]; if (p && !p.ringkas && q && q.ringkas) p.ringkas = q.ringkas; });
    });
  }
  function pesan(t) { setTimeout(function () { if (m) { var p = document.createElement("p"); p.setAttribute("role", "alert"); p.className = "galat"; p.textContent = t; m.insertBefore(p, m.firstChild); } }, 400); }
  function hasilParam() {
    var k = (location.search.match(/[?&]hasil=([0-9a-f-]{36})/i) || [])[1]; if (!k) return;
    return window.DB.ambilHasil(k).then(function (r) { window.CEKLIS.pakai({ info: r.info, cek: r.data.cek, cat: r.data.cat, pilih: r.data.pilih, peran: r.data.peran }); location.hash = "#/ceklis"; }).catch(function (e) { pesan("Hasil tidak dapat dibuka: " + e.message); });
  }
  if (!window.DB.ada()) { window.HB_STATUS = "tanpa-konfigurasi"; mulai(); return; }
  if (m) { m.setAttribute("aria-busy", "true"); m.textContent = "Memuat konten…"; }
  window.DB.bacaSemua().then(function (a) {
    var hb = a.filter(function (x) { return x.id === "handbook"; })[0], ck = a.filter(function (x) { return x.id === "ceklis"; })[0];
    if (hb && hb.data && hb.data.menu && hb.data.halaman) {
      H.menu = hb.data.menu; H.halaman = hb.data.halaman; if (hb.data.kontak) H.kontak = hb.data.kontak;
      Object.keys(H.halaman).forEach(function (k) { H.siap[k] = true; }); migrasi(); window.HB_STATUS = "online"; window.HB_DIUBAH = hb.updated_at;
    } else window.HB_STATUS = "kosong";
    if (ck && ck.data && ck.data.grup) window.CEKLIS.setG(ck.data.grup);
  }).catch(function () { window.HB_STATUS = "luring"; }).then(hasilParam).then(function () { if (m) m.removeAttribute("aria-busy"); mulai(); });
})();
