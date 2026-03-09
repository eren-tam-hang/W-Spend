import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../actions/authActions";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Wordmark } from "../components/Wordmark";

const LoginPage = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { loginLoading, loginSuccess, loginError } = useSelector(
    (state) => state.auth
  );
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validateForm = () => {
    let newErrors = {};
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    await dispatch(login(email, password));
  };

  if (token) {
    navigate("/expenses");
  }

  useEffect(() => {
    if (loginSuccess) {
      toast.success("Login successful!");
    }
    dispatch({ type: "CLEAR_ERROR" });
  }, [loginSuccess, dispatch]);

  useEffect(() => {
    if (loginError) {
      toast.error(loginError);
    }
    dispatch({ type: "CLEAR_ERROR" });
  }, [loginError, dispatch]);

  return (
    <div className="min-h-screen bg-brand flex flex-col">
      <div className="pt-10 pb-6 px-6 flex justify-center">
        <Wordmark variant="light" size="md" showSubtitle={true} center />
      </div>

      <div className="flex-1 bg-surface rounded-t-3xl pt-8 px-6 pb-12 shadow-card">
        <div className="max-w-sm mx-auto">
          <h2 className="brand-heading text-xl mb-1">Welcome back</h2>
          <p className="text-inkMuted text-sm mb-6">
            Sign in to your account to continue.
          </p>

          <form onSubmit={HandleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`input-field ${errors.email ? "border-red-400 focus:ring-red-400/20 focus:border-red-400" : ""}`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-ink mb-1.5">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`input-field ${errors.password ? "border-red-400 focus:ring-red-400/20 focus:border-red-400" : ""}`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>
            {loginError && (
              <p className="text-red-500 text-sm">{loginError}</p>
            )}
            <button
              type="submit"
              disabled={loginLoading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loginLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-inkMuted mt-6">
            No account?{" "}
            <Link to="/register" className="font-semibold text-accent hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
