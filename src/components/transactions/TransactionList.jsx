import { useFinance } from "../../context/AppContext";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { CATEGORIES } from "../../data/mockData";

// ─── Type badge ────────────────────────────────────────────────
const TypeBadge = ({ type }) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
      type === "income"
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {type === "income" ? "▲ Income" : "▼ Expense"}
  </span>
);

// ─── Filter bar ────────────────────────────────────────────────
const FilterBar = ({ onAdd }) => {
  const { filters, updateFilter, resetFilters, isAdmin } = useFinance();

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search description or category..."
        value={filters.search}
        onChange={(e) => updateFilter("search", e.target.value)}
        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      {/* Type filter */}
      <select
        value={filters.type}
        onChange={(e) => updateFilter("type", e.target.value)}
        className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category filter */}
      <select
        value={filters.category}
        onChange={(e) => updateFilter("category", e.target.value)}
        className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={`${filters.sortBy}-${filters.sortDir}`}
        onChange={(e) => {
          const [by, dir] = e.target.value.split("-");
          updateFilter("sortBy", by);
          updateFilter("sortDir", dir);
        }}
        className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="date-desc">Date (Newest)</option>
        <option value="date-asc">Date (Oldest)</option>
        <option value="amount-desc">Amount (High)</option>
        <option value="amount-asc">Amount (Low)</option>
      </select>

      {/* Reset */}
      <button
        onClick={resetFilters}
        className="px-3 py-2 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors bg-white"
      >
        Reset
      </button>

      {/* Admin: Add button */}
      {isAdmin && (
        <button
          onClick={onAdd}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
        >
          + Add
        </button>
      )}
    </div>
  );
};

// ─── Empty state ───────────────────────────────────────────────
const EmptyState = () => (
  <div className="text-center py-16 text-gray-400">
    <div className="text-4xl mb-3">🔍</div>
    <p className="text-sm font-medium text-gray-500">No transactions found</p>
    <p className="text-xs mt-1">Try adjusting your filters</p>
  </div>
);

// ─── Main component ────────────────────────────────────────────
const TransactionList = ({ onAdd, onEdit }) => {
  const { filteredTransactions, isAdmin, deleteTransaction } = useFinance();

  return (
    <div>
      <FilterBar onAdd={onAdd} />

      {/* Results count */}
      <p className="text-xs text-gray-400 mb-3">
        {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}
      </p>

      {filteredTransactions.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Description</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium text-right">Amount</th>
                  {isAdmin && <th className="px-4 py-3 font-medium text-center">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 bg-white">
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                      {formatDate(txn.date)}
                    </td>
                    <td className="px-4 py-3 text-gray-800 font-medium">
                      {txn.description}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                        {txn.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <TypeBadge type={txn.type} />
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold whitespace-nowrap ${
                      txn.type === "income" ? "text-green-600" : "text-red-600"
                    }`}>
                      {txn.type === "income" ? "+" : "-"}{formatCurrency(txn.amount)}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => onEdit(txn)}
                            className="text-xs px-2 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTransaction(txn.id)}
                            className="text-xs px-2 py-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {filteredTransactions.map((txn) => (
              <div key={txn.id} className="bg-white rounded-xl border border-gray-100 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 text-sm truncate">{txn.description}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(txn.date)}</p>
                  </div>
                  <span className={`font-semibold text-sm whitespace-nowrap ${
                    txn.type === "income" ? "text-green-600" : "text-red-600"
                  }`}>
                    {txn.type === "income" ? "+" : "-"}{formatCurrency(txn.amount)}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                    {txn.category}
                  </span>
                  <TypeBadge type={txn.type} />
                  {isAdmin && (
                    <div className="ml-auto flex gap-2">
                      <button
                        onClick={() => onEdit(txn)}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTransaction(txn.id)}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default TransactionList;