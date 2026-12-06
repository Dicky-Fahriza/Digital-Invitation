/* ===== EDIT DATA UNDANGAN DI SINI ===== */
const CONFIG = {
  groomNick: "Dicky",
  brideNick: "Nada",
  groomFull: "Dicky Fahriza, S.Kom.",
  brideFull: "Firyal Nada Salsabila Agung, M.Si.",
  groomParents: "Putra dari Bapak ... & Ibu ...",
  brideParents: "Putri dari Bapak ... & Ibu ...",
  groomPhoto: "img/foto-dicky.jpeg",
  bridePhoto: "img/foto-nada.jpeg",
  coverImage: "",   // contoh: "img/cover.jpg"
  heroImage: "",
  music: "audio/beautiful-in-white.mp3", // nama file tanpa spasi/kurung agar aman di hosting
  musicTitle: "Beautiful In White · Shane Filan", // tampil sebentar saat lagu mulai ("" untuk mematikan)
  weddingDate: "2027-11-27T11:00:00+08:00", // WITA, disamakan dengan jam acara pertama (target countdown & kalender)
  quote: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
  quoteSrc: "QS. Ar-Rum (30) : 21",
  quote2: "“Dan segala sesuatu Kami ciptakan berpasang-pasangan agar kamu mengingat (kebesaran Allah).”",
  quote2Src: "QS. Adz-Dzariyat (51) : 49",
  // Doa untuk pengantin (HR. Abu Dawud dan At-Tirmidzi), ditampilkan di bagian penutup
  prayerAr: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  prayerLatin: "Barakallahu laka wa baraka 'alaika wa jama'a bainakuma fii khair.",
  prayerId: "Semoga Allah memberkahimu, memberkahi atasmu, dan mempersatukan kalian berdua dalam kebaikan.",
  // Section peta
  regionIntro: "Terpisah ribuan kilometer, kami dipertemukan di Jakarta. Dua daerah, dua budaya, satu tujuan: membangun rumah tangga yang sakinah, mawaddah, warahmah.",
  events: [
    // origin: "makassar" (acara di pihak mempelai wanita) | "bengkulu" (pihak mempelai pria)
    // mapQuery: nama tempat + kota, atau koordinat "-5.1477,119.4327". Peta tertanam otomatis dari sini.
    { origin: "makassar", title: "Resepsi Adat", day: "Sabtu | 27 . 11 . 2027", time: "Pukul 11.00 WITA - selesai", place: "Nama Gedung, Makassar", mapQuery: "Makassar, Sulawesi Selatan" }
  ],
  storyTagline: "Setiap kisah cinta itu indah, tetapi kisah kami adalah favorit kami.",
  story: [
    // date: bulan dan tahun momen (kosongkan "" kalau tidak mau ditampilkan)
    { date: "Bulan Tahun", title: "Awal Bertemu", text: "Kami berasal dari dua daerah yang berbeda, lalu dipertemukan di Jakarta." },
    { date: "Bulan Tahun", title: "Menjalani Jarak", text: "Setelah dipertemukan di Jakarta, kami harus menjalani hubungan jarak jauh. Jarak tidak selalu mudah, tetapi lewat pesan singkat, panggilan video, dan doa yang tak pernah putus, kami belajar saling percaya dan saling menjaga. Jarak justru menguatkan keyakinan kami untuk melangkah bersama." },
    { date: "Bulan Tahun", title: "Lamaran", text: "Ceritakan momen lamaran." }
  ],
  // muncul di cover di bawah nama tamu (kosongkan "" untuk menyembunyikan)
  guestApology: "Mohon maaf apabila terdapat kesalahan penulisan nama maupun gelar.",
  onlyInvited: false, // true: form RSVP hanya muncul untuk tamu yang membuka link dengan ?to=Nama
  // gallery: "img/1.jpg" biasa, atau { src, crop } untuk memotong foto kolase 2x2
  // crop: "tl" kiri atas | "tr" kanan atas | "bl" kiri bawah | "br" kanan bawah
  gallery: [
    { src: "img/foto-kita.jpeg", crop: "tl" },
    { src: "img/foto-kita.jpeg", crop: "tr" },
    { src: "img/foto-kita.jpeg", crop: "bl" },
    { src: "img/foto-kita.jpeg", crop: "br" }
  ],
  giftText: "Tanpa mengurangi rasa hormat, kehadiran dan doa restu Bapak/Ibu/Saudara/i sudah lebih dari cukup bagi kami. Namun bila berkenan memberikan tanda kasih, dapat melalui:",
  gifts: [
    { bank: "Bank BCA", number: "0000000000", name: "a.n. Nama Penerima" },
    { bank: "Bank BSI", number: "1111111111", name: "a.n. Nama Penerima" }
  ],
  // Turut mengundang. ⚠️ SEMUA NAMA DI BAWAH MASIH CONTOH, WAJIB DIGANTI SEBELUM UNDANGAN DISEBAR.
  // Satu daftar gabungan kedua keluarga. Kosongkan ([]) untuk menyembunyikan section ini.
  coInviters: [
    "Bapak Anies Baswedan & Keluarga",
    "Bapak Ahmad Contoh & Ibu Siti Contoh",
    "Bapak Andi Contoh & Ibu Hj. Nurul Contoh",
    "Bapak Budi Contoh & Ibu Rina Contoh",
    "Bapak Muh. Contoh & Ibu Fatimah Contoh",
    "Bapak H. Daeng Contoh & Ibu Contoh",
    "Keluarga Besar Contoh (Bengkulu)",
    "Keluarga Besar Contoh (Makassar)"
  ],
  closing: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restunya. Atas doa & restunya, kami ucapkan terima kasih."
};
/* ======================================= */

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const C = CONFIG;
const date = new Date(C.weddingDate);

