// RUMAH TANGGA — satu sumber angka contoh untuk seluruh situs.
// Keluarga contoh: Budi & Sari, 4 orang, Jakarta. SEMUA angka di sini contoh,
// dihitung sekali di file ini supaya setiap halaman menampilkan angka yang sama.
// Satu-satunya rujukan publik: aturan 50/30/20 dari buku "All Your Worth"
// (Elizabeth Warren & Amelia Warren Tyagi, 2005).

const DATA = {
  household: {
    name: "Budi & Sari",
    members: 4,
    city: "Jakarta",
    month: "November 2026",
    income: 8000000,
  },
  // Alokasi 50/30/20 dari penghasilan.
  plan: {
    needs: {
      label: "Kebutuhan",
      pct: 50,
      items: [
        { name: "Sewa rumah", amount: 1500000 },
        { name: "Listrik & internet", amount: 450000 },
        { name: "Belanja dapur", amount: 1200000 },
        { name: "Transport", amount: 500000 },
        { name: "Kesehatan", amount: 150000 },
        { name: "Pendidikan", amount: 200000 },
      ],
    },
    wants: {
      label: "Keinginan",
      pct: 30,
      items: [
        { name: "Makan di luar", amount: 600000 },
        { name: "Hiburan & langganan", amount: 350000 },
        { name: "Pakaian", amount: 300000 },
        { name: "Liburan", amount: 400000 },
        { name: "Hobi", amount: 250000 },
        { name: "Jajan anak", amount: 200000 },
        { name: "Lain-lain", amount: 300000 },
      ],
    },
    savings: {
      label: "Tabungan",
      pct: 20,
      items: [
        { name: "Dana darurat", amount: 800000 },
        { name: "Investasi", amount: 500000 },
        { name: "Tabungan pendidikan", amount: 300000 },
      ],
    },
  },
  // 14 pengeluaran tercatat 1–21 November 2026.
  // Total Rp4.154.000 = kebutuhan Rp3.580.000 + keinginan Rp574.000.
  expenses: [
    { date: "2026-11-01", name: "Sewa rumah November", category: "Sewa", group: "needs", amount: 1500000 },
    { date: "2026-11-02", name: "Belanja pasar mingguan", category: "Dapur", group: "needs", amount: 210000 },
    { date: "2026-11-03", name: "Bensin motor & mobil", category: "Transport", group: "needs", amount: 300000 },
    { date: "2026-11-04", name: "Listrik PLN", category: "Tagihan", group: "needs", amount: 300000 },
    { date: "2026-11-04", name: "Internet rumah", category: "Tagihan", group: "needs", amount: 150000 },
    { date: "2026-11-06", name: "Langganan streaming", category: "Hiburan", group: "wants", amount: 149000 },
    { date: "2026-11-08", name: "Buku sekolah anak", category: "Pendidikan", group: "needs", amount: 225000 },
    { date: "2026-11-09", name: "Belanja supermarket", category: "Dapur", group: "needs", amount: 195000 },
    { date: "2026-11-10", name: "Tol & parkir", category: "Transport", group: "needs", amount: 200000 },
    { date: "2026-11-11", name: "Vitamin & obat", category: "Kesehatan", group: "needs", amount: 150000 },
    { date: "2026-11-13", name: "Makan malam keluarga", category: "Makan di luar", group: "wants", amount: 185000 },
    { date: "2026-11-14", name: "Nonton bioskop", category: "Hiburan", group: "wants", amount: 240000 },
    { date: "2026-11-16", name: "Kursus online anak", category: "Pendidikan", group: "needs", amount: 150000 },
    { date: "2026-11-19", name: "Belanja pasar mingguan", category: "Dapur", group: "needs", amount: 200000 },
  ],
  // Tren 6 bulan: tiap bulan pengeluaran + tabungan = Rp8.000.000.
  // Total tabungan Jun–Nov = Rp10.010.000.
  trend: [
    { month: "Jun", spent: 6250000, saved: 1750000 },
    { month: "Jul", spent: 6300000, saved: 1700000 },
    { month: "Agu", spent: 6320000, saved: 1680000 },
    { month: "Sep", spent: 6360000, saved: 1640000 },
    { month: "Okt", spent: 6360000, saved: 1640000 },
    { month: "Nov", spent: 6400000, saved: 1600000 },
  ],
  // Dana darurat: target 3x penghasilan.
  emergency: { target: 24000000, saved: 9600000, monthly: 800000 },
  // Angka panduan (konsisten dengan alokasi di atas).
  guides: {
    groceryMonthly: 1200000,
    groceryWeekly: 300000,
    streamingMonthly: 149000,
    streamingYearly: 1788000,
  },
};

function sumItems(items) {
  return items.reduce((t, it) => t + it.amount, 0);
}
function sumExpenses(list, group) {
  return list
    .filter((e) => !group || e.group === group)
    .reduce((t, e) => t + e.amount, 0);
}
function byCategory(list) {
  const out = {};
  for (const e of list) out[e.category] = (out[e.category] || 0) + e.amount;
  return out;
}
