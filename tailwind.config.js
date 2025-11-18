/** @type {import('tailwindcss').Config} */
export default { // Changed from module.exports
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }; // Added semicolon as is common in ES Modules