// derived text
const bind = {
  ...C,
  couple: `${C.groomNick} & ${C.brideNick}`,
  dateShort: date.toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " . ")
};
document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = bind[el.dataset.bind] ?? ""; });
document.title = `Pernikahan ${bind.couple}`;
// nama pasangan: nama tebal, tanda & tipis (kontras)
document.querySelectorAll('[data-bind="couple"]').forEach(el => {
  el.innerHTML = `${esc(C.groomNick.trim())} <i class="amp-i">&amp;</i> ${esc(C.brideNick.trim())}`;
});

// monogram inisial (D & N) di layar pembuka, cover, dan penutup
const initial = s => esc((s || "").trim().charAt(0).toUpperCase());
document.querySelectorAll(".mono").forEach(el => { el.innerHTML = `${initial(C.groomNick)}<i>&amp;</i>${initial(C.brideNick)}`; });

// layar pembuka: hilang setelah halaman dimuat (minimal 0,7 detik, maksimal 3,5 detik)
const t0 = Date.now();
let ready = false;
const hideLoader = () => {
  if (ready) return;
  ready = true;
  setTimeout(() => { $("#loader").classList.add("gone"); document.body.classList.add("ready"); }, Math.max(0, 700 - (Date.now() - t0)));
};
addEventListener("load", hideLoader);
setTimeout(hideLoader, 3500);

// guest name from ?to=
const params = new URLSearchParams(location.search);
const to = params.get("to");
if (to) {
  $("#guest").textContent = to;
}
// sementara selalu tampil (juga tanpa ?to=). Untuk hanya tampil saat ada nama tamu, pindahkan baris ini ke dalam blok if (to) di atas.
if (C.guestApology) $("#guestApology").hidden = false;
// ?max=2 membatasi jumlah tamu untuk undangan ini (tanpa ?max: maksimal 10)
const maxParam = parseInt(params.get("max"), 10);
const maxGuests = Math.min(20, Math.max(1, maxParam || 10));
if (maxParam > 0) {
  const note = $("#guestNote");
  note.textContent = maxGuests === 1 ? "Undangan untuk 1 orang" : `Undangan untuk ${maxGuests} orang`;
  note.hidden = false;
}

// images
const setImg = (el, url, prop) => { if (url) el.style.setProperty(prop, `url("${url}")`); };
setImg($("#cover"), C.coverImage, "--cover-img");
setImg($(".hero"), C.heroImage, "--hero-img");
// foto mempelai: kotak disembunyikan selama foto belum diisi
if (C.groomPhoto) $("#groomPhoto").style.backgroundImage = `url("${encodeURI(C.groomPhoto)}")`; else $("#groomPhoto").hidden = true;
if (C.bridePhoto) $("#bridePhoto").style.backgroundImage = `url("${encodeURI(C.bridePhoto)}")`; else $("#bridePhoto").hidden = true;

