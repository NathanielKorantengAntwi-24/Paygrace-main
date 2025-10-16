// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom colors matching the approved design
      colors: {
        'primary': '#004D40', // Deep Teal (Sidebar/Branding)
        'accent': '#00BFA5',  // Vibrant Accent (Buttons/Highlights)
        'background-light': '#F5F5F5', // Light background for main content
      },
      fontFamily: {
        // Sets a readable default font
        sans: ['Roboto', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}