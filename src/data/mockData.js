// ─── Categories ───────────────────────────────────────────────
export const CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Health",
  "Utilities",
  "Rent",
  "Salary",
  "Freelance",
  "Investment",
];

export const CATEGORY_COLORS = {
  "Food & Dining":  "#F97316",
  "Transport":      "#3B82F6",
  "Shopping":       "#A855F7",
  "Entertainment":  "#EC4899",
  "Health":         "#10B981",
  "Utilities":      "#F59E0B",
  "Rent":           "#EF4444",
  "Salary":         "#22C55E",
  "Freelance":      "#06B6D4",
  "Investment":     "#6366F1",
};

// ─── Transactions ──────────────────────────────────────────────
// 30 transactions across the last 6 months (Jan–Jun 2025)
export const TRANSACTIONS = [
  // January
  { id: 1,  date: "2025-01-03", description: "Monthly Salary",        category: "Salary",        type: "income",  amount: 75000 },
  { id: 2,  date: "2025-01-05", description: "House Rent",            category: "Rent",           type: "expense", amount: 18000 },
  { id: 3,  date: "2025-01-08", description: "Grocery Store",         category: "Food & Dining",  type: "expense", amount: 3200 },
  { id: 4,  date: "2025-01-12", description: "Electricity Bill",      category: "Utilities",      type: "expense", amount: 1400 },
  { id: 5,  date: "2025-01-15", description: "Freelance Project",     category: "Freelance",      type: "income",  amount: 12000 },
  { id: 6,  date: "2025-01-20", description: "Movie Night",           category: "Entertainment",  type: "expense", amount: 800 },
  { id: 7,  date: "2025-01-25", description: "Pharmacy",              category: "Health",         type: "expense", amount: 650 },
  // February
  { id: 8,  date: "2025-02-01", description: "Monthly Salary",        category: "Salary",        type: "income",  amount: 75000 },
  { id: 9,  date: "2025-02-04", description: "House Rent",            category: "Rent",           type: "expense", amount: 18000 },
  { id: 10, date: "2025-02-07", description: "Restaurant Dinner",     category: "Food & Dining",  type: "expense", amount: 1800 },
  { id: 11, date: "2025-02-11", description: "Cab Rides",             category: "Transport",      type: "expense", amount: 1200 },
  { id: 12, date: "2025-02-18", description: "Online Shopping",       category: "Shopping",       type: "expense", amount: 4500 },
  { id: 13, date: "2025-02-22", description: "Mutual Fund SIP",       category: "Investment",     type: "income",  amount: 5000 },
  // March
  { id: 14, date: "2025-03-01", description: "Monthly Salary",        category: "Salary",        type: "income",  amount: 75000 },
  { id: 15, date: "2025-03-05", description: "House Rent",            category: "Rent",           type: "expense", amount: 18000 },
  { id: 16, date: "2025-03-09", description: "Gym Membership",        category: "Health",         type: "expense", amount: 2000 },
  { id: 17, date: "2025-03-14", description: "Grocery Store",         category: "Food & Dining",  type: "expense", amount: 2900 },
  { id: 18, date: "2025-03-19", description: "Weekend Trip",          category: "Entertainment",  type: "expense", amount: 6500 },
  { id: 19, date: "2025-03-25", description: "Freelance Project",     category: "Freelance",      type: "income",  amount: 18000 },
  { id: 20, date: "2025-03-28", description: "Internet Bill",         category: "Utilities",      type: "expense", amount: 999 },
  // April
  { id: 21, date: "2025-04-01", description: "Monthly Salary",        category: "Salary",        type: "income",  amount: 75000 },
  { id: 22, date: "2025-04-04", description: "House Rent",            category: "Rent",           type: "expense", amount: 18000 },
  { id: 23, date: "2025-04-10", description: "Clothes Shopping",      category: "Shopping",       type: "expense", amount: 5800 },
  { id: 24, date: "2025-04-15", description: "Doctor Visit",          category: "Health",         type: "expense", amount: 1500 },
  { id: 25, date: "2025-04-20", description: "Petrol",                category: "Transport",      type: "expense", amount: 2200 },
  { id: 26, date: "2025-04-26", description: "OTT Subscriptions",     category: "Entertainment",  type: "expense", amount: 1199 },
  // May
  { id: 27, date: "2025-05-01", description: "Monthly Salary",        category: "Salary",        type: "income",  amount: 75000 },
  { id: 28, date: "2025-05-03", description: "House Rent",            category: "Rent",           type: "expense", amount: 18000 },
  { id: 29, date: "2025-05-08", description: "Restaurant Lunch",      category: "Food & Dining",  type: "expense", amount: 2100 },
  { id: 30, date: "2025-05-12", description: "Electricity Bill",      category: "Utilities",      type: "expense", amount: 1600 },
  { id: 31, date: "2025-05-16", description: "Freelance Project",     category: "Freelance",      type: "income",  amount: 9500 },
  { id: 32, date: "2025-05-21", description: "Metro Card Recharge",   category: "Transport",      type: "expense", amount: 500 },
  { id: 33, date: "2025-05-28", description: "Amazon Order",          category: "Shopping",       type: "expense", amount: 3300 },
  // June
  { id: 34, date: "2025-06-01", description: "Monthly Salary",        category: "Salary",        type: "income",  amount: 75000 },
  { id: 35, date: "2025-06-04", description: "House Rent",            category: "Rent",           type: "expense", amount: 18000 },
  { id: 36, date: "2025-06-07", description: "Grocery Store",         category: "Food & Dining",  type: "expense", amount: 3500 },
  { id: 37, date: "2025-06-11", description: "Petrol",                category: "Transport",      type: "expense", amount: 1800 },
  { id: 38, date: "2025-06-15", description: "Freelance Project",     category: "Freelance",      type: "income",  amount: 22000 },
  { id: 39, date: "2025-06-20", description: "Medical Checkup",       category: "Health",         type: "expense", amount: 2800 },
  { id: 40, date: "2025-06-25", description: "Concert Tickets",       category: "Entertainment",  type: "expense", amount: 3500 },
];

// ─── Derived helpers (pre-computed so pages don't redo this) ──

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

// Monthly income, expense, and running balance for the chart
export const MONTHLY_SUMMARY = (() => {
  const map = {};
  MONTHS.forEach((m) => { map[m] = { month: m, income: 0, expense: 0 }; });

  TRANSACTIONS.forEach(({ date, type, amount }) => {
    const monthIndex = new Date(date).getMonth(); // 0-based
    const label = MONTHS[monthIndex];
    if (!label) return;
    if (type === "income")  map[label].income  += amount;
    if (type === "expense") map[label].expense += amount;
  });

  let runningBalance = 0;
  return MONTHS.map((m) => {
    runningBalance += map[m].income - map[m].expense;
    return { ...map[m], balance: runningBalance };
  });
})();

// Spending per category (expenses only)
export const SPENDING_BY_CATEGORY = (() => {
  const map = {};
  TRANSACTIONS.forEach(({ category, type, amount }) => {
    if (type !== "expense") return;
    map[category] = (map[category] || 0) + amount;
  });
  return Object.entries(map)
    .map(([category, amount]) => ({ category, amount, color: CATEGORY_COLORS[category] }))
    .sort((a, b) => b.amount - a.amount);
})();

// Overall totals
export const TOTALS = (() => {
  const income  = TRANSACTIONS.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = TRANSACTIONS.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  return { income, expense, balance: income - expense };
})();