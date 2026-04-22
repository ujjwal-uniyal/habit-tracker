/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body: ['Inter', "system-ui", "sans-serif"],
      },
      colors: {
        // Semantic surface & text
        canvas:       "var(--bg-canvas)",
        surface:      "var(--bg-surface)",
        "surface-muted": "var(--bg-surface-muted)",
        ink:          "var(--fg-default)",
        secondary:    "var(--fg-secondary)",
        muted:        "var(--fg-muted)",
        subtle:       "var(--fg-subtle)",
        "border-default": "var(--border-default)",

        // Accents
        primary:        "var(--primary)",
        "primary-hover":"var(--primary-hover)",
        "primary-soft": "var(--primary-soft)",
        success:        "var(--success)",
        "success-soft": "var(--success-soft)",
        danger:         "var(--danger)",
        flame:          "var(--flame)",
        "flame-soft":   "var(--flame-soft)",
        "flame-strong": "var(--flame-strong)",

        // Legacy brand aliases (so existing classes keep working)
        brand: {
          50:  "var(--primary-soft)",
          100: "var(--primary-soft)",
          500: "var(--focus-500, #5b7fff)",
          600: "var(--primary)",
          700: "var(--primary-hover)",
        },
        card: "var(--bg-surface)",
      },
      boxShadow: {
        card:       "var(--card-shadow)",
        "card-hover": "var(--card-shadow-hover)",
      },
      borderRadius: {
        xl2: "var(--card-radius)",
        btn: "var(--btn-radius)",
        chip: "var(--chip-radius)",
      },
      transitionTimingFunction: {
        standard: "var(--easing-standard)",
      },
    },
  },
  plugins: [],
};
