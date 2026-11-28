// Hearth & Ledger — app shell: state, hash routing, and the wiring that makes
// every control on the site do what it says. State lives in memory, seeded from
// data.js, and the visitor's changes persist in localStorage under one key.

import { TRANSACTIONS, BILLS, CATEGORIES } from "./data.js";
import * as V from "./views.js";

const KEY = "hearth-ledger-v1";

function seed() {
  return {
    transactions: structuredClone(TRANSACTIONS),
    bills: structuredClone(BILLS),
    budgets: {},        // category id -> edited monthly limit
    goalContrib: {},    // goal id -> extra one-off contributions
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const s = JSON.parse(raw);
    if (!Array.isArray(s.transactions) || !Array.isArray(s.bills)) return seed();
    return { budgets: {}, goalContrib: {}, ...s };
  } catch {
    return seed();
  }
}

let state = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("nav a")];

const routes = {
  "/": V.viewDashboard,
  "/budget": V.viewBudget,
  "/transactions": V.viewTransactions,
  "/bills": V.viewBills,
  "/goals": V.viewGoals,
  "/insights": V.viewInsights,
};

function render() {
  const path = (location.hash.replace(/^#/, "") || "/").split("?")[0];
  const view = routes[path] || V.viewDashboard;
  app.innerHTML = view(state);
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + path));
  wire(path);
  window.scrollTo({ top: 0 });
}

function wire(path) {
  if (path === "/budget") {
    app.querySelectorAll("[data-budget]").forEach((input) =>
      input.addEventListener("change", () => {
        const v = Math.max(0, Number(input.value) || 0);
        state.budgets[input.dataset.budget] = v;
        save(); render();
      }));
    const reset = document.getElementById("reset-data");
    if (reset) reset.addEventListener("click", () => { state = seed(); save(); render(); });
  }

  if (path === "/transactions") {
    const list = document.getElementById("tx-list");
    const applyFilter = () => {
      const q = document.getElementById("tx-search").value.toLowerCase();
      const cat = document.getElementById("tx-filter").value;
      let shown = 0;
      list.querySelectorAll("li").forEach((li) => {
        const ok = li.dataset.label.includes(q) && (!cat || li.dataset.cat === cat);
        li.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      document.getElementById("tx-count").textContent =
        `${shown} transaction${shown === 1 ? "" : "s"} shown · net ${V.fmt(V.totals(state).left)} this month`;
    };
    document.getElementById("tx-search").addEventListener("input", applyFilter);
    document.getElementById("tx-filter").addEventListener("change", applyFilter);
    list.querySelectorAll("[data-del]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.transactions = state.transactions.filter((t) => t.id !== Number(btn.dataset.del));
        save(); render();
      }));
    document.getElementById("tx-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const amount = Number(f.get("amount"));
      const category = String(f.get("category") || "");
      if (!category || !Number.isFinite(amount) || amount === 0) return;
      const id = Math.max(0, ...state.transactions.map((t) => t.id)) + 1;
      state.transactions.push({ id, date: String(f.get("date")), label: String(f.get("label")).trim(), category, amount });
      save(); render();
    });
  }

  if (path === "/bills") {
    app.querySelectorAll("[data-bill]").forEach((box) =>
      box.addEventListener("change", () => {
        const bill = state.bills.find((b) => b.id === box.dataset.bill);
        if (bill) { bill.paid = box.checked; save(); render(); }
      }));
  }

  if (path === "/goals") {
    app.querySelectorAll(".contrib").forEach((form) =>
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const v = Number(form.querySelector("input").value);
        if (!(v > 0)) return;
        const id = form.dataset.goal;
        state.goalContrib[id] = (state.goalContrib[id] || 0) + v;
        save(); render();
      }));
  }
}

// The budget page's reset also lives on the dashboard via a footer link.
document.getElementById("reset-link")?.addEventListener("click", (e) => {
  e.preventDefault(); state = seed(); save(); render();
});

window.addEventListener("hashchange", render);
render();

// Keep the category list import used even if data changes shape upstream.
export const _cats = CATEGORIES;
