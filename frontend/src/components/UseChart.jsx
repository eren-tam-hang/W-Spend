import React from "react";
import { PieChart } from "react-minimal-pie-chart";
import { MdEdit } from "react-icons/md";

function UseChart({ totalExpense, onEditBudget }) {
  const budget = Number(sessionStorage.getItem("budget")) || 0;
  const remainingBudget = Math.max(0, budget - totalExpense);

  return (
    <div className="card p-5 mb-5">
      <div className="relative w-[min(70%,220px)] mx-auto">
        <PieChart
          data={[
            { title: "Expenses", value: totalExpense, color: "#0891b2" },
            { title: "Remaining", value: remainingBudget, color: "#0f172a" },
          ]}
          labelStyle={{ fontSize: "6px", fontFamily: "inherit", fill: "#fff" }}
          radius={42}
          animate
          lineWidth={20}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs font-medium text-inkMuted uppercase tracking-wide">
            Balance
          </p>
          <p className="text-2xl font-bold text-ink font-display">₹{budget}</p>
          <button
            type="button"
            onClick={onEditBudget}
            className="mt-1 p-1 rounded-lg text-inkMuted hover:bg-accentMuted hover:text-accent transition-colors"
            aria-label="Edit budget"
          >
            <MdEdit className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="flex justify-center gap-6 mt-4 text-sm text-inkMuted">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-accent" />
          Spent
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-brand" />
          Left
        </span>
      </div>
      <div className="flex justify-between mt-5 pt-4 border-t border-border">
        <div>
          <p className="text-xs font-semibold text-accent uppercase tracking-wide">
            Spent
          </p>
          <p className="text-lg font-bold text-ink font-display">₹{totalExpense}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold text-brand uppercase tracking-wide">
            Left
          </p>
          <p className="text-lg font-bold text-ink font-display">₹{remainingBudget}</p>
        </div>
      </div>
    </div>
  );
}

export default UseChart;
