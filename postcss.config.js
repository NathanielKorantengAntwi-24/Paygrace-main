// postcss.config.js (Corrected)
export default {
  plugins: {
    // FIX: Change 'tailwindcss' to '@tailwindcss/postcss'
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}