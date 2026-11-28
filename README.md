# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/olangsukses99-ctrl/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/olangsukses99-ctrl/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Hearth & Ledger** — a complete, working household budget site for one family (the Alvarezes) and their real November 2026 numbers. Six linked sections, every control live: a dashboard with money in/out, budget health and what's still to pay; a monthly budget whose limits you can edit, checked against the 50/30/20 rule; searchable, filterable transactions you can add and delete; a bills page you can tick off as paid; savings goals that accept contributions; and an insights page with six months of income-vs-spending and a category breakdown. Plain HTML, CSS and JavaScript in `app/` — no build step, no network, works offline on desktop and phone, and your changes persist in the browser's local storage.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hands the site in: copies app/ + screenshots/ to out/ and writes out/dossier.json
python3 -m http.server 8080 --directory app          # or serve the site itself locally, then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=f7bbn3w1&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
