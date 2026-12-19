/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#05080F',
        panel: '#0B1019',
        cobalt: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          hover: '#1D4ED8',
        },
      },
      fontFamily: {
        sans: ['"Onest"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Onest"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
