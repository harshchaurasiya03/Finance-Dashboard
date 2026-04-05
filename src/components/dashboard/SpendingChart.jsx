import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { useFinance } from "../../context/AppContext";
import { formatCurrency, formatPercent } from "../../utils/formatters";

// ─── Custom Tooltip ────────────────────────────────────────────
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { category, amount, color } = payload[0].payload;
  const total = payload[0].payload.total;

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-sm min-w-[160px]">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        <span className="font-semibold text-gray-700">{category}</span>
      </div>
      <p className="text-gray-800 font-medium">{formatCurrency(amount)}</p>
      <p className="text-gray-400 text-xs mt-0.5">{formatPercent(amount / total)} of total</p>
    </div>
  );
};

// ─── Custom Legend ─────────────────────────────────────────────
const CustomLegend = ({ data }) => (
  <ul className="space-y-2 mt-2">
    {data.map((item) => (
      <li key={item.category} className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-2 text-gray-600">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
          {item.category}
        </span>
        <span className="font-medium text-gray-700">{formatCurrency(item.amount)}</span>
      </li>
    ))}
  </ul>
);

// ─── Component ─────────────────────────────────────────────────
const SpendingChart = () => {
  const { spendingByCategory } = useFinance();

  // Attach total to each slice so tooltip can compute percentage
  const total = spendingByCategory.reduce((s, i) => s + i.amount, 0);
  const data = spendingByCategory.map((item) => ({ ...item, total }));

  // Top 5 for the donut, rest grouped as "Other"
  const TOP_N = 5;
  const top = data.slice(0, TOP_N);
  const rest = data.slice(TOP_N);
  const otherAmount = rest.reduce((s, i) => s + i.amount, 0);
  const chartData = otherAmount > 0
    ? [...top, { category: "Other", amount: otherAmount, color: "#d1d5db", total }]
    : top;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-800">Spending Breakdown</h3>
        <p className="text-xs text-gray-400 mt-0.5">By category · Jan – Jun 2025</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        {/* Donut */}
        <div className="w-full sm:w-[180px] flex-shrink-0">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
                dataKey="amount"
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend list */}
        <div className="flex-1 w-full">
          <CustomLegend data={chartData} />
        </div>
      </div>
    </div>
  );
};

export default SpendingChart;