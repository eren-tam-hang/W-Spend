import React from "react";
import { memo } from "react";

const UserInfo = ({ onLogout }) => {
  const user = sessionStorage.getItem("user");

  return (
    <div className="flex justify-between items-center py-3 px-1">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-accentMuted flex items-center justify-center">
          <span className="text-accent font-semibold text-sm">
            {user ? user.charAt(0).toUpperCase() : "?"}
          </span>
        </div>
        <div className="border-l border-border pl-3">
          <p className="text-[15px] font-semibold text-ink">Hi, {user}</p>
          <p className="text-xs text-inkMuted">expense tracker</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onLogout}
        className="p-2.5 rounded-xl border border-border bg-surfaceCard shadow-soft hover:shadow-card hover:border-ink/20 transition-all duration-150"
        aria-label="Log out"
      >
        <img src="/log_out.svg" className="w-6 h-6" alt="Log out" />
      </button>
    </div>
  );
};

export default memo(UserInfo);
