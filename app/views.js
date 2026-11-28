// Hearth & Ledger — the five views. Each returns an HTML string; main.js wires
// the interactive controls after the view is on the page.

import { HOUSEHOLD, INCOME, CATEGORIES, BILLS, GOALS, HISTORY, TIPS } from "./data.js";

export const fmt = (n) =>
  (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmt0 = (n) => "$" + Math.round(n).toLocaleString("en-US");

export function spentByCategory(state) {
  const spent = {};
  for (const c of CATEGORIES) spent[c.id] = 0;
  for (const t of state.transactions) {
    if (t.amount < 0 && spent[t.category] !== undefined) spent[t.category] += -t.amount;
  }
  return spent;
}

export function totals(state) {
  const income = state.transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const out = state.transactions.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const saved = CATEGORIES.filter((c) => c.kind === "saving")
    .reduce((s, c) => s + Math.min(spentByCategory(state)[c.id], c.budget), 0);
  return { income, out, left: income - out, saved };
}

const bar = (pct, cls) =>
  `<div class="bar ${cls || ""}"><span style="width:${Math.min(100, Math.max(0, pct))}%"></span></div>`;

function catRow(c, spent) {
  const pct = c.budget ? (spent / c.budget) * 100 : 0;
  const cls = pct > 100 ? "over" : pct > 85 ? "warn" : "";
  const left = c.budget - spent;
  return `<div class="cat-row">
    <div class="cat-head"><span class="cat-ico">${c.icon}</span><span class="cat-name">${c.name}</span>
    <span class="cat-nums">${fmt(spent)} <em>of ${fmt0(c.budget)}</em></span></div>
    ${bar(pct, cls)}
    <div class="cat-sub">${left >= 0 ? `${fmt(left)} left` : `${fmt(-left)} over budget`} · ${pct.toFixed(0)}% used</div>
  </div>`;
}

export function viewDashboard(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const topCats = [...CATEGORIES].filter((c) => c.kind !== "saving")
    .sort((a, b) => spent[b.id] - spent[a.id]).slice(0, 5);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 6);
  const unpaid = state.bills.filter((b) => !b.paid);
  const health = Math.max(0, Math.min(100, Math.round(100 - CATEGORIES.reduce((s, c) => {
    const p = spent[c.id] / c.budget; return s + Math.max(0, p - 1) * 40;
  }, 0) + (t.left > 0 ? 4 : -12))));
  return `
  <section class="hero">
    <div>
      <h1>${HOUSEHOLD.monthLabel} at a glance</h1>
      <p class="lede">${HOUSEHOLD.name} — ${HOUSEHOLD.members.join(", ")}. Two salaries in, every bill accounted for, and the month is still on plan.</p>
      <div class="paydays">${HOUSEHOLD.paydays.map((p) => `<span class="chip">◷ ${p}</span>`).join("")}</div>
    </div>
    <div class="health"><div class="health-num">${health}</div><div class="health-label">Budget health<br><span>out of 100</span></div></div>
  </section>

  <section class="kpis">
    <div class="kpi"><span>Money in</span><strong>${fmt(t.income)}</strong><small>${INCOME.length} payments this month</small></div>
    <div class="kpi"><span>Money out</span><strong>${fmt(t.out)}</strong><small>${state.transactions.filter((x) => x.amount < 0).length} outgoings</small></div>
    <div class="kpi"><span>Left to spend</span><strong>${fmt(t.left)}</strong><small>with 3 days of November left</small></div>
    <div class="kpi accent"><span>Saved & invested</span><strong>${fmt(t.saved)}</strong><small>${((t.saved / t.income) * 100).toFixed(0)}% of money in</small></div>
  </section>

  <div class="cols">
    <section class="card">
      <div class="card-head"><h2>Where the money went</h2><a href="#/budget">Full budget →</a></div>
      ${topCats.map((c) => catRow(c, spent[c.id])).join("")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Latest activity</h2><a href="#/transactions">All transactions →</a></div>
      <ul class="tx-list">${recent.map((tx) => txLine(tx)).join("")}</ul>
      <div class="card-head bills-head"><h2>Still to pay</h2><a href="#/bills">Bills →</a></div>
      ${unpaid.length ? unpaid.map((b) => `<div class="bill-line"><span>${b.name} — ${b.provider}</span><strong>${fmt(b.amount)}</strong><em>due ${b.dueDay} Nov</em></div>`).join("")
        : `<p class="empty">Every bill is paid. 🎉</p>`}
    </section>
  </div>

  <section class="card goals-strip">
    <div class="card-head"><h2>Savings goals</h2><a href="#/goals">All goals →</a></div>
    <div class="goal-grid">${GOALS.map((g) => goalCard(g, state)).join("")}</div>
  </section>`;
}

