/* RUMAH TANGGA — pelacak pengeluaran.
   Data contoh dari data.js; perubahan pengguna disimpan di localStorage dan
   total dihitung ulang dari daftar yang tampil, bukan dari angka ketikan. */
(function () {
  'use strict';

  var KEY = 'rumahtangga-expenses-v1';
  var NEEDS_CATS = { 'Sewa': 1, 'Dapur': 1, 'Tagihan': 1, 'Transport': 1, 'Pendidikan': 1, 'Kesehatan': 1 };
  var PLAN_NEEDS = 4000000;
  var PLAN_WANTS = 2400000;
  var PLAN_SPEND = 6400000;

  var items = [];
  var filterGroup = 'all';
  var filterCat = '';

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) { items = parsed; return; }
      }
    } catch (e) { /* penyimpanan tidak tersedia: pakai contoh di memori */ }
    items = RT.data.expenses.map(function (e, i) {
      return { id: 'contoh-' + i, date: e.date, label: e.label, category: e.category, amount: e.amount };
    });
  }
  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* abaikan */ }
  }
  function groupOf(e) { return NEEDS_CATS[e.category] ? 'needs' : 'wants'; }
  function fmtDate(iso) {
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0].slice(2);
  }

  function render() {
    var total = RT.sum(items);
    var needs = 0, wants = 0;
    items.forEach(function (e) { if (groupOf(e) === 'needs') needs += e.amount; else wants += e.amount; });
    document.getElementById('sum-total').textContent = RT.rp(total);
    document.getElementById('count-note').textContent = items.length + ' pengeluaran';
    document.getElementById('sum-needs').textContent = RT.rp(needs);
    document.getElementById('sum-wants').textContent = RT.rp(wants);
    document.getElementById('left-needs').textContent =
      'Sisa dari ' + RT.rp(PLAN_NEEDS) + ': ' + RT.rp(PLAN_NEEDS - needs);
    document.getElementById('left-wants').textContent =
      'Sisa dari ' + RT.rp(PLAN_WANTS) + ': ' + RT.rp(PLAN_WANTS - wants);
    document.getElementById('sum-left').textContent = RT.rp(PLAN_SPEND - total);

    var shown = items.filter(function (e) {
      if (filterGroup !== 'all' && groupOf(e) !== filterGroup) return false;
      if (filterCat && e.category !== filterCat) return false;
      return true;
    });
    var tb = document.querySelector('#exp-table tbody');
    tb.innerHTML = '';
    shown.forEach(function (e) {
      var tr = document.createElement('tr');
      var c1 = document.createElement('td'); c1.textContent = fmtDate(e.date);
      var c2 = document.createElement('td'); c2.textContent = e.label;
      var c3 = document.createElement('td'); c3.textContent = e.category;
      var c4 = document.createElement('td'); c4.className = 'num'; c4.textContent = RT.rp(e.amount);
      var c5 = document.createElement('td');
      var del = document.createElement('button');
      del.type = 'button'; del.className = 'danger'; del.textContent = 'Hapus';
      del.setAttribute('aria-label', 'Hapus ' + e.label);
      del.addEventListener('click', function () {
        items = items.filter(function (x) { return x.id !== e.id; });
        save(); render();
      });
      c5.appendChild(del);
      tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3); tr.appendChild(c4); tr.appendChild(c5);
      tb.appendChild(tr);
    });
    document.getElementById('empty-msg').style.display = shown.length ? 'none' : 'block';
  }

  document.addEventListener('DOMContentLoaded', function () {
    load();
    render();
    document.getElementById('add-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var date = document.getElementById('f-date').value;
      var label = document.getElementById('f-label').value.trim();
      var cat = document.getElementById('f-cat').value;
      var amount = parseInt(document.getElementById('f-amount').value, 10);
      var msg = document.getElementById('form-msg');
      if (!date || !label || !amount || amount <= 0) {
        msg.textContent = 'Isi tanggal, keterangan, dan jumlah yang benar (lebih dari Rp0).';
        return;
      }
      items.push({ id: 'u' + Date.now(), date: date, label: label, category: cat, amount: amount });
      items.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      save(); render();
      msg.textContent = 'Ditambahkan: ' + label + ' — ' + RT.rp(amount) + '.';
      document.getElementById('f-label').value = '';
      document.getElementById('f-amount').value = '';
    });
    document.getElementById('reset-data').addEventListener('click', function () {
      try { window.localStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
      load(); render();
      document.getElementById('form-msg').textContent = 'Data dikembalikan ke contoh awal.';
    });
    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterGroup = btn.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach(function (b) {
          b.classList.toggle('on', b === btn);
        });
        render();
      });
    });
    document.getElementById('cat-filter').addEventListener('change', function (ev) {
      filterCat = ev.target.value;
      render();
    });
  });
})();
