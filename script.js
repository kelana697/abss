/* =========================================================
   SCRIPT.JS
   Fungsi-fungsi kecil yang dipakai berulang di beberapa halaman.
   Fungsi yang KHUSUS untuk satu halaman saja (misalnya logika
   chat atau absensi) sengaja ditulis langsung di dalam halaman
   itu ("dashboard.js" versi kamu nanti), supaya gampang ditemukan.
   ========================================================= */

/**
 * Menampilkan tanggal hari ini dalam Bahasa Indonesia,
 * contoh: "Rabu, 22 Juli 2026".
 * Dipakai di halaman dashboard untuk teks sapaan.
 */
function tampilkanTanggalHariIni(idElemen) {
  const elemen = document.getElementById(idElemen);
  if (!elemen) return;

  const hariIni = new Date();
  const opsi = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  elemen.textContent = hariIni.toLocaleDateString("id-ID", opsi);
}

/**
 * Membuat sekelompok tombol filter (misalnya tab "Semua / Selesai / Belum")
 * bisa saling aktif-nonaktif, dan menyembunyikan/menampilkan kartu
 * berdasarkan atribut data-status pada kartu tersebut.
 *
 * selectorTombol : class untuk semua tombol filter, contoh ".filter-tab"
 * selectorKartu   : class untuk semua kartu yang mau difilter, contoh ".task-card"
 */
function aktifkanFilter(selectorTombol, selectorKartu) {
  const tombolList = document.querySelectorAll(selectorTombol);

  tombolList.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      // Hapus class "active" dari semua tombol, lalu tambahkan ke yang diklik
      tombolList.forEach(function (t) { t.classList.remove("active"); });
      tombol.classList.add("active");

      const filterValue = tombol.getAttribute("data-filter");
      const kartuList = document.querySelectorAll(selectorKartu);

      kartuList.forEach(function (kartu) {
        const cocok = filterValue === "semua" || kartu.getAttribute("data-status") === filterValue;
        kartu.style.display = cocok ? "" : "none";
      });
    });
  });
}
