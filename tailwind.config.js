/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        priority: {
          low: '#10b981',
          medium: '#f59e0b',
          high: '#ef4444',
        },
        status: {
          pending: '#6b7280',
          in_progress: '#3b82f6',
          completed: '#10b981',
        }
      },
    },
  },
  plugins: [],
}