export function txLine(tx) {
  const cat = CATEGORIES.find((c) => c.id === tx.category);
  const name = tx.category === "income" ? "Money in" : cat ? cat.name : tx.category;
  const ico = tx.category === "income" ? "↙" : cat ? cat.icon : "•";
  return `<li><span class="tx-ico">${ico}</span><span class="tx-main"><strong>${tx.label}</strong><small>${name} · ${prettyDate(tx.date)}</small></span><span class="tx-amt ${tx.amount > 0 ? "in" : ""}">${fmt(tx.amount)}</span></li>`;
}

export const prettyDate = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export function goalCard(g, state) {
  const saved = g.saved + (state.goalContrib[g.id] || 0);
  const pct = Math.min(100, (saved / g.target) * 100);
  return `<article class="goal" style="--gc:${g.color}">
    <h3>${g.name}</h3>
    <div class="goal-nums"><strong>${fmt0(saved)}</strong> of ${fmt0(g.target)}</div>
    ${bar(pct)}
    <p>${g.note}</p>
    <div class="goal-foot"><span>${pct.toFixed(0)}% there</span><span>${fmt0(g.target - saved)} to go</span></div>
  </article>`;
}

export function viewBudget(state) {
  const spent = spentByCategory(state);
  const t = totals(state);
  const groups = [["need", "Needs — the essentials"], ["want", "Wants — the fun stuff"], ["saving", "Savings & investing"]];
  const kindTotals = {};
  for (const k of ["need", "want", "saving"]) {
    const cats = CATEGORIES.filter((c) => c.kind === k);
    kindTotals[k] = {
      budget: cats.reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0),
      spent: cats.reduce((s, c) => s + spent[c.id], 0),
    };
  }
  const rule = [["Needs", 50, kindTotals.need.spent / t.income * 100], ["Wants", 30, kindTotals.want.spent / t.income * 100], ["Savings", 20, kindTotals.saving.spent / t.income * 100]];
  return `
  <section class="page-head"><h1>The November budget</h1>
  <p class="lede">Every category has a limit the family agreed in October. Tap any limit to change it — the bars, totals and the 50/30/20 check update at once, and your changes stay saved in this browser.</p></section>

  <section class="card rule-card"><h2>The 50/30/20 check</h2>
    ${rule.map(([name, target, actual]) => `<div class="rule-row"><span>${name}</span>${bar(actual / target * 100 > 100 ? 100 : actual, "")}<span class="rule-nums">guide ${target}% · you ${actual.toFixed(0)}%</span></div>`).join("")}
    <p class="note">Share of this month's money in (${fmt(t.income)}) actually spent or saved so far.</p>
  </section>

  ${groups.map(([kind, title]) => `
  <section class="card"><h2>${title}</h2>
    ${CATEGORIES.filter((c) => c.kind === kind).map((c) => {
      const b = state.budgets[c.id] ?? c.budget;
      return catRow({ ...c, budget: b }, spent[c.id]).replace("</div>\n  ", "</div>") +
      `<label class="edit-budget">Monthly limit <input type="number" min="0" step="10" value="${b}" data-budget="${c.id}" aria-label="Monthly limit for ${c.name}"></label>`;
    }).join("")}
    <div class="group-total">Group total: <strong>${fmt(kindTotals[kind].spent)}</strong> spent of <strong>${fmt0(kindTotals[kind].budget)}</strong> planned</div>
  </section>`).join("")}

  <button class="btn ghost" id="reset-data" type="button">Reset to the original November figures</button>`;
}

