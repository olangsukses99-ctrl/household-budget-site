// Hearth & Ledger — household budget data for the Alvarez family, November 2026.
// Every figure on the site comes from this file (plus whatever the visitor adds,
// edits or marks paid, which the app keeps in their browser's local storage).

export const HOUSEHOLD = {
  name: "The Alvarez Household",
  members: ["Maya Alvarez", "Tom Alvarez", "Sofia (9)", "Leo (6)"],
  monthLabel: "November 2026",
  currency: "USD",
  paydays: ["Fri 6 Nov — Maya's salary", "Fri 20 Nov — Tom's salary"],
};

export const INCOME = [
  { source: "Maya — salary (product designer)", amount: 3850, day: 6 },
  { source: "Tom — salary (electrician)", amount: 3120, day: 20 },
  { source: "Child benefit", amount: 240, day: 12 },
  { source: "Etsy shop — Maya's prints", amount: 186, day: 15 },
];

// kind: need | want | saving  (the 50/30/20 rule buckets)
export const CATEGORIES = [
  { id: "housing",    name: "Housing & mortgage", icon: "⌂", kind: "need",   budget: 1650 },
  { id: "groceries",  name: "Groceries",          icon: "✿", kind: "need",   budget: 720 },
  { id: "utilities",  name: "Utilities & bills",  icon: "⚡", kind: "need",   budget: 340 },
  { id: "transport",  name: "Transport & fuel",   icon: "➤", kind: "need",   budget: 310 },
  { id: "kids",       name: "Kids & school",      icon: "✎", kind: "need",   budget: 260 },
  { id: "health",     name: "Health & pharmacy",  icon: "✚", kind: "need",   budget: 150 },
  { id: "dining",     name: "Dining out",         icon: "♨", kind: "want",   budget: 220 },
  { id: "fun",        name: "Fun & streaming",    icon: "♪", kind: "want",   budget: 130 },
  { id: "shopping",   name: "Shopping & home",    icon: "❑", kind: "want",   budget: 240 },
  { id: "emergency",  name: "Emergency fund",     icon: "⛨", kind: "saving", budget: 400 },
  { id: "holiday",    name: "Holiday savings",    icon: "✈", kind: "saving", budget: 200 },
  { id: "invest",     name: "Index fund (ISA)",   icon: "↗", kind: "saving", budget: 300 },
];

export const TRANSACTIONS = [
  { id: 1,  date: "2026-11-02", label: "Mortgage — First National", category: "housing",   amount: -1580.00 },
  { id: 2,  date: "2026-11-02", label: "Council tax",               category: "housing",   amount: -68.50 },
  { id: 3,  date: "2026-11-03", label: "Weekly shop — GreenMart",   category: "groceries", amount: -142.36 },
  { id: 4,  date: "2026-11-04", label: "Electricity — BrightGrid",  category: "utilities", amount: -96.20 },
  { id: 5,  date: "2026-11-05", label: "Fuel — Shell on Route 9",   category: "transport", amount: -58.40 },
  { id: 6,  date: "2026-11-06", label: "Salary — Maya",             category: "income",    amount: 3850.00 },
  { id: 7,  date: "2026-11-07", label: "Farmers' market",           category: "groceries", amount: -38.75 },
  { id: 8,  date: "2026-11-07", label: "Pizza night — Tony's",      category: "dining",    amount: -46.00 },
  { id: 9,  date: "2026-11-08", label: "School lunches (Sofia)",    category: "kids",      amount: -54.00 },
  { id: 10, date: "2026-11-09", label: "Netflix + Spotify family",  category: "fun",       amount: -27.98 },
  { id: 11, date: "2026-11-10", label: "Weekly shop — GreenMart",   category: "groceries", amount: -156.12 },
  { id: 12, date: "2026-11-10", label: "Water bill",                category: "utilities", amount: -41.30 },
  { id: 13, date: "2026-11-11", label: "Pharmacy — prescriptions",  category: "health",    amount: -32.45 },
  { id: 14, date: "2026-11-12", label: "Child benefit",             category: "income",    amount: 240.00 },
  { id: 15, date: "2026-11-12", label: "Bus passes (2 adults)",     category: "transport", amount: -88.00 },
  { id: 16, date: "2026-11-13", label: "Leo's football boots",      category: "kids",      amount: -42.99 },
  { id: 17, date: "2026-11-14", label: "Winter coats — outlet",     category: "shopping",  amount: -118.50 },
  { id: 18, date: "2026-11-15", label: "Etsy payout — prints",      category: "income",    amount: 186.00 },
  { id: 19, date: "2026-11-16", label: "Weekly shop — GreenMart",   category: "groceries", amount: -149.87 },
  { id: 20, date: "2026-11-17", label: "Broadband — FastLine",      category: "utilities", amount: -54.99 },
  { id: 21, date: "2026-11-18", label: "Date night — cinema + tapas", category: "dining",  amount: -72.40 },
  { id: 22, date: "2026-11-19", label: "Car insurance (monthly)",   category: "transport", amount: -96.75 },
  { id: 23, date: "2026-11-20", label: "Salary — Tom",              category: "income",    amount: 3120.00 },
  { id: 24, date: "2026-11-21", label: "Dentist — Sofia check-up",  category: "health",    amount: -45.00 },
  { id: 25, date: "2026-11-22", label: "Board games for family night", category: "fun",    amount: -38.50 },
  { id: 26, date: "2026-11-23", label: "Weekly shop — GreenMart",   category: "groceries", amount: -161.44 },
  { id: 27, date: "2026-11-24", label: "School trip deposit (Leo)", category: "kids",      amount: -60.00 },
  { id: 28, date: "2026-11-25", label: "Kettle + storage jars",     category: "shopping",  amount: -57.25 },
  { id: 29, date: "2026-11-26", label: "Transfer — emergency fund", category: "emergency", amount: -400.00 },
  { id: 30, date: "2026-11-26", label: "Transfer — holiday pot",    category: "holiday",   amount: -200.00 },
  { id: 31, date: "2026-11-26", label: "Transfer — index fund",     category: "invest",    amount: -300.00 },
  { id: 32, date: "2026-11-27", label: "Coffee + pastries — Luna Café", category: "dining", amount: -18.60 },
  { id: 33, date: "2026-11-27", label: "Fuel — Shell on Route 9",   category: "transport", amount: -52.10 },
];

