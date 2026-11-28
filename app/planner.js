/* RUMAH TANGGA — perencana 50/30/20.
   Dua slider (kebutuhan, keinginan); tabungan = sisa sehingga total selalu 100%.
   Tabel pos diskalakan sebanding dan dikoreksi selisih pembulatannya pada pos
   terbesar, jadi jumlah tiap kelompok selalu sama dengan hitungan rumus. */
(function () {
  'use strict';

  var EXAMPLE_INCOME = 8000000;
  var EXAMPLE_NEEDS = 50;
  var EXAMPLE_WANTS = 30;

  function scaledRows(baseRows, target) {
    var baseTotal = RT.sum(baseRows);
    var rows = baseRows.map(function (r) {
      return { label: r.label, amount: Math.round((r.amount / baseTotal) * target) };
    });
    var diff = target - RT.sum(rows);
    if (diff !== 0 && rows.length) {
      var big = 0;
      rows.forEach(function (r, i) { if (r.amount > rows[big].amount) big = i; });
      rows[big].amount += diff;
    }
    return rows;
  }
  function fillTable(tbody, rows) {
    tbody.innerHTML = '';
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      var td1 = document.createElement('td'); td1.textContent = r.label;
      var td2 = document.createElement('td'); td2.className = 'num'; td2.textContent = RT.rp(r.amount);
      tr.appendChild(td1); tr.appendChild(td2);
      tbody.appendChild(tr);
    });
    var tr = document.createElement('tr'); tr.className = 'total';
    var a = document.createElement('td'); a.textContent = 'Jumlah';
    var b = document.createElement('td'); b.className = 'num'; b.textContent = RT.rp(RT.sum(rows));
    tr.appendChild(a); tr.appendChild(b);
    tbody.appendChild(tr);
  }

  function render() {
    var income = parseInt(document.getElementById('income').value, 10);
    if (!income || income < 0) income = 0;
    var needsPct = parseInt(document.getElementById('needs-pct').value, 10);
    var wantsPct = parseInt(document.getElementById('wants-pct').value, 10);
    if (needsPct + wantsPct > 100) {
      wantsPct = 100 - needsPct;
      document.getElementById('wants-pct').value = wantsPct;
    }
    var savePct = 100 - needsPct - wantsPct;
    var needsAmt = Math.round((income * needsPct) / 100);
    var wantsAmt = Math.round((income * wantsPct) / 100);
    var saveAmt = income - needsAmt - wantsAmt;

    document.getElementById('needs-pct-out').textContent = needsPct + '%';
    document.getElementById('wants-pct-out').textContent = wantsPct + '%';
    document.getElementById('save-pct-out').textContent = savePct + '%';
    document.getElementById('save-bar').style.width = savePct + '%';

    document.getElementById('formula-needs').innerHTML =
      needsPct + '% × ' + RT.rp(income) + ' = <b>' + RT.rp(needsAmt) + '</b> untuk kebutuhan';
    document.getElementById('formula-wants').innerHTML =
      wantsPct + '% × ' + RT.rp(income) + ' = <b>' + RT.rp(wantsAmt) + '</b> untuk keinginan';
    document.getElementById('formula-save').innerHTML =
      savePct + '% × ' + RT.rp(income) + ' = <b>' + RT.rp(saveAmt) + '</b> untuk tabungan';
    document.getElementById('check-line').textContent =
      'Jumlah ketiganya: ' + RT.rp(needsAmt + wantsAmt + saveAmt) + ' = penghasilan. ✓';

    document.getElementById('needs-head').textContent = RT.rp(needsAmt);
    document.getElementById('wants-head').textContent = RT.rp(wantsAmt);
    document.getElementById('save-head').textContent = RT.rp(saveAmt);
    fillTable(document.querySelector('#tbl-needs tbody'),
      scaledRows(RT.data.plan.needs, needsAmt));
    fillTable(document.querySelector('#tbl-wants tbody'),
      scaledRows(RT.data.plan.wants, wantsAmt));
    fillTable(document.querySelector('#tbl-save tbody'),
      scaledRows(RT.data.plan.savings, saveAmt));

    var presets = document.querySelectorAll('.preset');
    presets.forEach(function (btn) {
      var p = btn.getAttribute('data-preset').split(',');
      btn.classList.toggle('on',
        parseInt(p[0], 10) === needsPct && parseInt(p[1], 10) === wantsPct);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ['income', 'needs-pct', 'wants-pct'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', render);
    });
    document.querySelectorAll('.preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-preset').split(',');
        document.getElementById('needs-pct').value = p[0];
        document.getElementById('wants-pct').value = p[1];
        render();
      });
    });
    document.getElementById('reset-btn').addEventListener('click', function () {
      document.getElementById('income').value = EXAMPLE_INCOME;
      document.getElementById('needs-pct').value = EXAMPLE_NEEDS;
      document.getElementById('wants-pct').value = EXAMPLE_WANTS;
      render();
    });
    render();
  });
})();
