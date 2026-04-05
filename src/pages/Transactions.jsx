import { useState } from "react";
import TransactionList from "../components/transactions/TransactionList";
import TransactionForm from "../components/transactions/TransactionForm";
import { useFinance } from "../context/AppContext";

const Transactions = () => {
  const { isAdmin } = useFinance();
  const [showForm, setShowForm]     = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const handleAdd = () => {
    setEditTarget(null);
    setShowForm(true);
  };

  const handleEdit = (txn) => {
    setEditTarget(txn);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditTarget(null);
  };

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Transactions</h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {isAdmin ? "Admin — you can add, edit and delete" : "Viewer — read only"}
          </p>
        </div>
      </div>

      {/* List + filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <TransactionList onAdd={handleAdd} onEdit={handleEdit} />
      </div>

      {/* Modal form (admin only) */}
      {showForm && isAdmin && (
        <TransactionForm editTarget={editTarget} onClose={handleClose} />
      )}
    </div>
  );
};

export default Transactions;