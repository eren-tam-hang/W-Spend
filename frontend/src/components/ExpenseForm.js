import React, { useEffect } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const ExpenseForm = ({
  amount,
  setAmount,
  category,
  setVisibleForm,
  setCategory,
  editId,
  setEditId,
  handleAddExpense,
}) => {
  const dispatch = useDispatch();
  const {
    addLoading,
    addError,
    updateError,
    updateSuccess,
    addSuccess,
    updateLoading,
  } = useSelector((state) => state.expenses);

  useEffect(() => {
    if (addError) {
      toast.error(addError);
      dispatch({ type: "RESET_STATUS" });
    }
  }, [addError, dispatch]);

  useEffect(() => {
    if (addSuccess) {
      toast.success("Expense added");
      dispatch({ type: "RESET_STATUS" });
    }
  }, [addSuccess, dispatch]);

  useEffect(() => {
    if (updateError) {
      toast.error(updateError);
      dispatch({ type: "RESET_STATUS" });
    }
  }, [updateError, dispatch]);

  useEffect(() => {
    if (updateSuccess) {
      toast.success("Expense updated");
      dispatch({ type: "RESET_STATUS" });
    }
  }, [updateSuccess, dispatch]);

  const handleClose = () => {
    setAmount("");
    setCategory("");
    setVisibleForm(false);
    setEditId(null);
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="fixed left-4 right-4 top-[20%] z-10 max-w-sm mx-auto">
        <div className="card p-6 shadow-card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-ink font-display">
              {editId ? "Edit expense" : "Add expense"}
            </h2>
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 rounded-lg text-inkMuted hover:bg-surface hover:text-ink transition-colors"
              aria-label="Close"
            >
              <IoMdCloseCircleOutline className="w-6 h-6" />
            </button>
          </div>
          <form onSubmit={handleAddExpense} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Amount (₹)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                required
                min="1"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Food, Transport"
                required
                className="input-field"
              />
            </div>
            <button
              type="submit"
              disabled={addLoading || updateLoading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {(addLoading || updateLoading) ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {updateLoading ? "Updating…" : "Adding…"}
                </>
              ) : editId ? (
                "Update expense"
              ) : (
                "Add expense"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ExpenseForm;
