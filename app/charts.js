// RUMAH TANGGA — gambar kanvas: donat, batang, dan garis tren.
// Semua gambar digambar dari DATA, tanpa pustaka luar.

const PALETTE = ["#2e6b4f", "#c98a2b", "#3a6ea5", "#b4442c", "#7a9a5b", "#8a6fb0", "#4f8a8a", "#a5694f"];

function setupCanvas(canvas, w, h) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

// Donat belanja per kategori. Label tengah memakai fmtJt ("Rp4,15 jt").
function drawDonut(canvas, entries) {
  const total = entries.reduce((t, e) => t + e.value, 0);
  const ctx = setupCanvas(canvas, 300, 300);
  const cx = 150, cy = 150, r = 118, inner = 74;
  let a = -Math.PI / 2;
  entries.forEach((e, i) => {
    const sweep = (e.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fffdf6";
  ctx.fill();
  ctx.fillStyle = "#1f4d38";
  ctx.font = "800 24px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(fmtJt(total), cx, cy - 2);
  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#5d6b58";
  ctx.fillText("terpakai 1–21 Nov", cx, cy + 20);
  const legend = document.getElementById("donut-legend");
  if (legend) {
    legend.innerHTML = entries.map((e, i) =>
      "<li><span><span class=\"dot\" style=\"background:" + PALETTE[i % PALETTE.length] + "\"></span>" +
      e.label + "</span><b>" + fmt(e.value) + "</b></li>").join("");
  }
}

// Batang belanja per kategori, diurutkan dari yang terbesar.
function drawBars(canvas, entries) {
  const sorted = entries.slice().sort((a, b) => b.value - a.value);
  const ctx = setupCanvas(canvas, 640, 320);
  const max = Math.max.apply(null, sorted.map((e) => e.value));
  const left = 110, top = 14, gap = 8;
  const bh = (320 - top - 24 - gap * (sorted.length - 1)) / sorted.length;
  sorted.forEach((e, i) => {
    const y = top + i * (bh + gap);
    const w = (e.value / max) * (640 - left - 90);
    ctx.fillStyle = "#22301f";
    ctx.font = "13px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(e.label, left - 8, y + bh / 2 + 4);
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(left, y, w, bh);
    ctx.fillStyle = "#22301f";
    ctx.textAlign = "left";
    ctx.fillText(fmt(e.value), left + w + 6, y + bh / 2 + 4);
  });
}

// Garis tren 6 bulan: pengeluaran (hijau) dan tabungan (kuning).
function drawTrend(canvas, months) {
  const ctx = setupCanvas(canvas, 640, 300);
  const left = 56, right = 16, top = 16, bottom = 280;
  const max = 8000000;
  const x = (i) => left + (i * (640 - left - right)) / (months.length - 1);
  const y = (v) => bottom - (v / max) * (bottom - top);
  ctx.strokeStyle = "#e3dcc8";
  ctx.fillStyle = "#5d6b58";
  ctx.font = "12px sans-serif";
  [0, 2000000, 4000000, 6000000, 8000000].forEach((v) => {
    ctx.beginPath();
    ctx.moveTo(left, y(v));
    ctx.lineTo(640 - right, y(v));
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(fmtJt(v), left - 6, y(v) + 4);
  });
  const line = (key, color) => {
    ctx.beginPath();
    months.forEach((m, i) => { i ? ctx.lineTo(x(i), y(m[key])) : ctx.moveTo(x(i), y(m[key])); });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.lineWidth = 1;
    months.forEach((m, i) => {
      ctx.beginPath();
      ctx.arc(x(i), y(m[key]), 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
  };
  line("spent", "#2e6b4f");
  line("saved", "#c98a2b");
  ctx.fillStyle = "#22301f";
  ctx.textAlign = "center";
  months.forEach((m, i) => ctx.fillText(m.month, x(i), 296));
}
