import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Wordmark } from "../components/Wordmark";

function LandingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-brand text-white flex flex-col relative overflow-hidden">
      {/* Subtle gradient orbs - no stock imagery */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 h-64 w-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="relative flex-1 flex flex-col justify-center items-center px-6 py-16">
        <Wordmark variant="light" size="lg" showSubtitle={true} center className="max-w-md" />
        <p className="mt-6 text-slate-400 text-sm leading-relaxed text-center max-w-sm">
          Track spending, set budgets, and stay in control. Built for clarity and control.
        </p>

        {/* Visual: abstract bars (CSS only) - professional data feel */}
        <div className="mt-10 flex items-end gap-1.5 h-16" aria-hidden>
          {[40, 65, 45, 80, 55, 70, 50].map((h, i) => (
            <div
              key={i}
              className="w-2 rounded-full bg-white/20"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="mt-12 w-full max-w-xs space-y-3">
          <Link
            to="/register"
            className="btn-primary block w-full text-center bg-accent hover:bg-accentHover text-white"
          >
            Get started
          </Link>
          <Link
            to="/login"
            className="block w-full text-center py-3 px-5 rounded-xl border border-white/25 text-white font-semibold text-[15px] hover:bg-white/10 transition-colors duration-150"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
