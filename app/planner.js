// RUMAH TANGGA — perencana 50/30/20.
// Tiga penggeser (kebutuhan, keinginan, tabungan) selalu berjumlah 100%:
// menggeser satu akan menyesuaikan tabungan, lalu keinginan bila perlu.

let income = DATA.household.income;
let alloc = { needs: 50, wants: 30, savings: 20 };

function rupiah(n) { return fmt(n); }

function renderPlan() {
  const needs = Math.round((income * alloc.needs) / 100);
  const wants = Math.round((income * alloc.wants) / 100);
  const savings = income - needs - wants;
  document.getElementById("plan-needs").textContent = rupiah(needs);
  document.getElementById("plan-wants").textContent = rupiah(wants);
  document.getElementById("plan-savings").textContent = rupiah(savings);
  document.getElementById("pct-needs").textContent = alloc.needs + "%";
  document.getElementById("pct-wants").textContent = alloc.wants + "%";
  document.getElementById("pct-savings").textContent = alloc.savings + "%";
  document.getElementById("slider-needs").value = alloc.needs;
  document.getElementById("slider-wants").value = alloc.wants;
  document.getElementById("slider-savings").value = alloc.savings;
  const bar = document.getElementById("plan-bar");
  if (bar) {
    bar.innerHTML =
      "<div class=\"bar-fill\" style=\"width:" + alloc.needs + "%\"></div>" +
      "<div class=\"bar-fill amber\" style=\"width:" + alloc.wants + "%\"></div>" +
      "<div class=\"bar-fill blue\" style=\"width:" + alloc.savings + "%\"></div>";
  }
  const verdict = document.getElementById("plan-verdict");
  if (verdict) {
    verdict.textContent =
      alloc.savings >= 20
        ? "Tabungan " + alloc.savings + "% — sudah memenuhi patokan 20%. Sisihkan di awal gajian, sebelum belanja."
        : "Tabungan " + alloc.savings + "% — di bawah patokan 20%. Coba pangkas keinginan dulu, kebutuhan biasanya sulit diturunkan cepat.";
  }
}

function setAlloc(key, value) {
  value = Math.max(0, Math.min(100, Math.round(value)));
  const other = key === "needs" ? "wants" : "needs";
  alloc[key] = value;
  alloc[other] = Math.max(0, 100 - value - alloc.savings);
  alloc.savings = 100 - alloc.needs - alloc.wants;
  renderPlan();
}

function applyPreset(n, w, s) {
  alloc = { needs: n, wants: w, savings: s };
  renderPlan();
}

function renderBreakdown() {
  ["needs", "wants", "savings"].forEach((key) => {
    const box = document.getElementById("list-" + key);
    if (!box) return;
    box.innerHTML = DATA.plan[key].items
      .map((it) => "<li><span>" + it.name + "</span><b>" + fmt(it.amount) + "</b></li>")
      .join("");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderBreakdown();
  renderPlan();
  const incomeInput = document.getElementById("income-input");
  if (incomeInput) {
    incomeInput.value = income;
    incomeInput.addEventListener("input", () => {
      income = Math.max(0, Number(incomeInput.value) || 0);
      renderPlan();
    });
  }
  ["needs", "wants", "savings"].forEach((key) => {
    const s = document.getElementById("slider-" + key);
    if (s) s.addEventListener("input", () => setAlloc(key, Number(s.value)));
  });
  const reset = document.getElementById("plan-reset");
  if (reset) reset.addEventListener("click", () => { applyPreset(50, 30, 20); });
});
