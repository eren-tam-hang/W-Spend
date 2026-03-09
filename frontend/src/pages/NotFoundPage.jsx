import React from "react";
import { Link } from "react-router-dom";
import { Wordmark } from "../components/Wordmark";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-surface surface-grid flex items-center justify-center px-6">
      <div className="card p-10 text-center max-w-md border-border">
        <Wordmark variant="dark" size="md" showSubtitle center />
        <p className="text-6xl font-bold text-ink/10 mt-8 font-display">404</p>
        <h1 className="text-xl font-semibold text-ink mt-4 font-display">
          Page not found
        </h1>
        <p className="text-inkMuted mt-2 text-sm">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <Link
          to="/"
          className="btn-primary inline-flex items-center justify-center mt-8"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
