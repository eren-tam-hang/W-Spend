import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { IoMdAddCircleOutline } from "react-icons/io";

import {
  fetchExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
  logout,
} from "../actions/expenseActions";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import UserInfo from "../components/UserInfo";
import UseChart from "../components/UseChart";
import BudgetInput from "../components/BudgetInput";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const ExpenseTracker = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { budget, user } = useSelector((state) => state.auth);

  const { expenses, newUserEarliestDate, earliestDate } = useSelector(
    (state) => state.expenses
  );
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState(null);
  const [visibleForm, setVisibleForm] = useState(false);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [showBudgetModal, setBudgetModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getMonthOptions = () => {
    const startDate = new Date(earliestDate || newUserEarliestDate);
    const currentDate = new Date();
    let months = [];
    for (let y = startDate.getFullYear(); y <= currentDate.getFullYear(); y++) {
      let startM = y === startDate.getFullYear() ? startDate.getMonth() + 1 : 1;
      let endM =
        y === currentDate.getFullYear() ? currentDate.getMonth() + 1 : 12;
      for (let m = startM; m <= endM; m++) {
        months.push({ year: y, month: m });
      }
    }
    return months;
  };

  useEffect(() => {
    dispatch(fetchExpenses(month, year));
  }, [dispatch, month, year]);

  const handleAddExpense = useCallback(
    async (e) => {
      e.preventDefault();
      if (!amount || !category) return;
      const newExpense = { amount, category };

      if (editId) {
        await dispatch(updateExpense(editId, newExpense));
        setAmount("");
        setCategory("");
        setVisibleForm(false);
        setEditId(null);
      } else {
        await dispatch(addExpense(newExpense));
        setAmount("");
        setCategory("");
        setVisibleForm(false);
      }
    },
    [amount, category, editId, dispatch]
  );

  const handleEditClick = (expense) => {
    setEditId(expense._id);
    setAmount(expense.amount);
    setCategory(expense.category);
    setVisibleForm(true);
  };

  const handleDeleteClick = (id) => {
    dispatch(deleteExpense(id));
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Signed out");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("budget");
    navigate("/login");
  };

  const handleMonthChange = (e) => setMonth(Number(e.target.value));
  const handleYearChange = (e) => setYear(Number(e.target.value));
  const showForm = () => setVisibleForm(!visibleForm);

  const totalExpense = expenses.reduce((acc, item) => acc + item.amount, 0);

  function onEditBudget() {
    setBudgetModal(!showBudgetModal);
  }

  useEffect(() => {
    const sessionBudget = sessionStorage.getItem("budget");
    if (sessionBudget != null && Number(sessionBudget) <= 0) {
      toast.info("Set your monthly budget");
      setTimeout(() => setBudgetModal(true), 500);
    }
  }, []);

  return (
    <div className="min-h-screen bg-surface surface-grid pb-24">
      <div className="max-w-lg mx-auto px-4 pt-3">
        <UserInfo user={user} onLogout={handleLogout} />

        {showBudgetModal && <BudgetInput setBudgetModal={setBudgetModal} />}
        {visibleForm && (
          <ExpenseForm
            amount={amount}
            setAmount={setAmount}
            category={category}
            setCategory={setCategory}
            editId={editId}
            setEditId={setEditId}
            setVisibleForm={setVisibleForm}
            handleAddExpense={handleAddExpense}
          />
        )}

        <UseChart
          totalExpense={totalExpense}
          onEditBudget={onEditBudget}
          budget={budget}
        />

        <div className="flex justify-between items-center pt-1 pb-4">
          <div>
            <h2 className="text-sm font-semibold text-inkMuted uppercase tracking-wide">Transactions</h2>
            {earliestDate && (
              <div className="flex gap-2 mt-2">
                <select
                  value={month}
                  onChange={handleMonthChange}
                  className="input-field py-2.5 text-sm font-medium"
                >
                  {getMonthOptions().map(({ year: y, month: m }) => (
                    <option key={uuidv4()} value={m}>
                      {new Date(y, m - 1).toLocaleString("default", {
                        month: "short",
                      })}
                    </option>
                  ))}
                </select>
                <select
                  value={year}
                  onChange={handleYearChange}
                  className="input-field py-2.5 text-sm font-medium"
                >
                  {Array.from(
                    {
                      length:
                        new Date().getFullYear() -
                        new Date(earliestDate || newUserEarliestDate).getFullYear() +
                        1,
                    },
                    (_, i) => new Date().getFullYear() - i
                  ).map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={showForm}
            className="flex items-center gap-2 btn-primary rounded-xl px-4 py-2.5"
          >
            <IoMdAddCircleOutline className="w-5 h-5" />
            Add
          </button>
        </div>

        {expenses.length > 0 ? (
          <ExpenseList
            handleEditClick={handleEditClick}
            handleDeleteClick={handleDeleteClick}
            setVisibleForm={setVisibleForm}
          />
        ) : (
          <div className="card py-14 text-center border-border">
            <p className="text-ink font-medium">No transactions yet</p>
            <p className="text-sm text-inkMuted mt-1.5">
              Add a transaction to see it here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseTracker;
