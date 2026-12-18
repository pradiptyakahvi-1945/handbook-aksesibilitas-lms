/* Pembantu untuk menulis konten: tautan WCAG/Understanding, sumber standar, makalah, dan hukum. */
window.HB = (function () {
  var U = function (s) { return "https://www.w3.org/WAI/WCAG22/Understanding/" + s + ".html"; };
  var T = function (a) { return "https://www.w3.org/TR/WCAG22/#" + a; };
  var K = function (kat, id) { return "https://www.w3.org/WAI/WCAG22/Techniques/" + kat + "/" + id; };

  /* Kriteria keberhasilan WCAG 2.2: [nomor, nama Inggris, slug] */
  var SC = {
    "1.1.1": ["Non-text Content", "non-text-content"],
    "1.3.1": ["Info and Relationships", "info-and-relationships"],
    "1.3.2": ["Meaningful Sequence", "meaningful-sequence"],
    "1.3.3": ["Sensory Characteristics", "sensory-characteristics"],
    "1.4.1": ["Use of Color", "use-of-color"],
    "1.4.3": ["Contrast (Minimum)", "contrast-minimum"],
    "1.4.4": ["Resize Text", "resize-text"],
    "1.4.5": ["Images of Text", "images-of-text"],
    "1.4.8": ["Visual Presentation", "visual-presentation"],
    "1.4.10": ["Reflow", "reflow"],
    "1.4.11": ["Non-text Contrast", "non-text-contrast"],
    "1.4.12": ["Text Spacing", "text-spacing"],
    "2.4.7": ["Focus Visible", "focus-visible"],
    "1.2.1": ["Audio-only and Video-only (Prerecorded)", "audio-only-and-video-only-prerecorded"],
    "1.2.2": ["Captions (Prerecorded)", "captions-prerecorded"],
    "1.2.3": ["Audio Description or Media Alternative (Prerecorded)", "audio-description-or-media-alternative-prerecorded"],
    "1.2.5": ["Audio Description (Prerecorded)", "audio-description-prerecorded"],
    "1.4.2": ["Audio Control", "audio-control"],
    "2.1.2": ["No Keyboard Trap", "no-keyboard-trap"],
    "2.4.3": ["Focus Order", "focus-order"],
    "3.2.2": ["On Input", "on-input"],
    "3.3.1": ["Error Identification", "error-identification"],
    "3.3.2": ["Labels or Instructions", "labels-or-instructions"],
    "1.3.5": ["Identify Input Purpose", "identify-input-purpose"],
    "2.5.8": ["Target Size (Minimum)", "target-size-minimum"],
    "4.1.2": ["Name, Role, Value", "name-role-value"],
    "4.1.3": ["Status Messages", "status-messages"],
    "2.1.1": ["Keyboard", "keyboard"],
    "2.4.2": ["Page Titled", "page-titled"],
    "2.4.4": ["Link Purpose (In Context)", "link-purpose-in-context"],
    "2.4.6": ["Headings and Labels", "headings-and-labels"],
    "2.4.9": ["Link Purpose (Link Only)", "link-purpose-link-only"],
    "2.4.10": ["Section Headings", "section-headings"],
    "3.1.1": ["Language of Page", "language-of-page"],
    "3.1.2": ["Language of Parts", "language-of-parts"],
    "3.1.3": ["Unusual Words", "unusual-words"],
    "3.1.5": ["Reading Level", "reading-level"],
    "1.2.4": ["Captions (Live)", "captions-live"],
    "1.4.13": ["Content on Hover or Focus", "content-on-hover-or-focus"],
    "2.2.2": ["Pause, Stop, Hide", "pause-stop-hide"],
    "2.5.3": ["Label in Name", "label-in-name"],
    "3.3.4": ["Error Prevention (Legal, Financial, Data)", "error-prevention-legal-financial-data"],
    "2.2.1": ["Timing Adjustable", "timing-adjustable"],
    "2.3.1": ["Three Flashes or Below Threshold", "three-flashes-or-below-threshold"],
    "2.4.11": ["Focus Not Obscured (Minimum)", "focus-not-obscured-minimum"],
    "2.5.7": ["Dragging Movements", "dragging-movements"],
    "3.2.6": ["Consistent Help", "consistent-help"],
    "3.3.7": ["Redundant Entry", "redundant-entry"],
    "3.3.8": ["Accessible Authentication (Minimum)", "accessible-authentication-minimum"]
  };

  var PAPER = {
    campo: { jenis: "Makalah", judul: "Accessibility of university websites worldwide: a systematic literature review", url: "https://consensus.app/papers/details/w:e6aa0199-a1c1-4f6c-8ad6-fcc6d8bfe256/?utm_source=claude_desktop", ket: "Campoverde-Molina dkk. (2021), Universal Access in the Information Society." }
  };

  var UU = { jenis: "Hukum", judul: "UU Nomor 8 Tahun 2016 tentang Penyandang Disabilitas, Pasal 24 (hak memperoleh informasi melalui media yang mudah diakses)", url: "https://peraturan.go.id/files/uu8-2016bt.pdf" };
  var PLD = { jenis: "Unit UB", judul: "Disability Services Subdirectorate, Universitas Brawijaya", url: "https://pld.ub.ac.id/en/", ket: "Mencantumkan layanan pembuatan materi ajar yang aksesibel untuk dosen." };

  function wcag(nos) {
    return nos.map(function (n) { return { teks: "WCAG 2.2, SC " + n + " " + SC[n][0], url: T(SC[n][1]) }; });
  }
  function rujukan(nos, tambahan) {
    var item = wcag(nos).concat(nos.map(function (n) { return { teks: "Understanding SC " + n + " " + SC[n][0] + " (penjelasan resmi W3C)", url: U(SC[n][1]) }; }));
    (tambahan || []).forEach(function (t) { item.push({ teks: t[0], url: t[1] }); });
    return { t: "rujukan", judul: "Rujukan WCAG", item: item };
  }
  function sumber(nos, makalah, lain) {
    var s = nos.map(function (n) { return { jenis: "Standar", judul: "WCAG 2.2, SC " + n + " " + SC[n][0], url: U(SC[n][1]), ket: "Penjelasan resmi W3C WAI." }; });
    (lain || []).forEach(function (x) { s.push(x); });
    s.push(UU); s.push(PLD);
    (makalah || []).forEach(function (m) { if (PAPER[m]) s.push(PAPER[m]); });
    return s;
  }
  function pembanding() { return { t: "kosong" }; }
  function verifBrone(langkah, gambar) {
    return [
      { t: "catatan", judul: "Perlu diverifikasi", teks: ["Langkah di BRONE belum diverifikasi langsung pada akun dosen. Lengkapi dan sertakan tangkapan layar setelah dicoba."] },
      { t: "ol", item: langkah },
      { t: "gambar", alt: gambar[0], deskripsi: gambar[1] }
    ];
  }
  function tandai(id) { window.HANDBOOK.siap[id] = true; }

  return { U: U, T: T, K: K, SC: SC, PAPER: PAPER, UU: UU, PLD: PLD, rujukan: rujukan, sumber: sumber, pembanding: pembanding, verifBrone: verifBrone, tandai: tandai };
})();
