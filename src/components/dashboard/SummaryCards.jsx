import { useFinance } from "../../context/AppContext";

const SummaryCards = () => {
  const { totals, role } = useFinance();
  const { income, expense, balance } = totals;

  const cards = [
    {
      title: "Total Balance",
      value: `₹${balance.toLocaleString()}`,
      color: "text-blue-600",
      bg: "bg-blue-50",
      icon: "💰",
    },
    {
      title: "Total Income",
      value: `₹${income.toLocaleString()}`,
      color: "text-green-600",
      bg: "bg-green-50",
      icon: "📈",
    },
    {
      title: "Total Expenses",
      value: `₹${expense.toLocaleString()}`,
      color: "text-red-600",
      bg: "bg-red-50",
      icon: "📉",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start gap-4"
        >
          <div className={`${card.bg} rounded-lg w-10 h-10 flex items-center justify-center text-lg flex-shrink-0`}>
            {card.icon}
          </div>
          <div>
            <p className="text-gray-500 text-sm">{card.title}</p>
            <p className={`mt-1 text-2xl font-bold ${card.color}`}>
              {card.value}
            </p>
          </div>
        </div>
      ))}

      {/* Admin-only: add transaction button */}
      {role === "admin" && (
        <div className="bg-blue-600 rounded-xl p-5 flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors sm:col-span-2 lg:col-span-1">
          <span className="text-white font-semibold text-sm">
            + Add Transaction
          </span>
        </div>
      )}
    </div>
  );
};

export default SummaryCards;