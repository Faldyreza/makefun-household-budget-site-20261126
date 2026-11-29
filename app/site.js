// RUMAH TANGGA — bantuan bersama untuk semua halaman:
// format rupiah, tanggal Indonesia, dan penanda menu aktif.

function fmt(n) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Bentuk singkat jutaan, koma desimal Indonesia: 4154000 -> "Rp4,15 jt".
function fmtJt(n) {
  const jt = n / 1000000;
  const s = jt.toFixed(2).replace(".", ",").replace(/,?0+$/, "");
  return "Rp" + s + " jt";
}

function fmtDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return d + " " + bulan[m - 1] + " " + y;
}

// Tandai tautan menu halaman yang sedang dibuka.
function markNav() {
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });
}

document.addEventListener("DOMContentLoaded", markNav);
