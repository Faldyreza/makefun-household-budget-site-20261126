// RUMAH TANGGA — pelacak pengeluaran.
// Daftar awal berasal dari DATA; tambahan pengguna tersimpan di localStorage
// dan bisa dihapus lagi. Filter mempersempit daftar, total ikut berubah.

const STORE_KEY = "rumah-tangga-expenses-v2";
let extra = [];
try { extra = JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); } catch (e) { extra = []; }

function allExpenses() {
  return DATA.expenses.concat(extra);
}

function currentFilter() {
  const g = document.getElementById("filter-group").value;
  const c = document.getElementById("filter-category").value;
  return { group: g, category: c };
}

function renderTracker() {
  const { group, category } = currentFilter();
  const rows = allExpenses().filter(
    (e) => (!group || e.group === group) && (!category || e.category === category)
  );
  const body = document.getElementById("expense-rows");
  body.innerHTML = rows.map((e, i) => {
    const idx = allExpenses().indexOf(e);
    const canDelete = idx >= DATA.expenses.length;
    return "<tr><td>" + fmtDate(e.date) + "</td><td>" + e.name + "</td><td>" + e.category +
      "</td><td>" + (e.group === "needs" ? "Kebutuhan" : "Keinginan") + "</td>" +
      "<td class=\"num\">" + fmt(e.amount) + "</td>" +
      "<td>" + (canDelete
        ? "<button class=\"danger\" data-del=\"" + (idx - DATA.expenses.length) + "\">Hapus</button>"
        : "") + "</td></tr>";
  }).join("");
  const total = rows.reduce((t, e) => t + e.amount, 0);
  document.getElementById("tracker-total").textContent = fmt(total);
  document.getElementById("tracker-count").textContent = rows.length + " pengeluaran";
  document.getElementById("tracker-needs").textContent = fmt(sumExpenses(rows, "needs"));
  document.getElementById("tracker-wants").textContent = fmt(sumExpenses(rows, "wants"));
  body.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      extra.splice(Number(btn.getAttribute("data-del")), 1);
      localStorage.setItem(STORE_KEY, JSON.stringify(extra));
      renderTracker();
    });
  });
}

function renderCategoryOptions() {
  const sel = document.getElementById("filter-category");
  const cats = Object.keys(byCategory(allExpenses())).sort();
  sel.innerHTML = "<option value=\"\">Semua kategori</option>" +
    cats.map((c) => "<option value=\"" + c + "\">" + c + "</option>").join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategoryOptions();
  renderTracker();
  document.getElementById("filter-group").addEventListener("change", renderTracker);
  document.getElementById("filter-category").addEventListener("change", renderTracker);
  document.getElementById("filter-reset").addEventListener("click", () => {
    document.getElementById("filter-group").value = "";
    document.getElementById("filter-category").value = "";
    renderTracker();
  });
  document.getElementById("add-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const date = document.getElementById("add-date").value;
    const name = document.getElementById("add-name").value.trim();
    const category = document.getElementById("add-category").value;
    const group = document.getElementById("add-group").value;
    const amount = Math.round(Number(document.getElementById("add-amount").value));
    if (!date || !name || !category || !(amount > 0)) return;
    extra.push({ date, name, category, group, amount });
    localStorage.setItem(STORE_KEY, JSON.stringify(extra));
    renderCategoryOptions();
    renderTracker();
    ev.target.reset();
    document.getElementById("add-date").value = "2026-11-22";
  });
});
