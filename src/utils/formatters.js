// ─── Currency ──────────────────────────────────────────────────
// ₹1,75,501  (Indian numbering system)
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// Short form: ₹1.75L  ₹75K  (for chart axis labels)
export const formatCurrencyShort = (amount) => {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000)   return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
};

// ─── Date ──────────────────────────────────────────────────────
// "03 Jan 2025"
export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day:   "2-digit",
    month: "short",
    year:  "numeric",
  });
};

// "Jan 2025"
export const formatMonthYear = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    month: "short",
    year:  "numeric",
  });
};

// ─── Percentage ────────────────────────────────────────────────
// 0.734 → "73.4%"
export const formatPercent = (value, decimals = 1) => {
  return `${(value * 100).toFixed(decimals)}%`;
};

// ─── Change indicator ──────────────────────────────────────────
// Returns { label: "+₹12,000", isPositive: true }
export const formatChange = (current, previous) => {
  const diff = current - previous;
  const isPositive = diff >= 0;
  return {
    label: `${isPositive ? "+" : ""}${formatCurrency(diff)}`,
    isPositive,
  };
};