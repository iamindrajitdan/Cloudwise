/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0066cc',
        secondary: '#ff9900',
        success: '#00a86b',
        danger: '#d13212',
        warning: '#ff9900'
      }
    }
  },
  plugins: [],
  darkMode: 'class'
};
