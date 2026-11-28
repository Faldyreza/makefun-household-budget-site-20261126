/* RUMAH TANGGA — data contoh keluarga Indonesia.
   Semua angka adalah CONTOH yang aritmetikanya konsisten penuh:
   penghasilan Rp8.000.000 = kebutuhan Rp4.000.000 + keinginan Rp2.400.000
   + tabungan Rp1.600.000. Pengeluaran tercatat 1–21 Nov 2026 berjumlah
   Rp4.154.000 (kebutuhan Rp3.580.000 + keinginan Rp574.000); ditambah
   tabungan Rp1.600.000 dan sisa kas Rp2.246.000 = Rp8.000.000. */
(function () {
  'use strict';

  var DATA = {
    household: {
      name: 'Keluarga Budi & Sari',
      members: '4 orang (2 anak)',
      city: 'Jakarta',
      month: 'November 2026',
      asOf: '21 November 2026',
      income: 8000000
    },
    /* Rencana 50/30/20 dari penghasilan Rp8.000.000. */
    plan: {
      needs: [
        { label: 'Sewa rumah', amount: 1500000 },
        { label: 'Listrik & internet', amount: 450000 },
        { label: 'Belanja dapur', amount: 1200000 },
        { label: 'Transport', amount: 500000 },
        { label: 'Kesehatan', amount: 150000 },
        { label: 'Pendidikan anak', amount: 200000 }
      ],
      wants: [
        { label: 'Makan di luar', amount: 600000 },
        { label: 'Hiburan & langganan', amount: 350000 },
        { label: 'Pakaian', amount: 300000 },
        { label: 'Liburan', amount: 400000 },
        { label: 'Hobi', amount: 250000 },
        { label: 'Jajan anak', amount: 200000 },
        { label: 'Lain-lain', amount: 300000 }
      ],
      savings: [
        { label: 'Dana darurat', amount: 800000 },
        { label: 'Investasi', amount: 500000 },
        { label: 'Tabungan pendidikan', amount: 300000 }
      ]
    },
    /* 14 pengeluaran tercatat, 1–21 November 2026. Jumlah: Rp4.154.000. */
    expenses: [
      { date: '2026-11-01', label: 'Sewa rumah', category: 'Sewa', group: 'needs', amount: 1500000 },
      { date: '2026-11-02', label: 'Belanja pasar mingguan', category: 'Dapur', group: 'needs', amount: 285000 },
      { date: '2026-11-03', label: 'Listrik PLN', category: 'Tagihan', group: 'needs', amount: 210000 },
      { date: '2026-11-05', label: 'Bensin motor', category: 'Transport', group: 'needs', amount: 120000 },
      { date: '2026-11-07', label: 'Makan di luar keluarga', category: 'Makan di luar', group: 'wants', amount: 185000 },
      { date: '2026-11-10', label: 'Belanja dapur', category: 'Dapur', group: 'needs', amount: 320000 },
      { date: '2026-11-12', label: 'Langganan streaming', category: 'Hiburan', group: 'wants', amount: 149000 },
      { date: '2026-11-14', label: 'Buku & alat tulis anak', category: 'Pendidikan', group: 'needs', amount: 175000 },
      { date: '2026-11-15', label: 'Internet rumah', category: 'Tagihan', group: 'needs', amount: 240000 },
      { date: '2026-11-16', label: 'Ojek online', category: 'Transport', group: 'needs', amount: 250000 },
      { date: '2026-11-18', label: 'SPP anak', category: 'Pendidikan', group: 'needs', amount: 200000 },
      { date: '2026-11-19', label: 'Obat & vitamin', category: 'Kesehatan', group: 'needs', amount: 150000 },
      { date: '2026-11-20', label: 'Parkir & tol', category: 'Transport', group: 'needs', amount: 130000 },
      { date: '2026-11-21', label: 'Bioskop keluarga', category: 'Hiburan', group: 'wants', amount: 240000 }
    ],
    /* Tren 6 bulan: pengeluaran + tabungan = Rp8.000.000 setiap bulan.
       November adalah proyeksi akhir bulan (tercatat Rp4.154.000 + sisa Rp2.246.000). */
    trend: [
      { month: 'Jun 2026', spending: 6450000, saving: 1550000 },
      { month: 'Jul 2026', spending: 6120000, saving: 1880000 },
      { month: 'Agu 2026', spending: 6780000, saving: 1220000 },
      { month: 'Sep 2026', spending: 5940000, saving: 2060000 },
      { month: 'Okt 2026', spending: 6300000, saving: 1700000 },
      { month: 'Nov 2026*', spending: 6400000, saving: 1600000 }
    ],
    goal: {
      name: 'Dana darurat',
      target: 24000000,
      saved: 9600000,
      note: 'Target 3 bulan penghasilan (3 x Rp8.000.000).'
    }
  };

  function sum(list) {
    var t = 0;
    for (var i = 0; i < list.length; i++) t += list[i].amount;
    return t;
  }
  function sumGroup(list, group) {
    var t = 0;
    for (var i = 0; i < list.length; i++) if (list[i].group === group) t += list[i].amount;
    return t;
  }
  function byCategory(list) {
    var out = {};
    for (var i = 0; i < list.length; i++) {
      var c = list[i].category;
      out[c] = (out[c] || 0) + list[i].amount;
    }
    return out;
  }
  function rp(n) {
    return 'Rp' + Number(n).toLocaleString('id-ID');
  }
  function pct(part, whole) {
    if (!whole) return '0%';
    return Math.round((part / whole) * 100) + '%';
  }

  window.RT = {
    data: DATA,
    sum: sum,
    sumGroup: sumGroup,
    byCategory: byCategory,
    rp: rp,
    pct: pct,
    /* Total turunan yang dipakai semua halaman — dihitung dari data, bukan diketik. */
    totals: function () {
      var needs = sum(DATA.plan.needs);
      var wants = sum(DATA.plan.wants);
      var savings = sum(DATA.plan.savings);
      var spent = sum(DATA.expenses);
      var spentNeeds = sumGroup(DATA.expenses, 'needs');
      var spentWants = sumGroup(DATA.expenses, 'wants');
      return {
        income: DATA.household.income,
        needs: needs, wants: wants, savings: savings,
        plannedTotal: needs + wants + savings,
        spent: spent, spentNeeds: spentNeeds, spentWants: spentWants,
        cashLeft: DATA.household.income - spent - savings
      };
    }
  };
})();
