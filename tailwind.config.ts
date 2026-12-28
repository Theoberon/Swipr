import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        paperSoft: "var(--paper-soft)",
        sky: "var(--sky)",
        skySoft: "var(--sky-soft)",
        skyDeep: "var(--sky-deep)",
        skyPale: "var(--sky-pale)",
        night: "var(--night)",
        nightSoft: "var(--night-soft)",
        accent: "var(--accent)",
        accentDeep: "var(--accent-deep)",
        teal: "var(--teal)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)", "system-ui", "sans-serif"],
        text: ["var(--font-text)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "var(--r-sm)",
        md: "var(--r-md)",
        lg: "var(--r-lg)",
        pill: "var(--r-pill)",
      },
    },
  },
  plugins: [],
};
export default config;
