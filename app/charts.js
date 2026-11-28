/* RUMAH TANGGA — grafik kanvas tanpa pustaka: donat, batang, dan garis.
   Semua angka digambar dari data contoh di data.js, bukan diketik di sini. */
(function () {
  'use strict';

  function setup(canvas, h) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 600;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx: ctx, w: w, h: h };
  }
  function rpShort(n) {
    if (n >= 1000000) return 'Rp' + (n / 1000000).toString().replace('.', ',') + ' jt';
    return 'Rp' + Math.round(n / 1000) + ' rb';
  }

  /* Donat: segmen {value, color, label}. Teks tengah = label + nilai total. */
  function drawDonut(canvas, segments, centerTop, centerBottom) {
    var s = setup(canvas, 260);
    var ctx = s.ctx;
    var total = 0;
    segments.forEach(function (g) { total += g.value; });
    var cx = 130, cy = 130, r = 105, inner = 68;
    var a0 = -Math.PI / 2;
    segments.forEach(function (g) {
      var a1 = a0 + (g.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      ctx.fillStyle = g.color;
      ctx.fill();
      a0 = a1;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = '#fffdf7';
    ctx.fill();
    ctx.fillStyle = '#22302a';
    ctx.textAlign = 'center';
    ctx.font = '700 13px sans-serif';
    ctx.fillText(centerTop, cx, cy - 4);
    ctx.font = '800 17px sans-serif';
    ctx.fillText(centerBottom, cx, cy + 18);
    /* Legenda di kanan donat. */
    var x = 265, y = 62;
    ctx.textAlign = 'left';
    ctx.font = '13px sans-serif';
    segments.forEach(function (g) {
      ctx.fillStyle = g.color;
      ctx.fillRect(x, y - 10, 12, 12);
      ctx.fillStyle = '#22302a';
      ctx.fillText(g.label + ' — ' + rpShort(g.value), x + 20, y);
      y += 30;
    });
  }

  /* Batang vertikal: items {label, value, color}. */
  function drawBars(canvas, items) {
    var s = setup(canvas, 280);
    var ctx = s.ctx;
    var max = 0;
    items.forEach(function (it) { if (it.value > max) max = it.value; });
    var padL = 8, padB = 46, padT = 26, plotW = s.w - padL * 2, plotH = s.h - padT - padB;
    var bw = Math.min(64, (plotW / items.length) * 0.55);
    var gap = plotW / items.length;
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    items.forEach(function (it, i) {
      var x = padL + gap * i + gap / 2;
      var bh = (it.value / max) * plotH;
      ctx.fillStyle = it.color;
      ctx.fillRect(x - bw / 2, padT + (plotH - bh), bw, bh);
      ctx.fillStyle = '#22302a';
      ctx.fillText(rpShort(it.value), x, padT + (plotH - bh) - 8);
      ctx.fillStyle = '#5d6c61';
      var words = it.label.split(' ');
      if (words.length > 1 && it.label.length > 10) {
        ctx.fillText(words.slice(0, -1).join(' '), x, s.h - 28);
        ctx.fillText(words[words.length - 1], x, s.h - 12);
      } else {
        ctx.fillText(it.label, x, s.h - 20);
      }
    });
  }

  /* Garis tren: months[], dua seri (pengeluaran & tabungan). */
  function drawTrend(canvas, months, spending, saving) {
    var s = setup(canvas, 280);
    var ctx = s.ctx;
    var all = spending.concat(saving);
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    min = Math.floor((min - 400000) / 500000) * 500000;
    max = Math.ceil((max + 400000) / 500000) * 500000;
    var padL = 64, padR = 14, padT = 20, padB = 30;
    var plotW = s.w - padL - padR, plotH = s.h - padT - padB;
    function X(i) { return padL + (plotW * i) / (months.length - 1); }
    function Y(v) { return padT + plotH * (1 - (v - min) / (max - min)); }
    /* Garis grid + label sumbu. */
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#5d6c61';
    for (var g = min; g <= max; g += 1000000) {
      ctx.strokeStyle = '#e9e4d3';
      ctx.beginPath();
      ctx.moveTo(padL, Y(g));
      ctx.lineTo(s.w - padR, Y(g));
      ctx.stroke();
      ctx.fillText(rpShort(g), padL - 8, Y(g) + 4);
    }
    function line(values, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      values.forEach(function (v, i) {
        if (i === 0) ctx.moveTo(X(i), Y(v)); else ctx.lineTo(X(i), Y(v));
      });
      ctx.stroke();
      ctx.fillStyle = color;
      values.forEach(function (v, i) {
        ctx.beginPath();
        ctx.arc(X(i), Y(v), 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.lineWidth = 1;
    }
    line(spending, '#2e7d52');
    line(saving, '#c79a2e');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5d6c61';
    ctx.font = '12px sans-serif';
    months.forEach(function (m, i) { ctx.fillText(m, X(i), s.h - 8); });
  }

  window.RTCharts = { drawDonut: drawDonut, drawBars: drawBars, drawTrend: drawTrend, rpShort: rpShort };
})();
