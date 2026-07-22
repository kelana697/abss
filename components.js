/* =========================================================
   COMPONENTS.JS

   INI FILE PALING PENTING UNTUK DIPAHAMI.

   Daripada menulis ulang HTML sidebar & topbar di 13 halaman
   yang berbeda (dashboard, jadwal, tugas, dst), kita simpan
   datanya di sini SEKALI, lalu JavaScript yang "menggambar"
   sidebar itu ke setiap halaman saat halaman dibuka.

   Keuntungan: kalau mau tambah menu baru, cukup ubah di SINI,
   otomatis muncul di semua halaman.

   Cara tahu halaman sedang login sebagai "mahasiswa" atau "pj":
   kita simpan lewat parameter URL, contoh:
   dashboard-mahasiswa.html?role=mahasiswa
   Nanti kita baca parameter itu pakai URLSearchParams.
   ========================================================= */

// Daftar menu untuk role MAHASISWA
const MENU_MAHASISWA = [
  { icon: "fa-house", label: "Dashboard", href: "dashboard-mahasiswa.html" },
  { icon: "fa-calendar-days", label: "Jadwal", href: "jadwal.html" },
  { icon: "fa-list-check", label: "Tugas", href: "tugas.html" },
  { icon: "fa-clipboard-check", label: "Absensi", href: "absensi.html" },
  { icon: "fa-bullhorn", label: "Pengumuman", href: "pengumuman.html" },
  { icon: "fa-book", label: "Materi", href: "materi.html" },
  { icon: "fa-comment-dots", label: "Chat", href: "chat.html" }
];

// Daftar menu untuk role PJ (Penanggung Jawab)
const MENU_PJ = [
  { icon: "fa-house", label: "Dashboard", href: "dashboard-pj.html" },
  { icon: "fa-calendar-days", label: "Jadwal", href: "jadwal.html" },
  { icon: "fa-clipboard-check", label: "Absensi", href: "absensi.html" },
  { icon: "fa-bullhorn", label: "Pengumuman", href: "pengumuman.html" },
  { icon: "fa-book", label: "Materi", href: "materi.html" },
  { icon: "fa-comment-dots", label: "Chat", href: "chat.html" },
  { icon: "fa-users", label: "Daftar mahasiswa", href: "daftar-mahasiswa.html" }
];

// Menu akun, sama untuk kedua role
const MENU_AKUN = [
  { icon: "fa-user", label: "Profil", href: "profil.html" },
  { icon: "fa-gear", label: "Pengaturan", href: "pengaturan.html" }
];

/**
 * Membaca role yang sedang aktif dari parameter URL.
 * Contoh: kalau URL-nya "jadwal.html?role=pj", fungsi ini akan
 * mengembalikan string "pj". Kalau tidak ada, default ke "mahasiswa".
 */
function getActiveRole() {
  const params = new URLSearchParams(window.location.search);
  const role = params.get("role");
  return role === "pj" ? "pj" : "mahasiswa";
}

/**
 * Menambahkan "?role=..." ke sebuah link, supaya role yang sedang
 * aktif tetap terbawa saat pindah ke halaman fitur lain.
 * Ini trik sederhana karena kita belum punya sistem login sungguhan
 * (backend/session). Nanti saat migrasi ke Laravel, cara "mengingat"
 * role akan diganti dengan session/login sungguhan di server.
 */
function withRole(href) {
  return href + "?role=" + getActiveRole();
}

/**
 * Menggambar (render) sidebar ke dalam elemen dengan id "sidebar-container".
 * Dipanggil otomatis saat halaman selesai dimuat, lihat paling bawah file ini.
 */
function renderSidebar() {
  const container = document.getElementById("sidebar-container");
  if (!container) return; // kalau halaman tidak punya sidebar, hentikan fungsi

  const role = getActiveRole();
  const menuUtama = role === "pj" ? MENU_PJ : MENU_MAHASISWA;

  // Nama file halaman yang sedang dibuka, contoh: "jadwal.html"
  const currentPage = window.location.pathname.split("/").pop();

  // Fungsi kecil untuk membuat satu baris menu <li><a>...</a></li>
  function buatMenuItem(item) {
    const isActive = currentPage === item.href ? "active" : "";
    return (
      '<li><a class="' + isActive + '" href="' + withRole(item.href) + '">' +
      '<i class="fa-solid ' + item.icon + '"></i> ' + item.label +
      "</a></li>"
    );
  }

  const menuUtamaHtml = menuUtama.map(buatMenuItem).join("");
  const menuAkunHtml = MENU_AKUN.map(buatMenuItem).join("");

  container.innerHTML =
    '<a class="sidebar-logo" href="' + withRole("dashboard-" + (role === "pj" ? "pj" : "mahasiswa") + ".html") + '">' +
    '<i class="fa-solid fa-graduation-cap"></i><span>ClassSync</span>' +
    "</a>" +
    "<nav>" +
    '<ul class="sidebar-nav">' + menuUtamaHtml + "</ul>" +
    '<p class="nav-group-label">Akun</p>' +
    '<ul class="sidebar-nav">' + menuAkunHtml +
    '<li><a href="login.html"><i class="fa-solid fa-right-from-bracket"></i> Keluar</a></li>' +
    "</ul>" +
    "</nav>";
}

/**
 * Menggambar topbar (search, notifikasi, profil) ke dalam elemen
 * dengan id "topbar-container".
 */
function renderTopbar() {
  const container = document.getElementById("topbar-container");
  if (!container) return;

  const role = getActiveRole();
  const nama = role === "pj" ? "Sinta Rahma" : "Raka Aditya";
  const label = role === "pj" ? "Penanggung Jawab" : "Mahasiswa";
  const inisial = nama.split(" ").map(function (kata) { return kata[0]; }).join("").slice(0, 2);

  container.innerHTML =
    '<button class="hamburger" id="hamburgerBtn"><i class="fa-solid fa-bars"></i></button>' +
    '<div class="topbar-search">' +
    '<i class="fa-solid fa-magnifying-glass"></i>' +
    '<input type="text" placeholder="Cari tugas, jadwal, materi...">' +
    "</div>" +
    '<div class="topbar-actions">' +
    '<div class="icon-btn"><i class="fa-regular fa-bell"></i><span class="dot"></span></div>' +
    '<a class="user-chip" href="' + withRole("profil.html") + '">' +
    '<div class="user-avatar">' + inisial + "</div>" +
    "<div>" +
    '<div class="user-name">' + nama + "</div>" +
    '<div class="user-role">' + label + "</div>" +
    "</div>" +
    "</a>" +
    "</div>";

  // Setelah topbar digambar, baru tombol hamburger-nya benar-benar ada di
  // halaman. Makanya event listener untuk tombol itu kita pasang di sini,
  // bukan langsung saat file JS ini pertama kali dibaca.
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const sidebar = document.getElementById("sidebar-container");
  if (hamburgerBtn && sidebar) {
    hamburgerBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
  }
}

// "DOMContentLoaded" artinya: jalankan kode ini setelah SELURUH
// HTML halaman selesai dibaca oleh browser. Kalau tidak menunggu ini,
// document.getElementById bisa saja belum menemukan elemennya.
document.addEventListener("DOMContentLoaded", function () {
  renderSidebar();
  renderTopbar();
});