export const BILLS = [
  { id: "b1", name: "Mortgage",            provider: "First National",    amount: 1580.00, dueDay: 2,  paid: true },
  { id: "b2", name: "Council tax",         provider: "City Council",      amount: 68.50,   dueDay: 2,  paid: true },
  { id: "b3", name: "Electricity",         provider: "BrightGrid",        amount: 96.20,   dueDay: 4,  paid: true },
  { id: "b4", name: "Water",               provider: "AquaPure",          amount: 41.30,   dueDay: 10, paid: true },
  { id: "b5", name: "Broadband",           provider: "FastLine",          amount: 54.99,   dueDay: 17, paid: true },
  { id: "b6", name: "Car insurance",       provider: "SafeRoad",          amount: 96.75,   dueDay: 19, paid: true },
  { id: "b7", name: "Mobile phones (×2)",  provider: "Wave Mobile",       amount: 38.00,   dueDay: 28, paid: false },
  { id: "b8", name: "Home insurance",      provider: "SafeRoad",          amount: 27.40,   dueDay: 29, paid: false },
  { id: "b9", name: "Gym — Maya",          provider: "Pulse Fitness",     amount: 29.99,   dueDay: 30, paid: false },
  { id: "b10", name: "Streaming bundle",   provider: "Netflix + Spotify", amount: 27.98,   dueDay: 9,  paid: true },
];

export const GOALS = [
  { id: "g1", name: "Emergency fund",      target: 10000, saved: 7350, note: "Goal: 3 months of expenses ($9,870). On track for March 2027.", color: "#2e7d5b" },
  { id: "g2", name: "Portugal trip — Aug 2027", target: 3200, saved: 1740, note: "Flights for 4 + a week in Lisbon. Saving $200/month lands it in June.", color: "#c2703d" },
  { id: "g3", name: "New boiler fund",     target: 2400,  saved: 950,  note: "The current boiler is 14 years old. Quotes gathered: $2,150–$2,400.", color: "#4a6fa5" },
  { id: "g4", name: "Christmas 2026",      target: 800,   saved: 640,  note: "Gifts for 11 people, capped at $60 each, plus the tree and dinner.", color: "#a5455c" },
];

// Six months of history for the insights charts (income, spending, saved).
export const HISTORY = [
  { month: "Jun", income: 7150, spent: 5980, saved: 1170 },
  { month: "Jul", income: 7280, spent: 6410, saved: 870 },
  { month: "Aug", income: 7195, spent: 6105, saved: 1090 },
  { month: "Sep", income: 7330, spent: 5875, saved: 1455 },
  { month: "Oct", income: 7260, spent: 5990, saved: 1270 },
  { month: "Nov", income: 7396, spent: 3398, saved: 900 },
];

export const TIPS = [
  { title: "Groceries: 90% used, 3 days to go", body: "Four GreenMart shops averaged $152, plus $39 at the farmers' market — $648.54 of the $720 budget. One small top-up shop is all that's left to buy, so the category should land about $40 under." },
  { title: "Dining out is the one to watch", body: "At $137 of $220 with three days left, one more family dinner out is fine — a second would push the category over. Friday pizza at home costs about $14 for four." },
  { title: "Savings rate: 12% so far, 42% planned", body: "Needs are 41% of money in, wants just 5%, and $900 (12%) is already saved. The $3,098 still sitting in the current account is spoken for too: December's mortgage and the month-end sweep take the savings rate to plan." },
  { title: "Three bills land after the 28th", body: "Mobile phones ($38.00), home insurance ($27.40) and the gym ($29.99) are still unpaid — $95.39 total, already covered by the balance left in the bills account." },
];
