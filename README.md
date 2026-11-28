# makefun-household-budget-site-20261126

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Faldyreza/makefun-household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Faldyreza/makefun-household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**RUMAH TANGGA** — situs anggaran rumah tangga statis untuk keluarga Indonesia:
dashboard bulanan, perencana 50/30/20 interaktif, pelacak pengeluaran, grafik tren
6 bulan, panduan praktis, dan penjelasan metode. Berjalan dari file statis tanpa
request jaringan, di desktop maupun HP. Semua angka adalah contoh keluarga fiktif
yang aritmetikanya konsisten penuh (penghasilan Rp8.000.000 = kebutuhan Rp4.000.000
+ keinginan Rp2.400.000 + tabungan Rp1.600.000).

## Run it

```sh
cd app && python3 -m http.server 8080
# lalu buka http://localhost:8080
```

Tidak ada build step dan tidak ada dependensi. Data yang dimasukkan pengguna
disimpan hanya di browser (localStorage).

## Struktur

- `app/index.html` — Dashboard (ringkasan bulan, donat alokasi, kategori terbesar)
- `app/perencana.html` + `app/planner.js` — Perencana 50/30/20 interaktif
- `app/pelacak.html` + `app/tracker.js` — Pelacak pengeluaran (tambah/hapus/saring)
- `app/grafik.html` + `app/charts.js` — Grafik batang, tren, dan target dana darurat
- `app/panduan.html` — Panduan dana darurat, belanja mingguan, audit langganan
- `app/metode.html` — Metode 50/30/20 dan cara angka contoh dibuat
- `app/data.js` — Satu-satunya sumber data contoh + fungsi hitung dan format rupiah
- `main.ts` — Menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json`

---

<sub>Entered on [make.fun](https://make.fun/?ref=rvk09evk&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
