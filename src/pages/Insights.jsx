import { useFinance } from "../context/AppContext";
import { formatCurrency, formatPercent, formatChange } from "../utils/formatters";
import { CATEGORY_COLORS, MONTHLY_SUMMARY } from "../data/mockData";

// ─── Insight card ──────────────────────────────────────────────
const InsightCard = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
    <h3 className="text-sm font-semibold text-gray-700 mb-4">{title}</h3>
    {children}
  </div>
);

// ─── Stat pill ─────────────────────────────────────────────────
const StatPill = ({ label, value, isPositive }) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
    <span className="text-sm text-gray-600">{label}</span>
    <span
      className={`text-sm font-semibold ${
        isPositive === undefined
          ? "text-gray-800"
          : isPositive
          ? "text-green-600"
          : "text-red-600"
      }`}
    >
      {value}
    </span>
  </div>
);

// ─── Horizontal bar ────────────────────────────────────────────
const Bar = ({ value, max, color }) => (
  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
    <div
      className="h-full rounded-full transition-all duration-500"
      style={{ width: `${(value / max) * 100}%`, backgroundColor: color }}
    />
  </div>
);

// ─── Main ──────────────────────────────────────────────────────
const Insights = () => {
  const { spendingByCategory, monthlySummary, totals } = useFinance();

  // ── 1. Top spending categories ───────────────────────────────
  const topCategories = spendingByCategory.slice(0, 5);
  const maxSpend = topCategories[0]?.amount ?? 1;

  // ── 2. Monthly comparison (last 2 months with data) ──────────
  const months = MONTHLY_SUMMARY.filter((m) => m.expense > 0);
  const lastMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];
  const expenseChange  = formatChange(lastMonth.expense,  prevMonth.expense);
  const incomeChange   = formatChange(lastMonth.income,   prevMonth.income);
  const balanceChange  = formatChange(lastMonth.balance,  prevMonth.balance);

  // ── 3. Key observations ──────────────────────────────────────
  const savingsRate = totals.income > 0
    ? (totals.balance / totals.income)
    : 0;

  const highestMonth = [...MONTHLY_SUMMARY].sort((a, b) => b.expense - a.expense)[0];
  const lowestMonth  = [...MONTHLY_SUMMARY].sort((a, b) => a.expense - b.expense)[0];

  const topCategory = spendingByCategory[0];
  const topCategoryShare = topCategory
    ? topCategory.amount / spendingByCategory.reduce((s, i) => s + i.amount, 0)
    : 0;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-xl font-bold text-gray-800">Insights</h2>
        <p className="text-xs text-gray-400 mt-0.5">Based on Jan – Jun 2025 data</p>
      </div>

      {/* Row 1: Top categories + Monthly comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Top spending categories */}
        <InsightCard title="Top Spending Categories">
          <div className="space-y-3">
            {topCategories.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600 flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.category}
                  </span>
                  <span className="text-sm font-semibold text-gray-800">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
                <Bar value={item.amount} max={maxSpend} color={item.color} />
              </div>
            ))}
          </div>
        </InsightCard>

        {/* Monthly comparison */}
        <InsightCard title={`${lastMonth.month} vs ${prevMonth.month} 2025`}>
          <StatPill
            label="Income"
            value={incomeChange.label}
            isPositive={incomeChange.isPositive}
          />
          <StatPill
            label="Expenses"
            value={expenseChange.label}
            isPositive={!expenseChange.isPositive}
          />
          <StatPill
            label="Net Balance"
            value={balanceChange.label}
            isPositive={balanceChange.isPositive}
          />
          <div className="mt-4 p-3 rounded-lg bg-gray-50">
            <p className="text-xs text-gray-500 leading-relaxed">
              {expenseChange.isPositive
                ? `Spending increased by ${formatCurrency(Math.abs(lastMonth.expense - prevMonth.expense))} compared to ${prevMonth.month}. Consider reviewing discretionary expenses.`
                : `Great — spending decreased by ${formatCurrency(Math.abs(lastMonth.expense - prevMonth.expense))} compared to ${prevMonth.month}.`}
            </p>
          </div>
        </InsightCard>
      </div>

      {/* Row 2: Key observations */}
      <InsightCard title="Key Observations">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Savings rate */}
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
            <p className="text-xs text-blue-500 font-medium mb-1">Savings Rate</p>
            <p className="text-2xl font-bold text-blue-700">
              {formatPercent(savingsRate)}
            </p>
            <p className="text-xs text-blue-400 mt-1">of total income saved</p>
          </div>

          {/* Highest spending month */}
          <div className="p-4 rounded-xl bg-red-50 border border-red-100">
            <p className="text-xs text-red-500 font-medium mb-1">Highest Spend Month</p>
            <p className="text-2xl font-bold text-red-700">{highestMonth.month}</p>
            <p className="text-xs text-red-400 mt-1">{formatCurrency(highestMonth.expense)}</p>
          </div>

          {/* Lowest spending month */}
          <div className="p-4 rounded-xl bg-green-50 border border-green-100">
            <p className="text-xs text-green-500 font-medium mb-1">Lowest Spend Month</p>
            <p className="text-2xl font-bold text-green-700">{lowestMonth.month}</p>
            <p className="text-xs text-green-400 mt-1">{formatCurrency(lowestMonth.expense)}</p>
          </div>

          {/* Top category share */}
          <div className="p-4 rounded-xl bg-orange-50 border border-orange-100">
            <p className="text-xs text-orange-500 font-medium mb-1">Biggest Category</p>
            <p className="text-2xl font-bold text-orange-700">
              {formatPercent(topCategoryShare)}
            </p>
            <p className="text-xs text-orange-400 mt-1">{topCategory?.category}</p>
          </div>
        </div>
      </InsightCard>

      {/* Row 3: Monthly breakdown table */}
      <InsightCard title="Month-by-Month Summary">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-400 uppercase tracking-wide border-b border-gray-100">
                <th className="pb-2 font-medium">Month</th>
                <th className="pb-2 font-medium text-right">Income</th>
                <th className="pb-2 font-medium text-right">Expense</th>
                <th className="pb-2 font-medium text-right">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MONTHLY_SUMMARY.map((row) => {
                const net = row.income - row.expense;
                return (
                  <tr key={row.month} className="hover:bg-gray-50 transition-colors">
                    <td className="py-2.5 font-medium text-gray-700">{row.month} 2025</td>
                    <td className="py-2.5 text-right text-green-600 font-medium">
                      {formatCurrency(row.income)}
                    </td>
                    <td className="py-2.5 text-right text-red-500 font-medium">
                      {formatCurrency(row.expense)}
                    </td>
                    <td className={`py-2.5 text-right font-semibold ${
                      net >= 0 ? "text-blue-600" : "text-red-600"
                    }`}>
                      {net >= 0 ? "+" : ""}{formatCurrency(net)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </InsightCard>
    </div>
  );
};

export default Insights;