export function viewTransactions(state) {
  const cats = [`<option value="">All categories</option>`, `<option value="income">Money in</option>`,
    ...CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`)].join("");
  const rows = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  return `
  <section class="page-head"><h1>Transactions</h1>
  <p class="lede">Everything in and out of the Alvarez accounts in November — imported from the bank feed on 27 November, plus anything you add here.</p></section>

  <section class="card">
    <form id="tx-form" class="tx-form">
      <label>Label <input required name="label" placeholder="e.g. Weekly shop — GreenMart"></label>
      <label>Amount ($) <input required name="amount" type="number" step="0.01" placeholder="Use − for spending, e.g. -42.50"></label>
      <label>Category <select name="category">${cats.replace('value=""', 'value="" disabled selected')}</select></label>
      <label>Date <input required name="date" type="date" value="2026-11-28" min="2026-11-01" max="2026-11-30"></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <div class="tx-tools">
      <input id="tx-search" type="search" placeholder="Search transactions…" aria-label="Search transactions">
      <select id="tx-filter" aria-label="Filter by category">${cats}</select>
    </div>
    <ul class="tx-list big" id="tx-list">
      ${rows.map((tx) => `<li data-label="${tx.label.toLowerCase()}" data-cat="${tx.category}">${txLine(tx).replace(/^<li>|<\/li>$/g, "")}<button class="tx-del" data-del="${tx.id}" aria-label="Delete ${tx.label}" title="Delete">×</button></li>`).join("")}
    </ul>
    <p class="note" id="tx-count">${rows.length} transactions · net ${fmt(totals(state).left)} this month</p>
  </section>`;
}

export function viewBills(state) {
  const sorted = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
  const due = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head"><h1>Bills & regular payments</h1>
  <p class="lede">Ten regular payments totalling ${fmt(paidTotal + due)} a month. Tick one off when it leaves the account — the dashboard's “still to pay” list follows along.</p></section>
  <section class="kpis">
    <div class="kpi"><span>Paid so far</span><strong>${fmt(paidTotal)}</strong><small>${state.bills.filter((b) => b.paid).length} of ${state.bills.length} bills</small></div>
    <div class="kpi accent"><span>Still due in November</span><strong>${fmt(due)}</strong><small>${state.bills.filter((b) => !b.paid).length} payments left</small></div>
  </section>
  <section class="card"><ul class="bill-list">
    ${sorted.map((b) => `<li class="${b.paid ? "paid" : ""}">
      <label class="bill-check"><input type="checkbox" data-bill="${b.id}" ${b.paid ? "checked" : ""}><span></span></label>
      <span class="tx-main"><strong>${b.name}</strong><small>${b.provider} · due ${b.dueDay} Nov, every month</small></span>
      <span class="bill-state">${b.paid ? "Paid ✓" : "Due"}</span>
      <strong>${fmt(b.amount)}</strong></li>`).join("")}
  </ul>
  <p class="note">Next month these all repeat. The mortgage, council tax and insurance are on direct debit; the gym and streaming are card payments Maya reviews each month.</p></section>`;
}

export function viewGoals(state) {
  return `
  <section class="page-head"><h1>Savings goals</h1>
  <p class="lede">Four pots, one standing order each on the 26th. Add a one-off contribution whenever there's a spare tenner — it all counts.</p></section>
  <div class="goal-grid big">${GOALS.map((g) => `
    <article class="goal" style="--gc:${g.color}">
      <h3>${g.name}</h3>
      <div class="goal-nums"><strong>${fmt0(g.saved + (state.goalContrib[g.id] || 0))}</strong> of ${fmt0(g.target)}</div>
      ${bar(Math.min(100, (g.saved + (state.goalContrib[g.id] || 0)) / g.target * 100))}
      <p>${g.note}</p>
      <form class="contrib" data-goal="${g.id}"><input type="number" min="1" step="1" placeholder="Add $" aria-label="Contribution to ${g.name}"><button class="btn small" type="submit">Add</button></form>
    </article>`).join("")}</div>
  <section class="card"><h2>How the pots are funded</h2>
  <p>On the 26th, after both salaries land: <strong>$400</strong> to the emergency fund, <strong>$200</strong> to the holiday pot, <strong>$300</strong> to the index fund, and whatever is left in the current account above $500 sweeps into the boiler fund. Christmas is funded separately from Maya's Etsy income.</p></section>`;
}

export function viewInsights(state) {
  const max = Math.max(...HISTORY.map((h) => h.income));
  const spent = spentByCategory(state);
  const top = [...CATEGORIES].sort((a, b) => spent[b.id] - spent[a.id]).filter((c) => spent[c.id] > 0).slice(0, 6);
  const tot = top.reduce((s, c) => s + spent[c.id], 0);
  let acc = 0;
  const donut = top.map((c, i) => {
    const a0 = (acc / tot) * 360; acc += spent[c.id]; const a1 = (acc / tot) * 360;
    const cols = ["#2e7d5b", "#c2703d", "#4a6fa5", "#a5455c", "#8a7ca8", "#5b8a72"];
    return { c, a0, a1, col: cols[i], pct: (spent[c.id] / tot) * 100 };
  });
  const seg = (a0, a1, col) => {
    const r = 80, cx = 100, cy = 100, rad = (a) => (a - 90) * Math.PI / 180;
    const large = a1 - a0 > 180 ? 1 : 0;
    return `<path d="M ${cx + r * Math.cos(rad(a0))} ${cy + r * Math.sin(rad(a0))} A ${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(rad(a1))} ${cy + r * Math.sin(rad(a1))}" stroke="${col}" stroke-width="34" fill="none"/>`;
  };
  return `
  <section class="page-head"><h1>Insights</h1>
  <p class="lede">Six months of the Alvarez money story, and what November is doing differently.</p></section>
  <div class="cols">
    <section class="card"><h2>Income vs spending</h2>
      <div class="chart">
      ${HISTORY.map((h) => `<div class="chart-col"><div class="chart-bars"><span class="cb-in" style="height:${h.income / max * 150}px" title="In ${fmt0(h.income)}"></span><span class="cb-out" style="height:${h.spent / max * 150}px" title="Out ${fmt0(h.spent)}"></span></div><small>${h.month}</small></div>`).join("")}
      </div>
      <p class="note"><span class="dot in"></span> Money in &nbsp;<span class="dot out"></span> Money out. November is month-to-date (to 27 Nov) and excludes the $900 moved to savings on the 26th; the gap looks wide because $3,098 of November's money in is still in the current account, earmarked for the last bills and December's mortgage.</p>
    </section>
    <section class="card"><h2>November spending by category</h2>
      <div class="donut-wrap">
        <svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Donut chart of November spending by category">${donut.map((d) => seg(d.a0, d.a1, d.col)).join("")}<text x="100" y="96" text-anchor="middle" class="donut-t">${fmt0(tot)}</text><text x="100" y="116" text-anchor="middle" class="donut-s">spent</text></svg>
        <ul class="legend">${donut.map((d) => `<li><span class="dot" style="background:${d.col}"></span>${d.c.name}<strong>${d.pct.toFixed(0)}%</strong></li>`).join("")}</ul>
      </div>
    </section>
  </div>
  <section class="card"><h2>Worth knowing</h2><div class="tips">${TIPS.map((tip) => `<article class="tip"><h3>${tip.title}</h3><p>${tip.body}</p></article>`).join("")}</div></section>`;
}