// events
$("#events").innerHTML = C.events.map(e => `
  <div class="card ev-${esc(e.origin || "")}"><span class="origin">${esc(e.origin || "")}</span><h4>${esc(e.title)}</h4><p>${esc(e.day)}</p><p>${esc(e.time)}</p>
  <p>${esc(e.place)}</p>
  ${e.mapQuery ? `<iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Peta ${esc(e.title)}"
    src="https://maps.google.com/maps?q=${encodeURIComponent(e.mapQuery)}&z=15&output=embed"></iframe>` : ""}
  <a class="btn" href="${esc(e.map || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.mapQuery || e.place))}" target="_blank" rel="noopener">Buka di Google Maps</a></div>`).join("");

// carousel acara: titik penanda posisi
(function () {
  const ev = $("#events");
  if (C.events.length < 2) return;
  const dots = document.createElement("div");
  dots.className = "dots";
  dots.innerHTML = C.events.map(() => "<i></i>").join("");
  ev.after(dots);
  const update = () => {
    const mid = ev.scrollLeft + ev.clientWidth / 2;
    let best = 0, bd = Infinity;
    [...ev.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === best));
    dots.hidden = ev.scrollWidth <= ev.clientWidth + 2;
  };
  ev.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  new ResizeObserver(update).observe(ev);
  dots.addEventListener("click", e => {
    const i = [...dots.children].indexOf(e.target);
    if (i >= 0) ev.children[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });
})();

// turut mengundang
(function () {
  const list = Array.isArray(C.coInviters) ? C.coInviters : [];
  if (!list.length) { $("#sec-turut").hidden = true; return; }
  $("#turutList").innerHTML = list.map(n => `<li>${esc(n)}</li>`).join("");
})();

