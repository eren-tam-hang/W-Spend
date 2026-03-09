/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        brand: "#0f172a",
        brandLight: "#1e293b",
        accent: "#0891b2",
        accentHover: "#0e7490",
        accentMuted: "rgba(8, 145, 178, 0.12)",
        surface: "#f8fafc",
        surfaceCard: "#ffffff",
        ink: "#0f172a",
        inkMuted: "#64748b",
        border: "#e2e8f0",
      },
      fontFamily: {
        display: ["Outfit", "system-ui", "sans-serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-sm": ["1.5rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        soft: "0 1px 3px rgba(15, 23, 42, 0.04)",
        card: "0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.04)",
        "card-hover": "0 4px 12px rgba(15, 23, 42, 0.06), 0 12px 28px rgba(15, 23, 42, 0.06)",
        glow: "0 0 0 1px rgba(8, 145, 178, 0.2)",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
        "hero-gradient": "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(8, 145, 178, 0.12) 0%, transparent 50%)",
      },
      backgroundSize: {
        "grid": "24px 24px",
      },
    },
  },
  plugins: [],
};
