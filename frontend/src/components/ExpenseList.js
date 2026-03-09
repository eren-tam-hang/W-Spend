import React, { useEffect, useMemo, useState } from "react";
import { formatDate } from "../utils/dateUtils";
import { FaRegEdit } from "react-icons/fa";
import { MdAutoDelete, MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from "uuid";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const ExpenseList = ({
  setVisibleForm,
  handleEditClick,
  handleDeleteClick,
}) => {
  const {
    deleteSuccess,
    expenses,
    deleteLoading,
    deleteError,
    fetchLoading,
    fetchError,
  } = useSelector((state) => state.expenses);
  const dispatch = useDispatch();
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (deleteSuccess) {
      toast.success("Expense deleted");
      dispatch({ type: "RESET_STATUS" });
      setDeletingId(null);
    }
  }, [deleteSuccess, dispatch]);

  useEffect(() => {
    if (deleteError) {
      toast.error(deleteError);
      dispatch({ type: "RESET_STATUS" });
      setDeletingId(null);
    }
  }, [deleteError, dispatch]);

  const handleDelete = (id) => {
    setDeletingId(id);
    handleDeleteClick(id);
  };

  const memoizedExpenses = useMemo(
    () =>
      expenses?.map((expense) => (
        <li
          key={expense._id || uuidv4()}
          className="card flex items-center justify-between gap-3 px-4 py-3 mt-3 hover:shadow-card-hover transition-shadow"
        >
          <div className="min-w-0">
            <p className="font-semibold text-ink truncate">
              {expense.category}
            </p>
            <p className="text-xs text-inkMuted mt-0.5">
              {formatDate(expense.date)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-bold text-accent text-lg font-display">
              ₹{expense.amount}
            </span>
            <button
              type="button"
              onClick={() => {
                setVisibleForm(true);
                handleEditClick(expense);
              }}
              className="p-2 rounded-lg text-inkMuted hover:bg-accentMuted hover:text-accent transition-colors"
              aria-label="Edit"
            >
              <FaRegEdit className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={deleteLoading && deletingId === expense._id}
              onClick={() => handleDelete(expense._id)}
              className="p-2 rounded-lg text-inkMuted hover:bg-red-50 hover:text-red-500 transition-colors disabled:opacity-50"
              aria-label="Delete"
            >
              {deleteLoading && deletingId === expense._id ? (
                <MdAutoDelete className="w-4 h-4 animate-pulse" />
              ) : (
                <MdDelete className="w-4 h-4" />
              )}
            </button>
          </div>
        </li>
      )),
    [expenses, handleEditClick, handleDeleteClick, deleteLoading, deletingId, setVisibleForm]
  );

  if (fetchLoading) {
    return (
      <div className="space-y-3 mt-2" role="status" aria-label="Loading">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="card h-16 animate-pulse flex items-center justify-between px-4"
          >
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-20" />
            </div>
            <div className="h-5 bg-gray-200 rounded w-16" />
          </div>
        ))}
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="card p-6 text-center">
        <p className="text-red-500 font-medium">
          Failed to load expenses. Please try again.
        </p>
      </div>
    );
  }

  return <ul className="list-none p-0 m-0">{memoizedExpenses}</ul>;
};

export default ExpenseList;
