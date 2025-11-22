/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom color palette for GetHired
        'app-bg': '#F8FAFC',
        'card-bg': '#FFFFFF',
        'primary-text': '#1E293B',
        'secondary-text': '#64748B',
        'primary-navy': '#0F172A',
        'primary-green': '#10B981',
        'secondary-blue': '#3B82F6',
        'border-gray': '#E2E8F0',
        // Status colors
        'status-offer-bg': '#D1FAE5',
        'status-offer-text': '#065F46',
        'status-interview-bg': '#FEF3C7',
        'status-interview-text': '#92400E',
        'status-rejected-bg': '#FEE2E2',
        'status-rejected-text': '#991B1B',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
