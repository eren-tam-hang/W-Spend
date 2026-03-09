import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserBudget } from "../actions/authActions";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { toast } from "react-toastify";

const BudgetInput = ({ setBudgetModal }) => {
  const dispatch = useDispatch();
  const [localBudget, setBudget] = useState("");
  const { updateBudgetLoading, updateBudgetSuccess, updateBudgetError } =
    useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateUserBudget(localBudget));
    setBudgetModal(false);
  };

  useEffect(() => {
    if (updateBudgetError) {
      toast.error(updateBudgetError);
    }
    dispatch({ type: "BUDGET_STATE_RESET" });
  }, [updateBudgetError, dispatch]);

  useEffect(() => {
    if (updateBudgetSuccess) {
      toast.success("Budget updated");
    }
    dispatch({ type: "BUDGET_STATE_RESET" });
  }, [updateBudgetSuccess, dispatch]);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9]"
        onClick={() => setBudgetModal(false)}
        aria-hidden="true"
      />
      <div className="fixed left-4 right-4 top-[30%] z-10 max-w-sm mx-auto">
        <div className="card p-6 shadow-card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-ink font-display">
              Monthly budget
            </h2>
            <button
              type="button"
              onClick={() => setBudgetModal(false)}
              className="p-1.5 rounded-lg text-inkMuted hover:bg-surface hover:text-ink transition-colors"
              aria-label="Close"
            >
              <IoMdCloseCircleOutline className="w-6 h-6" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Amount (₹)
              </label>
              <input
                type="number"
                value={localBudget}
                required
                min="1"
                onChange={(e) => setBudget(e.target.value)}
                className="input-field"
                placeholder="e.g. 25000"
              />
            </div>
            <button
              type="submit"
              disabled={updateBudgetLoading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {updateBudgetLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Saving…
                </>
              ) : (
                "Save budget"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default BudgetInput;
