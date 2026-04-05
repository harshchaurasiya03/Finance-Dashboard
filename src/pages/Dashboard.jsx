import { useFinance } from "../context/AppContext";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceChart from "../components/dashboard/BalanceChart";
import SpendingChart from "../components/dashboard/SpendingChart";

export default function Dashboard() {
  const { role } = useFinance();

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Overview</h2>
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
          role === "admin"
            ? "bg-blue-100 text-blue-700"
            : "bg-gray-100 text-gray-600"
        }`}>
          {role === "admin" ? "Admin View" : "Viewer Mode"}
        </span>
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceChart />
        <SpendingChart />
      </div>
    </div>
  );
}