// story
$("#story").innerHTML = C.story.map(s => `<div>${s.date ? `<small class="when">${esc(s.date)}</small>` : ""}<h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join("");

// gallery (mendukung potongan foto kolase 2x2)
const CROP = { tl: "0% 0%", tr: "100% 0%", bl: "0% 100%", br: "100% 100%" };
const gItem = g => (typeof g === "string" ? { src: g } : g);
const bgStyle = (g, fit) => `background-image:url('${encodeURI(g.src)}');` +
  (g.crop && CROP[g.crop] ? `background-size:200% 200%;background-position:${CROP[g.crop]}` : `background-size:${fit};background-position:center`);
$("#gallery").innerHTML = C.gallery.length
  ? C.gallery.map((g, i) => `<div class="g-item" role="button" tabindex="0" data-i="${i}" aria-label="Foto ${i + 1}" style="${esc(bgStyle(gItem(g), "cover"))}"></div>`).join("")
  : Array.from({ length: 6 }, (_, i) => `<div class="ph">Foto ${i + 1}</div>`).join("");

// gifts
$("#gifts").innerHTML = C.gifts.map(g => `
  <div class="card"><h4>${esc(g.bank)}</h4><p class="rek">${esc(g.number)}</p><p>${esc(g.name)}</p>
  <button class="btn copy" data-n="${esc(g.number)}">Salin</button></div>`).join("");
document.addEventListener("click", e => {
  const b = e.target.closest(".copy");
  if (!b) return;
  navigator.clipboard.writeText(b.dataset.n)
    .then(() => { b.textContent = "Tersalin ✓"; toast("Nomor rekening disalin"); setTimeout(() => b.textContent = "Salin", 1800); })
    .catch(() => toast("Gagal menyalin, salin manual ya"));
});

// toast
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// calendar link
const fmt = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
$("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
  encodeURIComponent("Pernikahan " + bind.couple) + "&dates=" + fmt(date) + "/" + fmt(new Date(+date + 4 * 3600e3));

// countdown
function tick() {
  let diff = Math.max(0, date - new Date());
  const d = Math.floor(diff / 864e5); diff %= 864e5;
  const h = Math.floor(diff / 36e5); diff %= 36e5;
  const m = Math.floor(diff / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  $("#cd-d").textContent = d; $("#cd-h").textContent = h; $("#cd-m").textContent = m; $("#cd-s").textContent = s;
}
tick(); setInterval(tick, 1000);

// open invitation
const audio = $("#bgm"), musicBtn = $("#musicBtn");
let opened = false;
function openInvitation() {
  if (opened) return;
  opened = true;
  $("#cover").classList.add("open");
  $("#slide").classList.add("done");
  document.body.classList.remove("locked");
  $("#main").hidden = false;
  $("#dock").hidden = false;
  observe();
  trackSections();
  if (C.music) {
    audio.src = encodeURI(C.music); musicBtn.hidden = false;
    audio.addEventListener("error", () => { musicBtn.hidden = true; }, { once: true }); // file tidak ada: sembunyikan tombol
    playMusic(true);
  }
  window.scrollTo(0, 0);
  if (navigator.vibrate) navigator.vibrate(15);
}

// geser untuk membuka (tap/Enter juga bisa, untuk aksesibilitas)
const slide = $("#slide"), knob = $("#knob");
let dragging = false, startX = 0, curX = 0;
const maxX = () => slide.clientWidth - knob.offsetWidth - 8;
const moveKnob = x => { curX = x; knob.style.transform = `translateX(${x}px)`; slide.style.setProperty("--p", maxX() ? x / maxX() : 0); };
knob.addEventListener("pointerdown", e => {
  dragging = true; startX = e.clientX - curX; knob.setPointerCapture(e.pointerId); slide.classList.add("drag");
});
knob.addEventListener("pointermove", e => { if (dragging) moveKnob(Math.min(maxX(), Math.max(0, e.clientX - startX))); });
let justDragged = false;
const endDrag = () => {
  if (!dragging) return;
  dragging = false; slide.classList.remove("drag");
  justDragged = curX >= 6; setTimeout(() => { justDragged = false; }, 0);
  if (curX >= maxX() * 0.8) { moveKnob(maxX()); openInvitation(); }
  else if (curX < 6) { moveKnob(maxX()); openInvitation(); } // cukup diketuk juga membuka
  else moveKnob(0);
};
knob.addEventListener("pointerup", endDrag);
knob.addEventListener("pointercancel", () => { dragging = false; slide.classList.remove("drag"); moveKnob(0); });
slide.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); moveKnob(maxX()); openInvitation(); } });

// ketuk di mana saja pada tombol (bukan hanya kenop) juga membuka
slide.addEventListener("click", e => { if (!justDragged && !e.target.closest(".slide-knob")) { moveKnob(maxX()); openInvitation(); } });

// musik: volume naik pelan, judul lagu tampil sebentar, berhenti saat tamu pindah tab/aplikasi
let fadeTimer, pausedByHide = false;
function playMusic(showTitle) {
  clearInterval(fadeTimer);
  audio.volume = 0; // di iPhone volume diatur sistem, jadi fade tidak berpengaruh (lagu tetap diputar)
  audio.play().then(() => {
    musicBtn.classList.add("on");
    if (showTitle && C.musicTitle) setTimeout(() => toast("♪  " + C.musicTitle), 900);
    fadeTimer = setInterval(() => {
      audio.volume = Math.min(0.8, audio.volume + 0.04);
      if (audio.volume >= 0.8) clearInterval(fadeTimer);
    }, 120);
  }).catch(() => musicBtn.classList.remove("on"));
}
musicBtn.addEventListener("click", () => {
  if (audio.paused) playMusic(false);
  else { clearInterval(fadeTimer); audio.pause(); musicBtn.classList.remove("on"); }
});
document.addEventListener("visibilitychange", () => {
  if (!C.music || !opened) return;
  if (document.hidden && !audio.paused) { pausedByHide = true; audio.pause(); musicBtn.classList.remove("on"); }
  else if (!document.hidden && pausedByHide) { pausedByHide = false; playMusic(false); }
});

// bagikan undangan (menu share bawaan HP; di komputer: salin link)
$("#shareBtn").addEventListener("click", async () => {
  const url = location.href.split("?")[0]; // link umum tanpa nama tamu
  const data = { title: document.title, text: `Undangan pernikahan ${bind.couple}`, url };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(url); toast("Link undangan disalin"); }
  } catch (err) {
    if (err && err.name !== "AbortError") toast("Gagal membagikan, salin link dari browser ya");
  }
});

// foto hitam-putih, berubah berwarna saat berada di tengah layar (atau disorot kursor)
const colorIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("color", e.isIntersecting)),
  { rootMargin: "-30% 0px -30% 0px" });
document.querySelectorAll(".g-item, .photo:not([hidden])").forEach(el => colorIO.observe(el));

// scroll reveal (section + elemen anak muncul bergantian)
document.querySelectorAll(".cards, .couple, .gallery, .timeline, .wishes").forEach(group =>
  [...group.children].forEach((el, i) => { el.classList.add("stg"); el.style.setProperty("--i", i); }));
function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

// progres scroll
const bar = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
}, { passive: true });

// menu bawah: tandai section yang sedang dilihat
function trackSections() {
  const links = [...document.querySelectorAll(".dock a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.dataset.sec === e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(a => { const s = document.getElementById(a.dataset.sec); if (s) io.observe(s); });
}

// lightbox galeri
const lb = $("#lightbox"), lbImg = $("#lbImg");
let lbIndex = 0;
const showLb = i => {
  const n = C.gallery.length;
  lbIndex = (i + n) % n;
  lbImg.style.cssText = bgStyle(gItem(C.gallery[lbIndex]), "contain");
  lbImg.setAttribute("aria-label", `Foto ${lbIndex + 1} dari ${n}`);
};
const openLb = i => { showLb(i); lb.hidden = false; document.body.classList.add("locked"); lb.querySelector(".lb-close").focus(); };
const closeLb = () => { lb.hidden = true; document.body.classList.remove("locked"); };
$("#gallery").addEventListener("click", e => { const im = e.target.closest("[data-i]"); if (im) openLb(+im.dataset.i); });
$("#gallery").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.i) openLb(+e.target.dataset.i); });
lb.addEventListener("click", e => {
  if (e.target.closest(".lb-prev")) showLb(lbIndex - 1);
  else if (e.target.closest(".lb-next")) showLb(lbIndex + 1);
  else if (e.target === lb || e.target.closest(".lb-close")) closeLb();
});
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showLb(lbIndex - 1);
  if (e.key === "ArrowRight") showLb(lbIndex + 1);
});
let sx = 0;
lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
});

// RSVP + wishes (disimpan di localStorage; ganti dengan backend/Google Sheets untuk data bersama)
const KEY = "wishes:" + location.pathname;
const load = () => JSON.parse(localStorage.getItem(KEY) || "[]");
const ago = t => {
  if (!t) return "";
  const m = Math.floor((Date.now() - t) / 6e4);
  if (m < 1) return "baru saja";
  if (m < 60) return `${m} menit lalu`;
  if (m < 1440) return `${Math.floor(m / 60)} jam lalu`;
  return `${Math.floor(m / 1440)} hari lalu`;
};
function renderWishes() {
  const list = load().reverse();
  $("#wishes").innerHTML = list.length
    ? list.map(w => `<div class="wish"><span class="av">${esc((w.name || "?").trim().charAt(0).toUpperCase())}</span>
        <div><b>${esc(w.name)}</b><em>${esc(w.attend)}</em><small>${ago(w.t)}</small>${w.msg ? `<p>${esc(w.msg)}</p>` : ""}</div></div>`).join("")
    : `<p class="empty">Belum ada ucapan. Jadilah yang pertama!</p>`;
}

const form = $("#rsvpForm"), note = $("#formNote"), msgBox = form.elements.msg, counter = form.querySelector(".counter");
msgBox.addEventListener("input", () => { counter.textContent = `${msgBox.value.length}/300`; });
// isi nama otomatis dari ?to=
if (to) form.elements.name.value = to;
form.elements.count.max = maxGuests;
// opsional: form RSVP hanya untuk tamu yang membuka link pribadi (?to=)
if (C.onlyInvited && !to) { form.hidden = true; $("#guestOnly").hidden = false; }
// stepper jumlah tamu
form.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => {
  const i = form.elements.count;
  i.value = Math.min(maxGuests, Math.max(1, (+i.value || 1) + +b.dataset.step));
}));
form.addEventListener("submit", e => {
  e.preventDefault();
  note.className = "form-note";
  if (!form.reportValidity()) { note.textContent = "Mohon lengkapi nama dan konfirmasi kehadiran."; note.classList.add("err"); return; }
  const f = Object.fromEntries(new FormData(form));
  f.name = f.name.trim(); f.msg = (f.msg || "").trim(); f.t = Date.now();
  const list = load(); list.push(f);
  localStorage.setItem(KEY, JSON.stringify(list));
  form.reset(); counter.textContent = "0/300"; if (to) form.elements.name.value = to;
  renderWishes();
  note.textContent = f.attend === "Hadir" ? "Terima kasih! Kami tunggu kehadiran Anda 🤍" : "Terima kasih atas konfirmasinya 🤍";
  note.classList.add("ok");
  toast("Konfirmasi terkirim");
  $("#wishes").scrollIntoView({ behavior: "smooth", block: "center" });
});
renderWishes();
