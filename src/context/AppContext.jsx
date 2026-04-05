import { createContext, useContext, useState, useCallback } from "react";
import { TRANSACTIONS, TOTALS, MONTHLY_SUMMARY, SPENDING_BY_CATEGORY } from "../data/mockData";

// ─── Context ───────────────────────────────────────────────────
const AppContext = createContext(null);

// ─── Provider ──────────────────────────────────────────────────
export const AppProvider = ({ children }) => {
  // Role
  const [role, setRole] = useState("viewer"); // "viewer" | "admin"

  // Transactions (mutable — admin can add/edit/delete)
  const [transactions, setTransactions] = useState(TRANSACTIONS);

  // Filters (used by Transactions page)
  const [filters, setFilters] = useState({
    search:   "",
    type:     "all",     // "all" | "income" | "expense"
    category: "all",     // "all" | any CATEGORY string
    sortBy:   "date",    // "date" | "amount"
    sortDir:  "desc",    // "asc"  | "desc"
  });

  // ── Filter helpers ─────────────────────────────────────────
  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search:   "",
      type:     "all",
      category: "all",
      sortBy:   "date",
      sortDir:  "desc",
    });
  }, []);

  // ── Derived: filtered + sorted transactions ────────────────
  const filteredTransactions = (() => {
    let result = [...transactions];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }

    result.sort((a, b) => {
      if (filters.sortBy === "date") {
        return filters.sortDir === "desc"
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date);
      }
      if (filters.sortBy === "amount") {
        return filters.sortDir === "desc"
          ? b.amount - a.amount
          : a.amount - b.amount;
      }
      return 0;
    });

    return result;
  })();

  // ── CRUD (admin only) ──────────────────────────────────────
  const addTransaction = useCallback((txn) => {
    setTransactions((prev) => [
      { ...txn, id: Date.now() },
      ...prev,
    ]);
  }, []);

  const editTransaction = useCallback((id, updated) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Live totals (recalculate when transactions change) ─────
  const liveTotals = (() => {
    const income  = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  })();

  return (
    <AppContext.Provider
      value={{
        // Role
        role,
        setRole,
        isAdmin: role === "admin",

        // Transactions
        transactions,
        filteredTransactions,
        addTransaction,
        editTransaction,
        deleteTransaction,

        // Filters
        filters,
        updateFilter,
        resetFilters,

        // Chart data (static from mockData — charts show historical 6-month view)
        monthlySummary: MONTHLY_SUMMARY,
        spendingByCategory: SPENDING_BY_CATEGORY,

        // Totals (live — reflects any admin adds/edits/deletes)
        totals: liveTotals,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// ─── Hook ──────────────────────────────────────────────────────
export const useFinance = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useFinance must be used inside <AppProvider>");
  return ctx;
};