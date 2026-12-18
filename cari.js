/* Pencarian: di mode Handbook mencari isi halaman (dengan sinonim); di mode Checklist menyaring butir. */
(function () {
  var H = window.HANDBOOK, k = document.getElementById("kotakCari"), h = document.getElementById("hasilCari"), idx = null;
  var LEWAT = ["t", "url", "p", "versi", "level", "id", "ikon", "src", "ref", "alt", "jenis"];
  function kumpul(x, o) {
    if (typeof x === "string") o.push(x.replace(/<[^>]+>/g, " "));
    else if (Array.isArray(x)) x.forEach(function (y) { kumpul(y, o); });
    else if (x && typeof x === "object") Object.keys(x).forEach(function (n) { if (LEWAT.indexOf(n) < 0) kumpul(x[n], o); });
  }
  function bangun() {
    idx = [];
    H.menu.forEach(function (b) { [[b.id, b.judul]].concat(b.anak || []).forEach(function (a) { var o = []; kumpul(H.halaman[a[0]], o); idx.push({ id: a[0], judul: a[1], teks: o.join(" ") }); }); });
  }
  function ck() { return location.hash === "#/ceklis"; }
  function cari() {
    var q = k.value.trim().toLowerCase(); h.textContent = "";
    if (ck()) { window.CEKLIS.filter(q); h.hidden = true; return; }
    if (!q) { h.hidden = true; return; }
    if (!idx) bangun();
    var vs = window.HB.varian ? window.HB.varian(q) : [q], r = [];
    idx.forEach(function (x) {
      var t = x.teks.toLowerCase(), j = x.judul.toLowerCase(), s = 0, i = -1;
      vs.forEach(function (v, n) { var a = t.indexOf(v); if (j.indexOf(v) > -1) s += 5; if (a > -1) { s += 1 + Math.min(3, t.split(v).length - 2); if (i < 0) i = a; } });
      if (s) r.push({ x: x, s: s, i: i });
    });
    r.sort(function (a, b) { return b.s - a.s; });
    r.slice(0, 8).forEach(function (e) {
      var li = document.createElement("li"), a = document.createElement("a"), sm = document.createElement("small");
      a.href = "#/" + e.x.id; a.textContent = e.x.judul;
      sm.textContent = e.i > -1 ? "\u2026" + e.x.teks.substr(Math.max(0, e.i - 30), 80) + "\u2026" : "";
      a.appendChild(sm); li.appendChild(a); h.appendChild(li);
    });
    if (!r.length) { var n = document.createElement("li"); n.textContent = "Tidak ada hasil."; h.appendChild(n); }
    h.hidden = false;
  }
  function mode() { k.placeholder = ck() ? "Cari kriteria atau SC..." : "Cari di handbook..."; k.value = ""; h.hidden = true; h.textContent = ""; }
  document.getElementById("formCari").addEventListener("submit", function (e) { e.preventDefault(); cari(); });
  k.addEventListener("input", cari);
  h.addEventListener("click", function () { setTimeout(function () { h.hidden = true; }, 0); });
  window.addEventListener("hashchange", mode); mode();
})();
