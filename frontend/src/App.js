import React from "react";
import AllRoutes from "./AllRoutes";
import "./App.css";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div className="min-h-screen bg-surface">
      <AllRoutes />
      <ToastContainer
        className="toast_custom_design"
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default App;
