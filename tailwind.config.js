/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // PricePally Brand Colors
        pally: {
          50: '#fef3f1',
          100: '#fee5e0',
          200: '#fdcfc6',
          300: '#fbae9e',
          400: '#f7806a',
          500: '#E94E1B', // Primary PricePally Orange
          600: '#d4441a',
          700: '#b13514',
          800: '#922f15',
          900: '#792c18',
          950: '#421307',
        },
        // Secondary - Professional Dark Blue
        navy: {
          50: '#f0f5ff',
          100: '#e0eaff',
          200: '#c7d7fe',
          300: '#a4bcfc',
          400: '#7e98f8',
          500: '#5b72f1',
          600: '#3d4de5',
          700: '#2f3bcb',
          800: '#1e2a5e', // Dark navy for text/headers
          900: '#1a2349',
          950: '#111631',
        },
        // Success Green
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        // Warning Yellow
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        // Danger Red
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
    },
  },
  plugins: [],
}